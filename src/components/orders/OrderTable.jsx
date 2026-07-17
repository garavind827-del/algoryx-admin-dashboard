import { Eye, Edit2, Trash2 } from 'lucide-react'

const ordersData = [
  {
    id: 'ORD-001',
    customer: 'Rajesh Kumar',
    product: 'Enterprise Suite',
    amount: '₹49,999',
    payment: 'Paid',
    status: 'Completed',
    date: '2024-01-15',
  },
  {
    id: 'ORD-002',
    customer: 'Anjali Verma',
    product: 'Business Suite',
    amount: '₹24,999',
    payment: 'Pending',
    status: 'Pending',
    date: '2024-01-14',
  },
  {
    id: 'ORD-003',
    customer: 'Vikram Singh',
    product: 'AI Analytics',
    amount: '₹34,999',
    payment: 'Paid',
    status: 'Completed',
    date: '2024-01-13',
  },
  {
    id: 'ORD-004',
    customer: 'Neha Patel',
    product: 'Cloud Platform',
    amount: '₹59,999',
    payment: 'Failed',
    status: 'Cancelled',
    date: '2024-01-12',
  },
  {
    id: 'ORD-005',
    customer: 'Arjun Reddy',
    product: 'Developer Toolkit',
    amount: '₹12,499',
    payment: 'Paid',
    status: 'Completed',
    date: '2024-01-11',
  },
  {
    id: 'ORD-006',
    customer: 'Priya Sharma',
    product: 'Automation Pro',
    amount: '₹29,999',
    payment: 'Pending',
    status: 'Processing',
    date: '2024-01-10',
  },
  {
    id: 'ORD-007',
    customer: 'Rohit Gupta',
    product: 'Enterprise Suite',
    amount: '₹49,999',
    payment: 'Paid',
    status: 'Completed',
    date: '2024-01-09',
  },
  {
    id: 'ORD-008',
    customer: 'Divya Iyer',
    product: 'Business Suite',
    amount: '₹24,999',
    payment: 'Pending',
    status: 'Pending',
    date: '2024-01-08',
  },
  {
    id: 'ORD-009',
    customer: 'Karan Nair',
    product: 'Cloud Platform',
    amount: '₹59,999',
    payment: 'Paid',
    status: 'Completed',
    date: '2024-01-07',
  },
  {
    id: 'ORD-010',
    customer: 'Sneha Das',
    product: 'AI Analytics',
    amount: '₹34,999',
    payment: 'Failed',
    status: 'Cancelled',
    date: '2024-01-06',
  },
]

function getStatusBadge(status) {
  switch (status) {
    case 'Completed':
      return (
        <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
          Completed
        </span>
      )
    case 'Pending':
      return (
        <span className="inline-flex items-center rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
          Pending
        </span>
      )
    case 'Cancelled':
      return (
        <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
          Cancelled
        </span>
      )
    case 'Processing':
      return (
        <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
          Processing
        </span>
      )
    default:
      return null
  }
}

function getPaymentBadge(payment) {
  switch (payment) {
    case 'Paid':
      return (
        <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
          Paid
        </span>
      )
    case 'Pending':
      return (
        <span className="inline-flex items-center rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
          Pending
        </span>
      )
    case 'Failed':
      return (
        <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
          Failed
        </span>
      )
    default:
      return null
  }
}

function OrderTable() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900">Order ID</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900">Customer</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900">Product</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900">Amount</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900">Payment</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900">Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900">Date</th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-slate-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {ordersData.map((order) => (
              <tr
                key={order.id}
                className="transition hover:bg-slate-50"
              >
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-slate-900">{order.id}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-600">{order.customer}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-600">{order.product}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-slate-900">{order.amount}</span>
                </td>
                <td className="px-6 py-4">
                  {getPaymentBadge(order.payment)}
                </td>
                <td className="px-6 py-4">
                  {getStatusBadge(order.status)}
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-600">{order.date}</span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex items-center justify-center gap-2">
                    <button
                      type="button"
                      className="rounded p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      title="View"
                    >
                      <Eye className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      className="rounded p-1.5 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      title="Edit"
                    >
                      <Edit2 className="h-4 w-4" />
                    </button>
                    <button
                      type="button"
                      className="rounded p-1.5 text-slate-600 hover:bg-red-50 hover:text-red-600"
                      title="Delete"
                    >
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Card View */}
      <div className="space-y-3 p-4 md:hidden">
        {ordersData.map((order) => (
          <div
            key={order.id}
            className="rounded-lg border border-slate-200 bg-white p-4 transition hover:shadow-md"
          >
            <div className="mb-3 flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">{order.id}</p>
                <p className="text-xs text-slate-600">{order.customer}</p>
              </div>
              <span className="text-sm font-medium text-slate-900">{order.amount}</span>
            </div>

            <div className="mb-3 space-y-1">
              <p className="text-xs text-slate-600">
                <span className="font-medium text-slate-900">Product:</span> {order.product}
              </p>
              <p className="text-xs text-slate-600">
                <span className="font-medium text-slate-900">Date:</span> {order.date}
              </p>
            </div>

            <div className="mb-3 flex items-center gap-2">
              {getPaymentBadge(order.payment)}
              {getStatusBadge(order.status)}
            </div>

            <div className="flex items-center gap-2 border-t border-slate-200 pt-3">
              <button
                type="button"
                className="flex-1 rounded p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                title="View"
              >
                <Eye className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="flex-1 rounded p-2 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                title="Edit"
              >
                <Edit2 className="h-4 w-4" />
              </button>
              <button
                type="button"
                className="flex-1 rounded p-2 text-slate-600 hover:bg-red-50 hover:text-red-600"
                title="Delete"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default OrderTable
