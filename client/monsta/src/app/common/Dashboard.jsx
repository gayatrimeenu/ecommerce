'use client'
import Link from 'next/link'
import React from 'react'

export default function Dashboard() {
    return (
        <>
            <aside className="w-64 bg-gray-100 p-6 flex flex-col gap-4">
                <nav className="flex flex-col gap-4">
                    <button className="text-center bg-[#c09578] text-white py-2 rounded-md hover:bg-[black] transition duration-300"><Link href={'/dashboard'}>My Dashboard</Link></button>

                    <button className="text-center bg-[#c09578] text-white py-2 rounded-md hover:bg-[black] transition duration-300"><Link href={'/order'}>Order</Link></button>

                    <button className="text-center bg-[#c09578] text-white py-2 rounded-md hover:bg-[black] transition duration-300"><Link href={'/address'}>Address</Link></button>

                    <button className="text-center bg-[#c09578] text-white py-2 rounded-md hover:bg-[black] transition duration-300"><Link href={'/myProfile'}>My Profile</Link></button>

                    <button className="text-center bg-[#c09578] text-white py-2 rounded-md hover:bg-[black] transition duration-300"><Link href={'/changePassword'}>  Change Password</Link></button>

                    <button className="text-center bg-[#c09578] text-white py-2 rounded-md hover:bg-[black] transition duration-300"><Link href={'/'}></Link>Logout</button>
                </nav>
            </aside>
        </>
    )
}
