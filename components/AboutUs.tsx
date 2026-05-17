"use client";
import { motion } from 'framer-motion';
import { ShieldCheck, Clock, ThumbsUp, MapPin } from 'lucide-react';
import Image from 'next/image';

const stats = [
  { icon: <ShieldCheck size={32} className="text-[#F59E0B]" />, title: 'Safe & Secure', value: '100%' },
  { icon: <Clock size={32} className="text-[#F59E0B]" />, title: 'On-Time', value: '99%' },
  { icon: <ThumbsUp size={32} className="text-[#F59E0B]" />, title: 'Happy Clients', value: '500+' },
  { icon: <MapPin size={32} className="text-[#F59E0B]" />, title: 'Destinations', value: '50+' },
];

export default function AboutUs() {
  return (
    <section id="about" className="py-24 bg-white relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2 relative h-[500px] rounded-3xl overflow-hidden shadow-2xl"
          >
            <Image src="/assets/hero-bg.png" alt="Smart Choice Team" fill className="object-cover" />
            <div className="absolute inset-0 bg-[var(--color-primary-dark)]/20 mix-blend-multiply" />
            <div className="absolute bottom-6 left-6 bg-white/90 backdrop-blur-sm p-6 rounded-2xl shadow-xl max-w-xs">
              <p className="text-4xl font-black text-[var(--color-primary-dark)] mb-1">10+</p>
              <p className="text-gray-600 font-bold">Years of Trust & Excellence in Travel</p>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="w-full lg:w-1/2"
          >
            <p className="text-[var(--color-accent-gold)] font-bold tracking-widest uppercase text-sm mb-4">About Smart Choice</p>
            <h2 className="text-4xl md:text-5xl font-black text-[var(--color-primary-dark)] mb-6">Your Journey, Our Priority</h2>
            <p className="text-lg text-gray-600 mb-6 leading-relaxed">
              At Smart Choice Tour and Travels, we believe that traveling should be a seamless and memorable experience. Based in the heart of beautiful India, we specialize in providing premium car rentals, meticulously planned tour packages, and reliable airport transfers.
            </p>
            <p className="text-lg text-gray-600 mb-10 leading-relaxed">
              Whether you are planning a spiritual Char Dham Yatra, a weekend getaway to the mountains, or need a comfortable ride for a business trip, our fleet of sanitized, modern vehicles and experienced drivers ensure you reach your destination safely and comfortably.
            </p>

            <div className="grid grid-cols-2 gap-8">
              {stats.map((stat, idx) => (
                <div key={idx} className="flex items-center gap-4">
                  <div className="w-16 h-16 bg-[var(--color-gray-soft)] rounded-full flex items-center justify-center shrink-0">
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-2xl font-black text-[var(--color-primary-dark)]">{stat.value}</p>
                    <p className="text-gray-500 font-medium">{stat.title}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
