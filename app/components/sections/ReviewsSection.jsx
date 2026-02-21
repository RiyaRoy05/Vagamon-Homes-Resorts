const reviews = [
  {
    id: 1,
    name: "Anand Kumar",
    rating: 5,
    comment:
      "Amazing experience! The resort was peaceful and the property listings were very genuine.",
  },
  {
    id: 2,
    name: "Sneha Menon",
    rating: 4,
    comment:
      "Very helpful platform to explore real estate options in Vagamon. Easy WhatsApp contact.",
  },
  {
    id: 3,
    name: "Rahul Thomas",
    rating: 5,
    comment:
      "Booked a resort through this site. Clean design, smooth experience, and quick response.",
  },
];

export default function ReviewsSection() {
  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        
        <div className="mb-10 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900">
            What Our <span className="text-green-700">Users Say</span>
          </h2>
          <p className="mt-2 text-gray-600">
            Real experiences from people who explored Vagamon with us
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {reviews.map((review) => (
            <div
              key={review.id}
              className="bg-white rounded-lg shadow p-6 hover:shadow-lg transition"
            >
              <div className="flex mb-3">
                {Array.from({ length: review.rating }).map((_, i) => (
                  <span key={i} className="text-green-600 text-lg">
                    ★
                  </span>
                ))}
              </div>

              <p className="text-gray-700 leading-relaxed">
                “{review.comment}”
              </p>

              <p className="mt-4 font-semibold text-gray-900">
                {review.name}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
