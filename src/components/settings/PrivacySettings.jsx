import {
  Lock,
  Eye,
  Users,
  FileText,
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

function PrivacySettings() {
  const items = [
    {
      title: 'Profile Visibility',
      description: 'Allow team members to view your public profile.',
      icon: Eye,
      enabled: true,
      color: 'bg-blue-100 text-blue-600',
    },
    {
      title: 'Show Online Status',
      description: 'Display your online presence to teammates.',
      icon: Users,
      enabled: false,
      color: 'bg-purple-100 text-purple-600',
    },
    {
      title: 'Activity Sharing',
      description: 'Share project activity with your organization.',
      icon: FileText,
      enabled: true,
      color: 'bg-emerald-100 text-emerald-600',
    },
    {
      title: 'Analytics Data Collection',
      description: 'Help improve the platform with anonymous usage data.',
      icon: Lock,
      enabled: false,
      color: 'bg-orange-100 text-orange-600',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 text-white">
            <ShieldCheck className="h-7 w-7" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Privacy Settings
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Manage your visibility, privacy and data preferences.
            </p>
          </div>
        </div>
      </div>

      {items.map((item) => {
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

      <div className="rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-green-50 p-5">
        <h4 className="font-semibold text-emerald-700">
          Privacy Protected
        </h4>

        <p className="mt-1 text-sm text-emerald-600">
          Your personal information is encrypted and protected according to industry best practices.
        </p>
      </div>
    </div>
  )
}

export default PrivacySettings