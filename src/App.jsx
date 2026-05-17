import { useState, useEffect, useRef } from "react";
import { Routes, Route, Link, useLocation } from "react-router-dom";
import { Github, Linkedin, Mail, Phone, MapPin, ExternalLink, Code2, ChevronRight, Terminal, Cpu, Database, Globe, ArrowUpRight, Menu, X } from "lucide-react";
import { motion, useInView, AnimatePresence } from "framer-motion";

const projects = [
  {
    title: "Lost & Found Management System",
    desc: "Full-stack lost and found platform with authentication and image upload. Built with Django REST Framework and React.",
    link: "https://lost-found-by-satyam.onrender.com/",
    github: "https://github.com/satyam-github-hacking",
    tags: ["Django", "React", "PostgreSQL", "REST API"],
    color: "cyan",
  },
  {
    title: "E-Commerce Web Application",
    desc: "Modern ecommerce platform with JWT authentication, payment integration and a full admin dashboard.",
    link: "https://shopease-seven-xi.vercel.app/",
    github: "https://github.com/satyam-github-hacking/shopease",
    tags: ["React", "Node.js", "MongoDB", "JWT"],
    color: "blue",
  },
  {
    title: "Real-Time Chat Application",
    desc: "Real-time messaging app using Django Channels and WebSockets with live user presence.",
    link: "https://chatapp-new-inky.vercel.app/",
    github: "https://github.com/satyam-github-hacking/chatapp-new",
    tags: ["Django", "WebSockets", "Channels", "React"],
    color: "purple",
  },
];

const skills = [
  { category: "Frontend", icon: <Globe size={20} />, items: ["React.js", "Next.js", "TypeScript", "Tailwind CSS", "HTML/CSS", "JavaScript"] },
  { category: "Backend", icon: <Terminal size={20} />, items: ["Python", "Django", "DRF", "Node.js", "Express.js", "WebSockets"] },
  { category: "Database", icon: <Database size={20} />, items: ["PostgreSQL", "MongoDB", "Redis", "MySQL"] },
  { category: "DevOps & Tools", icon: <Cpu size={20} />, items: ["Docker", "AWS", "CI/CD", "GitHub", "Postman", "VS Code"] },
];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } },
};

const stagger = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1 } },
};

function AnimatedSection({ children, className = "" }) {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      variants={stagger}
      initial="hidden"
      animate={inView ? "visible" : "hidden"}
      className={className}
    >
      {children}
    </motion.div>
  );
}

function TypeWriter({ words }) {
  const [index, setIndex] = useState(0);
  const [subIndex, setSubIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const word = words[index];
    if (!deleting && subIndex === word.length) {
      const t = setTimeout(() => setDeleting(true), 1800);
      return () => clearTimeout(t);
    }
    if (deleting && subIndex === 0) {
      setDeleting(false);
      setIndex((i) => (i + 1) % words.length);
      return;
    }
    const t = setTimeout(() => {
      setSubIndex((s) => s + (deleting ? -1 : 1));
    }, deleting ? 50 : 80);
    return () => clearTimeout(t);
  }, [subIndex, deleting, index, words]);

  return (
    <span className="gradient-text">
      {words[index].substring(0, subIndex)}
      <span className="cursor-blink text-cyan-400">|</span>
    </span>
  );
}

function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); }, [location]);

  const links = ["Home", "Projects", "Blog", "Contact"];
  const paths = { Home: "/", Projects: "/projects", Blog: "/blog", Contact: "/contact" };

  return (
    <motion.nav
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-slate-950/90 backdrop-blur-xl border-b border-cyan-900/30 shadow-lg shadow-cyan-950/20" : "bg-transparent"}`}
    >
      <div className="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
        <Link to="/">
          <motion.div whileHover={{ scale: 1.05 }} className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-xs font-bold text-white font-mono">SC</div>
            <span className="font-bold text-white tracking-wide">Satyam<span className="text-cyan-400">.</span></span>
          </motion.div>
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <Link key={l} to={paths[l]} className={`nav-link ${location.pathname === paths[l] ? "!text-cyan-400" : ""}`}>{l}</Link>
          ))}
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="mailto:satyamipl1456@gmail.com"
            className="btn-primary px-4 py-2 rounded-lg text-sm"
          >
            <span>Hire Me</span>
          </motion.a>
        </div>

        <button className="md:hidden text-slate-400 hover:text-white" onClick={() => setOpen(!open)}>
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-slate-950/95 backdrop-blur-xl border-t border-cyan-900/30 px-6 pb-6"
          >
            {links.map((l) => (
              <Link key={l} to={paths[l]} className="block py-3 text-slate-300 hover:text-cyan-400 border-b border-slate-800/50">{l}</Link>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

function Home() {
  return (
    <div className="grid-bg min-h-screen">
      {/* Hero */}
      <section className="relative pt-36 pb-24 px-6 max-w-6xl mx-auto overflow-hidden">
        {/* Background orbs */}
        <div className="absolute top-20 right-0 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

        <motion.div variants={stagger} initial="hidden" animate="visible" className="relative z-10">
          <motion.div variants={fadeUp} className="flex items-center gap-2 mb-6">
            <div className="pulse-dot w-2 h-2 rounded-full bg-cyan-400" />
            <span className="section-tag">Available for work</span>
          </motion.div>

          <motion.h1 variants={fadeUp} className="text-5xl md:text-7xl font-bold leading-tight mb-6">
            <span className="gradient-text-alt">Full Stack</span>
            <br />
            <TypeWriter words={["Developer.", "Problem Solver.", "Builder.", "Engineer."]} />
          </motion.h1>

          <motion.p variants={fadeUp} className="text-lg text-slate-400 max-w-2xl leading-relaxed mb-10">
            Hi, I'm <span className="text-white font-semibold">Satyam Chauhan</span> from Noida, UP. I craft
            scalable full-stack web applications using <span className="text-cyan-400">React</span>, <span className="text-cyan-400">Django</span>, <span className="text-cyan-400">Node.js</span> and modern cloud technologies.
          </motion.p>

          <motion.div variants={fadeUp} className="flex flex-wrap gap-4">
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(6,182,212,0.4)" }}
              whileTap={{ scale: 0.97 }}
              href="https://github.com/satyam-github-hacking"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary px-6 py-3 rounded-xl flex items-center gap-2"
            >
              <span className="flex items-center gap-2"><Github size={18} /> GitHub</span>
            </motion.a>
            <motion.a
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.97 }}
              href="https://www.linkedin.com/in/satyam-chauhan-54b52324b"
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline px-6 py-3 rounded-xl flex items-center gap-2"
            >
              <Linkedin size={18} /> LinkedIn
            </motion.a>
          </motion.div>

          {/* Stats row */}
          <motion.div variants={fadeUp} className="grid grid-cols-3 gap-6 mt-16 max-w-md">
            {[["3+", "Projects Built"], ["5+", "Technologies"], ["1+", "Year Exp"]].map(([num, label]) => (
              <div key={label} className="text-center">
                <div className="text-3xl font-bold gradient-text">{num}</div>
                <div className="text-xs text-slate-500 mt-1">{label}</div>
              </div>
            ))}
          </motion.div>
        </motion.div>
      </section>

      {/* Skills */}
      <section className="px-6 pb-24 max-w-6xl mx-auto">
        <AnimatedSection>
          <motion.div variants={fadeUp} className="mb-12">
            <p className="section-tag mb-2">What I work with</p>
            <h2 className="text-4xl font-bold text-white">Technical <span className="gradient-text">Skills</span></h2>
            <div className="heading-line w-24 mt-3" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-5">
            {skills.map((skill, i) => (
              <motion.div
                key={skill.category}
                variants={fadeUp}
                whileHover={{ y: -6, boxShadow: "0 0 30px rgba(6,182,212,0.15)" }}
                className="glass-card rounded-2xl p-6 transition-all duration-300"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-9 h-9 rounded-lg bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400">
                    {skill.icon}
                  </div>
                  <h3 className="font-semibold text-white">{skill.category}</h3>
                </div>
                <ul className="space-y-2">
                  {skill.items.map((item) => (
                    <li key={item} className="flex items-center gap-2 text-slate-400 text-sm">
                      <ChevronRight size={12} className="text-cyan-500 flex-shrink-0" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </AnimatedSection>
      </section>

      {/* Featured Projects */}
      <section className="px-6 pb-24 max-w-6xl mx-auto">
        <AnimatedSection>
          <motion.div variants={fadeUp} className="mb-12">
            <p className="section-tag mb-2">What I've built</p>
            <h2 className="text-4xl font-bold text-white">Featured <span className="gradient-text">Projects</span></h2>
            <div className="heading-line w-24 mt-3" />
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((project, index) => (
              <ProjectCard key={index} project={project} index={index} />
            ))}
          </div>

          <motion.div variants={fadeUp} className="text-center mt-10">
            <Link to="/projects" className="btn-outline px-6 py-3 rounded-xl inline-flex items-center gap-2">
              View All Projects <ArrowUpRight size={16} />
            </Link>
          </motion.div>
        </AnimatedSection>
      </section>

      {/* Education */}
      <section className="px-6 pb-24 max-w-6xl mx-auto">
        <AnimatedSection>
          <motion.div variants={fadeUp} className="mb-12">
            <p className="section-tag mb-2">My background</p>
            <h2 className="text-4xl font-bold text-white">Education & <span className="gradient-text">Certifications</span></h2>
            <div className="heading-line w-24 mt-3" />
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6">
            <motion.div variants={fadeUp} className="glass-card rounded-2xl p-6 neon-border">
              <div className="flex items-center gap-3 mb-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center text-white font-bold text-sm">BCA</div>
                <div>
                  <h3 className="font-semibold text-white">Bachelor of Computer Applications</h3>
                  <p className="text-cyan-400 text-sm">2025 · Kulbhaskar Ashram P.G. College, Prayagraj</p>
                </div>
              </div>
            </motion.div>

            <motion.div variants={fadeUp} className="glass-card rounded-2xl p-6">
              <h3 className="font-semibold text-white mb-4">Certifications</h3>
              <ul className="space-y-2">
                {[
                  "Web Development",
                  "Cybersecurity",
                  "Software Engineering Simulation – Forage",
                  "GenAI Powered Data Analytics – Forage",
                  "Solutions Architecture Simulation – Forage",
                ].map((cert) => (
                  <li key={cert} className="flex items-start gap-2 text-slate-400 text-sm">
                    <ChevronRight size={14} className="text-cyan-400 flex-shrink-0 mt-0.5" />
                    {cert}
                  </li>
                ))}
              </ul>
            </motion.div>
          </div>
        </AnimatedSection>
      </section>
    </div>
  );
}

function ProjectCard({ project, index }) {
  const colorMap = {
    cyan: { border: "hover:border-cyan-400/50", glow: "hover:shadow-cyan-500/10", icon: "text-cyan-400", bg: "bg-cyan-400/10" },
    blue: { border: "hover:border-blue-400/50", glow: "hover:shadow-blue-500/10", icon: "text-blue-400", bg: "bg-blue-400/10" },
    purple: { border: "hover:border-purple-400/50", glow: "hover:shadow-purple-500/10", icon: "text-purple-400", bg: "bg-purple-400/10" },
  };
  const c = colorMap[project.color] || colorMap.cyan;

  return (
    <motion.div
      variants={fadeUp}
      whileHover={{ y: -8 }}
      className={`glass-card rounded-2xl p-6 flex flex-col gap-4 transition-all duration-300 hover:shadow-xl ${c.border} ${c.glow}`}
    >
      <div className="flex items-start justify-between">
        <div className={`w-10 h-10 rounded-xl ${c.bg} border border-current/20 flex items-center justify-center ${c.icon}`}>
          <Code2 size={20} />
        </div>
        <div className="flex gap-2">
          <a href={project.github} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
            <Github size={18} />
          </a>
          <a href={project.link} target="_blank" rel="noopener noreferrer" className="text-slate-500 hover:text-white transition-colors">
            <ExternalLink size={18} />
          </a>
        </div>
      </div>

      <div>
        <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
        <p className="text-slate-400 text-sm leading-relaxed">{project.desc}</p>
      </div>

      <div className="flex flex-wrap gap-2 mt-auto">
        {project.tags.map((tag) => (
          <span key={tag} className="tech-tag">{tag}</span>
        ))}
      </div>

      <a
        href={project.link}
        target="_blank"
        rel="noopener noreferrer"
        className="flex items-center gap-2 text-sm font-medium text-cyan-400 hover:text-cyan-300 transition-colors group mt-1"
      >
        View Live Demo <ArrowUpRight size={14} className="group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
      </a>
    </motion.div>
  );
}

function Projects() {
  return (
    <div className="grid-bg min-h-screen pt-32 pb-24 px-6 max-w-6xl mx-auto">
      <div className="absolute top-20 right-0 w-96 h-96 bg-blue-600/10 rounded-full blur-3xl pointer-events-none" />

      <AnimatedSection>
        <motion.div variants={fadeUp} className="mb-14">
          <p className="section-tag mb-2">My portfolio</p>
          <h1 className="text-5xl font-bold text-white">All <span className="gradient-text">Projects</span></h1>
          <div className="heading-line w-24 mt-3" />
          <p className="text-slate-400 mt-4 max-w-xl">A collection of things I've built — from full-stack platforms to real-time applications.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <ProjectCard key={index} project={project} index={index} />
          ))}
        </div>
      </AnimatedSection>
    </div>
  );
}

function Blog() {
  return (
    <div className="grid-bg min-h-screen pt-32 pb-24 px-6 max-w-6xl mx-auto">
      <AnimatedSection>
        <motion.div variants={fadeUp} className="mb-14">
          <p className="section-tag mb-2">Thoughts & insights</p>
          <h1 className="text-5xl font-bold text-white">The <span className="gradient-text">Blog</span></h1>
          <div className="heading-line w-24 mt-3" />
        </motion.div>

        <motion.div variants={fadeUp} className="glass-card rounded-2xl p-12 text-center neon-border max-w-2xl mx-auto">
          <div className="floating w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-600/20 border border-cyan-400/30 flex items-center justify-center mx-auto mb-6">
            <Terminal size={28} className="text-cyan-400" />
          </div>
          <h2 className="text-2xl font-bold text-white mb-3">Coming Soon</h2>
          <p className="text-slate-400 leading-relaxed">
            Articles about Django, React, Cybersecurity, System Design and modern software engineering will be posted here soon.
          </p>
          <div className="flex flex-wrap justify-center gap-2 mt-6">
            {["Django", "React", "Cybersecurity", "System Design"].map((tag) => (
              <span key={tag} className="tech-tag">{tag}</span>
            ))}
          </div>
        </motion.div>
      </AnimatedSection>
    </div>
  );
}

function Contact() {
  const contacts = [
    { icon: <Mail size={20} />, label: "Email", value: "satyamipl1456@gmail.com", href: "mailto:satyamipl1456@gmail.com" },
    { icon: <Github size={20} />, label: "GitHub", value: "github.com/satyam-github-hacking", href: "https://github.com/satyam-github-hacking" },
    { icon: <Linkedin size={20} />, label: "LinkedIn", value: "linkedin.com/in/satyam-chauhan-54b52324b", href: "https://www.linkedin.com/in/satyam-chauhan-54b52324b" },
    { icon: <Phone size={20} />, label: "Phone", value: "8932909871", href: "tel:8932909871" },
    { icon: <MapPin size={20} />, label: "Location", value: "Noida, Uttar Pradesh, India", href: null },
  ];

  return (
    <div className="grid-bg min-h-screen pt-32 pb-24 px-6 max-w-6xl mx-auto relative">
      <div className="absolute top-20 left-0 w-96 h-96 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

      <AnimatedSection>
        <motion.div variants={fadeUp} className="mb-14">
          <p className="section-tag mb-2">Let's connect</p>
          <h1 className="text-5xl font-bold text-white">Get In <span className="gradient-text">Touch</span></h1>
          <div className="heading-line w-24 mt-3" />
          <p className="text-slate-400 mt-4 max-w-xl">Open to new opportunities, collaborations or just a friendly chat. My inbox is always open.</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-3xl">
          <div className="space-y-4">
            {contacts.map(({ icon, label, value, href }) => (
              <motion.div key={label} variants={fadeUp} whileHover={{ x: 4 }} className="glass-card rounded-xl p-4 flex items-center gap-4 transition-all duration-300">
                <div className="w-10 h-10 rounded-xl bg-cyan-400/10 border border-cyan-400/20 flex items-center justify-center text-cyan-400 flex-shrink-0">
                  {icon}
                </div>
                <div className="min-w-0">
                  <p className="text-xs text-slate-500 mb-0.5">{label}</p>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-cyan-400 transition-colors text-sm font-medium truncate block">
                      {value}
                    </a>
                  ) : (
                    <p className="text-slate-300 text-sm font-medium truncate">{value}</p>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          <motion.div variants={fadeUp} className="glass-card rounded-2xl p-8 flex flex-col items-center justify-center text-center neon-border">
            <div className="floating w-16 h-16 rounded-2xl bg-gradient-to-br from-cyan-400/20 to-blue-600/20 border border-cyan-400/30 flex items-center justify-center mb-5">
              <Mail size={28} className="text-cyan-400" />
            </div>
            <h3 className="text-xl font-bold text-white mb-2">Send a Message</h3>
            <p className="text-slate-400 text-sm mb-6">Prefer email? I'll get back to you within 24 hours.</p>
            <motion.a
              whileHover={{ scale: 1.05, boxShadow: "0 0 30px rgba(6,182,212,0.4)" }}
              whileTap={{ scale: 0.97 }}
              href="mailto:satyamipl1456@gmail.com"
              className="btn-primary px-6 py-3 rounded-xl"
            >
              <span className="flex items-center gap-2"><Mail size={16} /> Email Me</span>
            </motion.a>
          </motion.div>
        </div>
      </AnimatedSection>
    </div>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-950 text-white">
      <Navbar />
      <AnimatePresence mode="wait">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects" element={<Projects />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </AnimatePresence>

      {/* Footer */}
      <footer className="border-t border-slate-800/50 py-8 px-6 text-center text-slate-500 text-sm">
        <p>Designed & Built by <span className="text-cyan-400 font-medium">Satyam Chauhan</span> · {new Date().getFullYear()}</p>
      </footer>
    </div>
  );
}
