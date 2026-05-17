"use client";
import { useState } from 'react';
import { motion } from 'framer-motion';
import { Calendar, MapPin, Navigation, Phone, User, Car } from 'lucide-react';

export default function BookingForm() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    pickup: '',
    drop: '',
    date: '',
    serviceType: 'Car Rental'
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Construct WhatsApp Message
    const text = `*New Booking Inquiry*%0A%0A` +
      `*Name:* ${formData.name}%0A` +
      `*Phone:* ${formData.phone}%0A` +
      `*Service:* ${formData.serviceType}%0A` +
      `*Pickup:* ${formData.pickup}%0A` +
      `*Drop:* ${formData.drop}%0A` +
      `*Date:* ${formData.date}%0A%0A` +
      `_Please confirm my booking._`;

    const whatsappUrl = `https://wa.me/918273490102?text=${text}`;
    
    // Redirect to WhatsApp
    window.open(whatsappUrl, '_blank');
  };

  return (
    <section id="booking" className="py-24 bg-[var(--color-primary-dark)] relative overflow-hidden">
      
      {/* Decorative blobs */}
      <div className="absolute top-0 right-0 w-96 h-96 bg-[var(--color-accent-gold)] rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse" />
      <div className="absolute bottom-0 left-0 w-96 h-96 bg-blue-500 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse" />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 flex flex-col md:flex-row gap-16 items-center">
        
        {/* Left Side: Text */}
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2"
        >
          <p className="text-[var(--color-accent-gold)] font-bold tracking-widest uppercase text-sm mb-4">Fast & Easy</p>
          <h2 className="text-4xl md:text-6xl font-black text-white mb-6 leading-tight">Book Your Ride in <span className="text-[var(--color-accent-gold)]">60 Seconds</span></h2>
          <p className="text-xl text-gray-300 mb-8 font-medium">
            Fill out the form with your travel details, and we will instantly connect with you on WhatsApp to confirm your booking. No complex sign-ups required.
          </p>

          <div className="flex items-center gap-4 text-white">
            <div className="w-14 h-14 bg-white/10 rounded-full flex items-center justify-center border border-white/20">
              <Phone size={24} className="text-[var(--color-accent-gold)]" />
            </div>
            <div>
              <p className="text-gray-400 font-medium">Prefer calling?</p>
              <a href="tel:+918273490102" className="text-2xl font-bold hover:text-[var(--color-accent-gold)] transition-colors">+91 82734 90102</a>
            </div>
          </div>
        </motion.div>

        {/* Right Side: Form */}
        <motion.div 
          initial={{ opacity: 0, x: 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          className="w-full md:w-1/2"
        >
          <div className="bg-white rounded-3xl p-8 shadow-2xl relative overflow-hidden">
            <div className="absolute top-0 left-0 w-full h-2 bg-[var(--color-accent-gold)]" />
            <h3 className="text-2xl font-black text-[var(--color-primary-dark)] mb-6">Booking Details</h3>
            
            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative">
                  <User className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input required placeholder="Your Name" name="name" value={formData.name} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-accent-gold)] focus:border-transparent outline-none transition-all font-medium text-gray-800" />
                </div>
                <div className="relative">
                  <Phone className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input required placeholder="Phone Number" name="phone" type="tel" value={formData.phone} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-accent-gold)] focus:border-transparent outline-none transition-all font-medium text-gray-800" />
                </div>
              </div>

              <div className="relative">
                <Car className="absolute left-3 top-3.5 text-gray-400" size={20} />
                <select required name="serviceType" value={formData.serviceType} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-accent-gold)] focus:border-transparent outline-none transition-all font-medium text-gray-800 appearance-none">
                  <option>Car Rental</option>
                  <option>Tour Package</option>
                  <option>Airport Drop/Pickup</option>
                  <option>Outstation Trip</option>
                </select>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative">
                  <MapPin className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input required placeholder="Pickup Location" name="pickup" value={formData.pickup} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-accent-gold)] focus:border-transparent outline-none transition-all font-medium text-gray-800" />
                </div>
                <div className="relative">
                  <Navigation className="absolute left-3 top-3.5 text-gray-400" size={20} />
                  <input required placeholder="Drop Location" name="drop" value={formData.drop} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-accent-gold)] focus:border-transparent outline-none transition-all font-medium text-gray-800" />
                </div>
              </div>

              <div className="relative">
                <Calendar className="absolute left-3 top-3.5 text-gray-400" size={20} />
                <input required type="date" name="date" value={formData.date} onChange={handleChange} className="w-full pl-10 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:ring-2 focus:ring-[var(--color-accent-gold)] focus:border-transparent outline-none transition-all font-medium text-gray-800" />
              </div>

              <button type="submit" className="w-full bg-[var(--color-accent-gold)] hover:bg-[var(--color-accent-gold-hover)] text-white font-bold py-4 rounded-xl shadow-[0_4px_14px_0_rgba(245,158,11,0.39)] hover:shadow-[0_6px_20px_rgba(245,158,11,0.23)] transition-all flex justify-center items-center gap-2 transform hover:-translate-y-0.5">
                Book via WhatsApp
                <Navigation size={18} />
              </button>

            </form>
          </div>
        </motion.div>

      </div>
    </section>
  );
}
