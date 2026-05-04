import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useScroll, useSpring } from 'motion/react';
import { 
  Github, 
  Linkedin, 
  Mail, 
  ExternalLink, 
  ChevronRight, 
  Terminal, 
  Layers, 
  Cpu, 
  Globe, 
  Award, 
  BookOpen, 
  Code2,
  Database,
  Smartphone,
  Sparkles,
  ArrowRight,
  Menu,
  X
} from 'lucide-react';

// --- Data ---

const EXPERIENCE = [
  {
    company: "Square Yards",
    role: "Senior Software Engineer",
    period: "Aug 2023 – Present",
    location: "Mumbai, Maharashtra",
    highlights: [
      "Constructed CredIQ, a Home Loan disbursal platform, using React.js, Express.js, and MySQL.",
      "Spearheaded an AI-driven WhatsApp loan agent utilizing Gemini SDK and LangChain.",
      "Integrated third-party APIs from TransUnion CIBIL, ICICI Home Loans, and more.",
      "Architected an advanced Loan Gateway system with Redis-powered caching."
    ]
  },
  {
    company: "BITCS",
    role: "Software Development Engineer Intern",
    period: "May 2022 – July 2023",
    location: "Noida, Uttar Pradesh",
    highlights: [
      "Spearheaded the creation of MatriMilan, a matrimonial app built using React Native and Next.js.",
      "Co-structured frontend architecture to optimize application efficiency, decreasing load times by 25%."
    ]
  }
];

const PROJECTS = [
  {
    title: "CredIQ",
    tech: ["React.js", "Redux", "Express.js", "Node.js", "MySQL", "Redis"],
    description: "A comprehensive backend business logic layer for customer onboarding, loan eligibility, and multi-stage loan status tracking supporting 20K+ daily users.",
    link: "#"
  },
  {
    title: "MatriMilan",
    tech: ["React Native", "Next.js", "Expo", "MongoDB", "Firebase"],
    description: "A cross-platform matrimonial application with responsive UI flows ensuring consistent behavior across iOS, Android, and web platforms.",
    link: "#"
  },
  {
    title: "WhatsApp Loan Agent",
    tech: ["Node.js", "LangChain", "Pinecone", "Gemini SDK", "RAG"],
    description: "Intelligent conversational agent managing complex home loan inquiries, boosting lead conversion by 30% using RAG and semantic embeddings.",
    link: "#"
  }
];

const SKILLS = {
  "Languages": ["JavaScript", "TypeScript", "Python"],
  "Frontend": ["React.js", "React Native", "Next.js", "Redux", "Tailwind CSS"],
  "Backend": ["Node.js", "Express.js", "Socket.IO", "REST APIs"],
  "AI & Data": ["Gemini SDK", "LangChain", "RAG", "Prompt Engineering", "Vector Databases (Pinecone)"],
  "Databases": ["MySQL", "MongoDB", "Redis", "SQLite", "PostgreSQL"],
  "Tools": ["Git", "Docker", "Linux", "Postman", "CI/CD"]
};

// --- Components ---

const ScrollProgress = () => {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  return (
    <motion.div 
      className="fixed top-0 left-0 right-0 h-1 bg-orange-500 origin-left z-[100]"
      style={{ scaleX }}
    />
  );
};

const SectionHeading = ({ children, number }: { children: React.ReactNode, number: string }) => (
  <motion.div 
    initial={{ opacity: 0, x: -20 }}
    whileInView={{ opacity: 1, x: 0 }}
    viewport={{ once: true }}
    className="flex items-center gap-4 mb-16"
  >
    <span className="font-mono text-orange-500 text-sm font-bold tracking-tighter">{number}</span>
    <h2 className="text-4xl md:text-5xl font-display uppercase tracking-tight font-bold">{children}</h2>
    <div className="h-[1px] flex-1 bg-white/10" />
  </motion.div>
);

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${scrolled ? 'py-4 bg-[#030303]/80 backdrop-blur-xl border-b border-white/5' : 'py-8 bg-transparent'}`}>
      <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
        <motion.div 
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="text-2xl font-display uppercase tracking-wider font-extrabold"
        >
          Sahdev<span className="text-orange-500">.</span>
        </motion.div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-10">
          {['About', 'Experience', 'Projects', 'Skills'].map((item, i) => (
            <motion.a
              key={item}
              href={`#${item.toLowerCase()}`}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              whileHover={{ y: -2, color: '#f97316' }}
              className="text-xs uppercase tracking-[0.2em] font-bold text-white/50 hover:text-orange-500 transition-colors"
            >
              {item}
            </motion.a>
          ))}
        </div>

        {/* Mobile Toggle */}
        <motion.button 
          whileTap={{ scale: 0.9 }}
          className="md:hidden text-white p-2" 
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </motion.button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.95 }}
            className="absolute top-0 left-0 w-full min-h-screen bg-[#030303] flex items-center justify-center -z-10"
          >
            <div className="flex flex-col gap-8 text-center">
              {['About', 'Experience', 'Projects', 'Skills'].map((item, i) => (
                <motion.a
                  key={item}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: i * 0.1 }}
                  href={`#${item.toLowerCase()}`}
                  onClick={() => setIsOpen(false)}
                  className="text-4xl font-display uppercase tracking-tight font-bold text-white hover:text-orange-500"
                >
                  {item}
                </motion.a>
              ))}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
};

export default function App() {
  return (
    <div className="relative min-h-screen overflow-x-hidden">
      <ScrollProgress />
      <Navbar />
      
      {/* Background Decor */}
      <div className="fixed inset-0 -z-10 pointer-events-none">
        <motion.div 
          animate={{ 
            x: [0, 100, 0],
            y: [0, 50, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-20%] left-[-10%] w-[60%] h-[60%] bg-orange-600/10 blur-[140px] rounded-full" 
        />
        <motion.div 
          animate={{ 
            x: [0, -100, 0],
            y: [0, -50, 0],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-20%] right-[-10%] w-[60%] h-[60%] bg-blue-600/5 blur-[140px] rounded-full" 
        />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#030303_80%)]" />
      </div>

      <main className="max-w-7xl mx-auto px-6 pt-32 pb-24 space-y-40 md:space-y-64">
        
        {/* --- Hero Section --- */}
        <section id="about" className="min-h-[85vh] flex flex-col justify-center">
          <div className="space-y-8">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs font-mono font-bold text-orange-400 backdrop-blur-sm"
            >
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-orange-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-orange-500"></span>
              </span>
              AVAILABLE FOR NEW VENTURES
            </motion.div>

            <div className="space-y-2">
              <motion.h1
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
                className="text-7xl md:text-9xl lg:text-[11rem] font-display font-black leading-[0.85] tracking-tighter"
              >
                SAHDEV <br />
                <span className="text-gradient drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">RAI</span>
              </motion.h1>
            </div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 1, delay: 0.6 }}
              className="flex flex-col md:flex-row gap-12 md:items-end justify-between border-t border-white/10 pt-12"
            >
              <div className="max-w-2xl">
                <p className="text-xl md:text-2xl text-white/50 leading-[1.4] font-medium">
                  A precision-driven <span className="text-white">Senior Software Engineer</span> crafting highly 
                  scalable architectures and <span className="text-orange-500">intelligent AI agents</span> for the next 
                  generation of fintech.
                </p>
                
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 1.2 }}
                  className="mt-8 flex gap-6"
                >
                   <a href="#experience" className="group flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-white hover:text-orange-500 transition-colors">
                     Scroll to Explore <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
                   </a>
                </motion.div>
              </div>

              <div className="flex gap-4">
                {[
                  { icon: Github, href: "https://github.com/338-dev", color: "hover:bg-white hover:text-black" },
                  { icon: Linkedin, href: "https://linkedin.com/in/sahdev-rai", color: "hover:bg-blue-600 hover:text-white" },
                  { icon: Mail, href: "mailto:sahdevrai338@gmail.com", color: "hover:bg-orange-500 hover:text-black" }
                ].map((social, i) => (
                  <motion.a
                    key={i}
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: 1.4 + (i * 0.1) }}
                    whileHover={{ scale: 1.1, y: -5 }}
                    whileTap={{ scale: 0.9 }}
                    className={`p-4 rounded-2xl border border-white/10 bg-white/5 transition-all duration-300 ${social.color}`}
                  >
                    <social.icon size={22} />
                  </motion.a>
                ))}
              </div>
            </motion.div>
          </div>
        </section>

        {/* --- Experience Section --- */}
        <section id="experience">
          <SectionHeading number="01">Experience</SectionHeading>
          <div className="space-y-16">
            {EXPERIENCE.map((exp, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-100px" }}
                transition={{ duration: 0.8, delay: i * 0.1 }}
                className="group relative grid md:grid-cols-[1.5fr_3fr] gap-12 p-8 md:p-12 rounded-[2.5rem] glass-morphism overflow-hidden transition-all duration-700 hover:border-orange-500/50 hover:shadow-[0_0_50px_-20px_rgba(249,115,22,0.2)]"
              >
                <div className="space-y-6">
                  <div className="space-y-2">
                    <span className="text-orange-500 font-mono text-xs font-bold tracking-[0.2em] uppercase">{exp.period}</span>
                    <h3 className="text-3xl font-display font-bold group-hover:text-white transition-colors">{exp.role}</h3>
                    <p className="text-xl text-white/40 font-medium">@ {exp.company}</p>
                  </div>
                  <div className="flex items-center gap-2 text-sm text-white/30">
                    <Globe size={14} className="text-orange-500/50" />
                    {exp.location}
                  </div>
                </div>
                
                <div className="space-y-6">
                  <ul className="grid gap-6">
                    {exp.highlights.map((item, j) => (
                      <motion.li 
                        key={j} 
                        initial={{ opacity: 0, x: 10 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + (j * 0.1) }}
                        className="flex gap-4 text-lg text-white/50 leading-relaxed group-hover:text-white/80 transition-colors"
                      >
                        <div className="mt-2.5 w-1.5 h-1.5 rounded-full bg-orange-500 shrink-0" />
                        {item}
                      </motion.li>
                    ))}
                  </ul>
                </div>

                <div className="absolute top-0 right-0 w-2 h-full bg-gradient-to-b from-orange-500 to-transparent transform translate-x-full group-hover:translate-x-0 transition-transform duration-500" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* --- Projects Section --- */}
        <section id="projects">
          <SectionHeading number="02">Projects</SectionHeading>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {PROJECTS.map((project, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                whileHover={{ y: -10 }}
                className="group p-8 rounded-[2.5rem] glass-morphism flex flex-col justify-between border border-white/5 relative overflow-hidden h-full"
              >
                <div className="space-y-8 relative z-10">
                  <div className="flex justify-between items-start">
                    <div className="p-4 rounded-2xl bg-orange-500/10 text-orange-500 border border-orange-500/20 group-hover:bg-orange-500 group-hover:text-black transition-all duration-500">
                      {project.title === 'WhatsApp Loan Agent' ? <Cpu size={28} /> : project.title === 'CredIQ' ? <Terminal size={28} /> : <Smartphone size={28} />}
                    </div>
                    <motion.a 
                      href={project.link} 
                      whileHover={{ scale: 1.2, rotate: 45 }}
                      className="p-2 text-white/30 hover:text-white transition-colors"
                    >
                      <ExternalLink size={20} />
                    </motion.a>
                  </div>
                  
                  <div className="space-y-4">
                    <h3 className="text-2xl font-display font-bold group-hover:text-orange-500 transition-colors leading-tight">{project.title}</h3>
                    <p className="text-base text-white/50 leading-relaxed font-light">{project.description}</p>
                  </div>

                  <div className="flex flex-wrap gap-2 pt-4">
                    {project.tech.map((t, j) => (
                      <span key={j} className="text-[10px] font-mono font-bold px-3 py-1.5 rounded-lg bg-white/5 text-white/40 border border-white/10 group-hover:border-white/20 transition-colors">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="absolute -bottom-20 -right-20 w-40 h-40 bg-orange-500/10 blur-[60px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
              </motion.div>
            ))}
          </div>
        </section>

        {/* --- Skills Section --- */}
        <section id="skills" className="space-y-12">
          <SectionHeading number="03">Arsenal</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.entries(SKILLS).map(([category, items], i) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ borderColor: 'rgba(249,115,22,0.3)' }}
                className="p-8 rounded-[2rem] glass-morphism border border-white/5 group"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-10 h-10 rounded-xl bg-orange-500/10 flex items-center justify-center text-orange-500 group-hover:scale-110 transition-transform">
                    {category === 'Languages' ? <Code2 size={20} /> : category === 'Databases' ? <Database size={20} /> : <Layers size={20} />}
                  </div>
                  <h4 className="text-lg font-display font-bold tracking-tight uppercase">{category}</h4>
                </div>
                <div className="flex flex-wrap gap-3">
                  {items.map((item) => (
                    <motion.span 
                      key={item} 
                      whileHover={{ scale: 1.05, backgroundColor: 'rgba(255,255,255,0.1)' }}
                      className="text-sm font-medium px-4 py-2 rounded-xl bg-white/5 text-white/60 border border-white/5 hover:text-white transition-all cursor-default"
                    >
                      {item}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        {/* --- Achievements & Education --- */}
        <div className="grid lg:grid-cols-2 gap-12">
          <motion.section 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <h3 className="text-2xl font-display uppercase tracking-widest flex items-center gap-4 font-bold">
              <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                <BookOpen size={20} className="text-orange-500" />
              </div>
              Education
            </h3>
            <div className="p-10 rounded-[2.5rem] glass-morphism border-l-[6px] border-l-orange-500 relative overflow-hidden group">
              <div className="relative z-10 space-y-6">
                <div>
                  <h4 className="text-3xl font-display font-bold group-hover:text-orange-500 transition-colors">B.Tech in Information Technology</h4>
                  <p className="text-xl text-white/50 mt-2">Madhav Institute of Technology and Science, Gwalior</p>
                </div>
                <div className="flex justify-between items-center text-sm font-mono pt-4 border-t border-white/5">
                  <span className="text-white/30 font-bold bg-white/5 px-3 py-1 rounded-full uppercase tracking-tighter">2019 – 2023</span>
                  <div className="flex items-center gap-2">
                    <span className="text-white/40">CGPA</span>
                    <span className="text-2xl text-orange-500 font-black">8.24</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.section>

          <motion.section 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-10"
          >
            <h3 className="text-2xl font-display uppercase tracking-widest flex items-center gap-4 font-bold">
              <div className="w-10 h-10 rounded-full bg-orange-500/10 flex items-center justify-center">
                <Award size={20} className="text-orange-500" />
              </div>
              Accolades
            </h3>
            <div className="grid gap-4">
              {[
                { text: "Best Performer of the quarter", sub: "@ Square Yards (2023)" },
                { text: "4-star (1811) rating", sub: "on CodeChef" },
                { text: "Solved 220+ algorithmic problems", sub: "on LeetCode" }
              ].map((achievement, i) => (
                <motion.div 
                  key={i}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  transition={{ delay: i * 0.1 }}
                  whileHover={{ x: 15, scale: 1.02 }}
                  className="p-6 rounded-2xl glass-morphism flex items-center justify-between group cursor-default"
                >
                  <div className="flex items-center gap-5">
                    <div className="p-2 rounded-lg bg-orange-500/10 text-orange-500">
                      <Sparkles size={18} />
                    </div>
                    <div>
                      <p className="text-lg font-bold text-white/90 group-hover:text-orange-500 transition-colors">{achievement.text}</p>
                      <p className="text-sm text-white/40">{achievement.sub}</p>
                    </div>
                  </div>
                  <ChevronRight size={20} className="text-white/10 group-hover:text-orange-500 transition-colors" />
                </motion.div>
              ))}
            </div>
          </motion.section>
        </div>

        {/* --- Footer Section --- */}
        <footer className="pt-40 pb-12 text-center relative border-t border-white/5">
          <div className="max-w-4xl mx-auto space-y-16">
            <div className="space-y-8">
              <h2 className="text-7xl md:text-9xl font-display font-black tracking-tighter text-gradient leading-none">
                GET IN <br /> TOUCH
              </h2>
              <p className="text-xl md:text-2xl text-white/40 font-medium max-w-xl mx-auto leading-relaxed">
                I'm always looking for ambitious projects where I can push the 
                boundaries of <span className="text-white">AI</span> and <span className="text-white">Fintech</span>.
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-8 md:gap-20">
              {[
                { icon: Mail, label: "Email", val: "sahdevrai@gmail.com", href: "mailto:sahdevrai338@gmail.com" },
                { icon: Linkedin, label: "LinkedIn", val: "sahdev-rai", href: "https://linkedin.com/in/sahdev-rai" },
                { icon: Github, label: "GitHub", val: "338-dev", href: "https://github.com/338-dev" }
              ].map((item, i) => (
                <motion.a 
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noreferrer"
                  whileHover={{ y: -10 }}
                  className="flex flex-col items-center gap-4 group"
                >
                  <div className="w-20 h-20 rounded-[2rem] bg-white/5 border border-white/10 flex items-center justify-center text-white/40 group-hover:bg-orange-500 group-hover:text-black group-hover:border-orange-500 transition-all duration-500 group-hover:shadow-[0_0_30px_rgba(249,115,22,0.4)]">
                    <item.icon size={32} />
                  </div>
                  <div className="text-center">
                    <span className="text-[10px] uppercase tracking-[0.3em] font-mono font-black text-white/20">{item.label}</span>
                    <p className="text-sm font-bold mt-1 text-white/50 group-hover:text-white transition-colors">{item.val}</p>
                  </div>
                </motion.a>
              ))}
            </div>

            <div className="pt-20 text-[10px] uppercase tracking-[0.3em] font-mono text-white/20">
              &copy; {new Date().getFullYear()} Sahdev Rai &bull; Built with Precision
            </div>
          </div>
        </footer>

      </main>

      {/* Noise Texture Overlay */}
      <div className="fixed inset-0 pointer-events-none opacity-[0.03] grayscale mix-blend-overlay -z-50" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 400 400' xmlns='http://www.w3.org/2000/svg'%3colores='rgb(255,255,255)'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)'/%3E%3C/svg%3E")` }} />
    </div>
  );
}
