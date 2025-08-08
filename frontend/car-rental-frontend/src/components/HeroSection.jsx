import { Link } from 'react-router-dom';
import heroBg from '../assets/hero-bg.jpg'; 

const HeroSection = () => {
  return (
    <section
      className="min-h-screen flex items-center justify-center bg-cover bg-center"
      style={{ backgroundImage: `url(${heroBg})` }}
    >
      <div className="bg-white/70 backdrop-blur-sm text-center px-4 max-w-2xl rounded-xl p-8">
        <h1 className="text-5xl md:text-6xl font-bold mb-6 text-gray-800 leading-tight">
          Find & Rent Your Perfect Car
        </h1>
        <p className="text-lg md:text-xl mb-8 text-gray-600">
          Rent Go makes car rental easy, affordable, and fast. Choose from a wide range of vehicles for every journey.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            to="/cars"
            className="bg-blue-600 text-white px-6 py-3 rounded-full font-semibold hover:bg-blue-700 transition"
          >
            Browse Cars
          </Link>
          <Link
            to="/register"
            className="bg-white border border-blue-600 text-blue-600 px-6 py-3 rounded-full font-semibold hover:bg-blue-600 hover:text-white transition"
          >
            Get Started
          </Link>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
