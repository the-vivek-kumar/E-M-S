import React, { useContext, useEffect, useState } from 'react'
import Login from './components/Auth/Login'
import EmployeeDashbord from './components/Dashboard/EmployeeDashbord'
import AdminDashbord from './components/Dashboard/AdminDashbord'
import { AuthContext } from './context/AuthProvider'


function App() {



  const [user, setUser] = useState(null)
  const [logedInUserData, setLogedInUserData] = useState(null)
  const [userData, setUserData] = useContext(AuthContext)



  useEffect(() => {

    const loggedInUser = localStorage.getItem("logedInUser")

    if (loggedInUser) {
      const userData = JSON.parse(loggedInUser)
      setUser(userData.role)
      setLogedInUserData(userData.data)
    }
  }, [])





  const handleLogin = (email, password) => {
    if (email == 'adminvivek@me.com' && password == '123') {
      setUser('admin')
      localStorage.setItem('logedInUser', JSON.stringify({ role: 'admin' }))
    } else if (userData) {
      const employee = userData.find((e) => email == e.email && e.password == password)
      if (employee) {
        setUser('employee')
        setLogedInUserData(employee)
        localStorage.setItem('logedInUser', JSON.stringify({ role: 'employee', data: employee }))
      }
    }
    else {
      alert("Invalid Credentials")
    }
  }





  return (
    <>

      {!user ? <Login handleLogin={handleLogin} /> : ''}
      {user == 'admin' ? <AdminDashbord changeUser={setUser} /> : (user == 'employee' ? <EmployeeDashbord changeUser={setUser} data={logedInUserData} /> : null)}


    </>
  )
}

export default App