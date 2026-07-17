import {
  DollarSign,
  ShoppingCart,
  Users,
  TrendingUp,
  Zap,
  Download,
  PackageCheck,
  UserPlus,
  CircleDollarSign,
} from 'lucide-react'
import {
  ResponsiveContainer,
  LineChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Line,
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  Legend,
} from 'recharts'

// --- DUMMY DATA (SELF-CONTAINED) ---
const analyticsStats = [
  { title: 'Revenue', value: '₹7,24,500', change: '+22%', icon: DollarSign },
  { title: 'Orders', value: '1,428', change: '+12.5%', icon: ShoppingCart },
  { title: 'Customers', value: '856', change: '+30.1%', icon: Users },
  { title: 'Conversion', value: '4.8%', change: '+2.4%', icon: TrendingUp },
  { title: 'Growth', value: '+48%', change: '+5%', icon: Zap },
]

const revenueData = [
  { month: 'Jan', revenue: 42000 }, { month: 'Feb', revenue: 48500 }, { month: 'Mar', revenue: 46200 },
  { month: 'Apr', revenue: 54800 }, { month: 'May', revenue: 61200 }, { month: 'Jun', revenue: 68400 },
  { month: 'Jul', revenue: 75100 },
]

const salesData = [
  { month: 'Jan', sales: 320 }, { month: 'Feb', sales: 410 }, { month: 'Mar', sales: 380 },
  { month: 'Apr', sales: 470 }, { month: 'May', sales: 520 }, { month: 'Jun', sales: 590 },
  { month: 'Jul', sales: 640 },
]

const trafficData = [
  { name: 'Direct', value: 45, color: '#6d28d9' },
  { name: 'Organic Search', value: 30, color: '#4f46e5' },
  { name: 'Referral', value: 15, color: '#2563eb' },
  { name: 'Social', value: 10, color: '#3b82f6' },
]

const topProducts = [
  { name: 'Premium SaaS Plan', sales: 860, revenue: '₹2,14,140' },
  { name: 'Business Suite', sales: 742, revenue: '₹5,92,858' },
  { name: 'Analytics Pro', sales: 615, revenue: '₹48,585' },
]

const recentActivity = [
  { icon: PackageCheck, text: 'Order #ORD-1058 completed', time: '5m ago' },
  { icon: UserPlus, text: 'New user "Priya Sharma" signed up', time: '1h ago' },
  { icon: CircleDollarSign, text: 'Payment of ₹799 received', time: '3h ago' },
]

// --- HELPER COMPONENTS (SELF-CONTAINED) ---

const StatCard = ({ stat }) => (
  <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lg">
    <div className="flex items-start justify-between">
      <div className="flex flex-col">
        <p className="text-sm font-medium text-slate-500">{stat.title}</p>
        <p className="mt-1 text-2xl font-bold text-slate-900">{stat.value}</p>
      </div>
      <div className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-violet-600 transition-colors duration-300 group-hover:bg-violet-100">
        <stat.icon className="h-5 w-5" />
      </div>
    </div>
    <div className="mt-2 flex items-center gap-1 text-xs">
      <span className="font-semibold text-emerald-600">{stat.change}</span>
      <span className="text-slate-500">vs. last month</span>
    </div>
  </div>
)

const CustomTooltip = ({ active, payload, label }) => {
  if (active && payload && payload.length) {
    return (
      <div className="rounded-xl border border-slate-200 bg-white/80 p-3 shadow-lg backdrop-blur-sm">
        <p className="text-sm font-semibold text-slate-800">{label}</p>
        <p className="text-sm text-violet-600">
          {payload[0].name}: {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'INR', minimumFractionDigits: 0 }).format(payload[0].value)}
        </p>
      </div>
    )
  }
  return null
}

function Analytics() {
  return (
    <main className="flex-1 bg-slate-50 p-6 sm:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm font-medium text-slate-500 mb-3">
              Home <span aria-hidden="true" className="mx-2 text-slate-300">/</span> Analytics
            </nav>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">Analytics</h1>
            <p className="mt-2 text-base text-slate-600">Monitor business performance and key metrics.</p>
          </div>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-purple-600 via-violet-500 to-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <Download className="h-4 w-4" />
            Export Report
          </button>
        </div>

        {/* Analytics Summary Cards */}
        <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-5">
          {analyticsStats.map((stat) => (
            <StatCard key={stat.title} stat={stat} />
          ))}
        </section>

        {/* Charts Section */}
        <section className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Monthly Revenue Chart */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-violet-300 hover:shadow-xl lg:col-span-2">
            <h3 className="text-lg font-semibold text-slate-900">Monthly Revenue</h3>
            <div className="mt-6 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={revenueData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tickFormatter={(value) => `₹${value / 1000}k`} tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip content={<CustomTooltip />} cursor={{ stroke: '#c4b5fd', strokeWidth: 1, strokeDasharray: '4 4' }} />
                  <Line type="monotone" dataKey="revenue" name="Revenue" stroke="#7c3aed" strokeWidth={3} dot={{ r: 4, fill: '#7c3aed' }} activeDot={{ r: 8, fill: '#7c3aed', stroke: '#fff', strokeWidth: 2 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Traffic Sources Chart */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-violet-300 hover:shadow-xl">
            <h3 className="text-lg font-semibold text-slate-900">Traffic Sources</h3>
            <div className="mt-6 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie data={trafficData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={60} outerRadius={90} paddingAngle={4} labelLine={false}>
                    {trafficData.map((entry, index) => <Cell key={`cell-${index}`} fill={entry.color} className="focus:outline-none" />)}
                  </Pie>
                  <Tooltip formatter={(value) => `${value}%`} />
                  <Legend iconType="circle" iconSize={10} wrapperStyle={{ fontSize: '13px', paddingTop: '20px' }} />
                </PieChart>
              </ResponsiveContainer>
            </div>
          </div>
        </section>

        <section className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-5">
          {/* Monthly Sales Chart */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-violet-300 hover:shadow-xl lg:col-span-3">
            <h3 className="text-lg font-semibold text-slate-900">Monthly Sales</h3>
            <div className="mt-6 h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={salesData} margin={{ top: 5, right: 20, left: -20, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <YAxis tick={{ fontSize: 12, fill: '#64748b' }} axisLine={false} tickLine={false} />
                  <Tooltip
                    cursor={{ fill: '#f1f5f9' }}
                    contentStyle={{ borderRadius: '12px', border: '1px solid #e2e8f0', background: 'rgba(255,255,255,0.8)', backdropFilter: 'blur(4px)' }}
                  />
                  <Bar dataKey="sales" name="Sales" fill="#8b5cf6" radius={[8, 8, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Insights Section */}
          <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-violet-300 hover:shadow-xl lg:col-span-2">
            <h3 className="text-lg font-semibold text-slate-900">Insights</h3>
            <div className="mt-4 space-y-4">
              {/* Top Products */}
              <div>
                <h4 className="text-sm font-semibold text-slate-700">Top Products</h4>
                <ul className="mt-2 space-y-2">
                  {topProducts.map(product => (
                    <li key={product.name} className="flex justify-between text-sm">
                      <span className="text-slate-600">{product.name}</span>
                      <span className="font-medium text-slate-800">{product.revenue}</span>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Recent Activity */}
              <div className="border-t border-slate-100 pt-4">
                <h4 className="text-sm font-semibold text-slate-700">Recent Activity</h4>
                <ul className="mt-2 space-y-3">
                  {recentActivity.map(activity => (
                    <li key={activity.text} className="flex items-center gap-3">
                      <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-500">
                        <activity.icon className="h-4 w-4" />
                      </div>
                      <div>
                        <p className="text-sm text-slate-700">{activity.text}</p>
                        <p className="text-xs text-slate-400">{activity.time}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
              {/* Revenue Summary */}
              <div className="border-t border-slate-100 pt-4 text-center">
                <p className="text-sm text-slate-500">This Month's Revenue</p>
                <p className="text-3xl font-bold text-slate-900 mt-1">₹75,100</p>
                <p className="text-sm font-semibold text-emerald-600 mt-1">+9.8% from June</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Analytics
