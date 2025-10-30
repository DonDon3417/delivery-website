import { Star } from 'lucide-react';

const TestimonialCard = ({ name, role, avatar, rating, comment }) => {
  return (
    <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow h-full">
      <div className="flex items-center mb-4">
        <div className="text-4xl mr-4">{avatar}</div>
        <div>
          <h4 className="font-bold text-lg">{name}</h4>
          <p className="text-sm text-gray-600">{role}</p>
        </div>
      </div>
      <div className="flex mb-4">
        {[...Array(5)].map((_, i) => (
          <Star 
            key={i} 
            size={20} 
            className={`${i < rating ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
          />
        ))}
      </div>
      <p className="text-gray-700">"{comment}"</p>
    </div>
  );
};

export const TestimonialsSection = () => {
  const testimonials = [
    {
      name: "Mai Nguyen",
      role: "Fashion Shop Owner",
      avatar: "👩",
      rating: 5,
      comment: "Fast delivery service at reasonable prices. Customers are very satisfied with the delivery time."
    },
    {
      name: "Hung Tran",
      role: "Delivery Driver",
      avatar: "👨",
      rating: 5,
      comment: "Stable income with an easy-to-use app. Excellent customer support that quickly resolves any issues."
    },
    {
      name: "Tuan Le",
      role: "Logistics Director",
      avatar: "👔",
      rating: 5,
      comment: "Easy API integration with detailed reporting. Our team is very satisfied with the service."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">What Our Customers Say</h2>
          <p className="text-xl text-gray-600">
            Thousands of customers have trusted and used our services
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {testimonials.map((testimonial, index) => (
            <TestimonialCard key={index} {...testimonial} />
          ))}
        </div>
      </div>
    </section>
  );
};
