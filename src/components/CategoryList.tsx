import { CATEGORIES } from '../data';
import LucideIcon from './LucideIcon';
import { motion } from 'motion/react';

interface CategoryListProps {
  onSelectCategory: (code: any) => void;
  isDarkMode: boolean;
}

export default function CategoryList({ onSelectCategory, isDarkMode }: CategoryListProps) {
  return (
    <section className="py-16 bg-slate-50/50 dark:bg-slate-900/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            Explore Reference Catalogs by Course
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 mt-2">
            Click on your IGNOU course stream to find approved synopses, project report drafts, and specialized guides tailored to guidelines.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat, idx) => (
            <motion.div
              key={cat.code}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (idx % 5) * 0.05, duration: 0.3 }}
              whileHover={{ y: -5 }}
              onClick={() => onSelectCategory(cat.code)}
              className={`p-5 rounded-2xl border cursor-pointer transition-all flex flex-col justify-between group ${
                isDarkMode
                  ? 'bg-slate-900/50 border-slate-800 hover:border-blue-500 hover:bg-slate-900'
                  : 'bg-white border-slate-100 hover:border-blue-500 hover:shadow-xl'
              }`}
              id={`cat-card-${cat.code.toLowerCase()}`}
            >
              <div>
                {/* Icon wrapper */}
                <div className={`h-10 w-10 rounded-xl flex items-center justify-center mb-4 transition-transform group-hover:scale-105 ${
                  isDarkMode ? 'bg-slate-800 text-blue-400' : 'bg-blue-50 text-blue-600'
                }`}>
                  <LucideIcon name={cat.iconName} size={20} />
                </div>

                <span className="text-xs font-black tracking-widest text-blue-600 dark:text-blue-400 uppercase">
                  {cat.code}
                </span>

                <h3 className="text-sm font-bold text-slate-800 dark:text-slate-100 mt-1 line-clamp-1">
                  {cat.name}
                </h3>

                <p className="text-[11px] text-slate-400 dark:text-slate-500 mt-1 line-clamp-2 leading-relaxed">
                  {cat.description}
                </p>
              </div>

              {/* Guide counter link */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-slate-800/80 flex items-center justify-between text-[11px] font-bold text-slate-500 dark:text-slate-400 group-hover:text-blue-500">
                <span>{cat.projectCount}+ Project Guides</span>
                <span className="transition-transform group-hover:translate-x-1">→</span>
              </div>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
