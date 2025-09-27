import { Scale } from 'lucide-react';

function Header() {
  const navItems = ['Home', 'About Us', 'Services', 'Our Team', 'Blog', 'Contact'];

  return (
    <header className="fixed top-0 left-0 right-0 bg-white shadow-sm z-40 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <div className="flex items-center space-x-3">
            <div className="bg-amber-600 p-2 rounded-lg">
              <Scale className="h-8 w-8 text-white" />
            </div>
            <div className="text-2xl font-serif font-bold text-gray-900">
              Sterling & Associates
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center space-x-8">
            {navItems.map((item, index) => (
              <a
                key={item}
                href="#"
                className={`text-gray-700 hover:text-amber-600 transition-colors font-medium ${
                  index === 0 ? 'text-amber-600 border-b-2 border-amber-600 pb-1' : ''
                }`}
              >
                {item}
              </a>
            ))}
          </nav>

          {/* CTA Button */}
          <button className="bg-amber-600 text-white px-6 py-3 rounded-lg hover:bg-amber-700 transition-colors font-semibold shadow-md hover:shadow-lg">
            Free Consultation
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;