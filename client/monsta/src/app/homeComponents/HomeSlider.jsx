"use client"
import React from 'react'
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";

export default function HomeSlider({ sliderData, sliderStatic }) {
    let settings = {
        dots: true,
        infinite: true,
        speed: 500,
        slidesToShow: 1,
        slidesToScroll: 1,
        autoplaySpeed: 3000,
    };


    return (

        <div className='overflow-hidden'>
            <Slider {...settings}>
                {
                    sliderData.map((items, index) => {
                        return (
                            <div className='w-full' key={index}>
                                <img
                                    src={sliderStatic + items.sliderImage}
                                    alt="background"
                                    className='object-cover'
                                />
                            </div>
                        )
                    })
                }
            </Slider>
        </div>

    )
}

