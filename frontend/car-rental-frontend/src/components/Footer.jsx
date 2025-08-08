import React from "react";
import { Facebook, Instagram, Twitter, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import footerBg from "../assets/footer-bg.jpg"; 

const Footer = () => {
  return (
    <footer
      className="text-white py-10 mt-20 bg-cover bg-center"
      style={{ backgroundImage: `url(${footerBg})` }}
    >
      <div className="bg-black/90 py-20">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-4 gap-10">
          
         
          <div>
            <h2 className="text-2xl font-bold mb-2">Rent Go</h2>
            <p className="text-sm text-gray-300">Your trusted car rental partner.</p>
          </div>

          
          <div>
            <h3 className="text-lg font-semibold mb-3">Quick Links</h3>
            <ul className="space-y-2 text-gray-300">
              <li><Link to="/" className="hover:underline">Home</Link></li>
              <li><Link to="/cars" className="hover:underline">Cars</Link></li>
              <li><Link to="/services" className="hover:underline">Services</Link></li>
              <li><Link to="/about" className="hover:underline">About</Link></li>
              <li>
                <Link to="/reviews">
                  <button className="bg-blue-600 hover:bg-blue-700 text-white py-2 px-4 rounded-md w-full text-center">
                    Reviews & Ratings
                  </button>
                </Link>
              </li>
            </ul>
          </div>

         
          <div>
            <h3 className="text-lg font-semibold mb-3">Follow Us</h3>
            <div className="flex space-x-4 text-gray-300">
              {[Facebook, Instagram, Twitter, Mail].map((Icon, idx) => (
                <a key={idx} href="#" className="hover:text-blue-400 transition-transform duration-200 hover:scale-110">
                  <Icon />
                </a>
              ))}
            </div>
          </div>

       
          <div>
            <h3 className="text-lg font-semibold mb-3">Newsletter</h3>
            <p className="text-sm text-gray-300 mb-2">Get latest updates & offers.</p>
            <form className="flex flex-col space-y-2">
              <input
                type="email"
                placeholder="Enter your email"
                className="px-3 py-2 rounded bg-gray-800 text-sm text-white border border-gray-700 focus:outline-none"
              />
              <button
                type="submit"
                className="bg-blue-600 hover:bg-blue-700 text-white py-2 rounded text-sm"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        
        <div className="text-center text-xs mt-10 text-gray-400 border-t border-white/10 pt-4">
          &copy; {new Date().getFullYear()} Rent Go. All rights reserved.
        </div>
      </div>
    </footer>
  );
};

export default Footer;
