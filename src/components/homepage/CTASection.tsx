function CTASection() {
    return (
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-6 lg:px-8 text-center">
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-6">
            Ready to Discuss Your Legal Needs?
          </h2>
          <p className="text-lg text-gray-600 mb-8 leading-relaxed">
            Don't wait to get the legal support you deserve. Contact us today for a free consultation 
            and let us help you achieve the best possible outcome.
          </p>
          <button className="bg-amber-600 text-white px-10 py-4 rounded-lg hover:bg-amber-700 transition-all duration-300 font-semibold text-lg shadow-xl hover:shadow-2xl transform hover:-translate-y-1">
            Get in Touch
          </button>
        </div>
      </section>
    );
  }
  
  export default CTASection;