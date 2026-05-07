"use client";

import { useState } from "react";

export default function RealEstateManagement() {
  const [properties, setProperties] = useState([
    { id: 1, title: "Hill View Villa", location: "Vagamon Heights", type: "Villa", price: "75 Lakhs" },
    { id: 2, title: "Green Valley Plot", location: "Upper Vagamon", type: "Land", price: "25 Lakhs" },
    { id: 3, title: "Mist Haven Cottage", location: "Tea Gardens", type: "Cottage", price: "1.2 Cr" },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Real Estate Management</h1>
        <button className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg font-medium transition-all shadow-sm">
          + Add New Property
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Property Title</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Location</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Type</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Price</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {properties.map((property) => (
              <tr key={property.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm font-bold text-gray-900">{property.title}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{property.location}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{property.type}</td>
                <td className="px-6 py-4 text-sm font-semibold text-green-700">{property.price}</td>
                <td className="px-6 py-4 text-sm">
                  <div className="flex gap-3">
                    <button className="text-blue-600 hover:underline font-medium">Edit</button>
                    <button className="text-red-600 hover:underline font-medium">Delete</button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
