import axios from 'axios';
import React, { useState } from 'react';
import { srOnlySpanLabel } from 'react-responsive-pagination';
import { Link, useNavigate } from 'react-router';

const ForgotpPassword = () => {
    const [step, setStep] = useState(1);
    const [error, setError] = useState('');
    const [message, setMessage] = useState('');
    const [email, setEmail] = useState('');
    const [otp, setOtp] = useState('');
    const [newPassword, setNewPassword] = useState('');
    const [showOtpInput, setShowOtpInput] = useState(false);
    let navigate = useNavigate();


    const handleSendOtp = async (e) => {
        e.preventDefault();
        // TODO: Call backend to send OTP
        setError('');
        setMessage('');
        setStep(2);

        let apiBaseUrl = import.meta.env.VITE_APIBASEURL
        axios.post(`${apiBaseUrl}auth/send-otp`, { email })
            .then((response) => response.data)
            .then((finalRes) => {
                if (finalRes.status) {
                    setMessage('OTP has been send to your email');
                    setShowOtpInput(true);
                }
                else {
                    setError('Failed to send OTP. Please try again.');
                }
            })
    };

    const handleVerifyOtp = (e) => {
        e.preventDefault();
        setStep(3);
        setError('');
        setMessage('');
        // TODO: Call backend to verify OTP


        if (otp.length === 6) {
            let apiBaseUrl = import.meta.env.VITE_APIBASEURL
            axios.post(`${apiBaseUrl}auth/verify-otp`, { otp })
                .then((response) => response.data)
                .then((finalRes) => {
                    if (finalRes.status) {
                        setMessage('OTP verified successfully. Please set a new password.');
                    } else {
                        setError('Invalid OTP. Please try again.');
                    }
                })
        }
        else {
            setError('Invalid OTP. Please try again.');
        }
    };


    const handleResetPassword = (e) => {
        e.preventDefault();
        // TODO: Call backend to reset password


        if (newPassword.length < 6) {
            setError('Password must be at least 6 characters long.');
            return;
        }
        // Assuming the backend API expects email and newPassword
        let apiBaseUrl = import.meta.env.VITE_APIBASEURL
        axios.post(`${apiBaseUrl}auth/reset-password`, { email, newPassword })
            .then((response) => response.data)
            .then((finalRes) => {
                if (finalRes.status) {
                    setMessage('Password reset successful!');
                    setTimeout(() => {
                        navigate('/');
                    }
                        , 2000); // Redirect to login after 2 seconds
                } else {
                    setError('Failed to reset password. Please try again.');
                }
            })
    }

    return (
        <div className="flex items-center justify-center min-h-screen bg-gray-100">
            <div className="w-full max-w-md bg-white rounded-lg shadow-lg p-8">
                <h2 className="text-2xl font-bold mb-6 text-center text-blue-600">Forgot Password</h2>
                {step === 1 && (
                    <form onSubmit={handleSendOtp} className="space-y-4">
                        <div>
                            <label className="block text-gray-700 mb-1">Email</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                                placeholder="Enter your email"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                        >
                            Send OTP
                        </button>



                        <button type="submit" className="w-full  text-blue-600 py-2 ">
                            <Link to={'/'}> Back to Login</Link>
                        </button>


                    </form>
                )}
                {step === 2 && (
                    <form onSubmit={handleVerifyOtp} className="space-y-4">
                        <div>
                            <label className="block text-gray-700 mb-1">Enter OTP sent to your email</label>
                            <input
                                type="text"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value)}
                                required
                                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                                placeholder="Enter 6-Digit OTP"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                        >
                            Verify OTP
                        </button>
                    </form>
                )}
                {step === 3 && (
                    <form onSubmit={handleResetPassword} className="space-y-4">
                        <div>
                            <label className="block text-gray-700 mb-1">New Password</label>
                            <input
                                type="password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                required
                                className="w-full px-4 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-400"
                                placeholder="Enter new password"
                            />
                        </div>
                        <button
                            type="submit"
                            className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition"
                        >
                            Reset Password
                        </button>
                    </form>
                )}
            </div>
        </div >
    );
};

export default ForgotpPassword;
