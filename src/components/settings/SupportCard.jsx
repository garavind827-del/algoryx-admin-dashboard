import {
  BookOpen,
  Phone,
  Bug,
  Info,
  ArrowRight,
  Headphones,
} from 'lucide-react'

function SupportCard() {
  const supportItems = [
    {
      id: 1,
      icon: BookOpen,
      title: 'Documentation',
      description: 'Browse guides, tutorials and API documentation.',
      action: 'Open Docs',
      color: 'bg-blue-100 text-blue-600',
    },
    {
      id: 2,
      icon: Phone,
      title: 'Contact Support',
      description: 'Talk to our support team whenever you need help.',
      action: 'Contact',
      color: 'bg-green-100 text-green-600',
    },
    {
      id: 3,
      icon: Bug,
      title: 'Report a Bug',
      description: 'Found an issue? Let our engineering team know.',
      action: 'Report',
      color: 'bg-red-100 text-red-600',
    },
    {
      id: 4,
      icon: Info,
      title: 'System Information',
      description: 'Version 2.1.0 • Latest Stable Release',
      action: 'View Details',
      color: 'bg-purple-100 text-purple-600',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 text-white">
            <Headphones className="h-7 w-7" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Help & Support
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Find documentation, contact support, and manage your system information.
            </p>
          </div>
        </div>
      </div>

      {/* Support Cards */}
      <div className="grid gap-5 md:grid-cols-2">
        {supportItems.map((item) => {
          const Icon = item.icon

          return (
            <div
              key={item.id}
              className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
            >
              <div
                className={`mb-5 flex h-14 w-14 items-center justify-center rounded-2xl ${item.color}`}
              >
                <Icon className="h-7 w-7" />
              </div>

              <h4 className="text-lg font-semibold text-slate-900">
                {item.title}
              </h4>

              <p className="mt-2 text-sm text-slate-500">
                {item.description}
              </p>

              <button
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 px-5 py-2.5 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
              >
                {item.action}
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          )
        })}
      </div>

      {/* Footer */}
      <div className="rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-green-50 p-6">
        <h4 className="font-semibold text-emerald-700">
          Need immediate assistance?
        </h4>

        <p className="mt-2 text-sm text-emerald-600">
          Our support team is available 24/7 to help resolve technical issues and answer your questions.
        </p>
      </div>
    </div>
  )
}

export default SupportCard