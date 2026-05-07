"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const resortList = [
  { id: 1, title: "Misty Hill Resort", location: "Vagamon", image: "/resorts/resort1.png" },
  { id: 2, title: "Green Valley Resort", location: "Vagamon", image: "/resorts/resort2.png" },
  { id: 3, title: "Cloud View Retreat", location: "Vagamon", image: "/resorts/resort3.png" },
  { id: 4, title: "Nature Bliss Resort", location: "Vagamon", image: "/resorts/resort4.png" },
  { id: 5, title: "Hilltop Escape", location: "Vagamon", image: "/resorts/resort5.png" },
  { id: 6, title: "Serene Valley Stay", location: "Vagamon", image: "/resorts/resort6.png" },
  { id: 7, title: "Forest Edge Lodge", location: "Vagamon", image: "/resorts/resort1.png" },
  { id: 8, title: "Skyline View Resort", location: "Vagamon", image: "/resorts/resort2.png" },
  { id: 9, title: "Waterfall Retreat", location: "Vagamon", image: "/resorts/resort3.png" },
  { id: 10, title: "Eco Jungle Camp", location: "Vagamon", image: "/resorts/resort4.png" },
  { id: 11, title: "Peak Point Resort", location: "Vagamon", image: "/resorts/resort5.png" },
  { id: 12, title: "Valley Dream Resort", location: "Vagamon", image: "/resorts/resort6.png" },
];

export default function ResortPage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("vagamon_user");
    setIsLoggedIn(!!user);
  }, []);

  const displayItems = isLoggedIn ? resortList : resortList.slice(0, 10);

  return (
    <main className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Resorts in <span className="text-green-700">Vagamon</span>
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl">
            Discover premium resorts surrounded by nature and calm living.
            {!isLoggedIn && <span className="block mt-2 font-semibold text-green-700">Showing first 10 resorts. Login to explore all options.</span>}
          </p>
        </div>

        {/* Resort Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {displayItems.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all border border-gray-100 group"
            >
              <div className="h-48 overflow-hidden relative">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
                />
                <div className="absolute inset-0 bg-black/5 group-hover:bg-transparent transition-colors"></div>
              </div>

              <div className="p-5">
                <h3 className="text-lg font-bold text-gray-900 leading-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-500 mt-2 flex items-center gap-1">
                  📍 {item.location}
                </p>

                <Link
                  href={`/resorts/${item.id}`}
                  className="inline-block mt-6 w-full text-center py-2.5 bg-green-50 text-green-700 font-bold rounded-xl hover:bg-green-700 hover:text-white transition-all"
                >
                  View Resort
                </Link>
              </div>
            </div>
          ))}
        </div>

        {!isLoggedIn && (
          <div className="mt-16 bg-white p-10 rounded-3xl text-center shadow-sm border border-green-100 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900">Discover more stays</h2>
            <p className="text-gray-600 mt-3 mb-8">
              Login to access our full collection of premium resorts and get exclusive access to food menus and amenities details.
            </p>
            <Link
              href="/login"
              className="bg-green-700 hover:bg-green-800 text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-green-100"
            >
              Login to Explore More
            </Link>
          </div>
        )}

      </div>
    </main>
  );
}
