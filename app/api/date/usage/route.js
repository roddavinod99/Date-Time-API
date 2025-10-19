import { supabase } from '../../../lib/supabaseClient'

export async function GET() {
  const { data, error } = await supabase.from('api_usage').select('*').limit(1000)
  if (error) return Response.json({ error: error.message }, { status: 500 })
  return Response.json(data)
}
