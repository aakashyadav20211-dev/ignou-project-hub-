import React, { useState } from 'react';
import { Project } from '../types';
import { PROJECTS } from '../data';
import { ChevronRight, Star, FileText, CheckCircle2, ShoppingCart, HelpCircle, ArrowLeft, MessageSquare, Shield, Send, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import ProjectCard from './ProjectCard';

interface ProjectDetailsProps {
  project: Project;
  onBack: () => void;
  onAddToCart: (project: Project) => void;
  isInCart: boolean;
  onBuyNow: (project: Project) => void;
  isDarkMode: boolean;
  onNavigateToProject: (id: string) => void;
}

export default function ProjectDetails({
  project,
  onBack,
  onAddToCart,
  isInCart,
  onBuyNow,
  isDarkMode,
  onNavigateToProject
}: ProjectDetailsProps) {
  const [activeTab, setActiveTab] = useState<'overview' | 'whats_included' | 'reviews'>('overview');
  const [newReviewText, setNewReviewText] = useState('');
  const [newReviewRating, setNewReviewRating] = useState(5);
  const [localReviews, setLocalReviews] = useState<any[]>([
    {
      id: 'r-1',
      author: 'Aarav Mehta',
      rating: 5,
      date: 'June 2026',
      content: 'Absolutely flawless formatting structure. My IGNOU study center coordinator approved the synopsis with zero edits requested. The UML sequences are incredibly clear.'
    },
    {
      id: 'r-2',
      author: 'Priya Chawla',
      rating: 5,
      date: 'May 2026',
      content: 'Very highly customizable word drafts. I swapped out the location parameters and database records with my own regional coordinates. Highly recommended for busy students!'
    }
  ]);

  // Find related projects of the same course or subject stream
  const relatedProjects = PROJECTS.filter(
    (p) => p.id !== project.id && (p.courseCode === project.courseCode || p.category === project.category)
  ).slice(0, 3);

  const handleAddReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (newReviewText.trim()) {
      const review = {
        id: `r-${Date.now()}`,
        author: 'You (Student Reference)',
        rating: newReviewRating,
        date: 'Just now',
        content: newReviewText.trim()
      };
      setLocalReviews([review, ...localReviews]);
      setNewReviewText('');
    }
  };

  return (
    <div className="pt-20 pb-24 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Breadcrumbs & Back Nav */}
        <div className="py-4 sm:py-6 flex flex-wrap items-center justify-between gap-4">
          <button
            onClick={onBack}
            className={`flex items-center gap-1.5 text-xs font-bold hover:text-blue-500 transition-colors ${
              isDarkMode ? 'text-slate-400' : 'text-slate-500'
            }`}
          >
            <ArrowLeft size={14} /> Back to Catalog
          </button>

          <div className="flex items-center gap-1.5 text-xs text-slate-400 font-semibold">
            <span className="hover:text-blue-500 cursor-pointer" onClick={onBack}>Home</span>
            <ChevronRight size={12} />
            <span className="hover:text-blue-500 cursor-pointer" onClick={onBack}>Projects</span>
            <ChevronRight size={12} />
            <span className="text-slate-500">{project.courseCode}</span>
            <ChevronRight size={12} />
            <span className="text-slate-500 font-bold truncate max-w-[150px]">{project.subjectCode}</span>
          </div>
        </div>

        {/* Master Showcase Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Main Column Left (7 Columns) */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-8">
            
            {/* Visual Header card */}
            <div className={`p-6 sm:p-8 rounded-2xl border transition-colors ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-100'
            }`}>
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 rounded-lg text-xs font-black bg-blue-600 text-white">
                  {project.courseCode}
                </span>
                <span className="px-3 py-1 rounded-lg text-xs font-black bg-slate-950 text-slate-100 dark:bg-slate-100 dark:text-slate-950">
                  {project.subjectCode}
                </span>
                <span className={`px-2.5 py-0.5 rounded text-[10px] font-bold ${
                  project.isPremium ? 'bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300' : 'bg-emerald-100 text-emerald-800'
                }`}>
                  {project.isPremium ? 'Premium Reference' : 'Free Sample'}
                </span>
              </div>

              <h1 className="text-xl sm:text-2xl lg:text-3xl font-black tracking-tight leading-tight text-slate-900 dark:text-white">
                {project.title}
              </h1>

              <div className="flex flex-wrap items-center gap-4 mt-3 pb-5 border-b border-dashed border-slate-100 dark:border-slate-800/80 text-xs text-slate-400 font-semibold">
                <div className="flex items-center gap-0.5 text-amber-500">
                  <Star size={14} className="fill-current" />
                  <span className="font-bold text-slate-800 dark:text-slate-200">{project.rating}</span>
                  <span>({project.reviewCount} customer reviews)</span>
                </div>
                <span>•</span>
                <span>Category: <strong className="text-slate-700 dark:text-slate-300">{project.category}</strong></span>
                <span>•</span>
                <span>Downloads: <strong className="text-slate-700 dark:text-slate-300">{project.downloads}+ students</strong></span>
              </div>

              {/* Tab Nav */}
              <div className="flex items-center gap-4 mt-5 border-b border-slate-100 dark:border-slate-800/80 text-xs sm:text-sm font-bold">
                <button
                  onClick={() => setActiveTab('overview')}
                  className={`pb-3 border-b-2 transition-all ${
                    activeTab === 'overview'
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  Project Overview
                </button>
                <button
                  onClick={() => setActiveTab('whats_included')}
                  className={`pb-3 border-b-2 transition-all ${
                    activeTab === 'whats_included'
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  What's Included ({project.whatsIncluded.length})
                </button>
                <button
                  onClick={() => setActiveTab('reviews')}
                  className={`pb-3 border-b-2 transition-all ${
                    activeTab === 'reviews'
                      ? 'border-blue-500 text-blue-600 dark:text-blue-400'
                      : 'border-transparent text-slate-400 hover:text-slate-600'
                  }`}
                >
                  Reviews ({localReviews.length})
                </button>
              </div>

              {/* Tab Contents */}
              <div className="pt-6">
                
                {activeTab === 'overview' && (
                  <div className="space-y-6">
                    <div className="space-y-3">
                      <h3 className="text-sm font-black uppercase tracking-wider text-slate-400">Detailed Description</h3>
                      <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 leading-relaxed font-medium">
                        {project.longDescription}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <h3 className="text-sm font-black uppercase tracking-wider text-slate-400">Key Features of the System</h3>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {project.features.map((feat, idx) => (
                          <li key={idx} className="flex items-start gap-2.5 text-xs text-slate-600 dark:text-slate-300 font-medium leading-relaxed">
                            <CheckCircle2 size={16} className="text-blue-500 flex-shrink-0 mt-0.5" />
                            <span>{feat}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Specifications stats bar */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4">
                      <div className={`p-3.5 rounded-xl border text-center ${
                        isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-100'
                      }`}>
                        <p className="text-xl font-extrabold text-blue-500">{project.synopsisPages}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase mt-1">Synopsis Pages</p>
                      </div>

                      <div className={`p-3.5 rounded-xl border text-center ${
                        isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-100'
                      }`}>
                        <p className="text-xl font-extrabold text-blue-500">{project.projectReportPages}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase mt-1">Dissertation Pages</p>
                      </div>

                      <div className={`p-3.5 rounded-xl border text-center ${
                        isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-100'
                      }`}>
                        <p className="text-xs font-black text-blue-500 uppercase py-1">{project.hasSourceCode ? 'YES' : 'Excel/N/A'}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase mt-1.5">Source Code Included</p>
                      </div>

                      <div className={`p-3.5 rounded-xl border text-center ${
                        isDarkMode ? 'bg-slate-950 border-slate-800' : 'bg-slate-50 border-slate-100'
                      }`}>
                        <p className="text-xs font-black text-emerald-500 uppercase py-1">Unlocked MS Word</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase mt-1.5">Editable File Format</p>
                      </div>
                    </div>
                  </div>
                )}

                {activeTab === 'whats_included' && (
                  <div className="space-y-4">
                    <div className="p-4 rounded-xl bg-blue-50/50 dark:bg-blue-950/20 border border-blue-100 dark:border-blue-900/30 text-xs text-blue-700 dark:text-blue-300 leading-relaxed font-medium">
                      <strong>Standard Zip Bundle Delivery:</strong> After clicking Get Guide or completing checkout, you get a single ZIP container immediately. This contains the exact file matrices as shown below.
                    </div>

                    <div className="space-y-2">
                      {project.whatsIncluded.map((item, idx) => (
                        <div key={idx} className="flex items-center gap-3 p-3 border border-slate-100 dark:border-slate-800/60 rounded-xl bg-slate-50/20 dark:bg-slate-900/20">
                          <FileText size={16} className="text-blue-500" />
                          <span className="text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-200">{item}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {activeTab === 'reviews' && (
                  <div className="space-y-6">
                    {/* Add Review Form */}
                    <form onSubmit={handleAddReview} className="space-y-3 p-4 rounded-xl border border-dashed border-slate-200 dark:border-slate-800">
                      <p className="text-xs font-bold text-slate-400 uppercase tracking-wide">Write an Educational Reference Review</p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-xs text-slate-400 font-semibold">Select Rating:</span>
                        <div className="flex items-center gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <button
                              key={star}
                              type="button"
                              onClick={() => setNewReviewRating(star)}
                              className={`p-0.5 text-amber-500 ${newReviewRating >= star ? 'opacity-100' : 'opacity-30'}`}
                            >
                              <Star size={16} className="fill-current" />
                            </button>
                          ))}
                        </div>
                      </div>

                      <div className="flex gap-2">
                        <input
                          type="text"
                          required
                          value={newReviewText}
                          onChange={(e) => setNewReviewText(e.target.value)}
                          placeholder="e.g. Approved synopsis on first attempt in MCD Delhi! Saved massive hours..."
                          className={`w-full px-3.5 py-2 rounded-xl text-xs border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            isDarkMode ? 'bg-slate-800 border-slate-700 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        />
                        <button
                          type="submit"
                          className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 active:scale-95 transition-all flex items-center gap-1 flex-shrink-0"
                        >
                          <Send size={12} /> Post
                        </button>
                      </div>
                    </form>

                    {/* Reviews List */}
                    <div className="space-y-4">
                      {localReviews.map((rev) => (
                        <div key={rev.id} className="p-4 rounded-xl border border-slate-100 dark:border-slate-800/80 bg-slate-50/10 dark:bg-slate-900/10 space-y-2">
                          <div className="flex items-center justify-between text-xs font-semibold">
                            <span className="text-slate-800 dark:text-slate-200 font-bold">{rev.author}</span>
                            <span className="text-slate-400">{rev.date}</span>
                          </div>
                          <div className="flex items-center text-amber-500">
                            {Array.from({ length: rev.rating }).map((_, i) => (
                              <Star key={i} size={12} className="fill-current" />
                            ))}
                          </div>
                          <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">
                            {rev.content}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

              </div>
            </div>

            {/* Academic Guideline FAQ segment */}
            <div className={`p-6 rounded-2xl border transition-colors ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-100'
            }`}>
              <h3 className="text-sm font-black uppercase tracking-wider text-slate-400 mb-4 flex items-center gap-1.5">
                <HelpCircle size={16} className="text-blue-500" /> Academic Submissions Q&A
              </h3>
              <div className="space-y-4 text-xs">
                <div className="space-y-1">
                  <p className="font-bold text-slate-800 dark:text-slate-100">Q: Does this file contain the signature of IGNOU Guide / Supervisor?</p>
                  <p className="text-slate-400 leading-relaxed">A: No. You must approach an approved local counselor at your Study Center or locate a qualified academic guide locally to sign Annexure B / Cover sheets. We provide full guide biography worksheets to assist you in selecting your counselor.</p>
                </div>
                <div className="space-y-1 pt-3 border-t border-slate-100 dark:border-slate-800/60">
                  <p className="font-bold text-slate-800 dark:text-slate-100">Q: What should I modify before uploading to the IGNOU Portal?</p>
                  <p className="text-slate-400 leading-relaxed">A: Modify the Student Cover pages, Enrollment details, study location maps, insert local data points, adjust some variables in the code or styling, and review the objectives to make it highly authentic to your region.</p>
                </div>
              </div>
            </div>

          </div>

          {/* Checkout Right Rail (4 Columns) */}
          <div className="lg:col-span-4 space-y-6">
            
            {/* Purchase action Card */}
            <div className={`p-6 rounded-2xl border shadow-xl sticky top-24 transition-colors ${
              isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
            }`}>
              <div className="pb-4 mb-4 border-b border-dashed border-slate-100 dark:border-slate-800/80">
                <p className="text-xs text-slate-400 font-bold uppercase">Academic Reference Bundle</p>
                <div className="flex items-baseline gap-2 mt-1.5">
                  {project.isFree ? (
                    <span className="text-2xl font-black text-emerald-500 uppercase">FREE Sample</span>
                  ) : (
                    <>
                      <span className="text-3xl font-black text-slate-900 dark:text-white">₹{project.price}</span>
                      <span className="text-sm text-slate-400 line-through">₹{project.originalPrice}</span>
                      <span className="text-xs font-bold text-emerald-500">40% OFF</span>
                    </>
                  )}
                </div>
                <p className="text-[10px] text-slate-400 mt-1 leading-relaxed">
                  Includes Editable Word Document, full documentation blueprints, and dynamic code support.
                </p>
              </div>

              {/* Quality Assurances */}
              <div className="space-y-3 mb-6">
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 font-semibold">
                  <CheckCircle2 size={14} className="text-emerald-500 flex-shrink-0" />
                  <span>Approved Synopsis Formatting</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 font-semibold">
                  <CheckCircle2 size={14} className="text-emerald-500 flex-shrink-0" />
                  <span>Instant Zip Download Link</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 font-semibold">
                  <CheckCircle2 size={14} className="text-emerald-500 flex-shrink-0" />
                  <span>Topic Substitution Guarantee</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-slate-300 font-semibold">
                  <Shield size={14} className="text-blue-500 flex-shrink-0" />
                  <span>100% Secured SSL Payments</span>
                </div>
              </div>

              {/* Major CTAs */}
              <div className="space-y-2.5">
                <button
                  onClick={() => onBuyNow(project)}
                  className="w-full py-3.5 rounded-2xl text-xs sm:text-sm font-bold bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-1.5 cursor-pointer"
                >
                  <Sparkles size={16} />
                  {project.isFree ? 'Download Free Reference' : 'Get Reference Guide'}
                </button>

                {!project.isFree && (
                  <button
                    onClick={() => onAddToCart(project)}
                    className={`w-full py-3 rounded-2xl text-xs sm:text-sm font-bold border active:scale-95 transition-all flex items-center justify-center gap-1.5 cursor-pointer ${
                      isInCart
                        ? 'bg-emerald-500/10 border-emerald-500 text-emerald-600 dark:text-emerald-400'
                        : 'border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900'
                    }`}
                  >
                    <ShoppingCart size={15} />
                    {isInCart ? 'In Shopping Cart' : 'Add to Shopping Cart'}
                  </button>
                )}
              </div>

              {/* Delivery info */}
              <p className="text-[10px] text-center text-slate-400 mt-4 leading-relaxed">
                By purchasing, you agree to personalize this reference material. Do not submit direct copied work to IGNOU portals.
              </p>
            </div>

          </div>

        </div>

        {/* Related Projects Carousel Section */}
        {relatedProjects.length > 0 && (
          <div className="mt-16 sm:mt-24 space-y-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">
                Related Reference Projects
              </h2>
              <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
                Other guides and synopsis drafts matching {project.courseCode} curricula.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {relatedProjects.map((p) => (
                <div key={p.id} onClick={() => onNavigateToProject(p.id)} className="cursor-pointer">
                  <ProjectCard
                    project={p}
                    onViewDetails={onNavigateToProject}
                    onAddToCart={(proj, e) => { e.stopPropagation(); onAddToCart(proj); }}
                    isInCart={isInCart}
                    isDarkMode={isDarkMode}
                  />
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
