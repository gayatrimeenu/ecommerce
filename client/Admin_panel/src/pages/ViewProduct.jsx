import React, { useEffect, useState } from 'react'
import Left from './Left'
import RightTop from '../common/RightTop'
import { RiDeleteBin6Line } from "react-icons/ri";
import { LuNotebookPen } from "react-icons/lu";
import { Link } from 'react-router';
import axios from 'axios';

export default function ViewProduct() {
    let apiBaseUrl = import.meta.env.VITE_APIBASEURL
    let [productList, setProductList] = useState([])
    let [staticPath, setStaticPath] = useState('')

    let getProduct = () => {
        axios.get(`${apiBaseUrl}product/view`)
            .then((res) => res.data)
            .then((finalRes) => {
                setProductList(finalRes.data)
                setStaticPath(finalRes.staticPath)
            })
    }

    useEffect(() => {
        getProduct()
    }, [])


    return (
        <div>
            <div className='grid grid-cols-[20%_75%]'>
                <Left />
                <div>
                    <RightTop />
                    <div className='border-1 border-slate-400 h-[500px] mt-4'>
                        <div className='bg-blue-100 p-2 border-1 border-slate-400'>
                            <h1 className='font-semibold text-[22px] py-2'>Product Items</h1>
                        </div>
                        <table className='bg-blue-50 w-[100%] h-10'>
                            <thead>
                                <tr className='flex justify-between items-center p-2 font-semibold'>
                                    <th>DELETE</th>
                                    <th>S.NO.</th>
                                    <th>PRODUCT NAME</th>
                                    <th>DESCRIPTION</th>
                                    <th>SHORT DESCRIPTION</th>
                                    <th>THUMBNAIL</th>
                                    <th>ACTION</th>
                                    <th>STATUS</th>
                                </tr>
                            </thead>

                            <tbody>

                                {
                                    productList.map((items, index) => {
                                        return (
                                            <tr className='flex justify-between items-center p-5' key={index}>
                                                <td><input type="checkbox" className='w-4 h-4 border-1 rounded'></input></td>
                                                <td>{index + 1}</td>
                                                <td>{items.productName}</td>
                                                <td>{items.productDiscription}<br /><Link className='text-blue-700 fw-1'>Read More</Link></td>
                                                <td><img src={staticPath + items.productImage} alt="" className='w-[50px] h-[60px] rounded' /></td>
                                                <td className='flex items-center gap-3'><RiDeleteBin6Line className='text-red-600' />|<LuNotebookPen className='text-yellow-300' /></td>
                                                <td>Active</td>
                                            </tr>
                                        )
                                    })
                                }
                            </tbody>
                        </table>
                        <hr className='text-gray-300' />
                    </div>
                </div>
            </div>
        </div>
    )
}
