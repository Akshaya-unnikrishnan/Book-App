import React from 'react'
import Header from '../Components/Header'
import { FaBars } from "react-icons/fa";
import { Link } from 'react-router-dom';
import { useState } from 'react';
import { useEffect } from 'react';
import { booksPageAPI } from '../../services/allAPI';
import { useContext } from 'react';
import { searchContext } from '../../ContextAPI/ContextShare';

function Books() {
  const[token,setToken]=useState("")
  const[allBooks,setAllBooks]=useState([])
  const[toggle,setToggle]=useState(false)
  const[categoryList,setCategoryList]=useState([])
  const[dummyAllBooks,seDummyAllBooks]=useState([])
  const{searchKey,setSearchKey}=useContext(searchContext)

  useEffect(()=>{
    if(sessionStorage.getItem("token")){
      const userToken=sessionStorage.getItem("token")
      setToken(userToken)
      getBooks()
    }
  },[searchKey])

  const getBooks=async()=>{
    const result=await booksPageAPI(searchKey)
    console.log(result);
    if(result.status==200){
      setAllBooks(result.data)
      seDummyAllBooks(result.data)
      const temporaryCategoryList=result.data.map(item=>item.category)
      // console.log(temporaryCategoryList);
      setCategoryList([...new Set(temporaryCategoryList)])
      
    }
    
  }
  const filterCategory=(category)=>{
    if(category!='all')
      setAllBooks(dummyAllBooks?.filter(item=>item.category==category))
    else
      getBooks()
  }

  return (
    <>
    <Header/>
    {token?<div>
      <div className="flex flex-col justify-center items-center my-5">
      <h1 className='text-3xl font-bold my-5'>All Books</h1>
      <div className="flex my-5">
        <input value={searchKey} onChange={(e)=>setSearchKey(e.target.value)} type="text" className='p-2 border border-gray-200 w-100' placeholder='Search Book By Title'/>
        <button className='p-2 bg-blue-800 text-white'>Search</button>
      </div>
    </div>
    <div className="md:grid grid-cols-4 p-5 md:px-40 mb-10">
      {/* filter */}
      <div className="col-span-1">
        <div className="flex justify-between">
          <h1 className='text-2xl font-bold'>Filter</h1>
          <button onClick={()=>setToggle(!toggle)} className='font-bold text-2xl md:hidden'><FaBars /></button>
        </div>
        {/* filter category */}
        <div className={toggle?'block':'hidden md:block'}>
          <div className="mt-3">
            <input onClick={()=>filterCategory('all')} type="radio" name='filter' id='no-filter' />
            <label htmlFor="no-filter" className='ms-3'>All</label>
          </div>
          {/* Duplicate filter category */}
          {categoryList.map(category=>(
            <div key={category} className="mt-3">
            <input onClick={()=>filterCategory(category)} type="radio" name='filter' id='no-filter' />
            <label htmlFor={category}className='ms-3'>{category} </label>
          </div>
          ))}
        </div>
      </div>
      {/* Book Card */}
      <div className="col-span-3">
        <div className="md:grid grid-cols-4 w-full mt-5 md:mt-0">
          {/* duplicate according to book */}
          {allBooks.length>0?
          allBooks.map(books=>(
            <div className="shadow rounded p-3 m-4 md:my-0"key={books._id}>
            <img src={books.imageURL} alt="book" width={'100%'} height={'300px'}/>
            <div className="flex flex-col justify-center items-center mt-4">
              <h2 className='text-blue-700 font-bold text-xl'>{books.author}</h2>
              <h3 className='text-lg'>{books.title}</h3>
              <Link to={`/books/${books._id}`} className="bg-blue-800 p-2 text-white mt-2">View Book</Link>
            </div>
          </div>
          )):<p>Nothing to display</p>}
        </div>

      </div>
    </div>
    </div>:
    <div className='w-full h-screen flex justify-center items-center flex-col'>
      <img className='w-50' src="https://i.pinimg.com/originals/81/31/96/813196ce0102625d9f72b85195d6e912.gif" alt="login icon" />
      <p className='text-lg font-bold my-15'>Please<Link to={'/login'}className='text-blue-600 underline'>Login</Link>To Explore More...</p>
    </div>}
      
    </>
  )
}

export default Books