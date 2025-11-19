import React, { useContext } from 'react'
import { AuthContext } from '../../context/AuthProvider'

function AllTask() {
  const [userData, setUserData] = useContext(AuthContext)

  return (
    <div className="bg-zinc-950 text-white mx-3 sm:mx-10 px-3 sm:px-5 py-3 mt-3 rounded-2xl gap-3 flex flex-col">

      {/* Header */}
      <div className="hidden sm:flex bg-zinc-800 justify-between px-5 py-2 rounded text-sm sm:text-base">
        <h1 className="w-1/5">Employee Name</h1>
        <h1 className="w-1/5">New Task</h1>
        <h1 className="w-1/5">Active Task</h1>
        <h1 className="w-1/5">Completed</h1>
        <h1 className="w-1/5">Failed</h1>
      </div>

      {/* Mobile Header */}
      <div className="sm:hidden bg-zinc-800 px-4 py-2 rounded text-center text-base font-semibold">
        All Tasks
      </div>

      {/* Data */}
      {userData.map((elem, idx) => (
        <div
          key={idx}
          className="border-2 border-green-500 px-4 py-3 rounded flex flex-col sm:flex-row sm:justify-between gap-3 sm:gap-0 text-sm sm:text-base"
        >
          {/* Mobile stacked */}
          <div className="sm:w-1/5 flex justify-between sm:block">
            <span className="sm:hidden font-semibold text-gray-300">Employee:</span>
            <h1>{elem.firstname}</h1>
          </div>

          <div className="sm:w-1/5 flex justify-between sm:block text-blue-600">
            <span className="sm:hidden font-semibold text-gray-300">New:</span>
            <h1>{elem.taskNumber.newTask}</h1>
          </div>

          <div className="sm:w-1/5 flex justify-between sm:block text-blue-600">
            <span className="sm:hidden font-semibold text-gray-300">Active:</span>
            <h1>{elem.taskNumber.active}</h1>
          </div>

          <div className="sm:w-1/5 flex justify-between sm:block text-blue-600">
            <span className="sm:hidden font-semibold text-gray-300">Completed:</span>
            <h1>{elem.taskNumber.complteTask}</h1>
          </div>

          <div className="sm:w-1/5 flex justify-between sm:block text-blue-600">
            <span className="sm:hidden font-semibold text-gray-300">Failed:</span>
            <h1>{elem.taskNumber.failed}</h1>
          </div>
        </div>
      ))}
    </div>
  )
}

export default AllTask