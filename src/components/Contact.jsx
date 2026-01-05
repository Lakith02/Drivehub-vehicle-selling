const Contact = () => {
  return (
    <section id="contact" className="py-20 px-10 bg-gray-900 text-white">
      <div className="max-w-4xl mx-auto text-center">
        <h2 className="text-4xl font-bold mb-4">Questions? We're here to help</h2>
        <p className="text-gray-400 mb-10">Send us a message and our team will get back to you within 24 hours.</p>
        
        <form className="grid grid-cols-1 md:grid-cols-2 gap-6 text-left">
          <input type="text" placeholder="Your Name" className="p-4 rounded-lg bg-gray-800 border border-gray-700 outline-none focus:border-blue-500" />
          <input type="email" placeholder="Email Address" className="p-4 rounded-lg bg-gray-800 border border-gray-700 outline-none focus:border-blue-500" />
          <textarea placeholder="Your Message" className="p-4 rounded-lg bg-gray-800 border border-gray-700 outline-none focus:border-blue-500 md:col-span-2 h-32"></textarea>
          <button className="md:col-span-2 bg-blue-600 py-4 rounded-lg font-bold hover:bg-blue-700 transition">Send Message</button>
        </form>
      </div>
    </section>
  );
};

export default Contact;