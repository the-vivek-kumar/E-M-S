// src/components/TaskList/NewTask.jsx
import React from 'react'

function NewTask({ data }) {
  const gradientStyle = {
    background: 'linear-gradient(135deg, #0f172a 0%, #0b1220 100%)'
    // #0f172a ~ from-zinc-800, #0b1220 ~ to-zinc-900 (approx)
  }

  return (
    <article
      style={gradientStyle}
      className="text-white rounded-2xl p-4 sm:p-6 shadow min-w-[220px] sm:min-w-[280px] lg:min-w-[340px]"
    >
      <div className="flex justify-between items-start">
        <div>
          <h3 className="text-lg sm:text-xl font-bold">{data?.taskTitle ?? 'Untitled'}</h3>
          <div className="text-xs sm:text-sm text-gray-300 mt-1">{data?.category ?? 'General'}</div>
        </div>

        <div className="text-right">
          <span className="inline-block px-2 py-1 text-xs sm:text-sm rounded-full bg-amber-600 text-zinc-900 font-semibold">
            New
          </span>
        </div>
      </div>

      <p className="mt-3 text-sm sm:text-base text-gray-200">
        {data?.taskDescription ?? 'No description provided.'}
      </p>

      <div className="mt-4 flex items-center justify-between gap-3">
        <div className="text-xs sm:text-sm text-gray-400">
          Due:{' '}
          <span className="font-medium text-white">
            {data?.taskDate ? new Date(data.taskDate).toLocaleDateString() : '—'}
          </span>
        </div>

        <div className="flex gap-2">
          <button type="button" className="px-3 py-1 text-xs sm:text-sm rounded-md bg-green-600 font-medium active:scale-95">
            Accept
          </button>
          <button type="button" className="px-3 py-1 text-xs sm:text-sm rounded-md bg-red-600 font-medium active:scale-95">
            Decline
          </button>
        </div>
      </div>
    </article>
  )
}

export default NewTask
