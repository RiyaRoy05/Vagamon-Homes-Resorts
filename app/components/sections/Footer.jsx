import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          
          <div>
            <h3 className="text-xl font-semibold text-white mb-3">
              Vagamon Homes & Resorts
            </h3>
            <p className="text-sm leading-relaxed">
              A dedicated platform to explore real estate properties and premium
              resorts in Vagamon. Simple, transparent, and trusted.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-sm">
              <li>
                <Link href="/" className="hover:text-green-500">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/real-estate" className="hover:text-green-500">
                  Real Estate
                </Link>
              </li>
              <li>
                <Link href="/resorts" className="hover:text-green-500">
                  Resorts
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold text-white mb-3">
              Contact
            </h4>
            <p className="text-sm mb-2">
              Vagamon, Kerala
            </p>
            <a
              href="https://wa.me/919999999999"
              target="_blank"
              className="inline-block mt-2 text-green-500 hover:underline text-sm"
            >
              Chat on WhatsApp
            </a>
          </div>

        </div>

        <div className="border-t border-gray-700 mt-10 pt-6 text-center text-sm">
          © {new Date().getFullYear()} Vagamon Homes & Resorts. All rights reserved.
        </div>

      </div>
    </footer>
  );
}
