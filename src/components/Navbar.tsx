import React, { useState, useEffect } from 'react';
import { Search, Moon, Sun, ShoppingCart, ChevronDown, Menu, X, GraduationCap, ArrowRight, UserCheck, Flame, Clock } from 'lucide-react';
import { CourseCode, Project } from '../types';
import { CATEGORIES, PROJECTS, POPULAR_SEARCHES } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface NavbarProps {
  currentView: string;
  onNavigate: (view: string, extraParams?: any) => void;
  isDarkMode: boolean;
  onToggleDarkMode: () => void;
  cartCount: number;
  onOpenCart: () => void;
  onSearch: (query: string) => void;
}

export default function Navbar({
  currentView,
  onNavigate,
  isDarkMode,
  onToggleDarkMode,
  cartCount,
  onOpenCart,
  onSearch,
}: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isMegaMenuOpen, setIsMegaMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [suggestions, setSuggestions] = useState<Project[]>([]);
  const [recentSearches, setRecentSearches] = useState<string[]>(['MCSP-232', 'BCSP-064', 'MBA Synopsis']);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [showUserModal, setShowUserModal] = useState(false);
  const [enrollmentInput, setEnrollmentInput] = useState('');
  const [studentNameInput, setStudentNameInput] = useState('');

  // Handle scroll effect
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Filter search suggestions
  useEffect(() => {
    if (searchQuery.trim().length > 1) {
      const query = searchQuery.toLowerCase();
      const filtered = PROJECTS.filter(
        (p) =>
          p.title.toLowerCase().includes(query) ||
          p.subjectCode.toLowerCase().includes(query) ||
          p.courseCode.toLowerCase().includes(query)
      );
      setSuggestions(filtered.slice(0, 5));
    } else {
      setSuggestions([]);
    }
  }, [searchQuery]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      // Add to recent searches if not duplicate
      if (!recentSearches.includes(searchQuery.trim())) {
        setRecentSearches((prev) => [searchQuery.trim(), ...prev.slice(0, 4)]);
      }
      onSearch(searchQuery);
      setIsSearchOpen(false);
    }
  };

  const handleRecentClick = (term: string) => {
    setSearchQuery(term);
    onSearch(term);
    setIsSearchOpen(false);
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (studentNameInput.trim()) {
      setIsLoggedIn(true);
      setShowUserModal(false);
    }
  };

  return (
    <>
      {/* Sticky Top Navbar */}
      <nav
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
          isScrolled
            ? isDarkMode
              ? 'bg-slate-950/80 border-b border-slate-900/60 shadow-xl backdrop-blur-md'
              : 'bg-white/85 border-b border-slate-100/60 shadow-lg backdrop-blur-md'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-20">
            {/* Logo */}
            <div
              onClick={() => onNavigate('home')}
              className="flex items-center gap-2.5 cursor-pointer select-none group"
            >
              <div className="h-10 w-10 sm:h-11 sm:w-11 rounded-xl bg-gradient-to-tr from-blue-600 via-blue-500 to-sky-400 flex items-center justify-center text-white shadow-md shadow-blue-500/20 group-hover:scale-105 transition-all">
                <GraduationCap size={22} className="group-hover:rotate-6 transition-transform" />
              </div>
              <div className="leading-tight">
                <span className="text-sm font-black tracking-wider text-slate-400 dark:text-slate-500 block uppercase">
                  IGNOU
                </span>
                <span className="text-base sm:text-lg font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-600 to-sky-500 dark:from-blue-400 dark:to-sky-300">
                  Project Hub
                </span>
              </div>
            </div>

            {/* Desktop Navigation */}
            <div className="hidden md:flex items-center gap-6">
              <button
                onClick={() => onNavigate('home')}
                className={`text-sm font-semibold transition-colors cursor-pointer ${
                  currentView === 'home'
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                Home
              </button>

              {/* Courses Mega Menu Trigger */}
              <div
                className="relative"
                onMouseEnter={() => setIsMegaMenuOpen(true)}
                onMouseLeave={() => setIsMegaMenuOpen(false)}
              >
                <button
                  className="flex items-center gap-1 text-sm font-semibold text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white transition-colors cursor-pointer"
                >
                  Courses
                  <ChevronDown size={14} className={`transition-transform duration-200 ${isMegaMenuOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Mega Menu Dropdown */}
                <AnimatePresence>
                  {isMegaMenuOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: 10 }}
                      className={`absolute left-1/2 -translate-x-1/2 mt-2 w-[480px] rounded-2xl border p-4 shadow-2xl z-50 transition-colors ${
                        isDarkMode
                          ? 'bg-slate-950 border-slate-800'
                          : 'bg-white border-slate-100'
                      }`}
                    >
                      <div className="grid grid-cols-2 gap-2.5">
                        {CATEGORIES.map((cat) => (
                          <div
                            key={cat.code}
                            onClick={() => {
                              onNavigate('category', { code: cat.code });
                              setIsMegaMenuOpen(false);
                            }}
                            className={`p-3 rounded-xl cursor-pointer transition-all ${
                              isDarkMode
                                ? 'hover:bg-slate-900 border border-transparent hover:border-slate-800'
                                : 'hover:bg-slate-50 border border-transparent hover:border-slate-100'
                            }`}
                          >
                            <p className="text-xs font-bold text-blue-600 dark:text-blue-400">{cat.code}</p>
                            <p className="text-xs font-semibold text-slate-800 dark:text-slate-200 mt-0.5 truncate">{cat.name}</p>
                            <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate">{cat.projectCount}+ project guides</p>
                          </div>
                        ))}
                      </div>
                      <div className="mt-3 pt-3 border-t border-slate-100 dark:border-slate-900 flex justify-between items-center text-xs">
                        <span className="text-slate-400">Need personal guidance?</span>
                        <button
                          onClick={() => {
                            onNavigate('contact');
                            setIsMegaMenuOpen(false);
                          }}
                          className="text-blue-600 dark:text-blue-400 font-bold hover:underline flex items-center gap-0.5"
                        >
                          Talk to Advisor <ArrowRight size={12} />
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <button
                onClick={() => onNavigate('projects')}
                className={`text-sm font-semibold transition-colors cursor-pointer ${
                  currentView === 'projects'
                    ? 'text-blue-600 dark:text-blue-400'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                All Projects
              </button>

              <button
                onClick={() => onNavigate('copilot')}
                className="relative inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-bold bg-blue-600 text-white shadow-sm shadow-blue-500/20 hover:bg-blue-700 active:scale-95 transition-all cursor-pointer"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-emerald-300 animate-pulse" />
                AI Synopsis Tool
              </button>
            </div>

            {/* Right Action Bar */}
            <div className="flex items-center gap-3">
              {/* Universal Search Button */}
              <button
                onClick={() => setIsSearchOpen(true)}
                className={`p-2 rounded-xl border transition-all hover:bg-opacity-80 cursor-pointer ${
                  isDarkMode
                    ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
                title="Search projects..."
                id="navbar-search-btn"
              >
                <Search size={18} />
              </button>

              {/* Theme Toggle */}
              <button
                onClick={onToggleDarkMode}
                className={`p-2 rounded-xl border transition-all cursor-pointer ${
                  isDarkMode
                    ? 'bg-slate-900 border-slate-800 text-amber-400 hover:bg-slate-800'
                    : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                }`}
                title="Toggle Dark Mode"
                id="theme-toggle-btn"
              >
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>

              {/* Shopping Cart Trigger */}
              <button
                onClick={onOpenCart}
                className="relative p-2 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-all cursor-pointer"
                title="Shopping Cart"
              >
                <ShoppingCart size={18} />
                {cartCount > 0 && (
                  <span className="absolute -top-1.5 -right-1.5 bg-blue-600 text-white text-[10px] font-black h-5 w-5 rounded-full flex items-center justify-center animate-bounce">
                    {cartCount}
                  </span>
                )}
              </button>

              {/* Simulated User Auth */}
              {isLoggedIn ? (
                <div
                  onClick={() => setShowUserModal(true)}
                  className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400 cursor-pointer hover:bg-emerald-500/20 transition-all"
                >
                  <UserCheck size={16} />
                  <span className="text-xs font-semibold">{studentNameInput || 'Student'}</span>
                </div>
              ) : (
                <button
                  onClick={() => setShowUserModal(true)}
                  className="hidden md:block text-xs font-bold px-4 py-2 rounded-xl bg-slate-950 text-white dark:bg-slate-100 dark:text-slate-950 hover:opacity-90 active:scale-95 transition-all cursor-pointer"
                >
                  Login
                </button>
              )}

              {/* Mobile Menu Trigger */}
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className={`p-2 rounded-xl md:hidden transition-all border ${
                  isDarkMode
                    ? 'bg-slate-900 border-slate-800 text-slate-300'
                    : 'bg-slate-50 border-slate-200 text-slate-600'
                }`}
              >
                {isMobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Navigation Drawer */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className={`md:hidden border-t transition-colors ${
                isDarkMode ? 'bg-slate-950 border-slate-900' : 'bg-white border-slate-100'
              }`}
            >
              <div className="px-4 pt-3 pb-6 space-y-3">
                <button
                  onClick={() => {
                    onNavigate('home');
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full text-left py-2 px-3 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
                >
                  Home
                </button>
                <button
                  onClick={() => {
                    onNavigate('projects');
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full text-left py-2 px-3 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900"
                >
                  All Projects
                </button>
                <button
                  onClick={() => {
                    onNavigate('copilot');
                    setIsMobileMenuOpen(false);
                  }}
                  className="block w-full text-left py-2 px-3 rounded-lg text-sm font-semibold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-900 bg-blue-50 dark:bg-blue-950/20 text-blue-600 dark:text-blue-400"
                >
                  AI Synopsis Assistant
                </button>

                {/* Mobile Courses List */}
                <div className="border-t border-slate-100 dark:border-slate-950 pt-2">
                  <p className="text-xs font-bold text-slate-400 dark:text-slate-500 uppercase px-3 mb-2">
                    Our Course Catalogs
                  </p>
                  <div className="grid grid-cols-3 gap-1.5 px-2">
                    {CATEGORIES.slice(0, 9).map((cat) => (
                      <button
                        key={cat.code}
                        onClick={() => {
                          onNavigate('category', { code: cat.code });
                          setIsMobileMenuOpen(false);
                        }}
                        className="py-1.5 px-2.5 text-center text-xs font-bold rounded-lg bg-slate-50 dark:bg-slate-900 border border-slate-100 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-blue-500 hover:text-white hover:border-transparent transition-all"
                      >
                        {cat.code}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Mobile login */}
                <div className="border-t border-slate-100 dark:border-slate-950 pt-3 flex flex-col gap-2">
                  {isLoggedIn ? (
                    <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-600 dark:text-emerald-400">
                      <span className="text-xs font-bold">{studentNameInput}</span>
                      <button
                        onClick={() => setIsLoggedIn(false)}
                        className="text-[10px] underline font-bold"
                      >
                        Log out
                      </button>
                    </div>
                  ) : (
                    <button
                      onClick={() => {
                        setShowUserModal(true);
                        setIsMobileMenuOpen(false);
                      }}
                      className="w-full text-center py-2.5 rounded-xl text-xs font-bold bg-slate-950 text-white dark:bg-white dark:text-slate-950 hover:opacity-90 transition-all"
                    >
                      Student Portal Login
                    </button>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* SEARCH OVERLAY (FLOATING MODAL) */}
      <AnimatePresence>
        {isSearchOpen && (
          <div className="fixed inset-0 z-50 flex items-start justify-center p-4 pt-24 sm:pt-32">
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer"
              onClick={() => setIsSearchOpen(false)}
            />

            {/* Search Card */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.95 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.95 }}
              className={`relative w-full max-w-xl overflow-hidden rounded-2xl border shadow-2xl transition-colors ${
                isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-white border-slate-100 text-slate-800'
              }`}
            >
              <form onSubmit={handleSearchSubmit} className="flex items-center px-4 py-3 border-b border-slate-100 dark:border-slate-900">
                <Search size={20} className="text-slate-400 mr-2.5 flex-shrink-0" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Search MCSP-232, BCSP-064, MBA Project Synopsis..."
                  className="w-full bg-transparent text-sm font-semibold focus:outline-none placeholder-slate-400 border-none outline-none py-1.5"
                  autoFocus
                />
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  className="p-1 rounded-md hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400"
                >
                  <X size={16} />
                </button>
              </form>

              {/* Suggestions Panel */}
              <div className="p-4 space-y-4">
                {suggestions.length > 0 ? (
                  <div className="space-y-2">
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1">
                      <Flame size={12} className="text-amber-500" /> Matches Found
                    </p>
                    <div className="space-y-1">
                      {suggestions.map((proj) => (
                        <div
                          key={proj.id}
                          onClick={() => {
                            onNavigate('details', { projectId: proj.id });
                            setIsSearchOpen(false);
                          }}
                          className={`flex items-center justify-between p-2 rounded-xl cursor-pointer transition-colors ${
                            isDarkMode ? 'hover:bg-slate-900' : 'hover:bg-slate-50'
                          }`}
                        >
                          <div className="min-w-0 pr-4">
                            <p className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase">
                              {proj.subjectCode} • {proj.courseCode}
                            </p>
                            <p className="text-xs font-semibold mt-0.5 truncate text-slate-700 dark:text-slate-200">
                              {proj.title}
                            </p>
                          </div>
                          <span className="text-[10px] bg-slate-100 dark:bg-slate-900 px-2 py-1 rounded text-slate-500 font-bold">
                            {proj.isFree ? 'FREE' : `₹${proj.price}`}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : searchQuery.trim().length > 1 ? (
                  <p className="text-xs text-slate-400 italic py-2 text-center">
                    No reference matches found for "{searchQuery}". Search for code (e.g. "MCA") or topics.
                  </p>
                ) : null}

                {/* Recent & Popular searches side by side */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100 dark:border-slate-900/60 text-xs">
                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1">
                      <Clock size={12} /> Recent Queries
                    </p>
                    <div className="flex flex-col gap-1.5">
                      {recentSearches.map((term, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleRecentClick(term)}
                          className="text-left py-1 hover:text-blue-500 transition-colors font-medium text-slate-600 dark:text-slate-300"
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2 flex items-center gap-1">
                      Popular Reference Keyphrases
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {POPULAR_SEARCHES.map((term, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => handleRecentClick(term)}
                          className={`px-2.5 py-1.5 rounded-lg border text-[11px] font-semibold active:scale-95 transition-all ${
                            isDarkMode
                              ? 'bg-slate-900 border-slate-800 text-slate-300 hover:bg-slate-800'
                              : 'bg-slate-50 border-slate-200 text-slate-600 hover:bg-slate-100'
                          }`}
                        >
                          {term}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* AUTH LOGIN SIMULATION DIALOG */}
      <AnimatePresence>
        {showUserModal && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm" onClick={() => setShowUserModal(false)} />

            {/* Login Card */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className={`relative w-full max-w-sm rounded-2xl border p-6 shadow-2xl z-50 transition-colors ${
                isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-white border-slate-100 text-slate-800'
              }`}
            >
              <button
                onClick={() => setShowUserModal(false)}
                className="absolute top-4 right-4 p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400"
              >
                <X size={16} />
              </button>

              <h3 className="text-lg font-bold mb-1 flex items-center gap-2">
                <GraduationCap className="text-blue-500" /> Student Portal Login
              </h3>
              <p className="text-xs text-slate-400 mb-4">
                Access your reference downloads and generate synopses in real-time.
              </p>

              <form onSubmit={handleLoginSubmit} className="space-y-4">
                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1.5">
                    Your Name
                  </label>
                  <input
                    type="text"
                    required
                    value={studentNameInput}
                    onChange={(e) => setStudentNameInput(e.target.value)}
                    placeholder="e.g. Aakash Yadav"
                    className={`w-full px-3 py-2 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                </div>

                <div>
                  <label className="block text-[10px] font-bold uppercase text-slate-400 tracking-wider mb-1.5">
                    Enrollment Number
                  </label>
                  <input
                    type="text"
                    required
                    value={enrollmentInput}
                    onChange={(e) => setEnrollmentInput(e.target.value)}
                    placeholder="e.g. 210123456"
                    className={`w-full px-3 py-2 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                </div>

                <div className="bg-blue-50 dark:bg-blue-950/20 p-2.5 rounded-xl border border-blue-100 dark:border-blue-900/30 text-[10px] text-blue-600 dark:text-blue-400 leading-relaxed">
                  <strong>Simulator Access:</strong> Any credential will log in immediately and cache cover page parameters automatically!
                </div>

                <button
                  type="submit"
                  className="w-full py-2.5 rounded-xl text-xs font-bold bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all shadow-md shadow-blue-500/15"
                >
                  Log in securely
                </button>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
}
