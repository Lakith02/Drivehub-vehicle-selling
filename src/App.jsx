import { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Gallery from './components/Gallery';
import About from './components/About';
import Contact from './components/Contact';
import Footer from './components/Footer';
import CarDetails from './pages/CarDetails';

const INITIAL_CARS = [
  { id: 1, name: "TOYOTA PREMIO", price: 12500000, fuel: "Petrol", type: "Sedan", year: 2015, image: "https://riyasewana.com/uploads/toyota-premio-g-2015-2016110012361.jpg" },
  { id: 2, name: "TOYOTA AXIO", price: 11800000, fuel: "Petrol", type: "Sedan", year: 2018, image: "https://carmarket.lk/storage/app/vehicle_images/68be9bf4d03e5.jpeg" },
  { id: 3, name: "HONDA VEZEL", price: 15000000, fuel: "Hybrid", type: "SUV", year: 2019, image: "https://autostore.nyc3.cdn.digitaloceanspaces.com/22432_1.jpg" }
];

function App() {
  const [allCars, setAllCars] = useState(() => {
    const saved = localStorage.getItem('drivehub_data');
    return saved ? JSON.parse(saved) : INITIAL_CARS;
  });
  
  const [filteredCars, setFilteredCars] = useState(allCars);
  const [darkMode, setDarkMode] = useState(true);

  // Dark Mode Logic
  useEffect(() => {
    if (darkMode) document.documentElement.classList.add('dark');
    else document.documentElement.classList.remove('dark');
  }, [darkMode]);

  // Sync with LocalStorage
  useEffect(() => {
    localStorage.setItem('drivehub_data', JSON.stringify(allCars));
    setFilteredCars(allCars);
  }, [allCars]);

  const handleSearch = (filters) => {
    let results = allCars.filter(car => {
      const matchFuel = filters.fuel === "" || car.fuel.toLowerCase() === filters.fuel.toLowerCase();
      const matchType = filters.type === "" || car.type.toLowerCase() === filters.type.toLowerCase();
      const matchYear = filters.year === "" || car.year.toString() === filters.year;
      const matchPrice = filters.price === "" || car.price <= parseInt(filters.price);
      return matchFuel && matchType && matchYear && matchPrice;
    });
    setFilteredCars(results);
  };

  const handleAddCar = (newCar) => setAllCars([newCar, ...allCars]);

  const handleDeleteCar = (id) => {
    const confirmDelete = window.confirm("Are you sure you want to delete this car");
    if (confirmDelete) {
      setAllCars(allCars.filter(car => car.id !== id));
    }
  };

  return (
    <div className="bg-gray-50 dark:bg-gray-950 min-h-screen transition-colors duration-300">
      <Navbar onAddCar={handleAddCar} darkMode={darkMode} setDarkMode={setDarkMode} />
      
      <Routes>
        {/* HOME ROUTE: Shows all sections */}
        <Route path="/" element={
          <>
            <Hero onSearch={handleSearch} />
            <Gallery cars={filteredCars} onDelete={handleDeleteCar} />
            <About />
            <Contact />
          </>
        } />

        {/* DETAILS ROUTE: Shows only car details */}
        <Route path="/car/:id" element={<CarDetails />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default App;