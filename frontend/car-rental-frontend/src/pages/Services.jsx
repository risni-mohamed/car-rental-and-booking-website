import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { db } from '../firebase';
import { collection, getDocs } from 'firebase/firestore';
import { useNavigate } from "react-router-dom";
import heroImage from "../assets/service-hero.jpg";

const Services = () => {
  const [services, setServices] = useState([]);
  const navigate = useNavigate();

  
  const fetchServices = async () => {
    const snapshot = await getDocs(collection(db, 'services'));
    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));
    setServices(data);
  };

  useEffect(() => {
    fetchServices();
  }, []);

  
  const handleBookNow = (serviceName) => {
    navigate(`/booking?service=${encodeURIComponent(serviceName)}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div
        className="relative bg-cover bg-center h-[320px] flex items-center justify-center text-white"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <motion.div
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.9 }}
                  className="text-center px-4"
                >
        
          <h1 className="text-4xl md:text-5xl font-extrabold tracking-tight mb-2 drop-shadow-md">
            Our <span className="text-blue-400">Services</span>
          </h1>
          <p className="text-lg md:text-xl font-light text-gray-200">
            Explore what Rent Go can do to make your journey smoother, safer, and more enjoyable.
          </p>
          
        </motion.div>
      </div>

      <div className="max-w-5xl mx-auto py-16 px-6">
        <div className="grid md:grid-cols-3 gap-8">
          {services.length === 0 ? (
            <p className="text-center col-span-3 text-gray-500">No services available.</p>
          ) : (
            services.map((service, index) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="bg-white rounded-2xl shadow-md border border-transparent hover:border-blue-200 hover:shadow-[0_10px_25px_-5px_rgba(59,130,246,0.2)] p-6 transition-transform transform hover:-translate-y-1 flex flex-col justify-between"
              >
                <div>
                  <div className="w-16 h-16 mx-auto mb-4 flex items-center justify-center bg-blue-100 rounded-full shadow-inner text-blue-600 text-2xl font-bold uppercase">
                    {service.name?.charAt(0)}
                  </div>
                  <h3 className="text-xl font-bold text-blue-700 mb-2 text-center">{service.name}</h3>
                  <p className="text-gray-600 text-sm text-center leading-relaxed">{service.description}</p>
                </div>
                
                <div className="mt-6 text-center">
                  <button
                    className="bg-blue-600 hover:bg-blue-700 text-white font-semibold px-5 py-2 rounded-lg transition duration-300"
                    onClick={() => handleBookNow(service.name)}
                  >
                    Book Now
                  </button>
                </div>
              </motion.div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default Services;
