import React, { useEffect, useState } from 'react';
import { ArrowDown, ArrowUpRight, BookOpen, BriefcaseBusiness, Download, FileText, Github, Linkedin, Mail, Menu, Moon, Phone, Sun, X } from 'lucide-react';
import { PROJECTS_DATA } from '../data/projectsData';
import { SKILLS_DATA } from '../data/skillsData';
import '../styles/reference-portfolio.css';

const certificates = [
  ['Anthropic Claude', '/certificates/anthropic-claude.png'],
  ['Crio Generative AI Explorer', '/certificates/crio-genai-explorer.png'],
  ['Deloitte Simulation', '/certificates/deloitte-simulation.png'],
  ['Databricks Generative AI', '/certificates/databricks-genai.png'],
  ['Generative AI Workshop', '/certificates/generative-ai-workshop.png'],
  ['Generative AI Mastermind', '/certificates/genai-mastermind.png'],
  ['Google Cloud Academy', '/certificates/google-cloud-academy.png'],
];

const navItems = [
  { label: 'Home', id: 'home' },
  { label: 'About', id: 'about' },
  { label: 'Experience', id: 'experience' },
  { label: 'Education', id: 'education' },
  { label: 'Projects', id: 'projects' },
  { label: 'Skills', id: 'skills' },
  { label: 'Contact', id: 'contact' },
];

const projectOrder = ['aura-ai-receptionist', 'nexus-ai-customer-super-chatbot', 'enterprise-rag-system', 'interviewiq-ai', 'growthcortex', 'face-emotion', 'realtime-multimodal-app', 'local-slm-ollama-lab', 'facerecognition-pca-ann', 'ai-automation-agent', 'ai-resume-job-matcher', 'jobhunt', 'django-fetch-guard'];
const publicAsset = (path: string) => path.startsWith('/') ? `${import.meta.env.BASE_URL}${path.slice(1)}` : path;

export const ReferencePortfolio: React.FC = () => {
  const [active, setActive] = useState('home');
  const [menuOpen, setMenuOpen] = useState(false);
  const [dark, setDark] = useState(false);

  useEffect(() => {
    const saved = window.localStorage.getItem('kalyan-portfolio-theme');
    const initialDark = saved === 'dark';
    setDark(initialDark);
    document.documentElement.dataset.theme = initialDark ? 'dark' : 'light';
    const observer = new IntersectionObserver((entries) => {
      const visible = entries.filter((entry) => entry.isIntersecting).sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) setActive(visible.target.id);
    }, { rootMargin: '-18% 0px -62% 0px', threshold: [0, 0.2, 0.5] });
    navItems.forEach(({ id }) => {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    });
    return () => observer.disconnect();
  }, []);

  const toggleTheme = () => {
    const nextDark = !dark;
    setDark(nextDark);
    document.documentElement.dataset.theme = nextDark ? 'dark' : 'light';
    window.localStorage.setItem('kalyan-portfolio-theme', nextDark ? 'dark' : 'light');
  };

  const closeMenu = () => setMenuOpen(false);

  return (
    <div className="reference-site">
      <header className="site-header">
        <div className="header-inner">
          <a className="brand-mark" href="#home" aria-label="Saragadam Kalyan home">SK</a>
          <button className="mobile-menu-toggle" type="button" onClick={() => setMenuOpen((open) => !open)} aria-expanded={menuOpen} aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}>
            {menuOpen ? <X size={19} /> : <Menu size={19} />}
          </button>
          <nav className={`main-nav${menuOpen ? ' is-open' : ''}`} aria-label="Main navigation">
            {navItems.map((item) => <a key={item.id} href={`#${item.id}`} onClick={closeMenu} className={active === item.id ? 'active' : ''}>{item.label}</a>)}
            <a href={publicAsset('/docs/site/index.html')} onClick={closeMenu}>Docs</a>
            <a href={publicAsset('/resume.html')} onClick={closeMenu}>Résumé</a>
            <button className="theme-toggle" type="button" onClick={toggleTheme} aria-label={dark ? 'Switch to light theme' : 'Switch to dark theme'} title={dark ? 'Light theme' : 'Dark theme'}>
              {dark ? <Sun size={17} /> : <Moon size={17} />}
            </button>
          </nav>
        </div>
      </header>

      <main>
        <section id="home" className="home-section page-section">
          <div className="hero-card surface-card">
            <img className="profile-avatar" src={publicAsset('/kalyan-profile-studio.png')} alt="Saragadam Kalyan" />
            <p className="availability-pill"><span />B.Tech CSE ’28 · Seeking AI / software internships</p>
            <h1>Hi, I&apos;m <span>Saragadam Kalyan</span></h1>
            <p className="hero-copy">Computer science student building practical AI and full-stack projects. I&apos;m learning by designing, implementing, and improving real application workflows.</p>
            <div className="hero-facts" aria-label="Profile summary">
              <span>13 Featured Projects</span><span>61 GitHub Repositories</span><span>B.Tech CSE · 2028</span>
            </div>
            <div className="hero-actions">
              <a className="button-primary" href="#projects"><BriefcaseBusiness size={16} />View Projects</a>
              <a className="button-primary" href={publicAsset('/docs/site/index.html')}><BookOpen size={16} />Project Docs</a>
              <a className="button-primary" href="https://github.com/kalyan870" target="_blank" rel="noreferrer"><Github size={16} />GitHub</a>
              <a className="button-primary" href="https://www.linkedin.com/in/kalyan870/" target="_blank" rel="noreferrer"><Linkedin size={16} />LinkedIn</a>
              <a className="button-primary" href={publicAsset('/resume.html')}><BookOpen size={16} />Résumé</a>
              <a className="button-primary pdf-action" href={publicAsset('/Saragadam_Kalyan_AI_Engineer_Resume.pdf')} target="_blank" rel="noreferrer"><Download size={16} />PDF</a>
            </div>
            <a className="scroll-cue" href="#about" aria-label="Scroll to About"><ArrowDown size={18} /></a>
          </div>
        </section>

        <section id="about" className="page-section content-section">
          <SectionHeading first="About" accent="Me" />
          <div className="surface-card about-card">
            <p>I&apos;m a B.Tech Computer Science student at Vignan&apos;s Institute of Information Technology, expected to graduate in 2028. I&apos;m interested in building practical AI and full-stack applications, and I learn by designing, implementing, debugging, and improving complete project workflows.</p>
            <p>My projects include AURA visitor management, NEXUS customer support, a hybrid-retrieval RAG system, and InterviewIQ. I&apos;ve also built local Ollama tooling, a multimodal voice assistant, and computer-vision applications. Each featured project links to its source and technical documentation where available.</p>
            <p>Through AI and web development internships, I&apos;ve practiced computer-vision workflows and responsive frontend implementation. My experience and project details are listed below with the related technologies and source links.</p>
            <p>I&apos;m seeking AI and software engineering internship opportunities where I can contribute to real product work, learn from a team, and keep strengthening my engineering fundamentals.</p>
            <div className="tag-row"><span>B.Tech CSE · Expected 2028</span><span>Generative AI</span><span>RAG</span><span>Full-Stack Development</span><span>Computer Vision</span></div>
          </div>
        </section>

        <section id="experience" className="page-section content-section">
          <SectionHeading first="Work" accent="Experience" />
          <article className="surface-card timeline-card">
            <div className="timeline-marker" />
            <div className="timeline-topline"><div><h3>Artificial Intelligence Intern</h3><p className="card-subtitle">Internship Studio · Internship · Remote</p></div><span className="date-pill">May 2026 – Jun 2026</span></div>
            <p className="card-copy">Completed structured AI training and a practical computer-vision project focused on face recognition using PCA and an Artificial Neural Network. Prepared image datasets, applied preprocessing and feature extraction, trained and evaluated a classifier, and built a Streamlit demonstration.</p>
            <div className="tag-row"><span>Python</span><span>OpenCV</span><span>NumPy</span><span>scikit-learn</span><span>Streamlit</span><span>Face Recognition</span></div>
            <p className="experience-project-link"><a href="https://github.com/kalyan870/FaceRecognition-PCA-ANN" target="_blank" rel="noreferrer"><Github size={14} />Project source</a></p>
          </article>
          <article className="surface-card timeline-card">
            <div className="timeline-marker" />
            <div className="timeline-topline"><div><h3>Web Development Intern</h3><p className="card-subtitle">MainCrafts Technology · Internship · Remote</p></div><span className="date-pill">Apr 2026 – Jun 2026</span></div>
            <p className="card-copy">Built responsive web pages using HTML, CSS, and JavaScript. Work included a landing page, a multi-page website with Home, About, and Contact pages, responsive layouts, interactive elements, and frontend development with Vite and GitHub.</p>
            <div className="tag-row"><span>HTML5</span><span>CSS3</span><span>JavaScript</span><span>Vite</span><span>GitHub</span><span>Responsive UI</span></div>
            <p className="experience-project-link"><a href="https://github.com/kalyan870" target="_blank" rel="noreferrer"><Github size={14} />Related projects on GitHub</a></p>
          </article>
        </section>

        <section id="education" className="page-section content-section">
          <SectionHeading first="Education" accent="& Credentials" />
          <article className="surface-card timeline-card">
            <div className="timeline-marker" />
            <div className="timeline-topline"><div><h3>B.Tech, Computer Science &amp; Engineering</h3><p className="card-subtitle">Vignan&apos;s Institute of Information Technology</p></div><span className="date-pill">Expected 2028</span></div>
            <p className="card-copy">Studying computer science while developing hands-on projects in AI applications, web development, and machine learning.</p>
            <div className="tag-row"><span>Computer Science</span><span>AI Projects</span><span>Full-Stack Development</span></div>
          </article>
          <div className="certificate-grid">
            {certificates.map(([title, image]) => <a className="surface-card certificate-card" href={publicAsset(image)} target="_blank" rel="noreferrer" key={image}>
              <img src={publicAsset(image)} loading="lazy" alt={`${title} certificate`} />
              <span>{title}</span><ArrowUpRight size={14} />
            </a>)}
          </div>
        </section>

        <section id="projects" className="page-section content-section">
          <SectionHeading first="Key" accent="Projects" />
          <div className="project-grid">
            {[...PROJECTS_DATA].sort((a, b) => projectOrder.indexOf(a.id) - projectOrder.indexOf(b.id)).map((project, index) => <article className="surface-card project-card" key={project.id}>
              <span className={`project-kicker tone-${index % 4}`}>{project.category}</span>
              <h3>{project.title}</h3>
              <p className="project-tagline">{project.tagline}</p>
              <p className="project-description">{project.summary}</p>
              <ul>{project.technicalHighlights.map((highlight) => <li key={highlight}>{highlight}</li>)}</ul>
              <p className="model-note"><strong>Model / method:</strong> {project.aiModel}</p>
              <div className="tag-row">{project.techStack.map((tech) => <span key={tech}>{tech}</span>)}</div>
              <div className="project-links">
                <a href={project.githubUrl} target="_blank" rel="noreferrer"><Github size={15} />Source Code</a>
                {project.documentationUrl && <a href={publicAsset(project.documentationUrl)} target="_blank" rel="noreferrer"><BookOpen size={15} />Documentation</a>}
              </div>
            </article>)}
          </div>
        </section>

        <section id="skills" className="page-section content-section">
          <SectionHeading first="Technical" accent="Skills" />
          <div className="skills-grid">
            {SKILLS_DATA.map((category, index) => <article className="surface-card skill-card" key={category.id}>
              <h3 className={`skill-heading tone-${index % 4}`}>{category.title}</h3>
              <p>{category.subtitle}</p>
              <div className="skill-list">{category.skills.map((skill) => <div className="skill-item" key={skill.name}>
                <div className="skill-item-top"><span>{skill.name}</span><small>{skill.status}</small></div>
                <span className="skill-track" role="img" aria-label={`${skill.name}: ${skill.status}`}><i className={`skill-fill status-${skill.status.toLowerCase()}`} /></span>
              </div>)}</div>
            </article>)}
          </div>
        </section>

        <section id="contact" className="page-section content-section contact-section">
          <SectionHeading first="Get In" accent="Touch" />
          <div className="surface-card contact-card">
            <p>I&apos;m looking for AI and software internship opportunities. For questions about my projects or to connect, reach out here.</p>
            <div className="contact-actions">
              <a className="button-primary" href="mailto:saragadamkalyan068@gmail.com"><Mail size={16} />saragadamkalyan068@gmail.com</a>
              <a className="button-primary" href="tel:+918919496141"><Phone size={16} />+91 89194 96141</a>
              <a className="button-primary" href="https://www.linkedin.com/in/kalyan870/" target="_blank" rel="noreferrer"><Linkedin size={16} />LinkedIn</a>
            </div>
            <p className="contact-location">Visakhapatnam, Andhra Pradesh, India · Open to internship opportunities</p>
          </div>
        </section>
      </main>

      <footer className="site-footer surface-card">
        <p>© {new Date().getFullYear()} Saragadam Kalyan · Built with React and TypeScript</p>
        <div><a href={publicAsset('/resume.html')}>Résumé</a><a href={publicAsset('/docs/site/index.html')}>Project Docs</a><a href="#home">Back to top</a></div>
      </footer>
    </div>
  );
};

const SectionHeading: React.FC<{ first: string; accent: string }> = ({ first, accent }) => <h2 className="section-heading">{first} <span>{accent}</span></h2>;
