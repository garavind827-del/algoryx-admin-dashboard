function ProgressBar({ percentage = 0 }) {
  return (
    <div className="flex items-center gap-2">
      <div className="h-2 flex-1 overflow-hidden rounded-full bg-slate-200">
        <div
          className="h-full bg-gradient-to-r from-purple-600 via-violet-500 to-blue-600 transition-all duration-300"
          style={{ width: `${percentage}%` }}
        />
      </div>
      <span className="text-xs font-medium text-slate-600 min-w-[3rem]">{percentage}%</span>
    </div>
  )
}

export default ProgressBar
