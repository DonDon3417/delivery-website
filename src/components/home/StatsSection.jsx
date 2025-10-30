import { Package, Star, Users, Gift } from 'lucide-react';

export const StatsSection = () => {
  const stats = [
    { icon: <Package size={32} />, value: "2.5M+", label: "Monthly Deliveries" },
    { icon: <Star size={32} />, value: "4.8/5", label: "Average Rating" },
    { icon: <Users size={32} />, value: "15,000+", label: "Active Drivers" },
    { icon: <Gift size={32} />, value: "50,000+", label: "Satisfied Customers" }
  ];

  const partners = ["Shopee", "Lazada", "Tiki", "Sendo", "Fahasa", "VinMart"];

  return (
    <section className="py-20 bg-gradient-to-r from-blue-600 to-indigo-600 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Impressive Numbers</h2>
          <p className="text-xl text-blue-100">
            Trusted by thousands of customers and partners nationwide
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16">
          {stats.map((stat, index) => (
            <div key={index} className="text-center p-4">
              <div className="flex justify-center mb-4 text-blue-200">
                {stat.icon}
              </div>
              <div className="text-3xl md:text-4xl font-bold mb-2">{stat.value}</div>
              <div className="text-blue-100 text-sm md:text-base">{stat.label}</div>
            </div>
          ))}
        </div>

        <div className="border-t border-blue-400 pt-12">
          <h3 className="text-2xl font-bold text-center mb-8">Trusted Partners</h3>
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-6 gap-4 items-center">
            {partners.map((partner, index) => (
              <div 
                key={index} 
                className="bg-white bg-opacity-10 rounded-lg p-4 text-center hover:bg-opacity-20 transition-all h-full flex items-center justify-center"
              >
                <div className="font-semibold">{partner}</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
