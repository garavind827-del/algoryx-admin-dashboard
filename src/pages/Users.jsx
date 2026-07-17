import SearchBar from '../components/users/SearchBar'
import UserTable from '../components/users/UserTable'
import Pagination from '../components/users/Pagination'

function Users() {
  return (
    <main className="flex-1 bg-slate-50 p-6 sm:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm font-medium text-slate-500 mb-3">
              Home <span aria-hidden="true" className="mx-2 text-slate-300">/</span> Users
            </nav>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">Users</h1>
            <p className="mt-2 text-base text-slate-600">Manage all registered users.</p>
          </div>

          <button
            type="button"
            className="w-full rounded-xl bg-gradient-to-br from-purple-600 via-violet-500 to-blue-600 px-6 py-2.5 text-sm font-medium text-white shadow-md transition-all duration-200 hover:shadow-lg hover:opacity-95 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:ring-offset-2 lg:w-auto"
          >
            + Add User
          </button>
        </div>

        {/* Search and Filter Bar */}
        <div className="mt-8">
          <SearchBar />
        </div>

        {/* Users Table */}
        <div className="mt-6">
          <UserTable />
        </div>

        {/* Pagination */}
        <div className="mt-6">
          <Pagination />
        </div>
      </div>
    </main>
  )
}

export default Users
