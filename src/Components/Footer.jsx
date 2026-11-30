import React from 'react';
import { Link } from 'react-router-dom';

function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">

          {/* BookStore Info */}
          <div>
            <h2 className="text-2xl font-bold text-amber-400 mb-4">
              BookStore
            </h2>
            <p className="text-sm leading-7 text-gray-400">
              Discover your next favorite story with us.
              Explore a world of books, knowledge, and
              imagination, all in one place.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Quick Links
            </h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link to="/" className="hover:text-amber-400 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/books" className="hover:text-amber-400 transition">
                  Browse Books
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-amber-400 transition">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">
              Get in Touch
            </h3>
            <p className="text-sm mb-3">
              Email: support@bookstore.com
            </p>
            <p className="text-sm mb-4">
              Phone: +91 98765 43210
            </p>
            <div className="flex gap-4 text-sm">
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-amber-400 transition"
              >
                Instagram
              </a>
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-amber-400 transition"
              >
                Facebook
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Section */}
        <div className="border-t border-gray-700 mt-10 pt-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 text-sm text-gray-400 text-center">
            <p>
              © {new Date().getFullYear()} BookStore. All rights reserved.
            </p>
            <p>
              Made with <span className="text-red-400">♥️</span> for book lovers.
            </p>
          </div>
        </div>

      </div>
    </footer>
  );
}

export default Footer;