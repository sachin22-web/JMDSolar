import { useState } from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  Facebook,
  Instagram,
  Twitter,
  Linkedin,
  Youtube,
  ArrowUp,
} from "lucide-react";

export default function Footer() {

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-gradient-to-r from-[#183351] to-[#105399] text-white relative">
      {/* Main Footer Content */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {/* Company Info & Location */}
          <div className="lg:col-span-1">
            <div className="flex items-center space-x-3 mb-6">
              <img 
                src="https://cdn.builder.io/api/v1/image/assets%2Fdfdc4fe1eccd411b9b686d6593e6dad1%2F828f368b85d64248badb3dd56b1044bd?format=webp&width=800" 
                alt="JMD Infinity Links Logo" 
                className="h-12 w-auto"
              />
              <div>
                <div className="font-bold text-lg text-white">
                  JMD INFINITY LINKS
                </div>
                <div className="text-xs text-blue-200">Private Limited</div>
              </div>
            </div>
            <p className="text-blue-100 mb-6 text-sm leading-relaxed">
              Leading infrastructure development company providing innovative solutions 
              for power projects, solar installations, security systems, and road construction.
            </p>
            
            <h3 className="text-lg font-semibold mb-4">Location:</h3>
            <div className="space-y-3 text-sm">
              <div className="flex items-start space-x-2">
                <MapPin size={16} className="text-blue-300 mt-1 flex-shrink-0" />
                <div>
                  <p className="font-medium text-blue-200">Office Address:</p>
                  <p className="text-blue-100">Sec-4, Extension Rohtak 124001, Haryana</p>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-6">Quick Links</h3>
            <div className="space-y-3">
              <Link to="/about" className="block text-blue-100 hover:text-white transition-colors duration-200">
                ▶ About Us
              </Link>
              <div>
                <p className="text-blue-100 font-medium mb-2">▶ Our Projects</p>
                <div className="ml-4 space-y-2">
                  <Link to="/projects/power-project" className="block text-blue-200 hover:text-white transition-colors duration-200 text-sm">
                    Power Project
                  </Link>
                  <Link to="/projects/solar-street-light" className="block text-blue-200 hover:text-white transition-colors duration-200 text-sm">
                    Solar Street Light
                  </Link>
                  <Link to="/projects/cctv-camera-installation" className="block text-blue-200 hover:text-white transition-colors duration-200 text-sm">
                    CCTV Camera Installation
                  </Link>
                  <Link to="/projects/road-construction" className="block text-blue-200 hover:text-white transition-colors duration-200 text-sm">
                    Road Construction
                  </Link>
                </div>
              </div>

              <Link to="/contact" className="block text-blue-100 hover:text-white transition-colors duration-200">
                ▶ Contact
              </Link>
            </div>
          </div>

          {/* Contact Info */}
          <div className="lg:col-span-1">
            <h3 className="text-lg font-semibold mb-6">Contact Info</h3>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                <Phone size={18} className="text-blue-300" />
                <div>
                  <p className="text-blue-100">+91 7419193002</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail size={18} className="text-blue-300" />
                <div>
                  <p className="text-blue-100">jmdinfinitylinks@gmail.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-3">
                <Clock size={18} className="text-blue-300 mt-1" />
                <div>
                  <p className="text-blue-200 font-medium">Office Open:</p>
                  <p className="text-blue-100">09AM to 6PM Mon-Sat</p>
                </div>
              </div>
            </div>

            {/* Social Media */}
            <div className="mt-6">
              <h4 className="font-medium mb-3 text-blue-200">Follow Us:</h4>
              <div className="flex space-x-3">
                <a
                  href="https://www.facebook.com/profile.php?id=61577954399212"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-blue-600 rounded-full flex items-center justify-center hover:bg-blue-500 transition-colors duration-200"
                >
                  <Facebook size={16} />
                </a>
                <a
                  href="jmd123infinity"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-pink-600 rounded-full flex items-center justify-center hover:bg-pink-500 transition-colors duration-200"
                >
                  <Instagram size={16} />
                </a>
                <a
                  href="https://twitter.com/jmdinfinitylinks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-blue-400 rounded-full flex items-center justify-center hover:bg-blue-300 transition-colors duration-200"
                >
                  <Twitter size={16} />
                </a>
                <a
                  href="https://linkedin.com/company/jmdinfinitylinks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-blue-700 rounded-full flex items-center justify-center hover:bg-blue-600 transition-colors duration-200"
                >
                  <Linkedin size={16} />
                </a>
                <a
                  href="https://youtube.com/jmdinfinitylinks"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center hover:bg-red-500 transition-colors duration-200"
                >
                  <Youtube size={16} />
                </a>
              </div>
            </div>
          </div>


        </div>
      </div>

      {/* Bottom Footer */}
      {/* <div className="border-t border-white/20 py-4">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-blue-100 text-sm text-center md:text-left">
              <p>&copy; 2024 JMD Infinity Links Private Limited. All rights reserved.</p>
              <p className="mt-1">Designed and Developed with ❤️ for Excellence</p>
            </div>
            <div className="flex items-center space-x-4 text-sm">
              <Link to="/privacy-policy" className="text-blue-200 hover:text-white transition-colors duration-200">
                Privacy Policy
              </Link>
              <span className="text-blue-300">|</span>
              <Link to="/terms-conditions" className="text-blue-200 hover:text-white transition-colors duration-200">
                Terms & Conditions
              </Link>
            </div>
          </div>
        </div>
      </div> */}

      {/* Scroll to Top Button */}
      <button
        onClick={scrollToTop}
        className="absolute -top-6 right-8 w-12 h-12 bg-[#33BDFF] hover:bg-blue-500 rounded-full flex items-center justify-center transition-colors duration-200 shadow-lg"
        aria-label="Scroll to top"
      >
        <ArrowUp size={20} className="text-white" />
      </button>
    </footer>
  );
}
