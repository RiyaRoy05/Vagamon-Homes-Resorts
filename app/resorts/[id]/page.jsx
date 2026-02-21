"use client";

import { useParams } from "next/navigation";

const resortData = [
  {
    id: "1",
    title: "Misty Hill Resort",
    location: "Vagamon",
    price: "₹4,500 / night",
    description:
      "Misty Hill Resort offers a peaceful stay surrounded by hills, mist, and greenery. Ideal for families, couples, and nature lovers.",
    images: [
      "/resorts/resort1.png",
      "/resorts/resort2.png",
      "/resorts/resort3.png",
    ],
    amenities: [
      "Mountain view rooms",
      "Free parking",
      "24/7 hot water",
      "Bonfire (on request)",
    ],
    food: {
      type: "Veg & Non-Veg",
      meals: ["Breakfast", "Lunch", "Dinner"],
      special: "Traditional Kerala cuisine available",
    },
  },
  {
    id: "2",
    title: "Green Valley Resort",
    location: "Vagamon",
    price: "₹3,800 / night",
    description:
      "Green Valley Resort is located in the heart of Vagamon, offering scenic views and comfortable accommodation.",
    images: [
      "/resorts/resort2.png",
      "/resorts/resort1.png",
      "/resorts/resort3.png",
    ],
    amenities: [
      "Valley view",
      "Restaurant",
      "Room service",
      "Family friendly",
    ],
    food: {
      type: "Veg Only",
      meals: ["Breakfast", "Dinner"],
      special: "Home-style vegetarian meals",
    },
  },
];

export default function ResortDetailPage() {
  const { id } = useParams();
  const resort = resortData.find((item) => item.id === id);

  if (!resort) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Resort not found</p>
      </div>
    );
  }

  return (
    <main className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            {resort.title}
          </h1>
          <p className="mt-2 text-gray-600">{resort.location}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {resort.images.map((img, index) => (
            <div key={index} className="h-64 overflow-hidden rounded-lg">
              <img
                src={img}
                alt={resort.title}
                className="w-full h-full object-cover hover:scale-105 transition duration-300"
              />
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          <div className="md:col-span-2">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Resort Details
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {resort.description}
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
              Amenities
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              {resort.amenities.map((item, index) => (
                <li key={index}>{item}</li>
              ))}
            </ul>

            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
              Food & Dining
            </h3>
            <div className="bg-white rounded-lg shadow p-5">
              <p className="text-gray-700">
                <strong>Food Type:</strong> {resort.food.type}
              </p>
              <p className="text-gray-700 mt-1">
                <strong>Meals Included:</strong>{" "}
                {resort.food.meals.join(", ")}
              </p>
              <p className="text-gray-700 mt-1">
                <strong>Special:</strong> {resort.food.special}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-lg shadow p-6 h-fit">
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Price
            </h3>
            <p className="text-2xl font-bold text-green-700 mb-4">
              {resort.price}
            </p>

            <p className="text-gray-600 mb-5">
              Contact us on WhatsApp for availability and booking.
            </p>

            <a
              href="https://wa.me/919999999999"
              target="_blank"
              className="block text-center bg-green-700 hover:bg-green-800 text-white py-3 rounded-md font-medium transition"
            >
              Book on WhatsApp
            </a>
          </div>

        </div>
      </div>
    </main>
  );
}
