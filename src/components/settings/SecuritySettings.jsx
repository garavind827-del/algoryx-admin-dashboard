import {
  Lock,
  Smartphone,
  Mail,
  Monitor,
  ShieldCheck,
  LogOut,
  BadgeCheck,
  ChevronRight,
} from 'lucide-react'

function SecuritySettings() {
  return (
    <div className="space-y-6">
      {/* Security Score */}
      <div className="rounded-3xl border border-emerald-200 bg-gradient-to-r from-emerald-50 to-green-50 p-6 shadow-sm">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-500 text-white">
              <ShieldCheck className="h-7 w-7" />
            </div>

            <div>
              <h3 className="text-lg font-bold text-slate-900">
                Security Score
              </h3>

              <p className="mt-1 text-sm text-slate-600">
                Your account security is excellent.
              </p>
            </div>
          </div>

          <div className="text-right">
            <h2 className="text-3xl font-bold text-emerald-600">98%</h2>
            <p className="text-sm text-slate-500">Protected</p>
          </div>
        </div>

        <div className="mt-5 h-3 overflow-hidden rounded-full bg-emerald-100">
          <div className="h-full w-[98%] rounded-full bg-gradient-to-r from-emerald-500 to-green-500"></div>
        </div>
      </div>

      {/* Password */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg">
        <div className="flex items-start justify-between">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-purple-100">
              <Lock className="h-6 w-6 text-purple-600" />
            </div>

            <div>
              <h4 className="font-semibold text-slate-900">
                Password
              </h4>

              <p className="mt-1 text-sm text-slate-600">
                Last updated 28 days ago.
              </p>

              <div className="mt-4">
                <div className="flex justify-between text-xs text-slate-500">
                  <span>Password Strength</span>
                  <span className="font-semibold text-emerald-600">
                    Strong
                  </span>
                </div>

                <div className="mt-2 h-2 rounded-full bg-slate-100">
                  <div className="h-2 w-[88%] rounded-full bg-gradient-to-r from-emerald-500 to-green-500"></div>
                </div>
              </div>
            </div>
          </div>

          <button className="rounded-xl bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 px-5 py-2 text-sm font-medium text-white transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg">
            Update
          </button>
        </div>
      </div>

      {/* Two Factor */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg">
        <div className="flex items-start justify-between">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100">
              <Smartphone className="h-6 w-6 text-blue-600" />
            </div>

            <div>
              <h4 className="font-semibold text-slate-900">
                Two-Factor Authentication
              </h4>

              <p className="mt-1 text-sm text-slate-600">
                Add an extra layer of security.
              </p>

              <span className="mt-3 inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
                <BadgeCheck className="h-3.5 w-3.5" />
                Enabled
              </span>
            </div>
          </div>

          <button className="rounded-xl border border-slate-200 px-5 py-2 text-sm font-medium transition-all duration-300 hover:bg-slate-50">
            Manage
          </button>
        </div>
      </div>

      {/* Recovery Email */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg">
        <div className="flex items-start justify-between">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-100">
              <Mail className="h-6 w-6 text-orange-600" />
            </div>

            <div>
              <h4 className="font-semibold text-slate-900">
                Recovery Email
              </h4>

              <p className="mt-1 text-sm text-slate-600">
                aravind.recovery@algoryx.com
              </p>
            </div>
          </div>

          <button className="rounded-xl border border-slate-200 px-5 py-2 text-sm font-medium transition hover:bg-slate-50">
            Change
          </button>
        </div>
      </div>

      {/* Active Device */}
      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:shadow-lg">
        <div className="flex items-start justify-between">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100">
              <Monitor className="h-6 w-6 text-slate-700" />
            </div>

            <div>
              <h4 className="font-semibold text-slate-900">
                Active Device
              </h4>

              <p className="mt-1 text-sm text-slate-600">
                Windows • Chrome • Hyderabad, India
              </p>

              <p className="mt-2 text-xs text-emerald-600">
                Current Session
              </p>
            </div>
          </div>

          <ChevronRight className="h-5 w-5 text-slate-400" />
        </div>
      </div>

      {/* Sign Out */}
      <div className="rounded-3xl border border-red-200 bg-red-50 p-6 shadow-sm">
        <div className="flex items-start justify-between">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-red-100">
              <LogOut className="h-6 w-6 text-red-600" />
            </div>

            <div>
              <h4 className="font-semibold text-red-700">
                Sign Out All Devices
              </h4>

              <p className="mt-1 text-sm text-red-600">
                End all active sessions except this device.
              </p>
            </div>
          </div>

          <button className="rounded-xl bg-red-600 px-5 py-2 text-sm font-medium text-white transition-all duration-300 hover:bg-red-700 hover:shadow-lg">
            Sign Out
          </button>
        </div>
      </div>
    </div>
  )
}

export default SecuritySettings