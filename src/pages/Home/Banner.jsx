import React from "react";
import { Carousel } from "react-responsive-carousel";
import "react-responsive-carousel/lib/styles/carousel.min.css";

export default function Banner() {
 const slides = [
    {
      image: "pic4.jpg",
      title: "Trendy Women's Jackets",
      subtitle: "Explore our latest collection of winter and casual jackets for women.",
    },
    {
      image: "mencollection.jpg",
      title: "Men's Casual Wear",
      subtitle: "Comfortable and stylish t-shirts, jackets, and slim-fit clothing.",
    },
    {
      image: "luxuryjewelry.jpg",
      title: "Luxury Jewelry",
      subtitle: "Discover elegant rings, bracelets, and earrings to match your style.",
    },
    {
      image: "electronic.jpeg",
      title: "Electronics & Gadgets",
      subtitle: "High-quality SSDs, monitors, and accessories for your tech lifestyle.",
    },
  ];

  return (
    <Carousel
      autoPlay
      infiniteLoop
      showThumbs={false}
      showStatus={false}
      interval={3000}
      swipeable
      emulateTouch
      className="px-2"
    >
      {slides.map((item, index) => (
        <div key={index} className="relative">
          <img
            src={item.image}
            alt={item.title}
            className="h-[90vh] object-cover brightness-60 rounded-lg"
          />
          <div className="absolute inset-0 flex flex-col justify-center items-center text-center px-4">
            <h2 className="text-white text-4xl md:text-5xl font-bold mb-3 drop-shadow-lg">
              {item.title}
            </h2>
            <p className="text-white text-lg md:text-xl mb-5 drop-shadow-md">
              {item.subtitle}
            </p>
            <button className="bg-amber-500 hover:bg-white hover:text-amber-500 text-white font-semibold py-3 px-8 rounded-md ">
             <a href="/all-products">Shop Now</a>
            </button>
          </div>
        </div>
      ))}
    </Carousel>
  );
}
