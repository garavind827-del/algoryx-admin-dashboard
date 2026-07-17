import { Package, CheckCircle2, Clock, XCircle } from 'lucide-react'
import OrderSummaryCard from '../components/orders/OrderSummaryCard'
import OrderSearchBar from '../components/orders/OrderSearchBar'
import OrderTable from '../components/orders/OrderTable'
import Pagination from '../components/orders/Pagination'

const orderStats = [
  {
    title: 'Total Orders',
    value: '1,248',
    change: '+12%',
    icon: Package,
  },
  {
    title: 'Completed Orders',
    value: '892',
    change: '+8%',
    icon: CheckCircle2,
  },
  {
    title: 'Pending Orders',
    value: '245',
    change: '+5%',
    icon: Clock,
  },
  {
    title: 'Cancelled Orders',
    value: '111',
    change: '-3%',
    changeType: 'negative',
    icon: XCircle,
  },
]

function Orders() {
  return (
    <main className="flex-1 bg-slate-50 p-6 sm:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm font-medium text-slate-500 mb-3">
              Home <span aria-hidden="true" className="mx-2 text-slate-300">/</span> Orders
            </nav>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">Orders</h1>
            <p className="mt-2 text-base text-slate-600">Manage customer orders and transactions.</p>
          </div>

          <button
            type="button"
            className="w-full rounded-xl bg-gradient-to-br from-purple-600 via-violet-500 to-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-md transition-all duration-200 hover:shadow-lg hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 lg:w-auto"
          >
            + New Order
          </button>
        </div>

        {/* Order Summary Cards */}
        <section aria-label="Order statistics" className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {orderStats.map((stat) => (
            <OrderSummaryCard key={stat.title} {...stat} />
          ))}
        </section>

        {/* Search and Filter Bar */}
        <div className="mt-8">
          <OrderSearchBar />
        </div>

        {/* Orders Table */}
        <div className="mt-6">
          <OrderTable />
        </div>

        {/* Pagination */}
        <div className="mt-6">
          <Pagination />
        </div>
      </div>
    </main>
  )
}

export default Orders
