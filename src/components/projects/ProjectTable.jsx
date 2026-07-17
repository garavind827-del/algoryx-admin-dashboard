import { Eye, Edit2, Trash2 } from 'lucide-react'
import ProgressBar from './ProgressBar'

const projectsData = [
  {
    id: 1,
    project: 'Enterprise Portal',
    client: 'Infosys',
    manager: 'Gorramka Aravind',
    teamSize: 8,
    priority: 'High',
    status: 'In Progress',
    progress: 68,
    deadline: '2024-02-28',
  },
  {
    id: 2,
    project: 'AI Analytics Suite',
    client: 'TCS',
    manager: 'Sneha Reddy',
    teamSize: 12,
    priority: 'High',
    status: 'In Progress',
    progress: 45,
    deadline: '2024-03-15',
  },
  {
    id: 3,
    project: 'Cloud Migration',
    client: 'Wipro',
    manager: 'Arjun Reddy',
    teamSize: 6,
    priority: 'Medium',
    status: 'Planning',
    progress: 15,
    deadline: '2024-04-10',
  },
  {
    id: 4,
    project: 'Mobile App v2.0',
    client: 'Tech Mahindra',
    manager: 'Priya Sharma',
    teamSize: 5,
    priority: 'High',
    status: 'Completed',
    progress: 100,
    deadline: '2024-01-20',
  },
  {
    id: 5,
    project: 'Data Pipeline',
    client: 'HCL',
    manager: 'Harsha Varadhan',
    teamSize: 7,
    priority: 'Medium',
    status: 'In Progress',
    progress: 82,
    deadline: '2024-02-15',
  },
  {
    id: 6,
    project: 'Security Enhancement',
    client: 'Cognizant',
    manager: 'Gorramka Aravind',
    teamSize: 4,
    priority: 'High',
    status: 'On Hold',
    progress: 35,
    deadline: '2024-03-30',
  },
  {
    id: 7,
    project: 'API Framework',
    client: 'Reliance',
    manager: 'Sneha Reddy',
    teamSize: 9,
    priority: 'Medium',
    status: 'In Progress',
    progress: 72,
    deadline: '2024-02-20',
  },
  {
    id: 8,
    project: 'Dashboard Redesign',
    client: 'Infosys',
    manager: 'Priya Sharma',
    teamSize: 3,
    priority: 'Low',
    status: 'Completed',
    progress: 100,
    deadline: '2024-01-15',
  },
  {
    id: 9,
    project: 'Microservices Migration',
    client: 'TCS',
    manager: 'Arjun Reddy',
    teamSize: 10,
    priority: 'High',
    status: 'In Progress',
    progress: 55,
    deadline: '2024-03-25',
  },
  {
    id: 10,
    project: 'Quality Assurance Suite',
    client: 'Wipro',
    manager: 'Harsha Varadhan',
    teamSize: 5,
    priority: 'Medium',
    status: 'Cancelled',
    progress: 28,
    deadline: '2024-02-10',
  },
]

function getStatusBadge(status) {
  switch (status) {
    case 'Planning':
      return (
        <span className="inline-flex items-center rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
          Planning
        </span>
      )
    case 'In Progress':
      return (
        <span className="inline-flex items-center rounded-full bg-purple-100 px-3 py-1 text-xs font-medium text-purple-700">
          In Progress
        </span>
      )
    case 'Completed':
      return (
        <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
          Completed
        </span>
      )
    case 'On Hold':
      return (
        <span className="inline-flex items-center rounded-full bg-yellow-100 px-3 py-1 text-xs font-medium text-yellow-700">
          On Hold
        </span>
      )
    case 'Cancelled':
      return (
        <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
          Cancelled
        </span>
      )
    default:
      return null
  }
}

function getPriorityBadge(priority) {
  switch (priority) {
    case 'High':
      return (
        <span className="inline-flex items-center rounded-full bg-red-100 px-3 py-1 text-xs font-medium text-red-700">
          High
        </span>
      )
    case 'Medium':
      return (
        <span className="inline-flex items-center rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700">
          Medium
        </span>
      )
    case 'Low':
      return (
        <span className="inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-xs font-medium text-green-700">
          Low
        </span>
      )
    default:
      return null
  }
}

function ProjectTable() {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white shadow-sm">
      {/* Desktop Table */}
      <div className="hidden overflow-x-auto md:block">
        <table className="w-full">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900">Project</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900">Client</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900">Manager</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900">Team Size</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900">Priority</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900">Status</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900">Progress</th>
              <th className="px-6 py-4 text-left text-xs font-semibold text-slate-900">Deadline</th>
              <th className="px-6 py-4 text-center text-xs font-semibold text-slate-900">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            {projectsData.map((project) => (
              <tr
                key={project.id}
                className="transition hover:bg-slate-50"
              >
                <td className="px-6 py-4">
                  <span className="text-sm font-medium text-slate-900">{project.project}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-600">{project.client}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-600">{project.manager}</span>
                </td>
                <td className="px-6 py-4">
                  <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-slate-100 text-xs font-medium text-slate-900">
                    {project.teamSize}
                  </span>
                </td>
                <td className="px-6 py-4">
                  {getPriorityBadge(project.priority)}
                </td>
                <td className="px-6 py-4">
                  {getStatusBadge(project.status)}
                </td>
                <td className="px-6 py-4">
                  <ProgressBar percentage={project.progress} />
                </td>
                <td className="px-6 py-4">
                  <span className="text-sm text-slate-600">{project.deadline}</span>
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
        {projectsData.map((project) => (
          <div
            key={project.id}
            className="rounded-lg border border-slate-200 bg-white p-4 transition hover:shadow-md"
          >
            <div className="mb-3 flex items-start justify-between">
              <div>
                <p className="text-sm font-semibold text-slate-900">{project.project}</p>
                <p className="text-xs text-slate-600">{project.client}</p>
              </div>
              <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-slate-100 text-xs font-medium text-slate-900">
                {project.teamSize}
              </span>
            </div>

            <div className="mb-3 space-y-1">
              <p className="text-xs text-slate-600">
                <span className="font-medium text-slate-900">Manager:</span> {project.manager}
              </p>
              <p className="text-xs text-slate-600">
                <span className="font-medium text-slate-900">Deadline:</span> {project.deadline}
              </p>
            </div>

            <div className="mb-3">
              <ProgressBar percentage={project.progress} />
            </div>

            <div className="mb-3 flex items-center gap-2">
              {getPriorityBadge(project.priority)}
              {getStatusBadge(project.status)}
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

export default ProjectTable
