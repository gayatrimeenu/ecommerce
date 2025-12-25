"use client"
import HomeSlider from "./homeComponents/HomeSlider";
import Collection from "./homeComponents/Collection";
import Tranding from "./homeComponents/Tranding";
import Bestseller from "./homeComponents/Bestseller";
import PreFooter from "./homeComponents/PreFooter";
import Testimonial from "./homeComponents/Testimonial";
import BeforeFooter from "./homeComponents/BeforeFooter";
import { useEffect, useState } from "react";
import Feature from "./homeComponents/Feature";
import axios from "axios";

export default function Home() {
  let [sliderStatic, setSliderStatic] = useState("")
  let [sliderData, setSliderData] = useState([])

  let [categoryStatic, setCategoryStatic] = useState("")
  let [categoryData, setCategoryData] = useState([])

  let [productType, setProductType] = useState(1)
  let [productImagePath, setProductImagePath] = useState("")
  let [productDetail, setProductDetail] = useState([])
  let [bestSellerDetail, setBestSellerDetail] = useState([])
  let [productBestSelling, setProductBestSelling] = useState("true")

  let apiBaseUrl = process.env.NEXT_PUBLIC_APIBASEURL;

  let sliderView = () => {
    axios.get(`${apiBaseUrl}home/slider`)
      .then((res) => res.data)
      .then((finalRes) => {
        // console.log(finalRes)
        setSliderStatic(finalRes.staticPath)
        setSliderData(finalRes.data)
      })
  }

  let categoryView = () => {
    axios.get(`${apiBaseUrl}home/category`)
      .then((res) => res.data)
      .then((finalRes) => {
        // console.log(finalRes)
        setCategoryStatic(finalRes.staticPath)
        setCategoryData(finalRes.data)
      })
  }

  let getProduct = () => {
    axios.get(`${apiBaseUrl}home/home-product`, {
      params: {
        productType
      }
    })
      .then((res) => res.data)
      .then((finalRes) => {
        // console.log(finalRes)
        setProductImagePath(finalRes.staticPath)
        setProductDetail(finalRes.data || [])
      })
      .catch((error) => {
        console.error('Error fetching products:', error)
        setProductDetail([])
      })
  }


  let getBestSeller = () => {
    axios.get(`${apiBaseUrl}home/best-selling`, {
      params: {
        productBestSelling: productBestSelling
      }
    })
      .then((res) => res.data)
      .then((finalRes) => {
        // console.log(finalRes)
        setBestSellerDetail(finalRes.data)
      })
      .catch((error) => {
        console.error('Error fetching bestselling products:', error)
        setBestSellerDetail()
      })
  }



  useEffect(() => {
    sliderView();
    categoryView();
    getProduct();
    getBestSeller();
  }, [productType, productBestSelling]);


  return (
    <>
      <HomeSlider sliderData={sliderData} sliderStatic={sliderStatic} />
      <Collection categoryData={categoryData} categoryStatic={categoryStatic} />
      <hr className='border-gray-400' />
      <Feature productImagePath={productImagePath} productDetail={productDetail} productType={productType} setProductType={setProductType} />
      <Tranding />
      <Bestseller bestSellerDetail={bestSellerDetail} productImagePath={productImagePath} productBestSelling={productBestSelling} setProductBestSelling={setProductBestSelling} />
      <PreFooter />
      <Testimonial />
      <BeforeFooter />

    </>
  );
}
