import React, { useEffect, useState } from 'react'
import Left from './Left'
import RightTop from '../common/RightTop'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router'

export default function AddSubSubCategory() {

    let pImage = "https://www.shutterstock.com/image-illustration/no-thumbnail-image-placeholder-forums-260nw-1401095468.jpg"
    let [preview, setPreview] = useState(pImage)
    let [parentCatList, setParentCatList] = useState([])
    let [subCatList, setSubCatList] = useState([])
    let [subSubCatList, setSubSubCatList] = useState([])
    let navigate = useNavigate()

    let apiBaseUrl = import.meta.env.VITE_APIBASEURL //http://localhost:8000/admin/
    let getParentcategory = () => {
        axios.get(`${apiBaseUrl}subsubcategory/parent-category`)
            .then((res) => res.data)
            .then((finalRes) => {
                setParentCatList(finalRes.data)
            })
    }

    let getSubcategory = (id) => {
        axios.get(`${apiBaseUrl}subsubcategory/sub-category/${id}`)
            .then((res) => res.data)
            .then((finalRes) => {
                setSubCatList(finalRes.data)
            })
    }


    let getSubSubcategory = (id) => {
        axios.get(`${apiBaseUrl}subsubcategory/sub-sub-category/${id}`)
            .then((res) => res.data)
            .then((finalRes) => {
                setSubSubCatList(finalRes.data)
            })
    }

    let saveSubSubCategory = (e) => {
        e.preventDefault()
        let formValue = new FormData(e.target)  //Form tag
        axios.post(`${apiBaseUrl}subsubcategory/insert`, formValue)
            .then((res) => {
                if (res.data) {
                    toast.success(res.data)
                    setTimeout(() => {
                        toast.success(res.data)
                        e.target.reset()
                        setPreview(pImage)
                        navigate('/viewsubsubcategory')
                    }, 2000)
                }
                else {
                    toast.error(res.data)
                }
            })
    }


    useEffect(() => {
        getParentcategory()
    }, [])


    return (
        <div>
            <ToastContainer />
            <div className='grid grid-cols-[20%_75%]'>
                <Left />
                <div>
                    <RightTop />
                    <div className='border-1 border-slate-400 w-[100%] h-[500px] mt-4'>
                        <div className='bg-blue-100 p-2 border-1 border-slate-400'>
                            <h1 className='font-semibold text-[22px]'>Add Sub SubCategory</h1>
                        </div>
                        <form onSubmit={saveSubSubCategory} className='w-[100%]'>
                            <div className='flex justify-between items-center'>
                                <div className='w-[35%]'>
                                    <h1 className='font-bold'>Category Image</h1>
                                    <div className='h-60 border-1 border-gray-300 mt-3'>
                                        <img src={preview} className='w-[100%] h-64' />

                                        <input
                                            name="subSubcategoryImage"
                                            type="file"
                                            onChange={(e) => {
                                                setPreview(URL.createObjectURL(e.target.files[0]))
                                            }}
                                        />
                                    </div>
                                </div>
                                <div className='w-[60%]'>

                                    <label className='font-semibold'>Parant Category Name</label>
                                    <div >
                                        <select onChange={(e) => getSubcategory(e.target.value)} name="parentCategory" id="" className='w-full text-sm  border-2 shadow-sm border-gray-300 h-[40px] p-2 rounded-sm mb-5'>

                                            <option value="">Select Category</option>
                                            {
                                                parentCatList.map((items, index) => <option key={index} value={items._id}> {items.categoryName} </option>)
                                            }

                                        </select>
                                        <br />
                                    </div>

                                    <label className='font-semibold'>Sub Category Name</label>
                                    <div >
                                        <select onChange={(e) => getSubSubcategory(e.target.value)} name="subCategory" id="" className='w-full text-sm  border-2 shadow-sm border-gray-300 h-[40px] p-2 rounded-sm mb-5'>
                                            <option value="">Select Sub Category</option>
                                            {
                                                subCatList.map((items, index) => <option key={index} value={items._id}> {items.subcategoryName} </option>)
                                            }
                                        </select>
                                        <br />
                                    </div>

                                    <label className='font-semibold'>Sub SubCategory Name</label><br />
                                    <input type='text' name='subSubcategoryName' placeholder='sub subcategory' className='w-[100%] p-2 rounded border-2 border-slate-400 h-[40px] mb-5'></input>

                                    <label className='font-semibold'>Order</label><br />
                                    <input type='text' name="subSubcategoryOrder" placeholder='order' className='w-[100%] p-2 rounded border-2 border-slate-400 h-[40px] mb-15'></input>

                                </div>
                            </div>
                            <button type='submit' className='font-bold text-white bg-purple-600 p-2 rounded'>Add Sub Sub Category</button>
                        </form>
                    </div>
                </div>
            </div >
        </div >
    )
}
