export default function Home() {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center">
      <h1 className="text-4xl font-bold mb-4">Date & Time Public API</h1>
      <p className="text-lg mb-8">Universal JSON endpoints:</p>
      <ul className="space-y-2 text-blue-600">
        <li><a href="/api/date" className="underline">/api/date</a></li>
        <li><a href="/api/time" className="underline">/api/time</a></li>
        <li><a href="/api/datetime" className="underline">/api/datetime</a></li>
      </ul>
      <p className="mt-8 text-gray-500">Visit /login for admin access.</p>
    </main>
  )
}
