import { useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';

const FAQItem = ({ question, answer, isOpen, onClick }) => (
  <div className="border-b border-gray-200 py-4">
    <button
      className="flex justify-between items-center w-full text-left focus:outline-none"
      onClick={onClick}
    >
      <span className="text-lg font-medium text-gray-900">{question}</span>
      {isOpen ? (
        <ChevronUp className="h-5 w-5 text-gray-500" />
      ) : (
        <ChevronDown className="h-5 w-5 text-gray-500" />
      )}
    </button>
    {isOpen && (
      <div className="mt-2 text-gray-600">
        <p>{answer}</p>
      </div>
    )}
  </div>
);

export const FAQSection = () => {
  const [openIndex, setOpenIndex] = useState(null);

  const faqs = [
    {
      question: "How do I create an order?",
      answer: "You can easily create an order by logging into your account, selecting 'Create New Order', and entering the sender's information, recipient's details, and package information. After completion, the system will display the shipping fee and estimated delivery time."
    },
    {
      question: "How is the shipping fee calculated?",
      answer: "Shipping fees are calculated based on: delivery distance, package weight, dimensions, and the service type you choose (express, standard, economy). You can use the price estimation tool on our website to check the exact shipping cost before placing an order."
    },
    {
      question: "How can I track my order?",
      answer: "After your order is created, you'll receive a tracking number. You can enter this number in the 'Track Order' section on our website or mobile app to see the latest updates on your shipment's journey."
    },
    {
      question: "What is the delivery time?",
      answer: "Delivery time depends on distance and the service type you choose: Express service (2-4 hours), Standard service (same day), Economy service (1-2 days). Times may vary based on weather conditions and traffic."
    },
    {
      question: "Can I change the delivery address after creating an order?",
      answer: "You can request a free delivery address change if the package hasn't been picked up yet. Please contact our support hotline at 1900.xxxx for assistance. Note that additional fees may apply if the new address is further away."
    },
    {
      question: "How can I become a driver partner?",
      answer: "You can register to become a driver partner by downloading the driver app, completing your profile, and uploading the required documents. Our team will review your application and contact you within 3-5 business days."
    },
    {
      question: "What is the compensation policy for lost or damaged goods?",
      answer: "We provide up to 100% compensation for the value of goods in case of loss or damage due to the carrier's fault. The maximum compensation is 50 million VND per order. To claim compensation, please keep the delivery confirmation with the package condition upon receipt."
    },
    {
      question: "What payment methods do you accept?",
      answer: "We accept various payment methods: Cash on Delivery (COD), Bank Transfer, E-wallets (Momo, ZaloPay, VNPay), Domestic and International Credit/Debit Cards. Service fees may apply depending on the payment method."
    }
  ];

  const toggleFAQ = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="py-20 bg-white">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold mb-4">Frequently Asked Questions</h2>
          <p className="text-xl text-gray-600">
            Find answers to common questions
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
          <div className="divide-y divide-gray-200">
            {faqs.map((faq, index) => (
              <FAQItem
                key={index}
                question={faq.question}
                answer={faq.answer}
                isOpen={openIndex === index}
                onClick={() => toggleFAQ(index)}
              />
            ))}
          </div>
        </div>

        <div className="mt-12 text-center">
          <div className="bg-blue-50 rounded-xl p-8 inline-block">
            <h3 className="text-2xl font-bold mb-4">Still have questions?</h3>
            <p className="text-gray-600 mb-6">
              Our support team is available 24/7 to assist you
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-4">
              <button className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <span>Contact Support</span>
                </svg>
                1900.xxxx
              </button>
              <button className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 flex items-center justify-center gap-2">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <span>Send Email</span>
                  </svg>
                <span>Email Us</span>
              </button>
              <a href="/help-center" className="border-2 border-blue-600 text-blue-600 px-6 py-3 rounded-lg hover:bg-blue-50 flex items-center justify-center gap-2">
                <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7-4a1 1 0 11-2 0 1 1 0 012 0zM9 9a1 1 0 000 2v3a1 1 0 001 1h2a1 1 0 100-2v-3a1 1 0 00-1-1H9z" clipRule="evenodd" />
                </svg>
                <span>Help Center</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
