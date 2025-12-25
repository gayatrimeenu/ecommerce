import React from 'react'
import Left from './Left'
import RightTop from '../common/RightTop'
import { FaFilter } from "react-icons/fa";

export default function ViewTestimonial() {
    return (
        <div>
            <div className='grid grid-cols-[20%_75%]'>
                <Left />
                <div>
                    <RightTop />
                    <div>
                        <div className='h-[80px] bg-blue-200 flex justify-between p-5'>
                            <h1 className='text-3xl font-semibold'>View Slider</h1>
                            <div className='flex gap-2'>
                                <button className='bg-blue-600 text-white px-3 py-1'><FaFilter /></button>
                                <button className='bg-green-700 px-5 py-2 rounded-xl text-md text-white'>Change Status</button>
                                <button className='bg-red-600 px-4  py-2 rounded-xl text-md text-white '>Delete</button>
                            </div>
                        </div>

                        <div className='h-[60px] bg-gray-700 flex justify-between items-center p-3'>
                            <div className='flex p-5 gap-7 items-center'>
                                <div className='bg-white w-[15px] h-[15px]'></div>
                                <div className='text-gray-400 font-semibold'>NAME</div>
                            </div>

                            <div className='list-none flex gap-20 text-gray-400 font-semibold'>
                                <li>IMAGE</li>
                                <li>ORDER</li>
                                <li>STATUS</li>
                                <li>ACTION</li>
                            </div>
                        </div>

                        <div className='h-[100px] bg-gray-900 flex justify-between items-center p-3'>
                            <div className='flex p-5 gap-7 items-center'>
                                <div className='bg-white w-[15px] h-[15px]'></div>
                                <div className='text-gray-400 font-semibold'>Neil</div>
                            </div>

                            <div >
                                <ul className='list-none flex items-center gap-25 text-gray-400 font-semibold'>
                                    <li><img src="https://packshifts.in/images/iso.png" alt="" className='w-[40px]' /></li>
                                    <li>1</li>
                                    <li><button className='bg-green-700 p-2 rounded'>Active</button></li>
                                    <li className='bg-blue-600 text-white p-3'><FaFilter /></li>
                                </ul>
                            </div>
                        </div>

                        <div className='h-[100px] bg-gray-900 flex justify-between items-center p-3'>
                            <div className='flex p-5 gap-7 items-center'>
                                <div className='bg-white w-[15px] h-[15px]'></div>
                                <div className='text-gray-400 font-semibold'>Neil</div>
                            </div>

                            <div >
                                <ul className='list-none flex items-center gap-25 text-gray-400 font-semibold'>
                                    <li><img src="https://packshifts.in/images/iso.png" alt="" className='w-[40px]' /></li>
                                    <li>1</li>
                                    <li><button className='bg-red-700 p-2 rounded'>Deactive</button></li>
                                    <li className='bg-blue-600 text-white p-3'><FaFilter /></li>
                                </ul>

                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
