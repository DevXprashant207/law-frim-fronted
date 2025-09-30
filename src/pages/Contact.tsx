import { useState } from 'react';

export default function Contact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setSuccess('');
    try {
      const res = await fetch('https://law-firm-backend-e082.onrender.com/api/enquiry', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name, email, message })
      });
      if (res.ok) {
        setSuccess('Thank you for your enquiry! We will get back to you soon.');
        setName('');
        setEmail('');
        setMessage('');
      } else {
        const data = await res.json();
        setError(data.message || 'Failed to send enquiry.');
      }
    } catch {
      setError('Network error. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-amber-50 to-gray-100 py-12 px-4 flex items-center justify-center">
      <form onSubmit={handleSubmit} className="bg-white p-8 rounded-xl shadow-xl border border-gray-100 w-full max-w-lg animate-fade-in">
        <h1 className="text-3xl font-extrabold text-gray-900 mb-6 text-center">Contact Us</h1>
        {error && <div className="mb-4 text-red-600 text-center text-sm font-medium animate-shake">{error}</div>}
        {success && <div className="mb-4 text-green-600 text-center text-sm font-medium animate-fade-in">{success}</div>}
        <div className="mb-4">
          <label className="block mb-1 font-semibold text-gray-700">Name</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600 bg-gray-50"
            value={name}
            onChange={e => setName(e.target.value)}
            required
            placeholder="Your Name"
          />
        </div>
        <div className="mb-4">
          <label className="block mb-1 font-semibold text-gray-700">Email</label>
          <input
            type="email"
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600 bg-gray-50"
            value={email}
            onChange={e => setEmail(e.target.value)}
            required
            placeholder="you@email.com"
          />
        </div>
        <div className="mb-6">
          <label className="block mb-1 font-semibold text-gray-700">Message</label>
          <textarea
            className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-amber-600 bg-gray-50"
            value={message}
            onChange={e => setMessage(e.target.value)}
            required
            rows={5}
            placeholder="How can we help you?"
          />
        </div>
        <button
          type="submit"
          className="w-full bg-amber-600 text-white py-2.5 rounded-lg font-bold text-lg shadow hover:bg-amber-700 transition-all flex items-center justify-center"
          disabled={loading}
        >
          {loading && <span className="loader mr-2 w-4 h-4 border-2 border-white border-t-amber-600 rounded-full animate-spin"></span>}
          {loading ? 'Sending...' : 'Send Enquiry'}
        </button>
      </form>
    </div>
  );
}
