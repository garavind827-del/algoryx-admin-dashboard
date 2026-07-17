import {
  Building2,
  Globe,
  Calendar,
  DollarSign,
  Languages,
  Upload,
} from 'lucide-react'

function GeneralSettings() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 text-white">
          <Building2 className="h-6 w-6" />
        </div>

        <div>
          <h3 className="text-xl font-bold text-slate-900">
            General Settings
          </h3>
          <p className="text-sm text-slate-500">
            Configure your workspace preferences and regional settings.
          </p>
        </div>
      </div>

      {/* Logo Upload */}
      <div className="mt-8 rounded-2xl border border-dashed border-slate-300 bg-slate-50 p-6 text-center transition hover:border-purple-400 hover:bg-purple-50">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-purple-100">
          <Upload className="h-6 w-6 text-purple-600" />
        </div>

        <h4 className="mt-3 text-sm font-semibold text-slate-900">
          Upload Organization Logo
        </h4>

        <p className="mt-1 text-xs text-slate-500">
          PNG, JPG or SVG up to 2MB
        </p>

        <button
          className="mt-4 rounded-xl bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 px-5 py-2 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
        >
          Choose File
        </button>
      </div>

      {/* Form */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <Building2 className="h-4 w-4 text-purple-600" />
            Application Name
          </label>

          <input
            type="text"
            defaultValue="Algoryx Admin Dashboard"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-700 outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <Globe className="h-4 w-4 text-purple-600" />
            Website
          </label>

          <input
            type="url"
            defaultValue="https://www.algoryx.in"
            className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <Languages className="h-4 w-4 text-purple-600" />
            Language
          </label>

          <select className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-200">
            <option>English</option>
            <option>Hindi</option>
            <option>Spanish</option>
            <option>French</option>
          </select>
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <Globe className="h-4 w-4 text-purple-600" />
            Time Zone
          </label>

          <select className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-200">
            <option>IST (UTC +05:30)</option>
            <option>UTC (UTC +00:00)</option>
            <option>EST (UTC -05:00)</option>
            <option>PST (UTC -08:00)</option>
          </select>
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <Calendar className="h-4 w-4 text-purple-600" />
            Date Format
          </label>

          <select className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-200">
            <option>DD/MM/YYYY</option>
            <option>MM/DD/YYYY</option>
            <option>YYYY-MM-DD</option>
          </select>
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <DollarSign className="h-4 w-4 text-purple-600" />
            Currency
          </label>

          <select className="w-full rounded-xl border border-slate-200 px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-200">
            <option>INR (₹)</option>
            <option>USD ($)</option>
            <option>EUR (€)</option>
            <option>GBP (£)</option>
          </select>
        </div>
      </div>
    </div>
  )
}

export default GeneralSettings