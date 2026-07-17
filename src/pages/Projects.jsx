import {
  FolderKanban,
  CheckCircle2,
  Clock,
  PauseCircle,
  Plus,
  Search,
  ChevronDown,
  Download,
  Eye,
  Edit2,
  Trash2,
  MoreVertical,
} from 'lucide-react'

// --- DUMMY DATA ---
const projectStats = [
  { title: 'Total Projects', value: '48', change: '+12%', icon: FolderKanban },
  { title: 'In Progress', value: '26', change: '+5%', icon: Clock },
  { title: 'Completed', value: '18', change: '+20%', icon: CheckCircle2 },
  { title: 'On Hold', value: '4', change: '-2%', icon: PauseCircle },
]

const projectsData = [
  { id: 'PROJ-001', name: 'Algoryx Dashboard UI', client: 'Internal', budget: '₹25,000', status: 'In Progress', priority: 'High', progress: 75, deadline: '2024-08-30', team: [{ initials: 'GA' }, { initials: 'PS' }, { initials: 'AR' }] },
  { id: 'PROJ-002', name: 'E-commerce Platform', client: 'RetailCo', budget: '₹80,000', status: 'In Progress', priority: 'High', progress: 45, deadline: '2024-10-15', team: [{ initials: 'SR' }, { initials: 'HV' }, { initials: 'KK' }, { initials: 'PN' }] },
  { id: 'PROJ-003', name: 'Mobile App Redesign', client: 'Appify', budget: '₹45,000', status: 'Completed', priority: 'Medium', progress: 100, deadline: '2024-07-20', team: [{ initials: 'DI' }, { initials: 'AS' }] },
  { id: 'PROJ-004', name: 'Marketing Website', client: 'Growth Inc.', budget: '₹15,000', status: 'On Hold', priority: 'Low', progress: 20, deadline: '2024-09-01', team: [{ initials: 'NR' }] },
  { id: 'PROJ-005', name: 'API Integration', client: 'Connect Ltd.', budget: '₹35,000', status: 'In Progress', priority: 'Medium', progress: 60, deadline: '2024-09-20', team: [{ initials: 'GA' }, { initials: 'AR' }] },
  { id: 'PROJ-006', name: 'Data Analytics Pipeline', client: 'DataCorp', budget: '₹120,000', status: 'In Progress', priority: 'High', progress: 85, deadline: '2024-08-15', team: [{ initials: 'HV' }, { initials: 'NR' }, { initials: 'PS' }] },
  { id: 'PROJ-007', name: 'Internal HR Portal', client: 'Internal', budget: '₹55,000', status: 'Completed', priority: 'Medium', progress: 100, deadline: '2024-06-30', team: [{ initials: 'SR' }, { initials: 'KK' }] },
  { id: 'PROJ-008', name: 'Cloud Migration', client: 'Legacy Systems', budget: '₹250,000', status: 'Cancelled', priority: 'High', progress: 10, deadline: '2024-12-01', team: [{ initials: 'HV' }, { initials: 'GA' }] },
]

// --- HELPER COMPONENTS & FUNCTIONS (SELF-CONTAINED) ---

const StatCard = ({ stat }) => {
  const isPositive = stat.change.startsWith('+')
  return (
    <div className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lg">
      <div className="flex items-start justify-between">
        <div className="flex flex-col">
          <p className="text-sm font-medium text-slate-500">{stat.title}</p>
          <p className="mt-1 text-2xl font-bold text-slate-900">{stat.value}</p>
        </div>
        <div className="grid h-10 w-10 place-items-center rounded-full bg-slate-100 text-violet-600 transition-colors duration-300 group-hover:bg-violet-100">
          <stat.icon className="h-5 w-5" />
        </div>
      </div>
      <div className="mt-2 flex items-center gap-1 text-xs">
        <span className={`font-semibold ${isPositive ? 'text-emerald-600' : 'text-red-600'}`}>
          {stat.change}
        </span>
        <span className="text-slate-500">vs. last month</span>
      </div>
    </div>
  )
}

const getStatusBadge = (status) => {
  const styles = {
    'In Progress': 'bg-blue-100 text-blue-800',
    'Completed': 'bg-emerald-100 text-emerald-800',
    'On Hold': 'bg-slate-100 text-slate-800',
    'Cancelled': 'bg-red-100 text-red-800',
  }
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[status]}`}>{status}</span>
}

const getPriorityBadge = (priority) => {
  const styles = {
    'High': 'bg-red-100 text-red-800',
    'Medium': 'bg-amber-100 text-amber-800',
    'Low': 'bg-blue-100 text-blue-800',
  }
  return <span className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-semibold ${styles[priority]}`}>{priority}</span>
}

const ProgressBar = ({ progress }) => (
  <div className="w-full rounded-full bg-slate-200 h-2">
    <div
      className="h-2 rounded-full bg-gradient-to-r from-violet-500 to-blue-500"
      style={{ width: `${progress}%` }}
    />
  </div>
)

const TeamAvatars = ({ team }) => (
  <div className="flex -space-x-2 overflow-hidden">
    {team.map((member, index) => (
      <div key={index} className="inline-block h-8 w-8 rounded-full ring-2 ring-white flex items-center justify-center bg-slate-200 text-xs font-bold text-slate-600">
        {member.initials}
      </div>
    ))}
  </div>
)

function Projects() {
  return (
    <main className="flex-1 bg-slate-50 p-6 sm:p-8">
      <div className="mx-auto max-w-7xl">
        {/* Header Section */}
        <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <nav aria-label="Breadcrumb" className="text-sm font-medium text-slate-500 mb-3">
              Home <span aria-hidden="true" className="mx-2 text-slate-300">/</span> Projects
            </nav>
            <h1 className="text-4xl font-bold tracking-tight text-slate-900">Projects</h1>
            <p className="mt-2 text-base text-slate-600">Manage all active and completed projects.</p>
          </div>
          <button
            type="button"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-br from-purple-600 via-violet-500 to-blue-600 px-5 py-2.5 text-sm font-medium text-white shadow-md transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg"
          >
            <Plus className="h-4 w-4" />
            New Project
          </button>
        </div>

        {/* Project Summary Cards */}
        <section className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {projectStats.map((stat) => (
            <StatCard key={stat.title} stat={stat} />
          ))}
        </section>

        {/* Search and Filter Bar */}
        <section className="mt-8 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:border-violet-300 hover:shadow-xl">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400" />
              <input type="text" placeholder="Search by Project or Client..." className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-700 placeholder:text-slate-400 transition-colors duration-300 focus:border-violet-500 focus:bg-white focus:outline-none focus:ring-1 focus:ring-violet-200" />
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors duration-300 hover:border-violet-300 hover:bg-violet-50">
                <span>Status</span><ChevronDown className="h-4 w-4" />
              </button>
              <button type="button" className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition-colors duration-300 hover:border-violet-300 hover:bg-violet-50">
                <span>Priority</span><ChevronDown className="h-4 w-4" />
              </button>
              <button type="button" className="flex items-center gap-2 rounded-xl border border-transparent bg-slate-800 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:bg-slate-900 hover:shadow-md">
                <Download className="h-4 w-4" /><span>Export</span>
              </button>
            </div>
          </div>
        </section>

        {/* Projects Table */}
        <section className="mt-6 rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-300 hover:border-violet-300 hover:shadow-xl">
          {/* Desktop Table */}
          <div className="hidden overflow-x-auto rounded-2xl md:block">
            <table className="w-full text-sm">
              <thead className="border-b border-slate-200 bg-slate-50/80 backdrop-blur-sm">
                <tr>
                  {['Project Name', 'Team', 'Budget', 'Status', 'Priority', 'Progress', 'Deadline', 'Actions'].map((h) => (
                    <th key={h} className="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wider text-slate-600">{h}</th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {projectsData.map((project) => (
                  <tr key={project.id} className="whitespace-nowrap transition-colors duration-300 hover:bg-violet-50">
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">{project.name}</p>
                      <p className="text-xs text-slate-500">{project.client}</p>
                    </td>
                    <td className="px-5 py-4"><TeamAvatars team={project.team} /></td>
                    <td className="px-5 py-4 font-semibold text-slate-800">{project.budget}</td>
                    <td className="px-5 py-4">{getStatusBadge(project.status)}</td>
                    <td className="px-5 py-4">{getPriorityBadge(project.priority)}</td>
                    <td className="px-5 py-4 min-w-[150px]">
                      <div className="flex items-center gap-2">
                        <span className="w-8 text-right text-xs font-semibold text-violet-600">{project.progress}%</span>
                        <ProgressBar progress={project.progress} />
                      </div>
                    </td>
                    <td className="px-5 py-4 text-slate-600">{project.deadline}</td>
                    <td className="px-5 py-4">
                      <div className="flex items-center justify-start gap-1">
                        <button type="button" className="rounded-md p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900" title="View"><Eye className="h-4 w-4" /></button>
                        <button type="button" className="rounded-md p-2 text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900" title="Edit"><Edit2 className="h-4 w-4" /></button>
                        <button type="button" className="rounded-md p-2 text-slate-500 transition-colors hover:bg-red-100 hover:text-red-600" title="Delete"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View */}
          <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 md:hidden">
            {projectsData.map((project) => (
              <div key={project.id} className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-violet-300 hover:shadow-lg">
                <div className="flex items-start justify-between">
                  <div>
                    <p className="font-semibold text-slate-900">{project.name}</p>
                    <p className="text-xs text-slate-500">{project.client}</p>
                  </div>
                  <button type="button" className="rounded-md p-1.5 text-slate-500 transition-colors hover:bg-slate-100"><MoreVertical className="h-4 w-4" /></button>
                </div>
                <div className="my-4 flex items-center justify-between border-y border-slate-100 py-3">
                  <TeamAvatars team={project.team} />
                  <div className="text-right">
                    <p className="font-semibold text-slate-800">{project.budget}</p>
                    <p className="text-xs text-slate-500">Budget</p>
                  </div>
                </div>
                <div className="mb-4">
                  <div className="flex items-center justify-between text-xs mb-1">
                    <span className="font-medium text-slate-500">Progress</span>
                    <span className="font-semibold text-violet-600">{project.progress}%</span>
                  </div>
                  <ProgressBar progress={project.progress} />
                </div>
                <div className="flex items-center justify-between text-xs">
                  {getStatusBadge(project.status)}
                  {getPriorityBadge(project.priority)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Pagination */}
        <section className="mt-6 flex items-center justify-between">
          <p className="text-sm text-slate-600">Showing 1 to {projectsData.length} of {projectsData.length} results</p>
          <div className="flex items-center gap-2">
            <button type="button" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50" disabled>Previous</button>
            <button type="button" className="rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50">Next</button>
          </div>
        </section>
      </div>
    </main>
  )
}

export default Projects
