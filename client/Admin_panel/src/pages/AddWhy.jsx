import React, { useState } from 'react'
import Left from './Left'
import RightTop from '../common/RightTop'
import { useNavigate } from 'react-router'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'

export default function AddWhy() {

    let navigator = useNavigate()
    let pImage = "https://www.shutterstock.com/image-illustration/no-thumbnail-image-placeholder-forums-260nw-1401095468.jpg"
    let [preview, setPreview] = useState(pImage)

    let apiBaseUrl = import.meta.env.VITE_APIBASEURL
    let savewhy = (e) => {
        e.preventDefault()

        let formValue = new FormData(e.target);
        axios.post(`${apiBaseUrl}whychoose/insert`, formValue)
            .then((res) => {

                if (res.data) {
                    toast.success(res.data)
                    setTimeout(() => {
                        e.target.reset()
                        setPreview(pImage)
                        navigator('/viewwhy')
                    }, 2000)
                }

                else {
                    toast.error(res.data)
                }



            })
    }





    return (

        <div>
            <ToastContainer />
            <div className='grid grid-cols-[20%_75%]'>
                <Left />
                <div>
                    <RightTop />
                    <div className='border-1 border-slate-400 w-[100%] h-[450px] mt-4'>
                        <div className='bg-blue-100 p-2 border-1 border-slate-400'>
                            <h1 className='font-semibold text-[22px]'>Add Why Choose Us</h1>
                        </div>
                        <form onSubmit={savewhy} className='m-2' >
                            <div className='flex justify-around itmes-center'>
                                <div className='w-[35%]'>
                                    <h1 className='font-semibold'>Choose Image</h1>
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
                                    <form action="">
                                        <label className='font-semibold'>Title</label>
                                        <input type='text' name='whyname' placeholder='Tilte' className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-4'></input>

                                        <label className='font-semibold'>Order</label><br />
                                        <input type='number'  name='whyorder' placeholder='Order' className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-4'></input>

                                        <label className='font-semibold'>Description</label><br />
                                        <textarea className='w-[100%] p-2 rounded border-1 border-slate-400 mb-15'>
                                        </textarea>
                                    </form>
                                </div>
                            </div>
                            <button className='font-bold text-white bg-purple-600 p-2 rounded m-5'>Add WhyCategory</button>
                        </form>
                    </div>
                </div>
            </div>
        </div>
    )
}
