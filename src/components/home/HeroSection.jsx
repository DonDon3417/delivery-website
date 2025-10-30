import { useState } from 'react';
import { Package, Truck, Users, MapPin } from 'lucide-react';

export const HeroSection = () => {
  const [serviceType, setServiceType] = useState('express');

  return (
    <section className="relative bg-gradient-to-r from-blue-50 to-indigo-50 py-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-5xl font-bold text-gray-900 mb-6">
              Fast Delivery – Real-time Tracking – Transparent Pricing
            </h1>
            <p className="text-xl text-gray-600 mb-8">
              Connecting customers, drivers, and sellers on a single platform. 
              Safe, fast delivery with modern tracking technology.
            </p>
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
                <Package size={20} />
                Create Order
              </button>
              <button className="bg-gray-800 text-white px-8 py-3 rounded-lg hover:bg-gray-900 flex items-center justify-center gap-2">
                <Truck size={20} />
                Become a Driver
              </button>
              <button className="border-2 border-gray-800 text-gray-800 px-8 py-3 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2">
                <Users size={20} />
                For Sellers
              </button>
            </div>
          </div>

          {/* Pricing Estimator Card */}
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h3 className="text-2xl font-bold mb-6">Delivery Cost Estimator</h3>
            
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium mb-2">Pickup Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 text-gray-400" size={20} />
                  <input 
                    type="text" 
                    placeholder="Enter pickup address"
                    className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium mb-2">Delivery Address</label>
                <div className="relative">
                  <MapPin className="absolute left-3 top-3 text-gray-400" size={20} />
                  <input 
                    type="text" 
                    placeholder="Enter delivery address"
                    className="w-full pl-10 pr-4 py-3 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none mb-4"
                  />
                </div>
                
                <label className="block text-sm font-medium mb-2">Service Type</label>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  <button 
                    onClick={() => setServiceType('express')}
                    className={`py-2 px-4 rounded-lg ${serviceType === 'express' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
                  >
                    Express
                  </button>
                  <button 
                    onClick={() => setServiceType('instant')}
                    className={`py-2 px-4 rounded-lg ${serviceType === 'instant' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
                  >
                    Instant
                  </button>
                  <button 
                    onClick={() => setServiceType('economy')}
                    className={`py-2 px-4 rounded-lg ${serviceType === 'economy' ? 'bg-blue-600 text-white' : 'bg-gray-100'}`}
                  >
                    Economy
                  </button>
                </div>

                <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 font-medium">
                  Get Estimate
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
