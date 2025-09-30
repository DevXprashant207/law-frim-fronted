import { Routes, Route, Navigate } from 'react-router-dom';
import { useState } from 'react';
import Home from './pages/Home';
import Lawyers from './pages/Lawyers';
import Services from './pages/Services';
import Blog from './pages/Blog';
import Media from './pages/Media';
import Contact from './pages/Contact';
import AdminPanel from './components/AdminPanel';
import AdminLogin from './components/admin/AdminLogin';

// Placeholder detail pages (to be implemented)
function LawyerDetail() { return <div>Lawyer Detail (Dynamic Coming Soon)</div>; }
function ServiceDetail() { return <div>Service Detail (Dynamic Coming Soon)</div>; }
function BlogPostDetail() { return <div>Blog Post Detail (Dynamic Coming Soon)</div>; }
function MediaDetail() { return <div>Media Detail (Dynamic Coming Soon)</div>; }

function App() {
  const [adminLoggedIn, setAdminLoggedIn] = useState(false);

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/lawyers" element={<Lawyers />} />
      <Route path="/lawyers/:id" element={<LawyerDetail />} />
      <Route path="/services" element={<Services />} />
      <Route path="/services/:slug" element={<ServiceDetail />} />
      <Route path="/blog" element={<Blog />} />
      <Route path="/blog/:slug" element={<BlogPostDetail />} />
      <Route path="/media" element={<Media />} />
      <Route path="/media/:id" element={<MediaDetail />} />
      <Route path="/contact" element={<Contact />} />
      <Route path="/admin/login" element={<AdminLogin onLoginSuccess={() => setAdminLoggedIn(true)} />} />
      <Route path="/admin" element={adminLoggedIn ? <AdminPanel /> : <Navigate to="/admin/login" replace />} />
      {/* fallback */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}

export default App;