"use client";

import { useState } from "react";

export default function UserProfile() {
  const [profile, setProfile] = useState({
    name: "John User",
    email: "user@gmail.com",
    phone: "+91 98765 43210",
  });
  const [isSaving, setIsSaving] = useState(false);
  const [msg, setMsg] = useState("");

  const handleUpdate = (e) => {
    e.preventDefault();
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setMsg("Profile updated successfully!");
      setTimeout(() => setMsg(""), 3000);
    }, 1000);
  };

  return (
    <div className="max-w-3xl mx-auto px-6 py-10">
      <div className="bg-white rounded-3xl shadow-sm border border-gray-100 overflow-hidden">
        <div className="bg-green-700 h-32 relative">
          <div className="absolute -bottom-12 left-12 w-24 h-24 bg-white rounded-3xl shadow-lg border-4 border-white flex items-center justify-center text-4xl font-bold text-green-700">
            {profile.name[0]}
          </div>
        </div>
        
        <div className="pt-16 p-12">
          <h1 className="text-3xl font-bold text-gray-900 mb-2">{profile.name}</h1>
          <p className="text-gray-500 mb-10 tracking-wide uppercase text-xs font-bold">Standard Account</p>

          <form onSubmit={handleUpdate} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Full Name</label>
                <input 
                  type="text" 
                  value={profile.name}
                  onChange={(e) => setProfile({...profile, name: e.target.value})}
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-green-500 transition-all"
                />
              </div>
              <div>
                <label className="block text-sm font-bold text-gray-700 mb-2">Email Address</label>
                <input 
                  type="email" 
                  value={profile.email}
                  onChange={(e) => setProfile({...profile, email: e.target.value})}
                  className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-green-500 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number</label>
              <input 
                type="text" 
                value={profile.phone}
                onChange={(e) => setProfile({...profile, phone: e.target.value})}
                className="w-full p-4 bg-gray-50 border border-gray-100 rounded-2xl outline-none focus:ring-2 focus:ring-green-500 transition-all"
              />
            </div>

            <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
              <button 
                type="submit" 
                disabled={isSaving}
                className="bg-green-700 hover:bg-green-800 text-white px-10 py-4 rounded-2xl font-bold transition-all shadow-lg shadow-green-100 disabled:bg-gray-300"
              >
                {isSaving ? "Saving..." : "Save Changes"}
              </button>
              
              {msg && (
                <span className="text-green-600 font-bold animate-bounce">
                  {msg}
                </span>
              )}
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
