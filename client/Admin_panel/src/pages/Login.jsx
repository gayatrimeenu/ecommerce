import axios from 'axios'
import React, { useContext, useEffect } from 'react'
import { Link, useNavigate } from 'react-router'
import { loginContext } from '../Context/MainContext'


export default function Login() {

  let { adminID, setAdminID } = useContext(loginContext)

  let navigation = useNavigate()
  let apiBaseUrl = import.meta.env.VITE_APIBASEURL

  let loginAdmin = (event) => {

    let obj = {
      adminEmail: event.target.email.value,
      adminPassword: event.target.password.value,

    }
    event.preventDefault()

    axios.post(`${apiBaseUrl}auth/login`, obj)
      .then((res) => res.data)
      .then((finalRes) => {
        if (finalRes.status) {
          setAdminID(finalRes.adminID)
        }

        else {
          alert(finalRes.msg)
        }
      })

  }

  useEffect(() => {
    if (adminID != "") {
      navigation('/deshboard')
    }
  }, [adminID])



  return (
    <div>
      <div className='flex justify-center items-center mt-40 mb-5'>
        <img src="https://www.wscubetech.com/images/wscube-tech-logo-2.svg" alt="" />
      </div>

      <div className="max-w-md mx-auto mb-8 overflow-hidden bg-white rounded-lg shadow-lg mt-7">
        <div className="p-8">
          <h2 className="mb-6 text-2xl font-bold text-gray-900">Sign in to your account</h2>
          <form className="space-y-6" onSubmit={loginAdmin}>
            <div>
              <label className="block text-sm font-medium text-gray-700">Email</label>
              <input type="email" name="email"
                className="block w-full px-3 py-2 mt-1 text-gray-700 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Password</label>
              <input type="password" name="password"
                className="block w-full px-3 py-2 mt-1 text-gray-700 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center">
                <input id="remember-me" name="remember-me" type="checkbox"
                  className="w-4 h-4 text-indigo-600 border-gray-300 rounded focus:ring-indigo-500" />
                <label htmlFor="remember-me" className="ml-2 text-sm text-gray-700">Remember me</label>
              </div>

              <div className="text-sm">
                <Link to={"/forgot-password"} className="font-medium text-indigo-600 hover:text-indigo-500">Forgot your password?</Link>
              </div>
            </div>
            <button type="submit"
              className="w-full px-4 py-2 text-sm font-medium text-white bg-blue-500 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              Sign in
            </button>

          </form>
        </div>
      </div>
    </div>
  )
}