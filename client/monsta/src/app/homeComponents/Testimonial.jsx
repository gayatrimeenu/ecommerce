"use client"
import React from 'react'
import { FaStar } from "react-icons/fa";
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function Testimonial() {
    let settings = {
        dots: true,
        infinite: false,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplaySpeed: 3000,
        arrows: false
    };

    return (
        <>

            <div className='max-w-[1320px] mx-auto text-center'>
                <h1 className='font-semibold text-3xl font-serif py-4'>What Our Custumers Say ?</h1>
                <Slider {...settings}>
                    <div>
                        <p className='text-gray-600 py-7'>These guys have been absolutely outstanding. Perfect Themes and the best of all that you have many options to choose! Best Support<br /> team ever! Very fast responding! Thank you very much! I highly recommend this theme and these people!</p>
                        <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/testimonial/3023f95a-ce85-434c-b9c5-2b0943b865e2-1670161621.jpg" alt="" className='mx-auto rounded-full' />
                        <h3 className='font-semibold py-2'>Kathy Young</h3>
                        <p className='text-gray-600 py-2 text-sm'>CEO of SunPark</p>
                        <ul className='flex justify-center items-center gap-1 text-[#c09578]'>
                            <li><FaStar /></li>
                            <li><FaStar /></li>
                            <li><FaStar /></li>
                            <li><FaStar /></li>
                            <li><FaStar /></li>
                        </ul>
                    </div>

                    <div>
                        <p className='text-gray-600 py-7'>These guys have been absolutely outstanding. Perfect Themes and the best of all that you have many options to choose! Best Support<br /> team ever! Very fast responding! Thank you very much! I highly recommend this theme and these people!</p>
                        <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/testimonial/c6381687-5a5e-4914-9373-9cbec4937be6-1670161604.jpg" alt="" className='mx-auto rounded-full' />
                        <h3 className='font-semibold py-2'>Kathy Young</h3>
                        <p className='text-gray-600 py-2 text-sm'>CEO of SunPark</p>
                        <ul className='flex justify-center items-center gap-1 text-[#c09578]'>
                            <li><FaStar /></li>
                            <li><FaStar /></li>
                            <li><FaStar /></li>
                            <li><FaStar /></li>
                            <li><FaStar /></li>
                        </ul>
                    </div>

                    <div>
                        <p className='text-gray-600 py-7'>These guys have been absolutely outstanding. Perfect Themes and the best of all that you have many options to choose! Best Support<br /> team ever! Very fast responding! Thank you very much! I highly recommend this theme and these people!</p>
                        <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/testimonial/35b5a0a0-e80f-4038-a75a-2811de92118b-1670161614.png" alt="" className='mx-auto rounded-full' />
                        <h3 className='font-semibold py-2'>Kathy Young</h3>
                        <p className='text-gray-600 py-2 text-sm'>CEO of SunPark</p>
                        <ul className='flex justify-center items-center gap-1 text-[#c09578]'>
                            <li><FaStar /></li>
                            <li><FaStar /></li>
                            <li><FaStar /></li>
                            <li><FaStar /></li>
                            <li><FaStar /></li>
                        </ul>
                    </div>
                </Slider>
            </div>

        </>
    )
}
