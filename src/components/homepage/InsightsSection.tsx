function InsightsSection() {
    const insights = [
      {
        category: 'BLOG POST',
        categoryColor: 'bg-blue-100 text-blue-800',
        title: 'Understanding Corporate Liability in 2024',
        excerpt: 'A comprehensive guide to recent changes in corporate liability laws and their implications for businesses.',
        image: 'https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
      },
      {
        category: 'MEDIA COVERAGE',
        categoryColor: 'bg-purple-100 text-purple-800',
        title: 'Sterling & Associates Wins Major Settlement',
        excerpt: 'Our firm successfully secured a landmark victory in a complex commercial litigation case.',
        image: 'https://images.pexels.com/photos/5668882/pexels-photo-5668882.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
      },
      {
        category: 'BLOG POST',
        categoryColor: 'bg-green-100 text-green-800',
        title: 'Estate Planning Essentials for Young Professionals',
        excerpt: 'Why starting your estate planning early can protect your family and secure your financial future.',
        image: 'https://images.pexels.com/photos/5669619/pexels-photo-5669619.jpeg?auto=compress&cs=tinysrgb&w=600&h=400&fit=crop'
      }
    ];
  
    return (
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4">
              Latest Insights & Media Recognition
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Stay informed with our latest legal insights, news, and media coverage.
            </p>
          </div>
  
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {insights.map((insight, index) => (
              <article key={index} className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
                <div className="relative overflow-hidden">
                  <img
                    src={insight.image}
                    alt={insight.title}
                    className="w-full h-48 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute top-4 left-4">
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold ${insight.categoryColor}`}>
                      {insight.category}
                    </span>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-3 group-hover:text-amber-600 transition-colors">
                    {insight.title}
                  </h3>
                  <p className="text-gray-600 mb-4 leading-relaxed">
                    {insight.excerpt}
                  </p>
                  <a href="#" className="text-amber-600 hover:text-amber-700 font-semibold transition-colors">
                    Read More →
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    );
  }
  
  export default InsightsSection;