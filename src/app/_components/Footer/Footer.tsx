import React from 'react';
import { FaPhoneAlt, FaEnvelope, FaMapMarkerAlt, FaFacebook, FaInstagram, FaTwitter } from 'react-icons/fa';
import Link from 'next/link';

export default function Footer() {



  return (
    <footer className="bg-[#101828] border-t border-gray-200 pt-12 pb-6">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
          
          <div className="lg:col-span-2">
            <h2 className="text-2xl font-bold text-green-600 mb-4">FreshCart</h2>
            <p className="text-white/60 mb-6 max-w-sm leading-relaxed">
              FreshCart is your one-stop destination for quality products. From fashion to electronics, 
              we bring you the best brands at competitive prices with a seamless shopping experience.
            </p>
            <div className="space-y-3">
              <div className="flex items-center gap-3 text-white/60">
                <FaPhoneAlt className="text-green-600" />
                <span>+1 (800) 123-4567</span>
              </div>
              <div className="flex items-center gap-3 text-white/60">
                <FaEnvelope className="text-green-600" />
                <span>support@freshcart.com</span>
              </div>
              <div className="flex items-center gap-3 text-white/60">
                <FaMapMarkerAlt className="text-green-600" />
                <span>123 Commerce Street, New York, NY 10001</span>
              </div>
            </div>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Shop</h4>
            <ul className="space-y-2 text-white/60">
              <li><Link href="/" className="hover:text-green-600 transition">All Products</Link></li>
              <li><Link href="/" className="hover:text-green-600 transition">Categories</Link></li>
              <li><Link href="/" className="hover:text-green-600 transition">Brands</Link></li>
              <li><Link href="/" className="hover:text-green-600 transition">Electronics</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Account & Support</h4>
            <ul className="space-y-2 text-white/60">
              <li><Link href="/" className="hover:text-green-600 transition">My Account</Link></li>
              <li><Link href="/" className="hover:text-green-600 transition">Order History</Link></li>
              <li><Link href="/" className="hover:text-green-600 transition">Contact Us</Link></li>
              <li><Link href="/" className="hover:text-green-600 transition">Help Center</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="font-bold text-white mb-4">Legal</h4>
            <ul className="space-y-2 text-white/60">
              <li><Link href="/" className="hover:text-green-600 transition">Privacy Policy</Link></li>
              <li><Link href="/" className="hover:text-green-600 transition">Terms of Service</Link></li>
              <li><Link href="/" className="hover:text-green-600 transition">Shipping Info</Link></li>
            </ul>
          </div>

        </div>

        <div className="mt-12 pt-8 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-500 text-sm">
            © 2026 FreshCart. All rights reserved.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-gray-400 hover:text-blue-600 text-xl transition"><FaFacebook /></a>
            <a href="#" className="text-gray-400 hover:text-pink-600 text-xl transition"><FaInstagram /></a>
            <a href="#" className="text-gray-400 hover:text-blue-400 text-xl transition"><FaTwitter /></a>
          </div>
        </div>
      </div>
    </footer>
  );
};



