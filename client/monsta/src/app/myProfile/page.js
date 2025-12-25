'use client'
import React from 'react'
import Dashboard from '../common/Dashboard'

export default function page() {
    return (
        <>
            <div className='max-w-[1320px] mx-auto flex gap-6'>
                <Dashboard />
                {/* Right Details Section */}

                <div className='w-full bg-gray-100 p-6'>
                    <h1 className='text-2xl font-bold mb-4'>My Profile</h1>
                    <div className='bg-white p-6 rounded-lg shadow-md'>
                        <form>
                            <input type='radio' /> Mr.&nbsp;
                            <input type='radio' /> Mrs.<br /><br />
                            <label>Name*</label><br />
                            <input type='text' name='name' className='border border-gray-300 mb-2 w-[100%]' /><br />
                            <label>Email*</label><br />
                            <input type='mail' name='email' className='border border-gray-300 mb-2 w-[100%]' /><br />
                            <label>Moblie Number*</label><br />
                            <input type='tel' name='moblieNumber' className='border border-gray-300 mb-2 w-[100%]' /><br />
                            <label>Address*</label><br />
                            <textarea className='border border-gray-300 w-[100%]'></textarea><br />
                            <button type="submit" className="text-center bg-[#c09578] text-white  py-1 px-1.5 rounded-md my-3">Update</button>
                        </form>
                    </div>
                </div>
            </div>
        </>

    )
}
