import { Link } from 'react-router-dom';

const Gallery = ({ cars, onDelete }) => {
  return (
    <section id="gallery" className="py-20 px-10 max-w-7xl mx-auto">
      <h2 className="text-3xl font-bold mb-8 dark:text-white underline decoration-blue-600 underline-offset-8">
        Inventory ({cars.length})
      </h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {cars.map((car) => (
          <div 
            key={car.id} 
            className="group relative bg-white dark:bg-gray-900 rounded-2xl overflow-hidden shadow-lg border border-gray-100 dark:border-gray-800 transition-all hover:shadow-2xl hover:-translate-y-1"
          >
            
            {/* DELETE BUTTON - positioned z-50 to stay on top of the Link */}
            <button 
              onClick={(e) => {
                e.preventDefault(); // Prevents the Link from triggering
                onDelete(car.id);
              }}
              className="absolute top-4 right-4 z-50 bg-red-500/90 hover:bg-red-600 text-white p-2 rounded-full shadow-xl opacity-0 group-hover:opacity-100 transition-opacity"
              title="Remove Car"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M9 2a1 1 0 00-.894.553L7.382 4H4a1 1 0 000 2v10a2 2 0 002 2h8a2 2 0 002-2V6a1 1 0 100-2h-3.382l-.724-1.447A1 1 0 0011 2H9zM7 8a1 1 0 012 0v6a1 1 0 11-2 0V8zm5-1a1 1 0 00-1 1v6a1 1 0 102 0V8a1 1 0 00-1-1z" clipRule="evenodd" />
              </svg>
            </button>

            {/* CLICKABLE LINK WRAPPER */}
            <Link to={`/car/${car.id}`} className="block">
              <div className="relative overflow-hidden h-56">
                <img 
                  src={car.image} 
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" 
                  alt={car.name} 
                />
                <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                   <span className="bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold border border-white/30">
                     View Details
                   </span>
                </div>
              </div>
              
              <div className="p-6">
                <h3 className="text-xl font-bold mb-2 dark:text-white group-hover:text-blue-600 transition-colors">
                  {car.name}
                </h3>
                <p className="text-blue-600 text-2xl font-black mb-4">
                  Rs {car.price ? car.price.toLocaleString() : "0"}
                </p>
                
                <div className="flex justify-between text-gray-400 dark:text-gray-500 text-xs uppercase font-bold tracking-widest border-t dark:border-gray-800 pt-4">
                  <span>{car.fuel}</span>
                  <span>{car.type}</span>
                  <span>{car.year}</span>
                </div>
              </div>
            </Link>
          </div>
        ))}
      </div>

      {cars.length === 0 && (
        <div className="text-center py-20">
          <p className="text-gray-500 dark:text-gray-400 text-xl italic">No vehicles found in this category.</p>
        </div>
      )}
    </section>
  );
};

export default Gallery;