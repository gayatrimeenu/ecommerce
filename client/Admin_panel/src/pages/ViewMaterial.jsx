import React, { useEffect, useState } from 'react'
import Left from './Left'
import RightTop from '../common/RightTop'
import { FaFilter } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import axios from 'axios';
import { Link } from 'react-router';

export default function ViewMeterial() {

    let [materialList, setMaterialList] = useState([])
    let [ids, setIds] = useState([])

    let apiBaseUrl = import.meta.env.VITE_APIBASEURL
    let getMaterial = () => {
        axios.get(`${apiBaseUrl}material/view`)
            .then((res) => res.data)
            .then((finalRes) => {
                setMaterialList(finalRes.data)
            })
    }

    useEffect(() => {
        getMaterial()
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
        axios.post(`${apiBaseUrl}material/multi-delete`, { ids })
            .then((res) => res.data)
            .then((finalRes) => {
                setIds(finalRes)
                getMaterial()
                setIds([])

            })
    }


    let changeStatus = () => {
        axios.post(`${apiBaseUrl}material/change-status`, { ids })
            .then((res) => res.data)
            .then((finalRes) => {
                getMaterial()
                console.log(finalRes.data)
                setIds([])

            })
    }

    useEffect(() => {
        console.log(ids)
    }, [ids])



    return (
        <>
            <div className='grid grid-cols-[20%_75%]'>
                <Left />
                <div>
                    <RightTop />
                    <div>
                        <div className='h-[80px] bg-blue-200 flex justify-between p-5'>
                            <h1 className='text-3xl font-semibold'>View Material</h1>
                            <div className='flex gap-2'>

                                <button className='bg-blue-600 text-white px-3 py-1'><FaFilter /></button>
                                <button onClick={changeStatus} className='bg-green-700 px-5 py-2 rounded-xl text-md text-white'>Change Status</button>

                                <button onClick={getDelete} className='bg-red-600 px-4  py-2 rounded-xl text-md text-white '>Delete</button>
                            </div>
                        </div>

                        <div className='h-[60px] bg-gray-700 flex justify-between items-center p-3'>
                            <div className='flex p-5 gap-7 items-center'>
                                <div>
                                    <input type="checkbox" className='w-4 h-4' />
                                </div>
                                <div className='text-gray-400 font-semibold'>MATERIAL</div>
                            </div>

                            <div className='list-none flex gap-20 text-gray-400 font-semibold'>
                                <li>ORDER</li>
                                <li>STATUS</li>
                                <li>ACTION</li>
                            </div>
                        </div>

                        {
                            materialList.length >= 1
                                ?
                                materialList.map((items, index) => {
                                    return (
                                        <div className='h-[100px] bg-gray-900 flex justify-between items-center p-3'>
                                            <div className='flex p-5 gap-7 items-center'>
                                                <input
                                                    onChange={getAllCheck} checked={ids.includes(items._id)} type="checkbox" className='w-4 h-4' value={items._id} />

                                                <div className='text-white'>{items.materialName}</div>
                                            </div>

                                            <div className='list-none flex gap-25 text-gray-400 font-semibold'>
                                                <li>{items.materialOrder}</li>
                                                <li>
                                                    {items.materialStatus
                                                        ?
                                                        <button className='bg-green-700 p-2 rounded'>Active</button>
                                                        :
                                                        <button className='bg-red-700 p-2 rounded'>Deactive</button>
                                                    }
                                                </li>

                                                <Link to={`/editmeterial/${items._id}`}>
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
        </ >
    )
}
