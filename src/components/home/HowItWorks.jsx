import { ShoppingCart, UserRound, PackageCheck, CheckCircle, ShoppingBasket, UserCheck, PackageSearch, Truck } from 'lucide-react';

export const HowItWorks = () => {
  const steps = [
    {
      title: "Create Order",
      description: "Enter pickup and delivery details, then select your preferred service. Pay online or choose COD.",
      icon: (
        <div className="relative">
          <ShoppingBasket className="w-12 h-12 text-blue-600" />
          <span className="absolute -top-2 -right-2 bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">1</span>
        </div>
      )
    },
    {
      title: "Driver Assigned",
      description: "Our system automatically finds the nearest available driver. The driver confirms and heads to the pickup location.",
      icon: (
        <div className="relative">
          <UserCheck className="w-12 h-12 text-blue-600" />
          <span className="absolute -top-2 -right-2 bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">2</span>
        </div>
      )
    },
    {
      title: "Pickup",
      description: "The driver arrives, verifies the package, and confirms pickup. You'll receive a notification once successful.",
      icon: (
        <div className="relative">
          <PackageSearch className="w-12 h-12 text-blue-600" />
          <span className="absolute -top-2 -right-2 bg-blue-100 text-blue-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">3</span>
        </div>
      )
    },
    {
      title: "Delivery Complete",
      description: "Package is delivered to the recipient. Complete COD payment if applicable and rate your experience.",
      icon: (
        <div className="relative">
          <Truck className="w-12 h-12 text-green-500" />
          <span className="absolute -top-2 -right-2 bg-green-100 text-green-600 rounded-full w-6 h-6 flex items-center justify-center text-xs font-bold">4</span>
        </div>
      )
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">How It Works</h2>
          <p className="text-xl text-gray-600">
            A simple, transparent delivery process in just 4 easy steps
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <div key={index} className="relative">
              <div className="bg-white rounded-xl p-6 shadow-md hover:shadow-xl transition-shadow h-full">
                <div className="flex justify-center mb-6">
                  {step.icon}
                </div>
                <h3 className="text-xl font-bold text-center mb-3">{step.title}</h3>
                <p className="text-gray-600 text-center">{step.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
