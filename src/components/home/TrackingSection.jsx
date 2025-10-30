import { Search, MapPin, Clock, Package, CheckCircle } from 'lucide-react';

export const TrackingSection = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Track Your Order</h2>
          <p className="text-xl text-gray-600">
            Easily and quickly check your order status
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-xl p-8 max-w-3xl mx-auto">
          <div className="relative mb-8">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-gray-400" />
            </div>
            <input
              type="text"
              className="block w-full pl-10 pr-3 py-4 border border-gray-300 rounded-lg bg-white shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              placeholder="Enter your order number"
            />
            <button className="absolute right-2.5 bottom-2.5 bg-blue-600 hover:bg-blue-700 text-white font-medium rounded-lg text-sm px-4 py-2">
              Track
            </button>
          </div>

          <div className="space-y-8">
            <div className="flex items-start">
              <div className="flex-shrink-0 bg-blue-100 rounded-full p-2">
                <Package className="h-6 w-6 text-blue-600" />
              </div>
              <div className="ml-4">
                <h3 className="text-lg font-medium text-gray-900">Example: Order #DH12345678</h3>
                <p className="text-gray-600">Out for Delivery</p>
              </div>
            </div>

            <div className="relative">
              <div className="absolute left-6 h-full w-0.5 bg-gray-200"></div>
              
              <div className="relative mb-8">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-white rounded-full p-1">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-900">Order Received</p>
                    <p className="text-sm text-gray-500">10:30, 01/10/2023</p>
                  </div>
                </div>
              </div>

              <div className="relative mb-8">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-white rounded-full p-1">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-900">Processing</p>
                    <p className="text-sm text-gray-500">11:15, 01/10/2023</p>
                  </div>
                </div>
              </div>

              <div className="relative mb-8">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-white rounded-full p-1">
                    <CheckCircle className="h-5 w-5 text-green-500" />
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-900">Out for Delivery</p>
                    <p className="text-sm text-gray-500">1:45 PM, 10/01/2023</p>
                    <div className="mt-2 flex items-center text-sm text-blue-600">
                      <MapPin className="h-4 w-4 mr-1" />
                      <span>On the way to your location</span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="relative">
                <div className="flex items-center">
                  <div className="flex-shrink-0 bg-white rounded-full p-1">
                    <div className="h-5 w-5 rounded-full border-2 border-gray-300"></div>
                  </div>
                  <div className="ml-4">
                    <p className="text-sm font-medium text-gray-500">Delivered</p>
                    <p className="text-sm text-gray-400">Estimated: 3:00 PM, 10/01/2023</p>
                  </div>
                </div>
              </div>
            </div>

          <div className="mt-8 p-4 bg-blue-50 rounded-lg flex items-start">
            <div className="flex-shrink-0">
              <Clock className="h-5 w-5 text-blue-600" />
            </div>
            <div className="ml-4">
              <h4 className="font-medium text-blue-800">Estimated Delivery Time</h4>
              <p className="text-sm text-blue-700">Your order is expected to be delivered by 3:00 PM on 10/01/2023</p>
            </div>
          </div>
          </div>
          
          <div className="mt-8 text-center">
            <p className="text-gray-600">Need help? <a href="#" className="text-blue-600 hover:underline">Contact Us</a></p>
          </div>
        </div>
      </div>
    </section>
  );
};
