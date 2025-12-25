import React, { useState } from 'react'
import Left from './Left'
import RightTop from '../common/RightTop'
import { useNavigate } from 'react-router'
import { toast, ToastContainer } from 'react-toastify'
import axios from 'axios'
import { HexColorPicker } from 'react-colorful'

export default function Color() {
    let navigator = useNavigate()
    let [color, setColor] = useState("#aabbcc");
    let [colorList, setColorList] = useState(
        {
            colorName: '',
            colorOrder: ''
        }
    )

    let apiBaseUrl = import.meta.env.VITE_APIBASEURL
    let colorSave = (event) => {

        let obj = { ...colorList }
        obj['colorCode'] = color

        event.preventDefault()
        axios.post(`${apiBaseUrl}color/insert`, obj)
            .then((res) => res.data)
            .then((finalRes) => {
                if (finalRes.status) {
                    toast.success(finalRes.data);
                    setColorList({ colorName: '', colorOrder: '' });
                    setTimeout(() => {
                        navigator('/viewcolor');
                    }, 2000);
                } else {
                    toast.error(finalRes.data);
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
                    <div className='border-1 border-slate-400 w-[100%] h-[600px] mt-4'>
                        <div className='bg-blue-100 p-2 border-1 border-slate-400'>
                            <h1 className='font-semibold text-[22px]'>Add Colors</h1>
                        </div>


                        <div className='m-2'>
                            <form onSubmit={colorSave} action="">

                                <label className='font-semibold my-5'>Color Name</label><br />
                                <input type='text' placeholder='Enter Color Name' name='colorName' value={colorList.colorName}

                                    onChange={(e) => {
                                        let obj = { ...colorList }
                                        obj['colorName'] = e.target.value
                                        setColorList(obj)
                                    }}

                                    className='w-[100%] p-2 rounded border-2 border-slate-400 h-[40px] mb-5' />

                                <label className='font-semibold'>Color Picker</label><br />
                                <div className='mb-5'>
                                    <HexColorPicker color={color} onChange={setColor} />
                                </div>

                                <label className='font-semibold'>Order</label><br />
                                <input type='number' placeholder='Enter Color' name='colorOrder' value={colorList.colorOrder}

                                    onChange={(e) => {
                                        let obj = { ...colorList }
                                        obj['colorOrder'] = e.target.value
                                        setColorList(obj)
                                    }}

                                    className='w-[100%] p-2 rounded border-2 border-slate-400 h-[40px] mb-10' />

                                <button className='font-bold text-white bg-blue-600 p-2 rounded'>Add Color</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
