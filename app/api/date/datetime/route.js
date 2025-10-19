export async function GET() {
  const now = new Date()
  return Response.json({
    datetime: now.toISOString(),
    iso: now.toISOString(),
    readable: now.toUTCString()
  })
}
