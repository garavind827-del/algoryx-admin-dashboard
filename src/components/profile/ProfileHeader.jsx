import { Mail, Phone, MapPin, Calendar, Badge } from 'lucide-react'

function ProfileHeader() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        {/* Left Side - Avatar and Name */}
        <div className="flex items-end gap-6">
          <div className="inline-flex h-24 w-24 items-center justify-center rounded-2xl bg-gradient-to-br from-purple-600 via-violet-500 to-blue-600 text-center text-2xl font-bold text-white">
            GA
          </div>
          <div>
            <h1 className="text-3xl font-bold text-slate-900">Gorramka Aravind</h1>
            <p className="mt-1 text-lg text-slate-600">Senior React Developer</p>
            <div className="mt-2 flex items-center gap-2">
              <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
                Active
              </span>
            </div>
          </div>
        </div>

        {/* Right Side - Key Info */}
        <div className="grid grid-cols-2 gap-4 md:gap-6">
          <div>
            <p className="text-xs text-slate-600">Department</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">Engineering</p>
          </div>
          <div>
            <p className="text-xs text-slate-600">Employee ID</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">EMP-2022-001</p>
          </div>
          <div>
            <p className="text-xs text-slate-600">Location</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">Hyderabad, India</p>
          </div>
          <div>
            <p className="text-xs text-slate-600">Joined</p>
            <p className="mt-1 text-sm font-semibold text-slate-900">Jan 15, 2022</p>
          </div>
        </div>
      </div>

      {/* Contact Info */}
      <div className="mt-6 border-t border-slate-200 pt-6">
        <div className="grid gap-4 md:grid-cols-3">
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-slate-100 p-2">
              <Mail className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-xs text-slate-600">Email</p>
              <p className="text-sm font-medium text-slate-900">aravind@algoryx.com</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-slate-100 p-2">
              <Phone className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-xs text-slate-600">Phone</p>
              <p className="text-sm font-medium text-slate-900">+91 91213 91173</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="rounded-lg bg-slate-100 p-2">
              <MapPin className="h-5 w-5 text-purple-600" />
            </div>
            <div>
              <p className="text-xs text-slate-600">Location</p>
              <p className="text-sm font-medium text-slate-900">Whitefield, Hyderabad</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default ProfileHeader
