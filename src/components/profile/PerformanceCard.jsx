function ProgressBar({ percentage = 0, label = '' }) {
  return (
    <div>
      <div className="flex items-center justify-between mb-2">
        <span className="text-sm font-medium text-slate-900">{label}</span>
        <span className="text-sm font-semibold text-slate-600">{percentage}%</span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  )
}

function PerformanceCard() {
  const metrics = [
    { label: 'Task Completion', value: 92 },
    { label: 'Attendance', value: 98 },
    { label: 'Efficiency', value: 88 },
    { label: 'Team Collaboration', value: 95 },
  ]

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Performance Overview</h3>

      <div className="mt-6 space-y-6">
        {metrics.map((metric, index) => (
          <ProgressBar key={index} label={metric.label} percentage={metric.value} />
        ))}
      </div>

      {/* Performance Summary */}
      <div className="mt-6 border-t border-slate-200 pt-6">
        <div className="flex items-center justify-between rounded-lg bg-slate-50 p-4">
          <div>
            <p className="text-sm font-medium text-slate-900">Overall Performance Score</p>
            <p className="mt-1 text-xs text-slate-600">Based on all metrics</p>
          </div>
          <div className="text-3xl font-bold text-slate-900">93%</div>
        </div>
      </div>
    </div>
  )
}

export default PerformanceCard
