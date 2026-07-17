import {
  Settings,
  User,
  Lock,
  Bell,
  Palette,
  Zap,
  Shield,
  HelpCircle,
  ChevronRight,
} from 'lucide-react'

function SettingsSidebar({ activeSection, setActiveSection }) {
  const sections = [
    { id: 'general', label: 'General', icon: Settings },
    { id: 'account', label: 'Account', icon: User },
    { id: 'security', label: 'Security', icon: Lock },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'integrations', label: 'Integrations', icon: Zap },
    { id: 'privacy', label: 'Privacy', icon: Shield },
    { id: 'support', label: 'Help & Support', icon: HelpCircle },
  ]

  return (
    <aside className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 p-6 text-white">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-white/20 backdrop-blur">
            <Settings className="h-6 w-6" />
          </div>

          <div>
            <h2 className="text-lg font-bold">Settings</h2>
            <p className="text-sm text-purple-100">
              Manage your preferences
            </p>
          </div>
        </div>
      </div>

      {/* Menu */}
      <nav className="space-y-2 p-4">
        {sections.map((section) => {
          const Icon = section.icon
          const isActive = activeSection === section.id

          return (
            <button
              key={section.id}
              onClick={() => setActiveSection(section.id)}
              className={`group relative flex w-full items-center justify-between overflow-hidden rounded-2xl px-4 py-3 transition-all duration-300 ${
                isActive
                  ? 'bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 text-white shadow-lg'
                  : 'text-slate-700 hover:bg-slate-50 hover:shadow-md'
              }`}
            >
              {/* Left */}
              <div className="flex items-center gap-3">
                <div
                  className={`flex h-10 w-10 items-center justify-center rounded-xl transition-all duration-300 ${
                    isActive
                      ? 'bg-white/20'
                      : 'bg-slate-100 group-hover:bg-purple-100'
                  }`}
                >
                  <Icon
                    className={`h-5 w-5 ${
                      isActive
                        ? 'text-white'
                        : 'text-slate-600 group-hover:text-purple-600'
                    }`}
                  />
                </div>

                <span className="text-sm font-semibold">
                  {section.label}
                </span>
              </div>

              <ChevronRight
                className={`h-4 w-4 transition-all duration-300 ${
                  isActive
                    ? 'translate-x-0 opacity-100'
                    : 'opacity-0 group-hover:translate-x-1 group-hover:opacity-100'
                }`}
              />

              {/* Active Indicator */}
              {isActive && (
                <div className="absolute left-0 top-3 h-8 w-1 rounded-r-full bg-white" />
              )}
            </button>
          )
        })}
      </nav>

      {/* Footer */}
      <div className="border-t border-slate-200 bg-slate-50 p-4">
        <div className="rounded-2xl border border-purple-100 bg-gradient-to-r from-purple-50 to-blue-50 p-4">
          <p className="text-xs font-semibold uppercase tracking-wider text-purple-600">
            Premium
          </p>

          <h3 className="mt-1 text-sm font-semibold text-slate-900">
            Your account is secure
          </h3>

          <p className="mt-1 text-xs text-slate-500">
            Two-factor authentication is enabled and your security score is
            excellent.
          </p>
        </div>
      </div>
    </aside>
  )
}

export default SettingsSidebar