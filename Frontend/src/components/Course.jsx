import React, { useEffect, useState } from 'react'

import Cards from './Cards'
import axios from "axios"
import {Link} from "react-router-dom"
function Course() {
  const [book,setBook]=useState([])
  useEffect(()=>{
    const getBook = async()=>{
      try {
        const res = await axios.get("http://localhost:4001/book")
        console.log(res.data)
        setBook(res.data)
      } catch (error) {
        console.log(error)
      }
    }
    getBook();
  },[]);
  return (
    <>
  <div className="min-h-screen bg-white dark:bg-slate-900">
      <div className="max-w-screen-2xl container mx-auto md:px-30  px-4 ">
      <div className="mt-30 items-center justify-center text-center  dark:bg-slate-900 "><br /><br /><br /><br /><br />
        <h1 className="text-2xl md:text-4xl">
         Your Shortcut to Smarter <span className="text-blue-500"> Notes </span> 
       </h1>
       <p className='mt-12'>
        Explore well-organized, high-quality notes for all major engineering subjects. From core concepts to exam-focused summaries, our curated materials help you grasp topics faster and score better. Save time, study smarter, and access the knowledge you need—crafted by students, for students
       </p>
      
      </div>
      <div className='mt-12 grid grid-cols-1 md:grid-cols-4'>
        {
          book.map((item)=>(
            <Cards key={item.id} item={item}/>
          ))
        }
      </div>
    </div>
  </div>
    </>
  )
}

export default Course