import { Activity, Calendar, Clock } from 'lucide-react'

const activities = [
  {
    id: 1,
    action: 'New project created',
    user: 'Gorramka Aravind',
    time: '2 hours ago',
  },
  {
    id: 2,
    action: 'Payment processed',
    user: 'System',
    time: '4 hours ago',
  },
  {
    id: 3,
    action: 'Team member added',
    user: 'Priya Sharma',
    time: '1 day ago',
  },
  {
    id: 4,
    action: 'Server backup completed',
    user: 'System',
    time: '2 days ago',
  },
]

const upcomingEvents = [
  {
    id: 1,
    event: 'Q1 Review',
    date: 'Feb 20, 2024',
    type: 'Meeting',
  },
  {
    id: 2,
    event: 'System Maintenance',
    date: 'Feb 15, 2024',
    type: 'Alert',
  },
  {
    id: 3,
    event: 'Team Standup',
    date: 'Feb 16, 2024',
    type: 'Meeting',
  },
]

function ActivityPanel() {
  return (
    <div className="space-y-6">
      {/* Recent Activity */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-purple-600" />
          <h3 className="text-lg font-semibold text-slate-900">Recent Activity</h3>
        </div>

        <div className="mt-4 space-y-3">
          {activities.map((activity) => (
            <div key={activity.id} className="flex items-start gap-3 rounded-lg p-2 hover:bg-slate-50">
              <div className="h-2 w-2 rounded-full bg-purple-600 mt-2 flex-shrink-0"></div>
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900">{activity.action}</p>
                <p className="text-xs text-slate-600">{activity.user}</p>
              </div>
              <span className="flex-shrink-0 text-xs text-slate-500 whitespace-nowrap">{activity.time}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Today's Summary */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Clock className="h-5 w-5 text-blue-600" />
          <h3 className="text-lg font-semibold text-slate-900">Today's Summary</h3>
        </div>

        <div className="mt-4 space-y-2">
          <div className="flex items-center justify-between p-2 text-sm">
            <span className="text-slate-600">New notifications</span>
            <span className="font-semibold text-slate-900">12</span>
          </div>
          <div className="flex items-center justify-between p-2 text-sm">
            <span className="text-slate-600">Unread messages</span>
            <span className="font-semibold text-slate-900">5</span>
          </div>
          <div className="flex items-center justify-between p-2 text-sm">
            <span className="text-slate-600">Pending tasks</span>
            <span className="font-semibold text-slate-900">8</span>
          </div>
          <div className="flex items-center justify-between p-2 text-sm">
            <span className="text-slate-600">Completed tasks</span>
            <span className="font-semibold text-green-600">14</span>
          </div>
        </div>
      </div>

      {/* Upcoming Events */}
      <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Calendar className="h-5 w-5 text-green-600" />
          <h3 className="text-lg font-semibold text-slate-900">Upcoming Events</h3>
        </div>

        <div className="mt-4 space-y-3">
          {upcomingEvents.map((event) => (
            <div key={event.id} className="flex items-start gap-3 rounded-lg border border-slate-200 bg-slate-50 p-3">
              <div className="flex-1 min-w-0">
                <p className="text-sm font-medium text-slate-900">{event.event}</p>
                <p className="text-xs text-slate-600">{event.date}</p>
              </div>
              <span className="flex-shrink-0">
                {event.type === 'Meeting' ? (
                  <span className="inline-flex items-center rounded-full bg-blue-100 px-2 py-0.5 text-xs font-medium text-blue-700">
                    Meeting
                  </span>
                ) : (
                  <span className="inline-flex items-center rounded-full bg-yellow-100 px-2 py-0.5 text-xs font-medium text-yellow-700">
                    Alert
                  </span>
                )}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}

export default ActivityPanel
