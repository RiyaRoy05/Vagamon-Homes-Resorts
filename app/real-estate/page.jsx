import Link from "next/link";

const realEstateList = [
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
  {
    id: 4,
    title: "Mountain Side Property",
    location: "Vagamon",
    image: "/realestate/re4.png",
  },
  {
    id: 5,
    title: "Tea Estate View Land",
    location: "Vagamon",
    image: "/realestate/re5.png",
  },
  {
    id: 6,
    title: "Premium Residential Plot",
    location: "Vagamon",
    image: "/realestate/re6.png",
  },
];

export default function RealEstatePage() {
  return (
    <main className="bg-gray-50 min-h-screen py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        {/* Page Heading */}
        <div className="mb-10">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900">
            Real Estate in <span className="text-green-700">Vagamon</span>
          </h1>
          <p className="mt-2 text-gray-600">
            Explore available land, villas, and property investment
            opportunities.
          </p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
          {realEstateList.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-lg overflow-hidden shadow hover:shadow-lg transition"
            >
              <div className="h-56 overflow-hidden">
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

      </div>
    </main>
  );
}
