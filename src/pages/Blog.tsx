import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';

type Post = {
  _id: string;
  title: string;
  slug: string;
  summary?: string;
  image?: string;
  createdAt?: string;
};

export default function Blog() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    setLoading(true);
    fetch('https://law-firm-backend-e082.onrender.com/api/posts')
      .then(res => res.json())
      .then(data => {
        console.log(data.posts);
        setPosts(data.posts || []);
        setLoading(false);
      })
      .catch(() => {
        setError('Failed to load blog posts. Please try again.');
        setLoading(false);
      });
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-gray-100 py-12 px-4">
      <div className="max-w-5xl mx-auto">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center animate-fade-in">Blog</h1>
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
            {posts.map(post => (
              <Link
                to={`/blog/${post.slug}`}
                key={post._id}
                className="group bg-white rounded-xl shadow-lg hover:shadow-2xl transition-shadow duration-300 p-6 flex flex-col items-center cursor-pointer transform hover:-translate-y-1 animate-fade-in"
                aria-label={`View details for ${post.title}`}
              >
                <div className="w-full h-32 rounded-lg overflow-hidden shadow mb-4 bg-gray-100 flex items-center justify-center">
                  {post.image ? (
                    <img src={post.image} alt={post.title} className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300" />
                  ) : (
                    <span className="text-3xl text-amber-600">📰</span>
                  )}
                </div>
                <div className="text-lg font-bold text-gray-900 mb-1 group-hover:text-amber-700 transition-colors text-center">{post.title}</div>
                <div className="text-gray-500 text-sm text-center line-clamp-3 mb-2">{post.summary}</div>
                {post.createdAt && <div className="text-xs text-gray-400">{new Date(post.createdAt).toLocaleDateString()}</div>}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
