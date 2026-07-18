const orders = [
  {
    id: '#ORD-1048',
    customer: 'Aravind',
    product: 'Growth Plan',
    amount: '₹24,900',
    status: 'Completed',
    date: 'Jul 16, 2026',
  },
  {
    id: '#ORD-1047',
    customer: 'Reena',
    product: 'Business Suite',
    amount: '₹18,900',
    status: 'Pending',
    date: 'Jul 15, 2026',
  },
  {
    id: '#ORD-1046',
    customer: 'Rakesh',
    product: 'Enterprise Plan',
    amount: '₹79,900',
    status: 'Completed',
    date: 'Jul 15, 2026',
  },
  {
    id: '#ORD-1045',
    customer: 'Sneha Reddy',
    product: 'Analytics Pro',
    amount: '₹7,900',
    status: 'Cancelled',
    date: 'Jul 14, 2026',
  },
  {
    id: '#ORD-1044',
    customer: 'Shiva',
    product: 'Marketing Hub',
    amount: '₹24,900',
    status: 'Completed',
    date: 'Jul 14, 2026',
  },
  {
    id: '#ORD-1043',
    customer: 'Rahul',
    product: 'HR Management',
    amount: '₹18,900',
    status: 'Pending',
    date: 'Jul 13, 2026',
  },
  {
    id: '#ORD-1042',
    customer: 'Vivek Patel',
    product: 'Inventory System',
    amount: '₹7,900',
    status: 'Completed',
    date: 'Jul 13, 2026',
  },
]

const statusStyles = {
  Completed:
    'bg-emerald-50 text-emerald-700 ring-1 ring-emerald-200',
  Pending:
    'bg-amber-50 text-amber-700 ring-1 ring-amber-200',
  Cancelled:
    'bg-red-50 text-red-700 ring-1 ring-red-200',
}

function RecentOrders() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-violet-300 hover:shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Recent Orders
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Latest transactions across your workspace
          </p>
        </div>

        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
          {orders.length} Orders
        </span>
      </div>

      <div className="mt-6 overflow-x-auto rounded-xl">
        <table className="min-w-[720px] w-full text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wider text-slate-500">
            <tr>
              <th className="px-4 py-3 font-semibold">Order ID</th>
              <th className="px-4 py-3 font-semibold">Customer</th>
              <th className="px-4 py-3 font-semibold">Product</th>
              <th className="px-4 py-3 font-semibold">Amount</th>
              <th className="px-4 py-3 font-semibold">Status</th>
              <th className="px-4 py-3 font-semibold">Date</th>
            </tr>
          </thead>

          <tbody className="divide-y divide-slate-100">
            {orders.map((order) => (
              <tr
                key={order.id}
                className="whitespace-nowrap transition-colors duration-200 hover:bg-violet-50"
              >
                <td className="px-4 py-4 font-semibold text-slate-900">
                  {order.id}
                </td>

                <td className="px-4 py-4 text-slate-700">
                  {order.customer}
                </td>

                <td className="px-4 py-4 text-slate-600">
                  {order.product}
                </td>

                <td className="px-4 py-4 font-semibold text-slate-900">
                  {order.amount}
                </td>

                <td className="px-4 py-4">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${statusStyles[order.status]}`}
                  >
                    {order.status}
                  </span>
                </td>

                <td className="px-4 py-4 text-slate-500">
                  {order.date}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  )
}

export default RecentOrders