import React from 'react'

function TaskListNumber({ data }) {
  const tn = data?.taskNumber ?? { newTask: 0, failed: 0, active: 0, complteTask: 0 }

  return (
    <section className="max-w-7xl mx-auto px-2 sm:px-4 md:px-6">
      {/* Grid responsive: 1 col on xs, 2 on sm, 4 on lg */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-pink-800 px-4 sm:px-6 py-4 sm:py-6 rounded-2xl text-amber-50 font-bold text-center">
          <div className="text-2xl sm:text-3xl md:text-4xl">{tn.newTask}</div>
          <div className="text-sm sm:text-base mt-1">New Task</div>
        </div>

        <div className="bg-green-950 px-4 sm:px-6 py-4 sm:py-6 rounded-2xl text-amber-50 font-bold text-center">
          <div className="text-2xl sm:text-3xl md:text-4xl">{tn.failed}</div>
          <div className="text-sm sm:text-base mt-1">Failed Task</div>
        </div>

        <div className="bg-amber-900 px-4 sm:px-6 py-4 sm:py-6 rounded-2xl text-amber-50 font-bold text-center">
          <div className="text-2xl sm:text-3xl md:text-4xl">{tn.active}</div>
          <div className="text-sm sm:text-base mt-1">Active Task</div>
        </div>

        <div className="bg-zinc-400 px-4 sm:px-6 py-4 sm:py-6 rounded-2xl text-amber-50 font-bold text-center">
          <div className="text-2xl sm:text-3xl md:text-4xl">{tn.complteTask}</div>
          <div className="text-sm sm:text-base mt-1">Complete Task</div>
        </div>
      </div>
    </section>
  )
}

export default TaskListNumber
