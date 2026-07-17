import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from 'recharts'

const data = [
  { month: 'Jan', growth: 12 },
  { month: 'Feb', growth: 15 },
  { month: 'Mar', growth: 18 },
  { month: 'Apr', growth: 22 },
  { month: 'May', growth: 25 },
  { month: 'Jun', growth: 28 },
  { month: 'Jul', growth: 32 },
  { month: 'Aug', growth: 30 },
  { month: 'Sep', growth: 35 },
  { month: 'Oct', growth: 40 },
  { month: 'Nov', growth: 45 },
  { month: 'Dec', growth: 50 },
]

function GrowthChart() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Monthly Growth</h3>
      <p className="mt-1 text-sm text-slate-600">Year-over-year growth percentage</p>
      <div className="mt-6 h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data}>
            <defs>
              <linearGradient id="colorGrowth" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.3} />
                <stop offset="95%" stopColor="#06b6d4" stopOpacity={0} />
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
            <Area
              type="monotone"
              dataKey="growth"
              stroke="#06b6d4"
              fillOpacity={1}
              fill="url(#colorGrowth)"
              strokeWidth={2}
              dot={{ fill: '#06b6d4', r: 4 }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default GrowthChart
