function AboutSection() {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <div className="relative">
              <img
                src="https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=800&h=600&fit=crop"
                alt="Legal professionals"
                className="rounded-2xl shadow-2xl w-full h-[500px] object-cover"
              />
              <div className="absolute -bottom-6 -right-6 bg-amber-600 text-white p-6 rounded-xl shadow-xl">
                <div className="text-3xl font-bold">25+</div>
                <div className="text-sm">Years Experience</div>
              </div>
            </div>
  
            {/* Content */}
            <div>
              <div className="text-amber-600 font-semibold text-sm uppercase tracking-wider mb-4">
                Welcome to Sterling & Associates
              </div>
              <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6 leading-tight">
                Decades of Experience, A Modern Approach.
              </h2>
              <p className="text-lg text-gray-600 mb-8 leading-relaxed">
                At Sterling & Associates, we combine traditional legal expertise with innovative 
                solutions to deliver exceptional results for our clients. Our commitment to justice, 
                integrity, and excellence has made us a trusted name in legal representation for over 
                two decades.
              </p>
              <button className="border-2 border-amber-600 text-amber-600 px-8 py-3 rounded-lg hover:bg-amber-600 hover:text-white transition-all duration-300 font-semibold">
                Learn More About Our Firm
              </button>
            </div>
          </div>
        </div>
      </section>
    );
  }
  
  export default AboutSection;