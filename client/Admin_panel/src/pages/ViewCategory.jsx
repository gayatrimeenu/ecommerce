import React, { useEffect, useState } from 'react'
import Left from './Left'
import RightTop from '../common/RightTop'
import { FaFilter } from "react-icons/fa";
import axios from 'axios';
import { MdEdit } from 'react-icons/md';
import { Link } from 'react-router';
import ResponsivePagination from 'react-responsive-pagination';
import 'react-responsive-pagination/themes/classic-light-dark.css';
import { IoSearchSharp } from "react-icons/io5";


export default function ViewCategory() {
    let apiBaseUrl = import.meta.env.VITE_APIBASEURL
    let [totalPage, setTotalPage] = useState(1)
    let [category, setCategory] = useState([])
    let [staticPath1, setStaticPath] = useState('')

    let [ids, setIds] = useState([])
    let [selectAll, setSelectAll] = useState(false)
    let [categoryName, setCategoryName] = useState('')
    let [currentPage, setCurrentPage] = useState(1);
    let [limit, setLimit] = useState(5);


    let getCategory = () => {
        axios.get(`${apiBaseUrl}category/view`, {
            params: {
                categoryName,
                currentPage,
                limit
            }
        })
            .then((res) => res.data)
            .then((finalRes) => {
                setCategory(finalRes.data)
                setStaticPath(finalRes.staticPath)
                setTotalPage(finalRes.pages)
            })
    }

    useEffect(() => {
        getCategory()
    }, [categoryName, currentPage, limit])


    let getAllCheck = (event) => {
        if (event.target.checked && !ids.includes(event.target.value)) {
            setIds([...ids, event.target.value])
        }
        else {
            setIds(ids.filter((v) => v != event.target.value))
        }
    }


    let getDeleteCategory = () => {
        axios.post(`${apiBaseUrl}category/delete`, { ids })
            .then((res) => res.data)
            .then((finalRes) => {
                setIds(finalRes)
                getCategory()
                setIds([])
            })
    }


    let changeStatus = () => {
        axios.post(`${apiBaseUrl}category/change-status`, { ids })
            .then((res) => res.data)
            .then((finalRes) => {
                getCategory()
                console.log(finalRes.data)
            })
    }

    let handleAll = (event) => {
        if (event.target.checked) {
            let allIds = category.map((items) => items._id)
            setIds(allIds)

        }
        else {
            setIds([])
        }
    }


    useEffect(() => {
        if (category.length > 1) {
            if (category.length == ids.length) {
                setSelectAll(true)
            }
            else {
                setSelectAll(false)
            }
        }

    }, [ids])


    return (

        <div className='grid grid-cols-[20%_75%]'>
            <Left />
            <div>
                <RightTop />
                <div>
                    <section className='max-w-full my-5 p-5 rounded' style={{ border: "1px solid #ccc" }}>
                        <div className='w-full'>
                            <form className='flex items-center gap-1'>
                                <input
                                    onChange={(e) => setCategoryName(e.target.value)}
                                    type='text' placeholder='Search Name' className='border-1 border-gray-300 p-2 w-[350px] rounded bg-white' />
                                <div className='d-flex bg-blue-600 w-[40px] justify-center items-center p-3 cursor-pointer rounded'>
                                    <IoSearchSharp onClick={getCategory} />
                                </div>
                            </form>
                        </div>
                    </section>

                    <table className='w-full'>
                        <tr className='h-[80px] bg-blue-200 flex justify-between p-5'>
                            <td className='text-3xl font-semibold'>View Category</td>
                            <td className='flex gap-2'>
                                <button className='bg-blue-600 text-white px-3 py-1'><FaFilter /></button>
                                <button onClick={changeStatus} className='bg-green-700 px-5 py-2 rounded-xl text-md text-white'>Change Status</button>
                                <button onClick={getDeleteCategory} className='bg-red-600 px-4  py-2 rounded-xl text-md text-white'>Delete</button>
                            </td>
                        </tr>

                        <tr className='h-[60px] bg-gray-700 flex justify-between items-center p-3'>
                            <td className='flex p-5 gap-7 items-center'>
                                <input
                                    onChange={handleAll}
                                    checked={selectAll}
                                    type="checkbox" className='bg-white w-[15px] h-[15px]'>
                                </input>
                                <td className='text-gray-400 font-semibold'>NAME</td>
                            </td>

                            <td className='list-none flex gap-20 text-gray-400 font-semibold'>
                                <li>IMAGE</li>
                                <li>ORDER</li>
                                <li>STATUS</li>
                                <li>ACTION</li>
                            </td>
                        </tr>

                        {

                            category.length >= 1
                                ?
                                category.map((items, index) => {
                                    return (
                                        <tr className='h-[100px] bg-gray-900 flex justify-between items-center p-3'>
                                            <td className='flex p-5 gap-7 items-center'>
                                                <input
                                                    onChange={getAllCheck}
                                                    checked={ids.includes(items._id)}
                                                    type='checkbox' value={items._id} className='bg-white w-[15px] h-[15px]'>
                                                </input>
                                                <td className='text-gray-400 font-semibold'>{items.categoryName}</td>
                                            </td>

                                            <td>
                                                <ul className='list-none flex items-center gap-25 text-gray-400 font-semibold'>
                                                    <li><img src={staticPath1 + items.categoryImage} alt="" className='w-[40px]' /></li>
                                                    <li>{items.categoryOrder}</li>
                                                    <li>
                                                        {items.categoryStatus
                                                            ?
                                                            <button className='bg-green-700 p-2 rounded'>Active</button>
                                                            :
                                                            <button className='bg-red-700 p-2 rounded'>Deactive</button>
                                                        }
                                                    </li>

                                                    <Link to={`/editcategory/${items._id}`}>
                                                        <li className='bg-blue-600 text-white p-3 rounded-full'><MdEdit /></li>
                                                    </Link>
                                                </ul>
                                            </td>
                                        </tr>
                                    )
                                })

                                : <tr colSpan={6}>Data Not Found</tr>
                        }
                    </table>
                </div>
                <ResponsivePagination
                    current={currentPage}
                    total={totalPage}
                    onPageChange={setCurrentPage}
                />
            </div>
        </div>
    )
}
