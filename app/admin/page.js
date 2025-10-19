'use client'
import { useEffect, useState } from 'react'
import { supabase } from '../../lib/supabaseClient'
import { LineChart, Line, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer } from 'recharts'
import { useRouter } from 'next/navigation'

export default function Admin() {
  const [usage, setUsage] = useState([])
  const [user, setUser] = useState(null)
  const router = useRouter()

  useEffect(() => {
    async function checkSession() {
      const { data } = await supabase.auth.getSession()
      if (!data.session) router.push('/login')
      else setUser(data.session.user)
    }
    checkSession()
  }, [])

  useEffect(() => {
    async function fetchUsage() {
      const res = await fetch('/api/usage')
      const data = await res.json()
      setUsage(data)
    }
    fetchUsage()
  }, [])

  const chartData = usage.map((row) => ({
    name: new Date(row.timestamp).toLocaleDateString(),
    count: 1,
  }))

  return (
    <div className="p-6">
      <h1 className="text-3xl font-bold mb-4">API Usage Dashboard</h1>
      <p className="mb-2">Logged in as: {user?.email}</p>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={chartData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="name" />
          <YAxis />
          <Tooltip />
          <Line type="monotone" dataKey="count" stroke="#2563eb" />
        </LineChart>
      </ResponsiveContainer>
      <table className="mt-6 w-full border text-sm">
        <thead>
          <tr className="bg-gray-200">
            <th className="p-2 border">Endpoint</th>
            <th className="p-2 border">IP</th>
            <th className="p-2 border">Timestamp</th>
          </tr>
        </thead>
        <tbody>
          {usage.map((row) => (
            <tr key={row.id}>
              <td className="p-2 border">{row.endpoint}</td>
              <td className="p-2 border">{row.ip_address}</td>
              <td className="p-2 border">{new Date(row.timestamp).toUTCString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
