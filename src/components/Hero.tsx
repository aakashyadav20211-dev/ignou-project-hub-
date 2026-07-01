import { Search, Compass, Cpu, FileCheck } from 'lucide-react';
import { motion } from 'motion/react';

interface HeroProps {
  onNavigate: (view: string, extraParams?: any) => void;
  isDarkMode: boolean;
}

export default function Hero({ onNavigate, isDarkMode }: HeroProps) {
  return (
    <section className="relative pt-24 pb-16 sm:pt-36 sm:pb-24 overflow-hidden">
      {/* Decorative Gradient Background Blobs */}
      <div className="absolute top-0 left-1/4 -translate-x-1/2 w-72 h-72 sm:w-96 sm:h-96 rounded-full bg-blue-400/20 dark:bg-blue-600/10 blur-3xl -z-10" />
      <div className="absolute bottom-10 right-1/4 translate-x-1/2 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-sky-300/20 dark:bg-sky-500/10 blur-3xl -z-10" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Hero Left Content */}
          <div className="lg:col-span-7 space-y-6 sm:space-y-8 text-center lg:text-left">
            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full border border-blue-500/20 bg-blue-500/10 text-xs font-bold text-blue-600 dark:text-blue-400 select-none mx-auto lg:mx-0"
            >
              <FileCheck size={14} className="animate-bounce text-emerald-500" />
              <span>100% Approved Cover sheets & Formatting Standards</span>
            </motion.div>

            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight leading-[1.1] text-slate-900 dark:text-white"
            >
              Find IGNOU{' '}
              <span className="bg-clip-text text-transparent bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400 dark:from-blue-400 dark:to-sky-300">
                Project Guides
              </span>
              , Synopsis & Study Resources
            </motion.h1>

            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="text-sm sm:text-base text-slate-500 dark:text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed"
            >
              Accelerate your academic projects with premium reference manuals, approved synopsis drafts, editable report documents, and fully documented source code tailored for BCA, MCA, MBA, and other course modules.
            </motion.p>

            {/* Interactive Internal Search / CTA Container */}
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4"
            >
              <button
                onClick={() => onNavigate('projects')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/25 active:scale-95 transition-all flex items-center justify-center gap-2 group cursor-pointer"
              >
                <Compass size={18} className="group-hover:rotate-45 transition-transform" />
                Explore Project Catalog
              </button>

              <button
                onClick={() => onNavigate('copilot')}
                className="w-full sm:w-auto px-6 py-3.5 rounded-2xl text-sm font-bold border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-900 active:scale-95 transition-all flex items-center justify-center gap-2 cursor-pointer"
              >
                <Cpu size={18} className="text-blue-500" />
                Generate AI Synopsis
              </button>
            </motion.div>

            {/* Micro search recommendation */}
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6 }}
              className="text-xs text-slate-400 dark:text-slate-500"
            >
              Popular: <span className="underline cursor-pointer hover:text-blue-500 font-semibold" onClick={() => onNavigate('projects')}>MCSP-232</span> • <span className="underline cursor-pointer hover:text-blue-500 font-semibold" onClick={() => onNavigate('projects')}>BCSP-064</span> • <span className="underline cursor-pointer hover:text-blue-500 font-semibold" onClick={() => onNavigate('projects')}>MMPP-001</span>
            </motion.p>
          </div>

          {/* Hero Right Visual Column */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, rotate: -2 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Ambient Back Glow */}
            <div className="absolute inset-0 bg-gradient-to-tr from-blue-500/10 to-sky-500/5 rounded-3xl blur-2xl -z-10" />

            {/* Custom Visual Illustration Card */}
            <div className={`p-6 rounded-3xl border shadow-2xl transition-colors relative ${
              isDarkMode ? 'bg-slate-900/60 border-slate-800' : 'bg-white border-slate-100/90'
            }`}>
              <div className="flex items-center justify-between border-b pb-4 mb-4 border-slate-100 dark:border-slate-800/80">
                <div className="flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-red-400" />
                  <div className="h-3 w-3 rounded-full bg-yellow-400" />
                  <div className="h-3 w-3 rounded-full bg-green-400" />
                </div>
                <span className="text-[10px] font-mono text-slate-400">approved_synopsis_spec.json</span>
              </div>

              {/* Graphical Student Status Grid */}
              <div className="space-y-4">
                <div className="flex items-center gap-3 p-3 rounded-xl bg-blue-50 dark:bg-blue-950/30 border border-blue-100/60 dark:border-blue-900/20">
                  <div className="h-8 w-8 rounded-lg bg-blue-500 text-white flex items-center justify-center">
                    <FileCheck size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Synopsis Evaluator Checklist</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate">Objectives, ERDs, DFDs fully verified</p>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-400">
                    99% OK
                  </span>
                </div>

                <div className="flex items-center gap-3 p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-100/60 dark:border-indigo-900/20">
                  <div className="h-8 w-8 rounded-lg bg-indigo-500 text-white flex items-center justify-center">
                    <Cpu size={18} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-xs font-bold text-slate-700 dark:text-slate-200">Source Code Repository</p>
                    <p className="text-[10px] text-slate-400 dark:text-slate-500 truncate">Clean MVC architecture in React / .NET</p>
                  </div>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-100 text-indigo-800 dark:bg-indigo-950 dark:text-indigo-400">
                    Compiled
                  </span>
                </div>

                {/* Simulated Chart/Analytics Bars */}
                <div className="space-y-2 p-3 border border-slate-100 dark:border-slate-800/80 rounded-xl bg-slate-50/50 dark:bg-slate-900/40">
                  <div className="flex justify-between items-center text-[10px] font-bold text-slate-400">
                    <span>VIVA-VOCE PREPARATION STATUS</span>
                    <span>95% READY</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-200 dark:bg-slate-800 overflow-hidden">
                    <div className="h-full bg-gradient-to-r from-blue-500 to-sky-400 rounded-full" style={{ width: '95%' }} />
                  </div>
                </div>

                {/* Disclaimer Alert */}
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-[10px] text-amber-700 dark:text-amber-300 leading-relaxed">
                  ⚠️ <strong>Academic Integrity:</strong> Downloaded reference synopses are guides. Personalize them to your local findings prior to evaluator submission.
                </div>
              </div>
            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
