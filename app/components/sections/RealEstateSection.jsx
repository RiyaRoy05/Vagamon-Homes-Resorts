import Link from "next/link";

const realEstateData = [
  {
    id: 1,
    title: "Hill View Villa",
    location: "Vagamon",
    image: "/realestate/re1.png",
  },
  {
    id: 2,
    title: "Green Valley Land",
    location: "Vagamon",
    image: "/realestate/re2.png",
  },
  {
    id: 3,
    title: "Luxury Cottage Plot",
    location: "Vagamon",
    image: "/realestate/re3.png",
  },
];

export default function RealEstateSection() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            Real Estate in <span className="text-green-700">Vagamon</span>
          </h2>

          <Link
            href="/real-estate"
            className="hidden md:inline-block text-green-700 font-medium hover:underline"
          >
            View All
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {realEstateData.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition"
            >
              <div className="h-52 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover hover:scale-105 transition duration-300"
                />
              </div>

              <div className="p-5">
                <h3 className="text-lg font-semibold text-gray-900">
                  {item.title}
                </h3>
                <p className="text-sm text-gray-600 mt-1">
                  {item.location}
                </p>

                <Link
                  href={`/real-estate/${item.id}`}
                  className="inline-block mt-4 text-green-700 font-medium hover:underline"
                >
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>

        {/* Mobile View All */}
        <div className="mt-8 text-center md:hidden">
          <Link
            href="/real-estate"
            className="inline-block text-green-700 font-medium hover:underline"
          >
            View All Properties
          </Link>
        </div>

      </div>
    </section>
  );
}
