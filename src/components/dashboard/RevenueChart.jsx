import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'

const revenueData = [
  { month: 'Jan', revenue: 4200000 },
  { month: 'Feb', revenue: 4850000 },
  { month: 'Mar', revenue: 4620000 },
  { month: 'Apr', revenue: 5480000 },
  { month: 'May', revenue: 6120000 },
  { month: 'Jun', revenue: 6840000 },
]

function RevenueChart() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-violet-300 hover:shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Revenue Overview
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Monthly revenue performance
          </p>
        </div>

        <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
          +12.8%
        </span>
      </div>

      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart
            data={revenueData}
            margin={{ top: 10, right: 15, left: 0, bottom: 0 }}
          >
            <CartesianGrid
              stroke="#e2e8f0"
              strokeDasharray="4 4"
              vertical={false}
            />

            <XAxis
              dataKey="month"
              axisLine={false}
              tickLine={false}
              tick={{
                fill: '#64748b',
                fontSize: 12,
              }}
            />

            <YAxis
              axisLine={false}
              tickLine={false}
              tick={{
                fill: '#64748b',
                fontSize: 12,
              }}
              tickFormatter={(value) => {
                if (value >= 100000) {
                  return `₹${value / 100000}L`
                }
                return `₹${value / 1000}k`
              }}
            />

            <Tooltip
              cursor={{
                stroke: '#8b5cf6',
                strokeWidth: 1,
                strokeDasharray: '4 4',
              }}
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                backgroundColor: '#ffffff',
              }}
              formatter={(value) => [
                new Intl.NumberFormat('en-IN', {
                  style: 'currency',
                  currency: 'INR',
                  minimumFractionDigits: 0,
                }).format(value),
                'Revenue',
              ]}
            />

            <Line
              type="monotone"
              dataKey="revenue"
              stroke="#7c3aed"
              strokeWidth={4}
              dot={{
                r: 3,
                fill: '#7c3aed',
                strokeWidth: 2,
                stroke: '#fff',
              }}
              activeDot={{
                r: 7,
                fill: '#7c3aed',
                stroke: '#fff',
                strokeWidth: 3,
              }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default RevenueChart