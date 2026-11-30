
import React from 'react'
import Header from '../Components/Header'
import { FaBackward,FaCamera, FaEye, FaTimes } from 'react-icons/fa'
import { Link, useParams } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { buyBookAPI, viewBookAPI } from '../../services/allAPI'
import axiosInstance from '../../api/axiosInstance'
import {loadStripe} from '@stripe/stripe-js';

function View() {

  const {id}=useParams()
  const[bookDetails,setBookDetails]=useState({})
  const[showImages,setShowImages]=useState(false)//modal
  const[modal, setModal]=useState(false)

  //get book details
  const getBookDetails=async()=>{
    const result=await viewBookAPI(id)
    console.log(result);
    if(result.status==200){
      setBookDetails(result.data)
    }
  }

  useEffect(()=>{
    getBookDetails()
  },[id])
// payment integration using stripe
const makePayment=async()=>{
  //load stripe
  const stripe = await loadStripe(import.meta.env.VITE_STRIPE_PK);
  // console.log(stripe);
  // api call
  const result=await buyBookAPI(id)
  console.log(result);
  const {checkOut}=result.data
  window.location.href=checkOut
  
  

}
  return (
    <>
    <Header/>
    <div className="md:m-10 m-5">
      <div className="border p-5 shadow border-gray-200">
        <div className="md:grid grid-cols-4 gap-x-10">
          {/* image */}
          <div className="col-span-1">
            <img className='w-full' src={bookDetails.imageURL} alt={bookDetails.title} />
          </div>

          {/* book details */}
          <div className="col-span-3">
            <div className="flex justify-between mt-5 md:mt-0">
              <h3 className='text-2xl font-bold'>{bookDetails.title}</h3>
              <button onClick={()=>setModal(true)} className='text-gray-400 text-2xl' title='View uploaded images'><FaEye/></button>
            </div>

            <h2 className='text-blue-700 font-bold text-xl my-5'>{bookDetails.author}</h2>

            <div className="md:grid grid-cols-3 gap-5 my-10">
              <p className='font-bold'>Publisher : <span className='font-normal'>{bookDetails.publisher}</span></p>
              <p className='font-bold'>Language : <span className='font-normal'>{bookDetails.language}</span></p>
              <p className='font-bold'>No. of Pages : <span className='font-normal'>{bookDetails.pages}</span></p>
              <p className='font-bold'>Category : <span className='font-normal'>{bookDetails.category}</span></p>
              <p className='font-bold'>ISBN : <span className='font-normal'>{bookDetails.isbn}</span></p>
              <p className='font-bold'>Original Price : <span className='font-normal line-through'>${bookDetails.price}</span></p>
              <p className='font-bold'>Seller : <span className='font-normal'>{bookDetails.sellerMail}</span></p>
            </div>

            <div className="md:my-10 my-4">
              <h4 className='font-bold text-lg'>Abstract</h4>
              <p className='text-justify mt-2'>{bookDetails.abstract}</p>
            </div>

            <div className="flex justify-end">
              <Link to={'/books'} className='bg-blue-900 text-white p-2 font-black flex items-center'><FaBackward className='me-2'/> Back</Link>
              <button onClick={makePayment} className='bg-green-900 text-white p-2 font-black ms-5'>Buy ${bookDetails.discountPrice}</button>
            </div>
          </div>
        </div>
      </div>
    </div>

    
    {modal&&
    <div className='relative z-10 overflow-y-auto' onClick={()=>setModal(false)}>
        <div className="bg-gray-500/75 fixed inset-0">
          <div className="flex justify-center items-center min-h-screen">
            <div className="bg-white rounded-2xl md:w-250 w-100">
              {/* {/ modal title /} */}
              <div className="bg-black text-white p-3">
                <h3>Book Images</h3>
              </div>
              {/* {/ modal body /} */}
              <div className="relative p-5">
                <p className="text-blue-500 flex items-center"> <FaCamera className='me-2'/> Camera clicks of the book </p>
                <div className="md:flex flex-wrap my-4">
                  {/* {/ duplicate image /} */}
               
                     {bookDetails?.uploadImages?.length>0?
                        bookDetails?.uploadImages?.map(filename=>(<img className='md:w-75 w-25 md:me-2 mb-3 md:mt-0' src={`${axiosInstance.defaults.baseURL}/uploads/${filename}`} alt="book" />
                        ))
                      :
                      <div className='my-5 font-semibold'>Images are not available!!!</div>
                      }
                
                </div>
              </div>
            </div>
          </div>
        </div>
        </div>
        }
    
    </>
  )
}

export default View