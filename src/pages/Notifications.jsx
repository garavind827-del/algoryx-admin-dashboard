import { Bell, CheckCheck, MessageSquare, AlertTriangle } from 'lucide-react'
import NotificationSummaryCard from '../components/notifications/NotificationSummaryCard'
import NotificationFilters from '../components/notifications/NotificationFilters'
import NotificationCard from '../components/notifications/NotificationCard'
import ActivityPanel from '../components/notifications/ActivityPanel'

const notificationStats = [
  {
    title: 'Total Notifications',
    value: '48',
    status: 'This month',
    icon: Bell,
  },
  {
    title: 'Unread',
    value: '8',
    status: 'Require action',
    icon: CheckCheck,
  },
  {
    title: 'Alerts',
    value: '3',
    status: 'High priority',
    icon: AlertTriangle,
  },
  {
    title: 'System Messages',
    value: '12',
    status: 'Information',
    icon: MessageSquare,
  },
]

function Notifications() {
  return (
    <main className="flex-1 bg-slate-50 p-6 sm:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm font-medium text-slate-500 mb-3">
              Home <span aria-hidden="true" className="mx-2 text-slate-300">/</span> Notifications
            </nav>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">Notifications</h1>
            <p className="mt-2 text-base text-slate-600">Stay updated with important alerts and messages.</p>
          </div>

          <button
            type="button"
            className="w-full rounded-xl bg-gradient-to-br from-purple-600 via-violet-500 to-blue-600 px-4 py-2.5 text-sm font-medium text-white shadow-md transition-all duration-300
hover:-translate-y-0.5
hover:shadow-xl lg:w-auto"
          >
            ✓ Mark All Read
          </button>
        </div>

        {/* Notification Summary Cards */}
        <section aria-label="Notification statistics" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {notificationStats.map((stat) => (
            <NotificationSummaryCard key={stat.title} {...stat} />
          ))}
        </section>

        {/* Notification Filters */}
        <div className="mt-8">
          <NotificationFilters />
        </div>

        {/* Main Content Grid */}
        <div className="mt-8 grid gap-6 lg:grid-cols-3">
          {/* Notifications List (Spans 2 columns on large screens) */}
          <div className="lg:col-span-2">
            <NotificationCard />
          </div>

          {/* Right Panel */}
          <div>
            <ActivityPanel />
          </div>
        </div>
      </div>
    </main>
  )
}

export default Notifications
