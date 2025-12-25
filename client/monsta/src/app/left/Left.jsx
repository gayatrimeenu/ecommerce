'use client'
import React from 'react'


export default function Left() {
    return (
        <>
            <div className='left'>
                <div className='h-[700px] overflow-y-scroll border-b-1'>
                    <h1 className='text-2xl font-semibold font-serif'>Categories</h1>
                    <ul>
                        <h3 className='font-semibold text-xl py-2'>Tables</h3>
                        <input type='checkbox' className=' mb-4' />Side and End Tables<br />
                        <input type='checkbox' className=' mb-4' />Nest Of Tables<br />
                        <input type='checkbox' className=' mb-4' />Console Table<br />
                        <input type='checkbox' className=' mb-4' />Coffee Table Sets<br />
                        <input type='checkbox' className=' mb-4' />Coffee Tables
                    </ul>

                    <ul>
                        <h3 className='font-semibold text-xl py-2'>Tables</h3>
                        <input type='checkbox' className=' mb-4' />Side and End Tables<br />
                        <input type='checkbox' className=' mb-4' />Nest Of Tables<br />
                        <input type='checkbox' className=' mb-4' />Console Table<br />
                        <input type='checkbox' className=' mb-4' />Side and End Tables<br />
                        <input type='checkbox' className=' mb-4' />Nest Of Tables<br />
                        <input type='checkbox' className=' mb-4' />Console Table<br />
                        <input type='checkbox' className=' mb-4' />Console Table<br />
                    </ul>

                    <ul>
                        <h3 className='font-semibold text-xl py-2'>Tables</h3>
                        <input type='checkbox' className=' mb-4' />Side and End Tables<br />
                    </ul>

                    <ul>
                        <h3 className='font-semibold text-xl py-2'>Tables</h3>
                        <input type='checkbox' className=' mb-4' />Side and End Tables<br />
                    </ul>

                    <ul>
                        <h3 className='font-semibold text-xl py-2'>Tables</h3>
                        <input type='checkbox' className=' mb-4' />Side and End Tables<br />
                        <input type='checkbox' className=' mb-4' />Nest Of Tables<br />
                        <input type='checkbox' className=' mb-4' />Console Table<br />
                        <input type='checkbox' className=' mb-4' />Side and End Tables<br />
                        <input type='checkbox' className=' mb-4' />Nest Of Tables<br />
                        <input type='checkbox' className=' mb-4' />Console Table<br />
                        <input type='checkbox' className=' mb-4' />Console Table<br />
                    </ul>

                    <ul>
                        <h3 className='font-semibold text-xl py-2'>Tables</h3>
                        <input type='checkbox' className=' mb-4' />Side and End Tables<br />
                    </ul>

                </div>

                <div className='h-[400px] overflow-y-scroll border-b-1'>
                    <ul>
                        <h3 className='font-semibold text-xl py-2'>Tables</h3>
                        <input type='checkbox' className='mb-6' />Side and End Tables<br />
                        <input type='checkbox' className='mb-6' />Nest Of Tables<br />
                        <input type='checkbox' className='mb-6' />Console Table<br />
                        <input type='checkbox' className='mb-6' />Side and End Tables<br />
                        <input type='checkbox' className='mb-6' />Nest Of Tables<br />
                        <input type='checkbox' className='mb-6' />Console Table<br />
                        <input type='checkbox' className='mb-6' />Console Table<br />
                        <input type='checkbox' className='mb-6' />Side and End Tables<br />
                        <input type='checkbox' className='mb-6' />Nest Of Tables<br />
                        <input type='checkbox' className='mb-6' />Console Table
                    </ul>
                </div>

                <div>
                    <ul>
                        <h3 className='font-semibold text-xl py-2'>Tables</h3>
                        <input type='checkbox' className=' mb-4' />Side and End Tables<br />
                        <input type='checkbox' className=' mb-4' />Nest Of Tables<br />
                        <input type='checkbox' className=' mb-4' />Console Table<br />
                        <input type='checkbox' className=' mb-4' />Side and End Tables<br />
                        <input type='checkbox' className=' mb-4' />Nest Of Tables<br />
                        <input type='checkbox' className=' mb-4' />Console Table<br />
                        <input type='checkbox' className=' mb-4' />Console Table<br />
                        <input type='checkbox' className=' mb-4' />Side and End Tables<br />
                        <input type='checkbox' className=' mb-4' />Nest Of Tables<br />
                        <input type='checkbox' className=' mb-4' />Console Table
                    </ul>
                </div>

                <div>
                    <h3 className='my-2 text-2xl font-bold'>Filter by price</h3>
                    <input type="range" minLength={0} maxLength={200000} />
                    <p className='text-sm text-gray-600'>Rs. 0 - Rs. 200000</p>
                    <button className='bg-black text-white text-sm font-semibold px-3 py-1 rounded'>Filter</button>
                </div>

                <div>

                </div>
            </div>

        </>
    )
}
