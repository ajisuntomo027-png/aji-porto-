import React, { useState, useEffect, useCallback, useRef } from 'react';
import {
  Menu,
  X,
  Download,
  Mail,
  Phone,
  MapPin,
  Linkedin,
  ArrowUp,
  ChevronRight,
  Briefcase,
  Award,
  GraduationCap,
  CheckCircle2,
  Database,
  FileSpreadsheet,
  Layers,
  ShieldCheck,
  Boxes,
  Calculator,
  ExternalLink,
  Calendar,
  Building2,
  Sparkles,
  FileText,
  Printer,
  UserCheck,
  Compass,
  Cpu,
  Clock,
  Paperclip,
  Upload,
} from 'lucide-react';

// ============================================================================
// DATA DEFINITIONS (Authentic content from Aji Suntomo's CV & Profile)
// ============================================================================

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'education', label: 'Education' },
  { id: 'certifications', label: 'Certifications' },
  { id: 'contact', label: 'Contact' },
];

const HERO_STATS = [
  {
    value: '5+ Years',
    label: 'Professional Experience',
    icon: Briefcase,
  },
  {
    value: '4,000+',
    label: 'Product Codes Reviewed',
    icon: Database,
  },
  {
    value: 'ERP & WMS',
    label: 'Sage X3, Honeywell, Marvel',
    icon: Cpu,
  },
  {
    value: 'Inventory Accuracy',
    label: '& Operational Audit',
    icon: ShieldCheck,
  },
];

const HIGHLIGHTS = [
  {
    value: '5+ Years',
    label: 'of Experience',
    description: 'Across manufacturing, cost accounting, inventory control, and warehouse operations.',
    icon: Clock,
  },
  {
    value: '4,000+',
    label: 'Product Codes Reviewed',
    description: 'Historical average material cost audit & variance correction (2019–2024).',
    icon: Database,
  },
  {
    value: 'Manufacturing',
    label: '& Logistics Experience',
    description: 'End-to-end garment, footwear, and 3PL logistics operational background.',
    icon: Building2,
  },
  {
    value: 'ERP & WMS',
    label: 'Systems Experience',
    description: 'Hands-on with Sage X3 ERP, Honeywell WMS, and Marvel System.',
    icon: Cpu,
  },
];

const EXPERIENCES = [
  {
    id: 'exp-1',
    company: 'PT CIPTA MAPAN LOGISTIK (LINC GROUP)',
    position: 'Admin Logistik',
    period: 'October 2026 – Present',
    location: 'Majalengka, Indonesia',
    current: true,
    responsibilities: [
      'Perform cycle counts and inventory monitoring to ensure physical stock accuracy against warehouse management system records.',
      'Conduct inventory reconciliation and investigate stock discrepancies using Honeywell WMS.',
      'Execute inventory movement and stock adjustment transactions according to operational requirements.',
      'Perform inventory inquiries and stock checking to support daily warehouse operations.',
    ],
  },
  {
    id: 'exp-2',
    company: 'PT LEE YIN APPAREL GARMENT INDONESIA',
    position: 'Accounting Specialist',
    period: 'January 2024 – September 2026',
    location: 'Majalengka, Indonesia',
    current: false,
    responsibilities: [
      'Reviewed and corrected historical average material costs for the 2019–2024 period across more than 4,000 product codes.',
      'Identified price discrepancies and determined required cost adjustments to improve year-end inventory valuation accuracy.',
      'Analyzed and maintained standard costs and Bills of Materials (BOM) using Sage X3 ERP.',
      'Evaluated work order variances and adjusted average material and finished goods costs to improve financial reporting accuracy.',
      'Led physical inventory audits (stock opname) and monthly reconciliations between physical inventory and ERP records.',
      'Analyzed Customs & Border (BC) import/export reports, stock-on-hand metrics, and cost allocation records.',
      'Monitored dead stock and scrap materials, identifying opportunities for cost recovery and waste reduction.',
    ],
  },
  {
    id: 'exp-3',
    company: 'PT LEE YIN APPAREL GARMENT INDONESIA',
    position: 'Information Process Engineering (IPE) Admin',
    period: 'November 2022 – January 2024',
    location: 'Majalengka, Indonesia',
    current: false,
    responsibilities: [
      'Conducted system-versus-actual operational audits.',
      'Resolved data mismatches and negative stock issues in Sage X3 and Marvel systems.',
      'Managed BC reporting workflows for raw materials and finished goods tracking.',
      'Created and updated Standard Operating Procedures (SOPs).',
      'Trained internal system users to improve data-entry accuracy.',
      'Managed vendor documentation, administrative submissions, and operational expense tracking.',
    ],
  },
  {
    id: 'exp-4',
    company: 'PT SHOETOWN LIGUNG INDONESIA',
    position: 'Safety Officer',
    period: 'December 2021 – June 2022',
    location: 'Majalengka, Indonesia',
    current: false,
    responsibilities: [
      'Conducted Hazard Identification and Risk Assessments (HIRA).',
      'Performed monthly internal MESH audits.',
      'Managed procurement, inventory tracking, and distribution of Personal Protective Equipment (PPE).',
      'Investigated workplace incidents and coordinated corrective actions.',
      'Delivered fire safety training.',
    ],
  },
];

const CORE_COMPETENCIES = [
  {
    title: 'Accounting & Cost Management',
    icon: Calculator,
    skills: [
      'Cost Accounting',
      'Material Cost Analysis',
      'Standard Cost Maintenance',
      'Inventory Valuation',
      'Cost Variance Analysis',
      'Financial Reporting',
      'BOM Audit',
    ],
  },
  {
    title: 'Inventory & Warehouse Operations',
    icon: Boxes,
    skills: [
      'Inventory Control',
      'Inventory Reconciliation',
      'Stock Opname',
      'Cycle Count',
      'Stock Monitoring',
      'Inventory Movement',
      'Stock Adjustment',
    ],
  },
  {
    title: 'Tools & Software',
    icon: Layers,
    skills: [
      'Microsoft Excel',
      'Microsoft Word',
      'Microsoft PowerPoint',
      'Microsoft Outlook',
      'Google Sheets',
      'Google Drive',
      'Honeywell WMS',
      'Sage X3 ERP',
      'Marvel System',
    ],
  },
  {
    title: 'Operations & Compliance',
    icon: ShieldCheck,
    skills: [
      'Operational Reporting',
      'Data Accuracy Monitoring',
      'Standard Operating Procedures (SOP)',
      'BC Reporting',
      'Process Improvement',
      'Risk Assessment',
    ],
  },
];

const TECHNICAL_SKILLS = [
  {
    name: 'Microsoft Excel',
    level: 'Advanced',
    category: 'Data & Reporting',
    description: 'PivotTables, Lookup Functions, Power Query, Data Analysis, and Reporting.',
    icon: FileSpreadsheet,
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  },
  {
    name: 'Google Sheets',
    level: 'Proficient',
    category: 'Cloud Spreadsheets',
    description: 'Spreadsheet Management and Operational Data Processing.',
    icon: FileSpreadsheet,
    badgeClass: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  },
  {
    name: 'Sage X3 ERP',
    level: 'Experienced',
    category: 'Enterprise ERP',
    description: 'Manufacturing Cost Management, Inventory Valuation, and ERP Transactions.',
    icon: Database,
    badgeClass: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  },
  {
    name: 'Honeywell WMS',
    level: 'Experienced',
    category: 'Warehouse System',
    description: 'Inventory Monitoring, Cycle Counting, Reconciliation, and Warehouse Transactions.',
    icon: Boxes,
    badgeClass: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  },
  {
    name: 'Marvel System',
    level: 'Experienced',
    category: 'Operations System',
    description: 'Operational Data Management and Inventory Monitoring.',
    icon: Cpu,
    badgeClass: 'bg-blue-500/15 text-blue-300 border-blue-500/30',
  },
  {
    name: 'Microsoft Office',
    level: 'Proficient',
    category: 'Productivity Suite',
    description: 'Word, PowerPoint, and Outlook for executive reporting and coordination.',
    icon: FileText,
    badgeClass: 'bg-slate-500/20 text-slate-200 border-slate-400/30',
  },
];

const CERTIFICATIONS = [
  {
    title: 'Advanced Excel Series',
    issuer: 'MySkill',
    date: 'December 2026',
    type: 'Technical Certification',
  },
  {
    title: 'Introduction to MS Excel',
    issuer: 'Simplilearn SkillUp / Microsoft',
    date: 'August 2026',
    type: 'Technical Certification',
  },
  {
    title: 'Fundamentals of Cost Accounting',
    issuer: 'E-Learning MySkill',
    date: 'November 2026',
    type: 'Finance & Accounting',
  },
  {
    title: 'Certified Associate Safety Officer (Ahli K3 Muda)',
    issuer: 'BNSP Indonesia',
    date: 'National Certification',
    type: 'HSE & Compliance',
  },
  {
    title: 'Fire Rescue & Emergency Response Training',
    issuer: 'Balongan Oil and Gas Academy',
    date: 'Certified Training',
    type: 'Safety Training',
  },
];

const STRENGTHS = [
  'Analytical Thinking',
  'Problem Solving',
  'Attention to Detail',
  'Data Accuracy',
  'Organizational Skills',
  'Process Improvement',
  'Operational Coordination',
  'Adaptability',
];

const TARGET_ROLES = [
  'Cost Accounting Specialist',
  'Cost Analyst',
  'Inventory Control Specialist',
  'Inventory Analyst',
  'Warehouse Administrator',
  'Accounting Specialist',
  'Manufacturing Finance Staff',
  'Operational Data Administrator',
];

// ============================================================================
// MAIN APPLICATION COMPONENT
// ============================================================================

export default function App() {
  return (
    <PortfolioErrorBoundary>
      <PortfolioContent />
    </PortfolioErrorBoundary>
  );
}

class PortfolioErrorBoundary extends React.Component<
  { children: React.ReactNode },
  { hasError: boolean; errorMessage: string }
> {
  constructor(props: { children: React.ReactNode }) {
    super(props);
    this.state = { hasError: false, errorMessage: '' };
  }

  static getDerivedStateFromError(error: Error) {
    return {
      hasError: true,
      errorMessage: error?.message || 'An unexpected rendering error occurred.',
    };
  }

  componentDidCatch(error: Error, errorInfo: React.ErrorInfo) {
    console.error('PortfolioErrorBoundary caught an error:', error, errorInfo);
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="min-h-screen bg-[#0B1120] text-[#F8FAFC] flex items-center justify-center p-6">
          <div className="max-w-md w-full rounded-2xl bg-[#111827] border border-slate-700/80 p-6 text-center space-y-4">
            <h2 className="text-xl font-bold text-[#F8FAFC]">Something went wrong</h2>
            <p className="text-sm text-[#94A3B8]">{this.state.errorMessage}</p>
            <button
              onClick={() => this.setState({ hasError: false, errorMessage: '' })}
              className="px-4 py-2 rounded-xl bg-[#3B82F6] text-white text-sm font-semibold hover:bg-blue-500 transition-colors cursor-pointer"
            >
              Try Again
            </button>
          </div>
        </div>
      );
    }
    return this.props.children;
  }
}

function PortfolioContent() {
  const [activeSection, setActiveSection] = useState<string>('home');
  const [mobileMenuOpen, setMobileMenuOpen] = useState<boolean>(false);
  const [showBackToTop, setShowBackToTop] = useState<boolean>(false);
  const [scrolled, setScrolled] = useState<boolean>(false);
  const [cvModalOpen, setCvModalOpen] = useState<boolean>(false);
  const [photoSrc, setPhotoSrc] = useState<string>('./black-laptop-aji.png');
  const [photoError, setPhotoError] = useState<boolean>(false);
  const [selectedTech, setSelectedTech] = useState<string>('All');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  // Trigger a clean non-intrusive toast notification
  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage((prev) => (prev === message ? null : prev));
    }, 3500);
  }, []);

  // Handle user uploading a profile photo directly in the browser preview
  const handlePhotoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      showToast('Please select a valid image file (JPG, PNG, or WebP).');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPhotoSrc(reader.result);
        setPhotoError(false);
        showToast('Profile photo updated successfully!');
      }
    };
    reader.readAsDataURL(file);
  };

  // Smooth scroll helper
  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Track scroll position for sticky header & back-to-top button + active section
  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 24);
      setShowBackToTop(y > 420);

      const offsets = NAV_ITEMS.map(({ id }) => {
        const el = document.getElementById(id);
        if (!el) return { id, top: Infinity };
        const rect = el.getBoundingClientRect();
        return { id, top: Math.abs(rect.top - 140) };
      });
      const nearest = offsets.reduce((a, b) => (a.top < b.top ? a : b));
      if (nearest && nearest.id) {
        setActiveSection(nearest.id);
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Generate structured downloadable CV HTML
  const handleDownloadPrintableCV = () => {
    const cvHtml = `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<title>CV - Aji Suntomo</title>
<style>
  body { font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif; color: #0f172a; max-width: 820px; margin: 0 auto; padding: 36px; line-height: 1.5; }
  h1 { margin: 0; font-size: 26px; letter-spacing: 0.04em; color: #0b1120; }
  .meta { font-size: 13px; color: #475569; margin: 6px 0 18px; }
  h2 { font-size: 13px; text-transform: uppercase; letter-spacing: 0.08em; color: #1d4ed8; border-bottom: 1.5px solid #cbd5e1; padding-bottom: 4px; margin-top: 22px; }
  .role { display: flex; justify-content: space-between; font-weight: 700; font-size: 14px; margin-top: 12px; }
  .sub { display: flex; justify-content: space-between; font-size: 13px; color: #475569; font-style: italic; margin-bottom: 4px; }
  ul { margin: 4px 0 0 18px; padding: 0; font-size: 13px; }
  li { margin-bottom: 4px; }
  p { font-size: 13px; margin: 6px 0; }
</style>
</head>
<body>
  <h1>AJI SUNTOMO</h1>
  <div class="meta">Majalengka, West Java, Indonesia | +62 85792070795 | ajisuntomo027@gmail.com | linkedin.com/in/aji-suntomo</div>
  <h2>Professional Summary</h2>
  <p>Manufacturing professional with over 5 years of experience in cost accounting, inventory control, warehouse operations, and operational data management. Experienced in manufacturing cost analysis, material cost review, inventory valuation, stock reconciliation, cycle counting, and warehouse system transactions. Proficient in Microsoft Excel, Google Sheets, Sage X3 ERP, Honeywell Warehouse Management System (WMS), and Marvel System.</p>
  <h2>Professional Experience</h2>
  ${EXPERIENCES.map(
    (exp) => `
    <div class="role"><span>${exp.company}</span><span>${exp.period}</span></div>
    <div class="sub"><span>${exp.position}</span><span>${exp.location}</span></div>
    <ul>${exp.responsibilities.map((r) => `<li>${r}</li>`).join('')}</ul>
  `
  ).join('')}
  <h2>Education</h2>
  <div class="role"><span>Balongan Oil and Gas Academy (Akamigas Balongan)</span><span>2016 – 2020</span></div>
  <p>Associate Degree in Fire &amp; Safety (A.Md.) | GPA: 3.20 / 4.00</p>
  <h2>Certifications &amp; Professional Development</h2>
  <ul>${CERTIFICATIONS.map((c) => `<li><strong>${c.title}</strong> – ${c.issuer} (${c.date})</li>`).join('')}</ul>
</body>
</html>`;

    const blob = new Blob([cvHtml], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'CV_Aji_Suntomo_Portfolio.html';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast('Structured CV downloaded. Open in browser and press Ctrl+P / Save as PDF.');
  };

  const filteredTechSkills =
    selectedTech === 'All'
      ? TECHNICAL_SKILLS
      : TECHNICAL_SKILLS.filter((s) => s.level === selectedTech);

  return (
    <div
      className="min-h-screen bg-[#0B1120] text-[#F8FAFC] selection:bg-[#3B82F6]/30 selection:text-white"
      style={{ fontFamily: "'Inter', system-ui, -apple-system, sans-serif" }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700;800&display=swap');
        html { scroll-behavior: smooth; }
        .glass-card {
          background: rgba(17, 24, 39, 0.72);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          border: 1px solid rgba(148, 163, 184, 0.14);
        }
        .glass-card-hover {
          transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;
        }
        .glass-card-hover:hover {
          transform: translateY(-2px);
          border-color: rgba(59, 130, 246, 0.42);
          box-shadow: 0 12px 32px -12px rgba(6, 182, 212, 0.18);
        }
        .glow-ring {
          box-shadow: 0 0 0 1px rgba(59, 130, 246, 0.35), 0 0 42px -8px rgba(6, 182, 212, 0.32);
        }
      `}</style>

      {/* Subtle Ambient Background Accents */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden z-0">
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-[#3B82F6]/10 blur-3xl" />
        <div className="absolute top-1/3 -right-28 h-[28rem] w-[28rem] rounded-full bg-[#06B6D4]/8 blur-3xl" />
        <div className="absolute bottom-0 left-1/3 h-80 w-80 rounded-full bg-[#3B82F6]/8 blur-3xl" />
      </div>

      {/* ====================================================================
          STICKY GLASSMORPHIC NAVIGATION BAR
      ==================================================================== */}
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          scrolled
            ? 'bg-[#0B1120]/85 backdrop-blur-lg border-b border-slate-800/80 shadow-lg shadow-black/20'
            : 'bg-transparent border-b border-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
          {/* Brand Logo */}
          <button
            onClick={() => scrollToSection('home')}
            className="flex items-center gap-2.5 group text-left focus:outline-none cursor-pointer"
            aria-label="Go to top"
          >
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-[#3B82F6] to-[#06B6D4] flex items-center justify-center font-extrabold text-sm text-white shadow-md shadow-blue-500/20">
              AS
            </div>
            <div>
              <span className="font-bold tracking-wider text-sm sm:text-base text-[#F8FAFC] group-hover:text-[#06B6D4] transition-colors">
                AJI SUNTOMO
              </span>
              <span className="hidden sm:block text-[10px] tracking-[0.18em] text-[#94A3B8] uppercase">
                Cost &amp; Inventory
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#F8FAFC]'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute bottom-0.5 left-3.5 right-3.5 h-0.5 rounded-full bg-gradient-to-r from-[#3B82F6] to-[#06B6D4]" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Header Action + Mobile Toggle */}
          <div className="flex items-center gap-2">
            <button
              onClick={() => setCvModalOpen(true)}
              className="hidden sm:inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/40 text-xs sm:text-sm font-semibold text-[#F8FAFC] hover:bg-[#3B82F6]/25 hover:border-[#06B6D4]/60 transition-all cursor-pointer"
            >
              <Download className="w-3.5 h-3.5 text-[#06B6D4]" />
              Download CV
            </button>

            <button
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="lg:hidden p-2.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-slate-800/70 transition-colors cursor-pointer"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#0B1120]/95 backdrop-blur-xl border-b border-slate-800 px-4 py-3 space-y-1 shadow-2xl">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => scrollToSection(item.id)}
                  className={`w-full text-left px-4 py-2.5 rounded-lg text-sm font-medium transition-colors flex items-center justify-between cursor-pointer ${
                    isActive
                      ? 'bg-[#3B82F6]/15 text-[#06B6D4] border border-[#3B82F6]/30'
                      : 'text-[#94A3B8] hover:bg-slate-800/60 hover:text-white'
                  }`}
                >
                  <span>{item.label}</span>
                  <ChevronRight className="w-4 h-4 opacity-60" />
                </button>
              );
            })}
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                setCvModalOpen(true);
              }}
              className="w-full mt-2 flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm cursor-pointer"
            >
              <Download className="w-4 h-4" />
              Download CV
            </button>
          </div>
        )}
      </header>

      <main className="relative z-10">
        {/* ==================================================================
            HERO SECTION (#home)
        ================================================================== */}
        <section
          id="home"
          className="pt-28 pb-12 sm:pt-36 sm:pb-16 lg:min-h-[92vh] flex flex-col justify-center"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
              {/* LEFT SIDE */}
              <div className="lg:col-span-7 space-y-6 order-2 lg:order-1">
                <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#3B82F6]/10 border border-[#3B82F6]/30 text-xs font-semibold tracking-wider text-[#06B6D4] uppercase">
                  <span className="h-2 w-2 rounded-full bg-[#06B6D4] animate-pulse" />
                  AVAILABLE FOR OPPORTUNITIES • MAJALENGKA, INDONESIA
                </div>

                <div className="space-y-3">
                  <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-[#F8FAFC]">
                    AJI SUNTOMO
                  </h1>
                  <p className="text-sm sm:text-base font-semibold tracking-[0.14em] text-[#3B82F6] uppercase">
                    COST ACCOUNTING <span className="text-slate-600 mx-1">|</span> INVENTORY CONTROL{' '}
                    <span className="text-slate-600 mx-1">|</span> WAREHOUSE OPERATIONS
                  </p>
                </div>

                <blockquote className="pl-4 border-l-2 border-[#06B6D4] text-sm sm:text-base italic text-[#F8FAFC]/90 font-medium">
                  “Driving Inventory Accuracy, Cost Efficiency, and Operational Excellence Through
                  Data.”
                </blockquote>

                <p className="text-base sm:text-[17px] leading-relaxed text-[#94A3B8] max-w-2xl">
                  Manufacturing professional with over 5 years of experience in cost accounting,
                  inventory control, warehouse operations, and operational data management.
                  Experienced in manufacturing cost analysis, material cost review, inventory
                  valuation, stock reconciliation, cycle counting, and warehouse system
                  transactions. Proficient in Microsoft Excel, Google Sheets, Sage X3 ERP, Honeywell
                  Warehouse Management System (WMS), and Marvel System. Strong analytical,
                  problem-solving, and organizational skills with high attention to detail.
                </p>

                {/* Action Buttons */}
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <button
                    onClick={() => setCvModalOpen(true)}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-lg shadow-blue-500/25 hover:brightness-110 transition-all cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    Download My CV
                  </button>

                  <button
                    onClick={() => scrollToSection('experience')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#111827] border border-slate-700/80 text-[#F8FAFC] font-semibold text-sm hover:border-[#3B82F6]/60 hover:bg-slate-800/80 transition-all cursor-pointer"
                  >
                    <Briefcase className="w-4 h-4 text-[#06B6D4]" />
                    Explore My Experience
                  </button>

                  <button
                    onClick={() => scrollToSection('contact')}
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-700/60 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-slate-500 font-medium text-sm transition-all cursor-pointer"
                  >
                    <Mail className="w-4 h-4" />
                    Contact Me
                  </button>
                </div>

                {/* Contact Meta Strip */}
                <div className="pt-4 border-t border-slate-800/80 flex flex-wrap items-center gap-x-5 gap-y-2.5 text-xs sm:text-sm text-[#94A3B8]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#06B6D4]" />
                    Majalengka, West Java, Indonesia
                  </span>
                  <a
                    href="mailto:ajisuntomo027@gmail.com"
                    className="inline-flex items-center gap-1.5 hover:text-[#F8FAFC] transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-[#06B6D4]" />
                    ajisuntomo027@gmail.com
                  </a>
                  <a
                    href="tel:+6285792070795"
                    className="inline-flex items-center gap-1.5 hover:text-[#F8FAFC] transition-colors"
                  >
                    <Phone className="w-3.5 h-3.5 text-[#06B6D4]" />
                    +62 85792070795
                  </a>
                  <a
                    href="https://www.linkedin.com/in/aji-suntomo/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-[#3B82F6] hover:text-[#06B6D4] transition-colors font-medium"
                  >
                    <Linkedin className="w-3.5 h-3.5" />
                    linkedin.com/in/aji-suntomo
                  </a>
                </div>
              </div>

              {/* RIGHT SIDE – Profile Photo Frame with Upload Fallback */}
              <div className="lg:col-span-5 flex justify-center lg:justify-end order-1 lg:order-2">
                <div className="relative w-full max-w-[340px] sm:max-w-[380px]">
                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/jpeg,image/png,image/webp"
                    onChange={handlePhotoUpload}
                    className="hidden"
                  />

                  {/* Subtle electric blue/cyan rim lighting */}
                  <div className="absolute -inset-1 rounded-3xl bg-gradient-to-br from-[#3B82F6]/45 via-[#06B6D4]/25 to-transparent blur-xl opacity-75" />
                  <div className="relative rounded-3xl p-1.5 bg-gradient-to-br from-[#3B82F6]/60 via-slate-700/40 to-[#06B6D4]/60 glow-ring">
                    <div className="relative overflow-hidden rounded-[1.25rem] bg-[#111827] aspect-[4/5] flex items-center justify-center group">
                      {!photoError ? (
                        <img
                          src={photoSrc}
                          alt="Aji Suntomo – Cost Accounting & Inventory Control Professional"
                          className="w-full h-full object-cover object-top"
                          onError={() => setPhotoError(true)}
                        />
                      ) : (
                        <div className="p-8 text-center flex flex-col items-center justify-center h-full space-y-4">
                          <div className="h-20 w-20 rounded-2xl bg-[#3B82F6]/10 border border-[#3B82F6]/30 flex items-center justify-center">
                            <UserCheck className="w-9 h-9 text-[#06B6D4]" />
                          </div>
                          <div>
                            <p className="font-bold text-[#F8FAFC] text-base">
                              Aji Suntomo
                            </p>
                            <p className="text-xs text-[#94A3B8] mt-1 max-w-[230px]">
                              Upload your photo (JPG, PNG, or WebP) or place{' '}
                              <code className="text-[#06B6D4]">black-laptop-aji.png</code> in your
                              public folder.
                            </p>
                          </div>
                          <button
                            onClick={() => fileInputRef.current?.click()}
                            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#3B82F6]/20 border border-[#3B82F6]/40 text-xs font-semibold text-[#F8FAFC] hover:bg-[#3B82F6]/35 transition-all cursor-pointer"
                          >
                            <Upload className="w-3.5 h-3.5 text-[#06B6D4]" />
                            Upload Profile Photo
                          </button>
                        </div>
                      )}

                      {/* Subtle swap photo button on hover when photo is visible */}
                      {!photoError && (
                        <button
                          onClick={() => fileInputRef.current?.click()}
                          className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#0B1120]/80 backdrop-blur-md border border-slate-600/60 text-[11px] font-medium text-[#F8FAFC] hover:border-[#06B6D4] cursor-pointer"
                          title="Replace profile photo"
                        >
                          <Upload className="w-3 h-3 text-[#06B6D4]" />
                          Swap Photo
                        </button>
                      )}

                      {/* Bottom dark corporate badge */}
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0B1120]/95 via-[#0B1120]/55 to-transparent p-4 pt-12">
                        <div className="flex items-center justify-between">
                          <div>
                            <p className="text-xs font-semibold text-[#F8FAFC] tracking-wide">
                              Aji Suntomo, A.Md.
                            </p>
                            <p className="text-[11px] text-[#94A3B8]">
                              Manufacturing &amp; Finance Professional
                            </p>
                          </div>
                          <span className="px-2.5 py-1 rounded-full bg-[#06B6D4]/15 border border-[#06B6D4]/30 text-[10px] font-semibold text-[#06B6D4] uppercase tracking-wider">
                            5+ Yrs Exp
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Bottom Hero Highlight Strip – 4 Compact Stat Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-14 pt-8 border-t border-slate-800/70">
              {HERO_STATS.map((stat) => {
                const Icon = stat.icon;
                return (
                  <div
                    key={stat.value}
                    className="glass-card glass-card-hover rounded-xl px-4 py-3.5 flex items-center gap-3.5"
                  >
                    <div className="h-10 w-10 rounded-lg bg-[#3B82F6]/12 border border-[#3B82F6]/25 flex items-center justify-center shrink-0">
                      <Icon className="w-5 h-5 text-[#06B6D4]" />
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-[#F8FAFC] truncate">{stat.value}</p>
                      <p className="text-xs text-[#94A3B8] truncate">{stat.label}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================================================================
            ABOUT ME (#about)
        ================================================================== */}
        <section id="about" className="py-20 sm:py-24 bg-[#111827]/45 border-y border-slate-800/60">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-bold tracking-[0.2em] text-[#06B6D4] uppercase">
                Professional Profile
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-2">
                ABOUT ME
              </h2>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-12">
              <div className="lg:col-span-5">
                <div className="glass-card rounded-2xl p-6 sm:p-8 border-l-4 border-l-[#3B82F6]">
                  <Sparkles className="w-6 h-6 text-[#06B6D4] mb-4" />
                  <p className="text-xl sm:text-2xl font-bold leading-snug text-[#F8FAFC]">
                    “Combining Manufacturing Experience, Cost Accounting, and Inventory Management to
                    Drive Operational Accuracy and Business Efficiency.”
                  </p>
                </div>
              </div>

              <div className="lg:col-span-7 space-y-4 text-[#94A3B8] text-base leading-relaxed">
                <p>
                  I am a detail-oriented manufacturing professional with over five years of
                  experience across accounting, cost management, inventory control, warehouse
                  operations, and operational administration.
                </p>
                <p>
                  My professional background includes analyzing manufacturing costs, maintaining
                  standard costs, reviewing historical material costs, conducting inventory
                  reconciliations, and monitoring operational data accuracy.
                </p>
                <p>
                  I have practical experience working with Sage X3 ERP, Honeywell WMS, and Marvel
                  System to support accurate inventory records, financial reporting, and operational
                  processes.
                </p>
                <p>
                  I am passionate about improving business processes, solving data discrepancies, and
                  supporting better business decisions through accurate and structured information.
                </p>
              </div>
            </div>

            {/* 4 Highlight Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.label}
                    className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between"
                  >
                    <div className="h-11 w-11 rounded-xl bg-[#3B82F6]/12 border border-[#3B82F6]/25 flex items-center justify-center mb-4">
                      <Icon className="w-5 h-5 text-[#06B6D4]" />
                    </div>
                    <div>
                      <p className="text-2xl font-extrabold text-[#F8FAFC]">
                        {item.value}
                      </p>
                      <p className="text-sm font-semibold text-[#3B82F6] mt-0.5">{item.label}</p>
                      <p className="text-xs text-[#94A3B8] mt-2 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ==================================================================
            PROFESSIONAL EXPERIENCE (#experience)
        ================================================================== */}
        <section id="experience" className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="text-xs font-bold tracking-[0.2em] text-[#06B6D4] uppercase">
                Career Progression
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-2">
                PROFESSIONAL EXPERIENCE
              </h2>
              <p className="text-[#94A3B8] mt-3 text-sm sm:text-base">
                Progressive responsibility spanning warehouse logistics, cost accounting, ERP data
                engineering, and workplace safety compliance.
              </p>
            </div>

            {/* Vertical Career Timeline */}
            <div className="relative pl-6 sm:pl-10 space-y-8 before:absolute before:left-[11px] sm:before:left-[15px] before:top-2 before:bottom-2 before:w-px before:bg-gradient-to-b before:from-[#3B82F6] before:via-[#06B6D4]/60 before:to-slate-800">
              {EXPERIENCES.map((exp) => (
                <div key={exp.id} className="relative">
                  {/* Timeline Node */}
                  <div
                    className={`absolute -left-[21px] sm:-left-[33px] top-6 h-4 w-4 rounded-full border-2 ${
                      exp.current
                        ? 'bg-[#06B6D4] border-[#0B1120] shadow-[0_0_0_4px_rgba(6,182,212,0.2)]'
                        : 'bg-[#111827] border-[#3B82F6]'
                    }`}
                  />

                  <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8">
                    <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-3 mb-5 pb-4 border-b border-slate-800/80">
                      <div>
                        <div className="flex flex-wrap items-center gap-2.5">
                          <h3 className="text-lg sm:text-xl font-bold text-[#F8FAFC]">
                            {exp.company}
                          </h3>
                          {exp.current && (
                            <span className="px-2.5 py-0.5 rounded-full bg-cyan-500/15 border border-cyan-500/30 text-[11px] font-semibold text-cyan-300">
                              Current Role
                            </span>
                          )}
                        </div>
                        <p className="text-[#3B82F6] font-semibold text-sm sm:text-base mt-1">
                          {exp.position}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3 text-xs sm:text-sm text-[#94A3B8]">
                        <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/70 border border-slate-700/60">
                          <Calendar className="w-3.5 h-3.5 text-[#06B6D4]" />
                          {exp.period}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#94A3B8]" />
                          {exp.location}
                        </span>
                      </div>
                    </div>

                    <ul className="space-y-2.5">
                      {exp.responsibilities.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-3 text-sm text-[#94A3B8] leading-relaxed"
                        >
                          <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            CORE COMPETENCIES & TECHNICAL SKILLS (#skills)
        ================================================================== */}
        <section
          id="skills"
          className="py-20 sm:py-24 bg-[#111827]/45 border-y border-slate-800/60"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-bold tracking-[0.2em] text-[#06B6D4] uppercase">
                Capabilities &amp; Systems
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-2">
                CORE COMPETENCIES &amp; TECHNICAL SKILLS
              </h2>
            </div>

            {/* 4 Core Competency Cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-16">
              {CORE_COMPETENCIES.map((group) => {
                const Icon = group.icon;
                return (
                  <div key={group.title} className="glass-card glass-card-hover rounded-2xl p-6">
                    <div className="flex items-center gap-3 mb-5">
                      <div className="h-10 w-10 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/30 flex items-center justify-center">
                        <Icon className="w-5 h-5 text-[#06B6D4]" />
                      </div>
                      <h3 className="text-lg font-bold text-[#F8FAFC]">
                        {group.title}
                      </h3>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {group.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1.5 rounded-lg bg-[#0B1120]/80 border border-slate-700/70 text-xs sm:text-sm text-slate-200 hover:border-[#06B6D4]/50 transition-colors"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Interactive Technical Skills (Descriptive Levels - No Fake Percentages) */}
            <div>
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-8">
                <div>
                  <h3 className="text-2xl font-bold text-[#F8FAFC]">
                    Technical Systems &amp; Software
                  </h3>
                  <p className="text-sm text-[#94A3B8] mt-1">
                    Practical hands-on proficiency described by real operational usage.
                  </p>
                </div>

                {/* Filter Tabs */}
                <div className="inline-flex flex-wrap gap-1.5 p-1 rounded-xl bg-[#0B1120]/80 border border-slate-800">
                  {['All', 'Advanced', 'Experienced', 'Proficient'].map((lvl) => (
                    <button
                      key={lvl}
                      onClick={() => setSelectedTech(lvl)}
                      className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                        selectedTech === lvl
                          ? 'bg-[#3B82F6] text-white shadow'
                          : 'text-[#94A3B8] hover:text-white'
                      }`}
                    >
                      {lvl}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredTechSkills.map((tech) => {
                  const Icon = tech.icon;
                  return (
                    <div
                      key={tech.name}
                      className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between"
                    >
                      <div>
                        <div className="flex items-start justify-between gap-3 mb-4">
                          <div className="h-11 w-11 rounded-xl bg-slate-800/80 border border-slate-700/70 flex items-center justify-center">
                            <Icon className="w-5 h-5 text-[#06B6D4]" />
                          </div>
                          <span
                            className={`px-2.5 py-1 rounded-full text-[11px] font-semibold border ${tech.badgeClass}`}
                          >
                            {tech.level}
                          </span>
                        </div>
                        <h4 className="text-base font-bold text-[#F8FAFC]">
                          {tech.name}
                        </h4>
                        <p className="text-[11px] font-medium uppercase tracking-wider text-[#3B82F6] mt-0.5">
                          {tech.category}
                        </p>
                        <p className="text-sm text-[#94A3B8] mt-3 leading-relaxed">
                          {tech.description}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            EDUCATION (#education)
        ================================================================== */}
        <section id="education" className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-10">
              <span className="text-xs font-bold tracking-[0.2em] text-[#06B6D4] uppercase">
                Academic Background
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-2">
                EDUCATION
              </h2>
            </div>

            <div className="glass-card glass-card-hover rounded-2xl p-6 sm:p-8 max-w-4xl">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-5">
                <div className="flex items-start gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-gradient-to-br from-[#3B82F6]/20 to-[#06B6D4]/20 border border-[#3B82F6]/30 flex items-center justify-center shrink-0">
                    <GraduationCap className="w-7 h-7 text-[#06B6D4]" />
                  </div>
                  <div>
                    <h3 className="text-xl sm:text-2xl font-bold text-[#F8FAFC]">
                      Balongan Oil and Gas Academy (Akamigas Balongan)
                    </h3>
                    <p className="text-[#3B82F6] font-semibold mt-1">
                      Associate Degree in Fire &amp; Safety (A.Md.)
                    </p>
                  </div>
                </div>

                <div className="flex sm:flex-col sm:items-end gap-3 sm:gap-2">
                  <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-slate-800/80 border border-slate-700/60 text-xs font-medium text-[#94A3B8]">
                    <Calendar className="w-3.5 h-3.5 text-[#06B6D4]" />
                    2016 – 2020
                  </span>
                  <span className="inline-flex items-center px-3 py-1 rounded-lg bg-cyan-500/12 border border-cyan-500/30 text-xs font-bold text-cyan-300">
                    GPA: 3.20 / 4.00
                  </span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            CERTIFICATIONS (#certifications)
        ================================================================== */}
        <section
          id="certifications"
          className="py-20 sm:py-24 bg-[#111827]/45 border-y border-slate-800/60"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-12">
              <span className="text-xs font-bold tracking-[0.2em] text-[#06B6D4] uppercase">
                Continuous Learning
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#F8FAFC] mt-2">
                CERTIFICATIONS &amp; PROFESSIONAL DEVELOPMENT
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {CERTIFICATIONS.map((cert) => (
                <div
                  key={cert.title}
                  className="glass-card glass-card-hover rounded-2xl p-6 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-4">
                      <div className="h-10 w-10 rounded-xl bg-[#3B82F6]/15 border border-[#3B82F6]/30 flex items-center justify-center">
                        <Award className="w-5 h-5 text-[#06B6D4]" />
                      </div>
                      <span className="text-[11px] font-medium px-2.5 py-1 rounded-full bg-slate-800/80 text-[#94A3B8]">
                        {cert.type}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-[#F8FAFC] leading-snug">
                      {cert.title}
                    </h3>
                    <p className="text-sm text-[#3B82F6] font-medium mt-1.5">{cert.issuer}</p>
                    <p className="text-xs text-[#94A3B8] mt-1">{cert.date}</p>
                  </div>

                  <button
                    onClick={() =>
                      showToast(
                        `Certificate slot ready: attach PDF or image for "${cert.title}" anytime.`
                      )
                    }
                    className="mt-5 pt-3.5 border-t border-slate-800/80 inline-flex items-center gap-2 text-xs font-semibold text-[#94A3B8] hover:text-[#06B6D4] transition-colors cursor-pointer"
                  >
                    <Paperclip className="w-3.5 h-3.5" />
                    Certificate File Ready to Attach
                  </button>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ==================================================================
            PROFESSIONAL STRENGTHS & CAREER OBJECTIVE
        ================================================================== */}
        <section className="py-20 sm:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
            {/* Strengths */}
            <div>
              <div className="text-center max-w-2xl mx-auto mb-8">
                <span className="text-xs font-bold tracking-[0.2em] text-[#06B6D4] uppercase">
                  Core Attributes
                </span>
                <h2 className="text-2xl sm:text-3xl font-bold text-[#F8FAFC] mt-2">
                  PROFESSIONAL STRENGTHS
                </h2>
              </div>
              <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
                {STRENGTHS.map((strength) => (
                  <span
                    key={strength}
                    className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-[#111827]/90 border border-slate-700/70 text-sm font-medium text-[#F8FAFC] hover:border-[#06B6D4]/60 transition-colors"
                  >
                    <CheckCircle2 className="w-4 h-4 text-[#06B6D4]" />
                    {strength}
                  </span>
                ))}
              </div>
            </div>

            {/* Career Objective Card */}
            <div className="glass-card rounded-3xl p-7 sm:p-10 border border-[#3B82F6]/25 relative overflow-hidden">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#3B82F6]/10 blur-3xl pointer-events-none" />
              <div className="relative z-10 max-w-4xl">
                <div className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.18em] text-[#06B6D4] uppercase mb-3">
                  <Compass className="w-4 h-4" />
                  Career Objective
                </div>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#F8FAFC] mb-4">
                  READY FOR NEW PROFESSIONAL CHALLENGES
                </h3>
                <div className="space-y-3 text-sm sm:text-base text-[#94A3B8] leading-relaxed mb-7">
                  <p>
                    I am continuously seeking opportunities to contribute my experience in cost
                    accounting, inventory management, warehouse operations, and operational data
                    management.
                  </p>
                  <p>
                    I am particularly interested in opportunities that allow me to improve business
                    processes, strengthen inventory accuracy, support cost efficiency, and
                    contribute to operational excellence.
                  </p>
                  <p className="text-[#F8FAFC] font-medium">
                    I am open to opportunities in Indonesia and international environments.
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#94A3B8] mb-3">
                    Target Roles
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {TARGET_ROLES.map((role) => (
                      <span
                        key={role}
                        className="px-3.5 py-1.5 rounded-full bg-[#3B82F6]/12 border border-[#3B82F6]/30 text-xs sm:text-sm font-medium text-blue-200"
                      >
                        {role}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            CONTACT SECTION (#contact)
        ================================================================== */}
        <section
          id="contact"
          className="py-20 sm:py-28 bg-[#111827]/45 border-t border-slate-800/60"
        >
          <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <span className="text-xs font-bold tracking-[0.2em] text-[#06B6D4] uppercase">
              Get In Touch
            </span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-[#F8FAFC] mt-2">
              LET&apos;S CONNECT
            </h2>
            <p className="text-[#94A3B8] text-base sm:text-lg mt-4 max-w-2xl mx-auto">
              Have an opportunity or professional collaboration in mind? Feel free to contact me.
            </p>

            {/* Contact Info Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-10 text-left">
              <div className="glass-card rounded-2xl p-5">
                <MapPin className="w-5 h-5 text-[#06B6D4] mb-3" />
                <p className="text-xs text-[#94A3B8] uppercase tracking-wider font-semibold">
                  Location
                </p>
                <p className="text-sm text-[#F8FAFC] font-medium mt-1">
                  Majalengka, West Java, Indonesia
                </p>
              </div>
              <a
                href="mailto:ajisuntomo027@gmail.com"
                className="glass-card glass-card-hover rounded-2xl p-5 block"
              >
                <Mail className="w-5 h-5 text-[#06B6D4] mb-3" />
                <p className="text-xs text-[#94A3B8] uppercase tracking-wider font-semibold">
                  Email
                </p>
                <p className="text-sm text-[#F8FAFC] font-medium mt-1 break-all">
                  ajisuntomo027@gmail.com
                </p>
              </a>
              <a
                href="tel:+6285792070795"
                className="glass-card glass-card-hover rounded-2xl p-5 block"
              >
                <Phone className="w-5 h-5 text-[#06B6D4] mb-3" />
                <p className="text-xs text-[#94A3B8] uppercase tracking-wider font-semibold">
                  Phone / WhatsApp
                </p>
                <p className="text-sm text-[#F8FAFC] font-medium mt-1">+62 85792070795</p>
              </a>
              <a
                href="https://www.linkedin.com/in/aji-suntomo/"
                target="_blank"
                rel="noopener noreferrer"
                className="glass-card glass-card-hover rounded-2xl p-5 block"
              >
                <Linkedin className="w-5 h-5 text-[#06B6D4] mb-3" />
                <p className="text-xs text-[#94A3B8] uppercase tracking-wider font-semibold">
                  LinkedIn
                </p>
                <p className="text-sm text-[#3B82F6] font-medium mt-1 inline-flex items-center gap-1">
                  in/aji-suntomo <ExternalLink className="w-3 h-3" />
                </p>
              </a>
            </div>

            {/* Functional CTA Buttons */}
            <div className="flex flex-wrap items-center justify-center gap-4 mt-10">
              <a
                href="mailto:ajisuntomo027@gmail.com?subject=Professional%20Opportunity%20-%20Aji%20Suntomo"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#3B82F6] to-[#06B6D4] text-white font-semibold text-sm shadow-lg shadow-blue-500/25 hover:brightness-110 transition-all"
              >
                <Mail className="w-4 h-4" />
                Send an Email
              </a>
              <a
                href="https://www.linkedin.com/in/aji-suntomo/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-[#0B1120] border border-slate-700 text-[#F8FAFC] font-semibold text-sm hover:border-[#3B82F6]/60 transition-all"
              >
                <Linkedin className="w-4 h-4 text-[#06B6D4]" />
                Connect on LinkedIn
              </a>
              <button
                onClick={() => setCvModalOpen(true)}
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl border border-slate-700 text-[#94A3B8] hover:text-[#F8FAFC] hover:border-slate-500 font-semibold text-sm transition-all cursor-pointer"
              >
                <Download className="w-4 h-4" />
                Download CV
              </button>
            </div>
          </div>
        </section>
      </main>

      {/* ====================================================================
          FOOTER
      ==================================================================== */}
      <footer className="relative z-10 border-t border-slate-800/80 bg-[#0B1120] py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs sm:text-sm text-[#94A3B8]">
          <p>© 2026 Aji Suntomo. All rights reserved.</p>
          <p className="text-center sm:text-right">
            Cost Accounting • Inventory Control • Warehouse Operations
          </p>
        </div>
      </footer>

      {/* ====================================================================
          FLOATING BACK TO TOP BUTTON
      ==================================================================== */}
      {showBackToTop && (
        <button
          onClick={() => scrollToSection('home')}
          aria-label="Back to top"
          className="fixed bottom-6 right-6 z-40 h-11 w-11 rounded-xl bg-[#111827]/90 border border-[#3B82F6]/40 text-[#06B6D4] shadow-lg shadow-black/40 backdrop-blur-md flex items-center justify-center hover:bg-[#3B82F6] hover:text-white transition-all cursor-pointer"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
      )}

      {/* ====================================================================
          INTERACTIVE CV DOWNLOAD MODAL
      ==================================================================== */}
      {cvModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm">
          <div className="glass-card rounded-2xl max-w-lg w-full p-6 sm:p-7 border border-slate-700/80 shadow-2xl">
            <div className="flex items-start justify-between gap-4 mb-5">
              <div>
                <h3 className="text-xl font-bold text-[#F8FAFC]">
                  Download Resume / CV
                </h3>
                <p className="text-xs text-[#94A3B8] mt-1">
                  Aji Suntomo — Updated December 2026
                </p>
              </div>
              <button
                onClick={() => setCvModalOpen(false)}
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
                aria-label="Close modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3 mb-6">
              <a
                href="CV Aji Suntomo Updated 1226.pdf"
                download="CV Aji Suntomo Updated 1226.pdf"
                onClick={() =>
                  showToast('Attempting download of "CV Aji Suntomo Updated 1226.pdf"...')
                }
                className="w-full flex items-center justify-between p-4 rounded-xl bg-gradient-to-r from-[#3B82F6]/20 to-[#06B6D4]/15 border border-[#3B82F6]/40 hover:border-[#06B6D4] transition-all"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-[#06B6D4]" />
                  <div className="text-left">
                    <p className="text-sm font-semibold text-[#F8FAFC]">
                      Original PDF Resume
                    </p>
                    <p className="text-xs text-[#94A3B8]">
                      CV Aji Suntomo Updated 1226.pdf
                    </p>
                  </div>
                </div>
                <Download className="w-4 h-4 text-[#06B6D4]" />
              </a>

              <button
                onClick={handleDownloadPrintableCV}
                className="w-full flex items-center justify-between p-4 rounded-xl bg-[#0B1120]/80 border border-slate-700/80 hover:border-[#3B82F6]/60 transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <Printer className="w-5 h-5 text-[#3B82F6]" />
                  <div className="text-left">
                    <p className="text-sm font-semibold text-[#F8FAFC]">
                      Generate Printable Structured CV
                    </p>
                    <p className="text-xs text-[#94A3B8]">
                      Instant client-side HTML resume ready to Print / Save as PDF
                    </p>
                  </div>
                </div>
                <Download className="w-4 h-4 text-[#94A3B8]" />
              </button>
            </div>

            <button
              onClick={() => setCvModalOpen(false)}
              className="w-full py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sm font-medium text-slate-200 transition-colors cursor-pointer"
            >
              Close
            </button>
          </div>
        </div>
      )}

      {/* ====================================================================
          NON-INTRUSIVE TOAST NOTIFICATION
      ==================================================================== */}
      {toastMessage && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-xl bg-[#111827] border border-[#06B6D4]/40 text-sm text-[#F8FAFC] shadow-2xl flex items-center gap-2.5">
          <CheckCircle2 className="w-4 h-4 text-[#06B6D4] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}