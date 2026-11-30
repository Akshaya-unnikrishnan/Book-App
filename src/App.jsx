
import './App.css'
// user
import Home from './User/Pages/Home'
import Contact from './User/Pages/Contact'
import Books from './User/Pages/Books'
import Profile from './User/Pages/Profile'
import View from './User/Pages/View'

// admin
import AdminDashboard from './Admin/Pages/AdminDashboard'
import AdminResources from './Admin/Pages/AdminResources'
import AdminSettings from './Admin/Pages/AdminSettings'

// guest users
import Auth from './Pages/Auth'
import Pnf from './Pages/Pnf'

import Preloader from './Components/Preloader'
import { Route, Routes } from 'react-router-dom'
import { useState } from 'react'
import PaymentSuccess from './User/Pages/PaymentSuccess'
import PaymentError from './User/Pages/PaymentError'
import { useContext } from 'react'
import { routeGuardContext } from './ContextAPI/RouteGuard'

function App() {

  const[isLoading,setIsloading]=useState(true)
  const{role}=useContext(routeGuardContext)

  setTimeout(()=>{
    setIsloading(false)
  },5000)
  return (
    <>
      {/* <h1 className='text-3xl font-bold'>Book-Store</h1> */}
      <Routes>
        <Route path='/' element={isLoading?<Preloader/>:<Home/>}/>
        <Route path='/contact' element={<Contact/>}/>
        <Route path='/books' element={<Books/>}/>
        <Route path='/login' element={<Auth/>}/>
        <Route path='/register' element={<Auth insideRegister/>}/>
        
        {role=="user"&&
        <>
        <Route path='/profile/:id' element={<Profile/>}/>
        <Route path='/books/:id' element={<View/>}/>
        <Route path='/payment-success' element={<PaymentSuccess/>}/>
        <Route path='/payment-failed' element={<PaymentError/>}/>
        </>}

        {role=="admin"&&
        <>
        <Route path='/admin/dashboard' element={isLoading?<Preloader/>:<AdminDashboard/>}/>
        <Route path='/admin/resource' element={<AdminResources/>}/>
        <Route path='/admin/settings' element={<AdminSettings/>}/>
        </>}
        
      </Routes>
      

    </>
  )
}

export default App
