import { Search, Download, ChevronDown, Calendar } from 'lucide-react'

function OrderSearchBar() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex flex-col gap-4">
        {/* First Row - Search */}
        <div className="flex-1">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 h-5 w-5 -translate-y-1/2 transform text-slate-400" />
            <input
              type="text"
              placeholder="Search by order ID or customer name..."
              className="w-full rounded-lg border border-slate-200 bg-white pl-10 pr-4 py-2 text-sm placeholder-slate-500 focus:border-purple-500 focus:outline-none focus:ring-1 focus:ring-purple-500"
            />
          </div>
        </div>

        {/* Second Row - Filters */}
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
          {/* Status Dropdown */}
          <div className="relative">
            <button className="flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 sm:w-auto">
              <span>Status</span>
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          {/* Payment Dropdown */}
          <div className="relative">
            <button className="flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 sm:w-auto">
              <span>Payment</span>
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          {/* Date Filter */}
          <div className="relative">
            <button className="flex w-full items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50 sm:w-auto">
              <Calendar className="h-4 w-4" />
              <span className="hidden sm:inline">Date</span>
              <ChevronDown className="h-4 w-4" />
            </button>
          </div>

          {/* Export Button */}
          <button className="flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-700 hover:bg-slate-50">
            <Download className="h-4 w-4" />
            <span className="hidden sm:inline">Export</span>
          </button>
        </div>
      </div>
    </div>
  )
}

export default OrderSearchBar
