import React, { useEffect, useState } from 'react'
import Left from './Left'
import RightTop from '../common/RightTop'
import { FaFilter } from "react-icons/fa";
import axios from 'axios';
import { MdEdit } from 'react-icons/md';
import { IoSearchSharp } from 'react-icons/io5';
import ResponsivePagination from 'react-responsive-pagination';
import { Link } from 'react-router';

export default function ViewSubCategory() {

    let apiBaseUrl = import.meta.env.VITE_APIBASEURL
    let [totalPage, setTotalPage] = useState(1)
    let [subCategory, setSubCategory] = useState([])
    let [staticPath, setStaticPath] = useState('')
    let [ids, setIds] = useState([])
    let [selectAll, setSelectAll] = useState(false)
    let [subCategoryName, setSubCategoryName] = useState('')
    let [currentPage, setCurrentPage] = useState(1);
    let [limit, setLimit] = useState(5);


    let getSubCategory = () => {
        axios.get(`${apiBaseUrl}subcategory/view`,
            {
                params: {
                    subCategoryName,
                    currentPage,
                    limit
                }
            })

            .then((res) => res.data)
            .then((finalRes) => {
                setSubCategory(finalRes.data)
                setStaticPath(finalRes.staticPath)
                setTotalPage(finalRes.pages)
            })
    }

    useEffect(() => {
        getSubCategory()
    }, [subCategoryName, currentPage, limit])


    let getAllCheck = (event) => {
        if (event.target.checked && !ids.includes(event.target.value)) {
            setIds([...ids, event.target.value])
        }
        else {
            setIds(ids.filter((v) => v != event.target.value))
        }
    }


    let getDeleteSubCategory = () => {
        axios.post(`${apiBaseUrl}subcategory/delete`, { ids })
            .then((res) => res.data)
            .then((finalRes) => {
                setIds(finalRes)
                getSubCategory()
                setIds([])
            })
    }


    let changeStatus = () => {
        axios.post(`${apiBaseUrl}subcategory/change-status`, { ids })
            .then((res) => res.data)
            .then((finalRes) => {
                getSubCategory()
                console.log(finalRes.data)
            })
    }

    let handleAll = (event) => {
        if (event.target.checked) {
            let allIds = subCategory.map((items) => items._id)
            setIds(allIds)

        }
        else {
            setIds([])
        }
    }


    useEffect(() => {
        if (subCategory.length > 1) {
            if (subCategory.length == ids.length) {
                setSelectAll(true)
            }
            else {
                setSelectAll(false)
            }
        }

    }, [ids])

    return (
        <div>
            <div className='grid grid-cols-[20%_75%]'>
                <Left />
                <div>
                    <RightTop />
                    <div>
                        <section className='max-w-full my-5 p-5 rounded' style={{ border: "1px solid #ccc" }}>
                            <div className='w-full'>
                                <form className='flex items-center gap-1'>
                                    <input
                                        onChange={(e) => setSubCategoryName(e.target.value)}
                                        type='text' placeholder='Search Name' className='border-1 border-gray-300 p-2 w-[350px] rounded bg-white' />
                                    <div className='d-flex bg-blue-600 w-[40px] justify-center items-center p-3 cursor-pointer rounded'>
                                        <IoSearchSharp onClick={getSubCategory} />
                                    </div>
                                </form>
                            </div>
                        </section>

                        <table className='w-full'>
                            <tr className='h-[80px] bg-blue-200 flex justify-between p-5'>
                                <td className='text-3xl font-semibold'>View subCategory</td>
                                <td className='flex gap-2'>
                                    <button className='bg-blue-600 text-white px-3 py-1'><FaFilter /></button>
                                    <button onClick={changeStatus} className='bg-green-700 px-5 py-2 rounded-xl text-md text-white'>Change Status</button>
                                    <button onClick={getDeleteSubCategory} className='bg-red-600 px-4  py-2 rounded-xl text-md text-white'>Delete</button>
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
                                    <li>PARENT CATEGORY</li>
                                    <li>IMAGE</li>
                                    <li>ORDER</li>
                                    <li>STATUS</li>
                                    <li>ACTION</li>
                                </td>
                            </tr>

                            {

                                subCategory.length >= 1
                                    ?
                                    subCategory.map((items, index) => {
                                        return (
                                            <tr className='h-[100px] bg-gray-900 flex justify-between items-center p-3'>
                                                <td className='flex p-5 gap-7 items-center'>
                                                    <input
                                                        onChange={getAllCheck}
                                                        checked={ids.includes(items._id)}
                                                        type='checkbox' value={items._id} className='bg-white w-[15px] h-[15px]'>
                                                    </input>
                                                    <td className='text-gray-400 font-semibold'>{items.subcategoryName}</td>
                                                </td>

                                                <tr>
                                                    <td className='list-none flex items-center gap-25 text-gray-400 font-semibold'>
                                                        <td>{items.parentCategory.categoryName}</td>
                                                        <td><img src={staticPath + items.subcategoryImage} alt="" className='w-[40px]' /></td>
                                                        <td>{items.subcategoryOrder}</td>
                                                        <td>
                                                            {items.subcategoryStatus
                                                                ?
                                                                <button className='bg-green-700 p-2 rounded'>Active</button>
                                                                :
                                                                <button className='bg-red-700 p-2 rounded'>Deactive</button>
                                                            }
                                                        </td>

                                                        <Link to={`/editsubcategory/${items._id}`}>
                                                            <td className='bg-blue-600 text-white p-3 rounded-full'><MdEdit /></td>
                                                        </Link>
                                                    </td>
                                                </tr>
                                            </tr>
                                        )
                                    })

                                    : <tr colSpan={6}>Data Not Found</tr>
                            }
                        </table>

                        <ResponsivePagination
                            current={currentPage}
                            total={totalPage}
                            onPageChange={setCurrentPage}
                        />
                    </div>
                </div>
            </div>
        </div>
    )
}
