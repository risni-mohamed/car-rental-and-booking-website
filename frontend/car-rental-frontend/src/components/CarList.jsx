const CarList = () => {
    return (
      <div className="container mx-auto p-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-lg shadow-lg p-4">
          <img src="https://via.placeholder.com/300" alt="Car" className="w-full rounded-t-lg" />
          <h2 className="text-xl font-semibold mt-2">Car Model</h2>
          <p className="text-gray-600">Price: $100/day</p>
          <button className="mt-4 bg-blue-600 text-white px-4 py-2 rounded-full hover:bg-blue-700">
            Book Now
          </button>
        </div>
      </div>
    );
  };
  
  export default CarList;
  