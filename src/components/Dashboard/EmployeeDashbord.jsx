import React from 'react'
import Header from '../other/Header'
import TaskListNumber from '../other/TaskListNumber'
import TaskList from '../TaskList/TaskList'

function EmployeeDashboard(props) {
  return (
    <div className="bg-black min-h-screen w-full">
      <Header changeUser={props.changeUser} data={props.data} />
      <main  className="max-w-7xl mx-auto px-4 sm:px-6 md:px-8 lg:px-1 py-6 space-y-8">
        <TaskListNumber data={props.data} />
        <TaskList data={props.data} />
      </main>
    </div>
  )
}

export default EmployeeDashboard
