import React from 'react'
import Left from './Left'
import RightTop from '../common/RightTop'
import { FaFilter } from "react-icons/fa";

export default function ViewFaq() {
    return (
        <div>
            <div className='grid grid-cols-[20%_75%]'>
                <Left />
                <div>
                    <RightTop />
                    <div>
                        <div className='h-[80px] bg-blue-200 flex justify-between p-5'>
                            <h1 className='text-3xl font-semibold'>View Faq</h1>
                            <div className='flex gap-2'>
                                <button className='bg-blue-600 text-white px-3 py-1'><FaFilter /></button>
                                <button className='bg-green-700 px-5 py-2 rounded-xl text-md text-white'>Change Status</button>
                                <button className='bg-red-600 px-4  py-2 rounded-xl text-md text-white '>Delete</button>
                            </div>
                        </div>


                        <table>
                            <thead className='flex gap-40 text-gray-400 font-semibold bg-gray-700 p-3'>
                                <input type='checkbox' />
                                <th>QUESTION</th>
                                <th>ANSWER</th>
                                <th>ORDER</th>
                                <th>STATUS</th>
                                <th>ACTION</th>
                            </thead>
                            <tbody className='bg-gray-800'>
                                <tr className='flex justify-between items-center gap-5 text-white p-3 my-5'>
                                    <input type='checkbox' />
                                    <td className='text-sm'>Lorem ipsum dolor sit amet consectetur,adipisicing elit.</td>
                                    <td className='text-sm'>adipisicing elit.
                                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repudiandae adipisci explicabo molestias possimus quidem obcaecati deserunt vel, officiis, nobis facilis earum quaerat aut esse consequuntur ab praesentium eius suscipit natus!</td>
                                    <td>1</td>
                                    <button className='bg-green-700 rounded p-2'>Active</button>
                                    <button className='bg-blue-600 text-white p-2'><FaFilter /></button>
                                </tr>

                                <tr className='flex justify-between items-center gap-5 text-white p-3 my-5'>
                                    <input type='checkbox' />
                                    <td className='text-sm'>Neil Sims</td>
                                    <td className='text-sm'>adipisicing elit.
                                        Lorem ipsum dolor sit amet consectetur, adipisicing elit. Repudiandae adipisci explicabo molestias possimus quidem obcaecati deserunt vel, officiis, nobis facilis earum quaerat aut esse consequuntur ab praesentium eius suscipit natus!</td>
                                    <td>1</td>
                                    <button className='bg-red-700 rounded p-2'>Deactive</button>
                                    <button className='bg-blue-600 text-white p-2'><FaFilter /></button>
                                </tr>
                            </tbody>
                        </table>

                    </div>
                </div>
            </div>
        </div>
    )
}
