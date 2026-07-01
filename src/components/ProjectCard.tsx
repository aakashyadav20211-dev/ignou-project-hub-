import React from 'react';
import { Project } from '../types';
import { Star, Download, Eye, ShoppingCart, Check, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface ProjectCardProps {
  key?: any;
  project: Project;
  onViewDetails: (id: string) => void;
  onAddToCart: (project: Project, e: any) => void;
  isInCart: boolean;
  isDarkMode: boolean;
}

export default function ProjectCard({ project, onViewDetails, onAddToCart, isInCart, isDarkMode }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3 }}
      whileHover={{ y: -6 }}
      className={`rounded-2xl border overflow-hidden transition-all flex flex-col justify-between shadow-sm group ${
        isDarkMode
          ? 'bg-slate-900/60 border-slate-800 hover:border-slate-700 hover:shadow-xl hover:shadow-slate-950/20'
          : 'bg-white border-slate-100 hover:border-blue-100 hover:shadow-xl hover:shadow-blue-500/5'
      }`}
      id={`project-card-${project.id}`}
    >
      {/* Thumbnail Container */}
      <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-slate-950">
        <img
          src={project.screenshots[0]}
          alt={project.title}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
        />

        {/* Floating Accent badges */}
        <div className="absolute top-3 left-3 flex flex-wrap gap-1.5">
          <span className="px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wider uppercase bg-blue-600 text-white shadow-md">
            {project.courseCode}
          </span>
          <span className="px-2.5 py-1 rounded-lg text-[10px] font-black tracking-wider uppercase bg-slate-950 text-slate-100 dark:bg-slate-100 dark:text-slate-950 shadow-md">
            {project.subjectCode}
          </span>
        </div>

        <div className="absolute top-3 right-3">
          {project.isPremium ? (
            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase bg-amber-500 text-slate-950 shadow-md">
              <Sparkles size={10} /> Premium
            </span>
          ) : (
            <span className="px-2.5 py-1 rounded-lg text-[10px] font-black uppercase bg-emerald-500 text-white shadow-md">
              Free Sample
            </span>
          )}
        </div>

        {/* Hover quick-view overlay */}
        <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
          <button
            onClick={() => onViewDetails(project.id)}
            className="px-4 py-2 rounded-xl text-xs font-bold bg-white text-slate-950 flex items-center gap-1.5 shadow-lg active:scale-95 transition-transform cursor-pointer"
          >
            <Eye size={14} /> Quick View
          </button>
        </div>
      </div>

      {/* Body Content */}
      <div className="p-5 flex-1 flex flex-col justify-between">
        <div>
          {/* Metadata */}
          <div className="flex items-center gap-1.5 text-xs text-slate-400 dark:text-slate-500 font-semibold mb-1.5">
            <span>{project.category}</span>
            <span>•</span>
            <span className="flex items-center gap-0.5 text-amber-500">
              <Star size={12} className="fill-current" />
              {project.rating} ({project.reviewCount})
            </span>
          </div>

          {/* Title */}
          <h3
            onClick={() => onViewDetails(project.id)}
            className="text-sm sm:text-base font-bold leading-snug cursor-pointer hover:text-blue-500 transition-colors line-clamp-2 text-slate-800 dark:text-slate-100"
          >
            {project.title}
          </h3>

          {/* Description */}
          <p className="text-[11px] sm:text-xs text-slate-400 dark:text-slate-500 mt-2 line-clamp-2 leading-relaxed">
            {project.description}
          </p>

          {/* Tech badges */}
          <div className="flex flex-wrap gap-1 mt-3">
            {project.technologies.slice(0, 3).map((tech, idx) => (
              <span
                key={idx}
                className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400"
              >
                {tech}
              </span>
            ))}
            {project.technologies.length > 3 && (
              <span className="px-2 py-0.5 rounded text-[10px] font-semibold bg-slate-100 dark:bg-slate-800 text-slate-500">
                +{project.technologies.length - 3}
              </span>
            )}
          </div>
        </div>

        {/* Footer Actions */}
        <div className="mt-5 pt-4 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between">
          <div>
            {project.isFree ? (
              <span className="text-emerald-500 font-extrabold text-sm uppercase tracking-wider">FREE Sample</span>
            ) : (
              <div className="flex items-baseline gap-1">
                <span className="text-base font-extrabold text-slate-900 dark:text-white">₹{project.price}</span>
                <span className="text-xs text-slate-400 line-through">₹{project.originalPrice}</span>
              </div>
            )}
            <p className="text-[9px] text-slate-400 dark:text-slate-500 font-semibold flex items-center gap-0.5 mt-0.5">
              <Download size={10} /> {project.downloads}+ custom downloads
            </p>
          </div>

          <div className="flex gap-1.5">
            {/* Cart Button */}
            {!project.isFree && (
              <button
                onClick={(e) => onAddToCart(project, e)}
                className={`p-2 rounded-xl border transition-all active:scale-95 cursor-pointer ${
                  isInCart
                    ? 'bg-emerald-500 text-white border-transparent'
                    : 'bg-slate-50 border-slate-200 dark:bg-slate-900 dark:border-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100'
                }`}
                title={isInCart ? 'In Cart' : 'Add reference to cart'}
              >
                {isInCart ? <Check size={14} /> : <ShoppingCart size={14} />}
              </button>
            )}

            {/* View Details CTA */}
            <button
              onClick={() => onViewDetails(project.id)}
              className="px-3.5 py-1.5 rounded-xl text-xs font-bold bg-slate-950 text-white dark:bg-white dark:text-slate-950 hover:opacity-90 active:scale-95 transition-all cursor-pointer"
            >
              Get Guide
            </button>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
