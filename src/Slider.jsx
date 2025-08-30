import React, { useState } from 'react'
import pic1 from './assets/Pic1.png'
import pic2 from './assets/Pic2.png'
import pic3 from './assets/Pic3.png'
import pic4 from './assets/Pic4.png'
import pic5 from './assets/Pic5.png'
const Slider = () => {
    const [FadeInAnimation,setFadeInAnimation]=useState("null")
    const [ImageArray,setImageArray]=useState([
        {
            ImageSrc: pic1,
            title: "Coffee Shop",
        },
        {
            ImageSrc: pic2,
            title: "Breakfast",
        },
        {
            ImageSrc: pic3,
            title: "Desert",
        },
        {
            ImageSrc: pic4,
            title: "Brunch",
        },
        {
            ImageSrc: pic5,
            title: "Tea",
        },
    ])
    const ForwardSlide=()=>{
        setFadeInAnimation("FadeInAnm");

        setTimeout(() => {
            setFadeInAnimation("null")
        }, 700)

        setImageArray((prevArr)=>{
            const newArr=[...prevArr];
            const first= newArr.shift();
            newArr.push(first);
            return newArr;
        });
    };
    const BackwardSlide=() => {
        setFadeInAnimation("FadeInAnm");

        setTimeout(() => {
            setFadeInAnimation("null")
        }, 700)

        setImageArray((prevArr)=>{
            const newArr=[...prevArr];
            const last= newArr.pop();
            newArr.unshift(last);
            return newArr;
        });
    };
    return (
        <div className='w-[1000px] h-[450px] flex items-center justify-end relative'>
            <div className='flex overflow-hidden'>
                {
                    ImageArray.map((item,index)=>(
                        <div key={index} className={(index===0)?`${FadeInAnimation} absolute top-0 left-0 w-[85%] h-full z-0 rounded-xl container-shadow`:`h-[200px] w-[140px] my-8 mx-2 z-10 item-shadow`}>
                            <img className='h-full w-full bg-cover object-center rounded-xl' src={item.ImageSrc}  />
                            <div className='h-full w-[350px] absolute top-0 left-0 flex items-center z-20 text-white px-10'>
                                {(index===0)?
                                <div>
                                <h2 className='text-xl font-bold'>{item.title}</h2>
                                <p className='text-xs'>Lorem ipsum dolor sit amet consectetur adipisicing elit.</p>
                                <button className='px-4 py-1 font-semibold text-black bg-white rounded-sm'>Explore</button>
                                </div>:null
                                }
                            </div>
                        </div>
                    ))
                }
                <div className='w-[85%] absolute left-0 bottom-0 py-5 flex items-center justify-center z-20'>
                    <div className='flex gap-2'>
                        <i onClick={BackwardSlide} className="ri-arrow-left-line bg-white px-1 py-1 rounded-lg cursor-pointer font-bold hover:opacity-80"></i>
                        <i onClick={ForwardSlide} className="ri-arrow-right-line  bg-white px-1 py-1 rounded-lg cursor-pointer font-bold hover:opacity-80"></i>
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Slider