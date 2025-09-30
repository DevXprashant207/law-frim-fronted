import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

type Lawyer = {
  _id: string;
  name: string;
  image: string;
  designation: string;
  bio?: string;
};

export default function Lawyers() {
  const [lawyers, setLawyers] = useState<Lawyer[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    fetch('https://law-firm-backend-e082.onrender.com/api/lawyers')
      .then(res => res.json())
      .then(data => {
        setLawyers(data.lawyers || []);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load lawyers. Please try again.');
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-gray-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center animate-fade-in">Our Lawyers</h1>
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
            {lawyers.map(lawyer => (
              <Link
                to={`/lawyers/${lawyer._id}`}
                key={lawyer._id}
                className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6 flex flex-col items-center cursor-pointer transform hover:-translate-y-1 animate-fade-in"
                aria-label={`View details for ${lawyer.name}`}
              >
                <div className="w-28 h-28 rounded-full overflow-hidden shadow mb-4 border-4 border-amber-100 group-hover:border-amber-600 transition-all duration-300">
                  <img
                    src={lawyer.image || '/default-lawyer.png'}
                    alt={lawyer.name}
                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
                <div className="text-lg font-bold text-gray-900 mb-1 group-hover:text-amber-700 transition-colors">{lawyer.name}</div>
                <div className="text-amber-600 font-medium mb-2">{lawyer.designation}</div>
                <div className="text-gray-500 text-sm text-center line-clamp-3">{lawyer.bio}</div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
