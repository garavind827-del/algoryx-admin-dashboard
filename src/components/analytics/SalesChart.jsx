import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from 'recharts'

const data = [
  { month: 'Jan', sales: 24000, target: 28000 },
  { month: 'Feb', sales: 19000, target: 26000 },
  { month: 'Mar', sales: 29000, target: 32000 },
  { month: 'Apr', sales: 34000, target: 36000 },
  { month: 'May', sales: 28000, target: 30000 },
  { month: 'Jun', sales: 38000, target: 40000 },
  { month: 'Jul', sales: 42000, target: 45000 },
  { month: 'Aug', sales: 38000, target: 42000 },
  { month: 'Sep', sales: 45000, target: 48000 },
  { month: 'Oct', sales: 52000, target: 55000 },
  { month: 'Nov', sales: 58000, target: 60000 },
  { month: 'Dec', sales: 65000, target: 68000 },
]

function SalesChart() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Sales Overview</h3>
      <p className="mt-1 text-sm text-slate-600">Sales vs Target performance</p>
      <div className="mt-6 h-80 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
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
            <Legend />
            <Bar dataKey="sales" fill="#9333ea" radius={[8, 8, 0, 0]} />
            <Bar dataKey="target" fill="#c4b5fd" radius={[8, 8, 0, 0]} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </div>
  )
}

export default SalesChart
