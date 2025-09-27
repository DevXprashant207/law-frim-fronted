function HeroSection() {
    return (
      <section className="relative min-h-screen flex items-center">
        {/* Background Image */}
        <div 
          className="absolute inset-0 bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: 'url("https://images.pexels.com/photos/5668882/pexels-photo-5668882.jpeg?auto=compress&cs=tinysrgb&w=1920&h=1080&fit=crop")',
          }}
        >
          <div className="absolute inset-0 bg-black bg-opacity-40"></div>
        </div>
  
        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8 pt-20">
          <div className="max-w-2xl">
            <h1 className="text-6xl lg:text-7xl font-serif font-bold text-white mb-6 leading-tight">
              Justice, Integrity, Excellence.
            </h1>
            <p className="text-xl text-gray-200 mb-8 leading-relaxed">
              Your trusted legal partners, dedicated to achieving the best possible outcome for you.
            </p>
            <button className="bg-amber-600 text-white px-8 py-4 rounded-lg hover:bg-amber-700 transition-all duration-300 font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
              Request a Consultation
            </button>
          </div>
        </div>
      </section>
    );
  }
  
  export default HeroSection;