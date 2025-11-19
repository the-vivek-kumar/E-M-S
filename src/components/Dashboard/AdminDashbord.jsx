import React from 'react'
import Header from '../other/Header'
import CreateTask from '../other/CreateTask'
import AllTask from '../other/AllTask'

function AdminDashbord(props) {
  return (

    <div className='bg-black w-full'>
      <Header changeUser={props.changeUser} />
      <CreateTask />
      <AllTask />
    </div>

    
  )
}

export default AdminDashbord