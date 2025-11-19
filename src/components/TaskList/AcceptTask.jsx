import React from 'react'

function AcceptTask({ data }) {
  return (
    <article className="bg-zinc-900 text-white rounded-2xl p-4 sm:p-6 shadow-sm min-w-[220px] sm:min-w-[280px] lg:min-w-[340px]">
      <header className="flex items-start justify-between gap-3">
        <div>
          <h3 className="text-lg sm:text-xl font-bold">{data.taskTitle}</h3>
          <div className="text-xs sm:text-sm text-gray-300 mt-1">{data.category ?? 'General'}</div>
        </div>

        <div className="text-right">
          <div className="text-sm sm:text-base font-semibold text-green-400">Accepted</div>
          <div className="text-xs text-gray-400">{data.taskDate ? new Date(data.taskDate).toLocaleDateString() : ''}</div>
        </div>
      </header>

      <p className="mt-3 text-sm sm:text-base text-gray-200 line-clamp-4">{data.taskDescription}</p>

      <footer className="mt-4 flex items-center justify-between gap-3">
        <div className="text-xs sm:text-sm text-gray-400">Assigned to: <span className="font-medium text-white">{data.assignedTo ?? data.owner ?? '—'}</span></div>
        <div className="text-sm sm:text-base text-green-300 font-semibold">● In Progress</div>
      </footer>
    </article>
  )
}

export default AcceptTask
