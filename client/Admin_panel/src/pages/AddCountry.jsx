import React from 'react'
import Left from './Left'
import RightTop from '../common/RightTop'
import axios from 'axios'
import { toast, ToastContainer } from 'react-toastify'
import { useNavigate } from 'react-router'

export default function AddCountry() {
    let navigator = useNavigate()
    let apiBaseUrl = import.meta.env.VITE_APIBASEURL
    let saveCountry = (e) => {

        let obj = {
            countryName: e.target.countryName.value,
            countryOrder: e.target.countryOrder.value
        }
        axios.post(`${apiBaseUrl}country/insert`, obj)
            .then((res) => {
                toast.success(res.data)
                if (res.data) {
                    toast.success(res.data)
                    setTimeout(() => {
                        e.target.reset()
                        navigator('/viewcountry')
                    }, 2000)
                }

                else {
                    toast.error(res.data)
                }
            })

        e.preventDefault()

    }

    return (
        <div>
            <ToastContainer />
            <div className='grid grid-cols-[20%_75%]'>
                <Left />
                <div>
                    <RightTop />
                    <div className='border-1 border-slate-400 w-[100%] h-[400px] mt-4'>
                        <div className='bg-blue-100 p-2 border-1 border-slate-400'>
                            <h1 className='font-semibold text-[22px]'>Add Country</h1>
                        </div>
                        <div className='m-2' >
                            <form action="" onSubmit={saveCountry} className='w-[100%]'>

                                <label className='font-semibold'>Country Name</label><br />
                                <input type='text' placeholder='Enter Country Name' name='countryName' className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-4'></input>

                                <label className='font-semibold'>Order</label><br />
                                <input type='number' placeholder='Enter Country Order' name='countryOrder' className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-15'></input>

                                <button className='font-bold text-white bg-blue-600 p-2 rounded' >Add Country</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
