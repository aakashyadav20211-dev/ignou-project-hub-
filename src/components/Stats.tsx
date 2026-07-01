import { Users, BookOpen, Star, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';

interface StatsProps {
  isDarkMode: boolean;
}

export default function Stats({ isDarkMode }: StatsProps) {
  const statsList = [
    {
      id: 'stat-projects',
      value: '10,000+',
      label: 'Verified Project Guides',
      desc: 'Complete reference reports',
      icon: BookOpen,
      colorClass: 'text-blue-500 bg-blue-500/10'
    },
    {
      id: 'stat-students',
      value: '25,000+',
      label: 'Successful Students',
      desc: 'Graduates supported nationwide',
      icon: Users,
      colorClass: 'text-sky-500 bg-sky-500/10'
    },
    {
      id: 'stat-reviews',
      value: '500+',
      label: 'Verified 5-Star Reviews',
      desc: 'Highly rated evaluations',
      icon: Star,
      colorClass: 'text-amber-500 bg-amber-500/10'
    },
    {
      id: 'stat-satisfaction',
      value: '99%',
      label: 'Approval Rate',
      desc: 'Guaranteed compliance layout',
      icon: Sparkles,
      colorClass: 'text-emerald-500 bg-emerald-500/10'
    }
  ];

  return (
    <section className="py-12 sm:py-16 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className={`p-6 sm:p-10 rounded-3xl border shadow-xl transition-all relative overflow-hidden ${
          isDarkMode 
            ? 'bg-slate-900/40 border-slate-800' 
            : 'bg-white border-slate-100/80'
        }`}>
          {/* Subtle decoration inside the container */}
          <div className="absolute top-0 right-0 h-40 w-40 bg-gradient-to-bl from-blue-500/5 to-transparent rounded-full pointer-events-none" />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8 divide-y lg:divide-y-0 lg:divide-x divide-slate-100 dark:divide-slate-800/80">
            {statsList.map((stat, idx) => {
              const Icon = stat.icon;
              return (
                <motion.div 
                  key={stat.id}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.1, duration: 0.4 }}
                  className={`flex flex-col items-center text-center p-3 sm:p-4 ${
                    idx > 1 ? 'pt-6 lg:pt-3' : 'pt-3'
                  } ${idx > 0 ? 'lg:pl-6' : ''}`}
                >
                  {/* Icon Circle */}
                  <div className={`h-10 w-10 sm:h-12 sm:w-12 rounded-xl flex items-center justify-center mb-3 ${stat.colorClass}`}>
                    <Icon size={20} className="stroke-[2]" />
                  </div>

                  {/* Counter Value */}
                  <span className="text-3xl sm:text-4xl font-black tracking-tight text-slate-900 dark:text-white bg-clip-text text-transparent bg-gradient-to-b from-slate-900 to-slate-700 dark:from-white dark:to-slate-300">
                    {stat.value}
                  </span>

                  {/* Label & Description */}
                  <span className="text-xs font-bold text-slate-800 dark:text-slate-200 mt-2">
                    {stat.label}
                  </span>
                  <span className="text-[10px] text-slate-400 dark:text-slate-500 mt-0.5">
                    {stat.desc}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
