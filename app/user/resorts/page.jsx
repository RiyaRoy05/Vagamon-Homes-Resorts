"use client";

import { useState } from "react";
import Link from "next/link";

const resortsData = [
  { id: 1, name: "Misty Hill Resort", location: "Vagamon", price: "₹4,500", image: "/resorts/resort1.png" },
  { id: 2, name: "Green Valley Resort", location: "Vagamon", price: "₹3,800", image: "/resorts/resort2.png" },
  { id: 3, name: "Cloud View Retreat", location: "Vagamon", price: "₹5,200", image: "/resorts/resort3.png" },
  { id: 4, name: "Nature Bliss Resort", location: "Vagamon", price: "₹4,200", image: "/resorts/resort4.png" },
  { id: 5, name: "Hilltop Escape", location: "Vagamon", price: "₹6,000", image: "/resorts/resort5.png" },
  { id: 6, name: "Serene Valley Stay", location: "Vagamon", price: "₹3,500", image: "/resorts/resort6.png" },
  { id: 7, name: "Forest Edge Lodge", location: "Vagamon", price: "₹4,800", image: "/resorts/resort1.png" },
  { id: 8, name: "Skyline View Resort", location: "Vagamon", price: "₹5,500", image: "/resorts/resort2.png" },
  { id: 9, name: "Waterfall Retreat", location: "Vagamon", price: "₹6,200", image: "/resorts/resort3.png" },
  { id: 10, name: "Eco Jungle Camp", location: "Vagamon", price: "₹2,500", image: "/resorts/resort4.png" },
  { id: 11, name: "Peak Point Resort", location: "Vagamon", price: "₹7,000", image: "/resorts/resort5.png" },
  { id: 12, name: "Valley Dream Resort", location: "Vagamon", price: "₹4,000", image: "/resorts/resort6.png" },
];

export default function UserResorts() {
  const [wishlist, setWishlist] = useState([]);

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((item) => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Hotel & Resort Booking</h1>
        <p className="text-gray-600 mt-2">Find the perfect stay for your Vagamon trip.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
        {resortsData.map((resort) => (
          <div key={resort.id} className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all group">
            <div className="relative h-80">
              <img src={resort.image} alt={resort.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <button 
                onClick={() => toggleWishlist(resort.id)}
                className={`absolute top-6 right-6 p-4 rounded-2xl shadow-lg transition-all ${
                  wishlist.includes(resort.id) ? "bg-red-500 text-white" : "bg-white/90 text-gray-600 hover:bg-white"
                }`}
              >
                {wishlist.includes(resort.id) ? "❤️ Saved" : "🤍 Save"}
              </button>
              <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur px-4 py-2 rounded-xl font-bold text-green-700 shadow-sm">
                {resort.price} / night
              </div>
            </div>
            <div className="p-8">
              <h3 className="text-2xl font-bold text-gray-900">{resort.name}</h3>
              <p className="text-gray-500 flex items-center gap-1 mt-2">
                📍 {resort.location}, Vagamon
              </p>
              <div className="mt-8 flex gap-4">
                <button className="flex-1 bg-green-700 hover:bg-green-800 text-white py-4 rounded-2xl font-bold transition-all shadow-lg shadow-green-100">
                  Book Now
                </button>
                <Link href={`/resorts/${resort.id}`} className="px-6 py-4 bg-gray-50 hover:bg-gray-100 text-gray-900 rounded-2xl font-bold transition-all">
                  Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
