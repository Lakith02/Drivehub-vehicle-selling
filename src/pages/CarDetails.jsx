import { useParams, useNavigate } from 'react-router-dom';
import { useEffect, useState } from 'react';

const CarDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [car, setCar] = useState(null);

  useEffect(() => {
    const rawData = localStorage.getItem('drivehub_data');
    const savedCars = rawData ? JSON.parse(rawData) : [];
    const foundCar = savedCars.find(item => String(item.id) === String(id));
    if (foundCar) setCar(foundCar);
  }, [id]);

  if (!car) return null;

  return (
    <div className="relative min-h-screen overflow-hidden bg-white dark:bg-gray-950 transition-colors duration-500">
      
      {/* --- ANIMATED BACKGROUND LAYER --- */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-400/20 dark:bg-blue-600/10 blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-400/20 dark:bg-purple-600/10 blur-[120px] animate-bounce [animation-duration:10s]"></div>
      </div>

      <div className="relative z-10 max-w-6xl mx-auto p-6 md:p-10">
        {/* Back Button */}
        <button 
          onClick={() => navigate('/')} 
          className="mb-8 flex items-center gap-2 text-blue-600 font-bold hover:gap-4 transition-all"
        >
          <span>←</span> Back to Gallery
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          
          {/* Left Side: Animated Image Container */}
          <div className="relative group overflow-hidden rounded-3xl shadow-2xl border-4 border-white dark:border-gray-800 transform hover:scale-[1.01] transition-transform duration-500">
            <img 
              src={car.image} 
              className="w-full h-[400px] md:h-[600px] object-cover" 
              alt={car.name} 
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div className="absolute bottom-6 left-6">
               <span className="bg-blue-600 text-white px-4 py-1 rounded-full text-xs font-black tracking-widest uppercase">
                 Premium Listing
               </span>
            </div>
          </div>

          {/* Right Side: Details */}
          <div className="backdrop-blur-md bg-white/40 dark:bg-gray-900/40 p-8 rounded-3xl border border-white/20 dark:border-gray-800 shadow-xl">
            <h1 className="text-5xl md:text-7xl font-black dark:text-white mb-2 tracking-tighter italic uppercase">
              {car.name}
            </h1>
            
            <p className="text-4xl text-blue-600 font-black mb-6">
              Rs {car.price.toLocaleString()}
            </p>

            <div className="grid grid-cols-2 gap-4 mb-8">
              <div className="bg-white/50 dark:bg-gray-800/50 p-4 rounded-2xl border dark:border-gray-700">
                <span className="text-gray-400 text-xs font-bold uppercase">Condition</span>
                <p className="font-bold dark:text-white">Mint Condition</p>
              </div>
              <div className="bg-white/50 dark:bg-gray-800/50 p-4 rounded-2xl border dark:border-gray-700">
                <span className="text-gray-400 text-xs font-bold uppercase">Year</span>
                <p className="font-bold dark:text-white">{car.year}</p>
              </div>
            </div>

            <h3 className="text-lg font-bold dark:text-white mb-4">Core Specifications:</h3>
            <div className="space-y-3 mb-10">
               {['Fuel: ' + car.fuel, 'Type: ' + car.type, 'Transmission: Automatic', 'Drivetrain: AWD'].map((spec, i) => (
                 <div key={i} className="flex justify-between items-center text-gray-600 dark:text-gray-400 border-b dark:border-gray-800 pb-2">
                   <span className="font-medium">{spec.split(':')[0]}</span>
                   <span className="font-bold text-gray-800 dark:text-gray-200">{spec.split(':')[1]}</span>
                 </div>
               ))}
            </div>

            <button className="w-full py-5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl font-black text-xl shadow-lg shadow-blue-500/30 transition-all hover:scale-[1.02]">
              CONTACT DEALER
            </button>
          </div>

        </div>
      </div>
    </div>
  );
};

export default CarDetails;