import { useState } from 'react';
import { FiMessageSquare, FiX } from 'react-icons/fi';

export const ChatButton = () => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="fixed bottom-6 right-6 z-50">
      {isOpen ? (
        <div className="bg-white rounded-lg shadow-xl w-80 overflow-hidden transition-all duration-300 ease-in-out transform">
          <div className="bg-primary p-4 text-white flex justify-between items-center">
            <h3 className="font-medium">Chat with us</h3>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white hover:text-gray-200 focus:outline-none"
            >
              <FiX className="h-5 w-5" />
            </button>
          </div>
          <div className="p-4 h-80 overflow-y-auto">
            <div className="space-y-4">
              <div className="flex justify-start">
                <div className="bg-gray-100 rounded-lg p-3 max-w-xs">
                  <p className="text-sm text-gray-800">
                    Hello! How can we help you today?
                  </p>
                  <span className="text-xs text-gray-500">Just now</span>
                </div>
              </div>
              <div className="flex justify-end">
                <div className="bg-primary text-white rounded-lg p-3 max-w-xs">
                  <p className="text-sm">Hi! I need help with my delivery.</p>
                  <span className="text-xs opacity-70">Just now</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t p-4">
            <div className="flex items-center">
              <input
                type="text"
                placeholder="Type your message..."
                className="flex-1 border rounded-l-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              />
              <button className="bg-primary text-white px-4 py-2 rounded-r-lg hover:bg-primary-dark transition-colors">
                Send
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="bg-primary text-white p-4 rounded-full shadow-lg hover:bg-primary-dark transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary"
          aria-label="Open chat"
        >
          <FiMessageSquare className="h-6 w-6" />
        </button>
      )}
    </div>
  );
};
