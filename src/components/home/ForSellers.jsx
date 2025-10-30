import { Package, Truck, BarChart2, Headphones, CreditCard, Shield, CheckCircle } from 'lucide-react';

export const ForSellers = () => {
  const features = [
    {
      icon: <Truck className="h-8 w-8 text-blue-600" />,
      title: "Fast Delivery",
      description: "Guaranteed on-time delivery with our nationwide network of delivery partners."
    },
    {
      icon: <BarChart2 className="h-8 w-8 text-blue-600" />,
      title: "Order Tracking",
      description: "Easily manage and track order statuses all in one platform."
    },
    {
      icon: <CreditCard className="h-8 w-8 text-blue-600" />,
      title: "Flexible Payments",
      description: "Multiple payment options: COD, bank transfer, e-wallets."
    },
    {
      icon: <Shield className="h-8 w-8 text-blue-600" />,
      title: "Secure Shipping",
      description: "Comprehensive cargo insurance and safety for all shipments."
    },
    {
      icon: <Headphones className="h-8 w-8 text-blue-600" />,
      title: "24/7 Support",
      description: "Our support team is always ready to assist you."
    },
    {
      icon: <Package className="h-8 w-8 text-blue-600" />,
      title: "Professional Packaging",
      description: "Packaging guidelines and materials to ensure product safety."
    }
  ];

  const steps = [
    {
      number: "1",
      title: "Create Account",
      description: "Set up your business account and store information."
    },
    {
      number: "2",
      title: "Connect Store",
      description: "Integrate with your e-commerce platform or website."
    },
    {
      number: "3",
      title: "Create Order",
      description: "Create orders and select your preferred shipping service."
    },
    {
      number: "4",
      description: "Our partners will pick up and deliver to your customers."
    }
  ];

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 sm:text-4xl">
            Shipping Solutions for Sellers
          </h2>
          <p className="mt-4 text-xl text-gray-600">
            Optimize your shipping process, enhance customer shopping experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-12 items-center mb-20">
          <div>
            <h3 className="text-3xl font-bold text-gray-900 mb-6">
              Why Choose Us as Your Shipping Partner?
            </h3>
            <p className="text-lg text-gray-600 mb-8">
              We provide comprehensive shipping solutions to help your business save costs and time, focusing on business growth.
            </p>
            
            <div className="grid md:grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-600 text-white flex items-center justify-center text-lg font-bold">
                    {feature.icon}
                  </div>
                  <div className="ml-4">
                    <h4 className="text-lg font-medium text-gray-900">{feature.title}</h4>
                    <p className="mt-1 text-gray-600">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white p-8 rounded-xl shadow-lg">
            <h3 className="text-2xl font-bold text-gray-900 mb-6">Start Selling With Us</h3>
            <div className="space-y-8">
              {steps.map((step, index) => (
                <div key={index} className="flex">
                  <div className="flex-shrink-0 h-10 w-10 rounded-full bg-blue-600 text-white flex items-center justify-center text-lg font-bold">
                    {step.number}
                  </div>
                  <div className="ml-4">
                    {step.title && <h4 className="text-lg font-medium text-gray-900">{step.title}</h4>}
                    <p className="mt-1 text-gray-600">{step.description}</p>
                  </div>
                </div>
              ))}
            </div>
            <button className="mt-8 w-full bg-blue-600 text-white py-3 px-6 rounded-lg font-medium hover:bg-blue-700 transition-colors">
              Sign Up Now
            </button>
          </div>
        </div>

        <div className="text-center mt-12">
          <p className="text-gray-600">
            Already have an account?{' '}
            <a href="#" className="text-blue-600 hover:underline font-medium">Sign in here</a>
          </p>
        </div>
      </div>
    </section>
  );
};
