import { Building, Users, FileText, Gavel, Home, Briefcase } from 'lucide-react';

function ServicesSection() {
  const services = [
    {
      icon: Briefcase,
      title: 'Corporate Law',
      description: 'Comprehensive legal solutions for businesses of all sizes, from startups to established corporations.',
      link: 'Learn More →'
    },
    {
      icon: Users,
      title: 'Family Law',
      description: 'Compassionate representation for divorce, custody, adoption, and other family-related legal matters.',
      link: 'Learn More →'
    },
    {
      icon: Home,
      title: 'Real Estate',
      description: 'Expert guidance through property transactions, disputes, and real estate investment matters.',
      link: 'Learn More →'
    },
    {
      icon: Gavel,
      title: 'Litigation',
      description: 'Aggressive advocacy in court proceedings and dispute resolution to protect your interests.',
      link: 'Learn More →'
    },
    {
      icon: FileText,
      title: 'Estate Planning',
      description: 'Strategic planning for asset protection, wills, trusts, and succession planning.',
      link: 'Learn More →'
    },
    {
      icon: Building,
      title: 'Criminal Defense',
      description: 'Dedicated defense representation for criminal charges with proven track record.',
      link: 'Learn More →'
    }
  ];

  return (
    <section className="py-20 bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl lg:text-5xl font-serif font-bold text-gray-900 mb-4">
            Our Core Practice Areas
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            We provide comprehensive legal services across multiple practice areas with unmatched expertise.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service, index) => {
            const IconComponent = service.icon;
            return (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 group hover:-translate-y-2">
                <div className="bg-amber-100 w-16 h-16 rounded-2xl flex items-center justify-center mb-6 group-hover:bg-amber-600 transition-colors duration-300">
                  <IconComponent className="h-8 w-8 text-amber-600 group-hover:text-white transition-colors duration-300" />
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-4">{service.title}</h3>
                <p className="text-gray-600 mb-6 leading-relaxed">{service.description}</p>
                <a href="#" className="text-amber-600 hover:text-amber-700 font-semibold transition-colors">
                  {service.link}
                </a>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

export default ServicesSection;