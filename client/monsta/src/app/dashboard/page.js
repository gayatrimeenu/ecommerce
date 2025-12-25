'use client'
import React from 'react'
import Dashboard from '../common/Dashboard';

export default function DashboardPage() {

    return (
        <>
            {/* Left Sidebar */}
            <div className='max-w-[1320px] mx-auto flex gap-4'>
                <Dashboard />
                {/* Right Details Section */}
                <main className={`flex-1 p-10 bg-white`}>
                    {/* Place your details content here */}
                    < h1 className="text-2xl font-semibold mb-4" > Dashboard Details</ h1>
                    <p>Welcome to your dashboard! Select an option from the left menu.</p>
                </main >
            </div>
        </>
    )
}
