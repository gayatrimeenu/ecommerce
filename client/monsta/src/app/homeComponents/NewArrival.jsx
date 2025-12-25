"use client"
import React from 'react'
import { FaHeart } from "react-icons/fa";


export default function NewArrival() {
    // let [showImages, setShowImages] = useState(false);
    return (
        <>
            <div className=' max-w-[1320] mx-auto text-center my-10'>

                {/* <div>
                    <button  className='border-2 border-[#c09578] text-[#c09578] px-8 py-3 font-semibold text-xl font-serif'>
                        {showImages ? "NewArrival" : "NewArrival"}
                    </button>
                </div> */}

                {/* {showImages && ( */}
                    <div className='grid grid-cols-4 justify-center items-center gap-5 my-5'>

                        <div className='shadow-2xl bg-white rounded'>
                            <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg" alt="" />

                            <div className='p-4'>
                                <p className='text-sm text-gray-600 pb-2'>Side and End Tables</p>
                                <h4 className='font-serif font-semibold pb-2'>Hrithvik Stool</h4>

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
                            <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617828302132Godfrey%20Coffee%20Table%20Set__.jpg" alt="" />

                            <div className='p-4'>
                                <p className='text-sm text-gray-600 pb-2'>Coffee Table Sets</p>
                                <h4 className='font-serif font-semibold pb-2'>Godfrey Coffee Table Set</h4>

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
                            <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1608312103476Dorian%20Shoe%20Rack_.jpg" alt="" />

                            <div className='p-4'>
                                <p className='text-sm text-gray-600 pb-2'>Display Unit</p>
                                <h4 className='font-serif font-semibold pb-2'>Dorian Shoe Rack</h4>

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
                            <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/16253167208651620078433247Louise%20Cabinet_.jpg" alt="" />

                            <div className='p-4'>
                                <p className='text-sm text-gray-600 pb-2'>Cabinets and Sideboard</p>
                                <h4 className='font-serif font-semibold pb-2'>Louise Cabinet</h4>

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
                            <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617989633213Winona%20Mirror__.jpg" alt="" />

                            <div className='p-4'>
                                <p className='text-sm text-gray-600 pb-2'>Wooden Mirrors</p>
                                <h4 className='font-serif font-semibold pb-2'>Winona Mirror</h4>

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
                            <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1663411513681Group%201.jpg" alt="" />

                            <div className='p-4'>
                                <p className='text-sm text-gray-600 pb-2'>1 Seater Sofa</p>
                                <h4 className='font-serif font-semibold pb-2'>Yuvi sheesham wood sofa set</h4>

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
                        <div className='shadow-2xl bg-white rounded'>
                            <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1663996596738Group%201.jpg" alt="" />

                            <div className='p-4'>
                                <p className='text-sm text-gray-600 pb-2'>Wooden Sofa Sets</p>
                                <h4 className='font-serif font-semibold pb-2'>Grace Sheesham Wood Sofa Set</h4>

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
                    </div>
                {/* )} */}
            </div>
        </>
    )
}
