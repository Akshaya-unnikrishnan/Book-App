

import React, { useEffect, useState } from 'react'
import AdminHeader from '../Components/AdminHeader'
import Adminsidebar from '../Components/Adminsidebar'
import { getAllBooksAPI, updateStatusAPI } from '../../services/allAPI';
import { getAllUsersAPI } from '../../services/allAPI';
import axiosInstance from '../../api/axiosInstance';
function AdminResources() {
  const [currentTab, setCurrentTab] = useState(1)
  const [allBooks, setAllBooks] = useState([])
  const [allUsers, setAllUsers] = useState([])

  const getAllBooks = async () => {
    const result = await getAllBooksAPI()
    if (result.status == 200) {
      setAllBooks(result.data)
    }

  }
  const getAllUsers = async () => {
    const result = await getAllUsersAPI()
    if (result.status == 200) {
      setAllUsers(result.data)
    }

  }
  // console.log(allBooks);
  // console.log(allUsers);



  useEffect(() => {
    if (currentTab == 1) {
      getAllBooks()
    } else {
      getAllUsers()
    }
  }, [currentTab])

  const updateBooks=async(id)=>{
    const result=await updateStatusAPI(id)
    if(result.status==200){
      getAllBooks()
    }
  }

  return (
    <>
      <AdminHeader />
      <div className='md:grid grid-cols-5 gap-2'>
        <div className='col-span-1'>
          <Adminsidebar />
        </div>
        <div className='col-span-4 p-10'>
          <h1 className='text-3xl font-bold text-center mb-10'>All Resources</h1>
          {/* tabs */}
          <div className='flex justify-center items-center my-8 font-medium text-lg'>
            <p onClick={() => setCurrentTab(1)} className={currentTab == 1 ? 'p-4 border-gray-200 border-l border-t border-r rounded cursor-pointer' : 'p-4 border-gray-200 border-b rounded cursor-pointer'}> Books</p>
            <p onClick={() => setCurrentTab(2)} className={currentTab == 2 ? 'p-4 border-gray-200 border-l border-t border-r rounded cursor-pointer' : 'p-4 border-gray-200 border-b rounded cursor-pointer'}>Users</p>
          </div>

          {/* tab contents */}
          {currentTab == 1 &&
            <div className='md:grid grid-cols-4 w-full my-5'>
              {/* duplicate acc to books */}
              {allBooks.length > 0 ? allBooks.map(book => (<div className='shadow rounded p-3 m-4 md:my-0'>
                <img width={'100%'} height={'300px'} src={book.imageURL} alt="" />
                <div className='flex flex-col justify-center items-center mt-4'>
                  <h2 className='text-blue-700 font-bold text-xl'>{book.author}</h2>
                  <h3 className='text-lg'>{book.title}</h3>
                  <p className='font-bold text-red-500'>{book.discountPrice}</p>
                  {/* approve books check mark icon */}
                  {book.status != 'approved' ? <button onClick={()=>updateBooks(book._id)} className='bg-green-600 text-white p-2 mt-2 w-full'>APPROVE</button>
                    :
                    <img width={'50%'} className='mt-2' src="https://static.vecteezy.com/system/resources/previews/024/382/936/large_2x/approved-sign-with-checkmark-symbol-icon-label-stamp-green-round-design-transparent-background-free-png.png" alt="approved" />
                  }
                </div>
              </div>)) : <p>No books added yet!!!</p>
              }
            </div>
          }

          {currentTab == 2 &&
            <div className='md:grid grid-cols-3 w-full my-5'>
              {/* duplicate acc to books */}
             {
             allUsers.length>0?allUsers.map(user=>( <div className=' rounded p-2 m-2 bg-gray-200'>
                <p className='font-bold text-md text-red-500'>ID:{user._id}</p>
                <div className=' flex-col  items-center mt-3'>
        <img style={{width:'200px',height:'200px',borderRadius:'50%'}}  src={user?.profilePic==""?"https://cdn.pixabay.com/photo/2023/02/18/11/00/icon-7797704_1280.png":user?.profilePic.startsWith("https://lh3.googleusercontent.com/")?user?.profilePic:`${axiosInstance.defaults.baseURL}/uploads/${user?.profilePic}`} alt="" />
                  <div className='flex flex-col ml-3 w-full'>
                    <h4 className='text-blue-400 font-bold text-md'>{user.username}</h4>
                    <p className='text-xs'>{user.email}</p>
                  </div>
                </div>
              </div>)):<p>No users registered yet!!!</p>
            }
            </div>
          }
        </div>
      </div>
    </>
  )
}

export default AdminResources