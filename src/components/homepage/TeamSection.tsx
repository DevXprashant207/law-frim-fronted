function TeamSection() {
    const lawyers = [
      {
        name: 'Sarah Sterling',
        title: 'Managing Partner',
        image: 'https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
        services: ['Litigation', 'Corporate Law', 'Real Estate']
      },
      {
        name: 'Michael Chen',
        title: 'Senior Partner',
        image: 'https://images.pexels.com/photos/5668772/pexels-photo-5668772.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
        services: ['Criminal Defense', 'Litigation', 'Family Law']
      },
      {
        name: 'Emily Rodriguez',
        title: 'Partner',
        image: 'https://images.pexels.com/photos/5669619/pexels-photo-5669619.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
        services: ['Estate Planning', 'Corporate Law', 'Real Estate']
      },
      {
        name: 'David Thompson',
        title: 'Associate Partner',
        image: 'https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=400&h=500&fit=crop',
        services: ['Family Law', 'Estate Planning', 'Litigation']
      }
    ];
  
    return (
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4">
              Meet Our Esteemed Legal Team
            </h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Our experienced attorneys bring decades of combined expertise across all practice areas.
            </p>
          </div>
  
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {lawyers.map((lawyer, index) => (
              <div key={index} className="group cursor-pointer">
                <div className="relative overflow-hidden rounded-2xl mb-6">
                  <img
                    src={lawyer.image}
                    alt={lawyer.name}
                    className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-2">{lawyer.name}</h3>
                <p className="text-amber-600 font-semibold mb-4">{lawyer.title}</p>
                <div className="flex flex-wrap gap-2">
                  {lawyer.services.map((service, idx) => (
                    <span
                      key={idx}
                      className="bg-amber-100 text-amber-800 px-3 py-1 rounded-full text-sm font-medium hover:bg-amber-600 hover:text-white transition-colors cursor-pointer"
                    >
                      #{service}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    );
  }
  
  export default TeamSection;