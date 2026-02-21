export default function About() {
  return (
    <section className="bg-white py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Heading */}
        <div className="max-w-3xl mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            About <span className="text-green-700">Vagamon Homes & Resorts</span>
          </h2>
        </div>

        {/* Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
          
          {/* Text */}
          <div>
            <p className="text-gray-700 leading-relaxed text-base md:text-lg">
              Vagamon Homes & Resorts is a location-focused platform dedicated to
              showcasing <strong>real estate properties</strong> and
              <strong> premium resorts</strong> in Vagamon. We help users
              discover land, villas, homes, and investment opportunities along
              with carefully selected resorts for comfortable stays.
            </p>

            <p className="mt-4 text-gray-700 leading-relaxed text-base md:text-lg">
              Our goal is to make property discovery and resort booking simple
              and transparent by connecting users directly with owners and
              providers. Whether you are planning to buy property, invest, or
              enjoy a peaceful resort experience, we bring everything together
              in one trusted platform.
            </p>
          </div>

          {/* Highlight box */}
          <div className="bg-green-50 border-l-4 border-green-600 p-6 rounded">
            <h3 className="text-xl font-semibold text-green-800 mb-3">
              What We Offer
            </h3>
            <ul className="space-y-2 text-gray-700">
              <li>✔ Real estate listings (land, villas, homes)</li>
              <li>✔ Premium resorts with detailed amenities</li>
              <li>✔ Direct WhatsApp contact with owners</li>
              <li>✔ Transparent and location-specific listings</li>
              <li>✔ Focused exclusively on Vagamon</li>
            </ul>
          </div>

        </div>
      </div>
    </section>
  );
}
