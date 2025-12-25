'use client'
import React from 'react'
import { useSelector } from 'react-redux';
import axios from 'axios';
import Dashboard from '../common/Dashboard';
import { toast, ToastContainer } from 'react-toastify';


export default function page() {

    let token = useSelector((store) => store.login.token)

    let apiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL;
    let changeDashPassword = (e) => {

        let oldPassword = e.target.oldPassword.value
        let newPassword = e.target.newPassword.value
        let confirmPassword = e.target.confirmPassword.value
        // console.log(oldPassword, newPassword, confirmPassword)

        console.log(token)
        let obj = {
            oldPassword,
            newPassword,
            confirmPassword
        }

        axios.post(`${apiBaseUrl}user/dash-change-password`, obj,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }

            })

            .then((res) => {
                if (res.data.status) {
                    // alert(res.data.msg)
                    toast.success(res.data.msg, {
                        position: "top-center",
                        autoClose: 5000,
                    })

                }

                else {

                    // alert(res.data.msg)
                    toast.error(res.data.msg, {
                        position: "top-center",
                        autoClose: 5000,
                    })
                }
            })


        userData = () => {
            axios.post(`${apiBaseUrl}user/get-user`,
                {},
                {
                    headers: {
                        Authorization: `Bearer ${token}`
                    }
                })
                .then((res) => {
                    console.log(res.data)
                })
        }
        e.preventDefault()
    }

    useEffect(() => {
        userData()
    }, [])

    return (
        <div>
            <ToastContainer />
            <div className='max-w-[1320px] mx-auto flex gap-6'>
                <Dashboard />
                {/* Right Details Section */}

                <main className={`flex-1 bg-white`}>
                    < h1 className="text-xl font-semibold mb-2"> Change Password</ h1>
                    <div className='border border-gray-300 p-3'>

                        <form onSubmit={changeDashPassword}>

                            <label className='text-[14px]'>Current Password</label><br />
                            <input type='password' name='oldPassword' placeholder='' className='border border-gray-200 w-[100%] mb- p-2' /><br />

                            <label className='text-[14px]'>New Password</label><br />
                            <input type='password' name='newPassword' placeholder='' className='border border-gray-200 w-[100%] mb-2 p-2' /><br />

                            <label className='text-[14px]'>Confirm Password</label><br />
                            <input type='password' name='confirmPassword' placeholder='' className='border border-gray-200 w-[100%] mb-2 p-2' /><br />

                            <button type="submit" className="text-center bg-[#c09578] text-white p-1.5 rounded-md my-3">Change Password</button>
                            
                        </form>

                    </div>
                </main>
            </div>
        </div>
    )
}
