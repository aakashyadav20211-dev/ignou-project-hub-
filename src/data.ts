import { Project, Category, Testimonial, FAQ } from './types';

export const CATEGORIES: Category[] = [
  {
    code: 'BCA',
    name: 'Bachelor of Computer Applications',
    projectCount: 142,
    description: 'Practical reference guides for BCSP-064. Web portals, desktop software, database designs.',
    iconName: 'Layout'
  },
  {
    code: 'MCA',
    name: 'Master of Computer Applications',
    projectCount: 118,
    description: 'Advanced reference guides for MCSP-232. IoT solutions, AI/ML models, cloud applications.',
    iconName: 'Cpu'
  },
  {
    code: 'MBA',
    name: 'Master of Business Administration',
    projectCount: 210,
    description: 'Market surveys, financial audits, HR strategies & business plan synopses for MMPP-001.',
    iconName: 'TrendingUp'
  },
  {
    code: 'BAG',
    name: 'Bachelor of Arts',
    projectCount: 85,
    description: 'Socio-economic research, historical surveys, and psychological reference synopses.',
    iconName: 'BookOpen'
  },
  {
    code: 'BCOMG',
    name: 'Bachelor of Commerce',
    projectCount: 95,
    description: 'Auditing portfolios, retail banking studies, and ledger systems references.',
    iconName: 'Briefcase'
  },
  {
    code: 'MCOM',
    name: 'Master of Commerce',
    projectCount: 76,
    description: 'Macroeconomic studies, investment strategies, and corporate governance analyses.',
    iconName: 'Coins'
  },
  {
    code: 'PGDCA',
    name: 'Post Graduate Diploma in Computer Applications',
    projectCount: 64,
    description: 'Practical databases, inventory software, and client-server portals references.',
    iconName: 'Terminal'
  },
  {
    code: 'BSc',
    name: 'Bachelor of Science',
    projectCount: 52,
    description: 'Laboratory experiments, ecology logs, physics models and botanical reviews.',
    iconName: 'FlaskConical'
  },
  {
    code: 'MSc',
    name: 'Master of Science',
    projectCount: 38,
    description: 'Advanced scientific simulations, data analytics reports, and environment studies.',
    iconName: 'Fingerprint'
  },
  {
    code: 'MA',
    name: 'Master of Arts',
    projectCount: 92,
    description: 'Sociological theories, literature criticism, political studies, and public policy reviews.',
    iconName: 'Award'
  }
];

export const PROJECTS: Project[] = [
  {
    id: 'proj-mca-iot-agri',
    title: 'Cloud-Based Smart Agriculture System with Crop Yield Prediction',
    courseCode: 'MCA',
    subjectCode: 'MCSP-232',
    category: 'Internet of Things (IoT) & ML',
    description: 'An end-to-end framework implementing IoT sensors for moisture tracking, paired with a Machine Learning regression model for yield optimization.',
    longDescription: 'This comprehensive MCA reference guide offers a detailed blueprint for an IoT-based Smart Agriculture System. It integrates physical hardware simulations (using NodeMCU or Raspberry Pi models) with an interactive React & Node.js dashboard. The backend utilizes predictive algorithms (Random Forest and Decision Trees) to forecast suitable crops and dynamic water requirements based on real-time soil chemistry and moisture readings.',
    price: 1499,
    originalPrice: 2499,
    rating: 4.9,
    reviewCount: 47,
    isPremium: true,
    isFree: false,
    downloads: 1240,
    lastUpdated: 'June 2026',
    features: [
      'Interactive React UI with real-time chart dashboards powered by Chart.js/Recharts',
      'Express.js server with MongoDB backend for persisting soil metrics and weather logs',
      'Python Flask API containing trained models for soil nitrogen/phosphorus prediction',
      '100% editable Project Synopsis according to latest IGNOU guidelines',
      'Complete installation guide video and source code files included'
    ],
    whatsIncluded: [
      'Detailed Approved Synopsis (12-15 Pages, PDF & MS Word Doc format)',
      'Complete Project Report / Thesis (80-100 Pages with UML & DFD diagrams)',
      'Full Python and Node.js Source Code files (Clean, commented, and ready-to-run)',
      'Database schema scripts (.sql / MongoDB configurations)',
      'Viva-Voce preparation guide containing 50+ expected defense questions'
    ],
    technologies: ['React', 'Node.js', 'MongoDB', 'Python Flask', 'Scikit-Learn', 'IoT Sensors'],
    synopsisPages: 14,
    projectReportPages: 88,
    hasSourceCode: true,
    screenshots: [
      'https://images.unsplash.com/photo-1530595467537-0b5996c41f2d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1625246143123-b78917e8790c?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'proj-bca-healthcare',
    title: 'E-Healthcare Management System with Real-Time Doctor Scheduling',
    courseCode: 'BCA',
    subjectCode: 'BCSP-064',
    category: 'Web Application Development',
    description: 'A full-stack clinic/hospital portal with separate dashboards for patients, doctors, and system administrators, enabling booking and e-prescriptions.',
    longDescription: 'This BCA Project provides reference blueprints for building a modern Healthcare Web Application. Built on standard HTML5, CSS3, Tailwind, and React with a persistent local-database layer. It features appointment scheduling, user-role access controls, invoice generation, prescription history tracking, and interactive feedback. Excellent for students looking to understand database relational design and web interfaces.',
    price: 999,
    originalPrice: 1699,
    rating: 4.8,
    reviewCount: 38,
    isPremium: true,
    isFree: false,
    downloads: 890,
    lastUpdated: 'May 2026',
    features: [
      'Separate secure authentication routes for Patient, Doctor, and Admin roles',
      'Interactive calendar widget for appointment slot selection with conflict resolution',
      'Automated PDF billing invoice generation upon session checkouts',
      'Modern, highly polished Tailwind styling with a responsive mobile interface',
      'Easy-to-configure database scripts with pre-loaded mock data'
    ],
    whatsIncluded: [
      'Comprehensive Synopsis (10 Pages with Entity Relationship Diagrams)',
      'Complete Project Report (70 Pages with Data Flow Diagrams Level 0, 1, and 2)',
      'Clean Codebase folder with local setup scripts',
      'Step-by-step video guide for running on localhost',
      'Key Viva prep notes with common questions and answers'
    ],
    technologies: ['React.js', 'Vite', 'Tailwind CSS', 'Node.js', 'MySQL Schema'],
    synopsisPages: 11,
    projectReportPages: 74,
    hasSourceCode: true,
    screenshots: [
      'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1504868584819-f8e8b4b6d7e3?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1538108176447-2afec973466f?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'proj-mba-upi',
    title: 'Consumer Preference and Strategic Adoption Rate of UPI Apps in Rural Markets',
    courseCode: 'MBA',
    subjectCode: 'MMPP-001',
    category: 'Marketing & Financial Surveys',
    description: 'An empirical research study evaluating Rural Customer adoption parameters for digital applications like Google Pay, PhonePe, and Paytm.',
    longDescription: 'This comprehensive MBA Project Handbook covers marketing and financial analytical frameworks. It includes a primary questionnaire template (with 150+ rural consumer responses tabulated), advanced statistics calculations, and strategic recommendation frameworks (SWOT, PESTEL, Porter’s Five Forces) suitable for academic references.',
    price: 1199,
    originalPrice: 1999,
    rating: 4.7,
    reviewCount: 52,
    isPremium: true,
    isFree: false,
    downloads: 1450,
    lastUpdated: 'April 2026',
    features: [
      'Structured primary survey questionnaire (15+ core questions with Likert scales)',
      'Tabulated primary data with raw Excel spreadsheets containing mock student survey outputs',
      'Detailed analytical charts showing demographics, ease of use, and network trust parameters',
      'Thorough bibliography referencing authoritative journals (RBI logs, McKinsey, etc.)',
      'Strategic SWOT, PESTEL, and marketing mix (7Ps) outlines'
    ],
    whatsIncluded: [
      'Approved Research Proposal / Synopsis (8 Pages)',
      'Complete Dissertation Thesis (65 Pages, fully structured with MS Word editable copy)',
      'Survey Questionnaire Template (Print-ready PDF & customizable Word format)',
      'Calculations spreadsheet with statistical analysis formulas',
      'PowerPoint Presentation (12 Slides) for Project Defense/Vikas'
    ],
    technologies: ['Statistical Analysis', 'Market Survey Research', 'Excel modeling', 'Socio-Economic Frameworks'],
    synopsisPages: 9,
    projectReportPages: 65,
    hasSourceCode: false,
    screenshots: [
      'https://images.unsplash.com/photo-1559526324-4b87b5e36e44?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'proj-mca-blockchain',
    title: 'Blockchain-Based Secured Electronic Health Record (EHR) Exchange Platform',
    courseCode: 'MCA',
    subjectCode: 'MCSP-232',
    category: 'Cybersecurity & Blockchain',
    description: 'A decentralized network design utilizing Ethereum smart contracts to share patient records securely between clinics without third-party authorization.',
    longDescription: 'This top-tier MCA reference project models a patient-centric Electronic Health Records (EHR) portal. Patients grant and revoke temporal access keys to hospitals. The platform uses cryptography to ensure records are immutable and private. It includes Solidity smart contract files, a React dashboard, and complete system architecture diagrams.',
    price: 1899,
    originalPrice: 2999,
    rating: 4.9,
    reviewCount: 29,
    isPremium: true,
    isFree: false,
    downloads: 512,
    lastUpdated: 'March 2026',
    features: [
      'Solidity Smart Contracts with verified functions for Patient Access Control list',
      'Web3 provider connection module (MetaMask simulation integration)',
      'IPFS (InterPlanetary File System) storage blueprints for high-res diagnostic files',
      'Complete sequence, component, and state-machine UML diagrams for report submission',
      'Full security audit notes'
    ],
    whatsIncluded: [
      'Synopsis Document (15 Pages including Smart Contract design pseudocode)',
      'Detailed Project Dissertation (110 Pages, high-density academic formatting)',
      'Fully operational React Web3 Project with Truffle/Hardhat setup instructions',
      'Security Test Report & gas estimation benchmarks',
      'Exclusive Viva preparation video and QA pdf'
    ],
    technologies: ['Solidity', 'React', 'Ethers.js', 'Web3.js', 'Tailwind', 'IPFS'],
    synopsisPages: 15,
    projectReportPages: 110,
    hasSourceCode: true,
    screenshots: [
      'https://images.unsplash.com/photo-1639762681485-074b7f938ba0?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1526374965328-7f61d4dc18c5?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'proj-bcomg-inventory',
    title: 'Efficacy of Modern Inventory Control Systems in Small Scale Footwear Manufacturing',
    courseCode: 'BCOMG',
    subjectCode: 'BCOSM-101',
    category: 'Financial Accounting & Auditing',
    description: 'A descriptive analysis comparing traditional ledger-based inventory control with modern digital POS and automated safety stock counts.',
    longDescription: 'A comprehensive study tailored for BCOMG students, investigating inventory turnover, stockouts, cash flows, and operating efficiencies. Includes real ledger representations, cost sheet models, economic order quantity (EOQ) calculations, and modern digital retail transitions recommendations.',
    price: 0,
    originalPrice: 799,
    rating: 4.6,
    reviewCount: 21,
    isPremium: false,
    isFree: true,
    downloads: 2450,
    lastUpdated: 'January 2026',
    features: [
      'Standardized inventory formulas: EOQ, Reorder Level, Minimum/Maximum limits',
      'Fictional case study of a leather enterprise with 12 months of transactional data',
      'Full comparison graphs showing reduction in storage costs by 20%',
      'Ready-to-submit MS Word and PDF templates matching BCOMG Guidelines'
    ],
    whatsIncluded: [
      'Complete Synopsis / Proposal (6 Pages)',
      'Final Project Report (42 Pages, beautifully indexed)',
      'Custom calculations sheet for modifying local values (Excel)',
      'Basic viva questions list (20 most frequent queries)'
    ],
    technologies: ['Cost Accounting', 'Inventory Modeling', 'Microsoft Excel', 'Financial Ratios'],
    synopsisPages: 6,
    projectReportPages: 42,
    hasSourceCode: false,
    screenshots: [
      'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'proj-bag-nrega',
    title: 'Socio-Economic Impact of MGNREGA on Rural Livelihoods: A Village Case Study',
    courseCode: 'BAG',
    subjectCode: 'BPTS-183',
    category: 'Sociology & Public Policy',
    description: 'An empirical thesis analyzing household income security, migration suppression, and women empowerment through MGNREGA schemes.',
    longDescription: 'This BAG Project offers a highly structured reference study analyzing the Mahatma Gandhi National Rural Employment Guarantee Act (MGNREGA) program. Designed with authentic village field-study data, household survey formats, statistical correlation tables, and structured research questions regarding rural standard of living and social equity.',
    price: 699,
    originalPrice: 1299,
    rating: 4.7,
    reviewCount: 16,
    isPremium: false,
    isFree: false,
    downloads: 380,
    lastUpdated: 'February 2026',
    features: [
      'Authentic primary questionnaire covering employment cycles and wage utilization',
      'Socio-demographic profiles showing impact on healthcare and education expenditures',
      'Excellent qualitative quotes from village heads and beneficiaries',
      'Elegant bibliography formatted to APA 7th style guidelines'
    ],
    whatsIncluded: [
      'Research Proposal (7 Pages, detailed framework)',
      'Complete Field Project Dissertation (48 Pages, highly analytical MS Word Copy)',
      'Compiled survey tables showing categorical improvements',
      'Viva checklist containing 15 critical questions'
    ],
    technologies: ['Social Research', 'Public Policy', 'Data Aggregation', 'APA Formatting'],
    synopsisPages: 7,
    projectReportPages: 48,
    hasSourceCode: false,
    screenshots: [
      'https://images.unsplash.com/photo-1596495578065-6e076baf188f?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'proj-msc-diabetes',
    title: 'Early Diabetes Detection & Risk Classification using Ensemble Machine Learning',
    courseCode: 'MSc',
    subjectCode: 'MSCS-054',
    category: 'Machine Learning & Data Science',
    description: 'An advanced data science model utilizing XGBoost, Random Forests, and SVMs to predict type-2 diabetes risks based on clinical biomarkers.',
    longDescription: 'This MSc level reference thesis offers a rigorous framework for predictive healthcare modeling. Utilizing standardized datasets (such as PIMA Indian Diabetes dataset), it compares performance matrices (Precision, Recall, ROC-AUC, F1-Score) of multiple ensemble models. It provides Python scripts (.ipynb notebooks), high-resolution correlation heatmaps, and a beautifully composed research dissertation.',
    price: 1599,
    originalPrice: 2599,
    rating: 4.9,
    reviewCount: 31,
    isPremium: true,
    isFree: false,
    downloads: 320,
    lastUpdated: 'April 2026',
    features: [
      'Jupyter Notebook (.ipynb) with fully documented preprocessing, modeling, and evaluation',
      'Feature engineering logs showing correlation parameters and SMOTE sampling methods',
      'High-res graphics: ROC Curve, Confusion Matrix, and Feature Importance graphs',
      'Academic-style thesis utilizing standard latex templates converted into MS Word'
    ],
    whatsIncluded: [
      'Research Project Synopsis (12 Pages, approved layout)',
      'Complete Academic Thesis (78 Pages, mathematically rigorous)',
      'Full Python Codebase & preprocessed training dataset',
      'Presentation slides for final panel defense (15 slides)',
      'Detailed panel-viva guide covering neural networks and ensemble tuning theory'
    ],
    technologies: ['Python', 'Jupyter Notebook', 'Pandas', 'XGBoost', 'Scikit-Learn', 'Matplotlib'],
    synopsisPages: 12,
    projectReportPages: 78,
    hasSourceCode: true,
    screenshots: [
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
      'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800'
    ]
  },
  {
    id: 'proj-pgdca-inventory',
    title: 'Automated Pharmacy Inventory Management and Billing Software',
    courseCode: 'PGDCA',
    subjectCode: 'PGDCA-09',
    category: 'Database & Desktop Apps',
    description: 'A desktop application featuring drug inventory monitoring, batch expiry alerts, automated restocking lists, and modern bill generation.',
    longDescription: 'A practical, easy-to-install PGDCA project reference guide focusing on structured software engineering principles. Built on SQLite/MS Access database for simplified local evaluation, with an elegant client UI containing clear layouts, receipt printing modules, and stock analytics charts.',
    price: 0,
    originalPrice: 999,
    rating: 4.7,
    reviewCount: 43,
    isPremium: false,
    isFree: true,
    downloads: 1840,
    lastUpdated: 'February 2026',
    features: [
      'Lightweight local database configuration (SQLite / Microsoft Access ready)',
      'Form-based inventory updates with validation constraints for drug schedules',
      'Automatic flagging of medicines expiring within 30 days',
      'Fast client dashboard with tabular logs, printing scripts, and user login',
      'Comprehensive step-by-step installation instructions for local Windows system'
    ],
    whatsIncluded: [
      'Structured Project Proposal / Synopsis (8 Pages)',
      'Final Project Report (55 Pages, complete with code snippets & screenshots)',
      'Full desktop executable installer and raw source files',
      'Sample database containing 200+ popular Indian pharmacy drug entries',
      'Basic viva questions covering relational databases, keys, and SQL commands'
    ],
    technologies: ['C# .NET', 'SQLite', 'Windows Forms', 'Crystal Reports', 'UML Design'],
    synopsisPages: 8,
    projectReportPages: 55,
    hasSourceCode: true,
    screenshots: [
      'https://images.unsplash.com/photo-1471864190281-a93a3070b6de?auto=format&fit=crop&q=80&w=800'
    ]
  }
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 'test-1',
    name: 'Anjali Sharma',
    course: 'MCA Graduate (July 2025)',
    rating: 5,
    text: 'The MCSP-232 IoT agriculture synopsis was approved on my very first attempt! The formatting rules, UML diagrams, and documentation were absolutely pristine. Best reference materials for IGNOU.',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=150',
    date: '3 weeks ago'
  },
  {
    id: 'test-2',
    name: 'Rahul Verma',
    course: 'MBA Student (MMPP-001)',
    rating: 5,
    text: 'Highly editable MS Word templates! I customized the rural UPI adoption survey with my own district data and it worked beautifully. The calculations sheet saved me countless hours of Excel panic.',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=150',
    date: '1 month ago'
  },
  {
    id: 'test-3',
    name: 'Vikram Aditya',
    course: 'BCA (BCSP-064)',
    rating: 5,
    text: 'Being a working professional, I did not have time to start from scratch. This portal provided the perfect architecture reference. The Viva questions guide was exactly what they asked in the final interview!',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=150',
    date: '2 months ago'
  },
  {
    id: 'test-4',
    name: 'Meenakshi Iyer',
    course: 'BAG Student',
    rating: 4,
    text: 'I downloaded the free BCOMG Inventory control report and used it as a sample layout to structure my BAG BPTS sociology field study. Superb guidelines on how to format bibliographies and questionnaires!',
    avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?auto=format&fit=crop&q=80&w=150',
    date: '3 months ago'
  }
];

export const FAQS: FAQ[] = [
  {
    id: 'faq-1',
    question: 'Are these projects ready to submit directly to IGNOU?',
    answer: 'No. These are educational reference materials, guides, and templates. IGNOU has a strict academic integrity policy. We strongly advise you to study the source code and reports, edit the templates with your local findings, personalize the design, and write your own documentation. Do not submit direct copies.'
  },
  {
    id: 'faq-2',
    question: 'Will my synopsis get approved if I use these references?',
    answer: 'Yes! Our reference guides follow the precise format required by IGNOU evaluators (proper front page, certificate of originality, objective, methodology, DFD/UML diagrams, hardware/software specifications, and future enhancements). By tailoring these guides to your regional data/environment, your approval chances are extremely high.'
  },
  {
    id: 'faq-3',
    question: 'How do I download the files after purchase?',
    answer: 'Downloads are instant! Once payment/checkout is complete, you will immediately get access to download zip files containing the editable MS Word project reports, PDF synopsis guides, excel spreadsheets, and source code files from your dynamic dashboard.'
  },
  {
    id: 'faq-4',
    question: 'Can I edit the MS Word Document and Project Reports?',
    answer: 'Absolutely. All our premium reports and synopsis files are supplied in fully unlocked, editable Microsoft Word (.docx) formats, allowing you to easily adjust titles, student names, enrollment numbers, study coordinates, and content blocks.'
  },
  {
    id: 'faq-5',
    question: 'Is online support available for local installation?',
    answer: 'Yes, we provide premium documentation and step-by-step setup guides. If you require extra configuration assistance, our technical support desk is available via chat and email to assist you with database and package configuration.'
  },
  {
    id: 'faq-6',
    question: 'What is the refund policy if my project topic is rejected?',
    answer: 'We offer a topic substitution guarantee. If your evaluator requests a change in the synopsis topic or objective, simply contact us with the evaluator\'s feedback, and we will provide an alternative project reference of equal value for free.'
  }
];

export const POPULAR_SEARCHES = [
  'MCSP-232 IoT',
  'BCSP-064 React',
  'MMPP-001 Market Survey',
  'PGDCA Database Project',
  'Free Project Reports',
  'Viva Voce Guide'
];
