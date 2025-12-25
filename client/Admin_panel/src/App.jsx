import React from 'react'
import { Link } from 'react-router'

export default function App() {
  return (
    <div>
      <div className='flex justify-center items-center mt-40 mb-5'>
        <img src="https://www.wscubetech.com/images/wscube-tech-logo-2.svg" alt="" />
      </div>

      <div class="max-w-md mx-auto mb-8 overflow-hidden bg-white rounded-lg shadow-lg">
        <div class="p-8">
          <h2 class="mb-6 text-2xl font-bold text-gray-900">Sign in to your account</h2>
          <form class="space-y-6">
            <div>
              <label class="block text-sm font-medium text-gray-700">Email</label>
              <input type="email"
                class="block w-full px-3 py-2 mt-1 text-gray-700 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <div>
              <label class="block text-sm font-medium text-gray-700">Password</label>
              <input type="password"
                class="block w-full px-3 py-2 mt-1 text-gray-700 bg-gray-50 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500" />
            </div>
            <Link to='/deshboard'>
              <button type="submit"
                class="w-full px-4 py-2 text-sm font-medium text-white bg-blue-500 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
                Sign in
              </button>
            </Link>
          </form>
        </div>
      </div>
    </div>
  )
}