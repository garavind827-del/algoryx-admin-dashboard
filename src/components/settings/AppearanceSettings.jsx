import {
  Palette,
  LayoutDashboard,
  Sparkles,
  Moon,
  Check,
  Crown,
} from 'lucide-react'

function AppearanceSettings() {
  const colors = [
    {
      name: 'Purple',
      gradient: 'from-purple-600 via-violet-500 to-blue-600',
      active: true,
    },
    {
      name: 'Blue',
      gradient: 'from-blue-600 to-cyan-500',
    },
    {
      name: 'Green',
      gradient: 'from-emerald-600 to-green-500',
    },
    {
      name: 'Rose',
      gradient: 'from-rose-600 to-pink-500',
    },
  ]

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 text-white">
            <Palette className="h-7 w-7" />
          </div>

          <div>
            <h3 className="text-xl font-bold text-slate-900">
              Appearance
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Personalize the look and feel of your dashboard.
            </p>
          </div>
        </div>
      </div>

      {/* Layout */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <LayoutDashboard className="h-5 w-5 text-purple-600" />
          <h4 className="text-lg font-semibold text-slate-900">
            Layout Style
          </h4>
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-2">
          {/* Compact */}
          <label className="cursor-pointer overflow-hidden rounded-2xl border-2 border-purple-500 bg-purple-50 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg">
            <input
              type="radio"
              name="layout"
              defaultChecked
              className="hidden"
            />

            <div className="p-5">
              <div className="mb-4 h-28 rounded-xl bg-gradient-to-br from-purple-100 to-blue-100 p-3">
                <div className="grid grid-cols-4 gap-2">
                  <div className="h-16 rounded bg-purple-400"></div>
                  <div className="col-span-3 h-5 rounded bg-white"></div>
                  <div className="col-span-3 h-5 rounded bg-white"></div>
                </div>
              </div>

              <h5 className="font-semibold text-slate-900">
                Compact Layout
              </h5>

              <p className="mt-1 text-sm text-slate-500">
                Fits more content on the screen.
              </p>
            </div>
          </label>

          {/* Comfortable */}
          <label className="cursor-pointer overflow-hidden rounded-2xl border border-slate-200 transition-all duration-300 hover:-translate-y-1 hover:border-purple-300 hover:shadow-lg">
            <input
              type="radio"
              name="layout"
              className="hidden"
            />

            <div className="p-5">
              <div className="mb-4 h-28 rounded-xl bg-slate-100 p-5">
                <div className="space-y-3">
                  <div className="h-5 rounded bg-white"></div>
                  <div className="h-5 rounded bg-white"></div>
                  <div className="h-5 rounded bg-white"></div>
                </div>
              </div>

              <h5 className="font-semibold text-slate-900">
                Comfortable Layout
              </h5>

              <p className="mt-1 text-sm text-slate-500">
                More spacing for better readability.
              </p>
            </div>
          </label>
        </div>
      </div>

      {/* Accent Colors */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-purple-600" />

          <h4 className="text-lg font-semibold text-slate-900">
            Accent Color
          </h4>
        </div>

        <div className="mt-6 flex flex-wrap gap-4">
          {colors.map((color) => (
            <button
              key={color.name}
              className={`relative h-14 w-14 rounded-2xl bg-gradient-to-br ${color.gradient} transition-all duration-300 hover:scale-110 hover:shadow-lg`}
            >
              {color.active && (
                <Check className="absolute inset-0 m-auto h-6 w-6 text-white" />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Glass Effect */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <h4 className="font-semibold text-slate-900">
              Glassmorphism Effects
            </h4>

            <p className="mt-1 text-sm text-slate-500">
              Enable translucent cards with subtle blur.
            </p>
          </div>

          <button className="relative inline-flex h-7 w-12 items-center rounded-full bg-gradient-to-r from-purple-600 to-blue-600">
            <span className="inline-block h-5 w-5 translate-x-6 rounded-full bg-white shadow" />
          </button>
        </div>
      </div>

      {/* Premium */}
      <div className="rounded-3xl border border-amber-200 bg-gradient-to-r from-amber-50 to-yellow-50 p-6 shadow-sm">
        <div className="flex items-center gap-4">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-amber-500 text-white">
            <Moon className="h-6 w-6" />
          </div>

          <div className="flex-1">
            <div className="flex items-center gap-2">
              <h4 className="font-semibold text-slate-900">
                Dark Mode
              </h4>

              <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 px-2 py-1 text-xs font-semibold text-amber-700">
                <Crown className="h-3 w-3" />
                Premium
              </span>
            </div>

            <p className="mt-1 text-sm text-slate-600">
              Unlock Dark Mode and additional themes with the premium plan.
            </p>
          </div>

          <button className="rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 px-5 py-2 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
            Upgrade
          </button>
        </div>
      </div>
    </div>
  )
}

export default AppearanceSettings