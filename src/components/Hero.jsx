import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import hero1 from "../assets/heroimage.jpg";
import hero2 from "../assets/villas.jpg";
import hero3 from "../assets/penthouse.jpg";

import { FaBed, FaBath, FaCar } from "react-icons/fa";
import { MdSquareFoot } from "react-icons/md";
import { FiMapPin, FiSearch } from "react-icons/fi";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";

function PropertyCard({ price, title, address, beds, baths, parking, size }) {
  const brand = "#1447e6";

  return (
    <div className="w-[92%] max-w-[460px] rounded-[2px] border border-white/20 bg-white/95 p-5 shadow-2xl backdrop-blur-sm sm:p-7 lg:p-8">
      <div className="mb-3 flex flex-wrap items-center gap-3">
        <span className="rounded-[2px] bg-green-600 px-3 py-2 text-[11px] font-semibold uppercase tracking-wide text-white sm:px-4">
          For Rent
        </span>

        <span className="text-base font-bold sm:text-lg" style={{ color: brand }}>
          {price} <span className="text-sm font-medium text-slate-500">/month</span>
        </span>
      </div>

      <h2 className="text-lg font-bold leading-tight text-slate-900 sm:text-2xl">
        {title}
      </h2>

      <p className="mt-2 flex items-center gap-2 text-sm text-slate-500 sm:text-base">
        <FiMapPin className="shrink-0" />
        {address}
      </p>

      <div className="mt-5 grid grid-cols-2 gap-3 text-sm text-slate-600 sm:text-base">
        <div className="flex items-center gap-2 rounded-[2px] bg-slate-50 px-3 py-3">
          <MdSquareFoot className="text-slate-700" />
          {size}
        </div>

        <div className="flex items-center gap-2 rounded-[2px] bg-slate-50 px-3 py-3">
          <FaCar className="text-slate-700" />
          {parking}
        </div>

        <div className="flex items-center gap-2 rounded-[2px] bg-slate-50 px-3 py-3">
          <FaBath className="text-slate-700" />
          {baths}
        </div>

        <div className="flex items-center gap-2 rounded-[2px] bg-slate-50 px-3 py-3">
          <FaBed className="text-slate-700" />
          {beds}
        </div>
      </div>
    </div>
  );
}

function Hero() {
  const brand = "#1447e6";
  const navigate = useNavigate();

  const [filters, setFilters] = useState({
    type: "Apartment",
    address: "Hodan",
    size: "",
    price: "",
  });

  const slides = [
    {
      img: hero1,
      price: "$289",
      title: "Single Family Rental House",
      address: "Hodan District, Mogadishu",
      beds: "04 bedroom",
      baths: "03 bathroom",
      parking: "Parking",
      size: "2,283 Sq Ft",
    },
    {
      img: hero2,
      price: "$420",
      title: "Luxury Villa for Rent",
      address: "Abdiaziz District, Mogadishu",
      beds: "05 bedroom",
      baths: "04 bathroom",
      parking: "Private Parking",
      size: "3,120 Sq Ft",
    },
    {
      img: hero3,
      price: "$190",
      title: "Modern Apartment Rental",
      address: "Wadajir District, Mogadishu",
      beds: "02 bedroom",
      baths: "02 bathroom",
      parking: "Parking",
      size: "1,180 Sq Ft",
    },
  ];

  const handleChange = (field, value) => {
    setFilters((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSearch = () => {
    const params = new URLSearchParams();

    if (filters.type) params.set("type", filters.type);
    if (filters.address) params.set("location", filters.address);
    if (filters.size) params.set("size", filters.size);
    if (filters.price) params.set("price", filters.price);

    navigate(`/rentals?${params.toString()}`);
  };

  return (
    <section className="w-full">
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{ delay: 4500 }}
        loop
        className="h-[520px] w-full sm:h-[620px] lg:h-[820px]"
      >
        {slides.map((slide, index) => (
          <SwiperSlide key={index}>
            <div className="relative h-full w-full">
              <img
                src={slide.img}
                alt={slide.title}
                className="absolute inset-0 h-full w-full object-cover"
              />

              <div className="absolute inset-0 bg-gradient-to-r from-black/55 via-black/30 to-black/20" />

              <div className="absolute left-[4%] top-1/2 -translate-y-1/2 sm:left-[7%] lg:left-[8%]">
                <PropertyCard
                  price={slide.price}
                  title={slide.title}
                  address={slide.address}
                  beds={slide.beds}
                  baths={slide.baths}
                  parking={slide.parking}
                  size={slide.size}
                />
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      <div
        className="w-full px-4 py-5 sm:px-6 lg:px-8"
        style={{ backgroundColor: brand }}
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-3 rounded-[2px] bg-white/10 p-3 backdrop-blur-sm sm:grid-cols-2 lg:grid-cols-5">
          <select
            value={filters.type}
            onChange={(e) => handleChange("type", e.target.value)}
            className="w-full cursor-pointer rounded-[2px] border border-white/15 bg-white/10 px-4 py-3 text-sm font-medium text-white outline-none"
          >
            <option className="text-slate-900">Apartment</option>
            <option className="text-slate-900">Villa</option>
            <option className="text-slate-900">Townhouse</option>
            <option className="text-slate-900">Penthouse</option>
            <option className="text-slate-900">Homestay</option>
          </select>

          <select
            value={filters.address}
            onChange={(e) => handleChange("address", e.target.value)}
            className="w-full cursor-pointer rounded-[2px] border border-white/15 bg-white/10 px-4 py-3 text-sm font-medium text-white outline-none"
          >
            <option className="text-slate-900">Hodan</option>
            <option className="text-slate-900">Wadajir</option>
            <option className="text-slate-900">Abdiaziz</option>
            <option className="text-slate-900">Shangani</option>
            <option className="text-slate-900">Kaxda</option>
          </select>

          <select
            value={filters.size}
            onChange={(e) => handleChange("size", e.target.value)}
            className="w-full cursor-pointer rounded-[2px] border border-white/15 bg-white/10 px-4 py-3 text-sm font-medium text-white outline-none"
          >
            <option className="text-slate-900" value="">
              Size [10 - 100] SqFt
            </option>
            <option className="text-slate-900" value="small">
              Small
            </option>
            <option className="text-slate-900" value="medium">
              Medium
            </option>
            <option className="text-slate-900" value="large">
              Large
            </option>
          </select>

          <select
            value={filters.price}
            onChange={(e) => handleChange("price", e.target.value)}
            className="w-full cursor-pointer rounded-[2px] border border-white/15 bg-white/10 px-4 py-3 text-sm font-medium text-white outline-none"
          >
            <option className="text-slate-900" value="">
              Price [10 - 100] $
            </option>
            <option className="text-slate-900" value="0-500">
              $0 - $500
            </option>
            <option className="text-slate-900" value="500-1000">
              $500 - $1000
            </option>
            <option className="text-slate-900" value="1000-2000">
              $1000 - $2000
            </option>
            <option className="text-slate-900" value="2000+">
              $2000+
            </option>
          </select>

          <button
            type="button"
            onClick={handleSearch}
            className="inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-[2px] bg-white px-6 py-3 text-sm font-semibold text-slate-900 transition hover:opacity-95"
          >
            <FiSearch />
            Search
          </button>
        </div>
      </div>
    </section>
  );
}

export default Hero;