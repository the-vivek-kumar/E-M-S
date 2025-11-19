import React from 'react'

function FaildTask({ data }) {
  return (
    <article className="bg-zinc-900 border border-rose-700 text-white rounded-2xl p-4 sm:p-6 shadow-sm min-w-[220px] sm:min-w-[280px] lg:min-w-[340px]">
      <header className="flex justify-between items-start">
        <div>
          <h3 className="text-lg sm:text-xl font-bold">{data.taskTitle}</h3>
          <div className="text-xs sm:text-sm text-gray-300 mt-1">{data.category ?? 'General'}</div>
        </div>

        <div className="text-right">
          <div className="text-sm sm:text-base font-semibold text-rose-400">Failed</div>
          <div className="text-xs text-gray-400">{data.failedAt ? new Date(data.failedAt).toLocaleDateString() : ''}</div>
        </div>
      </header>

      <p className="mt-3 text-sm sm:text-base text-gray-200 line-clamp-4">{data.taskDescription}</p>

      <div className="mt-4 flex items-center justify-between">
        <div className="text-xs sm:text-sm text-gray-400">Reason: <span className="font-medium text-white">{data.failReason ?? 'Not specified'}</span></div>
        <div className="text-sm sm:text-base text-rose-300 font-semibold">✕</div>
      </div>
    </article>
  )
}

export default FaildTask
