import React from 'react';
import { MessageCircle } from 'lucide-react';

const WhatsAppButton = () => {
  const phoneNumber = '1234567890'; // Mock/Standard support number
  const message = encodeURIComponent('Hello CargoHub! I would like to inquire about booking a logistics transport vehicle.');
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${message}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      className="fixed bottom-6 right-6 z-40 bg-green-500 hover:bg-green-600 text-white p-4 rounded-full shadow-lg hover:shadow-green-500/30 transition-all duration-300 transform hover:scale-110 flex items-center justify-center group"
      title="Contact support on WhatsApp"
    >
      <MessageCircle className="h-6 w-6" />
      <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-2 transition-all duration-300 ease-in-out text-sm font-semibold whitespace-nowrap">
        Chat with Us
      </span>
    </a>
  );
};

export default WhatsAppButton;
