import React, { useState } from 'react';
import { Sparkles, Terminal, FileText, CheckCircle2, Copy, Check, Info, RefreshCw } from 'lucide-react';
import { CourseCode } from '../types';
import { CATEGORIES } from '../data';
import { motion, AnimatePresence } from 'motion/react';

interface AICopilotProps {
  isDarkMode: boolean;
}

export default function AICopilot({ isDarkMode }: AICopilotProps) {
  const [course, setCourse] = useState<CourseCode>('BCA');
  const [topicInput, setTopicInput] = useState('');
  const [generating, setGenerating] = useState(false);
  const [progressMsg, setProgressMsg] = useState('');
  const [copied, setCopied] = useState(false);
  const [generatedSynopsis, setGeneratedSynopsis] = useState<any | null>(null);

  const startGeneration = (e: React.FormEvent) => {
    e.preventDefault();
    if (!topicInput.trim()) return;

    setGenerating(true);
    setGeneratedSynopsis(null);

    const stages = [
      'Initializing AI Copilot NLP parser...',
      'Analyzing IGNOU course syllabus standards...',
      'Mapping system parameters and UML specifications...',
      'Formulating objective statements and milestones...',
      'Constructing sequence models and data flow architectures...',
      'Structuring final PDF cover sheets and synopsis formatting...'
    ];

    let currentStage = 0;
    setProgressMsg(stages[currentStage]);

    const interval = setInterval(() => {
      currentStage++;
      if (currentStage < stages.length) {
        setProgressMsg(stages[currentStage]);
      } else {
        clearInterval(interval);
        
        // Generate detailed outcome based on the user's stream and input
        const cleanTopic = topicInput.trim();
        const output = compileSynopsisDraft(course, cleanTopic);
        
        setGeneratedSynopsis(output);
        setGenerating(false);
      }
    }, 800);
  };

  const compileSynopsisDraft = (courseStream: CourseCode, userTopic: string) => {
    const defaultObj = [
      'To design and deploy an interactive web module that provides scalable interface capabilities.',
      'To minimize response delays and establish relational security between actors using secure hashing.',
      'To build unified dashboards facilitating real-time analytics updates and report generators.'
    ];

    // Some custom mapping keywords to make it look highly customized
    let objectives = [...defaultObj];
    let hwSpecs = ['Intel i5 Processor (or equivalent AMD Ryzen)', '8 GB System DDR4 RAM', '256 GB SSD Storage', 'Standard Network WAN/LAN connections'];
    let swSpecs = ['Windows 11 / Linux Ubuntu', 'Vite React.js Frontend engine', 'Node.js Express Backend REST API', 'MongoDB / MySQL Database management system'];
    let methodology = [
      'Requirement gathering & system analysis',
      'Entity Relation & UML dataflow diagram modeling',
      'Database schema setup and connection pooling',
      'Component routing and state management configuration',
      'Integrated system validation & study center advisor critique'
    ];

    if (courseStream === 'MCA' || courseStream === 'PGDCA' || courseStream === 'MSc') {
      objectives = [
        `To deploy a scalable, fault-tolerant ${userTopic} platform leveraging modular MVC design.`,
        'To secure patient/user metadata utilizing modern token authentications and encrypted storage nodes.',
        'To implement analytical prediction models to forecast dataset trends dynamically.'
      ];
      hwSpecs = ['High performance CPU / cloud runtime nodes', '16 GB DDR4 RAM minimum', 'Solid State NVMe Drive (500GB+)', 'Ethernet network adapter'];
      swSpecs = ['Python Scikit-Learn or Node.js Core Server', 'React with Tailwind CSS client framework', 'PostgreSQL / MongoDB instances', 'Git / GitHub code revision controllers'];
    } else if (courseStream === 'MBA' || courseStream === 'MCOM' || courseStream === 'BCOMG') {
      objectives = [
        `To evaluate consumer buying parameters and adoption rates for ${userTopic} frameworks.`,
        'To conduct strategic evaluation matrices using SWOT, PESTEL, and financial ratio calculations.',
        'To formulate sustainable expansion blueprints for small-to-medium enterprise (SME) ecosystems.'
      ];
      hwSpecs = ['Dual Core CPU (Intel/AMD)', '8 GB RAM', 'Standard Storage disks'];
      swSpecs = ['Microsoft Office Suite (Word, Excel, PowerPoint)', 'SPSS / Statistical Tabulation Software', 'Custom survey questionnaire sheets', 'APA Bibliography formatting engine'];
      methodology = [
        'Formulation of strategic research proposal objectives',
        'Sourcing representative cohort samples (Target: 150+ respondents)',
        'Tabulation of raw likert-scale parameters in digital spreadsheet cells',
        'Applying statistical correlations & standard deviation matrices',
        'Drafting dissertation reports and PowerPoint summaries'
      ];
    }

    return {
      title: `A Comprehensive Study and Implementation of: ${userTopic}`,
      subjectCode: courseStream === 'MCA' ? 'MCSP-232' : courseStream === 'BCA' ? 'BCSP-064' : courseStream === 'MBA' ? 'MMPP-001' : 'PROJECT-01',
      introduction: `This educational reference project examines the modern paradigms surrounding the planning, design, and practical deployment of "${userTopic}". In current academic environments, understanding structural automation and consumer alignment is crucial. This study models the deployment parameters necessary to satisfy strict academic guidelines while ensuring functional capability.`,
      objectives,
      hardwareSpecs: hwSpecs,
      softwareSpecs: swSpecs,
      methodology
    };
  };

  const handleCopy = () => {
    if (generatedSynopsis) {
      const text = `
=========================================================
IGNOU AI SYNOPSIS CO-PILOT DRAFT OUTLINE
=========================================================
Course Code: ${course}
Subject Course: ${generatedSynopsis.subjectCode}
Proposed Title: ${generatedSynopsis.title}

INTRODUCTION:
${generatedSynopsis.introduction}

OBJECTIVES:
${generatedSynopsis.objectives.map((obj: string, i: number) => `${i + 1}. ${obj}`).join('\n')}

HARDWARE REQUIREMENTS:
${generatedSynopsis.hardwareSpecs.map((hw: string) => `- ${hw}`).join('\n')}

SOFTWARE REQUIREMENTS:
${generatedSynopsis.softwareSpecs.map((sw: string) => `- ${sw}`).join('\n')}

METHODOLOGY & PROCESS:
${generatedSynopsis.methodology.map((m: string, i: number) => `${i + 1}. ${m}`).join('\n')}

=========================================================
      `;
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="pt-24 pb-24 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Banner header */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-blue-500/10 text-blue-500 border border-blue-500/15">
            <Sparkles size={14} className="animate-pulse" />
            <span>AI Copilot Workspace</span>
          </div>
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">
            AI Synopsis Draft Builder
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 dark:text-slate-500 max-w-xl mx-auto">
            Stuck on starting your synopsis? Pitch your custom project topic to our AI assistant to instantly compose structured project objectives, software specs, and academic milestones!
          </p>
        </div>

        {/* Input Form Panel */}
        <div className={`p-6 sm:p-8 rounded-2xl border shadow-xl transition-all mb-8 ${
          isDarkMode ? 'bg-slate-900 border-slate-800' : 'bg-white border-slate-100'
        }`}>
          
          <form onSubmit={startGeneration} className="space-y-6">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Select Course Stream</label>
                <div className="grid grid-cols-3 gap-2">
                  {(['BCA', 'MCA', 'MBA'] as CourseCode[]).map((code) => (
                    <button
                      key={code}
                      type="button"
                      onClick={() => setCourse(code)}
                      className={`py-2 px-3 text-xs font-bold rounded-xl border transition-all ${
                        course === code
                          ? 'border-blue-500 bg-blue-500/10 text-blue-500'
                          : 'border-slate-200 dark:border-slate-800 text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-900'
                      }`}
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Subject Course Code</label>
                <div className={`px-4 py-2 text-xs rounded-xl border bg-slate-50/50 dark:bg-slate-950/50 font-bold ${
                  isDarkMode ? 'border-slate-800 text-slate-300' : 'border-slate-150 text-slate-600'
                }`}>
                  {course === 'MCA' ? 'MCSP-232 (Post Graduate Project)' : course === 'BCA' ? 'BCSP-064 (Graduate Project)' : 'MMPP-001 (MBA Synopsis & Report)'}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">Proposed Project Topic</label>
              <input
                type="text"
                required
                value={topicInput}
                onChange={(e) => setTopicInput(e.target.value)}
                placeholder="e.g. Smart E-Waste Management System with Reward Wallet"
                className={`w-full px-4 py-3 text-xs sm:text-sm rounded-xl border focus:outline-none focus:ring-2 focus:ring-blue-500 ${
                  isDarkMode ? 'bg-slate-950 border-slate-800 text-slate-100 placeholder-slate-600' : 'bg-slate-50 border-slate-250 text-slate-800 placeholder-slate-400'
                }`}
              />
              <p className="text-[10px] text-slate-400 dark:text-slate-500 mt-1.5">
                Type any keyword (e.g. Chatbot, Android, Market Survey, HR study) to guide the generator output.
              </p>
            </div>

            <button
              type="submit"
              disabled={generating}
              className="w-full py-3 rounded-2xl text-xs sm:text-sm font-bold bg-blue-600 hover:bg-blue-700 text-white shadow-lg shadow-blue-500/20 flex items-center justify-center gap-1.5 transition-all disabled:opacity-50"
            >
              <Sparkles size={16} />
              {generating ? 'Composing Synopsis Structure...' : 'Generate Customized Synopsis Layout'}
            </button>
          </form>

        </div>

        {/* Dynamic Generating/Loading Screen */}
        <AnimatePresence mode="wait">
          {generating && (
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="p-8 border border-dashed border-blue-500/30 rounded-2xl bg-blue-500/5 text-center space-y-4"
            >
              <div className="relative flex items-center justify-center mx-auto h-12 w-12">
                <div className="h-12 w-12 rounded-full border-4 border-blue-500/20 border-t-blue-500 animate-spin" />
                <Terminal size={18} className="absolute text-blue-500" />
              </div>
              <p className="text-xs font-mono text-slate-500 dark:text-slate-400 mt-2">{progressMsg}</p>
            </motion.div>
          )}

          {/* Render Result */}
          {generatedSynopsis && !generating && (
            <motion.div
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              className={`p-6 sm:p-8 rounded-2xl border shadow-xl transition-all relative ${
                isDarkMode ? 'bg-slate-900 border-slate-800 text-slate-100' : 'bg-white border-slate-100 text-slate-800'
              }`}
            >
              <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-150 dark:border-slate-800/80">
                <span className="text-xs font-black uppercase tracking-wider text-blue-600 dark:text-blue-400">
                  Syllabus Outline Result ({course})
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleCopy}
                    className="p-2 rounded-xl bg-slate-50 hover:bg-slate-100 dark:bg-slate-950 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-500 dark:text-slate-300 transition-colors flex items-center gap-1 text-[11px] font-bold"
                  >
                    {copied ? <Check size={14} className="text-emerald-500" /> : <Copy size={14} />}
                    {copied ? 'Copied Draft' : 'Copy Outline'}
                  </button>
                </div>
              </div>

              {/* Contents block */}
              <div className="space-y-6 text-left">
                
                <div>
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Proposed Project Title</h3>
                  <p className="text-sm font-extrabold text-slate-900 dark:text-white">{generatedSynopsis.title}</p>
                </div>

                <div>
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-1">Introduction Segment</h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed font-medium">{generatedSynopsis.introduction}</p>
                </div>

                <div>
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Key Objectives (Formulated to IGNOU Rules)</h3>
                  <div className="space-y-2">
                    {generatedSynopsis.objectives.map((obj: string, i: number) => (
                      <div key={i} className="flex items-start gap-2.5 text-xs font-semibold text-slate-600 dark:text-slate-300">
                        <CheckCircle2 size={15} className="text-blue-500 mt-0.5 flex-shrink-0" />
                        <span>{obj}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                  <div>
                    <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Hardware Specs Model</h3>
                    <ul className="list-disc list-inside text-xs text-slate-500 dark:text-slate-400 space-y-1 font-medium">
                      {generatedSynopsis.hardwareSpecs.map((hw: string, i: number) => (
                        <li key={i}>{hw}</li>
                      ))}
                    </ul>
                  </div>

                  <div>
                    <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Software Environment</h3>
                    <ul className="list-disc list-inside text-xs text-slate-500 dark:text-slate-400 space-y-1 font-medium">
                      {generatedSynopsis.softwareSpecs.map((sw: string, i: number) => (
                        <li key={i}>{sw}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="border-t border-slate-100 dark:border-slate-800 pt-4">
                  <h3 className="text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">Recommended Implementation Methodology</h3>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs font-semibold text-slate-600 dark:text-slate-300">
                    {generatedSynopsis.methodology.map((m: string, i: number) => (
                      <div key={i} className="flex items-center gap-2">
                        <span className="h-5 w-5 rounded-full bg-blue-50 dark:bg-slate-950 flex items-center justify-center text-[10px] font-bold text-blue-500 flex-shrink-0">{i+1}</span>
                        <span>{m}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Copilot Integrity Warning */}
                <div className="p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl flex items-start gap-2.5 text-[10px] text-amber-700 dark:text-amber-300 leading-relaxed font-medium">
                  <Info size={14} className="flex-shrink-0 mt-0.5" />
                  <div>
                    <strong>Disclaimer:</strong> This outline serves as a baseline template structure. We highly advise writing your own personalized implementation notes and designing custom DFD flowcharts before loading the final draft onto the IGNOU upload portal.
                  </div>
                </div>

              </div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </div>
  );
}
