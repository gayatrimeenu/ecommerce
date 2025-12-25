'use client'
import Dashboard from '@/app/common/Dashboard'
import React from 'react'

export default function page() {
    return (
        <div>
            <div className='max-w-[1320px] mx-auto flex gap-6'>
                <Dashboard />
                {/* Right Details Section */}
                <div className='w-full bg-gray-100 p-6'>
                    <h1 className='text-2xl font-bold mb-4'>My Address</h1>
                    <div className='bg-white p-6 rounded-lg shadow-md'>
                        <h2 className='text-xl font-semibold mb-4'>Address Details</h2>
                        <p className='mb-2'><strong>Street:</strong> 123 Main St</p>
                        <p className='mb-2'><strong>City:</strong> Springfield</p>
                        <p className='mb-2'><strong>State:</strong> IL</p>
                        <p className='mb-2'><strong>Zip Code:</strong> 62704</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
