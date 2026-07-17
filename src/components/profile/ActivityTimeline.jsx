import { CheckCircle2, FileText, Users, Clock } from 'lucide-react'

function ActivityTimeline() {
  const activities = [
    {
      id: 1,
      type: 'project',
      title: 'Completed Project',
      description: 'Enterprise Portal v2.0 released',
      timestamp: '2 hours ago',
      icon: CheckCircle2,
      color: 'green',
    },
    {
      id: 2,
      type: 'profile',
      title: 'Updated Profile',
      description: 'Profile information updated',
      timestamp: '1 day ago',
      icon: Users,
      color: 'blue',
    },
    {
      id: 3,
      type: 'report',
      title: 'Created Report',
      description: 'Monthly performance report generated',
      timestamp: '3 days ago',
      icon: FileText,
      color: 'purple',
    },
    {
      id: 4,
      type: 'meeting',
      title: 'Joined Meeting',
      description: 'Team standup meeting completed',
      timestamp: '5 days ago',
      icon: Clock,
      color: 'orange',
    },
    {
      id: 5,
      type: 'task',
      title: 'Submitted Task',
      description: 'Q1 roadmap planning task submitted',
      timestamp: '1 week ago',
      icon: CheckCircle2,
      color: 'green',
    },
  ]

  const getColorClasses = (color) => {
    switch (color) {
      case 'green':
        return 'bg-green-100 text-green-700'
      case 'blue':
        return 'bg-blue-100 text-blue-700'
      case 'purple':
        return 'bg-purple-100 text-purple-700'
      case 'orange':
        return 'bg-orange-100 text-orange-700'
      default:
        return 'bg-slate-100 text-slate-700'
    }
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Recent Activity</h3>

      <div className="mt-6 space-y-4">
        {activities.map((activity, index) => {
          const Icon = activity.icon
          return (
            <div key={activity.id} className="flex gap-4">
              {/* Timeline Dot and Line */}
              <div className="flex flex-col items-center">
                <div className={`rounded-full p-2 ${getColorClasses(activity.color)}`}>
                  <Icon className="h-4 w-4" />
                </div>
                {index !== activities.length - 1 && (
                  <div className="h-8 w-0.5 bg-slate-200 mt-2"></div>
                )}
              </div>

              {/* Content */}
              <div className="flex-1 pb-4">
                <p className="font-medium text-slate-900">{activity.title}</p>
                <p className="text-sm text-slate-600">{activity.description}</p>
                <p className="mt-1 text-xs text-slate-500">{activity.timestamp}</p>
              </div>
            </div>
          )
        })}
      </div>
    </div>
  )
}

export default ActivityTimeline
