import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Search, Youtube, MessageCircle, GraduationCap } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { cn } from '../lib/utils';

interface LayoutProps {
  children: React.ReactNode;
}

export default function Layout({ children }: LayoutProps) {
  const [isMenuOpen, setIsMenuOpen] = React.useState(false);
  const location = useLocation();

  const navItems = [
    { name: 'Home', path: '/' },
    { name: 'Lessons', path: '/lessons' },
    { name: 'Subjects', path: '/subjects' },
    { name: 'About', path: '/about' },
    { name: 'Community', path: '/community' },
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b bg-white/80 backdrop-blur-md">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-200">
              <GraduationCap size={24} />
            </div>
            <span className="text-xl font-bold tracking-tight text-slate-900">
              Sadiq <span className="text-blue-600">Nuur</span>
            </span>
          </Link>

          {/* Desktop Nav */}
          <nav className="hidden md:flex md:items-center md:gap-8">
            {navItems.map((item) => (
              <Link
                key={item.path}
                to={item.path}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-blue-600",
                  location.pathname === item.path ? "text-blue-600" : "text-slate-600"
                )}
              >
                {item.name}
              </Link>
            ))}
            <Link
              to="/lessons"
              className="flex items-center gap-2 rounded-full bg-blue-600 px-5 py-2 text-sm font-semibold text-white transition-all hover:bg-blue-700 hover:shadow-lg hover:shadow-blue-200 active:scale-95"
            >
              Start Learning
            </Link>
          </nav>

          {/* Mobile Menu Toggle */}
          <button
            className="rounded-lg p-2 text-slate-600 md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Nav */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="border-b bg-white md:hidden"
            >
              <div className="flex flex-col gap-4 p-4">
                {navItems.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={cn(
                      "text-lg font-medium",
                      location.pathname === item.path ? "text-blue-600" : "text-slate-600"
                    )}
                    onClick={() => setIsMenuOpen(false)}
                  >
                    {item.name}
                  </Link>
                ))}
                <Link
                  to="/lessons"
                  className="flex items-center justify-center gap-2 rounded-xl bg-blue-600 py-3 font-semibold text-white"
                  onClick={() => setIsMenuOpen(false)}
                >
                  Start Learning
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main>{children}</main>

      {/* Footer */}
      <footer className="border-t bg-white py-12">
        <div className="container mx-auto px-4">
          <div className="grid gap-12 md:grid-cols-4">
            <div className="col-span-2">
              <Link to="/" className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-blue-600 text-white">
                  <GraduationCap size={18} />
                </div>
                <span className="text-lg font-bold tracking-tight text-slate-900">
                  Sadiq <span className="text-blue-600">Nuur</span>
                </span>
              </Link>
              <p className="mt-4 max-w-xs text-slate-500">
                Empowering students with clear, simple, and high-quality video lessons. Master your subjects and ace your exams.
              </p>
              <div className="mt-6 flex gap-4">
                <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-blue-600 hover:text-white">
                  <Youtube size={20} />
                </a>
                <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-600 transition-colors hover:bg-blue-600 hover:text-white">
                  <MessageCircle size={20} />
                </a>
              </div>
            </div>
            <div>
              <h4 className="font-bold text-slate-900">Quick Links</h4>
              <ul className="mt-4 space-y-2 text-sm text-slate-500">
                <li><Link to="/lessons" className="hover:text-blue-600">All Lessons</Link></li>
                <li><Link to="/subjects" className="hover:text-blue-600">Subjects</Link></li>
                <li><Link to="/about" className="hover:text-blue-600">About Sadiq</Link></li>
                <li><Link to="/community" className="hover:text-blue-600">Join Community</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold text-slate-900">Support</h4>
              <ul className="mt-4 space-y-2 text-sm text-slate-500">
                <li><Link to="/contact" className="hover:text-blue-600">Contact Us</Link></li>
                <li><a href="#" className="hover:text-blue-600">FAQ</a></li>
                <li><a href="#" className="hover:text-blue-600">Privacy Policy</a></li>
                <li><a href="#" className="hover:text-blue-600">Terms of Service</a></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 border-t pt-8 text-center text-sm text-slate-400">
            © {new Date().getFullYear()} Sadiq Nuur Education. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Mobile Sticky CTA */}
      <div className="fixed bottom-6 left-1/2 z-40 w-full max-w-[calc(100%-2rem)] -translate-x-1/2 md:hidden">
        <Link
          to="/community"
          className="flex items-center justify-center gap-2 rounded-full bg-emerald-500 px-6 py-4 font-bold text-white shadow-xl shadow-emerald-200 ring-4 ring-white active:scale-95"
        >
          <MessageCircle size={20} />
          Join WhatsApp Group
        </Link>
      </div>
    </div>
  );
}
