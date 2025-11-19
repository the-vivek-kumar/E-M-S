import React, { createContext, useEffect, useState } from 'react'
import { getLocalstorge, setLocalStorage } from '../utils/LocalStorage'

export const AuthContext = createContext()





function AuthProvider({children}) {

const [userData, setUserData] = useState(null)

useEffect(() => {
  setLocalStorage()
  const {employee, admin} = getLocalstorge()
  setUserData(employee, admin)
}, [])




  return (
    <div>
      <AuthContext.Provider value={[userData,setUserData]}>
        {children }
      </AuthContext.Provider>
    </div>
  )
}

export default AuthProvider