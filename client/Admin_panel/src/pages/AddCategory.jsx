import React, { useState } from 'react'
import Left from './Left'
import RightTop from '../common/RightTop'
import axios from 'axios'
import { useNavigate } from 'react-router'
import { toast, ToastContainer } from 'react-toastify'

export default function AddCategory() {
    let navigator = useNavigate()
    let pImage = "https://www.shutterstock.com/image-illustration/no-thumbnail-image-placeholder-forums-260nw-1401095468.jpg"
    let [preview, setPreview] = useState(pImage)

    let apiBaseUrl = import.meta.env.VITE_APIBASEURL
    let saveCategory = (e) => {
        e.preventDefault()
        let formValue = new FormData(e.target);
        axios.post(`${apiBaseUrl}category/insert`, formValue)
            .then((res) => {
                toast.success(res.data)
                if (res.data) {
                    toast.success(res.data)
                    setTimeout(() => {
                        e.target.reset()
                        setPreview(pImage)
                        navigator('/viewcategory')
                    }, 2000)
                }

                else {
                    toast.error(res.data)
                }
            })

        e.preventDefault()

    }



    return (
        <>
            <ToastContainer />
            <div className='grid grid-cols-[20%_75%]'>
                <Left />
                <div>
                    <RightTop />
                    <div className='border-1 border-slate-400 w-[100%] h-auto mt-4'>
                        <div className='bg-blue-100 p-2 border-1 border-slate-400'>
                            <h1 className='font-semibold text-[22px]'>Add Category</h1>
                        </div>
                        <form onSubmit={saveCategory}>
                            <div className='m-2' >
                                <div className='flex justify-between items-center'>
                                    <div className='w-[35%]'>
                                        <h1 className='font-semibold'>Category Image</h1>
                                        <div className='h-60 border-1 border-gray-300 mt-3'>
                                            <img src={preview} alt="" className='w-[100%] h-64' />
                                            <input
                                                type="file"
                                                name='categoryImage'
                                                onChange={(e) => {
                                                    setPreview(URL.createObjectURL(e.target.files[0]))
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <div className='w-[60%]'>
                                        <label className='font-semibold'>Category Name</label><br />
                                        <input type='text' name='categoryName' placeholder='Enter Color Name' className='w-[100%] p-2 rounded border-2 border-slate-400 h-[40px] mb-4'></input>

                                        <label className='font-semibold'>Order</label><br />
                                        <input type='number' name='categoryOrder' placeholder='order' className='w-[100%] p-2 rounded border-2 border-slate-400 h-[40px] mb-15'></input>
                                    </div>
                                </div>
                                <button className='font-bold text-white bg-purple-600 p-2 rounded mt-14'>Add Category</button>
                            </div>
                        </form>
                    </div>
                </div>
            </div>
        </>
    )
}
