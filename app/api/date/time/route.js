import { supabase } from '../../../lib/supabaseClient'

export async function GET(req) {
  const now = new Date()
  const ip = req.headers.get('x-real-ip') || 'unknown'

  await supabase.from('api_usage').insert([{ endpoint: '/time', ip_address: ip }])

  return Response.json({
    utc: now.toISOString(),
    unix: Math.floor(now.getTime() / 1000),
    timezone: Intl.DateTimeFormat().resolvedOptions().timeZone
  })
}
