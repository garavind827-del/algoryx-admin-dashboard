const products = [
  {
    name: 'Premium CRM',
    category: 'Customer Management',
    sales: 860,
    progress: 100,
  },
  {
    name: 'Business Suite',
    category: 'Operations',
    sales: 742,
    progress: 86,
  },
  {
    name: 'Analytics Pro',
    category: 'Business Intelligence',
    sales: 615,
    progress: 72,
  },
  {
    name: 'HR Management',
    category: 'People Operations',
    sales: 498,
    progress: 58,
  },
  {
    name: 'Finance Dashboard',
    category: 'Financial Planning',
    sales: 396,
    progress: 46,
  },
]

function TopProducts() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-violet-300 hover:shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Top Products
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Best-performing products this month
          </p>
        </div>

        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
          Top 5
        </span>
      </div>

      <ul className="mt-6 space-y-5">
        {products.map((product) => (
          <li
            key={product.name}
            className="rounded-xl p-3 transition-colors duration-300 hover:bg-slate-50"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-900">
                  {product.name}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {product.category}
                </p>
              </div>

              <div className="text-right">
                <p className="text-lg font-bold text-violet-600">
                  {product.sales}
                </p>

                <p className="text-xs text-slate-500">
                  Sales
                </p>
              </div>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all duration-700"
                style={{ width: `${product.progress}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </section>
  )
}

export default TopProducts