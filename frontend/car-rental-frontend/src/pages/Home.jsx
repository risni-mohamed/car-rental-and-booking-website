import { Link } from 'react-router-dom';
import HeroSection from '../components/HeroSection';

const Home = () => {
  return (
    <div>
      <HeroSection />

      <section className="py-16 px-4 bg-gray-100 text-center">
        <h2 className="text-3xl font-bold mb-4 text-gray-800">About Rent Go</h2>
        <p className="text-gray-600 max-w-2xl mx-auto mb-6">
          We offer hassle-free car rentals for every need – from weekend getaways to business trips.
        </p>
        <Link
          to="/about"
          className="inline-block bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
        >
          Learn More
        </Link>
      </section>

      <section className="py-16 px-4 text-center">
        <h2 className="text-3xl font-bold mb-8 text-gray-800">From Our Blog</h2>
        <div className="grid md:grid-cols-3 gap-6 max-w-6xl mx-auto">
          <div className="bg-white shadow-md rounded-lg p-4">
            <h3 className="text-xl font-semibold mb-2">Top 5 Road Trip Cars</h3>
            <p className="text-gray-600 text-sm">Find the best rides for unforgettable adventures.</p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-4">
            <h3 className="text-xl font-semibold mb-2">Saving Big on Rentals</h3>
            <p className="text-gray-600 text-sm">Smart ways to save money on your next rental.</p>
          </div>
          <div className="bg-white shadow-md rounded-lg p-4">
            <h3 className="text-xl font-semibold mb-2">Why Choose Rent Go?</h3>
            <p className="text-gray-600 text-sm">What makes our service different from the rest?</p>
          </div>
        </div>
        <Link
          to="/blog"
          className="inline-block mt-8 bg-blue-600 text-white px-6 py-2 rounded-full hover:bg-blue-700 transition"
        >
          View All Posts
        </Link>
      </section>
    </div>
  );
};

export default Home;
