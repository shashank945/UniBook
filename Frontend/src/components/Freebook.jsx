import React, { useEffect, useState } from 'react'
import Cards from './Cards';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import Slider from "react-slick";

import axios from 'axios';

function Freebook() {
    const [book,setBook]=useState([])
  useEffect(()=>{
    const getBook = async()=>{
      try {
        const res = await axios.get("http://localhost:4001/book")
        console.log(res.data.filter((data)=>data.category ==="Free"))
        setBook(res.data)
      } catch (error) {
        console.log(error)
      }
    }
    getBook();
  },[]);

 var settings = {
    dots: true,
    infinite: false,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 3,
    initialSlide: 0,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
          slidesToScroll: 3,
          infinite: true,
          dots: true
        }
      },
      {
        breakpoint: 600,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 2,
          initialSlide: 2
        }
      },
      {
        breakpoint: 480,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <>
    <div className="max-w-screen-2xl container mx-auto md:px-20 px-4">
     <div>
       <h1 className="font-semibold text-xl pb- 2">Free Notes Offered</h1>
      <p className="p-2"><br /> Access a wide range of free college notes shared by students, for students. 
      <br /> Whether you're catching up on missed lectures or preparing for exams, 
      <br /> our curated notes make studying easier and more efficient. <br /> No sign-up required — just download, read, and succeed. 
      <br /> Because learning should always be within everyone’s reach.</p>
     </div>
      
      <div>
      <Slider {...settings}>
       {book.map((item)=>(
        <Cards item={item} key={item.id}/>
        ))}
      </Slider>
    </div>
</div>
    </>
  )
}

export default Freebook