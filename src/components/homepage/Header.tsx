"use client";

import { useState, useEffect } from "react";
import { Link } from "react-router-dom";

import { Scale, Menu, X, Search, ShoppingCart } from "lucide-react";

function Header({ cartCount = 0 }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  // prevent body scroll when mobile menu is open
  useEffect(() => {
    if (mobileOpen) document.body.style.overflow = "hidden";
    else document.body.style.overflow = "";
  }, [mobileOpen]);

  const navItems = [
    { label: "Home", to: "/" },
    { label: "Pages", to: "/pages" },
    { label: "Services", to: "/services" },
    { label: "Attorney", to: "/lawyers" },
    { label: "Case Study", to: "/case-study" },
    { label: "Blog", to: "/blog" },
    { label: "", to: "/shop" }
  ];

  // Scroll to CTA section
  const handleConsultationClick = (e: React.MouseEvent<HTMLButtonElement | HTMLAnchorElement>) => {
    e.preventDefault();
    const cta = document.getElementById('cta-section');
    if (cta) {
      cta.scrollIntoView({ behavior: 'smooth' });
      setMobileOpen(false);
    }
  };

  return (
    <header className="fixed inset-x-0 top-0 bg-white z-50 border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="h-20 flex items-center justify-between">

          {/* Logo (left) */}
          <Link to="/" className="flex items-center gap-3">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-md bg-amber-600 flex items-center justify-center">
                <Scale className="w-6 h-6 text-white" />
              </div>
              <div className="leading-tight">
                <div className="text-sm font-semibold tracking-wide uppercase text-gray-900">Attorna</div>
                <div className="text-xs text-gray-500">Attorneys at law</div>
              </div>
            </div>
          </Link>

          {/* Navigation (center for desktop) */}
          <nav className="hidden lg:flex items-center space-x-6">
            {navItems.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className="text-gray-700 hover:text-amber-600 transition-colors font-medium"
              >
                {item.label}
              </Link>
            ))}

            {/* Admin link at the end */}
            <Link to="/admin/login" className="text-gray-700 hover:text-amber-600 transition-colors font-medium">
              Admin
            </Link>

            {/* Free Consultation Button */}
            <button
              onClick={handleConsultationClick}
              className="ml-4 px-5 py-2 bg-amber-600 text-white rounded-lg font-semibold shadow hover:bg-amber-700 transition-all"
            >
              Free Consultation
            </button>
          </nav>

          {/* Right area: search + cart + mobile button */}
          <div className="flex items-center gap-4">
            <button aria-label="Search" className="p-2 rounded-full hover:bg-gray-100">
              <Search className="w-5 h-5 text-gray-700" />
            </button>

            <Link to="/cart" className="relative p-2 rounded-full hover:bg-gray-100">
              <ShoppingCart className="w-5 h-5 text-gray-700" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 inline-flex items-center justify-center px-1.5 py-0.5 text-xs font-semibold leading-none rounded-full bg-amber-600 text-white">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* Mobile menu button */}
            <button
              className="lg:hidden p-2 rounded-md hover:bg-gray-100"
              onClick={() => setMobileOpen(true)}
              aria-label="Open menu"
              aria-expanded={mobileOpen}
            >
              <Menu className="w-6 h-6 text-gray-700" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu (render only when open) */}
      {mobileOpen && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/40" onClick={() => setMobileOpen(false)} />

          <div className="absolute right-0 top-0 bottom-0 w-3/4 max-w-xs bg-white shadow-xl p-6 overflow-auto">
            <div className="flex items-center justify-between">
              <Link to="/" className="flex items-center gap-3" onClick={() => setMobileOpen(false)}>
                <div className="w-9 h-9 rounded-md bg-amber-600 flex items-center justify-center">
                  <Scale className="w-5 h-5 text-white" />
                </div>
                <div>
                  <div className="text-sm font-semibold uppercase text-gray-900">Attorna</div>
                  <div className="text-xs text-gray-500">Attorneys at law</div>
                </div>
              </Link>

              <button onClick={() => setMobileOpen(false)} aria-label="Close menu" className="p-2 rounded-md">
                <X className="w-6 h-6 text-gray-700" />
              </button>
            </div>

            <nav className="mt-6 space-y-4">
              {navItems.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  className="block text-gray-800 font-medium text-lg"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              ))}

              <Link to="/admin/login" className="block text-gray-800 font-medium text-lg" onClick={() => setMobileOpen(false)}>
                Admin
              </Link>

              {/* Free Consultation Button (mobile) */}
              <a
                href="#cta-section"
                onClick={handleConsultationClick}
                className="block mt-4 px-5 py-2 bg-amber-600 text-white rounded-lg font-semibold shadow hover:bg-amber-700 transition-all text-center"
              >
                Free Consultation
              </a>
            </nav>

            <div className="mt-6 flex items-center gap-3">
              <button className="flex-1 border border-gray-200 rounded-md px-3 py-2 text-left text-gray-700">Search</button>
              <Link to="/cart" className="p-2 rounded-md border border-gray-200">
                <ShoppingCart className="w-5 h-5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
export default Header;