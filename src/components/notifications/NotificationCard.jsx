import { Eye, Check, Trash2, Info, CheckCircle, AlertCircle, AlertTriangle, AlertOctagon } from 'lucide-react'

const notificationsData = [
  {
    id: 1,
    type: 'Information',
    title: 'Gorramka Aravind created a new project',
    description: 'Enterprise Portal project has been initialized.',
    timestamp: '2 hours ago',
    priority: 'Medium',
    isRead: false,
    avatar: 'GA',
    color: 'bg-blue-500',
  },
  {
    id: 2,
    type: 'Success',
    title: 'Payment received successfully',
    description: 'Invoice #INV-2024-001 has been paid in full.',
    timestamp: '4 hours ago',
    priority: 'High',
    isRead: false,
    avatar: '✓',
    color: 'bg-green-500',
  },
  {
    id: 3,
    type: 'Information',
    title: 'Analytics report generated',
    description: 'Your monthly analytics report is ready for download.',
    timestamp: '1 day ago',
    priority: 'Low',
    isRead: true,
    avatar: 'AR',
    color: 'bg-purple-500',
  },
  {
    id: 4,
    type: 'System',
    title: 'New user registered',
    description: 'Priya Sharma has joined the platform.',
    timestamp: '1 day ago',
    priority: 'Medium',
    isRead: false,
    avatar: 'PS',
    color: 'bg-indigo-500',
  },
  {
    id: 5,
    type: 'Warning',
    title: 'System maintenance scheduled',
    description: 'Scheduled maintenance on 2024-02-15 from 2:00 AM - 4:00 AM IST.',
    timestamp: '2 days ago',
    priority: 'High',
    isRead: true,
    avatar: '!',
    color: 'bg-yellow-500',
  },
  {
    id: 6,
    type: 'Success',
    title: 'Server backup completed',
    description: 'Daily backup has been completed successfully.',
    timestamp: '2 days ago',
    priority: 'Low',
    isRead: true,
    avatar: '✓',
    color: 'bg-green-500',
  },
  {
    id: 7,
    type: 'Error',
    title: 'API endpoint error detected',
    description: '/api/users endpoint returned 500 status code.',
    timestamp: '3 days ago',
    priority: 'High',
    isRead: false,
    avatar: '✕',
    color: 'bg-red-500',
  },
  {
    id: 8,
    type: 'Information',
    title: 'Quarterly review scheduled',
    description: 'Your Q1 2024 review is scheduled for February 20th.',
    timestamp: '3 days ago',
    priority: 'Medium',
    isRead: true,
    avatar: 'SR',
    color: 'bg-cyan-500',
  },
  {
    id: 9,
    type: 'Warning',
    title: 'Storage limit approaching',
    description: 'You have used 85% of your allocated storage.',
    timestamp: '4 days ago',
    priority: 'Medium',
    isRead: false,
    avatar: '↑',
    color: 'bg-orange-500',
  },
  {
    id: 10,
    type: 'Success',
    title: 'Team member added',
    description: 'Akash Singh has been added to the Engineering team.',
    timestamp: '5 days ago',
    priority: 'Low',
    isRead: true,
    avatar: 'AS',
    color: 'bg-lime-500',
  },
]

function getTypeIcon(type) {
  switch (type) {
    case 'Information':
      return Info
    case 'Success':
      return CheckCircle
    case 'Warning':
      return AlertTriangle
    case 'Error':
      return AlertOctagon
    case 'System':
      return Info
    default:
      return Info
  }
}

function getTypeBadge(type) {
  switch (type) {
    case 'Information':
      return (
        <span className="inline-flex items-center rounded-full bg-blue-100 px-2.5 py-0.5 text-xs font-medium text-blue-700">
          {type}
        </span>
      )
    case 'Success':
      return (
        <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
          {type}
        </span>
      )
    case 'Warning':
      return (
        <span className="inline-flex items-center rounded-full bg-yellow-100 px-2.5 py-0.5 text-xs font-medium text-yellow-700">
          {type}
        </span>
      )
    case 'Error':
      return (
        <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700">
          {type}
        </span>
      )
    case 'System':
      return (
        <span className="inline-flex items-center rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-medium text-slate-700">
          {type}
        </span>
      )
    default:
      return null
  }
}

function getPriorityBadge(priority) {
  switch (priority) {
    case 'High':
      return (
        <span className="inline-flex items-center rounded-full bg-red-100 px-2.5 py-0.5 text-xs font-medium text-red-700">
          High
        </span>
      )
    case 'Medium':
      return (
        <span className="inline-flex items-center rounded-full bg-orange-100 px-2.5 py-0.5 text-xs font-medium text-orange-700">
          Medium
        </span>
      )
    case 'Low':
      return (
        <span className="inline-flex items-center rounded-full bg-green-100 px-2.5 py-0.5 text-xs font-medium text-green-700">
          Low
        </span>
      )
    default:
      return null
  }
}

function NotificationCard() {
  return (
    <div className="space-y-3">
      {notificationsData.map((notification) => {
        const TypeIcon = getTypeIcon(notification.type)
        return (
          <div
            key={notification.id}
            className={`rounded-xl border transition-all duration-200 p-4 ${
              notification.isRead
                ? 'border-slate-200 bg-white hover:shadow-md'
                : 'border-purple-200 bg-purple-50/30 hover:shadow-md'
            }`}
          >
            <div className="flex gap-4">
              {/* Avatar */}
              <div
                className={`inline-flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full ${notification.color} text-center text-sm font-semibold text-white`}
              >
                {notification.avatar}
              </div>

              {/* Content */}
              <div className="flex-1">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className={`text-sm font-semibold ${notification.isRead ? 'text-slate-900' : 'text-slate-900 font-bold'}`}>
                        {notification.title}
                      </h3>
                      {!notification.isRead && (
                        <div className="h-2 w-2 rounded-full bg-purple-600"></div>
                      )}
                    </div>
                    <p className="mt-1 text-xs text-slate-600">{notification.description}</p>
                  </div>

                  {/* Badges */}
                  <div className="flex flex-shrink-0 flex-col gap-1 sm:items-end">
                    <div className="flex items-center gap-1.5">
                      {getTypeBadge(notification.type)}
                      {getPriorityBadge(notification.priority)}
                    </div>
                    <span className="text-xs text-slate-500">{notification.timestamp}</span>
                  </div>
                </div>

                {/* Actions */}
                <div className="mt-3 flex items-center gap-1 border-t border-slate-200 pt-3">
                  <button
                    type="button"
                    className="rounded p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                    title="View"
                  >
                    <Eye className="h-4 w-4" />
                  </button>
                  {!notification.isRead && (
                    <button
                      type="button"
                      className="rounded p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      title="Mark as read"
                    >
                      <Check className="h-4 w-4" />
                    </button>
                  )}
                  <button
                    type="button"
                    className="rounded p-1.5 text-slate-600 hover:bg-red-50 hover:text-red-600"
                    title="Delete"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default NotificationCard
