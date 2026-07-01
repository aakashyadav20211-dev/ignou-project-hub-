import React, { useState, useEffect } from 'react';
import { Project } from '../types';
import { X, ShieldCheck, Download, CreditCard, ArrowRight, CheckCircle2, FileText, Code, FileSpreadsheet } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface CheckoutModalProps {
  project: Project;
  isOpen: boolean;
  onClose: () => void;
  isDarkMode: boolean;
}

export default function CheckoutModal({ project, isOpen, onClose, isDarkMode }: CheckoutModalProps) {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [enrollmentNo, setEnrollmentNo] = useState('');
  const [studyCenterCode, setStudyCenterCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'upi' | 'card' | 'netbanking'>('upi');
  const [upiId, setUpiId] = useState('');
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setErrors({});
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleValidation = () => {
    const newErrors: Record<string, string> = {};
    if (!fullName.trim()) newErrors.fullName = 'Full Name is required';
    if (!email.trim() || !/\S+@\S+\.\S+/.test(email)) newErrors.email = 'Valid Email is required';
    if (!enrollmentNo.trim() || enrollmentNo.length < 9) newErrors.enrollmentNo = 'Enrollment Number must be at least 9 digits';
    if (!studyCenterCode.trim()) newErrors.studyCenterCode = 'Study Center Code is required';
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleNextStep = () => {
    if (handleValidation()) {
      if (project.isFree) {
        // Skip payment step for free items
        simulateDownload();
      } else {
        setStep(2);
      }
    }
  };

  const simulateDownload = () => {
    setLoading(true);
    setStep(3);
    setTimeout(() => {
      setLoading(false);
    }, 2000);
  };

  const handlePaymentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (paymentMethod === 'upi' && !upiId.trim()) {
      setErrors({ upiId: 'UPI ID is required (e.g. name@okaxis)' });
      return;
    }
    simulateDownload();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm cursor-pointer" 
        onClick={onClose}
      />

      {/* Modal Card */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 20 }}
        transition={{ duration: 0.2 }}
        className={`relative w-full max-w-lg overflow-hidden rounded-2xl border shadow-2xl transition-colors duration-300 ${
          isDarkMode 
            ? 'bg-slate-900 border-slate-800 text-slate-100' 
            : 'bg-white border-slate-100 text-slate-800'
        }`}
      >
        {/* Banner */}
        <div className="h-2 bg-gradient-to-r from-blue-600 via-blue-500 to-sky-400" />

        {/* Close Button */}
        <button 
          onClick={onClose}
          className={`absolute top-4 right-4 p-2 rounded-full hover:bg-opacity-10 transition-all ${
            isDarkMode ? 'hover:bg-white text-slate-400 hover:text-slate-200' : 'hover:bg-slate-900 text-slate-500 hover:text-slate-700'
          }`}
          aria-label="Close modal"
        >
          <X size={18} />
        </button>

        {/* Header */}
        <div className="px-6 pt-6 pb-4">
          <span className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-semibold ${
            project.isPremium 
              ? 'bg-blue-100 text-blue-800 dark:bg-blue-900/50 dark:text-blue-300' 
              : 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300'
          }`}>
            {project.isPremium ? 'Premium Reference' : 'Free Sample'}
          </span>
          <h2 className="text-xl font-bold mt-2 pr-8 leading-snug">
            {project.isFree ? 'Download Reference Material' : 'Unlock Project Guide'}
          </h2>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 truncate">
            {project.subjectCode} • {project.title}
          </p>

          {/* Stepper Status Indicator */}
          {!project.isFree && step < 3 && (
            <div className="flex items-center gap-2 mt-4">
              <div className={`h-1.5 rounded-full flex-1 transition-all ${step >= 1 ? 'bg-blue-500' : 'bg-slate-200 dark:bg-slate-800'}`} />
              <div className={`h-1.5 rounded-full flex-1 transition-all ${step >= 2 ? 'bg-blue-500' : 'bg-slate-200 dark:bg-slate-800'}`} />
            </div>
          )}
        </div>

        {/* Scrollable Content Container */}
        <div className="px-6 pb-6 overflow-y-auto max-h-[70vh]">
          {/* STEP 1: Student Personalization */}
          {step === 1 && (
            <div className="space-y-4">
              <div className="bg-blue-50 dark:bg-blue-950/40 p-3.5 rounded-xl border border-blue-100/50 dark:border-blue-900/30 text-xs text-blue-700 dark:text-blue-300 leading-relaxed">
                <strong>Disclaimer & Guide Formatting:</strong> Enter your real IGNOU details below. These are dynamically compiled into your customizable guide cover sheets (such as Annexure A Certificate & Certificate of Originality).
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Full Name (As registered in IGNOU)
                </label>
                <input 
                  type="text" 
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="e.g. Aakash Yadav"
                  className={`w-full px-3.5 py-2 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isDarkMode 
                      ? 'bg-slate-800/80 border-slate-700 text-slate-100 placeholder-slate-500' 
                      : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                  }`}
                />
                {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                  Email Address (For delivering copies)
                </label>
                <input 
                  type="email" 
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="name@gmail.com"
                  className={`w-full px-3.5 py-2 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                    isDarkMode 
                      ? 'bg-slate-800/80 border-slate-700 text-slate-100 placeholder-slate-500' 
                      : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                  }`}
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Enrollment No
                  </label>
                  <input 
                    type="text" 
                    value={enrollmentNo}
                    onChange={(e) => setEnrollmentNo(e.target.value)}
                    placeholder="e.g. 210123456"
                    className={`w-full px-3.5 py-2 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isDarkMode 
                        ? 'bg-slate-800/80 border-slate-700 text-slate-100 placeholder-slate-500' 
                        : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                    }`}
                  />
                  {errors.enrollmentNo && <p className="text-red-500 text-xs mt-1">{errors.enrollmentNo}</p>}
                </div>

                <div>
                  <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-1.5">
                    Study Center Code
                  </label>
                  <input 
                    type="text" 
                    value={studyCenterCode}
                    onChange={(e) => setStudyCenterCode(e.target.value)}
                    placeholder="e.g. 0710 (Delhi-1)"
                    className={`w-full px-3.5 py-2 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isDarkMode 
                        ? 'bg-slate-800/80 border-slate-700 text-slate-100 placeholder-slate-500' 
                        : 'bg-slate-50 border-slate-200 text-slate-800 placeholder-slate-400'
                    }`}
                  />
                  {errors.studyCenterCode && <p className="text-red-500 text-xs mt-1">{errors.studyCenterCode}</p>}
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <div>
                  <p className="text-xs text-slate-400 dark:text-slate-500">Order Total</p>
                  <p className="text-lg font-extrabold text-blue-600 dark:text-blue-400">
                    {project.isFree ? 'FREE' : `₹${project.price}`}
                  </p>
                </div>

                <button 
                  onClick={handleNextStep}
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all shadow-md shadow-blue-500/20"
                >
                  {project.isFree ? 'Download Free Reference' : 'Continue to Payment'}
                  <ArrowRight size={16} />
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Secure Payment Simulation */}
          {step === 2 && !project.isFree && (
            <form onSubmit={handlePaymentSubmit} className="space-y-4">
              <div className={`p-4 rounded-xl border ${isDarkMode ? 'bg-slate-800/50 border-slate-700' : 'bg-slate-50 border-slate-200'}`}>
                <div className="flex justify-between items-center text-xs mb-2 pb-2 border-b border-dashed border-slate-200 dark:border-slate-700">
                  <span className="text-slate-500">Item: {project.subjectCode} Synopsis & Report</span>
                  <span className="font-semibold text-slate-800 dark:text-slate-200">₹{project.price}</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-500">Fast Delivery Charge</span>
                  <span className="text-emerald-500 font-semibold">FREE</span>
                </div>
                <div className="flex justify-between items-center text-sm font-bold mt-2 pt-2 border-t border-slate-200 dark:border-slate-700">
                  <span>Grand Total</span>
                  <span className="text-blue-600 dark:text-blue-400">₹{project.price}</span>
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-slate-400 mb-2">
                  Select Secure Payment Method
                </label>
                <div className="grid grid-cols-3 gap-2.5">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('upi')}
                    className={`p-3 rounded-xl border text-center flex flex-col items-center justify-center gap-1.5 active:scale-95 transition-all ${
                      paymentMethod === 'upi'
                        ? 'border-blue-500 bg-blue-500/10 text-blue-500 font-semibold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="text-xs tracking-wide">UPI Apps</span>
                    <span className="text-[10px] opacity-60">GPay, PhonePe</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-3 rounded-xl border text-center flex flex-col items-center justify-center gap-1.5 active:scale-95 transition-all ${
                      paymentMethod === 'card'
                        ? 'border-blue-500 bg-blue-500/10 text-blue-500 font-semibold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <CreditCard size={18} />
                    <span className="text-xs">Debit/Credit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('netbanking')}
                    className={`p-3 rounded-xl border text-center flex flex-col items-center justify-center gap-1.5 active:scale-95 transition-all ${
                      paymentMethod === 'netbanking'
                        ? 'border-blue-500 bg-blue-500/10 text-blue-500 font-semibold'
                        : 'border-slate-200 dark:border-slate-700 text-slate-500 hover:bg-slate-100 dark:hover:bg-slate-800'
                    }`}
                  >
                    <span className="text-xs">Net Banking</span>
                    <span className="text-[10px] opacity-60">SBI, HDFC, ICICI</span>
                  </button>
                </div>
              </div>

              {paymentMethod === 'upi' && (
                <div className="space-y-1.5">
                  <label className="block text-xs font-semibold text-slate-500 dark:text-slate-400">
                    UPI ID / VPA
                  </label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="e.g. mobileNumber@upi"
                    className={`w-full px-3.5 py-2 rounded-xl text-sm border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                      isDarkMode 
                        ? 'bg-slate-800/80 border-slate-700 text-slate-100' 
                        : 'bg-slate-50 border-slate-200 text-slate-800'
                    }`}
                  />
                  {errors.upiId && <p className="text-red-500 text-xs">{errors.upiId}</p>}
                </div>
              )}

              {paymentMethod === 'card' && (
                <div className="space-y-2.5 p-3.5 border border-slate-100 dark:border-slate-800 rounded-xl bg-slate-50/50 dark:bg-slate-900/50">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Card Number</label>
                    <input type="text" placeholder="4111 2222 3333 4444" disabled className="w-full text-xs p-2 rounded border bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1" />
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">Expiry</label>
                      <input type="text" placeholder="12/28" disabled className="w-full text-xs p-2 rounded border bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1" />
                    </div>
                    <div>
                      <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-wide">CVV</label>
                      <input type="password" placeholder="***" disabled className="w-full text-xs p-2 rounded border bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 mt-1" />
                    </div>
                  </div>
                  <p className="text-[10px] text-slate-400 text-center">Simulator mode: Click "Complete Secure Payment" directly.</p>
                </div>
              )}

              {paymentMethod === 'netbanking' && (
                <p className="text-xs text-slate-500 italic p-2 bg-slate-100 dark:bg-slate-800 rounded-xl text-center">
                  Direct routing simulation to popular Indian Banks is active.
                </p>
              )}

              <div className="pt-4 border-t border-slate-100 dark:border-slate-800 flex items-center justify-between">
                <button
                  type="button"
                  onClick={() => setStep(1)}
                  className="text-xs font-semibold text-slate-500 hover:text-slate-700 dark:hover:text-slate-300"
                >
                  Back
                </button>

                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-5 py-2.5 rounded-xl text-sm font-semibold bg-blue-600 text-white hover:bg-blue-700 active:scale-95 transition-all shadow-md shadow-blue-500/20"
                >
                  <ShieldCheck size={16} />
                  Complete Secure Payment
                </button>
              </div>
            </form>
          )}

          {/* STEP 3: Simulated Downloads & Generation */}
          {step === 3 && (
            <div className="text-center py-6 space-y-4">
              <AnimatePresence mode="wait">
                {loading ? (
                  <motion.div 
                    key="compiling"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0 }}
                    className="flex flex-col items-center justify-center space-y-3"
                  >
                    <div className="relative flex items-center justify-center">
                      <div className="h-14 w-14 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-spin" />
                      <FileText size={22} className="absolute text-blue-500 animate-pulse" />
                    </div>
                    <h3 className="font-semibold text-md">Personalizing Your Reference Guide...</h3>
                    <p className="text-xs text-slate-400 max-w-xs mx-auto leading-relaxed">
                      Injecting <strong>{fullName}</strong>, Enrollment <strong>{enrollmentNo}</strong>, and Study Center <strong>{studyCenterCode}</strong> into editable templates.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div 
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-4"
                  >
                    <div className="inline-flex items-center justify-center p-3 rounded-full bg-emerald-500/10 text-emerald-500 mb-1">
                      <CheckCircle2 size={40} className="stroke-[2.5]" />
                    </div>
                    <h3 className="text-lg font-bold text-emerald-500">Compilation Successful!</h3>
                    <p className="text-xs text-slate-500 dark:text-slate-400 max-w-sm mx-auto leading-relaxed">
                      Your customized guides are ready! We have compiled your personal study sheet containing pre-filled cover sheets and certificate of originality layout.
                    </p>

                    {/* Download Hub */}
                    <div className="space-y-2.5 text-left border border-slate-100 dark:border-slate-800 p-3 rounded-xl bg-slate-50/50 dark:bg-slate-900/30">
                      <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400 mb-1">Download Center</p>
                      
                      {/* Document Download Link */}
                      <a 
                        href={`data:text/plain;charset=utf-8,${encodeURIComponent(
                          `============================================================\n` +
                          `IGNOU PROJECT HUB - CUSTOMIZED STUDENT REPORT BUNDLE\n` +
                          `============================================================\n\n` +
                          `STUDENT METADATA:\n` +
                          `------------------------------------------------------------\n` +
                          `Full Name: ${fullName}\n` +
                          `Enrollment Number: ${enrollmentNo}\n` +
                          `Study Center Code: ${studyCenterCode}\n` +
                          `Course Code: ${project.courseCode}\n` +
                          `Subject Code: ${project.subjectCode}\n` +
                          `Compilation Date: ${new Date().toLocaleDateString()}\n\n` +
                          `INCLUDED FILES:\n` +
                          `1. Certificate of Originality (Custom pre-filled Word format)\n` +
                          `2. Approved Project Synopsis Draft (${project.synopsisPages} Pages MS Word)\n` +
                          `3. Final Project Dissertation Thesis Draft (${project.projectReportPages} Pages MS Word)\n` +
                          `4. Setup instructions and viva prep guide\n` +
                          `${project.hasSourceCode ? '5. Codebase directory with configuration parameters\n' : ''}\n` +
                          `------------------------------------------------------------\n` +
                          `DISCLAIMER (IMPORTANT):\n` +
                          `This project has been compiled for your educational academic reference.\n` +
                          `You must study and adapt the code/report to your own environment,\n` +
                          `personalize the case studies, and complete your own final evaluation before submitting.\n` +
                          `Do NOT copy-paste direct segments into your final evaluator submission.\n` +
                          `============================================================`
                        )}`}
                        download={`${project.subjectCode}_Custom_Project_Bundle.txt`}
                        className="flex items-center justify-between p-2.5 rounded-lg text-xs bg-blue-50 dark:bg-blue-950/40 border border-blue-100 dark:border-blue-900/30 text-blue-700 dark:text-blue-300 hover:opacity-90 active:scale-95 transition-all"
                      >
                        <span className="flex items-center gap-2 font-semibold">
                          <FileText size={16} />
                          {project.subjectCode}_Report_Editable.docx
                        </span>
                        <Download size={14} />
                      </a>

                      {project.hasSourceCode && (
                        <a 
                          href={`data:text/plain;charset=utf-8,${encodeURIComponent(
                            `# Source Code package for ${project.title}\n` +
                            `# Configured with patient/student database schemas\n\n` +
                            `// Database settings: localhost connection verified.\n` +
                            `// Loaded with pre-filled mock credentials for SQLite/MySQL.\n` +
                            `// See full instructions to run your local server.\n` +
                            `// Student Name: ${fullName}\n` +
                            `// Enrollment Number: ${enrollmentNo}\n`
                          )}`}
                          download={`${project.subjectCode}_Source_Code_Package.zip`}
                          className="flex items-center justify-between p-2.5 rounded-lg text-xs bg-indigo-50 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/30 text-indigo-700 dark:text-indigo-300 hover:opacity-90 active:scale-95 transition-all"
                        >
                          <span className="flex items-center gap-2 font-semibold">
                            <Code size={16} />
                            {project.subjectCode}_Source_Code.zip
                          </span>
                          <Download size={14} />
                        </a>
                      )}

                      {!project.hasSourceCode && (
                        <a 
                          href={`data:text/plain;charset=utf-8,${encodeURIComponent(
                            `# Survey response matrices compiled in MS Excel\n` +
                            `# Responses: 150 unique rural respondents with likert metrics.\n` +
                            `# Student Customization: ${fullName}\n`
                          )}`}
                          download={`${project.subjectCode}_Survey_Data.xlsx`}
                          className="flex items-center justify-between p-2.5 rounded-lg text-xs bg-amber-50 dark:bg-amber-950/40 border border-amber-100 dark:border-amber-900/30 text-amber-700 dark:text-amber-300 hover:opacity-90 active:scale-95 transition-all"
                        >
                          <span className="flex items-center gap-2 font-semibold">
                            <FileSpreadsheet size={16} />
                            {project.subjectCode}_Survey_Calculations.xlsx
                          </span>
                          <Download size={14} />
                        </a>
                      )}
                    </div>

                    <div className="pt-2">
                      <button 
                        onClick={onClose}
                        className="w-full py-2.5 rounded-xl text-sm font-semibold bg-slate-950 text-white dark:bg-white dark:text-slate-950 hover:opacity-90 active:scale-95 transition-all"
                      >
                        Back to Portal
                      </button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </motion.div>
    </div>
  );
}
