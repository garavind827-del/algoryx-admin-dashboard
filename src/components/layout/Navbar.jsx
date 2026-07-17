import { Search, Bell } from 'lucide-react'

function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="flex items-center justify-between px-8 py-4">
        {/* Brand */}
        <div className="flex-shrink-0">
          <span className="text-lg font-bold bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 bg-clip-text text-transparent">
            Algoryx
          </span>
        </div>

        {/* Search and Actions */}
        <div className="flex items-center gap-4">
          {/* Search */}
          <div className="relative hidden sm:block">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              placeholder="Search..."
              className="rounded-lg border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-sm text-slate-700 placeholder:text-slate-500 transition focus:bg-white focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:ring-offset-0"
            />
          </div>

          {/* Notification */}
          <button
            aria-label="Notifications"
            className="relative rounded-lg p-2 text-slate-600 transition hover:bg-slate-100"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-1 top-1 h-2 w-2 rounded-full bg-red-500" />
          </button>

          {/* User Profile */}
          <div className="flex items-center gap-3 border-l border-slate-200 pl-4">
            <div className="flex flex-col items-end">
              <p className="text-sm font-medium text-slate-900">Gorramka Aravind</p>
              <p className="text-xs text-slate-500">Senior Developer</p>
            </div>
            <div className="h-10 w-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-white font-medium text-sm">
              GA
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
