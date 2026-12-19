export const dynamic = "force-dynamic";

export async function GET() {
  const databaseConfigured = Boolean(process.env.DATABASE_URL || process.env.STORAGE_DATABASE_URL);
  const authConfigured = Boolean(process.env.NEON_AUTH_BASE_URL || process.env.STORAGE_NEON_AUTH_BASE_URL);
  return Response.json(
    { databaseConfigured, authConfigured, marketplaceReady: false },
    { headers: { "Cache-Control": "no-store" } }
  );
}
