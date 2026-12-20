import { sqlite } from "@/db";

export const dynamic = "force-dynamic";

export async function GET() {
  const row = sqlite.prepare("select sqlite_version() as v").get() as { v: string };
  return Response.json({ ok: true, sqlite: row.v, node: process.version });
}
