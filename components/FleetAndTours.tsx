"use client";
import { motion } from 'framer-motion';
import Image from 'next/image';
import { CheckCircle2 } from 'lucide-react';

const fleet = [
  {
    name: 'Toyota Innova Crysta',
    type: 'Premium SUV',
    image: '/assets/car-innova.png',
    features: ['7 Seater', 'AC', 'Luggage Space', 'Professional Driver']
  },
  {
    name: 'Maruti Suzuki Dzire',
    type: 'Comfort Sedan',
    image: '/assets/car-innova.png', // Fallback since dzire generation canceled, using innova twice for demo
    features: ['4 Seater', 'AC', 'Affordable', 'City Tours']
  }
];

const tours = [
  {
    name: 'Char Dham Yatra',
    duration: '10 Days / 9 Nights',
    image: '/assets/tour-package.png',
    price: 'Best Price Guaranteed'
  },
  {
    name: 'Nainital Weekend Getaway',
    duration: '3 Days / 2 Nights',
    image: '/assets/tour-package.png',
    price: 'Customized Packages'
  }
];

export default function FleetAndTours() {
  return (
    <section id="vehicles" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Fleet Section */}
        <div className="mb-20">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-[var(--color-primary-dark)] mb-6">Our Premium Fleet</h2>
            <p className="text-lg text-gray-600">Travel in comfort with our well-maintained, sanitized top-class vehicles.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {fleet.map((car, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="bg-[var(--color-gray-soft)] rounded-3xl p-8 flex flex-col md:flex-row items-center gap-8 hover:shadow-2xl transition-all border border-transparent hover:border-[var(--color-accent-gold)] group"
              >
                <div className="w-full md:w-1/2 relative h-48">
                  <Image src={car.image} alt={car.name} fill className="object-contain group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="w-full md:w-1/2">
                  <p className="text-sm text-[var(--color-accent-gold)] font-bold uppercase tracking-wider mb-1">{car.type}</p>
                  <h3 className="text-2xl font-black text-[var(--color-primary-dark)] mb-4">{car.name}</h3>
                  <ul className="space-y-2 mb-6 text-gray-700 font-medium">
                    {car.features.map((feature, fIdx) => (
                      <li key={fIdx} className="flex items-center gap-2">
                        <CheckCircle2 size={18} className="text-green-500" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <a href="#booking" className="inline-block bg-[var(--color-primary-dark)] text-white px-6 py-2 rounded-lg font-bold hover:bg-[var(--color-accent-gold)] transition-colors">Book Vehicle</a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tours Section */}
        <div>
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl md:text-5xl font-black text-[var(--color-primary-dark)] mb-6">Popular Tour Packages</h2>
            <p className="text-lg text-gray-600">Explore breathtaking destinations with our expertly planned itineraries.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {tours.map((tour, idx) => (
              <motion.div 
                key={idx}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.2 }}
                className="group relative rounded-3xl overflow-hidden shadow-lg h-[400px] cursor-pointer"
              >
                <Image src={tour.image} alt={tour.name} fill className="object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                <div className="absolute bottom-0 left-0 w-full p-8">
                  <p className="text-[var(--color-accent-gold)] font-bold mb-2">{tour.duration}</p>
                  <h3 className="text-3xl font-black text-white mb-2">{tour.name}</h3>
                  <p className="text-gray-300 font-medium mb-4">{tour.price}</p>
                  <a href="#booking" className="inline-block border-2 border-white text-white px-6 py-2 rounded-full font-bold hover:bg-white hover:text-[var(--color-primary-dark)] transition-colors">View Details</a>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
