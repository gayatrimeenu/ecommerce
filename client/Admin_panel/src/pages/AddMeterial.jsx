import React, { useEffect, useState } from 'react'
import Left from './Left'
import RightTop from '../common/RightTop'
import axios from 'axios'
import { ToastContainer, toast } from 'react-toastify';
import { useNavigate, useParams } from 'react-router';


export default function AddMeterial() {
    let { id } = useParams()
    let navigator = useNavigate()
    let [formValue, setFormValue] = useState(
        {
            materialName: '',
            materialOrder: ''
        }
    )

    let apiBaseUrl = import.meta.env.VITE_APIBASEURL
    let materialSave = (event) => {
        event.preventDefault()


        if (id) {
            axios.put(`${apiBaseUrl}material/update/${id}`, formValue)
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        toast.success(finalRes.data)
                        setFormValue({ materialName: '', materialOrder: '' })
                        setTimeout(() => {
                            navigator('/viewmeterial')
                        }, 2000)

                    }
                    else {
                        toast.error(finalRes.data)
                    }
                })
        }
        else {
            axios.post(`${apiBaseUrl}material/insert`, formValue)
                .then((res) => res.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        toast.success(finalRes.data)
                        setFormValue({ materialName: '', materialOrder: '' })
                        setTimeout(() => {
                            navigator('/viewmeterial')
                        }, 2000)

                    }
                    else {
                        toast.error(finalRes.data)
                    }
                })
        }
    }


    useEffect(() => {
        setFormValue({
            materialName: '',
            materialOrder: ''
        })

        if (id) {
            axios.get(`${apiBaseUrl}material/edit-data/${id}`)
                .then((res) => res.data)
                .then((finalRes) => {
                    console.log(finalRes.data)
                    setFormValue({
                        materialName: finalRes.data.materialName,
                        materialOrder: finalRes.data.materialOrder
                    })
                })
        }
    }, [id])


    return (
        <div>
            <ToastContainer />
            <div className='grid grid-cols-[20%_75%]'>
                <Left />
                <div>
                    <RightTop />
                    <div className='border-1 border-slate-400 w-[100%] h-[400px] mt-4'>
                        <div className='bg-blue-100 p-2 border-1 border-slate-400'>
                            <h1 className='font-semibold text-[22px]'>Add Material</h1>
                        </div>
                        <div className='m-2' >
                            <form onSubmit={materialSave} action="">

                                <label className='font-semibold'>Material Name</label><br />
                                <input type='text' value={formValue.materialName}

                                    onChange={(e) => {
                                        let obj = { ...formValue }
                                        obj['materialName'] = e.target.value
                                        setFormValue(obj)
                                    }}
                                    placeholder='Enter Material Name' name="materialName" className='w-[100%] p-2 rounded border-2 border-slate-400 h-[40px] mb-4'></input>


                                <label className='font-semibold'>Order</label><br />
                                <input

                                    onChange={(e) => {
                                        let obj = { ...formValue }
                                        obj['materialOrder'] = e.target.value
                                        setFormValue(obj)
                                    }}

                                    type='number' value={formValue.materialOrder} placeholder='Enter Color' name='materialOrder' className='w-[100%] p-2 rounded border-2 border-slate-400 h-[40px] mb-15'></input>

                                <button type='submit' className='font-bold text-white bg-blue-600 p-2 rounded'>
                                    {id ? "Update Material" : "Add mterial"}</button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    )
}
