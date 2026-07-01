import React, { useState, useEffect } from 'react';
import { Send, MapPin, Mail, Phone, Calendar, ShieldCheck, HelpCircle, CheckCircle2 } from 'lucide-react';
import { FAQS } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface ContactAboutPrivacyProps {
  view: 'contact' | 'about' | 'privacy' | 'terms';
  isDarkMode: boolean;
}

export default function ContactAboutPrivacy({ view, isDarkMode }: ContactAboutPrivacyProps) {
  const [activeFaq, setActiveFaq] = useState<string | null>('faq-1');
  const [contactName, setContactName] = useState('');
  const [contactEmail, setContactEmail] = useState('');
  const [contactSubject, setContactSubject] = useState('');
  const [contactMessage, setContactMessage] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitSuccess, setSubmitSuccess] = useState(false);

  useEffect(() => {
    // Scroll to top when page changes
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setSubmitSuccess(false);
  }, [view]);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setSubmitSuccess(true);
      setContactName('');
      setContactEmail('');
      setContactSubject('');
      setContactMessage('');
    }, 1500);
  };

  const toggleFaq = (id: string) => {
    if (activeFaq === id) {
      setActiveFaq(null);
    } else {
      setActiveFaq(id);
    }
  };

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* ========================================================= */}
        {/* CONTACT PAGE */}
        {/* ========================================================= */}
        {view === 'contact' && (
          <div className="space-y-12">
            
            {/* Header banner */}
            <div className="text-center space-y-3">
              <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                Get Expert Project Guidance
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 max-w-xl mx-auto">
                Need extra support installing code libraries or selecting dynamic synopsis topics? Reach out to our study advisors for instant guidance.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
              
              {/* Form panel */}
              <div className={`md:col-span-7 p-6 rounded-2xl border shadow-xl transition-all ${
                isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
              }`}>
                <h2 className="text-sm font-black uppercase tracking-wider text-slate-400 mb-4">Send a Guidance Inquiry</h2>
                
                <AnimatePresence mode="wait">
                  {submitSuccess ? (
                    <motion.div 
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0 }}
                      className="text-center py-8 space-y-4"
                    >
                      <div className="inline-flex items-center justify-center p-3 rounded-full bg-emerald-500/10 text-emerald-500 mb-1">
                        <CheckCircle2 size={36} className="stroke-[2.5]" />
                      </div>
                      <h3 className="font-extrabold text-slate-900 dark:text-white">Inquiry Transmitted Successfully</h3>
                      <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
                        Thank you! An IGNOU study coordinator has received your message and will email you inside 24 hours.
                      </p>
                      <button
                        onClick={() => setSubmitSuccess(false)}
                        className="px-4 py-2 bg-blue-600 text-white rounded-xl text-xs font-bold hover:bg-blue-700 active:scale-95 transition-all"
                      >
                        Send Another message
                      </button>
                    </motion.div>
                  ) : (
                    <form onSubmit={handleContactSubmit} className="space-y-4">
                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wide text-slate-400 mb-1">Your Name</label>
                        <input
                          type="text"
                          required
                          value={contactName}
                          onChange={(e) => setContactName(e.target.value)}
                          placeholder="Aakash Yadav"
                          className={`w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wide text-slate-400 mb-1">Email Address</label>
                        <input
                          type="email"
                          required
                          value={contactEmail}
                          onChange={(e) => setContactEmail(e.target.value)}
                          placeholder="name@gmail.com"
                          className={`w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wide text-slate-400 mb-1">Syllabus / Inquiry Topic</label>
                        <input
                          type="text"
                          required
                          value={contactSubject}
                          onChange={(e) => setContactSubject(e.target.value)}
                          placeholder="e.g. MCSP-232 IoT Database Error"
                          className={`w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        />
                      </div>

                      <div>
                        <label className="block text-[10px] font-bold uppercase tracking-wide text-slate-400 mb-1">Detailed Message</label>
                        <textarea
                          required
                          rows={4}
                          value={contactMessage}
                          onChange={(e) => setContactMessage(e.target.value)}
                          placeholder="How can we help your synopsis or report submission?"
                          className={`w-full px-3.5 py-2 text-xs rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                            isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-100' : 'bg-slate-50 border-slate-200 text-slate-800'
                          }`}
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={isSubmitting}
                        className="w-full py-3 bg-blue-600 hover:bg-blue-700 text-white rounded-xl text-xs font-bold active:scale-95 transition-all flex items-center justify-center gap-1.5 disabled:opacity-50 cursor-pointer"
                      >
                        <Send size={14} />
                        {isSubmitting ? 'Transmitting inquiry...' : 'Send Message'}
                      </button>
                    </form>
                  )}
                </AnimatePresence>
              </div>

              {/* Information Cards */}
              <div className="md:col-span-5 space-y-4">
                <div className={`p-5 rounded-2xl border ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
                  <h3 className="text-xs font-bold uppercase text-slate-400 mb-3">Support Desks</h3>
                  <div className="space-y-4 text-xs font-semibold">
                    <div className="flex items-start gap-3">
                      <Mail size={16} className="text-blue-500 mt-0.5" />
                      <div>
                        <p className="text-slate-400">Email Support</p>
                        <p className="text-slate-800 dark:text-slate-200 mt-0.5 font-bold">support@ignouprojecthub.com</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <Phone size={16} className="text-blue-500 mt-0.5" />
                      <div>
                        <p className="text-slate-400">Business Hours Hotline</p>
                        <p className="text-slate-800 dark:text-slate-200 mt-0.5 font-bold">+91 98765 43210</p>
                      </div>
                    </div>
                    <div className="flex items-start gap-3">
                      <MapPin size={16} className="text-blue-500 mt-0.5" />
                      <div>
                        <p className="text-slate-400">Advisor Hub Office</p>
                        <p className="text-slate-800 dark:text-slate-200 mt-0.5 leading-relaxed">
                          Sector 62, Academic Block III, Noida, UP - 201301
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="p-4 bg-blue-500/5 rounded-2xl border border-blue-500/10 text-[11px] text-blue-600 dark:text-blue-400 leading-relaxed">
                  <strong>Academic Disclaimer Notice:</strong> Support advisors provide template explanations and reference guidance. We cannot write files from scratch on your behalf or submit portals under our credentials.
                </div>
              </div>

            </div>

            {/* Comprehensive FAQs section */}
            <div className="space-y-6 pt-12 border-t border-slate-100 dark:border-slate-950">
              <div className="text-center space-y-1">
                <h2 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-white">Frequently Asked Questions</h2>
                <p className="text-xs text-slate-400">Standard guidance policies regarding syllabus guidelines.</p>
              </div>

              <div className="space-y-3.5">
                {FAQS.map((faq) => (
                  <div
                    key={faq.id}
                    className={`rounded-2xl border overflow-hidden transition-colors ${
                      isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-100'
                    }`}
                  >
                    <button
                      onClick={() => toggleFaq(faq.id)}
                      className="w-full px-5 py-4 text-left flex items-center justify-between text-xs sm:text-sm font-bold text-slate-800 dark:text-slate-100 hover:opacity-90 cursor-pointer"
                    >
                      <span className="flex items-center gap-2">
                        <HelpCircle size={16} className="text-blue-500" />
                        {faq.question}
                      </span>
                      <span>{activeFaq === faq.id ? '−' : '+'}</span>
                    </button>

                    {activeFaq === faq.id && (
                      <div className="px-5 pb-5 pt-1 text-xs text-slate-500 dark:text-slate-400 leading-relaxed border-t border-slate-50 dark:border-slate-900 font-medium">
                        {faq.answer}
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>

          </div>
        )}

        {/* ========================================================= */}
        {/* ABOUT PAGE */}
        {/* ========================================================= */}
        {view === 'about' && (
          <div className="space-y-8">
            <div className="text-center space-y-3">
              <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
                Empowering Academic Excellence
              </h1>
              <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 max-w-xl mx-auto">
                Discover the story and core philosophies guiding the IGNOU Project Hub platform.
              </p>
            </div>

            {/* Core story text */}
            <div className={`p-6 sm:p-8 rounded-2xl border space-y-4 text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-relaxed font-medium ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-100'
            }`}>
              <h2 className="text-base font-extrabold text-slate-800 dark:text-slate-200">Our Mission</h2>
              <p>
                IGNOU Project Hub was established by a collaborative circle of distance-education alumni and technology engineers. Distance learners often face unique hurdles: lack of synchronous physical classes, isolated programming feedback loop challenges, and confusing document formatting rules.
              </p>
              <p>
                We serve students by delivering <strong>comprehensive structure reference maps</strong>. Our templates contain approved academic standards—including complete objectives declarations, entity diagrams, software environments, and structured viva answers.
              </p>
              <p>
                By studying our guides, students quickly acquire the technical vocabulary and structural frameworks required to confidently present their final work to academic evaluation panels.
              </p>
            </div>

            {/* Core Values grids */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className={`p-5 rounded-xl border text-center ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
                <Calendar className="mx-auto text-blue-500 mb-3" size={24} />
                <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-1.5">Weekly Updates</h3>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium leading-relaxed">
                  Our databases are constantly synchronized with current regional study-center rules.
                </p>
              </div>

              <div className={`p-5 rounded-xl border text-center ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
                <ShieldCheck className="mx-auto text-blue-500 mb-3" size={24} />
                <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-1.5">Compliance Checks</h3>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium leading-relaxed">
                  Every guide outline is audited against approved synopsis cover sheet formats.
                </p>
              </div>

              <div className={`p-5 rounded-xl border text-center ${isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'}`}>
                <HelpCircle className="mx-auto text-blue-500 mb-3" size={24} />
                <h3 className="text-xs font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider mb-1.5">Viva Preparations</h3>
                <p className="text-[11px] text-slate-400 dark:text-slate-500 font-medium leading-relaxed">
                  We supply expected presentation slides and mock defensive questions.
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* PRIVACY POLICY PAGE */}
        {/* ========================================================= */}
        {view === 'privacy' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Privacy & Refund Guidelines</h1>
            
            <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-100'
            }`}>
              <div className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">1. Data Storage & Usage</h2>
                <p>
                  We store student metadata (Full Name, email address, enrollment numbers, and study centers) strictly to generate personalized cover page templates and deliver file download links. Your credentials are never shared with academic regulators or third-party lists.
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">2. Refund & Topic Substitution Guarantee</h2>
                <p>
                  Because our digital files are delivered instantly as editable documents (.docx/MS Word format), we do not offer generic monetary refunds. However, we provide an absolute **Topic Substitution Guarantee**: If your study center evaluator rejects your synopsis topic or demands a scope change, contact our advisor hotline with the evaluator's remarks, and we will substitute an alternative reference catalog of equal value entirely for free.
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">3. Cookie & Session settings</h2>
                <p>
                  We utilize client-side cookie caches and local storage states strictly to preserve shopping cart inclusions, logged-in student indicators, and selected visual color settings (Dark vs Light theme parameters).
                </p>
              </div>
            </div>
          </div>
        )}

        {/* ========================================================= */}
        {/* TERMS & CONDITIONS PAGE */}
        {/* ========================================================= */}
        {view === 'terms' && (
          <div className="space-y-6">
            <h1 className="text-2xl font-black text-slate-900 dark:text-white tracking-tight">Academic Terms & Integrity</h1>
            
            <div className={`p-6 sm:p-8 rounded-2xl border space-y-6 text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium ${
              isDarkMode ? 'bg-slate-900/40 border-slate-800' : 'bg-white border-slate-100'
            }`}>
              <div className="space-y-2">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">1. Authorized Usage</h2>
                <p>
                  IGNOU Project Hub delivers study reference materials, software guides, survey calculation sheets, and dissertation layout files. Students are authorized to read, customize, and edit these files to align with their localized environments.
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">2. Academic Integrity Disclaimer</h2>
                <p>
                  <strong>CRITICAL WARNING:</strong> IGNOU maintains highly strict evaluation regulations concerning plagiarism and direct document copying. Submitting downloaded reference materials verbatim without customization is highly prohibited and can result in project rejections or disciplinary investigations. Students are solely responsible for adding their own research, personalizing parameters, executing code on local systems, and defending their work at final viva panels.
                </p>
              </div>

              <div className="space-y-2 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                <h2 className="text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-100">3. Affiliation Limitation</h2>
                <p>
                  This portal is an independent academic service designed for student reference. It is NOT affiliated with, authorized, endorsed, or officially sponsored by Indira Gandhi National Open University (IGNOU) or any state education authorities.
                </p>
              </div>
            </div>
          </div>
        )}

      </div>
    </div>
  );
}
