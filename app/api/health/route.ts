import { NextResponse } from "next/server";
import { pingDatabase } from "@/lib/db";

export const dynamic = "force-dynamic";

/**
 * GET /api/health
 * Server-side database health check & wake-up ping endpoint.
 * Used by scheduled interval pingers (GitHub Actions / uptime monitors)
 * without requiring client-side requests or CORS configuration.
 */
export async function GET() {
  try {
    const { latencyMs } = await pingDatabase();

    return NextResponse.json(
      {
        ok: true,
        database: "connected",
        latencyMs,
        timestamp: new Date().toISOString(),
      },
      {
        status: 200,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        },
      }
    );
  } catch (error) {
    console.error(
      "[Health API] Database ping failed:",
      error instanceof Error ? error.message : error
    );

    return NextResponse.json(
      {
        ok: false,
        database: "unreachable",
        timestamp: new Date().toISOString(),
      },
      {
        status: 503,
        headers: {
          "Cache-Control": "no-store, no-cache, must-revalidate, proxy-revalidate",
        },
      }
    );
  }
}
