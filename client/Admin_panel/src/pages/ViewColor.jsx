import React, { useEffect, useState } from 'react'
import Left from './Left'
import RightTop from '../common/RightTop'
import { FaFilter } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import axios from 'axios';
import { Link } from 'react-router';

export default function ViewColor() {

    let [color, setcolor] = useState([])
    let [ids, setIds] = useState([])

    let apiBaseUrl = import.meta.env.VITE_APIBASEURL
    let getColor = () => {
        axios.get(`${apiBaseUrl}color/view`)
            .then((res) => res.data)
            .then((finalRes) => {
                setcolor(finalRes.data)
            })
    }

    useEffect(() => {
        getColor()
    }, [])


    let getAllCheck = (event) => {
        if (event.target.checked && !ids.includes(event.target.value)) {
            setIds([...ids, event.target.value])
        }
        else {
            setIds(ids.filter((v) => v != event.target.value))
        }
    }

    let getDelete = () => {
        axios.post(`${apiBaseUrl}color/multi-delete`, { ids })
            .then((res) => res.data)
            .then((finalRes) => {
                setIds(finalRes)
                getColor()
                setIds([])

            })
    }


    let changeStatus = () => {
        axios.post(`${apiBaseUrl}color/change-status`, { ids })
            .then((res) => res.data)
            .then((finalRes) => {
                getColor()
                console.log(finalRes.data)
                setIds([])

            })
    }

    useEffect(() => {
        console.log(ids)
    }, [ids])

    return (
        <div>
            <div>
                <div className='grid grid-cols-[20%_75%]'>
                    <Left />
                    <div>
                        <RightTop />
                        <div>
                            <div className='h-[80px] bg-blue-200 flex justify-between items-center p-5'>
                                <h1 className='text-3xl font-semibold'>View Color</h1>
                                <div className='flex gap-2'>
                                    <button className='bg-blue-600 text-white px-3 py-1'><FaFilter /></button>
                                    <button onClick={changeStatus} className='bg-green-700 px-5 py-2 rounded-xl text-md text-white'>Change Status</button>
                                    <button onClick={getDelete} className='bg-red-600 px-4  py-2 rounded-xl text-md text-white '>Delete</button>
                                </div>
                            </div>


                            <div className='h-[60px] bg-gray-700 flex justify-between items-center p-3'>
                                <div className='flex p-5 gap-7 items-center'>
                                    <input type='checkbox' />
                                    <div className='text-gray-400 font-semibold'>NAME</div>
                                </div>

                                <div className='list-none flex gap-20 text-gray-400 font-semibold'>
                                    <li>CODE</li>
                                    <li>ORDER</li>
                                    <li>STATUS</li>
                                    <li>ACTION</li>
                                </div>
                            </div>


                            {
                                color.length >= 1
                                    ?

                                    color.map((items, index) => {
                                        return (
                                            <div className='h-[100px] bg-gray-900 flex justify-between items-center p-3'>
                                                <div className='flex p-5 gap-7 items-center'>
                                                    <input
                                                        onChange={getAllCheck} checked={ids.includes(items._id)} type="checkbox" className='w-4 h-4' value={items._id} />
                                                    <div className='text-gray-400 font-semibold'>{items.colorName}</div>
                                                </div>

                                                <div className='list-none flex gap-25 text-gray-400 font-semibold'>
                                                    <li>{items.color}</li>
                                                    <li>{items.colorOrder}</li>

                                                    <li>
                                                        {items.colorStatus
                                                            ?
                                                            <button className='bg-green-700 p-2 rounded'>Active</button>
                                                            :
                                                            <button className='bg-red-700 p-2 rounded'>Deactive</button>
                                                        }
                                                    </li>

                                                    <Link to={`/editcolor/${items._id}`}>
                                                        <button className='bg-blue-600 text-white p-3 rounded-full'><MdEdit /></button>
                                                    </Link>
                                                </div>
                                            </div>
                                        )
                                    })

                                    :

                                    <div>Data Not Found</div>
                            }

                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
