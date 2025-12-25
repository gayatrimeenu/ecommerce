import Left from './Left'
import RightTop from '../common/RightTop'
import { useState } from 'react'
import { useNavigate } from 'react-router'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'


export default function AddSlider() {

    let navigator = useNavigate()
    let pImage = "https://www.shutterstock.com/image-illustration/no-thumbnail-image-placeholder-forums-260nw-1401095468.jpg"
    let [preview, setPreview] = useState(pImage)

    let apiBaseUrl = import.meta.env.VITE_APIBASEURL
    let saveSlider = (e) => {
        e.preventDefault()
        let formValue = new FormData(e.target);
        axios.post(`${apiBaseUrl}slider/insert`, formValue)
            .then((res) => {
                if (res.data) {
                    setTimeout(() => {
                        toast.success(res.data)
                        e.target.reset()
                        setPreview(pImage)
                        navigator('/viewslider')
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
                    <div className='border-1 border-slate-400 w-[100%] h-[500px] mt-4'>
                        <div className='bg-blue-100 p-2 border-1 border-slate-400'>
                            <h1 className='font-semibold text-[22px]'>Add Slider</h1>
                        </div>
                        <div className='m-2 my-5' >
                            <form onSubmit={saveSlider}>
                                <div className='flex justify-between itmes-center'>
                                    <div className='w-[35%] mb-5'>
                                        <h1 className='font-semibold'>Choose Image</h1>
                                        <div className='h-60 border-1 border-gray-300 mt-3'>
                                            <img src={preview} alt="" className='w-[100%] h-64' />
                                            <input
                                                type="file"
                                                name='sliderImage'
                                                onChange={(e) => {
                                                    setPreview(URL.createObjectURL(e.target.files[0]))
                                                }}
                                            />
                                        </div>
                                    </div>
                                    <div className='w-[60%]'>
                                        <label className='font-semibold'>Title</label><br />
                                        <input type='text' name='sliderName' placeholder='Title' className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-4'></input>

                                        <label className='font-semibold'>Order</label><br />
                                        <input type='text' name='sliderOrder' placeholder='Order' className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-15'></input>
                                    </div>
                                </div>
                                <button className='font-bold text-white bg-purple-600  mt-14 p-2 rounded'>Add Slider</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>

        </div>
    )
}
