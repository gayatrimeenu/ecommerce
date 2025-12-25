import React, { useEffect, useState } from 'react'
import Left from './Left'
import ResponsivePagination from 'react-responsive-pagination';
import RightTop from '../common/RightTop'
import { FaFilter } from "react-icons/fa";
import { MdEdit } from "react-icons/md";
import axios from 'axios';
import { Link } from 'react-router';
import { IoSearchSharp } from "react-icons/io5";

export default function ViewMeterial() {

    let [totalPage, setTotalPage] = useState(1)
    let [materialList, setMaterialList] = useState([])
    let apiBaseUrl = import.meta.env.VITE_APIBASEURL
    let [ids, setIds] = useState([])
    let [selectAll, setSelectAll] = useState(false)
    let [materialName, setMaterialName] = useState('')
    let [currentPage, setCurrentPage] = useState(1);
    let [limit, setLimit] = useState(5);


    let getMaterial = () => {
        axios.get(`${apiBaseUrl}material/view`, {
            params: {
                materialName,
                currentPage,
                limit
            }
        }

        )
            .then((res) => res.data)
            .then((finalRes) => {
                setMaterialList(finalRes.data)
                setTotalPage(finalRes.pages)
            })
    }

    useEffect(() => {
        getMaterial()
    }, [materialName, currentPage, limit])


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
            })
    }

    let handleAll = (event) => {
        if (event.target.checked) {
            let allIds = materialList.map((items) => items._id)
            setIds(allIds)

        }
        else {
            setIds([])
        }
    }


    useEffect(() => {
        if (materialList.length > 1) {
            if (materialList.length == ids.length) {
                setSelectAll(true)
            }
            else {
                setSelectAll(false)
            }
        }

    }, [ids])



    return (
        <>
            <section className='grid grid-cols-[20%_75%]'>
                <Left />
                <div>
                    <RightTop />
                    <div>
                        <section className='max-w-full my-5 p-5 rounded' style={{ border: "1px solid #ccc" }}>
                            <div className='w-full'>
                                <form className='flex items-center gap-1'>
                                    <input
                                        onChange={(e) => setMaterialName(e.target.value)}
                                        type='text' placeholder='Search Name' className='border-1 border-gray-300 p-2 w-[350px] rounded bg-white' />
                                    <div className='d-flex bg-blue-600 w-[40px] justify-center items-center p-3 cursor-pointer rounded'>
                                        <IoSearchSharp onClick={getMaterial} />
                                    </div>
                                </form>
                            </div>
                        </section>

                        <div className='h-[80px] bg-blue-200 flex justify-between p-5'>
                            <h1 className='text-3xl font-semibold'>View Material</h1>
                            <div className='flex gap-2'>
                                <select onChange={(e) => setLimit(e.target.value)} className='border-1'>
                                    <option value="5">Change page limit</option>
                                    <option value="5">5</option>
                                    <option value="10">10</option>
                                    <option value="12">12</option>
                                    <option value="15">15</option>
                                    <option value="18">18</option>
                                </select>
                                <button className='bg-blue-600 text-white px-3 py-1'><FaFilter /></button>
                                <button onClick={changeStatus} className='bg-green-700 px-5 py-2 rounded-xl text-md text-white'>Change Status</button>
                                <button onClick={getDelete} className='bg-red-600 px-4 py-2 rounded-xl text-md text-white'>Delete</button>
                            </div>
                        </div>

                        <div className='h-[60px] bg-gray-700 flex justify-between items-center p-3'>
                            <div className='flex p-5 gap-7 items-center'>
                                <div>
                                    <input
                                        onChange={handleAll}
                                        checked={selectAll}
                                        type="checkbox" className='w-4 h-4' />
                                </div>
                                <div className='text-gray-400 font-semibold'>S.NO.</div>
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
                                        <tr className='h-[100px] bg-gray-900 flex justify-between items-center p-3'>

                                            <td className='flex p-5 gap-10 items-center'>
                                                <input
                                                    type="checkbox"
                                                    onChange={getAllCheck}
                                                    checked={ids.includes(items._id)}
                                                    className='w-4 h-4' value={items._id}

                                                />
                                                <td className='text-white'>
                                                    {
                                                        (currentPage - 1) * limit + (index + 1)
                                                    }
                                                </td>

                                                <td className='text-white'>{items.materialName}</td>
                                            </td>

                                            <td className='list-none flex gap-25 text-gray-400 font-semibold'>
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
                                            </td>
                                        </tr>
                                    )
                                })
                                :

                                <td colSpan={6}>Data Not Found</td>
                        }
                        <ResponsivePagination
                            current={currentPage}
                            total={totalPage}
                            onPageChange={setCurrentPage}
                        />
                    </div>
                </div>
            </section>
        </ >
    )
}
