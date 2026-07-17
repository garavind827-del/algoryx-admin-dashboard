import * as React from 'react';

function StatCard({ icon: Icon, title, value, change, subtitle }) {
  const isPositive = change.startsWith('+');

  return (
    <div className="group rounded-2xl border border-slate-200 hover:border-violet-300 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl">
      <div className="flex items-start justify-between">
        {/* Left side: Title, Value, and Subtitle */}
        <div className="flex flex-col">
          <p className="text-sm font-medium text-slate-500">{title}</p>
          <p className="mt-1 text-3xl font-bold text-slate-900">{value}</p>
          <div className="mt-1 flex items-center gap-1 text-xs text-slate-500">
            <span
              className={`font-semibold ${
                isPositive ? 'text-emerald-600' : 'text-red-600'
              }`}
            >
              {isPositive ? '↑' : '↓'} {change}
            </span>
            <span>{subtitle}</span>
          </div>
        </div>

        {/* Right side: Icon */}
        <div className="grid h-12 w-12 place-items-center rounded-full bg-gradient-to-br from-violet-100 to-blue-100 transition-all duration-300 group-hover:from-violet-200 group-hover:to-blue-200">
          <Icon className="h-6 w-6 text-violet-600" />
        </div>
      </div>
    </div>
  );
}

export default StatCard;