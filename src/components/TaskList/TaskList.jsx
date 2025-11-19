import React from 'react'
import AcceptTask from './AcceptTask'
import CompleteTask from './CompleteTask'
import FaildTask from './FaildTask'
import NewTask from './NewTask'

function TaskList({ data }) {
  const tasks = data?.tasks ?? []

  return (
    <section id="emp-dsb" className="max-w-7xl mx-auto px-2 sm:px-4 md:px-6">
      {tasks.length === 0 ? (
        <div className="text-center text-gray-300 py-8">No tasks available</div>
      ) : (
        // For small screens: grid stacked (1 col -> 2 cols)
        // For medium and up: horizontal scroll row with fixed min width cards
        <div className="block md:hidden">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {tasks.map((elem, idx) => {
              const key = idx
              if (elem.active) return <div key={key}><AcceptTask data={elem} /></div>
              if (elem.newTask) return <div key={key}><NewTask data={elem} /></div>
              if (elem.complte || elem.complete) return <div key={key}><CompleteTask data={elem} /></div>
              if (elem.faild || elem.failed) return <div key={key}><FaildTask data={elem} /></div>
              return <div key={key}><NewTask data={elem} /></div>
            })}
          </div>
        </div>
      )}
      {/* Desktop / Tablet horizontal scroll */}
      {tasks.length > 0 && (
        <div id='task' className="hidden md:flex gap-10 overflow-x-auto py-2 pb-4">
          {tasks.map((elem, idx) => {
            const key = idx
            const wrapperClass = 'min-w-[260px] sm:min-w-[300px] lg:min-w-[400px]'
            if (elem.active) {
              return (
                <div key={key} className={wrapperClass}>
                  <AcceptTask data={elem} />
                </div>
              )
            }
            if (elem.newTask) {
              return (
                <div key={key} className={wrapperClass}>
                  <NewTask data={elem} />
                </div>
              )
            }
            if (elem.complte || elem.complete) {
              return (
                <div key={key} className={wrapperClass}>
                  <CompleteTask data={elem} />
                </div>
              )
            }
            if (elem.faild || elem.failed) {
              return (
                <div key={key} className={wrapperClass}>
                  <FaildTask data={elem} />
                </div>
              )
            }
            return (
              <div key={key} className={wrapperClass}>
                <NewTask data={elem} />
              </div>
            )
          })}
        </div>
      )}
    </section>
  )
}

export default TaskList
