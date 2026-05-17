import Link from 'next/link';
import { MapPin, Phone, Mail } from 'lucide-react';

export default function Footer() {
  return (
    <footer id="contact" className="bg-[#0F172A] pt-20 pb-10 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          
          {/* Brand Info */}
          <div>
            <h3 className="text-3xl font-black tracking-tighter text-white mb-6">
              SMART <span className="text-[#F59E0B]">CHOICE</span>
            </h3>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Premium car rental and tour packages across India. Your trusted partner for safe, reliable, and comfortable journeys.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#F59E0B] hover:text-white transition-colors font-bold text-sm">
                FB
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#F59E0B] hover:text-white transition-colors font-bold text-sm">
                IG
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-[#F59E0B] hover:text-white transition-colors font-bold text-sm">
                X
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Quick Links</h4>
            <ul className="space-y-4">
              <li><Link href="#" className="text-gray-400 hover:text-[#F59E0B] transition-colors">Home</Link></li>
              <li><Link href="#about" className="text-gray-400 hover:text-[#F59E0B] transition-colors">About Us</Link></li>
              <li><Link href="#services" className="text-gray-400 hover:text-[#F59E0B] transition-colors">Our Services</Link></li>
              <li><Link href="#vehicles" className="text-gray-400 hover:text-[#F59E0B] transition-colors">Vehicle Fleet</Link></li>
              <li><Link href="#vehicles" className="text-gray-400 hover:text-[#F59E0B] transition-colors">Tour Packages</Link></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Our Services</h4>
            <ul className="space-y-4">
              <li className="text-gray-400">Premium Car Rental</li>
              <li className="text-gray-400">Outstation Trips</li>
              <li className="text-gray-400">Local City Sightseeing</li>
              <li className="text-gray-400">Airport Pickup/Drop</li>
              <li className="text-gray-400">Corporate Travel</li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h4 className="text-white font-bold text-lg mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start">
                <MapPin className="text-[#F59E0B] mr-3 mt-1 shrink-0" size={20} />
                <span className="text-gray-400">Bhimgoda, Haridwar, Uttarakhand, India</span>
              </li>
              <li className="flex items-center">
                <Phone className="text-[#F59E0B] mr-3 shrink-0" size={20} />
                <a href="tel:+918273490102" className="text-gray-400 hover:text-white transition-colors">+91 82734 90102</a>
              </li>
              <li className="flex items-center">
                <Mail className="text-[#F59E0B] mr-3 shrink-0" size={20} />
                <a href="mailto:info@smartchoicetourandtravels.com" className="text-gray-400 hover:text-white transition-colors">info@smartchoicetourandtravels.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 pt-8 flex flex-col md:flex-row justify-between items-center">
          <p className="text-gray-500 text-sm mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Smart Choice Tour and Travels. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <Link href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Privacy Policy</Link>
            <Link href="#" className="text-gray-500 hover:text-white text-sm transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
