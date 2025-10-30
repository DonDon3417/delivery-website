import { Clock, MapPin, Package, CreditCard, Shield, Headset, Truck, CheckCircle } from 'lucide-react';

export const WhyChooseUs = () => {
  const features = [
    {
      icon: <Clock className="text-blue-600" size={40} />,
      title: "Fast Delivery",
      description: "Guaranteed on-time delivery with our nationwide network of delivery partners."
    },
    {
      icon: <MapPin className="text-blue-600" size={40} />,
      title: "Real-time Tracking",
      description: "Track your package in real-time with live updates from pickup to delivery."
    },
    {
      icon: <CreditCard className="text-blue-600" size={40} />,
      title: "Flexible Payments",
      description: "Multiple payment options: COD, bank transfer, and e-wallets supported."
    },
    {
      icon: <Shield className="text-blue-600" size={40} />,
      title: "Secure Shipping",
      description: "Comprehensive cargo insurance and safety for all your shipments."
    },
    {
      icon: <Headset className="text-blue-600" size={40} />,
      title: "24/7 Support",
      description: "Our support team is always ready to assist you with any queries."
    },
    {
      icon: <Truck className="text-blue-600" size={40} />,
      title: "Nationwide Coverage",
      description: "Extensive delivery network covering all major cities and regions."
    },
    {
      icon: <Package className="text-blue-600" size={40} />,
      title: "Careful Handling",
      description: "Professional packaging and handling to ensure your items arrive safely."
    },
    {
      icon: <CheckCircle className="text-blue-600" size={40} />,
      title: "Satisfaction Guaranteed",
      description: "100% satisfaction guarantee on all our delivery services."
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Why Choose Us</h2>
          <p className="text-xl text-gray-600">
            We provide comprehensive shipping solutions to help your business save costs and time, focusing on business growth.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="group p-6 bg-white rounded-xl shadow-sm hover:shadow-md transition-all duration-300 border-[1.5px] border-gray-200 hover:border-blue-300"
            >
              <div className="flex justify-center mb-4">
                <div className="p-3 bg-blue-50 rounded-full group-hover:bg-blue-100 transition-colors duration-300">
                  {feature.icon}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-3 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600 text-sm leading-relaxed">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
