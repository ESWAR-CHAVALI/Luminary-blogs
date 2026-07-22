import React from 'react';
import { Link } from 'react-router-dom';
import { Sparkles, Twitter, Github, Linkedin, Mail, Heart } from 'lucide-react';

export const Footer = () => {
  return (
    <footer className="bg-slate-900 text-slate-400 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 mb-12">
          
          {/* Column 1: Brand Info */}
          <div className="space-y-4 md:col-span-1">
            <Link to="/" className="flex items-center gap-3">
              <div className="p-2 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-md">
                <Sparkles className="w-5 h-5" />
              </div>
              <span className="text-xl font-extrabold text-white">
                Luminary<span className="text-indigo-400">Blogs</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed">
              A modern publishing platform empowering authors, researchers, and creators to share high-impact insights across AI, engineering, design, and culture.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-indigo-600 hover:text-white transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-indigo-600 hover:text-white transition-colors">
                <Github className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 rounded-lg bg-slate-800 hover:bg-indigo-600 hover:text-white transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Navigation</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/" className="hover:text-indigo-400 transition-colors">Home Landing</Link></li>
              <li><Link to="/blogs" className="hover:text-indigo-400 transition-colors">Explore All Blogs</Link></li>
              <li><Link to="/categories" className="hover:text-indigo-400 transition-colors">Category Index</Link></li>
              <li><Link to="/bookmarks" className="hover:text-indigo-400 transition-colors">Saved Articles</Link></li>
            </ul>
          </div>

          {/* Column 3: Categories */}
          <div>
            <h4 className="text-sm font-bold uppercase tracking-wider text-white mb-4">Categories</h4>
            <ul className="space-y-2.5 text-sm">
              <li><Link to="/blogs?category=Technology" className="hover:text-indigo-400 transition-colors">Technology</Link></li>
              <li><Link to="/blogs?category=Engineering" className="hover:text-indigo-400 transition-colors">Engineering</Link></li>
              <li><Link to="/blogs?category=Design%20%26%20UI%2FUX" className="hover:text-indigo-400 transition-colors">Design & UI/UX</Link></li>
              <li><Link to="/blogs?category=AI%20%26%20Data%20Science" className="hover:text-indigo-400 transition-colors">AI & Data Science</Link></li>
            </ul>
          </div>

          {/* Column 4: Newsletter Box */}
          <div className="space-y-4">
            <h4 className="text-sm font-bold uppercase tracking-wider text-white">Subscribe to Newsletter</h4>
            <p className="text-xs text-slate-400">Get weekly digests of top published articles straight to your inbox.</p>
            <form onSubmit={(e) => { e.preventDefault(); alert('Subscribed to Luminary Newsletter!'); }} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  placeholder="Enter your email"
                  className="w-full pl-10 pr-3 py-2 text-sm rounded-xl bg-slate-800 border border-slate-700 text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
                />
                <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-2.5" />
              </div>
              <button
                type="submit"
                className="w-full py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-sm font-semibold transition-all shadow-md"
              >
                Subscribe Now
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800/80 flex flex-col md:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <p>© 2026 Luminary Blogs. All rights reserved.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500 inline" />
            <span>using React, Node & Firebase</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
