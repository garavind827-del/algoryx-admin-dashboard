function SkillsCard() {
  const skills = [
    'React',
    'Tailwind CSS',
    'JavaScript',
    'TypeScript',
    'Node.js',
    'Python',
    'Vue.js',
    'Git',
    'PostgreSQL',
    'MongoDB',
  ]

  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm">
      <h3 className="text-lg font-semibold text-slate-900">Skills & Expertise</h3>

      <div className="mt-6 flex flex-wrap gap-3">
        {skills.map((skill, index) => (
          <span
            key={index}
            className="inline-flex items-center rounded-full border border-purple-200 bg-purple-50 px-4 py-2 text-sm font-medium text-purple-700 transition hover:bg-purple-100"
          >
            {skill}
          </span>
        ))}
      </div>
    </div>
  )
}

export default SkillsCard
