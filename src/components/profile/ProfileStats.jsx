import { TrendingUp } from 'lucide-react'

function ProfileStats() {
  const stats = [
    {
      title: 'Completed Projects',
      value: '24',
      icon: '📊',
    },
    {
      title: 'Tasks Completed',
      value: '156',
      icon: '✓',
    },
    {
      title: 'Performance',
      value: '98%',
      icon: '⭐',
    },
    {
      title: 'Years of Experience',
      value: '4.5',
      icon: '📅',
    },
  ]

  return (
    <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat) => (
        <div
          key={stat.title}
          className="group rounded-2xl border border-slate-200 bg-white/70 p-6 shadow-sm transition-all duration-300 hover:shadow-lg hover:-translate-y-1 backdrop-blur-sm"
        >
          <div className="flex items-start justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">{stat.title}</p>
              <p className="mt-2 text-2xl font-bold text-slate-900">{stat.value}</p>
            </div>
            <div className="rounded-xl bg-gradient-to-br from-purple-600 via-violet-500 to-blue-600 p-3 text-lg">
              {stat.icon}
            </div>
          </div>
        </div>
      ))}
    </section>
  )
}

export default ProfileStats
