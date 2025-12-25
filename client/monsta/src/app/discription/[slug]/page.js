'use client'
import React from 'react'
import { LiaGreaterThanSolid } from "react-icons/lia";
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";


export default function page() {
    let settings = {
        dots: false,
        infinite: true,
        speed: 500,
        slidesToShow: 4,
        slidesToScroll: 1,
        autoplaySpeed: 3000,
        arrows: true

    };

    return (
        <>
            <div className='max-w-[1320px] mx-auto'>
                <hr className='text-gray-300' />
                <div className='my-5'>
                    <h1 className='text-center text-4xl py-3 font-serif'>Product Details</h1>
                    <div>
                        <ul className='flex justify-center items-center gap-2'>
                            <li>Home</li>
                            <LiaGreaterThanSolid />
                            {/* <li>Wooden Sapien Sofa Cum Bed</li>
                            <LiaGreaterThanSolid /> */}
                            <li className='text-[#c09578]'>productDetails</li>
                        </ul>
                    </div>
                </div>
                <hr className='text-gray-300' />

                <div className='grid grid-cols-2 gap-5 my-10'>

                    <div className='left'>
                        <div>
                            <img src='https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1615277326496Sapien%20Sofa%20Cum%20Bed__.jpg' />
                        </div>

                        <div className='w-[100%] my-10'>
                            <Slider {...settings}>
                                <div>
                                    <img src='https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1615277326496Sapien%20Sofa%20Cum%20Bed__.jpg' width={150} />
                                </div>

                                <div>
                                    <img src='https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1615277326496Sapien%20Sofa%20Cum%20Bed__.jpg' width={150} />
                                </div>

                                <div>
                                    <img src='https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1615277326496Sapien%20Sofa%20Cum%20Bed__.jpg' width={150} />
                                </div>

                                <div>
                                    <img src='https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1615277326496Sapien%20Sofa%20Cum%20Bed__.jpg' width={150} />
                                </div>
                            </Slider>
                        </div>
                    </div>

                    <div className='right'>
                        <h1 className='font-bold text-2xl'>Sapien Sofa Cum Bed</h1>
                        <div className='flex items-center gap-2 py-2'>
                            <p className='text-sm line-through'>Rs. 3,000</p><span className='text-[#c09578] font-semibold'>Rs. 2,500</span>
                        </div>
                        <p className='my-5 text-sm text-slate-500'>
                            A well crafted sofa-cum bed that will not only enhance the look.
                        </p>
                        <hr className='text-gray-300' />

                        <button className='px-25 py-2 bg-[#c09578] text-white font-semibold my-5'>Add To Cart</button>

                        <ul className='text-sm my-3'>
                            <li className='my-4'> Code: jod6666</li>
                            <li className='my-4'> Dimension: 72L * 32H * 30W</li>
                            <li className='my-4'> Estimate Delivery Days: "40-45" Days</li>
                            <li className='my-4'> Category: Wooden Sofa Cum Bed</li>
                            <li className='my-4'> Color: Weathered Walnut</li>
                            <li className='my-4'>Material: Mahogany Wood</li>
                        </ul>

                    </div>

                </div>


                <div>
                    <h1 className='text-[#c09578] text-2xl font-semibold my-5'>Description</h1>
                    <hr className='text-gray-300' />

                    <p className='text-sm text-slate-500 my-7'>A well crafted sofa-cum bed that will not only enhance the look of the space but the practical design will lend the needed space. The sofa cum bed eliminates the need to add extra furniture, thereby making the room look bigger yet functional.</p>
                </div>


            </div>
        </>
    )
}
