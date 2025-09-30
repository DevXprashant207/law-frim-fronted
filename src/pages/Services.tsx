import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

type Service = {
  _id: string;
  title: string;
  slug: string;
  description?: string;
  icon?: string;
};

export default function Services() {
  const [services, setServices] = useState<Service[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    fetch('https://law-firm-backend-e082.onrender.com/api/services')
      .then(res => res.json())
      .then(data => {
        setServices(data.services || []);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load services. Please try again.');
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-gray-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center animate-fade-in">Our Services</h1>
        {loading && (
          <div className="flex justify-center items-center py-20">
            <span className="loader w-8 h-8 border-4 border-amber-600 border-t-transparent rounded-full animate-spin"></span>
          </div>
        )}
        {error && (
          <div className="text-center text-red-600 font-semibold mb-8 animate-shake">{error}</div>
        )}
        {!loading && !error && (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
            {services.map(service => (
              <Link
                to={`/services/${service.slug}`}
                key={service._id}
                className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6 flex flex-col items-center cursor-pointer transform hover:-translate-y-1 animate-fade-in"
                aria-label={`View details for ${service.title}`}
              >
                <div className="w-16 h-16 rounded-full bg-amber-100 flex items-center justify-center mb-4">
                  {service.icon ? (
                    <img src={service.icon} alt={service.title} className="w-10 h-10 object-contain" />
                  ) : (
                    <span className="text-3xl text-amber-600">⚖️</span>
                  )}
                </div>
                <div className="text-lg font-bold text-gray-900 mb-1 group-hover:text-amber-700 transition-colors">{service.title}</div>
                <div className="text-gray-500 text-sm text-center line-clamp-3">{service.description}</div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
