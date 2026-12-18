import { useEffect, useState } from 'react'
import api from './services/api'

export default function App() {
  const [status, setStatus] = useState('Checking...')

  useEffect(() => {
    api
      .get('/health')
      .then(({ data }) => setStatus(data.status))
      .catch(() => setStatus('unreachable'))
  }, [])

  return (
    <main className="grid min-h-screen place-items-center bg-slate-950 p-6 text-white">
      <section className="rounded-2xl border border-white/10 bg-white/5 p-8 text-center">
        <h1 className="text-3xl font-bold">Developer Portfolio</h1>
        <p className="mt-3 text-slate-300">
          API status: <span className="font-semibold text-emerald-400">{status}</span>
        </p>
      </section>
    </main>
  )
}