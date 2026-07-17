import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from 'recharts'

const ordersData = [
  { name: 'Completed', value: 72, color: '#7c3aed' },
  { name: 'Pending', value: 20, color: '#3b82f6' },
  { name: 'Cancelled', value: 8, color: '#cbd5e1' },
]

function OrdersPieChart() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-violet-300 hover:shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Order Status
          </h2>
          <p className="mt-1 text-sm text-slate-500">
            Distribution of current orders
          </p>
        </div>

        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
          100 Orders
        </span>
      </div>

      <div className="mt-6 h-72">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={ordersData}
              dataKey="value"
              nameKey="name"
              cx="50%"
              cy="45%"
              innerRadius={60}
              outerRadius={90}
              paddingAngle={4}
            >
              {ordersData.map((order) => (
                <Cell key={order.name} fill={order.color} />
              ))}
            </Pie>

            <Tooltip
              contentStyle={{
                borderRadius: '12px',
                border: '1px solid #e2e8f0',
                boxShadow: '0 10px 30px rgba(0,0,0,0.08)',
                backgroundColor: '#ffffff',
              }}
              formatter={(value) => [`${value}%`, 'Orders']}
            />

            <Legend
              iconType="circle"
              iconSize={10}
              verticalAlign="bottom"
              wrapperStyle={{
                fontSize: '13px',
                color: '#475569',
                paddingTop: '12px',
              }}
            />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </section>
  )
}

export default OrdersPieChart