"use client";
import { motion, Variants } from 'framer-motion';
import { Car, Map, PlaneTakeoff, Navigation } from 'lucide-react';

const services = [
  {
    icon: <Car size={40} className="text-[var(--color-accent-gold)] mb-4" />,
    title: 'Premium Car Rental',
    description: 'A wide range of well-maintained premium cars and sedans for your comfortable journey.'
  },
  {
    icon: <Map size={40} className="text-[var(--color-accent-gold)] mb-4" />,
    title: 'Tour Packages',
    description: 'Curated and affordable tour packages including Char Dham Yatra, Nainital, and Mussoorie.'
  },
  {
    icon: <PlaneTakeoff size={40} className="text-[var(--color-accent-gold)] mb-4" />,
    title: 'Airport Pickup/Drop',
    description: 'Punctual and hassle-free airport transfer services available 24/7 at affordable rates.'
  },
  {
    icon: <Navigation size={40} className="text-[var(--color-accent-gold)] mb-4" />,
    title: 'Outstation Trips',
    description: 'Hire our expert drivers and comfortable vehicles for safe outstation trips across India.'
  }
];

export default function Services() {
  const containerVariants: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.2 }
    }
  };

  const itemVariants: Variants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" }
    }
  };

  return (
    <section id="services" className="py-24 bg-[var(--color-gray-soft)]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-[var(--color-accent-gold)] font-bold tracking-widest uppercase text-sm mb-3">What We Provide</p>
          <h2 className="text-4xl md:text-5xl font-black text-[var(--color-primary-dark)] mb-6">Our Premium Services</h2>
          <p className="text-lg text-gray-600">
            We ensure comfort, safety, and reliability on every journey.
          </p>
        </div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8"
        >
          {services.map((service, index) => (
            <motion.div 
              key={index} 
              variants={itemVariants}
              className="bg-white rounded-2xl p-8 shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 group hover:-translate-y-2 relative overflow-hidden"
            >
              {/* Highlight bar at top */}
              <div className="absolute top-0 left-0 w-full h-1 bg-[var(--color-accent-gold)] transform origin-left scale-x-0 group-hover:scale-x-100 transition-transform duration-300" />
              
              <div className="bg-[var(--color-gray-soft)] w-20 h-20 rounded-full flex items-center justify-center mb-6 group-hover:bg-[var(--color-primary-dark)] transition-colors duration-300">
                <div className="group-hover:text-[var(--color-accent-gold)] transition-colors duration-300">
                  {service.icon}
                </div>
              </div>
              <h3 className="text-2xl font-bold text-[var(--color-primary-dark)] mb-3">{service.title}</h3>
              <p className="text-gray-600 leading-relaxed">
                {service.description}
              </p>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </section>
  );
}
