import React, { useEffect, useState } from 'react'
import Left from './Left'
import RightTop from '../common/RightTop'
import axios from 'axios'
import { useNavigate } from 'react-router'
import { toast, ToastContainer } from 'react-toastify'

export default function AddProduct() {

    let navigator = useNavigate()
    let pImage = "https://www.shutterstock.com/image-illustration/no-thumbnail-image-placeholder-forums-260nw-1401095468.jpg"
    let [preview, setPreview] = useState(pImage)
    let [preview2, set2Preview] = useState(pImage)
    let [preview3, set3Preview] = useState([])

    let [parentCatList, setParentCatList] = useState([])
    let [subCatList, setSubCatList] = useState([])
    let [subSubCatList, setSubSubCatList] = useState([])
    let [colorList, setColorList] = useState([])
    let [materialList, setMaterialList] = useState([])


    let apiBaseUrl = import.meta.env.VITE_APIBASEURL

    let getParentCategory = () => {
        axios.get(`${apiBaseUrl}product/parent-category`)
            .then((res) => res.data)
            .then((finalRes) => {
                setParentCatList(finalRes.data)
            })
    }

    let getSubCategory = (id) => {
        axios.get(`${apiBaseUrl}product/sub-category/${id}`)
            .then((res) => res.data)
            .then((finalRes) => {
                setSubCatList(finalRes.data)
            })
    }

    let getsubSubcategory = (id) => {
        axios.get(`${apiBaseUrl}product/sub-sub-category/${id}`)
            .then((res) => res.data)
            .then((finalRes) => {
                setSubSubCatList(finalRes.data)
            })
    }

    let getColor = () => {
        axios.get(`${apiBaseUrl}product/product-color`)
            .then((res) => res.data)
            .then((finalRes) => {
                setColorList(finalRes.data)
            })
    }

    let getMaterial = () => {
        axios.get(`${apiBaseUrl}product/product-material`)
            .then((res) => res.data)
            .then((finalRes) => {
                setMaterialList(finalRes.data)
            })
    }

    useEffect(() => {
        getParentCategory()
        getColor()
        getMaterial()
    }, []);


    let productSave = (e) => {
        e.preventDefault()
        let formValue = new FormData(e.target)  //Form tag
        axios.post(`${apiBaseUrl}product/insert`, formValue)
            .then((res) => {
                if (res.data) {
                    setPreview(pImage)
                    toast.success(res.data)
                    setTimeout(() => {
                        navigator('/viewproduct')
                    }, 2000)
                }
                else {
                    toast.error(res.data)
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
                    <div>
                        <form className='m-2' onSubmit={productSave}>
                            <div className='flex justify-between itmes-center gap-5'>
                                <div className='w-[35%] '>
                                    <h1 className='font-semibold text-xl mb-2'>Product Image</h1>
                                    <div className='border-1 h-70 mb-5 border-slate-500'>
                                        <img src={preview} className='w-[100%] h-64' />

                                        <input
                                            name="productImage"
                                            type="file"
                                            onChange={(e) => {
                                                setPreview(URL.createObjectURL(e.target.files[0]))
                                            }}
                                        />
                                    </div>

                                    <h1 className='font-semibold text-xl mb-2'>Back Image</h1>
                                    <div className='border-1 h-70 mb-5 border-slate-500'>
                                        <img src={preview2} className='w-[100%] h-64' />
                                        <input
                                            name="productBackimage"
                                            type="file"
                                            onChange={(e) => {
                                                set2Preview(URL.createObjectURL(e.target.files[0]))
                                            }}
                                        />
                                    </div>

                                    <h1 className='font-semibold text-xl mb-2'>Gallery Image</h1>
                                    <div className='border-1 h-70 mb-5 border-slate-500 grid grid-cols-2 gap-2'>

                                        {

                                            preview3.map((img, index) => (
                                                <div key={index} className="relative">
                                                    <img src={img} className='h-fit w-fit object-cover' alt={`Gallery ${index + 1}`} />
                                                </div>
                                            ))

                                        }
                                    </div>

                                    <input
                                        name="productGallery"
                                        type="file"
                                        multiple
                                        onChange={(e) => {
                                            const files = Array.from(e.target.files);
                                            const newPreviews = files.map(file => URL.createObjectURL(file));
                                            set3Preview([...preview3, ...newPreviews]);
                                        }}
                                    />
                                </div>

                                <div className='w-[65%] mb-2'>
                                    <div className='flex justify-between items-center gap-2 w-[100%] m-2'>
                                        <div className='w-[50%]'>
                                            <label htmlFor="">Product Name</label><br />
                                            <input type="text" placeholder='Product Name' name="productName" id="" className='text-sm w-full border-2 shadow-sm border-gray-300 h-[40px] p-2 rounded-sm mb-5' />
                                        </div>
                                        <div className='w-[50%]'>
                                            <label className='font-semibold'> Select Parant Category</label>
                                            <div>
                                                <select onChange={(e) => getSubCategory(e.target.value)} className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-4'>
                                                    <option value="">Select Category</option>
                                                    {
                                                        parentCatList.map((items, index) => {

                                                            return (
                                                                <option value={items._id} key={index}>
                                                                    {items.categoryName}
                                                                </option>
                                                            )
                                                        })
                                                    }
                                                </select><br />
                                            </div>
                                        </div>
                                    </div>

                                    <div className='flex justify-between items-center gap-2 w-[100%] m-2'>
                                        <div className='w-[50%]'>
                                            <div>
                                                <label className='font-semibold'> Select Sub Category</label>
                                                <div>
                                                    <select onChange={(e) => getsubSubcategory(e.target.value)} name="subCategory" id="" className='w-full text-sm  border-2 shadow-sm border-gray-300 h-[40px] p-2 rounded-sm mb-5'>
                                                        <option value="">Select Sub Category</option>
                                                        {
                                                            subCatList.map((items, index) => <option key={index} value={items._id}> {items.subcategoryName} </option>)
                                                        }
                                                    </select>
                                                    <br />
                                                </div>
                                            </div>
                                        </div>
                                        <div className='w-[50%]'>
                                            <label className='font-semibold'> Select Sub SubCategory</label>
                                            <div>
                                                <select name="subSubcategory" id="" className='w-full text-sm  border-2 shadow-sm border-gray-300 h-[40px] p-2 rounded-sm mb-5'>
                                                    <option value="">Select Sub Sub Category</option>
                                                    {
                                                        subSubCatList.map((items, index) => <option key={index} value={items._id}> {items.subSubcategoryName} </option>)
                                                    }
                                                </select>
                                                <br />
                                            </div>
                                        </div>
                                    </div>

                                    <div className='flex justify-between items-center gap-2 w-[100%] m-2'>
                                        <div className='w-[50%]'>
                                            <label className='font-semibold'> Select color Category</label>
                                            <div>
                                                <select name="productColor[]" multiple id="" className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-4'>
                                                    <option>Select Category</option>
                                                    {
                                                        colorList.map((items, index) => {
                                                            return (
                                                                <option value={items._id} key={index}>
                                                                    {items.colorName}
                                                                </option>
                                                            )
                                                        })
                                                    }
                                                </select><br />
                                            </div>
                                        </div>
                                        <div className='w-[50%]'>
                                            <label className='font-semibold'> Select Material Category</label>
                                            <div>
                                                <select name="productMaterail[]" multiple id="" className='w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-4'>
                                                    <option>Select Category</option>
                                                    {
                                                        materialList.map((items, index) => {
                                                            return (
                                                                <option value={items._id} key={index}>
                                                                    {items.materialName}
                                                                </option>
                                                            )
                                                        })
                                                    }
                                                </select><br />
                                            </div>
                                        </div>
                                    </div>

                                    <div className='flex justify-between items-center gap-2 w-[100%] m-2'>
                                        <div className='w-[50%]'>
                                            <label className='font-semibold'> Is Top Rated</label>
                                            <div>
                                                <select name="productTopRated" id="" className='w-full text-sm  border-2 shadow-sm border-gray-300 h-[40px] p-2 rounded-sm mb-5'>
                                                    <option value="">Nothing Selected</option>
                                                    <option value="true">Yes</option>
                                                    <option value="false">No</option>
                                                </select>
                                                <br />
                                            </div>
                                        </div>
                                        <div className='w-[50%]'>
                                            <label className='font-semibold'>Is Best Selling</label>
                                            <div>
                                                <select name="productBestSelling" id="" className='w-full text-sm  border-2 shadow-sm border-gray-300 h-[40px] p-2 rounded-sm mb-5'>
                                                    <option value="">Nothing Selected</option>
                                                    <option value="true">Yes</option>
                                                    <option value="false">No</option>
                                                </select><br />
                                            </div>
                                        </div>
                                    </div>

                                    <div className='flex justify-between items-center gap-2 w-[100%] m-2'>
                                        <div className='w-[50%]'>
                                            <label className='font-semibold'> Is Upsell</label>
                                            <div>
                                                <select name="productUpsell" id="" className='w-full text-sm  border-2 shadow-sm border-gray-300 h-[40px] p-2 rounded-sm mb-5'>
                                                    <option value="">Nothing Selected</option>
                                                    <option value="true">Yes</option>
                                                    <option value="false">No</option>
                                                </select><br />
                                            </div>
                                        </div>
                                        <div className='w-[50%]'>
                                            <label className='font-semibold'> Select Product Type</label>
                                            <div>
                                                <select name="productType" id="" className='w-full text-sm  border-2 shadow-sm border-gray-300 h-[40px] p-2 rounded-sm mb-5'>
                                                    <option value="">Nothing Selected</option>
                                                    <option value="1">Featured</option>
                                                    <option value="2">New Arrival</option>
                                                    <option value="3">OnSale</option>
                                                </select><br />
                                            </div>
                                        </div>
                                    </div>

                                    <div className='flex justify-between items-center gap-2 w-[100%] m-2'>
                                        <div className='w-[50%]'>
                                            <label className='font-semibold'>Actual Price</label><br />
                                            <input type="number" name="productActualPrice" placeholder='Actual Price' className=' w-[100%] p-2 rounded border-1 border-slate-400 h-[40px] mb-4' />
                                        </div>
                                        <div className='w-[50%]'>
                                            <label className='font-semibold'>Total In Stocks</label><br />
                                            <input type="number" placeholder='Total In Stocks' name="productStocks" id="" className='text-sm w-full border-2 shadow-sm border-gray-300 h-[40px] p-2 rounded-sm mt-1' />
                                        </div>
                                    </div>
                                    <div className='flex justify-between items-center gap-2 w-[100%] m-2'>
                                        <div className='w-[50%]'>
                                            <label className='font-semibold'>Sale Price</label><br />
                                            <input type="number" placeholder='Sale Price' name="productSellPrice" id="" className='text-sm w-full border-2 shadow-sm border-gray-300 h-[40px] p-2 rounded-sm mb-5' />
                                        </div>
                                        <div className='w-[50%]'>
                                            <label className='font-semibold'>Order</label><br />
                                            <input type="number" placeholder='Order' name="productOrder" id="" className='text-sm w-full border-2 shadow-sm border-gray-300 h-[40px] p-2 rounded-sm mt-1' />
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className='my-4'>
                                <h1 className='font-bold'>Description</h1>
                                <textarea name="productDiscription" className='w-[100%] h-[250px] border-2' id="">
                                   
                                </textarea>
                            </div>
                            <button className='font-bold text-white bg-purple-600 p-2 rounded'>Create Product</button>
                        </form>
                    </div>
                </div>
            </div >
        </div>
    )
}

