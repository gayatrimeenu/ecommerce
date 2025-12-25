'use client'
import React from 'react'
import { LiaGreaterThanSolid } from "react-icons/lia";
import axios from 'axios';
import { toast, ToastContainer } from 'react-toastify';
import Link from 'next/link';
import { useDispatch } from 'react-redux';
import { userData } from '../slice/userSlice';
import { redirect } from 'next/navigation';
import { FcGoogle } from "react-icons/fc";
import { FaFacebook } from "react-icons/fa";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { getAuth } from "firebase/auth";
import { app } from '../config/firebaseConfig';
import { FacebookAuthProvider } from "firebase/auth";

export default function myAccount() {

    const provider = new GoogleAuthProvider();
    const auth = getAuth(app);
    const facebookProvider = new FacebookAuthProvider();


    let dispatch = useDispatch()
    let apiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL;

    let useResgister = (e) => {
        let formValue = new FormData(e.target)
        axios.post(`${apiBaseUrl}user/register`, formValue)
            .then((res) => {
                if (res.data) {
                    toast.success("Registration successful! Please login to continue.", {
                        position: "top-center",
                        autoClose: 5000,
                    });
                }

                else {
                    toast.error("Registration failed! Please try again.", {
                        position: "top-center",
                        autoClose: 5000,
                    });
                }
            })

        e.preventDefault();
    }

    // Google login function
    let useGoogleLogin = () => {
        signInWithPopup(auth, provider)
            .then((result) => {
                // This gives you a Google Access Token. You can use it to access the Google API.
                const credential = GoogleAuthProvider.credentialFromResult(result);
                const token = credential.accessToken;
                // The signed-in user info.
                const user = result.user;
                console.log(user);
                let insertObj = {
                    displayName: user.displayName,
                    email: user.email,
                    phoneNumber: user.phoneNumber,
                    photoURL: user.photoURL
                }

                axios.post(`${apiBaseUrl}user/google-login`, insertObj)
                    .then((res) => {
                        if (res.data.status) {
                            toast.success("Google Login successful!", {
                                position: "top-center",
                                autoClose: 5000,
                                onClose: () => {
                                    dispatch(userData({ user: res.data.user, token: res.data.token }))
                                    redirect('/dashboard')
                                }
                            });
                        }
                        else {
                            toast.error("Google Login failed! Please try again.", {
                                position: "top-center",
                                autoClose: 5000,
                            });
                        }

                    })

                // IdP data available using getAdditionalUserInfo(result)
                // ...
            }).catch((error) => {
                // Handle Errors here.
                const errorCode = error.code;
                const errorMessage = error.message;
                // The email of the user's account used.
                const email = error.customData.email;
                // The AuthCredential type that was used.
                const credential = GoogleAuthProvider.credentialFromError(error);
                // ...
            });
    }

    // facebook login function
    let useFacebookLogin = () => {
        signInWithPopup(auth, facebookProvider)
            .then((result) => {
                // The signed-in user info.
                const credential = FacebookAuthProvider.credentialFromResult(result);
                const accessToken = credential.accessToken;
                // The signed-in user info.
                const user = result.user;
                console.log(user);
                let insertObj = {
                    firstName: user.firstName,
                    lastName: user.lastName,
                    email: user.email
                }

                axios.post(`${apiBaseUrl}user/facebook-login`, insertObj)
                if (res.data.status) {
                    toast.success("Facebook Login successful!", {
                        position: "top-center",
                        autoClose: 5000,
                        onClose: () => {
                            dispatch(userData({ user: res.data.user, token: res.data.token }))
                            redirect('/dashboard')
                        }
                    });
                }


                // IdP data available using getAdditionalUserInfo(result)
                // ...
            })
            .catch((error) => {
                // Handle Errors here.
                const errorCode = error.code;
                const errorMessage = error.message;
                // The email of the user's account used.
                const email = error.customData.email;
                // The AuthCredential type that was used.
                const credential = FacebookAuthProvider.credentialFromError(error);

                // ...
            });
    }

    // Login function
    let useLogin = (e) => {
        let formValue = new FormData(e.target)
        axios.post(`${apiBaseUrl}user/login`, formValue)
            .then((res) => {
                if (res.data.status) {
                    toast.success("Login successful!", {
                        position: "top-center",
                        autoClose: 5000,
                        onClose: () => {
                            dispatch(userData({ user: res.data.user, token: res.data.token }))
                            redirect('/dashboard')
                        }
                    });
                } else {
                    toast.error("Login failed! Please try again.", {
                        position: "top-center",
                        autoClose: 5000,
                    });
                }
            })

        e.preventDefault();
    }


    return (
        <div>
            <ToastContainer />
            <div className='max-w-[1320px] mx-auto'>
                <hr className='text-gray-300' />
                <div className='my-5'>
                    <h1 className='text-center text-4xl py-3 font-serif'>My Account</h1>
                    <div>
                        <ul className='flex justify-center items-center gap-2'>
                            <li>Home</li>
                            <LiaGreaterThanSolid />
                            <li className='text-[#c09578]'>My Account</li>
                        </ul>
                    </div>
                </div>
                <hr className='text-gray-300' />

                <div className='flex justify-center gap-5 my-5'>

                    <div className='w-full max-w-[800px]'>
                        <h2 className='text-2xl font-serif mb-5'>Login</h2>
                        <form onSubmit={useLogin} className='flex flex-col gap-5 border border-gray-300 p-5 rounded-md shadow-md h-90 justify-center'>
                            <input type="email" name='email' placeholder='Your Email' className='border border-gray-300 p-3 rounded-md focus:outline-none focus:border-[#c09578]' />
                            <input type="password" name='password' placeholder='Your Password' className='border border-gray-300 p-3 rounded-md focus:outline-none focus:border-[#c09578]' />

                            <div className='flex justify-between items-center'>
                                <div className='flex items-center gap-2'>
                                    <input type="checkbox" id="rememberMe" />
                                    <label htmlFor="rememberMe">Remember Me</label>
                                </div>
                                <Link href={'/forgetPass'} className='text-[#c09578] hover:underline'>Forgot Password?</Link>
                            </div>
                            <button type='submit' className='bg-[#c09578] text-white py-2 rounded-md hover:bg-[#a87f5e] transition duration-300'>Login</button>
                            <button onClick={useGoogleLogin} type='button' className='w-75 text-sm mx-auto bg-gray-100 rounded p-2 flex justify-center items-center gap-2'><FcGoogle className='text-xl' />Login With Google</button>
                            <button onClick={useFacebookLogin} type='button' className='w-75 text-sm mx-auto  bg-gray-100 rounded p-2 flex justify-center items-center gap-2'><FaFacebook className='text-xl' />Login With Facebook</button>
                        </form>
                    </div>


                    <div className='w-full max-w-[600px]'>
                        <h2 className='text-2xl font-serif mb-5'>Register</h2>
                        <form className='flex flex-col gap-5 border border-gray-300 p-5 rounded-md shadow-md' onSubmit={useResgister}>
                            <input type="text" name='name' placeholder='Your Name' className='border border-gray-300 p-3 rounded-md focus:outline-none focus:border-[#c09578]' />
                            <input type="tel" name='phone' placeholder='Your Phone Number' className='border border-gray-300 p-3 rounded-md focus:outline-none focus:border-[#c09578]' />
                            <input type="email" name='email' placeholder='Your Email' className='border border-gray-300 p-3 rounded-md focus:outline-none focus:border-[#c09578]' />
                            <input type="password" name='password' placeholder='Your Password' className='border border-gray-300 p-3 rounded-md focus:outline-none focus:border-[#c09578]' />
                            <button type='submit' className='bg-[#c09578] text-white py-2 rounded-md hover:bg-[#a87f5e] transition duration-300'>Register</button>
                        </form>
                    </div>

                </div>
            </div>
        </div>
    )
}
