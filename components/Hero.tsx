"use client";
import { motion } from 'framer-motion';
import { ChevronRight, PhoneCall } from 'lucide-react';
import Image from 'next/image';

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden w-full">
      {/* Background Image */}
      <div className="absolute inset-0 z-0 bg-[var(--color-primary-dark)]">
        <Image
          src="/assets/hero-bg.png"
          alt="Beautiful Mountain Road"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-transparent to-[var(--color-primary-dark)]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="bg-white/10 backdrop-blur-md px-6 py-2 rounded-full mb-6 border border-white/20 inline-block"
        >
          <p className="text-[var(--color-accent-gold)] font-bold tracking-widest uppercase text-sm">
            Best Tour and Travel Service
          </p>
        </motion.div>

        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.2 }}
          className="text-5xl md:text-7xl font-black text-white mb-6 drop-shadow-2xl leading-tight"
        >
          <span className="block text-white">Smart Choice</span>
          <span className="text-[var(--color-accent-gold)] block text-4xl md:text-6xl mt-2 font-black">
            Tour and Travels
          </span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.4 }}
          className="text-xl md:text-2xl text-gray-200 mb-10 max-w-2xl text-center mx-auto drop-shadow-lg font-medium"
        >
          Your trusted travel partner for outstation trips, local tours, and premium car rentals across India.
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "easeOut", delay: 0.6 }}
          className="flex flex-col sm:flex-row gap-5"
        >
          <a href="#booking" className="group flex items-center justify-center bg-[var(--color-accent-gold)] hover:bg-[var(--color-accent-gold-hover)] text-white text-lg font-bold px-8 py-4 rounded-xl transition-all shadow-xl hover:shadow-[0_0_20px_rgba(245,158,11,0.5)] transform hover:-translate-y-1">
            Book Now 
            <ChevronRight className="ml-2 group-hover:translate-x-1 transition-transform" />
          </a>
          
          <a href="tel:+918273490102" className="flex items-center justify-center bg-white/10 hover:bg-white/20 backdrop-blur-md text-white border border-white/30 text-lg font-bold px-8 py-4 rounded-xl transition-all shadow-xl transform hover:-translate-y-1">
            <PhoneCall className="mr-3" size={20} />
            +91 82734 90102
          </a>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce z-10"
      >
        <div className="w-[30px] h-[50px] rounded-full border-2 border-white/50 flex justify-center p-2">
          <div className="w-1 h-3 bg-[var(--color-accent-gold)] rounded-full animate-pulse shadow-[0_0_10px_#F59E0B]" />
        </div>
      </motion.div>
    </section>
  );
}
