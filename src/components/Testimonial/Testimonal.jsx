import React from "react";
import Heading from "../Heading/Heading";
import { IoIosArrowBack, IoIosArrowForward } from "react-icons/io";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import Customer1 from "../../assets/customer1.jpg";
import Customer2 from "../../assets/customer2.jpg";
import Customer3 from "../../assets/customer3.jpg";
import Customer4 from "../../assets/customer4.jpg";
import Customer5 from "../../assets/customer5.jpg";
import { FaStar } from "react-icons/fa";

const Testimonial = () => {
  return (
    <div className="max-w-[1400px] mx-auto px-10 py-20 ">
      <Heading highlight="Customer" heading="Saying" />

      <div className="flex justify-end gap-x-3 py-5 mt-5">
        <button className="custom-prev bg-zinc-100 w-11 h-11 flex justify-center items-center rounded-lg text-2xl font-bold text-zinc-800 hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer">
          <IoIosArrowBack />
        </button>
        <button className="custom-next bg-zinc-100 w-11 h-11 flex justify-center items-center rounded-lg text-2xl font-bold text-zinc-800 hover:bg-gradient-to-b hover:from-orange-400 hover:to-orange-500 hover:text-white cursor-pointer">
          <IoIosArrowForward />
        </button>
      </div>

      <Swiper navigation={{
            nextEl: ".custom-next",
            prevEl: ".custom-prev",
          }} 
          loop={true}
          breakpoints={{
            640: { slidesPerView: 1, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 20 },
            1024: { slidesPerView: 3, spaceBetween: 20 },
          }}
           modules={[Navigation]} 
           className="mySwiper">
        {reviews.map((item) => {
          return ( 
            <SwiperSlide className="bg-zinc-100 p-8 rounded-xl">
              <div className="flex items-center gap-5">
                <div className="flex w-16 h-16 rounded-full bg-red-500 outline-2 outline-orange-500 outline-offset-4 overflow-hidden">
                  <img src={item.image} className="w-full h-full"/>
                </div>
                <div>
                  <h5 className="text-xl font-bold">{item.name}</h5>
                  <p className="text-zinc-600">{item.profession}</p>
                  <span className="flex text-yellow-400 mt-3 text-xl gap-1">  {Array.from({ length: item.rating }, (_, index) => (
                        <FaStar />
                      ))}</span>
                </div>
              </div>
              <div className="mt-6 min-h-[15vh]">
                <p className="text-zinc-600">
                 {item.para}
                </p>
              </div>
            </SwiperSlide>
          );
        })}
      </Swiper>
    </div>
  );
};

export default Testimonial;

const reviews = [
  {
    id: 1,
    name: "Emily Johnson",
    profession: "Food Blogger",
    rating: "3",
    para: "FreshBasket is my go-to store for all grocery needs. Their produce is always fresh, and the delivery is super fast. I love the user-friendly interface and variety of organic options!",
    image: Customer1,
  },
  {
    id: 2,
    name: "David Smith",
    profession: "Chef",
    rating: "4",
    para: "As a chef, quality ingredients are everything. FreshBasket consistently delivers the best vegetables, herbs, and pantry staples. Highly recommended!",
    image: Customer2,
  },
  {
    id: 3,
    name: "Alya Zahra",
    profession: "Model",
    rating: "3",
    para: "Shopping online with FreshBasket has saved me so much time. I trust them for my family's weekly groceries—always fresh, affordable, and reliable.",
    image: Customer3,
  },
  {
    id: 4,
    name: "Carlos Mendes",
    profession: "Fitness Coach",
    rating: "5",
    para: "I appreciate the selection of healthy foods and clean-label products. FreshBasket has been a great partner in my wellness journey!",
    image: Customer4,
  },
  {
    id: 5,
    name: "Natcha Phongchai",
    profession: "Nutritionist",
    rating: "3",
    para: "FreshBasket offers high-quality groceries at reasonable prices. Their organic section is impressive, and their customer service is top-notch.",
    image: Customer5,
  },
];
