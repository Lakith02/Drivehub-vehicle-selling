const Footer = () => {
  return (
    <footer className="bg-white dark:bg-gray-950 border-t border-gray-100 dark:border-gray-800 pt-16 pb-8 px-10 transition-colors duration-300">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
        
        {/* Brand Column */}
        <div className="col-span-1 md:col-span-1">
          <div className="text-2xl font-black text-blue-600 tracking-tighter mb-4">
            DRIVE<span className="text-gray-800 dark:text-white">HUB</span>
          </div>
          <p className="text-gray-500 dark:text-gray-400 text-sm leading-relaxed">
            Providing the best luxury car buying experience since 2010. 
            Your dream car is just a click away. Experience the future of mobility.
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="font-bold text-gray-800 dark:text-white mb-6 underline decoration-blue-600 decoration-2 underline-offset-8">
            Quick Links
          </h4>
          <ul className="text-gray-500 dark:text-gray-400 space-y-3 text-sm">
            <li><a href="#home" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Home</a></li>
            <li><a href="#gallery" className="hover:text-blue-600 dark:hover:text-blue-400 transition">Gallery</a></li>
            <li><a href="#about" className="hover:text-blue-600 dark:hover:text-blue-400 transition">About Us</a></li>
          </ul>
        </div>

        {/* Support */}
        <div>
          <h4 className="font-bold text-gray-800 dark:text-white mb-6 underline decoration-blue-600 decoration-2 underline-offset-8">
            Support
          </h4>
          <ul className="text-gray-500 dark:text-gray-400 space-y-3 text-sm">
            <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition">Privacy Policy</li>
            <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition">Terms of Service</li>
            <li className="hover:text-blue-600 dark:hover:text-blue-400 cursor-pointer transition">Help Center</li>
          </ul>
        </div>

        {/* Socials - Eye Catching Icons */}
        <div>
          <h4 className="font-bold text-gray-800 dark:text-white mb-6 underline decoration-blue-600 decoration-2 underline-offset-8">
            Follow Us
          </h4>
          <div className="flex gap-4">
            <a href="https://www.facebook.com/profile.php?id=61577332763877" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-blue-50 dark:bg-gray-900 rounded-full flex items-center justify-center text-blue-600 font-bold cursor-pointer hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1">
              FB
            </a>
            <a href="https://www.instagram.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-blue-50 dark:bg-gray-900 rounded-full flex items-center justify-center text-blue-600 font-bold cursor-pointer hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1">
              IG
            </a>
            <a href="https://www.twitter.com/" target="_blank" rel="noopener noreferrer" className="w-10 h-10 bg-blue-50 dark:bg-gray-900 rounded-full flex items-center justify-center text-blue-600 font-bold cursor-pointer hover:bg-blue-600 hover:text-white transition-all transform hover:-translate-y-1">
              TW
            </a>
          </div>
        </div>
      </div>

      {/* Bottom Copyright */}
      <div className="border-t border-gray-100 dark:border-gray-800 pt-8 text-center text-gray-400 dark:text-gray-600 text-xs tracking-widest uppercase">
        © 2025 <span className="text-blue-600 font-bold">DRIVEHUB</span> Marketplace. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;