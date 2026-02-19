"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

const images = [
  "/hero/hero1.jpg",
  "/hero/hero2.jpg",
  "/hero/hero3.jpg",
];

export default function HeroSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4500);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative w-full h-[80vh] overflow-hidden">
      
      {/* Slider */}
      <div
        className="flex h-full transition-transform duration-700 ease-in-out"
        style={{ transform: `translateX(-${current * 100}%)` }}
      >
        {images.map((img, index) => (
          <div key={index} className="relative min-w-full h-full">
            <Image
              src={img}
              alt="Vagamon Homes and Resorts"
              fill
              className="object-cover"
              priority={index === 0}
            />
          </div>
        ))}
      </div>

      {/* Overlay */}
      <div className="absolute inset-0 bg-black/50 flex items-center">
        <div className="max-w-7xl mx-auto px-6 text-white">
          <h1 className="text-3xl md:text-5xl font-bold leading-tight">
            Discover Homes & Resorts <br />
            in <span className="text-green-400">Vagamon</span>
          </h1>

          <p className="mt-4 max-w-xl text-gray-200 text-base md:text-lg">
            Explore premium resorts and real estate properties surrounded by
            nature, hills, and calm living.
          </p>

          <div className="mt-6 flex gap-4 flex-wrap">
            <Link
              href="/resorts"
              className="bg-green-600 hover:bg-green-700 text-white px-6 py-3 rounded-md font-medium transition"
            >
              View Resorts
            </Link>

            <Link
              href="/real-estate"
              className="bg-white text-green-700 hover:bg-gray-100 px-6 py-3 rounded-md font-medium transition"
            >
              View Real Estate
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
