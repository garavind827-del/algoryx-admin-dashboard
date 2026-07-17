import {
  Mail,
  Bell,
  MessageSquare,
  AlertCircle,
  FileText,
  Moon,
  ShieldCheck,
} from 'lucide-react'

function Toggle({ enabled = false }) {
  return (
    <button
      type="button"
      className={`relative inline-flex h-7 w-12 items-center rounded-full transition-all duration-300 ${
        enabled
          ? 'bg-gradient-to-r from-purple-600 to-blue-600'
          : 'bg-slate-300'
      }`}
    >
      <span
        className={`inline-block h-5 w-5 rounded-full bg-white shadow transition-transform duration-300 ${
          enabled ? 'translate-x-6' : 'translate-x-1'
        }`}
      />
    </button>
  )
}

function NotificationSettings() {
  const notifications = [
    {
      title: 'Email Notifications',
      description: 'Receive important updates and activity by email.',
      icon: Mail,
      enabled: true,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Push Notifications',
      description: 'Receive instant browser notifications.',
      icon: Bell,
      enabled: true,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'SMS Notifications',
      description: 'Receive SMS alerts for important events.',
      icon: MessageSquare,
      enabled: false,
      color: 'bg-green-100 text-green-600',
    },
    {
      title: 'Project Updates',
      description: 'Notify me whenever project status changes.',
      icon: FileText,
      enabled: true,
      color: 'bg-orange-100 text-orange-600',
    },
    {
      title: 'Security Alerts',
      description: 'Always notify about suspicious login activity.',
      icon: AlertCircle,
      enabled: true,
      color: 'bg-red-100 text-red-600',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 text-white">
            <Bell className="h-7 w-7" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Notification Preferences
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Control how and when you receive notifications.
            </p>
          </div>
        </div>
      </div>

      {/* Notification Cards */}
      {notifications.map((item) => {
        const Icon = item.icon

        return (
          <div
            key={item.title}
            className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div
                  className={`flex h-12 w-12 items-center justify-center rounded-2xl ${item.color}`}
                >
                  <Icon className="h-6 w-6" />
                </div>

                <div>
                  <h4 className="font-semibold text-slate-900">
                    {item.title}
                  </h4>

                  <p className="mt-1 text-sm text-slate-500">
                    {item.description}
                  </p>
                </div>
              </div>

              <Toggle enabled={item.enabled} />
            </div>
          </div>
        )
      })}

      {/* Do Not Disturb */}
      <div className="rounded-3xl border border-slate-200 bg-gradient-to-r from-slate-50 to-purple-50 p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-indigo-100">
              <Moon className="h-6 w-6 text-indigo-600" />
            </div>

            <div>
              <h4 className="font-semibold text-slate-900">
                Do Not Disturb
              </h4>

              <p className="text-sm text-slate-500">
                Silence non-critical notifications between 10:00 PM and 7:00 AM.
              </p>
            </div>
          </div>

          <Toggle enabled={false} />
        </div>
      </div>

      {/* Security Notice */}
      <div className="rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-green-50 p-5">
        <div className="flex items-center gap-3">
          <ShieldCheck className="h-6 w-6 text-emerald-600" />

          <div>
            <h4 className="font-semibold text-emerald-700">
              Security notifications are always enabled
            </h4>

            <p className="text-sm text-emerald-600">
              Critical login and account security alerts cannot be disabled.
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotificationSettings