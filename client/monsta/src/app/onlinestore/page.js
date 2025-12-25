'use client'
import React from 'react'
import { LiaGreaterThanSolid } from "react-icons/lia";
import Left from '../left/Left';
import { MdKeyboardArrowDown } from "react-icons/md";
import { FaHeart } from "react-icons/fa";
import Link from 'next/link';
import { RiArrowLeftDoubleLine } from "react-icons/ri";
import { RiArrowRightDoubleFill } from "react-icons/ri";

export default function page() {
    return (
        <>
            <div className='max-w-[1320px] mx-auto'>
                <hr className='text-gray-300' />
                <div className='my-5'>
                    <h1 className='text-center text-4xl py-3 font-serif'>Online Store</h1>
                    <div>
                        <ul className='flex justify-center items-center gap-2'>
                            <li>Home</li>
                            <LiaGreaterThanSolid />
                            <li className='text-[#c09578]'>Online Store</li>
                        </ul>
                    </div>
                </div>
                <hr className='text-gray-300' />

                <div className='grid grid-cols-[20%_80%] justify-between gap-5 my-5'>

                    <Left />

                    <div className='right'>

                        <div>
                            <div className='flex justify-end items-center gap-4 w-[100%] border-1 border-gray-300 p-4 mb-7 text-sm text-gray-700'>
                                <p>Sort by :</p>
                                <button className='border-1 border-gray-400 py-2 px-4 flex items-center gap-2 relative'>Sort by<MdKeyboardArrowDown on /></button>
                                <p>Showing 1-1 of 1 results</p>
                            </div>
                        </div>

                        <div className='grid grid-cols-3 gap-5 w-[100%]'>

                            <div className='shadow-xl mb-5'>
                                <div>
                                    <Link href={'/discription'}><img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg" alt="" /></Link>
                                </div>


                                <div className='p-4 text-center'>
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

                            <div className='shadow-xl mb-5'>
                                <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg" alt="" />

                                <div className='p-4 text-center'>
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

                            <div className='shadow-xl mb-5'>
                                <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg" alt="" />

                                <div className='p-4 text-center'>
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

                            <div className='shadow-xl mb-5'>
                                <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg" alt="" />

                                <div className='p-4 text-center'>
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

                            <div className='shadow-xl mb-5'>
                                <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg" alt="" />

                                <div className='p-4 text-center'>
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

                            <div className='shadow-xl mb-5'>
                                <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg" alt="" />

                                <div className='p-4 text-center'>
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

                            <div className='shadow-xl mb-5'>
                                <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg" alt="" />

                                <div className='p-4 text-center'>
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

                            <div className='shadow-xl mb-5'>
                                <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg" alt="" />

                                <div className='p-4 text-center'>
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

                            <div className='shadow-xl mb-5'>
                                <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg" alt="" />

                                <div className='p-4 text-center'>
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

                            <div className='shadow-xl mb-5'>
                                <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg" alt="" />

                                <div className='p-4 text-center'>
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

                            <div className='shadow-xl mb-5'>
                                <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg" alt="" />

                                <div className='p-4 text-center'>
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

                            <div className='shadow-xl mb-5'>
                                <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617981904164Hrithvik%20Stool__.jpg" alt="" />

                                <div className='p-4 text-center'>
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

                        </div>

                        <div className=' w-[100%] border-1 border-gray-400 h-15 py-3'>
                            <ul className='flex justify-center items-center gap-4'>
                                <button className='bg-gray-300 p-2 text-sm rounded'>
                                    <span className='flex gap-1 items-center'><RiArrowLeftDoubleLine />Previous</span>
                                </button>
                                <button className='p-2 text-sm rounded bg-[#c09578]'>1</button>
                                <button className='bg-gray-300 p-2 text-sm rounded hover:bg-[#c09578]'><Link href={'/nextpage'}>2</Link></button>
                                <button className='bg-gray-300 p-2 text-sm rounded hover:bg-[#c09578]'><Link href={'/nextpage'}><span className='flex gap-1 items-center'>Next <RiArrowRightDoubleFill /></span></Link></button>
                            </ul>
                        </div>
                    </div>
                </div>
            </div>

        </>
    )
}
