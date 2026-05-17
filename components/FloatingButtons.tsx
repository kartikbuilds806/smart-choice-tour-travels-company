"use client";
import { motion } from 'framer-motion';
import { Phone, MessageCircle } from 'lucide-react';

export default function FloatingButtons() {
  return (
    <div className="fixed bottom-6 right-6 z-[100] flex flex-col gap-4">
      
      {/* Call Button */}
      <motion.a 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1, duration: 0.5, type: "spring" }}
        href="tel:+918273490102"
        className="w-14 h-14 bg-blue-600 text-white rounded-full flex items-center justify-center shadow-xl hover:bg-blue-700 transition-colors group relative"
        aria-label="Call Us"
      >
        <Phone size={24} className="group-hover:animate-pulse" />
        <span className="absolute right-full mr-4 bg-gray-900 text-white text-sm px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          +91 82734 90102
        </span>
      </motion.a>

      {/* WhatsApp Button */}
      <motion.a 
        initial={{ scale: 0, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 1.2, duration: 0.5, type: "spring" }}
        href="https://wa.me/918273490102?text=Hello%20Smart%20Choice%20Tour%20and%20Travels,%20I%20want%20to%20book%20a%20ride."
        target="_blank"
        rel="noopener noreferrer"
        className="w-16 h-16 bg-green-500 text-white rounded-full flex items-center justify-center shadow-xl hover:bg-green-600 transition-colors group relative z-10"
        aria-label="WhatsApp Us"
      >
        <MessageCircle size={30} className="group-hover:scale-110 transition-transform" />
        {/* Breathing ring effect */}
        <div className="absolute inset-0 bg-green-500 rounded-full w-full h-full -z-10 animate-ping opacity-75" />
        
        <span className="absolute right-full mr-4 bg-gray-900 text-white text-sm px-3 py-1 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
          WhatsApp Us
        </span>
      </motion.a>

    </div>
  );
}
