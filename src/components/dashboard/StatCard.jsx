function StatCard({ icon: Icon, title, value, change, subtitle }) {
  const isPositive = change.startsWith('+')

  return (
    <article className="group rounded-2xl border border-slate-200 bg-gradient-to-br from-white/80 via-white/70 to-white/60 p-6 shadow-sm backdrop-blur transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl hover:from-white/90 hover:via-white/80 hover:to-white/70">
      <div className="flex items-start justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-600">
            {title}
          </p>

          <p className="mt-2 text-3xl font-bold tracking-tight text-slate-900">
            {value}
          </p>
        </div>

        <div className="rounded-xl bg-gradient-to-br from-purple-100 to-blue-100 p-3 text-violet-600 transition-all duration-300 group-hover:scale-110">
          <Icon aria-hidden="true" className="size-5" />
        </div>
      </div>

      <div className="mt-5 flex items-center gap-2 text-sm">
        <span
          className={`font-semibold ${
            isPositive ? 'text-emerald-600' : 'text-red-600'
          }`}
        >
          {change}
        </span>

        <span className="text-slate-500">
          {subtitle}
        </span>
      </div>
    </article>
  )
}

export default StatCard