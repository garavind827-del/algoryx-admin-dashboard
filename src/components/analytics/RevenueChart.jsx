import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const data = [
  { month: 'Jan', revenue: 42000 },
  { month: 'Feb', revenue: 38000 },
  { month: 'Mar', revenue: 52000 },
  { month: 'Apr', revenue: 61000 },
  { month: 'May', revenue: 55000 },
  { month: 'Jun', revenue: 67000 },
  { month: 'Jul', revenue: 72000 },
  { month: 'Aug', revenue: 68000 },
  { month: 'Sep', revenue: 75000 },
  { month: 'Oct', revenue: 82000 },
  { month: 'Nov', revenue: 88000 },
  { month: 'Dec', revenue: 95000 },
]

function RevenueChart() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Revenue Trend</h3>
      <p className="mt-1 text-sm text-slate-600">Monthly revenue performance</p>
      <div className="mt-6 h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <defs>
              <linearGradient id="gradientStroke" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="rgb(147, 51, 234)" stopOpacity={0.3} />
                <stop offset="100%" stopColor="rgb(147, 51, 234)" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" />
            <XAxis dataKey="month" stroke="#94a3b8" style={{ fontSize: '0.875rem' }} />
            <YAxis stroke="#94a3b8" style={{ fontSize: '0.875rem' }} />
            <Tooltip
              contentStyle={{
                backgroundColor: '#ffffff',
                border: '1px solid #e2e8f0',
                borderRadius: '0.5rem',
                boxShadow: '0 1px 2px 0 rgb(0 0 0 / 0.05)',
              }}
              labelStyle={{ color: '#1e293b' }}
            />
            <Line
              type="monotone"
              dataKey="revenue"
              stroke="url(#gradient)"
              strokeWidth={2}
              dot={{ fill: '#9333ea', r: 4 }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default RevenueChart
