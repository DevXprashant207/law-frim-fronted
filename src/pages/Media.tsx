import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

type MediaItem = {
  _id: string;
  title: string;
  image?: string;
  link?: string;
  description?: string;
};

export default function Media() {
  const [media, setMedia] = useState<MediaItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    fetch('https://law-firm-backend-e082.onrender.com/api/media')
      .then(res => res.json())
      .then(data => {
        setMedia(data.media || []);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load media. Please try again.');
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-gray-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center animate-fade-in">Media Coverage</h1>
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
            {media.map(item => (
              <a
                href={item.link || '#'}
                key={item._id}
                className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6 flex flex-col items-center cursor-pointer transform hover:-translate-y-1 animate-fade-in"
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`View media: ${item.title}`}
              >
                <div className="w-full h-32 rounded-lg overflow-hidden shadow mb-4 bg-gray-100 flex items-center justify-center">
                  {item.image ? (
                    <img src={item.image} alt={item.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <span className="text-3xl text-amber-600">🎤</span>
                  )}
                </div>
                <div className="text-lg font-bold text-gray-900 mb-1 group-hover:text-amber-700 transition-colors text-center">{item.title}</div>
                <div className="text-gray-500 text-sm text-center line-clamp-3 mb-2">{item.description}</div>
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
