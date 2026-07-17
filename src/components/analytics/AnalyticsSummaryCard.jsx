import { TrendingUp } from 'lucide-react'

function AnalyticsSummaryCard({ icon: Icon, title, value, change, changeType = 'positive' }) {
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 backdrop-blur-sm">
      <div className="flex items-start justify-between">
        <div>
          <p className="text-sm font-medium text-slate-600">{title}</p>
          <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
          {change && (
            <div className="mt-2 flex items-center gap-1">
              <TrendingUp className={`h-4 w-4 ${changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`} />
              <span className={`text-xs font-medium ${changeType === 'positive' ? 'text-green-600' : 'text-red-600'}`}>
                {change}
              </span>
            </div>
          )}
        </div>
        <div className="rounded-xl bg-gradient-to-br from-purple-600 via-violet-500 to-blue-600 p-3">
          <Icon className="h-6 w-6 text-white" />
        </div>
      </div>
    </div>
  )
}

export default AnalyticsSummaryCard
