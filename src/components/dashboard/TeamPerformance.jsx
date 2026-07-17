const teamMembers = [
  {
    initials: 'GA',
    name: 'Gorramka Aravind',
    role: 'Frontend Developer',
    completion: 92,
  },
  {
    initials: 'PS',
    name: 'Priya Sharma',
    role: 'UI Designer',
    completion: 88,
  },
  {
    initials: 'AR',
    name: 'Arjun Reddy',
    role: 'Backend Engineer',
    completion: 84,
  },
  {
    initials: 'SR',
    name: 'Sneha Reddy',
    role: 'Project Manager',
    completion: 96,
  },
]

function TeamPerformance() {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-all duration-300 hover:border-violet-300 hover:shadow-xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-lg font-semibold text-slate-900">
            Team Performance
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Current project completion progress
          </p>
        </div>

        <span className="rounded-full bg-violet-100 px-3 py-1 text-xs font-semibold text-violet-700">
          4 Members
        </span>
      </div>

      <div className="mt-6 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {teamMembers.map((member) => (
          <div
            key={member.name}
            className="rounded-2xl border border-slate-200 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-lg"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-gradient-to-br from-violet-500 to-blue-500 text-sm font-bold text-white shadow-md">
                {member.initials}
              </div>

              <div>
                <p className="text-sm font-semibold text-slate-900">
                  {member.name}
                </p>

                <p className="mt-1 text-xs text-slate-500">
                  {member.role}
                </p>
              </div>
            </div>

            <div className="mt-5 flex items-center justify-between">
              <span className="text-xs text-slate-500">
                Completion
              </span>

              <span className="text-sm font-bold text-violet-600">
                {member.completion}%
              </span>
            </div>

            <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-gradient-to-r from-violet-500 to-blue-500 transition-all duration-700"
                style={{ width: `${member.completion}%` }}
              />
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default TeamPerformance