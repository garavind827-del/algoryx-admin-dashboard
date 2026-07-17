import {
  Download,
  FileText,
  FolderPlus,
  UserPlus,
} from 'lucide-react'

const actions = [
  {
    label: 'Create User',
    icon: UserPlus,
    color: 'from-violet-500 to-purple-600',
  },
  {
    label: 'New Project',
    icon: FolderPlus,
    color: 'from-blue-500 to-cyan-500',
  },
  {
    label: 'Generate Report',
    icon: FileText,
    color: 'from-emerald-500 to-green-600',
  },
  {
    label: 'Export Data',
    icon: Download,
    color: 'from-orange-500 to-amber-500',
  },
]

function QuickActions() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-violet-300 hover:shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Quick Actions
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Shortcuts for common tasks
          </p>
        </div>

        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
          4 Actions
        </span>
      </div>

      <div className="mt-6 grid grid-cols-2 gap-4">
        {actions.map(({ label, icon: Icon, color }) => (
          <button
            key={label}
            type="button"
            className="group flex min-h-32 flex-col items-center justify-center gap-4 rounded-2xl border border-slate-200 bg-white p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-violet-500 focus:ring-offset-2"
          >
            <div
              className={`rounded-2xl bg-gradient-to-br ${color} p-4 text-white shadow-md transition-transform duration-300 group-hover:scale-110`}
            >
              <Icon className="h-6 w-6" />
            </div>

            <span className="text-sm font-semibold text-slate-700">
              {label}
            </span>
          </button>
        ))}
      </div>
    </section>
  )
}

export default QuickActions