import { CheckCircle, Users, Package } from 'lucide-react';

export const PricingSection = () => {
  const plans = [
    {
      name: "Starter",
      price: "Free",
      description: "For small businesses",
      features: [
        "Up to 100 orders/month",
        "Basic API access",
        "1 pickup location",
        "Email support"
      ],
      buttonText: "Get Started",
      highlighted: false,
      borderColor: "border-orange-500"
    },
    {
      name: "Business",
      price: "$12.99/month",
      description: "For growing businesses",
      badge: "Most Popular",
      features: [
        "Unlimited orders",
        "Full API + Webhook",
        "Multiple pickup locations",
        "24/7 Support",
        "Advanced analytics"
      ],
      buttonText: "Choose Plan",
      highlighted: true,
      borderColor: "border-blue-600"
    },
    {
      name: "Enterprise",
      price: "Custom",
      description: "Custom solutions",
      features: [
        "All Business features",
        "Custom integrations",
        "Dedicated support",
        "SLA guaranteed",
        "Training & consulting"
      ],
      buttonText: "Contact Sales",
      highlighted: false,
      borderColor: "border-green-500"
    }
  ];

  return (
    <section id="pricing" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Business Solutions</h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {plans.map((plan, index) => (
            <div 
              key={index} 
              className={`rounded-2xl p-8 border-4 transition-all duration-300 ease-in-out transform hover:scale-105 flex flex-col h-full ${
                plan.highlighted 
                  ? 'bg-white shadow-2xl md:-translate-y-4 hover:md:-translate-y-5 border-blue-600' 
                  : 'bg-white hover:shadow-lg border-'+plan.borderColor.split('-')[1]+'-500'
              }`}
            >
              <div className="text-center">
                {plan.badge && (
                  <div className="bg-purple-500 text-white text-sm px-4 py-1 rounded-full inline-block mb-4">
                    {plan.badge}
                  </div>
                )}
                <h3 className={`text-2xl font-bold mb-2 ${plan.highlighted ? 'text-blue-800' : 'text-gray-900'}`}>
                  {plan.name}
                </h3>
                <div className={`text-4xl font-bold mb-2 ${plan.highlighted ? 'text-blue-700' : 'text-blue-600'}`}>
                  {plan.price}
                </div>
                <p className={`mb-6 ${plan.highlighted ? 'text-gray-700' : 'text-gray-600'}`}>
                  {plan.description}
                </p>
              </div>
              
              <ul className="space-y-3 mb-8 flex-grow">
                {plan.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <CheckCircle size={20} className={`flex-shrink-0 mt-1 ${plan.highlighted ? 'text-blue-500' : 'text-green-500'}`} />
                    <span className={plan.highlighted ? 'text-gray-800' : 'text-gray-700'}>{feature}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <button 
                  className={`w-full py-3 rounded-lg font-semibold transition-colors ${
                    plan.highlighted 
                      ? 'bg-blue-600 text-white hover:bg-blue-700' 
                      : 'bg-blue-600 text-white hover:bg-blue-700 border-2 border-blue-600'
                  }`}
                >
                  {plan.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gray-50 rounded-2xl p-8 text-center">
          <h3 className="text-2xl font-bold mb-4">Ready to get started?</h3>
          <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
            Sign up now for a 30-day free trial of the Business plan. No credit card required, cancel anytime.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
              <Users size={20} />
              Sign Up Now
            </button>
            <button className="border-2 border-blue-600 text-blue-600 px-8 py-3 rounded-lg hover:bg-blue-50 flex items-center justify-center gap-2">
              <Package size={20} />
              View API Documentation
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
