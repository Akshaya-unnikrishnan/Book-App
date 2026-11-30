import React from 'react'
import { useContext } from 'react'
import { FaPowerOff } from 'react-icons/fa'
import { useNavigate } from 'react-router-dom'
import { routeGuardContext } from '../../ContextAPI/RouteGuard'

function AdminHeader() {
  const navigate=useNavigate()
  const{role,setRole,authorizedUser,setAuthorizedUser}=useContext(routeGuardContext)
  const logOut=()=>{
    sessionStorage.clear()
    setAuthorizedUser(fasle)
    navigate('/')
  }
  return (
    <div>
      {/* header top */}
      <div className="flex justify-between items-center p-3 md:px-20">
        {/* logo */}
        <div className="flex items-center">
          <img width={'50px'} height={'50px'} src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTMA1eSO7wCsjTMvENoChylPU1tEaaulCv37rgne_M9IIxvx2HLWKIi7MI&s=10" alt="" />
          <h1 className="text-2xl font-bold ms-2 ">BOOKSTORE</h1>
        </div>
        {/* logout */}
        <button className='flex items-center px-3 py-2 bg-black text-white rounded border border-black hover:bg-white hover:text-black'><FaPowerOff className='ms-2'/></button>
      </div>
      {/* header marquee */}
      <div className="w-full p-3 bg-black text-white">
        <marquee>Welcome Admin, Your all set to manage and monitor the system. Let's get in to work</marquee>
      </div>
    </div>
  )
}

export default AdminHeader
