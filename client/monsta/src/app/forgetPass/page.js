"use client"
import axios from 'axios';
import { redirect } from 'next/dist/server/api-utils';
import React, { useState } from 'react'
import { toast, ToastContainer } from 'react-toastify';

export default function ForgetPassword() {

    const [step, setStep] = useState(1);
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [showOtpInput, setShowOtpInput] = useState(false);

    let apiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL;

    const handleSendOtp = async (e) => {
        e.preventDefault();
        // TODO: Call backend to send OTP
        setStep(2);
        axios.post(`${apiBaseUrl}user/send-otp`, { email })
            .then((response) => response.data)
            .then((finalRes) => {
                if (finalRes.status) {
                    toast.success("OTP sent successfully.", {
                        position: "top-center",
                        autoClose: 5000,
                    });
                    setShowOtpInput(true);
                }
                else {
                    toast.error("Failed to send OTP. Please try again.", {
                        position: "top-center",
                        autoClose: 5000,
                    });
                    setShowOtpInput(false);
                }
            })

    };

    const handleVerifyOtp = (e) => {
        e.preventDefault();
        setStep(3);
        // TODO: Call backend to verify OTP
        if (otp.length === 6) {
            // Assuming the backend API expects email and otp
            let apiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL;
            axios.post(`${apiBaseUrl}user/verify-otp`, { otp })
                .then((response) => response.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        toast.success("OTP verified successfully.", {
                            position: "top-center",
                            autoClose: 5000,
                        });
                        setShowOtpInput(true);
                        setStep(3); // Proceed to reset password step

                    } else {
                        toast.error("Invalid OTP. Please try again.", {
                            position: "top-center",
                            autoClose: 5000,
                        });
                        setShowOtpInput(false);
                        setStep(1); // Reset to step 1 if OTP verification fails
                    }
                })
        }
        else {
            toast.error("Invalid OTP. Please try again.", {
                position: "top-center",
                autoClose: 5000,
            });
            setShowOtpInput(false);
            setStep(1); // Reset to step 1 if OTP verification fails
        }
    };

    const handleResetPassword = (e) => {
        e.preventDefault();
        // TODO: Call backend to reset password
        if (newPassword.length < 6) {
            toast.error("Password must be at least 6 characters long.", {
                position: "top-center",
                autoClose: 5000,
            });
            setShowOtpInput(false);
            return;
        }
        // Assuming the backend API expects email and newPassword
        let apiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL;
        axios.post(`${apiBaseUrl}user/reset-password`, { email, newPassword })
            .then((response) => response.data)
            .then((finalRes) => {
                if (finalRes.status) {
                    toast.success("Password reset successful!", {
                        position: "top-center",
                        autoClose: 5000,
                    });
                    setTimeout(() => {
                        redirect('/');
                    }, 2000); // Redirect to login after 2 seconds
                } else {
                    toast.error("Failed to reset password. Please try again.", {
                        position: "top-center",
                        autoClose: 5000,
                    });
                }
            })
    }


    return (
        <>
            <ToastContainer />
            <div className='max-w-[1320px] mx-auto'>
                <hr className='text-gray-300' />
                {
                    step === 1 && (
                        <div className='my-5'>
                            <h1 className='text-center text-4xl py-3 font-serif'>Forget Password</h1>
                            <div className='mx-auto w-full max-w-md p-5 border border-gray-300 rounded-md shadow-lg'>
                                <form onSubmit={handleSendOtp} className='w-full max-w-md'>
                                    <input
                                        type="email"
                                        name='email'
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        required
                                        placeholder='Your Email'
                                        className='border border-gray-300 p-3 rounded-md focus:outline-none focus:border-[#c09578] w-[100%]' /><br />
                                    <button type='submit' className='bg-[#c09578] text-white py-2 rounded-md hover:bg-[#a87f5e] transition duration-300 mt-3 p-3'>Send OTP</button>
                                </form>
                            </div>
                        </div>
                    )
                }
                <hr className='text-gray-300' />
                {
                    step === 2 && (
                        <div className='my-5'>
                            <div className='mx-auto w-full max-w-md p-5 border border-gray-300 rounded-md shadow-lg'>
                                <form onSubmit={handleVerifyOtp} className='w-full max-w-md'>
                                    <input
                                        type="tel"
                                        name='otp'
                                        placeholder='Enter OTP'
                                        value={otp}
                                        onChange={(e) => setOtp(e.target.value)}
                                        required
                                        className='border border-gray-300 p-3 rounded-md focus:outline-none focus:border-[#c09578] mt-3 w-[100%]' /><br />
                                    <button type='submit' className='bg-[#c09578] text-white py-2 rounded-md hover:bg-[#a87f5e] transition duration-300 mt-3 p-3'>Verify OTP</button>
                                </form>
                            </div>
                        </div>
                    )
                }
                <hr className='text-gray-300' />
                {
                    step === 3 && (
                        <div className='my-5'>
                            <div className='mx-auto w-full max-w-md p-5 border border-gray-300 rounded-md shadow-lg'>
                                <form onSubmit={handleResetPassword} className='w-full max-w-md'>
                                    <input
                                        type="password"
                                        name='newPassword'
                                        value={newPassword}
                                        onChange={(e) => setNewPassword(e.target.value)}
                                        required
                                        placeholder='New Password'
                                        className='border border-gray-300 p-3 rounded-md focus:outline-none focus:border-[#c09578] w-[100%]' /><br />
                                    <button type='submit' className='bg-[#c09578] text-white py-2 rounded-md hover:bg-[#a87f5e] transition duration-300 mt-3 p-3'>Reset Password</button>
                                </form>
                            </div>
                        </div>
                    )
                }
            </div >
        </>
    )
}
