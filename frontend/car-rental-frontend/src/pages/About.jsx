import heroImage from '../assets/about-hero.jpg';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';

const About = () => {
  return (
    <div>
    
      <div
        className="relative bg-cover bg-center h-[320px] flex items-center justify-center text-white"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 to-black/40" />
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9 }}
          className="relative z-10 text-center px-4"
        >
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 drop-shadow-md">
            Welcome to <span className="text-blue-400">Rent Go</span>
          </h1>
          <p className="text-lg md:text-xl font-light text-gray-200">
            Where every journey starts with comfort & trust.
          </p>
        </motion.div>
      </div>

   
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
        viewport={{ once: true }}
        className="max-w-5xl mx-auto px-6 py-16 text-center"
      >
        <h2 className="text-3xl font-bold text-gray-800 mb-6">Who We Are</h2>
        <p className="text-lg text-gray-700 leading-relaxed mb-8">
          At Rent Go, we're passionate about creating smooth, dependable, and affordable rental experiences.
          Whether you need a sleek car for a business trip or a spacious SUV for a family vacation — we've got you covered.
        </p>

        <div className="grid gap-6 text-left md:grid-cols-2 mt-10">
          <div>
            <h3 className="text-2xl font-semibold text-gray-800 mb-2">Why Choose Us?</h3>
            <ul className="space-y-3 text-gray-700 text-base">
              <li>✅ Wide range of cars to suit every lifestyle</li>
              <li>✅ Transparent pricing with no hidden charges</li>
              <li>✅ 24/7 customer assistance</li>
              <li>✅ Simple online booking and secure checkout</li>
            </ul>
          </div>
          <div className="flex items-center justify-center">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-blue-600 text-white font-semibold px-8 py-4 rounded-xl shadow-lg transition duration-300 cursor-pointer"
            >
              <Link to="/cars">🚘 Browse Our Cars</Link>
            </motion.div>
          </div>
        </div>
      </motion.section>
      
<div className="bg-gray-100 py-16 mt-20">
  <div className="max-w-5xl mx-auto px-6 text-center">
    <h2 className="text-3xl font-bold text-gray-800 mb-4">Contact Us</h2>
    <p className="text-gray-700 mb-10">We're here to assist you with any inquiries or bookings.</p>

    <div className="grid gap-6 md:grid-cols-3 text-left">
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-xl font-semibold text-blue-600 mb-2">📍 Address</h3>
        <p className="text-gray-700">
          No.22/1, Wilgoda Road<br />
          Kurunegala, Sri Lanka
        </p>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-xl font-semibold text-blue-600 mb-2">📞 Phone</h3>
        <a href="tel:+94761695940" className="text-blue-600 hover:underline">
          +94 761 695 940
        </a>
      </div>
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h3 className="text-xl font-semibold text-blue-600 mb-2">✉️ Email</h3>
        <a href="mailto:rentgo@gmail.com" className="text-blue-600 hover:underline">
          rentgo@gmail.com
        </a>
      </div>
    </div>


    <div className="mt-12 rounded-xl overflow-hidden shadow-lg">
      <iframe
        title="Rent Go Location"
        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d126736.45693663737!2d80.30111950860139!3d7.486995088914702!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3afca12c65a2ef03%3A0x98dc5c4c3eeb2fa0!2sWilgoda%20Rd%2C%20Kurunegala%2C%20Sri%20Lanka!5e0!3m2!1sen!2slk!4v1713521874555!5m2!1sen!2slk"
        width="100%"
        height="300"
        style={{ border: 0 }}
        allowFullScreen=""
        loading="lazy"
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>
    </div>
  </div>
</div>



    </div>
  );
};

export default About;
