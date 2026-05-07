"use client";

import Link from "next/link";

export default function UserWishlist() {
  // Static demonstration of wishlist
  const wishlistItems = [
    { id: 1, title: "Hill View Villa", type: "Real Estate", image: "/realestate/re1.png" },
    { id: 2, title: "The Pine Resort", type: "Resort", image: "/hero/hero1.jpg" },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-10">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-gray-900">Your Wishlist</h1>
        <p className="text-gray-600 mt-2">Saved properties and resorts for quick access.</p>
      </div>

      {wishlistItems.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {wishlistItems.map((item) => (
            <div key={item.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden group">
              <div className="relative h-48">
                <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                <span className="absolute top-4 left-4 bg-white/90 px-3 py-1 rounded-lg text-xs font-bold text-green-700 shadow-sm uppercase">
                  {item.type}
                </span>
                <button className="absolute top-4 right-4 text-red-500 bg-white/90 p-2 rounded-full shadow hover:bg-white">
                  ❤️
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-lg font-bold text-gray-900">{item.title}</h3>
                <div className="mt-4 flex justify-between items-center">
                  <Link 
                    href={item.type === "Real Estate" ? `/user/real-estate` : `/user/resorts`} 
                    className="text-sm font-bold text-green-700 hover:underline"
                  >
                    View Details
                  </Link>
                  <button className="text-xs text-gray-400 hover:text-red-500 transition-colors">
                    Remove
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div className="bg-white rounded-3xl p-16 text-center border-2 border-dashed border-gray-200">
          <div className="text-6xl mb-4">🏠</div>
          <h2 className="text-xl font-bold text-gray-900">Your wishlist is empty</h2>
          <p className="text-gray-500 mt-2 mb-8">Start exploring and save items you like!</p>
          <Link href="/user/real-estate" className="bg-green-700 text-white px-8 py-3 rounded-xl font-bold hover:bg-green-800 transition-all">
            Explore Properties
          </Link>
        </div>
      )}
    </div>
  );
}
