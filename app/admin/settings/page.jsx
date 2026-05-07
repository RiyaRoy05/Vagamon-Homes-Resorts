"use client";

import { useState } from "react";

export default function AdminSettings() {
  const [whatsappNumber, setWhatsappNumber] = useState("+91 80866 66453");
  const [isSaving, setIsSaving] = useState(false);
  const [saved, setSaved] = useState(false);

  const handleSave = (e) => {
    e.preventDefault();
    setIsSaving(true);
    // Simulate API call
    setTimeout(() => {
      setIsSaving(false);
      setSaved(true);
      setTimeout(() => setSaved(false), 3000);
    }, 1000);
  };

  return (
    <div className="max-w-2xl space-y-8">
      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <span>⚙️</span> General Settings
        </h2>

        <form onSubmit={handleSave} className="space-y-6">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Global WhatsApp Contact Number
            </label>
            <div className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400">📞</span>
              <input
                type="text"
                value={whatsappNumber}
                onChange={(e) => setWhatsappNumber(e.target.value)}
                placeholder="+91 XXXXX XXXXX"
                className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all outline-none"
              />
            </div>
            <p className="mt-2 text-xs text-gray-500">
              This number will be used across the site for all WhatsApp CTA buttons.
            </p>
          </div>

          <div className="pt-4">
            <button
              type="submit"
              disabled={isSaving}
              className={`w-full py-3 rounded-xl font-bold text-white transition-all ${
                isSaving ? "bg-gray-400 cursor-not-allowed" : "bg-green-700 hover:bg-green-800 shadow-lg shadow-green-100"
              }`}
            >
              {isSaving ? "Saving..." : "Save Settings"}
            </button>
          </div>

          {saved && (
            <div className="mt-4 p-3 bg-green-50 text-green-700 text-sm font-medium rounded-lg text-center border border-green-100 animate-pulse">
              ✅ Settings updated successfully!
            </div>
          )}
        </form>
      </div>

      <div className="bg-white p-8 rounded-2xl shadow-sm border border-gray-200 opacity-50 cursor-not-allowed">
        <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
          <span>🔒</span> Security Settings
        </h2>
        <p className="text-sm text-gray-500 italic">Advanced security settings are currently locked for this demo.</p>
      </div>
    </div>
  );
}
