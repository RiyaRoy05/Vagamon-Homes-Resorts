"use client";

import { useState } from "react";
import Link from "next/link";

const realEstateData = [
  { id: 1, title: "Hill View Villa", location: "Vagamon Heights", price: "75 Lakhs", image: "/realestate/re1.png" },
  { id: 2, title: "Green Valley Land", location: "Upper Vagamon", price: "25 Lakhs", image: "/realestate/re2.png" },
  { id: 3, title: "Mist Haven Cottage", location: "Tea Gardens", price: "1.2 Cr", image: "/realestate/re3.png" },
  { id: 4, title: "Mountain Side Property", location: "Vagamon", price: "40 Lakhs", image: "/realestate/re4.png" },
  { id: 5, title: "Tea Estate View Land", location: "Vagamon", price: "60 Lakhs", image: "/realestate/re5.png" },
  { id: 6, title: "Premium Residential Plot", location: "Vagamon", price: "35 Lakhs", image: "/realestate/re6.png" },
  { id: 7, title: "Pine Valley Acres", location: "Vagamon", price: "90 Lakhs", image: "/realestate/re1.png" },
  { id: 8, title: "Sunset Hill Plot", location: "Vagamon", price: "55 Lakhs", image: "/realestate/re2.png" },
  { id: 9, title: "Mist Haven Land", location: "Vagamon", price: "45 Lakhs", image: "/realestate/re3.png" },
  { id: 10, title: "Eco Forest Land", location: "Vagamon", price: "30 Lakhs", image: "/realestate/re4.png" },
  { id: 11, title: "Orchard View Estate", location: "Vagamon", price: "1.5 Cr", image: "/realestate/re5.png" },
  { id: 12, title: "Highland Meadows", location: "Vagamon", price: "70 Lakhs", image: "/realestate/re6.png" },
];

export default function UserRealEstate() {
  const [wishlist, setWishlist] = useState([]);
  const [reviews, setReviews] = useState([
    { id: 1, user: "John", rating: 5, comment: "Amazing property, great view!" },
    { id: 2, user: "Alice", rating: 4, comment: "Good location but a bit far from the main town." },
  ]);
  const [newReview, setNewReview] = useState("");

  const toggleWishlist = (id) => {
    if (wishlist.includes(id)) {
      setWishlist(wishlist.filter((item) => item !== id));
    } else {
      setWishlist([...wishlist, id]);
    }
  };

  const handleAddReview = (e) => {
    e.preventDefault();
    if (!newReview.trim()) return;
    const review = {
      id: Date.now(),
      user: "You",
      rating: 5,
      comment: newReview,
    };
    setReviews([review, ...reviews]);
    setNewReview("");
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-10 space-y-16">
      
      {/* Property List Section */}
      <section>
        <div className="mb-10">
          <h1 className="text-3xl font-bold text-gray-900">Premium Properties</h1>
          <p className="text-gray-600 mt-2">Discover your dream home in the hills of Vagamon.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {realEstateData.map((property) => (
            <div key={property.id} className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-lg transition-all group">
              <div className="relative h-64">
                <img src={property.image} alt={property.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                <button 
                  onClick={() => toggleWishlist(property.id)}
                  className={`absolute top-4 right-4 p-3 rounded-full shadow-md transition-all ${
                    wishlist.includes(property.id) ? "bg-red-500 text-white" : "bg-white/80 text-gray-600 hover:bg-white"
                  }`}
                >
                  {wishlist.includes(property.id) ? "❤️" : "🤍"}
                </button>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-gray-900">{property.title}</h3>
                <p className="text-sm text-gray-500 flex items-center gap-1 mt-1">
                  📍 {property.location}
                </p>
                <div className="mt-6 flex items-center justify-between">
                  <span className="text-2xl font-extrabold text-green-700">{property.price}</span>
                  <Link href={`/real-estate/${property.id}`} className="text-sm font-bold text-gray-900 hover:underline">
                    View Details →
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Reviews Section */}
      <section className="bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-gray-100">
        <h2 className="text-2xl font-bold text-gray-900 mb-8">Community Reviews</h2>
        
        <form onSubmit={handleAddReview} className="mb-12">
          <label className="block text-sm font-semibold text-gray-700 mb-3">Add your review</label>
          <div className="flex flex-col md:flex-row gap-4">
            <textarea 
              value={newReview}
              onChange={(e) => setNewReview(e.target.value)}
              placeholder="Tell us about your experience..."
              className="flex-1 p-4 bg-gray-50 border border-gray-200 rounded-2xl outline-none focus:ring-2 focus:ring-green-500 transition-all resize-none"
              rows="3"
            />
            <button type="submit" className="bg-green-700 hover:bg-green-800 text-white px-8 py-4 rounded-2xl font-bold h-fit transition-all self-end">
              Post Review
            </button>
          </div>
        </form>

        <div className="space-y-6">
          {reviews.map((review) => (
            <div key={review.id} className="p-6 bg-gray-50 rounded-2xl border border-gray-100">
              <div className="flex items-center justify-between mb-3">
                <span className="font-bold text-gray-900 flex items-center gap-2">
                  <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center text-xs text-green-700">
                    {review.user[0]}
                  </div>
                  {review.user}
                </span>
                <span className="text-yellow-500">{"★".repeat(review.rating)}</span>
              </div>
              <p className="text-gray-600 leading-relaxed italic">"{review.comment}"</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
