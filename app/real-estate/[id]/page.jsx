"use client";

import { useParams } from "next/navigation";

const realEstateData = [
  {
    id: "1",
    title: "Hill View Villa",
    location: "Vagamon",
    description:
      "A beautiful hill view villa located in the serene surroundings of Vagamon. Ideal for peaceful living and long-term investment.",
    images: [
      "/realestate/re1.png",
      "/realestate/re2.png",
      "/realestate/re3.png",
    ],
    features: [
      "Hill view location",
      "Good road access",
      "Water availability",
      "Calm & peaceful area",
    ],
  },
  {
    id: "2",
    title: "Green Valley Land",
    location: "Vagamon",
    description:
      "Premium land suitable for residential or investment purposes, surrounded by greenery and nature.",
    images: [
      "/realestate/re2.png",
      "/realestate/re1.png",
      "/realestate/re3.png",
    ],
    features: [
      "Clear land documents",
      "Electricity nearby",
      "Ideal for villa projects",
      "Investment friendly",
    ],
  },
];

export default function RealEstateDetailPage() {
  const { id } = useParams();
  const property = realEstateData.find((item) => item.id === id);

  if (!property) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-gray-600">Property not found</p>
      </div>
    );
  }

  return (
    <main className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Title */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            {property.title}
          </h1>
          <p className="mt-2 text-gray-600">{property.location}</p>
        </div>

        {/* Images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
          {property.images.map((img, index) => (
            <div key={index} className="h-64 overflow-hidden rounded-lg">
              <img
                src={img}
                alt={property.title}
                className="w-full h-full object-cover hover:scale-105 transition duration-300"
              />
            </div>
          ))}
        </div>

        {/* Details */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          {/* Description */}
          <div className="md:col-span-2">
            <h2 className="text-2xl font-semibold text-gray-900 mb-4">
              Property Details
            </h2>
            <p className="text-gray-700 leading-relaxed">
              {property.description}
            </p>

            <h3 className="text-xl font-semibold text-gray-900 mt-6 mb-3">
              Key Features
            </h3>
            <ul className="list-disc list-inside space-y-2 text-gray-700">
              {property.features.map((feature, index) => (
                <li key={index}>{feature}</li>
              ))}
            </ul>
          </div>

          {/* Contact Box */}
          <div className="bg-white rounded-lg shadow p-6 h-fit">
            <h3 className="text-xl font-semibold text-gray-900 mb-3">
              Interested in this property?
            </h3>
            <p className="text-gray-600 mb-5">
              Contact us directly on WhatsApp for more details and site visit.
            </p>

            <a
              href="https://wa.me/919999999999"
              target="_blank"
              className="block text-center bg-green-700 hover:bg-green-800 text-white py-3 rounded-md font-medium transition"
            >
              Contact on WhatsApp
            </a>
          </div>

        </div>
      </div>
    </main>
  );
}
