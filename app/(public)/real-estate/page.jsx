"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

const realEstateList = [
  { id: 1, title: "Hill View Villa", location: "Vagamon", image: "/realestate/re1.png" },
  { id: 2, title: "Green Valley Land", location: "Vagamon", image: "/realestate/re2.png" },
  { id: 3, title: "Luxury Cottage Plot", location: "Vagamon", image: "/realestate/re3.png" },
  { id: 4, title: "Mountain Side Property", location: "Vagamon", image: "/realestate/re4.png" },
  { id: 5, title: "Tea Estate View Land", location: "Vagamon", image: "/realestate/re5.png" },
  { id: 6, title: "Premium Residential Plot", location: "Vagamon", image: "/realestate/re6.png" },
  { id: 7, title: "Pine Valley Acres", location: "Vagamon", image: "/realestate/re1.png" },
  { id: 8, title: "Sunset Hill Plot", location: "Vagamon", image: "/realestate/re2.png" },
  { id: 9, title: "Mist Haven Land", location: "Vagamon", image: "/realestate/re3.png" },
  { id: 10, title: "Eco Forest Land", location: "Vagamon", image: "/realestate/re4.png" },
  { id: 11, title: "Orchard View Estate", location: "Vagamon", image: "/realestate/re5.png" },
  { id: 12, title: "Highland Meadows", location: "Vagamon", image: "/realestate/re6.png" },
];

export default function RealEstatePage() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const user = localStorage.getItem("vagamon_user");
    setIsLoggedIn(!!user);
  }, []);

  const displayItems = isLoggedIn ? realEstateList : realEstateList.slice(0, 10);

  return (
    <main className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Page Heading */}
        <div className="mb-10 text-center md:text-left">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 tracking-tight">
            Real Estate in <span className="text-green-700">Vagamon</span>
          </h1>
          <p className="mt-4 text-gray-600 max-w-2xl">
            Explore premium land, villas, and property investment opportunities. 
            {!isLoggedIn && <span className="block mt-2 font-semibold text-green-700">Viewing first 10 listings. Login to see all 40+ properties.</span>}
          </p>
        </div>

        {/* Cards Grid */}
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
                  href={`/real-estate/${item.id}`}
                  className="inline-block mt-6 w-full text-center py-2.5 bg-green-50 text-green-700 font-bold rounded-xl hover:bg-green-700 hover:text-white transition-all"
                >
                  View Details
                </Link>
              </div>
            </div>
          ))}
        </div>

        {!isLoggedIn && (
          <div className="mt-16 bg-white p-10 rounded-3xl text-center shadow-sm border border-green-100 max-w-3xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900">Want to see more?</h2>
            <p className="text-gray-600 mt-3 mb-8">
              We have over 40 exclusive properties in Vagamon. Login to your account to browse our full collection and save your favorites.
            </p>
            <Link
              href="/login"
              className="bg-green-700 hover:bg-green-800 text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-green-100"
            >
              Login to View All
            </Link>
          </div>
        )}

      </div>
    </main>
  );
}
