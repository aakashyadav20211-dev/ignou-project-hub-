import { GraduationCap, Mail, Phone, Clock, AlertTriangle, MessageSquare } from 'lucide-react';

interface FooterProps {
  onNavigate: (view: string, extraParams?: any) => void;
  isDarkMode: boolean;
}

export default function Footer({ onNavigate, isDarkMode }: FooterProps) {
  return (
    <footer className={`border-t transition-colors ${
      isDarkMode 
        ? 'bg-slate-950 border-slate-900 text-slate-300' 
        : 'bg-slate-900 border-slate-850 text-slate-200'
    }`}>
      {/* Top Footer Grid */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Column 1: Brand & About */}
          <div className="md:col-span-4 space-y-4">
            <div className="flex items-center gap-2 cursor-pointer select-none" onClick={() => onNavigate('home')}>
              <div className="h-9 w-9 rounded-lg bg-blue-600 flex items-center justify-center text-white">
                <GraduationCap size={18} />
              </div>
              <span className="text-base font-bold text-white tracking-tight">
                IGNOU Project Hub
              </span>
            </div>
            
            <p className="text-xs text-slate-400 leading-relaxed font-medium">
              We provide premium, editable, and meticulously formatted reference materials, including synopsis proposals, final reports, Excel survey datasets, and source code files designed to simplify distance learning challenges.
            </p>

            <div className="flex items-center gap-3 pt-2">
              {/* Custom micro social icons */}
              <span className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer transition-colors" title="Facebook">FB</span>
              <span className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer transition-colors" title="Twitter">TW</span>
              <span className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer transition-colors" title="Telegram">TG</span>
              <span className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white cursor-pointer transition-colors" title="YouTube">YT</span>
            </div>
          </div>

          {/* Column 2: Navigation Links */}
          <div className="md:col-span-2 space-y-3 text-xs font-bold">
            <p className="uppercase tracking-wider text-slate-400 text-[10px]">Resource Hub</p>
            <div className="flex flex-col gap-2 font-medium text-slate-400">
              <button onClick={() => onNavigate('projects')} className="text-left hover:text-white transition-colors">Project Catalog</button>
              <button onClick={() => onNavigate('copilot')} className="text-left hover:text-white transition-colors flex items-center gap-1 text-blue-400 font-semibold">
                <span className="h-1 w-1 bg-blue-400 rounded-full animate-ping" /> AI Synopsis Builder
              </button>
              <button onClick={() => onNavigate('about')} className="text-left hover:text-white transition-colors">Our Mission</button>
              <button onClick={() => onNavigate('contact')} className="text-left hover:text-white transition-colors">Inquire/Support</button>
            </div>
          </div>

          {/* Column 3: Legal Policy Links */}
          <div className="md:col-span-2 space-y-3 text-xs font-bold">
            <p className="uppercase tracking-wider text-slate-400 text-[10px]">Policy & Terms</p>
            <div className="flex flex-col gap-2 font-medium text-slate-400">
              <button onClick={() => onNavigate('privacy')} className="text-left hover:text-white transition-colors">Privacy Policy</button>
              <button onClick={() => onNavigate('terms')} className="text-left hover:text-white transition-colors">Terms of Service</button>
              <button onClick={() => onNavigate('privacy')} className="text-left hover:text-white transition-colors">Refund & Substitution</button>
              <button onClick={() => onNavigate('terms')} className="text-left hover:text-white transition-colors">Submission Disclaimer</button>
            </div>
          </div>

          {/* Column 4: Quick Contact brief */}
          <div className="md:col-span-4 space-y-4 text-xs font-medium">
            <p className="uppercase tracking-wider text-slate-400 text-[10px] font-bold">Support Desk</p>
            <div className="space-y-2 text-slate-400">
              <div className="flex items-center gap-2">
                <Mail size={14} className="text-blue-500 flex-shrink-0" />
                <span>support@ignouprojecthub.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone size={14} className="text-blue-500 flex-shrink-0" />
                <span>+91 98765 43210</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock size={14} className="text-blue-500 flex-shrink-0" />
                <span>Mon - Sat (10:00 AM - 6:00 PM IST)</span>
              </div>
            </div>
          </div>

        </div>

        {/* Academic integrity alert box */}
        <div className="mt-12 p-4 rounded-xl bg-slate-800 text-slate-400 flex items-start gap-3 border border-slate-750">
          <AlertTriangle size={18} className="text-amber-500 flex-shrink-0 mt-0.5" />
          <div className="text-[10px] sm:text-xs leading-relaxed font-medium">
            <strong>Evaluator Disclaimer:</strong> IGNOU Project Hub provides reference and study guidelines. We strictly forbid submitting our custom documents verbatim to Indira Gandhi National Open University study portals without personalized research, local case data adaptations, and system configuration edits. We are an independent academic entity with no direct sponsorship or official affiliation with IGNOU.
          </div>
        </div>

        {/* Bottom Bar: Copyright & Terms */}
        <div className="mt-12 pt-6 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] sm:text-xs text-slate-500 font-medium">
          <span>© {new Date().getFullYear()} IGNOU Project Hub. All rights reserved globally.</span>
          <div className="flex items-center gap-4">
            <button onClick={() => onNavigate('privacy')} className="hover:text-slate-400 transition-colors">Privacy</button>
            <button onClick={() => onNavigate('terms')} className="hover:text-slate-400 transition-colors">Terms</button>
            <button onClick={() => onNavigate('terms')} className="hover:text-slate-400 transition-colors">Disclaimer</button>
          </div>
        </div>

      </div>
    </footer>
  );
}
