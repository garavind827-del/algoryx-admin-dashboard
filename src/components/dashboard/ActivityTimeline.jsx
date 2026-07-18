import {
  ChartNoAxesCombined,
  CircleDollarSign,
  FolderPlus,
  PackageCheck,
  UserPlus,
} from 'lucide-react'

const activities = [
  {
    description: 'New user registered',
    timestamp: '10 minutes ago',
    icon: UserPlus,
    color: 'bg-violet-100 text-violet-600',
  },
  {
    description: 'Payment of ₹18,900 received from Olivia Martin',
    timestamp: '35 minutes ago',
    icon: CircleDollarSign,
    color: 'bg-emerald-100 text-emerald-600',
  },
  {
    description: 'Order #ORD-1048 completed',
    timestamp: '1 hour ago',
    icon: PackageCheck,
    color: 'bg-blue-100 text-blue-600',
  },
  {
    description: 'New project created',
    timestamp: '3 hours ago',
    icon: FolderPlus,
    color: 'bg-orange-100 text-orange-600',
  },
  {
    description: 'Monthly report generated',
    timestamp: '5 hours ago',
    icon: ChartNoAxesCombined,
    color: 'bg-purple-100 text-purple-600',
  },
]

function ActivityTimeline() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-violet-300 hover:shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Activity Timeline
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Recent workspace updates
          </p>
        </div>

        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
          {activities.length} Updates
        </span>
      </div>

      <ol className="mt-6 space-y-5">
        {activities.map(
          ({ description, icon: Icon, timestamp, color }, index) => (
            <li
              key={description}
              className="relative flex gap-4 rounded-xl p-2 transition-colors duration-300 hover:bg-slate-50"
            >
              {index < activities.length - 1 && (
                <span className="absolute left-5 top-12 h-full w-px bg-slate-200" />
              )}

              <div
                className={`relative z-10 rounded-full p-3 shadow-sm ${color}`}
              >
                <Icon className="h-5 w-5" />
              </div>

              <div className="flex-1">
                <p className="font-medium text-slate-900">
                  {description}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {timestamp}
                </p>
              </div>
            </li>
          )
        )}
      </ol>
    </section>
  )
}

export default ActivityTimeline