"use client";
import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation } from "swiper/modules";
import CategoryCard from "../category/categoryCard";
import { customBusinessCategoryType } from "@/sanity/lib/customTypes/businessCategory";
import "swiper/css";
import "swiper/css/navigation";

type CategorySliderProps = {
    slideContent: customBusinessCategoryType[];
    className: string;
};

export default function CategorySlider({ slideContent, className }: CategorySliderProps) {
    return (
        <Swiper
            modules={[Navigation]}
            navigation
            loop={true}
            className={className}
            spaceBetween={20}
            breakpoints={{
                0: { slidesPerView: 2 }, // mobile
                640: { slidesPerView: 3 }, // tablets
                1024: { slidesPerView: 4 }, // desktops
            }}
        >
            {slideContent.map((slide) => (
                <SwiperSlide key={slide._id}>
                    <CategoryCard
                        slug={slide.slug}
                        image={slide.image}
                        title={slide.title}
                        businessCount={slide.businessCount}
                    />
                </SwiperSlide>
            ))}
        </Swiper>
    );
}
