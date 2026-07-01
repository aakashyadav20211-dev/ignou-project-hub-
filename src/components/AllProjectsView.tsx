import React, { useState, useEffect } from 'react';
import { Project, CourseCode } from '../types';
import { PROJECTS, CATEGORIES } from '../data';
import { Search, Filter, SlidersHorizontal, BookOpen, AlertCircle, RefreshCw } from 'lucide-react';
import ProjectCard from './ProjectCard';
import { motion } from 'motion/react';

interface AllProjectsViewProps {
  initialSearchQuery?: string;
  initialCategory?: CourseCode | 'ALL';
  onViewDetails: (id: string) => void;
  onAddToCart: (project: Project) => void;
  cartItems: Project[];
  isDarkMode: boolean;
}

export default function AllProjectsView({
  initialSearchQuery = '',
  initialCategory = 'ALL',
  onViewDetails,
  onAddToCart,
  cartItems,
  isDarkMode
}: AllProjectsViewProps) {
  const [searchQuery, setSearchQuery] = useState(initialSearchQuery);
  const [selectedCategory, setSelectedCategory] = useState<CourseCode | 'ALL'>(initialCategory);
  const [showOnlyFree, setShowOnlyFree] = useState(false);
  const [showOnlySourceCode, setShowOnlySourceCode] = useState(false);
  const [sortBy, setSortBy] = useState<'downloads' | 'priceAsc' | 'priceDesc' | 'rating'>('downloads');
  const [filteredProjects, setFilteredProjects] = useState<Project[]>(PROJECTS);

  // Sync with initial props changes
  useEffect(() => {
    setSearchQuery(initialSearchQuery);
    setSelectedCategory(initialCategory);
  }, [initialSearchQuery, initialCategory]);

  // Handle complex filters
  useEffect(() => {
    let result = [...PROJECTS];

    // Search Query
    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase();
      result = result.filter(
        (p) =>
          p.title.toLowerCase().includes(q) ||
          p.subjectCode.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      );
    }

    // Category Stream
    if (selectedCategory !== 'ALL') {
      result = result.filter((p) => p.courseCode === selectedCategory);
    }

    // Format switches
    if (showOnlyFree) {
      result = result.filter((p) => p.isFree);
    }
    if (showOnlySourceCode) {
      result = result.filter((p) => p.hasSourceCode);
    }

    // Sort order
    if (sortBy === 'downloads') {
      result.sort((a, b) => b.downloads - a.downloads);
    } else if (sortBy === 'priceAsc') {
      result.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'priceDesc') {
      result.sort((a, b) => b.price - a.price);
    } else if (sortBy === 'rating') {
      result.sort((a, b) => b.rating - a.rating);
    }

    setFilteredProjects(result);
  }, [searchQuery, selectedCategory, showOnlyFree, showOnlySourceCode, sortBy]);

  const handleClearFilters = () => {
    setSearchQuery('');
    setSelectedCategory('ALL');
    setShowOnlyFree(false);
    setShowOnlySourceCode(false);
    setSortBy('downloads');
  };

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Page Title & Head */}
        <div className="mb-8">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Explore Reference Catalogs
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 mt-1">
            Find the perfect model synopsis, project reports, and editable cover pages for your IGNOU streams.
          </p>
        </div>

        {/* Filters Top Bar */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Side Filters Panel (3 Columns) */}
          <div className="lg:col-span-3 space-y-6">
            
            {/* Filter Group Container */}
            <div className={`p-5 rounded-2xl border transition-colors ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-100'
            }`}>
              <div className="flex items-center justify-between pb-3 mb-4 border-b border-slate-100 dark:border-slate-800/80">
                <span className="text-xs font-black uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
                  <SlidersHorizontal size={14} className="text-blue-500" /> Filter Options
                </span>
                <button
                  onClick={handleClearFilters}
                  className="text-[10px] font-bold text-blue-500 hover:underline flex items-center gap-0.5"
                >
                  <RefreshCw size={10} /> Clear All
                </button>
              </div>

              {/* Search input */}
              <div className="space-y-1.5 mb-5">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Search Keywords</label>
                <div className="relative">
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Subject code, topic..."
                    className={`w-full pl-9 pr-3.5 py-2 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                  <Search size={14} className="absolute left-3 top-3 text-slate-400" />
                </div>
              </div>

              {/* Course Selector */}
              <div className="space-y-2 mb-5">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">IGNOU Streams</label>
                <div className="flex flex-col gap-1.5">
                  <button
                    onClick={() => setSelectedCategory('ALL')}
                    className={`text-left text-xs font-semibold px-3 py-2 rounded-xl border transition-all ${
                      selectedCategory === 'ALL'
                        ? 'border-blue-500 bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold'
                        : 'border-transparent text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                    }`}
                  >
                    All Streams
                  </button>
                  {CATEGORIES.map((cat) => (
                    <button
                      key={cat.code}
                      onClick={() => setSelectedCategory(cat.code)}
                      className={`text-left text-xs font-semibold px-3 py-2 rounded-xl border transition-all flex items-center justify-between ${
                        selectedCategory === cat.code
                          ? 'border-blue-500 bg-blue-500/10 text-blue-600 dark:text-blue-400 font-bold'
                          : 'border-transparent text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900/50'
                      }`}
                    >
                      <span>{cat.code} <span className="text-[10px] opacity-70 font-medium">({cat.name})</span></span>
                      <span className="text-[10px] text-slate-400">{cat.projectCount}</span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Format Selectors */}
              <div className="space-y-3 pt-3 border-t border-slate-100 dark:border-slate-800/80">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-400">Formats & Inclusions</label>
                
                <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showOnlyFree}
                    onChange={(e) => setShowOnlyFree(e.target.checked)}
                    className="rounded border-slate-300 dark:border-slate-700 text-blue-500 focus:ring-blue-500 h-4 w-4"
                  />
                  <span>Show Free Samples Only</span>
                </label>

                <label className="flex items-center gap-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={showOnlySourceCode}
                    onChange={(e) => setShowOnlySourceCode(e.target.checked)}
                    className="rounded border-slate-300 dark:border-slate-700 text-blue-500 focus:ring-blue-500 h-4 w-4"
                  />
                  <span>Show with Source Code</span>
                </label>
              </div>

            </div>

            {/* Support Disclaimer info panel */}
            <div className="p-4 rounded-2xl bg-amber-500/10 border border-amber-500/20 text-[11px] text-amber-700 dark:text-amber-300 leading-relaxed space-y-2">
              <div className="flex items-center gap-1.5 font-bold uppercase tracking-wider">
                <AlertCircle size={14} /> Submission Integrity
              </div>
              <p>
                All downloaded products are academic reference manuals. Study and adapt the documentation with your local findings prior to submitting final portals to IGNOU study centers.
              </p>
            </div>

          </div>

          {/* Projects List Panel (9 Columns) */}
          <div className="lg:col-span-9 space-y-4">
            
            {/* Sort Filter Header */}
            <div className={`p-4 rounded-xl border flex flex-col sm:flex-row items-center justify-between gap-4 transition-colors ${
              isDarkMode ? 'bg-slate-900/20 border-slate-800' : 'bg-slate-50/50 border-slate-100'
            }`}>
              <p className="text-xs font-semibold text-slate-500">
                Showing <strong className="text-slate-800 dark:text-slate-200">{filteredProjects.length}</strong> reference guides
              </p>

              <div className="flex items-center gap-2">
                <span className="text-[11px] font-bold uppercase tracking-wide text-slate-400">Sort By:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className={`text-xs px-2.5 py-1.5 rounded-lg border focus:outline-none focus:ring-1 focus:ring-blue-500 ${
                    isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-200' : 'bg-white border-slate-200 text-slate-700'
                  }`}
                >
                  <option value="downloads">Popular (Downloads)</option>
                  <option value="rating">Student Rating</option>
                  <option value="priceAsc">Price: Low to High</option>
                  <option value="priceDesc">Price: High to Low</option>
                </select>
              </div>
            </div>

            {/* Catalog Grid */}
            {filteredProjects.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filteredProjects.map((proj) => (
                  <ProjectCard
                    key={proj.id}
                    project={proj}
                    onViewDetails={onViewDetails}
                    onAddToCart={(proj) => onAddToCart(proj)}
                    isInCart={cartItems.some((item) => item.id === proj.id)}
                    isDarkMode={isDarkMode}
                  />
                ))}
              </div>
            ) : (
              <div className="text-center py-16 space-y-4 border border-dashed border-slate-200 dark:border-slate-800 rounded-3xl">
                <BookOpen size={48} className="mx-auto text-slate-400" />
                <h3 className="text-md font-bold text-slate-700 dark:text-slate-200">No Reference Materials Match Your Filters</h3>
                <p className="text-xs text-slate-400 max-w-sm mx-auto leading-relaxed">
                  Try clearing some keywords, resetting your format filters, or expanding your course stream selections.
                </p>
                <button
                  onClick={handleClearFilters}
                  className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 active:scale-95 transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            )}

          </div>

        </div>

      </div>
    </div>
  );
}
