import { Eye, Edit2, Trash2 } from 'lucide-react'

const usersData = [
  {
    id: 1,
    name: 'Gorramka Aravind',
    email: 'aravind@algoryx.com',
    role: 'Senior Developer',
    department: 'Engineering',
    status: 'Active',
    lastLogin: '2 hours ago',
    avatar: 'GA',
    color: 'bg-blue-500',
  },
  {
    id: 2,
    name: 'Priya Sharma',
    email: 'priya.sharma@algoryx.com',
    role: 'Product Manager',
    department: 'Product',
    status: 'Active',
    lastLogin: '1 hour ago',
    avatar: 'PS',
    color: 'bg-purple-500',
  },
  {
    id: 3,
    name: 'Arjun Reddy',
    email: 'arjun.reddy@algoryx.com',
    role: 'UI Designer',
    department: 'Design',
    status: 'Active',
    lastLogin: '3 hours ago',
    avatar: 'AR',
    color: 'bg-pink-500',
  },
  {
    id: 4,
    name: 'Sneha Reddy',
    email: 'sneha.reddy@algoryx.com',
    role: 'QA Engineer',
    department: 'Quality Assurance',
    status: 'Inactive',
    lastLogin: '5 days ago',
    avatar: 'SR',
    color: 'bg-green-500',
  },
  {
    id: 5,
    name: 'Harsha Vardhan',
    email: 'harsha.vardhan@algoryx.com',
    role: 'DevOps Engineer',
    department: 'Infrastructure',
    status: 'Active',
    lastLogin: '30 minutes ago',
    avatar: 'HV',
    color: 'bg-orange-500',
  },
  {
    id: 6,
    name: 'Kiran Kumar',
    email: 'kiran.kumar@algoryx.com',
    role: 'Frontend Developer',
    department: 'Engineering',
    status: 'Pending',
    lastLogin: 'Never',
    avatar: 'KK',
    color: 'bg-red-500',
  },
  {
    id: 7,
    name: 'Pooja Nair',
    email: 'pooja.nair@algoryx.com',
    role: 'Business Analyst',
    department: 'Operations',
    status: 'Active',
    lastLogin: '1 day ago',
    avatar: 'PN',
    color: 'bg-indigo-500',
  },
  {
    id: 8,
    name: 'Deepika Iyer',
    email: 'deepika.iyer@algoryx.com',
    role: 'Marketing Manager',
    department: 'Marketing',
    status: 'Active',
    lastLogin: '4 hours ago',
    avatar: 'DI',
    color: 'bg-cyan-500',
  },
  {
    id: 9,
    name: 'Akash Singh',
    email: 'akash.singh@algoryx.com',
    role: 'Backend Developer',
    department: 'Engineering',
    status: 'Inactive',
    lastLogin: '2 weeks ago',
    avatar: 'AS',
    color: 'bg-lime-500',
  },
  {
    id: 10,
    name: 'Nikhil Rao',
    email: 'nikhil.rao@algoryx.com',
    role: 'Data Analyst',
    department: 'Analytics',
    status: 'Active',
    lastLogin: '45 minutes ago',
    avatar: 'NR',
    color: 'bg-fuchsia-500',
  },
]

function getStatusBadge(status) {
  switch (status) {
    case 'Active':
      return (
        <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
          Active
        </span>
      )
    case 'Inactive':
      return (
        <span className="inline-flex items-center rounded-full bg-gray-100 px-3 py-1 text-xs font-medium text-gray-700">
          Inactive
        </span>
      )
    case 'Pending':
      return (
        <span className="inline-flex items-center rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
          Pending
        </span>
      )
    default:
      return null
  }
}

function UserTable() {
  return (
    <div className="rounded-xl border border-slate-200 bg-white shadow-sm">
      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900">Avatar</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900">Name</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900">Email</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900">Role</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900">Department</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900">Status</th>
              <th className="px-6 py-3 text-left text-xs font-semibold text-slate-900">Last Login</th>
              <th className="px-6 py-3 text-center text-xs font-semibold text-slate-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {usersData.map((user) => (
              <tr
                key={user.id}
                className="transition hover:bg-slate-50"
              >
                <td className="px-6 py-4">
                  <div
                    className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${user.color} text-center text-xs font-semibold text-white`}
                  >
                    {user.avatar}
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-slate-900">{user.name}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-600">{user.email}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-600">{user.role}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-600">{user.department}</span>
                </td>
                <td className="px-6 py-4">{getStatusBadge(user.status)}</td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-600">{user.lastLogin}</span>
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
        {usersData.map((user) => (
          <div
            key={user.id}
            className="rounded-lg border border-slate-200 bg-white p-4 transition hover:shadow-md"
          >
            <div className="mb-3 flex items-start gap-3">
              <div
                className={`inline-flex h-10 w-10 flex-shrink-0 items-center justify-center rounded-full ${user.color} text-center text-xs font-semibold text-white`}
              >
                {user.avatar}
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-900">{user.name}</p>
                <p className="text-xs text-slate-600">{user.email}</p>
              </div>
            </div>

            <div className="mb-3 space-y-1">
              <p className="text-xs text-slate-600">
                <span className="font-medium text-slate-900">Role:</span> {user.role}
              </p>
              <p className="text-xs text-slate-600">
                <span className="font-medium text-slate-900">Department:</span> {user.department}
              </p>
              <p className="text-xs text-slate-600">
                <span className="font-medium text-slate-900">Last Login:</span> {user.lastLogin}
              </p>
            </div>

            <div className="mb-3 flex items-center justify-between">
              {getStatusBadge(user.status)}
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

export default UserTable
