export default function OfflinePage() {
  return (
    <main className="min-h-screen bg-slate-950 text-white flex items-center justify-center px-6">
      <div className="max-w-md w-full rounded-3xl bg-white/10 border border-white/10 p-8 text-center shadow-2xl">
        <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-cyan-400/15 text-2xl font-semibold mb-5">
          PB
        </div>
        <h1 className="text-3xl font-semibold tracking-tight mb-3">Sin conexion</h1>
        <p className="text-slate-300 mb-6">
          La aplicacion sigue instalada, pero ahora mismo no puede pedir datos nuevos. Cuando
          recuperes la conexion, vuelve a sincronizar.
        </p>
        <a
          href="/"
          className="inline-flex items-center justify-center rounded-xl bg-cyan-400 px-5 py-3 text-sm font-semibold text-slate-950 hover:bg-cyan-300 transition-colors"
        >
          Reintentar
        </a>
      </div>
    </main>
  )
}
