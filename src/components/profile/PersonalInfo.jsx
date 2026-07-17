function PersonalInfo() {
  const info = {
    fullName: 'Gorramka Aravind',
    email: 'aravind@algoryx.com',
    phone: '+91 91213 91173',
    department: 'Engineering',
    role: 'Senior React Developer',
    address: '123 Tech Street, Whitefield',
    city: 'Hyderabad',
    state: 'Telangana',
    country: 'India',
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Personal Information</h3>

      <div className="mt-6 grid gap-6 md:grid-cols-2">
        <div>
          <label className="block text-sm font-medium text-slate-900">Full Name</label>
          <p className="mt-1 text-sm text-slate-600">{info.fullName}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-900">Email</label>
          <p className="mt-1 text-sm text-slate-600">{info.email}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-900">Phone</label>
          <p className="mt-1 text-sm text-slate-600">{info.phone}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-900">Department</label>
          <p className="mt-1 text-sm text-slate-600">{info.department}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-900">Role</label>
          <p className="mt-1 text-sm text-slate-600">{info.role}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-900">Address</label>
          <p className="mt-1 text-sm text-slate-600">{info.address}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-900">City</label>
          <p className="mt-1 text-sm text-slate-600">{info.city}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-900">State</label>
          <p className="mt-1 text-sm text-slate-600">{info.state}</p>
        </div>

        <div>
          <label className="block text-sm font-medium text-slate-900">Country</label>
          <p className="mt-1 text-sm text-slate-600">{info.country}</p>
        </div>
      </div>
    </div>
  )
}

export default PersonalInfo
