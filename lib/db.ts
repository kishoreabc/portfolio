/**
 * Prisma client singleton & PostgreSQL connection resilience helpers
 * Prevents connection pool exhaustion in Next.js dev/serverless,
 * configures PgBouncer mode for Supabase/Neon poolers, and retries transient errors.
 */
import { PrismaClient } from "@prisma/client";

const globalForPrisma = globalThis as unknown as {
  prisma: PrismaClient | undefined;
};

/**
 * Ensures pooled PostgreSQL URLs (Supabase Supavisor :6543 or Neon -pooler)
 * include PgBouncer and timeout params without mutating environment variables.
 */
function buildDatasourceUrl(): string | undefined {
  const rawUrl = process.env.DATABASE_URL;
  if (!rawUrl) return undefined;

  try {
    const url = new URL(rawUrl);
    const isPooled =
      url.hostname.includes("-pooler") ||
      url.hostname.includes(".pooler.") ||
      url.port === "6543";

    if (isPooled && !url.searchParams.has("pgbouncer")) {
      url.searchParams.set("pgbouncer", "true");
    }
    if (!url.searchParams.has("connect_timeout")) {
      url.searchParams.set("connect_timeout", "15");
    }
    if (!url.searchParams.has("pool_timeout")) {
      url.searchParams.set("pool_timeout", "15");
    }
    return url.toString();
  } catch {
    return rawUrl;
  }
}

function createPrismaClient(): PrismaClient {
  const datasourceUrl = buildDatasourceUrl();
  return new PrismaClient({
    ...(datasourceUrl ? { datasources: { db: { url: datasourceUrl } } } : {}),
    log: process.env.NODE_ENV === "development" ? ["query", "error", "warn"] : ["error"],
  });
}

export const prisma = globalForPrisma.prisma ?? createPrismaClient();
globalForPrisma.prisma = prisma;

const TRANSIENT_PRISMA_CODES = new Set(["P1001", "P1002", "P1008", "P1017", "P2024"]);

const TRANSIENT_ERROR_PATTERNS = [
  "can't reach database server",
  "server has closed the connection",
  "connection terminated unexpectedly",
  "connection reset",
  "socket hang up",
  "etimedout",
  "econnreset",
  "econnrefused",
  "timed out",
  "terminating connection",
  "engine is not yet connected",
];

function isTransientDbError(error: unknown): boolean {
  if (!error || typeof error !== "object") return false;

  const code = (error as { code?: unknown }).code;
  if (typeof code === "string" && TRANSIENT_PRISMA_CODES.has(code)) {
    return true;
  }

  const message =
    error instanceof Error
      ? error.message.toLowerCase()
      : String((error as { message?: unknown }).message ?? "").toLowerCase();

  return TRANSIENT_ERROR_PATTERNS.some((pattern) => message.includes(pattern));
}

function sleep(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

/**
 * Executes a Prisma operation with exponential backoff retries when Neon
 * is waking from a suspended state or drops an idle pooled connection.
 */
export async function withDbRetry<T>(
  operation: () => Promise<T>,
  options: { retries?: number; baseDelayMs?: number } = {}
): Promise<T> {
  const retries = options.retries ?? 3;
  const baseDelayMs = options.baseDelayMs ?? 600;

  let lastError: unknown;
  for (let attempt = 0; attempt <= retries; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;
      if (attempt >= retries || !isTransientDbError(error)) {
        throw error;
      }

      const jitter = Math.floor(Math.random() * 200);
      const delayMs = baseDelayMs * Math.pow(2, attempt) + jitter;
      console.warn(
        `[db] Transient database error (attempt ${attempt + 1}/${retries + 1}), retrying in ${delayMs}ms:`,
        error instanceof Error ? error.message : error
      );
      await sleep(delayMs);
    }
  }

  throw lastError;
}

/**
 * Lightweight database ping used by /api/health to verify or wake Neon.
 */
export async function pingDatabase(): Promise<{ latencyMs: number }> {
  const startedAt = Date.now();
  await withDbRetry(() => prisma.$queryRaw`SELECT 1`);
  return { latencyMs: Date.now() - startedAt };
}
