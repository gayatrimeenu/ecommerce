import React from 'react'
import { CiMenuKebab } from "react-icons/ci";
import RightTop from '../common/RightTop';

export default function Right() {
    return (
        <div>

            <RightTop />
            <div className='right p-5'>
                <div className='grid grid-cols-3 my-5 gap-4'>
                    <div className='bg-indigo-600 rounded-[10px] h-[200px]'>
                        <div className='flex justify-between pt-4 px-4 items-center'>
                            <h1 className='text-[25px] font-bold text-white'>26K <span className='text-[20px]'>(-12.4% ↓)</span></h1>
                            <CiMenuKebab className='text-[20px] font-bold text-white' />
                        </div>
                        <p className='text-[25px] font-semibold text-white px-4'>Users</p>
                    </div>

                    <div className='bg-blue-500 rounded-[10px] h-[200px]'>
                        <div className='flex justify-between pt-4 px-4 items-center'>
                            <h1 className='text-[25px] font-bold text-white'>$6,200  <span className='text-[20px]'>(40.9% ↑)</span></h1>
                            <CiMenuKebab className='text-[20px] font-bold text-white' />
                        </div>
                        <p className='text-[25px] font-semibold text-white px-4'>Product</p>
                    </div>

                    <div className='bg-yellow-400 rounded-[10px] h-[200px]'>
                        <div className='flex justify-between pt-4 px-4 items-center'>
                            <h1 className='text-[25px] font-bold text-white'>2.49%<span className='text-[20px]'>(84.7% ↑)</span></h1>
                            <CiMenuKebab className='text-[20px] font-bold text-white' />
                        </div>
                        <p className='text-[25px] font-semibold text-white px-4'>Category</p>
                    </div>

                    <div className='bg-red-700 rounded-[10px] h-[200px]'>
                        <div className='flex justify-between pt-4 px-4 items-center'>
                            <h1 className='text-[25px] font-bold text-white'>44K  <span className='text-[20px]'>(-23.6% ↓)</span></h1>
                            <CiMenuKebab className='text-[20px] font-bold text-white' />
                        </div>
                        <p className='text-[25px] font-semibold text-white px-4'>Orders</p>
                    </div>
                </div>
            </div>

        </div>
    )
}
