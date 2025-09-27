import { Scale, Phone, Mail, MapPin, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

function Footer() {
  const navigation = {
    main: ['Home', 'About Us', 'Services', 'Our Team', 'Blog', 'Contact'],
    services: ['Corporate Law', 'Family Law', 'Real Estate', 'Litigation', 'Estate Planning', 'Criminal Defense'],
    social: [
      { name: 'Facebook', icon: Facebook },
      { name: 'Twitter', icon: Twitter },
      { name: 'LinkedIn', icon: Linkedin },
      { name: 'Instagram', icon: Instagram }
    ]
  };

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="lg:col-span-2">
            <div className="flex items-center space-x-3 mb-6">
              <div className="bg-amber-600 p-2 rounded-lg">
                <Scale className="h-8 w-8 text-white" />
              </div>
              <div className="text-2xl font-serif font-bold">
                Sterling & Associates
              </div>
            </div>
            <p className="text-gray-400 mb-6 leading-relaxed max-w-md">
              Your trusted legal partners, dedicated to achieving justice, integrity, and excellence 
              in every case we handle. Serving clients for over 25 years.
            </p>
            <div className="space-y-3">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-amber-600" />
                <span className="text-gray-300">(555) 123-4567</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-amber-600" />
                <span className="text-gray-300">contact@sterlinglaw.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-amber-600" />
                <span className="text-gray-300">123 Legal District, Suite 500<br />New York, NY 10001</span>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Navigation</h3>
            <ul className="space-y-3">
              {navigation.main.map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-lg font-semibold mb-6">Practice Areas</h3>
            <ul className="space-y-3">
              {navigation.services.map((service) => (
                <li key={service}>
                  <a href="#" className="text-gray-400 hover:text-amber-600 transition-colors">
                    {service}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8 flex flex-col md:flex-row justify-between items-center">
          <div className="text-gray-400 text-sm mb-4 md:mb-0">
            © 2024 Sterling & Associates. All rights reserved.
          </div>
          <div className="flex space-x-6">
            {navigation.social.map((item) => {
              const IconComponent = item.icon;
              return (
                <a
                  key={item.name}
                  href="#"
                  className="text-gray-400 hover:text-amber-600 transition-colors"
                >
                  <IconComponent className="h-6 w-6" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;