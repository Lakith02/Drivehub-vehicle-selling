const About = () => {
  return (
    <section id="about" className="py-20 px-10 bg-white dark:bg-gray-950 transition-colors">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div><img src="https://revtech.royaltech254.co.ke/drivehub.jpg" alt="About" className="rounded-2xl shadow-xl" /></div>
        <div>
          <h2 className="text-4xl font-bold text-gray-800 dark:text-white mb-6">Why Choose DriveHub?</h2>
          <p className="text-gray-600 dark:text-gray-400 text-lg mb-6 leading-relaxed">Since 2010, we have been the gold standard in luxury vehicle sales. Every car undergoes a rigorous 150-point inspection.</p>
          <ul className="space-y-4">
            <li className="flex items-center gap-3 font-semibold text-gray-700 dark:text-gray-300"><span className="text-blue-600">✓</span> Free Inspection Reports</li>
            <li className="flex items-center gap-3 font-semibold text-gray-700 dark:text-gray-300"><span className="text-blue-600">✓</span> 2-Year Extended Warranty</li>
          </ul>
        </div>
      </div>
    </section>
  );
};

export default About;