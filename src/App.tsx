import { useState, useEffect } from 'react';
import { PROJECTS, TESTIMONIALS, FAQS } from './data';
import { Project, CourseCode } from './types';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Stats from './components/Stats';
import CategoryList from './components/CategoryList';
import ProjectCard from './components/ProjectCard';
import ProjectDetails from './components/ProjectDetails';
import AllProjectsView from './components/AllProjectsView';
import AICopilot from './components/AICopilot';
import ContactAboutPrivacy from './components/ContactAboutPrivacy';
import Footer from './components/Footer';
import CheckoutModal from './components/CheckoutModal';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, ShoppingBag, Trash2, ArrowRight, ShieldCheck, Zap, FileText, 
  Settings, Award, HeartHandshake, CreditCard, Sparkles, AlertCircle 
} from 'lucide-react';

export default function App() {
  const [currentView, setCurrentView] = useState<string>('home');
  const [viewParams, setViewParams] = useState<any>(null);
  const [isDarkMode, setIsDarkMode] = useState<boolean>(false);
  const [cart, setCart] = useState<Project[]>([]);
  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [selectedProjectForCheckout, setSelectedProjectForCheckout] = useState<Project | null>(null);
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Apply dark mode styling class to root html node
  useEffect(() => {
    // Check local persistence or system default
    const savedTheme = localStorage.getItem('theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    
    if (savedTheme === 'dark' || (!savedTheme && prefersDark)) {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
    } else {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
    }
  }, []);

  const handleToggleDarkMode = () => {
    if (isDarkMode) {
      setIsDarkMode(false);
      document.documentElement.classList.remove('dark');
      localStorage.setItem('theme', 'light');
    } else {
      setIsDarkMode(true);
      document.documentElement.classList.add('dark');
      localStorage.setItem('theme', 'dark');
    }
  };

  // Virtual routing navigator
  const handleNavigate = (view: string, extraParams?: any) => {
    setCurrentView(view);
    setViewParams(extraParams || null);
    setSearchQuery('');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchTrigger = (query: string) => {
    setSearchQuery(query);
    setCurrentView('projects');
    setViewParams({ search: query });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddToCart = (project: Project) => {
    if (!cart.some((item) => item.id === project.id)) {
      setCart([...cart, project]);
      // Trigger side drawer preview
      setIsCartOpen(true);
    }
  };

  const handleRemoveFromCart = (id: string) => {
    setCart(cart.filter((item) => item.id !== id));
  };

  const handleBuyNow = (project: Project) => {
    setSelectedProjectForCheckout(project);
  };

  const handleCartCheckout = () => {
    if (cart.length > 0) {
      // Simulate checkout with first item in cart as representative
      setSelectedProjectForCheckout(cart[0]);
      setIsCartOpen(false);
    }
  };

  // Filter projects to only show high-quality featured ones on home screen
  const featuredProjects = PROJECTS.filter((p) => p.isPremium).slice(0, 3);

  // Home Screen Accordion state
  const [homeFaqActive, setHomeFaqActive] = useState<string | null>('faq-1');

  return (
    <div className={`min-h-screen font-sans transition-colors duration-300 ${
      isDarkMode ? 'bg-slate-950 text-slate-100' : 'bg-[#F8FAFC] text-slate-800'
    }`}>
      
      {/* Dynamic Header Navbar */}
      <Navbar
        currentView={currentView}
        onNavigate={handleNavigate}
        isDarkMode={isDarkMode}
        onToggleDarkMode={handleToggleDarkMode}
        cartCount={cart.length}
        onOpenCart={() => setIsCartOpen(true)}
        onSearch={handleSearchTrigger}
      />

      {/* RENDER DYNAMIC VIEWS */}
      <main className="relative">
        <AnimatePresence mode="wait">
          
          {/* 1. HOME SCREEN */}
          {currentView === 'home' && (
            <motion.div
              key="home"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Hero Showcase Section */}
              <Hero onNavigate={handleNavigate} isDarkMode={isDarkMode} />

              {/* Glowing animated Stats ribbon */}
              <Stats isDarkMode={isDarkMode} />

              {/* Course Category selection board */}
              <CategoryList 
                onSelectCategory={(code) => handleNavigate('projects', { category: code })}
                isDarkMode={isDarkMode}
              />

              {/* Featured Reference Guides */}
              <section className="py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between mb-10 gap-4">
                    <div>
                      <span className="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">
                        Evaluator Favorites
                      </span>
                      <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white mt-1.5 tracking-tight">
                        Featured Reference Materials
                      </h2>
                      <p className="text-xs sm:text-sm text-slate-400 mt-1 max-w-xl">
                        Meticulously formatted reports, synopses, calculations datasets, and source code bundles complying with study guidelines.
                      </p>
                    </div>

                    <button
                      onClick={() => handleNavigate('projects')}
                      className="px-5 py-2.5 rounded-xl text-xs font-bold border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-900 active:scale-95 transition-all flex items-center gap-1 cursor-pointer"
                    >
                      View All Projects <ArrowRight size={14} />
                    </button>
                  </div>

                  {/* Product card grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                    {featuredProjects.map((p) => (
                      <ProjectCard
                        key={p.id}
                        project={p}
                        onViewDetails={(id) => handleNavigate('details', { projectId: id })}
                        onAddToCart={(proj, e) => {
                          e.stopPropagation();
                          handleAddToCart(proj);
                        }}
                        isInCart={cart.some((item) => item.id === p.id)}
                        isDarkMode={isDarkMode}
                      />
                    ))}
                  </div>
                </div>
              </section>

              {/* Why Choose Us */}
              <section className="py-16 bg-slate-50/60 dark:bg-slate-900/10 border-y border-slate-100 dark:border-slate-900/40">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
                    <span className="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">
                      Our Philosophy
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                      Why Distance Learners Trust Us
                    </h2>
                    <p className="text-xs sm:text-sm text-slate-400 leading-relaxed font-medium">
                      Designed to bypass isolated local compilation errors and guide submission workflows with ease.
                    </p>
                  </div>

                  {/* Why Us grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    <div className={`p-6 rounded-2xl border flex flex-col justify-between ${
                      isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-150/50'
                    }`}>
                      <div className="space-y-4">
                        <div className="h-10 w-10 rounded-xl bg-blue-500/10 text-blue-500 flex items-center justify-center">
                          <Zap size={20} className="stroke-[2]" />
                        </div>
                        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide">Instant Deliveries</h3>
                        <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed font-medium">
                          No waiting around. Zip package download links are compiled and generated in your student workspace immediately after secure validation checkouts.
                        </p>
                      </div>
                    </div>

                    <div className={`p-6 rounded-2xl border flex flex-col justify-between ${
                      isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-150/50'
                    }`}>
                      <div className="space-y-4">
                        <div className="h-10 w-10 rounded-xl bg-indigo-500/10 text-indigo-500 flex items-center justify-center">
                          <Award size={20} className="stroke-[2]" />
                        </div>
                        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide">Premium Formats</h3>
                        <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed font-medium">
                          Meticulously detailed layout standards containing precise objectives declarations, entity tables, sequence layouts, and bibliographies matching evaluators checklists.
                        </p>
                      </div>
                    </div>

                    <div className={`p-6 rounded-2xl border flex flex-col justify-between ${
                      isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-150/50'
                    }`}>
                      <div className="space-y-4">
                        <div className="h-10 w-10 rounded-xl bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                          <FileText size={20} className="stroke-[2]" />
                        </div>
                        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide">Editable Drafts</h3>
                        <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed font-medium">
                          No rigid PDF formats. We supply completely unlocked Microsoft Word (.docx) copies so you can easily adapt student metadata, study center locations, and regional coordinates.
                        </p>
                      </div>
                    </div>

                    <div className={`p-6 rounded-2xl border flex flex-col justify-between ${
                      isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-150/50'
                    }`}>
                      <div className="space-y-4">
                        <div className="h-10 w-10 rounded-xl bg-sky-500/10 text-sky-500 flex items-center justify-center">
                          <Sparkles size={20} className="stroke-[2]" />
                        </div>
                        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide">AI Synopsis assistant</h3>
                        <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed font-medium">
                          Unsure of how to formulate your initial topic? Pitch keywords to our interactive AI Copilot helper to instantly compose structured objectives and specifications.
                        </p>
                      </div>
                    </div>

                    <div className={`p-6 rounded-2xl border flex flex-col justify-between ${
                      isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-150/50'
                    }`}>
                      <div className="space-y-4">
                        <div className="h-10 w-10 rounded-xl bg-amber-500/10 text-amber-500 flex items-center justify-center">
                          <CreditCard size={20} className="stroke-[2]" />
                        </div>
                        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide">Secure Checkouts</h3>
                        <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed font-medium">
                          Simulate payments or purchase reference resources with absolute safety. All online routes utilize standardized SSL parameters for zero identity leaks.
                        </p>
                      </div>
                    </div>

                    <div className={`p-6 rounded-2xl border flex flex-col justify-between ${
                      isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-150/50'
                    }`}>
                      <div className="space-y-4">
                        <div className="h-10 w-10 rounded-xl bg-red-500/10 text-red-500 flex items-center justify-center">
                          <HeartHandshake size={20} className="stroke-[2]" />
                        </div>
                        <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 uppercase tracking-wide">Substitution Guarantee</h3>
                        <p className="text-xs text-slate-400 dark:text-slate-500 leading-relaxed font-medium">
                          If your center advisor rejects your proposed synopsis or requests changes, we substitute an alternative reference catalog of equal value entirely for free.
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </section>

              {/* Student Testimonials */}
              <section className="py-16 sm:py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
                    <span className="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">
                      Success Stories
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                      What Distance Graduates Say
                    </h2>
                    <p className="text-xs text-slate-400 font-medium">
                      Hear how busy distance learners utilized our materials to structure their final defenses.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {TESTIMONIALS.map((t) => (
                      <div
                        key={t.id}
                        className={`p-5 rounded-2xl border flex flex-col justify-between ${
                          isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-100'
                        }`}
                      >
                        <div className="space-y-3.5">
                          {/* Stars */}
                          <div className="flex items-center text-amber-500">
                            {Array.from({ length: t.rating }).map((_, i) => (
                              <svg key={i} className="h-4 w-4 fill-current" viewBox="0 0 20 20">
                                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                              </svg>
                            ))}
                          </div>

                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium italic">
                            "{t.text}"
                          </p>
                        </div>

                        {/* Author info */}
                        <div className="flex items-center gap-3 pt-4 mt-4 border-t border-slate-100 dark:border-slate-800/60">
                          <img
                            src={t.avatar}
                            alt={t.name}
                            referrerPolicy="no-referrer"
                            className="h-9 w-9 rounded-full object-cover"
                          />
                          <div className="leading-tight">
                            <p className="text-xs font-bold text-slate-800 dark:text-slate-200">{t.name}</p>
                            <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{t.course}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </section>

              {/* Accordion FAQ block */}
              <section className="py-16 sm:py-24 bg-slate-50/60 dark:bg-slate-900/10 border-t border-slate-100 dark:border-slate-900/40">
                <div className="max-w-4xl mx-auto px-4 sm:px-6">
                  
                  <div className="text-center space-y-2 mb-12">
                    <span className="text-xs font-black uppercase tracking-widest text-blue-600 dark:text-blue-400">
                      Standard Guidelines
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                      Frequently Answered Inquiries
                    </h2>
                    <p className="text-xs text-slate-400 font-medium">
                      Quick checklists regarding study center rules and portal submissions.
                    </p>
                  </div>

                  {/* Accordion List */}
                  <div className="space-y-3.5">
                    {FAQS.slice(0, 4).map((faq) => (
                      <div
                        key={faq.id}
                        className={`rounded-2xl border overflow-hidden transition-all ${
                          isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-150/60 shadow-sm'
                        }`}
                      >
                        <button
                          onClick={() => setHomeFaqActive(homeFaqActive === faq.id ? null : faq.id)}
                          className="w-full px-5 py-4 text-left flex items-center justify-between text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-200 hover:opacity-95 cursor-pointer"
                        >
                          <span>{faq.question}</span>
                          <span className="text-blue-500 font-black">{homeFaqActive === faq.id ? '−' : '+'}</span>
                        </button>

                        {homeFaqActive === faq.id && (
                          <div className="px-5 pb-5 pt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-800/40 font-medium">
                            {faq.answer}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>

                  <div className="text-center pt-8">
                    <button
                      onClick={() => handleNavigate('contact')}
                      className="text-xs font-bold text-blue-600 dark:text-blue-400 hover:underline inline-flex items-center gap-1 cursor-pointer"
                    >
                      Have other questions? Speak with an advisor <ArrowRight size={13} />
                    </button>
                  </div>

                </div>
              </section>

              {/* Action Banner CTA Section */}
              <section className="py-16 sm:py-24 relative overflow-hidden">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                  <div className="relative rounded-3xl overflow-hidden bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 px-6 py-12 sm:px-12 sm:py-16 text-center text-white shadow-2xl">
                    {/* Backing Blobs */}
                    <div className="absolute top-0 left-0 h-full w-full bg-slate-950/15 pointer-events-none" />
                    
                    <div className="relative max-w-2xl mx-auto space-y-6 sm:space-y-8">
                      <h2 className="text-3xl sm:text-4xl font-black tracking-tight leading-tight">
                        Unleash Your Academic Milestones with Confidence
                      </h2>
                      <p className="text-xs sm:text-sm text-blue-50 max-w-lg mx-auto leading-relaxed">
                        Join 25,000+ distance learners who have bypassed isolated compilation errors and presented their project synopses seamlessly.
                      </p>

                      <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
                        <button
                          onClick={() => handleNavigate('projects')}
                          className="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-bold bg-slate-950 text-white hover:bg-black hover:scale-105 active:scale-95 transition-all shadow-xl cursor-pointer"
                        >
                          Explore Catalog
                        </button>

                        <button
                          onClick={() => handleNavigate('copilot')}
                          className="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-xs sm:text-sm font-bold bg-white text-blue-600 hover:bg-slate-50 hover:scale-105 active:scale-95 transition-all shadow-xl cursor-pointer"
                        >
                          Compose AI Synopsis
                        </button>
                      </div>

                      <div className="text-[10px] text-blue-100 flex items-center justify-center gap-1">
                        <AlertCircle size={12} />
                        <span>Independent guidance references — personalize your code prior to evaluator submission.</span>
                      </div>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}

          {/* 2. ALL PRODUCTS VIEW */}
          {currentView === 'projects' && (
            <motion.div
              key="projects"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AllProjectsView
                initialSearchQuery={viewParams?.search || ''}
                initialCategory={viewParams?.category || 'ALL'}
                onViewDetails={(id) => handleNavigate('details', { projectId: id })}
                onAddToCart={handleAddToCart}
                cartItems={cart}
                isDarkMode={isDarkMode}
              />
            </motion.div>
          )}

          {/* 3. PROJECT DETAILS PROFILE PAGE */}
          {currentView === 'details' && viewParams?.projectId && (
            <motion.div
              key="details"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              {(() => {
                const targetProject = PROJECTS.find((p) => p.id === viewParams.projectId);
                if (!targetProject) {
                  return (
                    <div className="py-24 text-center">
                      <p className="text-sm text-slate-500">Reference project not found.</p>
                      <button onClick={() => handleNavigate('home')} className="mt-4 px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold">
                        Back to Portal
                      </button>
                    </div>
                  );
                }
                return (
                  <ProjectDetails
                    project={targetProject}
                    onBack={() => handleNavigate('projects')}
                    onAddToCart={handleAddToCart}
                    isInCart={cart.some((item) => item.id === targetProject.id)}
                    onBuyNow={handleBuyNow}
                    isDarkMode={isDarkMode}
                    onNavigateToProject={(id) => handleNavigate('details', { projectId: id })}
                  />
                );
              })()}
            </motion.div>
          )}

          {/* 4. AI COPILOT WORKSPACE */}
          {currentView === 'copilot' && (
            <motion.div
              key="copilot"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <AICopilot isDarkMode={isDarkMode} />
            </motion.div>
          )}

          {/* 5. AUXILIARY LEGAL PAGES */}
          {(currentView === 'contact' || currentView === 'about' || currentView === 'privacy' || currentView === 'terms') && (
            <motion.div
              key="auxiliary"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
            >
              <ContactAboutPrivacy view={currentView as any} isDarkMode={isDarkMode} />
            </motion.div>
          )}

        </AnimatePresence>
      </main>

      {/* COMPREHENSIVE FOOTER MATRIX */}
      <Footer onNavigate={handleNavigate} isDarkMode={isDarkMode} />

      {/* SLIDING SIDEBAR CART DRAWER */}
      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-50 flex justify-end">
            {/* Backdrop */}
            <div
              className="absolute inset-0 bg-slate-950/50 backdrop-blur-xs cursor-pointer"
              onClick={() => setIsCartOpen(false)}
            />

            {/* Sidebar Card */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className={`relative w-full max-w-md h-full flex flex-col justify-between shadow-2xl border-l transition-colors ${
                isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-white border-slate-100 text-slate-800'
              }`}
            >
              {/* Header */}
              <div className="p-5 border-b border-slate-100 dark:border-slate-900 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-blue-500/10 text-blue-500 flex items-center justify-center">
                    <ShoppingBag size={16} />
                  </div>
                  <span className="font-bold text-sm sm:text-base">Your reference cart ({cart.length})</span>
                </div>

                <button
                  onClick={() => setIsCartOpen(false)}
                  className="p-1.5 rounded-full hover:bg-slate-100 dark:hover:bg-slate-900 text-slate-400"
                >
                  <X size={18} />
                </button>
              </div>

              {/* Items List */}
              <div className="flex-1 overflow-y-auto p-5 space-y-4">
                {cart.length > 0 ? (
                  cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex items-start justify-between gap-3 p-3.5 rounded-xl border border-slate-100 dark:border-slate-900 bg-slate-50/30 dark:bg-slate-900/30"
                    >
                      <div className="min-w-0 flex-1">
                        <span className="px-2 py-0.5 rounded text-[9px] font-black tracking-wider uppercase bg-blue-100 text-blue-800 dark:bg-blue-950 dark:text-blue-300">
                          {item.subjectCode} • {item.courseCode}
                        </span>
                        <h4 className="text-xs font-bold text-slate-800 dark:text-slate-100 mt-1.5 truncate">
                          {item.title}
                        </h4>
                        <p className="text-[10px] text-slate-400 mt-0.5">Editable MS Word formats • Approved objectives</p>
                        <p className="text-xs font-extrabold text-blue-500 mt-2">₹{item.price}</p>
                      </div>

                      <button
                        onClick={() => handleRemoveFromCart(item.id)}
                        className="p-1.5 rounded-md text-slate-400 hover:text-red-500 hover:bg-red-500/10 transition-colors cursor-pointer"
                        title="Remove reference"
                      >
                        <Trash2 size={14} />
                      </button>
                    </div>
                  ))
                ) : (
                  <div className="text-center py-16 space-y-3">
                    <ShoppingBag size={36} className="mx-auto text-slate-400 opacity-60" />
                    <p className="text-xs text-slate-400 font-bold">Shopping cart empty</p>
                    <p className="text-[10px] text-slate-500 max-w-[200px] mx-auto leading-relaxed">
                      Explore our course catalogs to find approved reference synopses and templates.
                    </p>
                  </div>
                )}
              </div>

              {/* Checkout actions */}
              <div className="p-5 border-t border-slate-100 dark:border-slate-900 space-y-4">
                <div className="flex justify-between items-center text-xs font-bold text-slate-400">
                  <span>Grand Total</span>
                  <span className="text-lg font-black text-blue-600 dark:text-blue-400">
                    ₹{cart.reduce((sum, item) => sum + item.price, 0)}
                  </span>
                </div>

                <div className="space-y-2">
                  <button
                    disabled={cart.length === 0}
                    onClick={handleCartCheckout}
                    className="w-full py-3 rounded-xl text-xs sm:text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all disabled:opacity-50 flex items-center justify-center gap-1.5 cursor-pointer"
                  >
                    <ShieldCheck size={16} /> Complete Secure Checkout
                  </button>

                  <button
                    onClick={() => setIsCartOpen(false)}
                    className="w-full py-2 text-center text-[11px] font-bold text-slate-500 hover:text-slate-700"
                  >
                    Continue Exploring Catalogs
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* DETAILED STUDENT PERSONALIZATION CHECKOUT MODAL */}
      {selectedProjectForCheckout && (
        <CheckoutModal
          project={selectedProjectForCheckout}
          isOpen={true}
          onClose={() => setSelectedProjectForCheckout(null)}
          isDarkMode={isDarkMode}
        />
      )}

    </div>
  );
}
