import React from 'react'

function CompleteTask({ data }) {
  return (
    <article className="bg-zinc-800 text-white rounded-2xl p-4 sm:p-6 shadow-sm min-w-[220px] sm:min-w-[280px] lg:min-w-[340px]">
      <header className="flex items-start justify-between">
        <div>
          <h3 className="text-lg sm:text-xl font-bold line-clamp-2">{data.taskTitle}</h3>
          <div className="text-xs sm:text-sm text-gray-300 mt-1">{data.category ?? 'General'}</div>
        </div>

        <div className="text-right">
          <div className="text-sm sm:text-base font-semibold text-emerald-300">Completed</div>
          <div className="text-xs text-gray-400">{data.completedAt ? new Date(data.completedAt).toLocaleDateString() : (data.taskDate ? new Date(data.taskDate).toLocaleDateString() : '')}</div>
        </div>
      </header>

      <p className="mt-3 text-sm sm:text-base text-gray-200 line-clamp-4">{data.taskDescription}</p>

      <footer className="mt-4 flex items-center justify-between">
        <div className="text-xs sm:text-sm text-gray-400">By: <span className="font-medium text-white">{data.completedBy ?? data.assignedTo ?? '—'}</span></div>
        <div className="text-sm sm:text-base text-emerald-200 font-semibold">✓ Done</div>
      </footer>
    </article>
  )
}

export default CompleteTask
