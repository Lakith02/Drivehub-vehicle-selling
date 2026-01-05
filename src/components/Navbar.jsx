import { useState } from 'react';

const Navbar = ({ onAddCar, darkMode, setDarkMode }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({ name: '', fuel: 'Petrol', type: 'Sedan', year: '', price: '', image: '' });

  const handleImage = (e) => {
    const reader = new FileReader();
    reader.onload = () => setFormData({ ...formData, image: reader.result });
    reader.readAsDataURL(e.target.files[0]);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddCar({ ...formData, id: Date.now(), price: parseInt(formData.price) });
    setIsModalOpen(false);
    setFormData({ name: '', fuel: 'Petrol', type: 'Sedan', year: '', price: '', image: '' });
  };

  return (
    <>
      <nav className="flex justify-between items-center px-10 py-5 bg-white dark:bg-gray-900 border-b dark:border-gray-800 shadow-md sticky top-0 z-50 transition-colors">
        <div className="text-2xl font-black text-blue-600 tracking-tighter cursor-pointer">
          DRIVE<span className="text-gray-800 dark:text-white">HUB</span>
        </div>
        
        <ul className="hidden md:flex gap-8 text-gray-600 dark:text-gray-300 font-medium">
          <li><a href="#" className="hover:text-blue-600">Home</a></li>
          <li><a href="#gallery" className="hover:text-blue-600">Gallery</a></li>
          <li><a href="#about" className="hover:text-blue-600">About</a></li>
          <li><a href="#contact" className="hover:text-blue-600">Contact</a></li>
        </ul>
        
        <div className="flex items-center gap-4">
          <button onClick={() => setDarkMode(!darkMode)} className="p-2 rounded-lg bg-gray-100 dark:bg-gray-800 text-xl">
            {darkMode ? '☀️' : '🌙'}
          </button>
          <button onClick={() => setIsModalOpen(true)} className="bg-blue-600 text-white px-6 py-2 rounded-full font-bold hover:bg-blue-700 transition">
            Sell Your Car
          </button>
        </div>
      </nav>

      {isModalOpen && (
        <div className="fixed inset-0 bg-black/70 z-[100] flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-white dark:bg-gray-800 p-8 rounded-2xl max-w-md w-full shadow-2xl overflow-y-auto max-h-[90vh]">
            <h2 className="text-2xl font-bold mb-6 text-gray-800 dark:text-white">List Your Vehicle</h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="border-2 border-dashed border-gray-200 dark:border-gray-700 p-4 text-center rounded-xl bg-gray-50 dark:bg-gray-900">
                {formData.image && <img src={formData.image} className="h-32 w-full object-cover rounded-lg mb-2" />}
                <input type="file" accept="image/*" onChange={handleImage} className="text-sm dark:text-gray-400" required />
              </div>
              <input placeholder="Make/Model" className="w-full p-3 border dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white" onChange={e => setFormData({...formData, name: e.target.value})} required />
              <div className="grid grid-cols-2 gap-4">
                <select className="p-3 border dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white" onChange={e => setFormData({...formData, fuel: e.target.value})}>
                  <option>Petrol</option><option>Diesel</option><option>Hybrid</option><option>Electric</option>
                </select>
                <input type="number" placeholder="Year" className="p-3 border dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white" onChange={e => setFormData({...formData, year: e.target.value})} required />
              </div>
              <select className="w-full p-3 border dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white" onChange={e => setFormData({...formData, type: e.target.value})}>
                <option>Sedan</option><option>SUV</option><option>Truck</option><option>BIKE</option>
              </select>
              <input type="number" placeholder="Price (Rs)" className="w-full p-3 border dark:border-gray-700 rounded-lg dark:bg-gray-900 dark:text-white" onChange={e => setFormData({...formData, price: e.target.value})} required />
              <div className="flex gap-4 pt-4">
                <button type="button" onClick={() => setIsModalOpen(false)} className="flex-1 py-3 text-gray-500 font-bold">Cancel</button>
                <button type="submit" className="flex-1 bg-blue-600 text-white py-3 rounded-xl font-bold">List Now</button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;