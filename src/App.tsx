/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronRight, 
  Download, 
  Code2, 
  Palette, 
  Briefcase, 
  GraduationCap, 
  User, 
  Menu, 
  X,
  Phone,
  MapPin,
  Trophy,
  Coffee
} from 'lucide-react';

/// --- Types ---
type Language = 'id' | 'en';

interface Project {
  id: number;
  title: string;
  description: { id: string; en: string };
  tags: string[];
  image: string;
  link: string;
  github?: string;
}

interface Experience {
  id: number;
  role: { id: string; en: string } | string;
  company: string;
  period: { id: string; en: string } | string;
  description: { id: string; en: string };
  skills: string[];
}

interface Education {
  id: number;
  degree: { id: string; en: string };
  school: string;
  period: string;
  details: { id: string; en: string };
}

// --- Data ---
const PROJECTS: Project[] = [
  {
    id: 1,
    title: "Sistem SPPD & Pajak Daerah",
    description: {
      id: "Pengembangan sistem Surat Perintah Perjalanan Dinas (SPPD) dan aplikasi pajak daerah terintegrasi perbankan untuk Pemerintah Kota Bukittinggi.",
      en: "Development of the Official Travel Order System (SPPD) and regional tax applications integrated with banking for the Bukittinggi City Government."
    },
    tags: ["Laravel", "MySQL", "API Integration"],
    image: "https://picsum.photos/seed/sppd/800/600",
    link: "https://sppd.bukittinggikota.go.id/",
  },
  {
    id: 2,
    title: "Profigo - Biomekanika",
    description: {
      id: "Platform riset dan analisis biomekanika berbasis web.",
      en: "Web-based platform for biomechanics research and analysis."
    },
    tags: ["Laravel", "Vue.js", "Research Tool"],
    image: "https://picsum.photos/seed/profigo/800/600",
    link: "https://profigo.gpt-biomekanika.id/",
  }
];

const EXPERIENCES: Experience[] = [
  {
    id: 1,
    role: { id: "Senior Analyst - Shift Lead", en: "Senior Analyst - Shift Lead" },
    company: "SPX Express Inuman Hub",
    period: { id: "Februari 2026 - Sekarang", en: "February 2026 - Present" },
    description: {
      id: "Mengawasi alur inbound/outbound paket, memimpin tim 65 personil (11 ops & 54 kurir), dan memastikan SLA terpenuhi.",
      en: "Oversaw inbound/outbound package flows, led a team of 65 personnel (11 ops & 54 couriers), and ensured SLA compliance."
    },
    skills: ["Operations", "Leadership", "Analytics"]
  },
  {
    id: 2,
    role: "Fullstack Developer",
    company: "Badan Keuangan",
    period: { id: "April 2022 - Januari 2026", en: "April 2022 - January 2026" },
    description: {
      id: "Membangun aplikasi pajak daerah dengan Laravel, integrasi API perbankan, dan pemeliharaan server Windows.",
      en: "Built regional tax applications with Laravel, integrated banking APIs, and maintained Windows servers."
    },
    skills: ["Laravel", "API", "Windows Server"]
  },
  {
    id: 3,
    role: "Web Developer",
    company: "PT Ajakan Digital Indonesia",
    period: "Agustus 2023 - Desember 2023",
    description: {
      id: "Pengembangan dan pemeliharaan fitur-fitur aplikasi berbasis web menggunakan Laravel dan Vue.js.",
      en: "Developed and maintained web-based application features using Laravel and Vue.js."
    },
    skills: ["Laravel", "Vue JS"]
  },
  {
    id: 4,
    role: "IT Support",
    company: "RSUD Teluk Kuantan",
    period: { id: "Februari 2022 - April 2022", en: "February 2022 - April 2022" },
    description: {
      id: "Pengelolaan jaringan, troubleshooting hardware, dan operator sistem informasi manajemen rumah sakit (SIMRS).",
      en: "Network management, hardware troubleshooting, and Hospital Management Information System (SIMRS) operator."
    },
    skills: ["Networking", "Troubleshooting", "SIMRS"]
  },
  {
    id: 5,
    role: "Web Developer",
    company: "PT Shifthink Digital Creative",
    period: { id: "Juli 2021 - Desember 2021", en: "July 2021 - December 2021" },
    description: {
      id: "Mengembangkan fitur-fitur inti untuk aplikasi berbasis web menggunakan framework Laravel.",
      en: "Developed core features for web-based applications using the Laravel framework."
    },
    skills: ["Laravel", "Collaboration"]
  }
];

const EDUCATION: Education[] = [
  {
    id: 1,
    degree: { id: "Sarjana Sistem Komputer", en: "Bachelor of Computer Systems" },
    school: "Universitas Putra Indonesia YPTK Padang",
    period: "2017 - 2021",
    details: {
      id: "Lulus dengan IPK 3.7. Fokus pada sistem perangkat keras dan integrasi perangkat lunak.",
      en: "Graduated with 3.7 GPA. Focused on hardware systems and software integration."
    }
  }
];

const SKILLS = [
  { 
    category: { id: "Hard Skills", en: "Hard Skills" }, 
    items: ["Laravel Framework", "Vue JS", "PostgreSQL", "MSSQL", "MongoDB", "PHP"] 
  },
  { 
    category: { id: "Tools & OS", en: "Tools & OS" }, 
    items: ["Git", "Windows Server", "Figma", "Docker", "VS Code"] 
  },
  { 
    category: { id: "Soft Skills", en: "Soft Skills" }, 
    items: {
      id: ["Kolaborasi Tim", "Komunikasi", "Adaptasi Teknologi Baru"],
      en: ["Team Collaboration", "Communication", "New Tech Adaptation"]
    }
  }
];

const TRANSLATIONS = {
  id: {
    nav: { home: "Beranda", experience: "Pengalaman", education: "Pendidikan", skills: "Keahlian", projects: "Proyek", contact: "Kontak", resume: "CV / Resume", downloadCvId: "Unduh CV (ID)", downloadCvEn: "Unduh CV (EN)" },
    hero: { availability: "Tersedia untuk Freelance & Full-time", title: "Saya Renal Eki Riyanto", subtitle: "Fullstack Web Developer", explorer: "Lihat Proyek", exp: "Tahun Pengalaman", projects: "Proyek Selesai", trusted: "Dipercaya untuk membangun solusi digital yang andal" },
    expSection: { label: "Jalur Karir", title: "Pengalaman Kerja", subtitle: "Pengembang Full Stack berpengalaman dengan keahlian kuat dalam membangun aplikasi web modern menggunakan Laravel dan Vue.js." },
    eduSection: { label: "Latar Belakang", title: "Riwayat Akademik", subtitle: "Pendidikan formal saya memberikan landasan pemikiran sistematis dalam pengembangan perangkat lunak.", levelLabel: "Tingkat Pendidikan", level: "Sarjana (S1)" },
    skillSection: { title: "Keahlian Utama", subtitle: "Saya terus mengikuti perkembangan teknologi terbaru untuk memberikan solusi terbaik bagi klien." },
    projectSection: { label: "Portofolio", title: "Karya Pilihan", subtitle: "Kumpulan proyek yang pernah saya kerjakan dalam pengembangan sistem informasi dan aplikasi web.", all: "Semua Proyek", caseStudy: "Lihat Detail" },
    contactSection: { label: "Hubungi Saya", title: "Mari bangun sesuatu yang <span class=\"text-slate-400 italic\">luar biasa</span> bersama.", email: "Email", phone: "Telepon", location: "Lokasi", nameLabel: "Nama Lengkap", subject: "Subjek", message: "Pesan", send: "Kirim Pesan", placeholderName: "Nama Anda", placeholderEmail: "email@anda.com", placeholderSubject: "Konsultasi Proyek", placeholderMessage: "Ceritakan rencana proyek Anda..." },
    footer: { subtitle: "Fullstack Web Developer berbasis di Riau." }
  },
  en: {
    nav: { home: "Home", experience: "Experience", education: "Education", skills: "Skills", projects: "Projects", contact: "Contact", resume: "CV / Resume", downloadCvId: "Download CV (ID)", downloadCvEn: "Download CV (EN)" },
    hero: { availability: "Available for Freelance & Full-time", title: "I'm Renal Eki Riyanto", subtitle: "Fullstack Web Developer", explorer: "Explore Projects", exp: "Years Experience", projects: "Projects Done", trusted: "Trusted to build reliable digital solutions" },
    expSection: { label: "Career Path", title: "Work Experience", subtitle: "Experienced Full Stack Developer with strong expertise in building modern web applications using Laravel and Vue.js." },
    eduSection: { label: "Background", title: "Academic History", subtitle: "My formal education provided a foundation for systematic thinking in software development.", levelLabel: "Education Level", level: "Bachelor's Degree" },
    skillSection: { title: "Power Tools", subtitle: "I stay at the forefront of technology to provide the best solutions for every project." },
    projectSection: { label: "Portfolio", title: "Selected Works", subtitle: "A collection of projects I've worked on in information systems and web application development.", all: "All Projects", caseStudy: "View Details" },
    contactSection: { label: "Get in Touch", title: "Let's build something <span class=\"text-slate-400 italic\">amazing</span> together.", email: "Email Me", phone: "Call Me", location: "Location", nameLabel: "Full Name", subject: "Subject", message: "Message", send: "Send Message", placeholderName: "Your Name", placeholderEmail: "email@you.com", placeholderSubject: "Project Inquiry", placeholderMessage: "Tell me about your amazing project..." },
    footer: { subtitle: "Fullstack Web Developer based in Riau." }
  }
};

export default function App() {
  const [lang, setLang] = useState<Language>('id');
  const t = TRANSLATIONS[lang];
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
      const sections = ['home', 'experience', 'education', 'skills', 'projects', 'contact'];
      const current = sections.find(section => {
        const element = document.getElementById(section);
        if (element) {
          const rect = element.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });
      if (current) setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const NavItem = ({ id, label }: { id: string, label: string }) => (
    <a 
      href={`#${id}`} 
      className={`nav-link ${activeSection === id ? 'nav-link-active' : 'text-slate-600'}`}
      onClick={() => setIsMenuOpen(false)}
    >
      {label}
    </a>
  );

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: { y: 0, opacity: 1 }
  };

  return (
    <div className="min-h-screen relative overflow-x-hidden selection:bg-accent selection:text-white">
      {/* Background Decor */}
      <div className="fixed inset-0 bg-grid -z-20 pointer-events-none opacity-50" />
      <div className="fixed top-0 left-0 w-full h-full -z-10 pointer-events-none overflow-hidden">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-accent/10 rounded-full blur-[120px] animate-blob" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-400/10 rounded-full blur-[120px] animate-blob animation-delay-2000" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[30%] h-[30%] bg-indigo-400/5 rounded-full blur-[100px] animate-blob animation-delay-4000" />
      </div>

      {/* Navigation */}
      <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-white/70 backdrop-blur-md border-b border-slate-200 py-3 shadow-sm' : 'bg-transparent py-5'}`}>
        <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="flex items-center gap-2 font-display text-2xl font-bold bg-gradient-to-r from-brand to-accent bg-clip-text text-transparent cursor-pointer"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          >
            <div className="w-10 h-10 rounded-xl bg-brand flex items-center justify-center text-white text-lg shadow-lg shadow-brand/20">R</div>
            Renal.dev
          </motion.div>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            <NavItem id="home" label={t.nav.home} />
            <NavItem id="experience" label={t.nav.experience} />
            <NavItem id="education" label={t.nav.education} />
            <NavItem id="skills" label={t.nav.skills} />
            <NavItem id="projects" label={t.nav.projects} />
            <NavItem id="contact" label={t.nav.contact} />
            
            <div className="flex items-center ml-4 mr-2 bg-slate-100 rounded-lg p-1">
              <button 
                onClick={() => setLang('id')}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${lang === 'id' ? 'bg-white text-brand shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                ID
              </button>
              <button 
                onClick={() => setLang('en')}
                className={`px-3 py-1 text-xs font-bold rounded-md transition-all ${lang === 'en' ? 'bg-white text-brand shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
              >
                EN
              </button>
            </div>

            <div className="flex items-center gap-2 ml-4">
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://drive.google.com/file/d/1vaET7zAj_An-oLnq8jFVIMGFbgd--ooG/view?usp=sharing"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-brand text-white text-xs font-bold rounded-xl hover:bg-brand-light transition-all shadow-md shadow-brand/10 flex items-center gap-2"
              >
                <Download size={14} /> ID
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                href="https://drive.google.com/file/d/15rezxCw-mzVoKLxX-AMxXideknq-89eD/view?usp=drive_link"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-2 bg-slate-800 text-white text-xs font-bold rounded-xl hover:bg-slate-700 transition-all shadow-md shadow-slate-200 flex items-center gap-2"
              >
                <Download size={14} /> EN
              </motion.a>
            </div>
          </div>

          {/* Mobile Nav Toggle */}
          <button 
            className="md:hidden p-2 text-slate-800 focus:outline-none"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <AnimatePresence mode="wait">
              <motion.div
                key={isMenuOpen ? 'close' : 'menu'}
                initial={{ rotate: -90, opacity: 0 }}
                animate={{ rotate: 0, opacity: 1 }}
                exit={{ rotate: 90, opacity: 0 }}
              >
                {isMenuOpen ? <X size={28} /> : <Menu size={28} />}
              </motion.div>
            </AnimatePresence>
          </button>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMenuOpen && (
            <motion.div 
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="md:hidden absolute top-full left-0 right-0 bg-white border-b border-slate-200 shadow-xl"
            >
              <div className="flex flex-col p-8 gap-6 text-center">
                <NavItem id="home" label={t.nav.home} />
                <NavItem id="experience" label={t.nav.experience} />
                <NavItem id="education" label={t.nav.education} />
                <NavItem id="skills" label={t.nav.skills} />
                <NavItem id="projects" label={t.nav.projects} />
                <NavItem id="contact" label={t.nav.contact} />
                
                <div className="flex items-center justify-center gap-4 bg-slate-50 p-4 rounded-2xl">
                  <span className="text-sm font-bold text-slate-400">Language:</span>
                  <div className="flex gap-2">
                    <button onClick={() => setLang('id')} className={`px-4 py-2 rounded-xl text-sm font-bold ${lang === 'id' ? 'bg-brand text-white' : 'bg-white text-slate-500 border border-slate-200'}`}>ID</button>
                    <button onClick={() => setLang('en')} className={`px-4 py-2 rounded-xl text-sm font-bold ${lang === 'en' ? 'bg-brand text-white' : 'bg-white text-slate-500 border border-slate-200'}`}>EN</button>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <a 
                    href="https://drive.google.com/file/d/1vaET7zAj_An-oLnq8jFVIMGFbgd--ooG/view?usp=sharing"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-4 bg-brand text-white font-bold rounded-2xl shadow-lg text-sm"
                  >
                    <Download size={18} /> {t.nav.downloadCvId}
                  </a>
                  <a 
                    href="https://drive.google.com/file/d/15rezxCw-mzVoKLxX-AMxXideknq-89eD/view?usp=drive_link"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center justify-center gap-2 py-4 bg-slate-800 text-white font-bold rounded-2xl shadow-lg text-sm"
                  >
                    <Download size={18} /> {t.nav.downloadCvEn}
                  </a>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      {/* Hero Section */}
      <section id="home" className="relative min-h-[90vh] flex items-center pt-20 overflow-hidden">
        <div className="section-container grid lg:grid-cols-[1.2fr,0.8fr] gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <motion.div 
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/5 border border-accent/10 text-accent text-sm font-bold mb-8"
            >
              <span className="w-2 h-2 rounded-full bg-accent animate-pulse" />
              {t.hero.availability}
            </motion.div>
            
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold mb-8 leading-[1] tracking-tighter">
              {t.hero.title.split(' ').map((word, i, arr) => 
                i >= arr.length - 2 ? (
                  <span key={i} className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-indigo-500">{word} </span>
                ) : word + ' '
              )}
            </h1>
            
            <p className="text-lg md:text-xl text-slate-600 mb-12 leading-relaxed max-w-2xl font-medium">
              {t.hero.subtitle}
            </p>
            
            <div className="flex flex-wrap items-center gap-6">
              <motion.a 
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                href="#projects" 
                className="btn-primary"
              >
                {t.hero.explorer} <ChevronRight size={20} />
              </motion.a>
              
              <div className="flex items-center gap-2 p-1.5 bg-white/50 backdrop-blur-md rounded-2xl border border-slate-200">
                <motion.a whileHover={{ y: -3, color: '#333' }} href="https://github.com/renalekiriyanto" target="_blank" className="p-3 text-slate-600 transition-colors"><Github size={22} /></motion.a>
                <motion.a whileHover={{ y: -3, color: '#0a66c2' }} href="https://www.linkedin.com/in/renal-eki-riyanto-3561b1140/" target="_blank" className="p-3 text-slate-600 transition-colors"><Linkedin size={22} /></motion.a>
                <motion.a whileHover={{ y: -3, color: '#ea4335' }} href="mailto:renalekiriyanto@gmail.com" className="p-3 text-slate-600 transition-colors"><Mail size={22} /></motion.a>
              </div>
            </div>

            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="mt-16 flex items-center gap-8"
            >
              <div>
                <p className="text-2xl font-bold font-display">4+</p>
                <p className="text-sm text-slate-500 font-medium">{t.hero.exp}</p>
              </div>
              <div className="w-px h-8 bg-slate-200" />
              <div>
                <p className="text-2xl font-bold font-display">25+</p>
                <p className="text-sm text-slate-500 font-medium">{t.hero.projects}</p>
              </div>
            </motion.div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: 5 }}
            animate={{ opacity: 1, scale: 1, rotate: 0 }}
            transition={{ duration: 1, ease: "easeOut" }}
            className="relative hidden lg:block"
          >
            <div className="relative z-10 w-full aspect-[4/5] rounded-[4rem] overflow-hidden border-[12px] border-white shadow-[0_32px_64px_-16px_rgba(0,0,0,0.15)]">
              <img 
                src="https://picsum.photos/seed/eky-modern/1000/1250" 
                alt="Portrait" 
                className="w-full h-full object-cover grayscale-[20%] hover:grayscale-0 transition-all duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Decors */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 w-24 h-24 bg-accent/20 rounded-3xl blur-2xl -z-10" 
            />
            <motion.div 
              animate={{ y: [0, 10, 0] }}
              transition={{ repeat: Infinity, duration: 5, ease: "easeInOut" }}
              className="absolute -bottom-8 -left-8 w-32 h-32 bg-indigo-500/10 rounded-full blur-2xl -z-10" 
            />
            
            <div className="absolute -right-8 top-1/4 glass p-6 rounded-3xl shadow-2xl z-20 space-y-4 max-w-[200px]">
              <div className="flex -space-x-3">
                {[1, 2, 3, 4].map(i => (
                  <div key={i} className="w-8 h-8 rounded-full border-2 border-white bg-slate-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/100?img=${i+10}`} alt="User" />
                  </div>
                ))}
                <div className="w-8 h-8 rounded-full border-2 border-white bg-accent flex items-center justify-center text-[10px] text-white font-bold">+10</div>
              </div>
              <p className="text-xs font-bold text-slate-800 leading-tight">{t.hero.trusted}</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="bg-slate-900 text-white relative overflow-hidden py-32">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-accent/10 blur-[150px] -z-0" />
        <div className="section-container relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-end gap-10 mb-20">
            <div className="max-w-2xl">
              <span className="text-accent font-bold uppercase tracking-widest text-xs mb-4 block">{t.expSection.label}</span>
              <h2 className="text-4xl md:text-7xl font-bold mb-8 tracking-tighter">{t.expSection.title} <span className="italic font-display font-light text-slate-400">Experience</span>.</h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                {t.expSection.subtitle}
              </p>
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            {EXPERIENCES.map((exp, idx) => (
              <motion.div
                key={exp.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="glass-dark p-8 md:p-12 rounded-[3rem] border border-white/5 group hover:border-accent/30 transition-all flex flex-col h-full"
              >
                <div className="flex justify-between items-start mb-8">
                  <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-accent group-hover:scale-110 transition-transform">
                    <Briefcase size={28} />
                  </div>
                  <span className="text-xs font-bold text-slate-500 tracking-widest uppercase py-2 px-4 rounded-full border border-white/10">
                    {typeof exp.period === 'string' ? exp.period : exp.period[lang]}
                  </span>
                </div>
                <h3 className="text-2xl font-bold mb-2">
                  {typeof exp.role === 'string' ? exp.role : exp.role[lang]}
                </h3>
                <p className="text-accent font-semibold mb-6">{exp.company}</p>
                <p className="text-slate-400 leading-relaxed mb-8 group-hover:text-slate-300 transition-colors">
                  {exp.description[lang]}
                </p>
                <div className="mt-auto flex flex-wrap gap-2">
                  {exp.skills.map(s => (
                    <span key={s} className="px-3 py-1 bg-white/5 rounded-lg text-xs font-bold text-slate-500 border border-white/5">{s}</span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="bg-surface relative py-32 overflow-hidden">
        <div className="section-container">
          <div className="grid lg:grid-cols-[1fr,1.5fr] gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="text-accent font-bold uppercase tracking-widest text-xs mb-4 block">{t.eduSection.label}</span>
              <h2 className="text-4xl md:text-6xl font-bold mb-8">{t.eduSection.title.split(' ').slice(0, -1).join(' ')} <span className="text-accent">{t.eduSection.title.split(' ').slice(-1)}</span>.</h2>
              <p className="text-slate-500 text-lg leading-relaxed mb-10">
                {t.eduSection.subtitle}
              </p>
              <div className="p-8 bg-white rounded-3xl border border-slate-100 shadow-sm flex items-center gap-6">
                <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
                  <GraduationCap size={32} />
                </div>
                <div>
                  <p className="text-slate-400 text-sm font-bold uppercase tracking-wider">{t.eduSection.levelLabel}</p>
                  <p className="text-xl font-bold text-slate-800">{t.eduSection.level}</p>
                </div>
              </div>
            </motion.div>

            <div className="space-y-6">
              {EDUCATION.map((edu, idx) => (
                <motion.div
                  key={edu.id}
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: idx * 0.1 }}
                  viewport={{ once: true }}
                  className="bg-white p-10 rounded-[3rem] border border-slate-100 shadow-sm hover:shadow-xl transition-all relative overflow-hidden group"
                >
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full -translate-y-1/2 translate-x-1/2 group-hover:scale-150 transition-transform duration-500" />
                  <div className="relative z-10">
                    <div className="flex flex-wrap justify-between items-start gap-4 mb-6">
                      <span className="px-4 py-1.5 bg-slate-900 text-white rounded-full text-xs font-bold">{edu.period}</span>
                    </div>
                    <h3 className="text-3xl font-bold mb-4">{edu.degree[lang]}</h3>
                    <p className="text-accent text-xl font-bold mb-4">{edu.school}</p>
                    <p className="text-slate-500 leading-relaxed text-lg">{edu.details[lang]}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="bg-surface relative pt-32 pb-48">
        <div className="section-container">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-4xl md:text-6xl font-bold mb-6"
            >
              {t.skillSection.title.split(' ').slice(0, -1).join(' ')} <span className="text-accent underline decoration-slate-200">{t.skillSection.title.split(' ').slice(-1)}</span>.
            </motion.h2>
            <p className="text-slate-500 text-lg">{t.skillSection.subtitle}</p>
          </div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-8"
          >
            {SKILLS.map((set, idx) => (
              <motion.div
                key={typeof set.category === 'string' ? set.category : set.category[lang]}
                variants={itemVariants}
                className="group relative p-1 transition-all"
              >
                <div className="absolute inset-0 bg-gradient-to-br from-accent to-indigo-500 rounded-[3rem] opacity-0 group-hover:opacity-10 transition-opacity" />
                <div className="relative h-full bg-white rounded-[2.8rem] p-10 border border-slate-100 shadow-sm group-hover:shadow-xl transition-all">
                  <div className="w-16 h-16 rounded-3xl bg-slate-50 flex items-center justify-center text-accent mb-8 group-hover:bg-accent group-hover:text-white transition-all duration-500">
                    {idx === 0 ? <Code2 size={32} /> : idx === 1 ? <Briefcase size={32} /> : <Palette size={32} />}
                  </div>
                  <h3 className="text-2xl font-bold mb-6">{typeof set.category === 'string' ? set.category : set.category[lang]}</h3>
                  <div className="flex flex-wrap gap-2">
                    {Array.isArray(set.items) ? set.items.map(item => (
                      <span key={item} className="px-4 py-2 bg-slate-50 rounded-xl text-sm font-semibold text-slate-600 group-hover:bg-slate-100 transition-colors">
                        {item}
                      </span>
                    )) : set.items[lang].map(item => (
                      <span key={item} className="px-4 py-2 bg-slate-50 rounded-xl text-sm font-semibold text-slate-600 group-hover:bg-slate-100 transition-colors">
                        {item}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>

        {/* Decorative Divider */}
        <div className="absolute bottom-0 left-0 w-full overflow-hidden leading-[0] fill-brand -rotate-180">
          <svg viewBox="0 0 1200 120" preserveAspectRatio="none" className="relative block h-[120px] w-full">
            <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" />
          </svg>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="bg-brand text-white py-32 overflow-hidden relative">
        <div className="absolute top-0 left-0 w-full h-[30%] bg-gradient-to-b from-surface/20 to-transparent pointer-events-none" />
        <div className="section-container relative z-10">
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="flex flex-col md:flex-row justify-between items-end gap-10 mb-24"
          >
            <div className="max-w-2xl">
              <span className="text-accent font-bold uppercase tracking-widest text-xs mb-4 block">{t.projectSection.label}</span>
              <h2 className="text-4xl md:text-7xl font-bold mb-8 tracking-tighter">{t.projectSection.title.split(' ')[0]} <span className="italic font-display font-light text-slate-400">{t.projectSection.title.split(' ')[1]}</span>.</h2>
              <p className="text-slate-400 text-lg leading-relaxed">
                {t.projectSection.subtitle}
              </p>
            </div>
            <motion.a 
              whileHover={{ scale: 1.05 }}
              href="#" 
              className="inline-flex items-center gap-3 text-lg font-bold border-b-2 border-accent pb-2 hover:text-accent transition-colors"
            >
              {t.projectSection.all} <Github />
            </motion.a>
          </motion.div>

          <div className="grid lg:grid-cols-2 gap-12">
            {PROJECTS.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.15 }}
                viewport={{ once: true }}
                className="group relative flex flex-col h-full bg-brand-light/50 border border-white/5 rounded-[3rem] overflow-hidden hover:border-white/20 transition-all duration-500"
              >
                <div className="aspect-video relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-brand/60 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-6">
                    <motion.a whileHover={{ y: -5 }} href={project.link} className="w-14 h-14 bg-white text-brand rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-all shadow-2xl"><ExternalLink size={24} /></motion.a>
                    {project.github && <motion.a whileHover={{ y: -5 }} href={project.github} className="w-14 h-14 bg-white text-brand rounded-full flex items-center justify-center hover:bg-accent hover:text-white transition-all shadow-2xl"><Github size={24} /></motion.a>}
                  </div>
                </div>
                
                <div className="p-12 flex flex-col flex-grow">
                  <div className="flex flex-wrap gap-3 mb-6">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] font-black uppercase tracking-[0.2em] px-3 py-1 bg-white/5 border border-white/10 rounded-full text-slate-300">
                        {tag}
                      </span>
                    ))}
                  </div>
                  <h3 className="text-3xl font-bold mb-4 group-hover:text-accent duration-300">{project.title}</h3>
                  <p className="text-slate-400 leading-relaxed text-lg mb-10">
                    {project.description[lang]}
                  </p>
                  <div className="mt-auto pt-8 border-t border-white/5">
                    <a href={project.link} className="inline-flex items-center gap-2 font-bold group-hover:translate-x-2 transition-transform">
                      {t.projectSection.caseStudy} <ChevronRight size={18} className="text-accent" />
                    </a>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-32 md:py-48 bg-surface">
        <div className="section-container">
          <div className="grid lg:grid-cols-[0.7fr,1.3fr] gap-16 items-center bg-white rounded-[4rem] p-8 md:p-16 shadow-[0_40px_100px_-20px_rgba(0,0,0,0.08)] border border-slate-100 overflow-hidden relative">
            <div className="absolute -top-24 -left-24 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
            <div className="absolute -bottom-24 -right-24 w-64 h-64 bg-indigo-500/5 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <span className="text-accent font-bold uppercase tracking-widest text-xs mb-4 block">{t.contactSection.label}</span>
              <h2 className="text-5xl font-bold mb-10 tracking-tighter leading-tight" dangerouslySetInnerHTML={{ __html: t.contactSection.title.replace('amazing', '<span className="text-slate-400 italic">amazing</span>').replace('luar biasa', '<span className="text-slate-400 italic">luar biasa</span>') }} />
              
              <div className="space-y-8">
                <motion.div whileHover={{ x: 5 }} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-800 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{t.contactSection.email}</p>
                    <p className="text-lg font-bold text-slate-800">renalekiriyanto@gmail.com</p>
                  </div>
                </motion.div>
                <motion.div whileHover={{ x: 5 }} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-800 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{t.contactSection.phone}</p>
                    <p className="text-lg font-bold text-slate-800">0823-9046-0261</p>
                  </div>
                </motion.div>
                <motion.div whileHover={{ x: 5 }} className="flex items-center gap-6 group">
                  <div className="w-14 h-14 rounded-2xl bg-slate-50 flex items-center justify-center text-slate-800 group-hover:bg-accent group-hover:text-white transition-all duration-300">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-1">{t.contactSection.location}</p>
                    <p className="text-lg font-bold text-slate-800">Riau, Indonesia</p>
                  </div>
                </motion.div>
              </div>
            </div>

            <div className="relative z-10 bg-slate-50/50 p-6 md:p-12 rounded-[3rem] border border-slate-100">
              <form className="grid sm:grid-cols-2 gap-8">
                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-700 ml-1 uppercase tracking-wider">{t.contactSection.nameLabel}</label>
                  <input type="text" placeholder={t.contactSection.placeholderName} className="w-full px-6 py-5 bg-white rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent transition-all shadow-sm font-medium" />
                </div>
                <div className="space-y-3">
                  <label className="text-sm font-bold text-slate-700 ml-1 uppercase tracking-wider">Email Address</label>
                  <input type="email" placeholder={t.contactSection.placeholderEmail} className="w-full px-6 py-5 bg-white rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent transition-all shadow-sm font-medium" />
                </div>
                <div className="sm:col-span-2 space-y-3">
                  <label className="text-sm font-bold text-slate-700 ml-1 uppercase tracking-wider">{t.contactSection.subject}</label>
                  <input type="text" placeholder={t.contactSection.placeholderSubject} className="w-full px-6 py-5 bg-white rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent transition-all shadow-sm font-medium" />
                </div>
                <div className="sm:col-span-2 space-y-3">
                  <label className="text-sm font-bold text-slate-700 ml-1 uppercase tracking-wider">{t.contactSection.message}</label>
                  <textarea rows={5} placeholder={t.contactSection.placeholderMessage} className="w-full px-6 py-5 bg-white rounded-2xl border border-slate-200 focus:outline-none focus:ring-2 focus:ring-accent transition-all shadow-sm font-medium resize-none" />
                </div>
                <div className="sm:col-span-2">
                  <motion.button 
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    type="submit" 
                    className="w-full py-6 bg-brand text-white font-black text-xl rounded-2xl shadow-2xl shadow-brand/20 hover:bg-brand-light transition-all flex items-center justify-center gap-3 tracking-tight"
                  >
                    {t.contactSection.send} <ChevronRight />
                  </motion.button>
                </div>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-20 bg-brand text-white overflow-hidden relative">
        <div className="section-container relative z-10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-12 mb-20">
            <div className="flex flex-col items-center md:items-start gap-4">
              <div className="flex items-center gap-3 font-display text-3xl font-bold">
                <div className="w-10 h-10 rounded-xl bg-accent flex items-center justify-center text-white text-base">R</div>
                Renal.dev
              </div>
              <p className="text-slate-400 font-medium">{t.footer.subtitle}</p>
            </div>
            
            <div className="flex gap-4">
              {[
                { name: 'Github', url: 'https://github.com/renalekiriyanto' },
                { name: 'Linkedin', url: 'https://www.linkedin.com/in/renal-eki-riyanto-3561b1140/' },
                { name: 'Instagram', url: 'https://www.instagram.com/renalekiriyanto_/' }
              ].map(social => (
                <motion.a 
                  key={social.name}
                  whileHover={{ y: -5, background: '#3b82f6', color: '#fff' }}
                  href={social.url}
                  target="_blank"
                  className="px-6 py-3 bg-white/5 border border-white/10 rounded-xl text-sm font-bold text-slate-300 transition-all"
                >
                  {social.name}
                </motion.a>
              ))}
            </div>
          </div>
          
          <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6 text-slate-500 text-sm font-medium">
            <p>© 2026 Renal Eki Riyanto. Built with ❤️ and modern tech.</p>
            <div className="flex gap-10">
              <a href="#" className="hover:text-accent transition-colors">Privacy</a>
              <a href="#" className="hover:text-accent transition-colors">Terms</a>
              <a href="#" className="hover:text-accent transition-colors">Cookies</a>
            </div>
          </div>
        </div>
        
        {/* Giant Bg Text */}
        <div className="absolute -bottom-20 left-1/2 -translate-x-1/2 text-[20vw] font-black text-white/5 whitespace-nowrap pointer-events-none select-none uppercase">
          RENAL DEV
        </div>
      </footer>
    </div>
  );
}
