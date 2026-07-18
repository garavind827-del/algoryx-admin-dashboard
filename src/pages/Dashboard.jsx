import {
  FolderKanban,
  ShoppingCart,
  IndianRupee,
  Users,
} from 'lucide-react'
import ActivityTimeline from '../components/dashboard/ActivityTimeline'
import OrdersPieChart from '../components/dashboard/OrdersPieChart'
import RecentOrders from '../components/dashboard/RecentOrders'
import RevenueChart from '../components/dashboard/RevenueChart'
import SalesChart from '../components/dashboard/SalesChart'
import StatCard from '../components/dashboard/StatCard'
import QuickActions from '../components/dashboard/QuickActions'
import TeamPerformance from '../components/dashboard/TeamPerformance'
import TopProducts from '../components/dashboard/TopProducts'

const dashboardStats = [
  {
    title: 'Total Users',
    value: '12,540',
    change: '+12%',
    subtitle: 'Compared to last month',
    icon: Users,
  },
  {
    title: 'Revenue',
    value: '₹84,20,000',
    change: '+18%',
    subtitle: 'Monthly Revenue',
    icon: IndianRupee,
  },
  {
    title: 'Orders',
    value: '1,248',
    change: '+7%',
    subtitle: 'Completed Orders',
    icon: ShoppingCart,
  },
  {
    title: 'Projects',
    value: '34',
    change: '+5%',
    subtitle: 'Active Projects',
    icon: FolderKanban,
  },
]

function Dashboard() {
  const currentDate = new Intl.DateTimeFormat('en-US', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date())

  return (
    <main className="flex-1 bg-slate-50 p-6 sm:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm font-medium text-slate-500 mb-3">
              Home <span aria-hidden="true" className="mx-2 text-slate-300">/</span> Dashboard
            </nav>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">
              Dashboard
            </h1>
            <p className="mt-2 text-base text-slate-600">
              Welcome back! Here&apos;s what&apos;s happening today.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4">
            <p className="text-sm font-medium text-slate-500">{currentDate}</p>
            <button
              type="button"
              className="rounded-xl bg-gradient-to-br from-purple-600 via-violet-500 to-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-md transition-all duration-200 hover:shadow-lg hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2"
            >
              Generate Report
            </button>
          </div>
        </div>

        <section
          aria-label="Key performance indicators"
          className="mt-8 grid gap-5 sm:grid-cols-2 xl:grid-cols-4"
        >
          {dashboardStats.map((stat) => (
            <StatCard key={stat.title} {...stat} />
          ))}
        </section>

        <section aria-label="Analytics" className="mt-8 grid gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RevenueChart />
          </div>
          <OrdersPieChart />
        </section>

        <section aria-label="Sales analytics" className="mt-5">
          <SalesChart />
        </section>

        <section aria-label="Business information" className="mt-5 grid gap-5 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <RecentOrders />
          </div>
          <ActivityTimeline />
        </section>

        <section aria-label="Business widgets" className="mt-5 grid gap-5 lg:grid-cols-2">
          <TopProducts />
          <QuickActions />
        </section>

        <section aria-label="Team performance" className="mt-5">
          <TeamPerformance />
        </section>
      </div>
    </main>
  )
}

export default Dashboard
