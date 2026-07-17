function ProgressBar({ percentage = 0 }) {
  return (
    <div className="h-2 overflow-hidden rounded-full bg-slate-200">
      <div
        className="h-full bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 transition-all duration-300"
        style={{ width: `${percentage}%` }}
      />
    </div>
  )
}

const performers = [
  {
    id: 1,
    name: 'Gorramka Aravind',
    department: 'Engineering',
    performance: 98,
    avatar: 'GA',
    color: 'bg-blue-500',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    department: 'Product',
    performance: 95,
    avatar: 'PS',
    color: 'bg-purple-500',
  },
  {
    id: 3,
    name: 'Arjun Reddy',
    department: 'Design',
    performance: 92,
    avatar: 'AR',
    color: 'bg-pink-500',
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    department: 'QA',
    performance: 88,
    avatar: 'SR',
    color: 'bg-green-500',
  },
  {
    id: 5,
    name: 'Harsha Vardhan',
    department: 'Infrastructure',
    performance: 85,
    avatar: 'HV',
    color: 'bg-orange-500',
  },
]

function TopPerformers() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Top Performers</h3>
      <p className="mt-1 text-sm text-slate-600">Employee performance rankings</p>

      <div className="mt-6 space-y-4">
        {performers.map((performer, index) => (
          <div key={performer.id} className="flex items-center gap-4 rounded-lg p-3 transition hover:bg-slate-50">
            <span className="text-sm font-semibold text-slate-600">#{index + 1}</span>
            <div
              className={`inline-flex h-10 w-10 items-center justify-center rounded-full ${performer.color} text-center text-xs font-semibold text-white`}
            >
              {performer.avatar}
            </div>
            <div className="flex-1">
              <p className="text-sm font-medium text-slate-900">{performer.name}</p>
              <p className="text-xs text-slate-600">{performer.department}</p>
            </div>
            <div className="flex flex-col items-end gap-2">
              <span className="text-sm font-semibold text-slate-900">{performer.performance}%</span>
              <div className="w-24">
                <ProgressBar percentage={performer.performance} />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default TopPerformers
