import React from 'react'
import { FaEarthAfrica } from "react-icons/fa6";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { GoClock } from "react-icons/go";

export default function PreFooter() {
    return (
        <>
            <div className='bg-[#eae9e9] flex justify-around items-center h-70 my-4 border-1 border-gray-300'>

                <div>
                    <div className='border-2 rounded-full w-18 h-18 flex justify-center items-center mx-auto'>
                        <FaEarthAfrica className='text-xl' />
                    </div>
                    <div className='text-center'>
                        <h1 className='font-semibold py-3 text-xl font-serif'>Free Shipping</h1>
                        <p className='text-gray-600'>Free shipping on all order</p>
                    </div>
                </div>


                <div>
                    <div className='border-2 rounded-full w-18 h-18 flex justify-center items-center mx-auto'>
                        <IoMdCheckmarkCircleOutline   className='text-xl'/>
                    </div>
                    <div className='text-center'>
                        <h1 className='font-semibold py-3 text-xl font-serif' >Money Return</h1>
                        <p className='text-gray-600'>Back guarantee under 7 days</p>
                    </div>
                </div>


                <div>
                    <div className='border-2 rounded-full w-18 h-18 flex justify-center items-center mx-auto'>
                        <GoClock  className='text-xl' />
                    </div>
                    <div className='text-center'>
                        <h1 className='font-semibold py-3 text-xl font-serif'>Online Support</h1>
                        <p className='text-gray-600'>Support online 24 hours a day</p>
                    </div>
                </div>

            </div>
        </>
    )
}
