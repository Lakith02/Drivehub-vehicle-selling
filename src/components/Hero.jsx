import { useState } from 'react';

const Hero = ({ onSearch }) => {
  const [filters, setFilters] = useState({ fuel: "", type: "", year: "", price: "" });

  const handleChange = (e) => {
    const newFilters = { ...filters, [e.target.name]: e.target.value };
    setFilters(newFilters);
    onSearch(newFilters);
  };

  return (
    <header id="home" className="relative h-[85vh] flex items-center justify-center text-white">
      <div className="absolute inset-0 bg-black/60 z-10"></div>
      <img src="https://www.drivehubauto.co.nz/images/thumbnail.jpg?v=1er" alt="Hero" className="absolute inset-0 w-full h-full object-cover" />
      <div className="relative z-20 text-center w-full max-w-5xl px-6">
        <h1 className="text-5xl md:text-6xl font-bold mb-10 drop-shadow-lg">Find Your Dream Car</h1>
        <div className="bg-white dark:bg-gray-900 p-4 rounded-2xl shadow-2xl grid grid-cols-1 md:grid-cols-5 gap-4 items-center transition-colors">
          <select name="price" onChange={handleChange} className="p-3 text-gray-800 dark:text-gray-200 dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 outline-none">
            <option value="">Max Price</option>
            <option value="10000000">Up to Rs10m</option>
            <option value="20000000">Up to Rs20m</option>
            <option value="30000000">Up to Rs30m</option>
          </select>
          <select name="fuel" onChange={handleChange} className="p-3 text-gray-800 dark:text-gray-200 dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 outline-none">
            <option value="">Fuel Type</option>
            <option value="Petrol">Petrol</option><option value="Diesel">Diesel</option><option value="Hybrid">Hybrid</option><option value="Electric">Electric</option>
          </select>
          <select name="type" onChange={handleChange} className="p-3 text-gray-800 dark:text-gray-200 dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 outline-none">
            <option value="">Body Type</option>
            <option value="Sedan">Sedan</option><option value="SUV">SUV</option><option value="Truck">Truck</option><option value="BIKE">BIKE</option>
          </select>
          <input name="year" type="number" placeholder="Year" onChange={handleChange} className="p-3 text-gray-800 dark:text-gray-200 dark:bg-gray-900 border-r border-gray-100 dark:border-gray-800 outline-none" />
          <button className="bg-blue-600 text-white p-3 rounded-xl font-bold hover:bg-blue-700">Search</button>
        </div>
      </div>
    </header>
  );
};

export default Hero;