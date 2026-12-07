import { NextResponse } from "next/server";

export async function GET() {
  const mem = process.memoryUsage();
  const uptime = process.uptime();
  const body = [
    "# HELP process_uptime_seconds Process uptime in seconds",
    "# TYPE process_uptime_seconds gauge",
    `process_uptime_seconds ${uptime.toFixed(2)}`,
    "# HELP process_resident_memory_bytes Resident memory size in bytes",
    "# TYPE process_resident_memory_bytes gauge",
    `process_resident_memory_bytes ${mem.rss}`,
    "# HELP nextblog_up Application health status (1 = up)",
    "# TYPE nextblog_up gauge",
    "nextblog_up 1",
    "",
  ].join("\n");

  return new NextResponse(body, {
    status: 200,
    headers: { "Content-Type": "text/plain; version=0.0.4; charset=utf-8" },
  });
}
