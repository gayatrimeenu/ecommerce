"use client"
import React from 'react'


export default function Tranding() {
    return (
        <>
            <div className='w-[100%] my-6'>
                <div className='relative'>
                    <img src="https://wscubetech.co/Assignments/furniture/storage/app/public/uploads/images/products/1617829052195Caroline%20Study%20Tables__.jpg" alt="" className='w-[100%] h-[500px] object-cover' />
                    <div className='absolute top-30 left-40 animate-pulse'>
                        <h1 className='text-5xl font-serif font-bold'>New Trending Collection</h1>
                        <p className='text-gray-700 py-3'>We Believe That Good Design is Always in Season</p>
                        <button className='border-2 border-[#c09578] text-[#c09578] my-15 px-8 py-3 text-sm font-semibold cursor-pointer'>SHOPPING NOW</button>
                    </div>
                </div>
            </div>
        </>
    )
}
