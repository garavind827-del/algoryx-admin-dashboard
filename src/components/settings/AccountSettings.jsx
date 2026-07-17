import {
  User,
  Mail,
  Phone,
  Building2,
  Briefcase,
  Calendar,
  Camera,
  BadgeCheck,
} from 'lucide-react'

function AccountSettings() {
  return (
    <div className="rounded-3xl border border-slate-200 bg-white p-8 shadow-sm">
      {/* Header */}
      <div className="flex items-center gap-3">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 text-white">
          <User className="h-6 w-6" />
        </div>

        <div>
          <h3 className="text-xl font-bold text-slate-900">
            Account Settings
          </h3>
          <p className="text-sm text-slate-500">
            Manage your account information and profile details.
          </p>
        </div>
      </div>

      {/* Profile Card */}
      <div className="mt-8 flex flex-col items-center gap-6 rounded-2xl border border-slate-200 bg-gradient-to-r from-slate-50 to-purple-50 p-6 md:flex-row">
        <div className="relative">
          <img
            src="https://ui-avatars.com/api/?name=Gorramka+Aravind&background=7c3aed&color=fff&size=128"
            alt="Profile"
            className="h-24 w-24 rounded-full border-4 border-white object-cover shadow-lg"
          />

          <button
            className="absolute bottom-0 right-0 flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg transition-all duration-300 hover:scale-105"
          >
            <Camera className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 text-center md:text-left">
          <div className="flex flex-col gap-2 md:flex-row md:items-center">
            <h2 className="text-2xl font-bold text-slate-900">
              Gorramka Aravind
            </h2>

            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-3 py-1 text-xs font-semibold text-emerald-700">
              <BadgeCheck className="h-3.5 w-3.5" />
              Verified
            </span>
          </div>

          <p className="mt-2 text-slate-600">
            Senior React Developer • Engineering Department
          </p>

          <p className="mt-1 text-sm text-slate-500">
            Passionate about building scalable web applications with modern UI
            and exceptional user experience.
          </p>
        </div>
      </div>

      {/* Information */}
      <div className="mt-8 grid gap-6 md:grid-cols-2">
        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <User className="h-4 w-4 text-purple-600" />
            Full Name
          </label>

          <input
            type="text"
            defaultValue="Gorramka Aravind"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <Mail className="h-4 w-4 text-purple-600" />
            Email Address
          </label>

          <input
            type="email"
            defaultValue="aravind@algoryx.com"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <Phone className="h-4 w-4 text-purple-600" />
            Phone Number
          </label>

          <input
            type="text"
            defaultValue="+91 98765 43210"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <Building2 className="h-4 w-4 text-purple-600" />
            Department
          </label>

          <input
            type="text"
            defaultValue="Engineering"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <Briefcase className="h-4 w-4 text-purple-600" />
            Job Role
          </label>

          <input
            type="text"
            defaultValue="Senior React Developer"
            className="w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition-all focus:border-purple-500 focus:ring-2 focus:ring-purple-200"
          />
        </div>

        <div>
          <label className="mb-2 flex items-center gap-2 text-sm font-medium text-slate-700">
            <Calendar className="h-4 w-4 text-purple-600" />
            Member Since
          </label>

          <input
            type="text"
            defaultValue="14 July 2024"
            readOnly
            className="w-full cursor-not-allowed rounded-xl border border-slate-200 bg-slate-100 px-4 py-3 text-sm text-slate-600"
          />
        </div>
      </div>
    </div>
  )
}

export default AccountSettings