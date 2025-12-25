import React, { useEffect, useState } from 'react'
import Left from './Left'
import RightTop from '../common/RightTop'
import axios from 'axios'
import { useNavigate } from 'react-router'
import { toast, ToastContainer } from 'react-toastify'

export default function AddSubCategory() {

    let pImage = "https://www.shutterstock.com/image-illustration/no-thumbnail-image-placeholder-forums-260nw-1401095468.jpg"
    let [preview, setPreview] = useState(pImage)
    let [parentCatList, setParentCatList] = useState([])

    let navigate = useNavigate()
    let apiBaseUrl = import.meta.env.VITE_APIBASEURL

    let getParentCategory = () => {
        axios.get(`${apiBaseUrl}subcategory/parentcategory`)
            .then((res) => res.data)
            .then((finalRes) => {
                setParentCatList(finalRes.data)
            })
    }

    let savesubCategory = (e) => {
        e.preventDefault()
        let formValue = new FormData(e.target)  //Form tag
        axios.post(`${apiBaseUrl}subcategory/insert`, formValue)
            .then((res) => {
                if (res.data) {
                    toast.success(res.data)
                    setTimeout(() => {
                        e.target.reset()
                        setPreview(pImage)
                        navigate('/viewsubcategory')
                    }, 2000)
                }
                else {
                    toast.error(res.data)
                }
            })
    }

    useEffect(() => {
        getParentCategory()
    }, [])


    return (
        <div>
            <ToastContainer />
            <div className='grid grid-cols-[20%_75%]'>
                <Left />
                <div>
                    <RightTop />
                    <div className='border-1 border-slate-400 w-[100%] h-auto mt-4'>
                        <div className='bg-blue-100 p-2 border-1 border-slate-400'>
                            <h1 className='font-semibold text-[22px]'>Add Sub Category</h1>
                        </div>
                        <form className='m-2' onSubmit={savesubCategory}>
                            <div className='flex justify-between itmes-center'>

                                <div className='w-[30%]'>
                                    <h1 className='font-bold'>Category Image</h1>
                                    <div className='h-60 border-1 border-gray-300 mt-3'>
                                        <img src={preview} alt="" className='w-[100%] h-64' />
                                        <input
                                            name="subcategoryImage"
                                            type="file"
                                            onChange={(e) => {
                                                setPreview(URL.createObjectURL(e.target.files[0]))
                                            }}

                                        />
                                    </div>
                                </div>
                                <div className='w-[60%]'>

                                    <label className='font-semibold'>Parant Category Name</label>
                                    <select name='parentCategory' className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-4'>
                                        <option value="">Select Category</option>

                                        {
                                            parentCatList.map((items, index) => {

                                                return (
                                                    <option value={items._id} key={index}>
                                                        {items.categoryName}
                                                    </option>
                                                )
                                            })
                                        }

                                    </select>
                                    <br />

                                    <label className='font-semibold'>Sub Category Name</label><br />
                                    <input type='text' name='subcategoryName' placeholder='Enter Sub Category Name' className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-4' />


                                    <label className='font-semibold'>Order</label><br />
                                    <input type='number' name='subcategoryOrder' placeholder='order' className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-15' />

                                </div>
                            </div>
                            <button type='submit' className='font-bold text-white bg-purple-600 p-2 mt-14 rounded'>Add Sub Category</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
