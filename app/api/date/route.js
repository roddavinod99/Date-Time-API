export async function GET() {
  const today = new Date().toISOString().split('T')[0]
  return Response.json({ date: today })
}
