"use client";

import { useState } from "react";

export default function ResortManagement() {
  const [resorts, setResorts] = useState([
    { 
      id: 1, 
      name: "The Pine Resort", 
      location: "Pine Valley", 
      food: "Breakfast Included (Continental & Kerala style)", 
      price: "₹4500 / night" 
    },
    { 
      id: 2, 
      name: "Misty Mountains", 
      location: "Kurisumala", 
      food: "All meals included (Buffet)", 
      price: "₹6500 / night" 
    },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900">Resort Management</h1>
        <button className="bg-green-700 hover:bg-green-800 text-white px-4 py-2 rounded-lg font-medium transition-all shadow-sm">
          + Add New Resort
        </button>
      </div>

      <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b border-gray-200">
            <tr>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Resort Name</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Location</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Food Details</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Price</th>
              <th className="px-6 py-4 text-sm font-semibold text-gray-600">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {resorts.map((resort) => (
              <tr key={resort.id} className="hover:bg-gray-50 transition-colors">
                <td className="px-6 py-4 text-sm font-bold text-gray-900">{resort.name}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{resort.location}</td>
                <td className="px-6 py-4 text-sm text-gray-600 italic">"{resort.food}"</td>
                <td className="px-6 py-4 text-sm font-semibold text-green-700">{resort.price}</td>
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
