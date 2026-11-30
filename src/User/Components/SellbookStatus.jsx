import React from 'react'
import { useState } from 'react'
import { getUserBooksAPI, removeBooksAPI } from '../../services/allAPI'
import { useEffect } from 'react'

function SellbookStatus() {
  const[uploadBooks,setUploadBooks]=useState([])

  const getUserUploadBooks=async()=>{
    const result=await getUserBooksAPI()
    if(result.status==200){
      setUploadBooks(result.data)
    }
  }

  const removeBooks=async(id)=>{
    const result=await removeBooksAPI(id)
    if(result.status==200)
      getUserUploadBooks()
  }

  useEffect(()=>{
    getUserUploadBooks()
  },[])

  console.log(uploadBooks);
  
  return (
    <>
    <div className="p-10 my-15 shadow rounded">
      {/* duplicate uploaded books */}
      {uploadBooks.length>0?uploadBooks.map(book=>(
        <div className="p-5 rounded mt-4 bg-gray-100">
        <div className="md:grid items-center grid-cols-[3fr_1fr]">
          <div className="px-4">
            <h1 className='text-2xl'>{book.title}</h1>
            <h2 className='text-xl'>{book.author}</h2>
            <h3 className='text-lg text-blue-500'>${book?.discountPrice}</h3>
            <p className='text-justify mt-5'><span className='font-semibold'>Abstract</span>:{book.abstract}</p>
            {/* status images */}
            <div className="flex mt-3">
              {   
              book.status=='pending'?<img width={'120px'}height={'120px'} src="https://png.pngtree.com/png-vector/20220322/ourmid/pngtree-pending-stamp-illustration-symbol-stamp-vector-png-image_3791329.png" alt="" />
              :
              book.status=='approved'?
              <img width={'120px'}height={'120px'} src="https://static.vecteezy.com/system/resources/thumbnails/008/478/231/small_2x/appoved-texturised-rubber-stamp-over-isolated-background-png.png" alt="" />
              :
              <img width={'120px'}height={'120px'} src="https://static.vecteezy.com/system/resources/thumbnails/080/297/366/small_2x/red-sold-stamp-on-white-paper-png.png" alt="" />
              }
            </div>

          </div>
          <div className="px-4 mt-4 md:mt-0">
            <img className='w-full' src={book.imageURL} alt="no image" />
            <div className="mt-4 flex justify-end">
              <button onClick={()=>removeBooks(book._id)} className='bg-red-600 text-white p-2 rounded'>Delete</button>
            </div>
          </div>
        </div>
      </div>
      )):<p>Nothing to Display...you haven't uploaded any books yet!! </p>}
    </div>
      
    </>
  )
}

export default SellbookStatus
