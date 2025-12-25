"use client"
import React, { useState } from 'react'
import { FaHeart } from "react-icons/fa";

export default function Onsale() {
    // let [showImages, setShowImages] = useState(false);


    return (
        <>
            <div className=' max-w-[1320] mx-auto text-center my-10'>

                <div>
                    {/* <button onClick={() => setShowImages(!showImages)} className='border-2 border-[#c09578] text-[#c09578] px-8 py-3 font-semibold text-xl font-serif'>
                        {showImages ? "Onsale" : "Onsale"}
                    </button> */}
                </div>

                {/* {showImages && ( */}
                    <div className='grid grid-cols-4 justify-center items-center gap-5 my-5'>

                        <div className='shadow-2xl bg-white rounded'>
                            <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617828789760Rex%20Console%20Table__.jpg" alt="" />

                            <div className='p-4'>
                                <p className='text-sm text-gray-600 pb-2'>Console Table</p>
                                <h4 className='font-serif font-semibold pb-2'>Rex Console Table</h4>

                                <hr className='border-gray-300' />

                                <div className='flex justify-center items-center gap-2 py-2'>
                                    <p className='text-sm line-through'>Rs. 3,000</p><span className='text-[#c09578] font-semibold'>Rs. 2,500</span>
                                </div>

                                <div className='flex justify-center items-center gap-2 py-3'>
                                    <button className='bg-gray-100 p-2'><FaHeart /></button>
                                    <button className='bg-gray-100 p-2 text-sm'>Add To Cart</button>
                                </div>

                            </div>
                        </div>
                        <div className='shadow-2xl bg-white rounded'>
                            <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/16253179270591620747711033Hardwell%20Temple%20Prayer%20Unit__.jpg" alt="" />

                            <div className='p-4'>
                                <p className='text-sm text-gray-600 pb-2'>Prayer Units</p>
                                <h4 className='font-serif font-semibold pb-2'>Hardwell Temple Prayer Unit</h4>

                                <hr className='border-gray-300' />

                                <div className='flex justify-center items-center gap-2 py-2'>
                                    <p className='text-sm line-through'>Rs. 2,600</p><span className='text-[#c09578] font-semibold'>Rs. 2,300</span>
                                </div>

                                <div className='flex justify-center items-center gap-2 py-3'>
                                    <button className='bg-gray-100 p-2'><FaHeart /></button>
                                    <button className='bg-gray-100 p-2 text-sm'>Add To Cart</button>
                                </div>

                            </div>
                        </div>
                        <div className='shadow-2xl bg-white rounded'>
                            <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1621171973378Isaac%20Chest%20of%20Drawer_.jpg" alt="" />

                            <div className='p-4'>
                                <p className='text-sm text-gray-600 pb-2'>Chest Of Drawers</p>
                                <h4 className='font-serif font-semibold pb-2'>Isaac Chest of Drawer</h4>

                                <hr className='border-gray-300' />

                                <div className='flex justify-center items-center gap-2 py-2'>
                                    <p className='text-sm line-through'>Rs. 3,400</p><span className='text-[#c09578] font-semibold'>Rs. 2,900</span>
                                </div>

                                <div className='flex justify-center items-center gap-2 py-3'>
                                    <button className='bg-gray-100 p-2'><FaHeart /></button>
                                    <button className='bg-gray-100 p-2 text-sm'>Add To Cart</button>
                                </div>

                            </div>
                        </div>
                        <div className='shadow-2xl bg-white rounded'>
                            <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1619988418966Leo%20TV%20Cabinets.jpg" alt="" />

                            <div className='p-4'>
                                <p className='text-sm text-gray-600 pb-2'>Tv Unitss</p>
                                <h4 className='font-serif font-semibold pb-2'>Leo TV Cabinets</h4>

                                <hr className='border-gray-300' />

                                <div className='flex justify-center items-center gap-2 py-2'>
                                    <p className='text-sm line-through'>Rs. 3,800</p><span className='text-[#c09578] font-semibold'>Rs. 3,000</span>
                                </div>

                                <div className='flex justify-center items-center gap-2 py-3'>
                                    <button className='bg-gray-100 p-2'><FaHeart /></button>
                                    <button className='bg-gray-100 p-2 text-sm'>Add To Cart</button>
                                </div>

                            </div>
                        </div>
                        <div className='shadow-2xl bg-white rounded'>
                            <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1661762520951Group%201.jpg" alt="" />

                            <div className='p-4'>
                                <p className='text-sm text-gray-600 pb-2'>L Shape Sofa</p>
                                <h4 className='font-serif font-semibold pb-2'>Harper L Shaped Wooden Sofa with Drawer</h4>

                                <hr className='border-gray-300' />

                                <div className='flex justify-center items-center gap-2 py-2'>
                                    <p className='text-sm line-through'>Rs. 64,000</p><span className='text-[#c09578] font-semibold'>Rs. 54,000</span>
                                </div>

                                <div className='flex justify-center items-center gap-2 py-3'>
                                    <button className='bg-gray-100 p-2'><FaHeart /></button>
                                    <button className='bg-gray-100 p-2 text-sm'>Add To Cart</button>
                                </div>

                            </div>
                        </div>
                        <div className='shadow-2xl bg-white rounded'>
                            <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1661502549484Group%201.jpg" alt="" />

                            <div className='p-4'>
                                <p className='text-sm text-gray-600 pb-2'>3 Seater Sofa</p>
                                <h4 className='font-serif font-semibold pb-2'>Victoria Sheesham Wood Sofa Set</h4>

                                <hr className='border-gray-300' />

                                <div className='flex justify-center items-center gap-2 py-2'>
                                    <p className='text-sm line-through'>Rs. 8,000</p><span className='text-[#c09578] font-semibold'>Rs. 7,600</span>
                                </div>

                                <div className='flex justify-center items-center gap-2 py-3'>
                                    <button className='bg-gray-100 p-2'><FaHeart /></button>
                                    <button className='bg-gray-100 p-2 text-sm'>Add To Cart</button>
                                </div>

                            </div>
                        </div>

                    </div>
                {/* )} */}
            </div>
        </>
    )
}
