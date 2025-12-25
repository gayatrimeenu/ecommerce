import RightTop from '../common/RightTop'
import Left from './Left'

export default function Order() {
    return (
        <div>
            <div className='grid grid-cols-[20%_75%]'>
                <Left />
                <div>
                    <RightTop />
                    <div className='border-1 border-gray-400 rounded my-5'>
                        <div className='h-[60px] bg-slate-100 flex justify-between p-3'>
                            <h1 className='text-3xl font-semibold'>Order's List</h1>
                        </div>
                        <table className='w-[100%]'>
                            <thead className='bg-gray-50 text-gray-700 p-5 flex justify-around items-center gap-20'>
                                <button className='text-white bg-gradient-to-br from-purple-600 to-blue-500 px-3 py-2 rounded'>Delete</button>
                                <th>S.NO.</th>
                                <th>Order ID</th>
                                <th>NAME</th>
                                <th>QUANTITY</th>
                                <th>PRICE</th>
                                <th>DATE</th>
                                <th>STATUS</th>
                                <th>VIEW</th>
                            </thead>
                            <tbody className='flex justify-around items-center gap-18 p-5'>
                                <input type="checkbox" />
                                <td>1</td>
                                <td></td>
                                <td>Frank01</td>
                                <td>Roshan Chaurasia</td>
                                <td>2</td>
                                <td>₹ 3500</td>
                                <td>10/06/2024</td>
                                <td>Processing...</td>
                                <button className='border-1 border-gray-400 px-3 py-2 rounded-3xl'>View</button>
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>
        </div>
    )
}
