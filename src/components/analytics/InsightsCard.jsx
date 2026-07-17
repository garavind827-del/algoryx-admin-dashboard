import { TrendingUp, Award, Users, Target } from 'lucide-react'

const insights = [
  {
    icon: TrendingUp,
    label: 'Highest Performing Month',
    value: 'December',
    change: '+48% revenue',
  },
  {
    icon: Award,
    label: 'Best-Selling Product',
    value: 'Enterprise Suite',
    change: '₹2.4M sales',
  },
  {
    icon: Users,
    label: 'Fastest Growing Department',
    value: 'Engineering',
    change: '+35% team size',
  },
  {
    icon: Target,
    label: 'Returning Customer Rate',
    value: '78.5%',
    change: '+12% vs last quarter',
  },
]

function InsightsCard() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Key Insights</h3>
      <p className="mt-1 text-sm text-slate-600">Business performance highlights</p>

      <div className="mt-6 grid gap-4 md:grid-cols-2">
        {insights.map((insight, index) => {
          const Icon = insight.icon
          return (
            <div
              key={index}
              className="flex items-start gap-4 rounded-lg border border-slate-200 bg-slate-50 p-4 transition hover:bg-slate-100"
            >
              <div className="rounded-lg bg-gradient-to-br from-purple-600 via-violet-500 to-blue-600 p-2">
                <Icon className="h-5 w-5 text-white" />
              </div>
              <div className="flex-1">
                <p className="text-xs font-medium text-slate-600">{insight.label}</p>
                <p className="mt-1 text-sm font-semibold text-slate-900">{insight.value}</p>
                <p className="mt-1 text-xs text-green-600">{insight.change}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default InsightsCard
