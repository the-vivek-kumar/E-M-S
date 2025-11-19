import React, { useContext, useState } from 'react'
import { AuthContext } from '../../context/AuthProvider'

function CreateTask() {
  const [userData, setUserData] = useContext(AuthContext)

  const [taskTitle, setTaskTitle] = useState('')
  const [taskDate, setTaskDate] = useState('')
  const [taskDescription, setTaskDescription] = useState('')
  const [asignTo, setAsignTo] = useState('')
  const [category, setCategory] = useState('')

  const submitHandler = (e) => {
    e.preventDefault()

    // create the task object locally (don't rely on state being updated immediately)
    const taskObj = {
      taskTitle,
      taskDescription,
      taskDate,
      category,
      active: false,
      newTask: true,
      failed: false,
      complete: false,
      createdAt: new Date().toISOString(),
    }

    // immutable update of userData
    const updated = userData.map((user) => {
      if (user.firstname === asignTo) {
        const updatedTasks = Array.isArray(user.tasks) ? [...user.tasks, taskObj] : [taskObj]
        const updatedTaskNumber = {
          ...user.taskNumber,
          newTask: (user.taskNumber?.newTask ?? 0) + 1,
        }
        return { ...user, tasks: updatedTasks, taskNumber: updatedTaskNumber }
      }
      return user
    })

    setUserData(updated)

    // reset form
    setTaskTitle('')
    setTaskDate('')
    setTaskDescription('')
    setAsignTo('')
    setCategory('')
  }

  return (
    <div className="bg-zinc-950 mx-3 sm:mx-10 px-4 sm:px-10 py-4 rounded-2xl text-white">
      <form onSubmit={submitHandler} className="flex flex-col sm:flex-row gap-6 sm:gap-10">

        <div className="flex-1 flex flex-col gap-3">
          <label className="text-sm">Task Title</label>
          <input
            value={taskTitle}
            onChange={(e) => setTaskTitle(e.target.value)}
            placeholder="Make a UI design"
            type="text"
            className="w-full border-2 px-4 py-2 rounded-lg outline-none text-sm sm:text-base"
            required
          />

          <label className="text-sm">Date</label>
          <input
            value={taskDate}
            onChange={(e) => setTaskDate(e.target.value)}
            type="date"
            className="w-full border-2 px-4 py-2 rounded-lg outline-none text-sm sm:text-base"
            required
          />

          <label className="text-sm">Assign to</label>
          <input
            value={asignTo}
            onChange={(e) => setAsignTo(e.target.value)}
            placeholder="Employee Name"
            type="text"
            className="w-full border-2 px-4 py-2 rounded-lg outline-none text-sm sm:text-base"
            required
          />

          <label className="text-sm">Category</label>
          <input
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            placeholder="Design, dev, etc.."
            type="text"
            className="w-full border-2 px-4 py-2 rounded-lg outline-none text-sm sm:text-base"
          />
        </div>

        <div className="flex-1 flex flex-col gap-3">
          <label className="text-sm">Description</label>
          <textarea
            value={taskDescription}
            onChange={(e) => setTaskDescription(e.target.value)}
            className="w-full border-2 rounded-lg h-40 px-3 py-2 outline-none text-sm sm:text-base"
            placeholder="Describe the task..."
            required
          />

          <button
            type="submit"
            className="mt-auto bg-green-500 text-white rounded-lg py-3 text-lg active:scale-95"
          >
            Create Task
          </button>
        </div>

      </form>
    </div>
  )
}

export default CreateTask
