"use client"; // Swiper uses hooks and runs on the client

import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import "swiper/css";
import "swiper/css/pagination";
import "swiper/css/navigation";
import { Pagination, Navigation } from "swiper/modules";

import PopularCategoryCard from "./Popular_CategoryCard";

// Images moved to public/
const cards = [
    { img: "/pizza1.png", name: "Cheese Pizza", category: "Napoli", price: "$10.99" },
    { img: "/pizza2.png", name: "Pepperoni Pizza", category: "Napoli", price: "$13.99" },
    { img: "/pizza3.png", name: "Vegetarian Pizza", category: "Cosa di Mario", price: "$12.99" },
    { img: "/pizza4.png", name: "Mediterranean Pizza", category: "Milano", price: "$15.99" },

    { img: "/pizza1.png", name: "Cheese Pizza", category: "Napoli", price: "$10.99" },
    { img: "/pizza2.png", name: "Pepperoni Pizza", category: "Napoli", price: "$13.99" },
    { img: "/pizza3.png", name: "Vegetarian Pizza", category: "Cosa di Mario", price: "$12.99" },
    { img: "/pizza4.png", name: "Mediterranean Pizza", category: "Milano", price: "$15.99" },
];

export default function PopularCardsCarousel() {
    return (
        <div className="w-full flex justify-center my-16">
            <div className="max-w-[1300px] w-full relative">
                <Swiper
                    slidesPerView="auto"
                    spaceBetween={80}
                    loop={true}
                    navigation={true}
                    pagination={{ clickable: true }}
                    modules={[Pagination, Navigation]}
                    className="pb-16 h-[300px]"
                >
                    {cards.map((card, i) => (
                        <SwiperSlide
                            key={i}
                            style={{ width: "250px", paddingLeft: "13px" }}
                            className="flex justify-center"
                        >
                            <PopularCategoryCard {...card} />
                        </SwiperSlide>
                    ))}
                </Swiper>
            </div>
        </div>
    );
}
