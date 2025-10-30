import { Truck, Clock, DollarSign, Smartphone, MapPin, CheckCircle } from 'lucide-react';

export const DriverSection = () => {
  const benefits = [
    {
      icon: <DollarSign className="h-8 w-8 text-blue-600" />,
      title: "Attractive Income",
      description: "Earn up to 25-30 million VND/month. Receive payments quickly via bank transfer or e-wallet."
    },
    {
      icon: <Clock className="h-8 w-8 text-blue-600" />,
      title: "Flexible Schedule",
      description: "Work part-time or full-time. Freely arrange your schedule to fit your personal commitments."
    },
    {
      icon: <Smartphone className="h-8 w-8 text-blue-600" />,
      title: "Simple & Easy",
      description: "Quick registration via our app. User-friendly interface. 24/7 support available anytime, anywhere."
    }
  ];

  const requirements = [
    "18 years or older",
    "Valid driver's license (A1, A2, or B2 depending on vehicle type)",
    "Safe and reliable vehicle",
    "Smartphone with Android or iOS",
    "Personal bank account"
  ];

  return (
    <section id="driver" className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <h2 className="text-4xl font-bold mb-4">Become a Driver Partner</h2>
          <p className="text-xl text-gray-600">
            Earn attractive income with flexible, independent work
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 items-start mb-16">
          {benefits.map((benefit, index) => (
            <div key={index} className="flex flex-col h-full">
              <div className="flex-shrink-0 w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mb-4">
                <div className="text-blue-600">
                  {benefit.icon}
                </div>
              </div>
              <h4 className="text-lg font-medium text-gray-900 mb-2">{benefit.title}</h4>
              <p className="text-gray-600 mb-4 flex-grow">{benefit.description}</p>
              <button className="mt-auto w-full sm:w-auto bg-blue-600 text-white font-medium py-2 px-4 rounded-lg hover:bg-blue-700 transition duration-200">
                Learn more
              </button>
            </div>
          ))}
          </div>

          <div className="bg-blue-50 rounded-2xl p-6">
            <div className="bg-white rounded-xl shadow-md p-6">
              <h3 className="text-2xl font-bold text-center mb-6">Register to Become a Driver</h3>
              
              <form className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
                  <input 
                    type="text" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your full name"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your phone number"
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
                  <input 
                    type="email" 
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter your email address"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Vehicle Type</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select vehicle type</option>
                    <option value="motorbike">Motorcycle</option>
                    <option value="bike">Bicycle</option>
                    <option value="truck">Small Truck</option>
                  </select>
                </div>

                <div className="mt-6">
                  <label className="block text-sm font-medium text-gray-700 mb-1">City</label>
                  <select className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="">Select your city</option>
                    <option value="hanoi">Hanoi</option>
                    <option value="hochiminh">Ho Chi Minh City</option>
                    <option value="danang">Da Nang</option>
                    <option value="haiphong">Hai Phong</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full bg-blue-600 text-white font-medium py-3 px-6 rounded-lg hover:bg-blue-700 transition duration-200 flex items-center justify-center mt-6"
                >
                  <span>Register Now</span>
                  <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5 ml-2" viewBox="0 0 20 20" fill="currentColor">
                    <path fillRule="evenodd" d="M10.293 5.293a1 1 0 011.414 0l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414-1.414L12.586 11H5a1 1 0 110-2h7.586l-2.293-2.293a1 1 0 010-1.414z" clipRule="evenodd" />
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-bold mb-6">Requirements to Join</h3>
          <div className="grid md:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
            {requirements.map((requirement, index) => (
              <div key={index} className="flex flex-col items-center text-center p-6 bg-white rounded-lg border-2 border-gray-200 hover:shadow-sm transition-all duration-200 h-full">
                <div className="flex justify-center w-full mb-4">
                  <div className="w-12 h-12 rounded-full bg-green-50 flex items-center justify-center">
                    <CheckCircle className="h-6 w-6 text-green-500" />
                  </div>
                </div>
                <p className="text-gray-700">{requirement}</p>
              </div>
            ))}
          </div>

          <div className="mt-16">
            <h3 className="text-2xl font-bold mb-6">Download the App</h3>
            <p className="text-gray-600 mb-8">Download the app to start working today</p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 flex items-center justify-center">
                <svg className="h-6 w-6 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M3.609 1.814L13.792 12 3.61 22.186a1.8 1.8 0 0 1-.3-1.8l4.4-7.386H1.8a1.8 1.8 0 0 1 0-3.6h6.31l-4.4-7.386a1.8 1.8 0 0 1 1.9-2.6z"/>
                  <path d="M23.4 10.8h-6.31l4.4-7.386a1.8 1.8 0 0 0-1.9-2.6l-10.2 17.172a1.8 1.8 0 0 0 1.5 2.7h6.31l-4.4 7.386a1.8 1.8 0 0 0 1.9 2.6l10.2-17.172a1.8 1.8 0 0 0-1.5-2.7z"/>
                </svg>
                Download for Android
              </button>
              <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800 flex items-center justify-center">
                <svg className="h-6 w-6 mr-2" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8z"/>
                  <path d="M12 6c-3.31 0-6 2.69-6 6s2.69 6 6 6 6-2.69 6-6-2.69-6-6-6zm0 10c-2.21 0-4-1.79-4-4s1.79-4 4-4 4 1.79 4 4-1.79 4-4 4z"/>
                </svg>
                Download for iOS
              </button>
            </div>
        </div>
      </div>
  </section>
  );
};
