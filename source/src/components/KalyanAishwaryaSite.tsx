import React, { useState, useEffect, useRef } from 'react';

interface DimensionInfo {
  kicker: string;
  title: string;
  description: string;
  link: string;
  cta: string;
  mascot: string;
  tokens: [string, string];
}

const DIMENSIONS: Record<string, DimensionInfo> = {
  architect: {
    kicker: '01 / AGENT ARCHITECT',
    title: 'Autonomous Swarms & ReAct Loops.',
    description: 'I design and implement multi-agent systems where specialized nodes deliberate, execute tool calls, and self-reflect before returning verified outcomes. Sub-second orchestration with deterministic state machines.',
    link: 'https://github.com/kalyan870',
    cta: 'Explore Agent Swarms',
    mascot: 'code',
    tokens: ['thought → action → observe', 'swarm mode: on']
  },
  rag: {
    kicker: '02 / VOICE & MULTIMODAL RAG',
    title: 'Sub-200ms Latency Audio Pipelines.',
    description: 'Engineering voice agents requires strict latency budgeting. I build low-latency RAG pipelines combining Whisper speech recognition, OpenRouter LLMs, and bi-directional WebSockets to achieve natural conversational fluidity.',
    link: 'https://github.com/kalyan870',
    cta: 'View Voice RAG Spec',
    mascot: 'listen',
    tokens: ['packetize → stream → infer', '<200ms budget']
  },
  fullstack: {
    kicker: '03 / FULL-STACK & SYSTEMS',
    title: 'From Edge Functions to GPU Clusters.',
    description: 'Production AI is more than prompt engineering. I build robust backends with FastAPI, Docker containerization, Cloudflare Workers, Neon Serverless PostgreSQL, and responsive Three.js frontends.',
    link: 'https://github.com/kalyan870',
    cta: 'Inspect System Architecture',
    mascot: 'nerd',
    tokens: ['FastAPI · Docker · Neon', 'edge-native delivery']
  },
  builder: {
    kicker: '04 / OPEN SOURCE BUILDER',
    title: 'Over 50 Public Repositories.',
    description: 'I believe in building in public and learning by shipping. Across 50+ GitHub repositories, I’ve built mock interviewers, face recognition engines, claim verifiers, and intelligent search copilots.',
    link: 'https://github.com/kalyan870',
    cta: 'Explore GitHub Matrix',
    mascot: 'idea',
    tokens: ['build. ship. verify.', '50+ public repos']
  },
  writer: {
    kicker: '05 / AI RESEARCH & WRITING',
    title: 'Demystifying Transformers from Scratch.',
    description: 'On Substack, I publish deep-dive architectural deconstructions: tracing attention matrices, next-token probability distributions, and the geometry of latent representations.',
    link: 'https://saragadamkalyan.substack.com/',
    cta: 'Read on Substack',
    mascot: 'books',
    tokens: ['math → weights → attention', 'first-principles rigor']
  },
  vision: {
    kicker: '06 / COMPUTER VISION & ML',
    title: 'Eigenfaces, ANN & OpenCV.',
    description: 'Grounding AI in core mathematical foundations. Implementing Principal Component Analysis (PCA) face decomposition and Artificial Neural Network classifiers from first mathematical principles.',
    link: 'https://github.com/kalyan870',
    cta: 'Inspect ML Models',
    mascot: 'read',
    tokens: ['covariance → eigenvectors', 'PCA + ANN classifier']
  }
};

export const KalyanAishwaryaSite: React.FC = () => {
  const [activeDimension, setActiveDimension] = useState<string>('architect');
  const [menuOpen, setMenuOpen] = useState<boolean>(false);
  const [vaultOpen, setVaultOpen] = useState<boolean>(false);
  const [curiosityCount, setCuriosityCount] = useState<number>(1);
  const [sidekickHidden, setSidekickHidden] = useState<boolean>(false);
  const [sidekickBubble, setSidekickBubble] = useState<string>('oh, hello there.');
  const [sidekickMascot, setSidekickMascot] = useState<string>('hello');
  const [sidekickChatting, setSidekickChatting] = useState<boolean>(false);
  const [animationsPaused, setAnimationsPaused] = useState<boolean>(false);
  const [toastMessage, setToastMessage] = useState<string>('');
  const [toastVisible, setToastVisible] = useState<boolean>(false);
  const [copyStatus, setCopyStatus] = useState<string>('');

  const toastTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const bubbleTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Trigger pixel particle bursts on mascot click
  const triggerParticles = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (animationsPaused) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const colors = ['#9084ff', '#de4ba4', '#dff247'];
    for (let i = 0; i < 12; i++) {
      const particle = document.createElement('span');
      particle.className = 'pixel-particle';
      const angle = (i / 12) * Math.PI * 2;
      const distance = 40 + Math.random() * 50;
      particle.style.setProperty('--x', `${rect.left + rect.width / 2}px`);
      particle.style.setProperty('--y', `${rect.top + rect.height * 0.4}px`);
      particle.style.setProperty('--dx', `${Math.cos(angle) * distance}px`);
      particle.style.setProperty('--dy', `${Math.sin(angle) * distance - 20}px`);
      particle.style.setProperty('--color', colors[i % colors.length]);
      document.body.appendChild(particle);
      setTimeout(() => particle.remove(), 850);
    }
  };

  // Toast notification helper
  const showToast = (msg: string) => {
    setToastMessage(msg);
    setToastVisible(true);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => setToastVisible(false), 2600);
  };

  // Handle mascot interaction boop
  const handleMascotClick = (type: string, e: React.MouseEvent<HTMLButtonElement>) => {
    triggerParticles(e);
    const lines: Record<string, string[]> = {
      code: [
        'curiosity +1. carry on.',
        'it works on my machine. verified in production.',
        'one more experiment? let’s spin up an agent swarm.',
        'sub-200ms latency budget preserved.',
        'gradient descent converged smoothly.'
      ],
      read: [
        'reading transformer attention paper.',
        'linear algebra is the superpower.',
        'one more architecture diagram. famous last words.'
      ],
      listen: [
        'sub-200ms voice RAG pipeline listening.',
        'headphones on. audio packets flowing.',
        'evaluating Whisper audio embeddings.'
      ],
      idea: [
        'new agent architecture idea detected!',
        'what if we built an autonomous review swarm?',
        'shipping another open-source repo.'
      ],
      sidekick: [
        'hey! I’m Kalyan’s study buddy robot.',
        'have you explored the 6 dimensions of curiosity?',
        'check out the vault below—there’s an attention heatmap inside!',
        '50+ repositories and counting!'
      ]
    };

    const choices = lines[type] || lines.code;
    const selectedLine = choices[Math.floor(Math.random() * choices.length)];

    if (type === 'code') {
      setCuriosityCount((prev) => prev + 1);
    }
    showToast(selectedLine);
  };

  // Sidekick click action
  const handleSidekickClick = (e: React.MouseEvent<HTMLButtonElement>) => {
    triggerParticles(e);
    const bubbles = [
      'small robot. unreasonable curiosity.',
      'have you opened the vault below?',
      'check out the sub-200ms voice agent!',
      'first-principles engineering always wins.'
    ];
    setSidekickBubble(bubbles[curiosityCount % bubbles.length]);
    setCuriosityCount((prev) => prev + 1);
    setSidekickChatting(true);
    if (bubbleTimerRef.current) clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = setTimeout(() => setSidekickChatting(false), 3500);
  };

  // Copy Bio to clipboard
  const handleCopyBio = async () => {
    const bioText = "Saragadam Kalyan is a Generative AI Engineer, Full-Stack Developer, and Agent Architect who builds production-grade AI systems, sub-200ms voice RAG pipelines, and autonomous multi-agent swarms. Creator of 50+ open-source GitHub repositories (@kalyan870).";
    try {
      await navigator.clipboard.writeText(bioText);
      setCopyStatus('Bio copied to clipboard!');
      showToast('Bio copied to clipboard!');
      setTimeout(() => setCopyStatus(''), 3000);
    } catch {
      setCopyStatus('Failed to copy. Please download the bio file.');
    }
  };

  // Scroll listener for reading progress and dynamic mascot reactions
  useEffect(() => {
    const handleScroll = () => {
      const scrollY = window.scrollY;
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const progressEl = document.querySelector('.reading-progress > span') as HTMLElement | null;
      if (progressEl) {
        progressEl.style.transform = `scaleX(${maxScroll > 0 ? scrollY / maxScroll : 0})`;
      }

      // Dynamic sidekick costume updates based on section
      const sections = [
        { id: 'hero', mascot: 'hello', text: 'oh, hello there.' },
        { id: 'about', mascot: 'nerd', text: 'here for the backstory.' },
        { id: 'my-world', mascot: 'code', text: 'exploring dimensions.' },
        { id: 'systems', mascot: 'read', text: 'check out these AI architectures.' },
        { id: 'conversations', mascot: 'listen', text: 'headphones on.' },
        { id: 'speaking', mascot: 'idea', text: 'questions? let’s discuss.' },
        { id: 'vault', mascot: 'nerd', text: 'open the vault. psst!' },
        { id: 'contact', mascot: 'idea', text: 'send over your idea!' }
      ];

      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i].id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= window.innerHeight * 0.5) {
            setSidekickMascot(sections[i].mascot);
            setSidekickBubble(sections[i].text);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const currentDim = DIMENSIONS[activeDimension] || DIMENSIONS.architect;

  return (
    <div className={`kalyan-aishwarya-wrapper ${animationsPaused ? 'motion-paused' : ''}`}>
      {/* Top Reading Progress Bar */}
      <div className="reading-progress" aria-hidden="true">
        <span></span>
      </div>

      {/* Main Top Navigation Header */}
      <header>
        <a className="logo" href="#" aria-label="AI with Kalyan home">
          <img src="/assets/brand-logo.svg" alt="AI with Kalyan" width="160" height="42" />
        </a>

        <nav id="nav" className={menuOpen ? 'open' : ''} aria-label="Main navigation">
          <a href="#about" onClick={() => setMenuOpen(false)}>My story</a>
          <a href="#my-world" onClick={() => setMenuOpen(false)}>My world</a>
          <a href="#systems" onClick={() => setMenuOpen(false)}>AI Systems</a>
          <a href="#companies" onClick={() => setMenuOpen(false)}>Tech Stack</a>
          <a href="#conversations" onClick={() => setMenuOpen(false)}>Discussions</a>
          <a href="#speaking" onClick={() => setMenuOpen(false)}>Speaking</a>
          <a href="#vault" onClick={() => setMenuOpen(false)}>The vault</a>
          <a href="#socials" onClick={() => setMenuOpen(false)}>Socials</a>
        </nav>

        <a className="button small" href="#contact">
          Let’s connect <span>↗</span>
        </a>

        <button 
          className="menu" 
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? 'Close −' : 'Menu +'}
        </button>
      </header>

      <main id="main">
        {/* HERO SECTION */}
        <section className="hero wrap" id="hero">
          <div className="hero-copy">
            <p className="eyebrow hero-titles" aria-label="Kalyan's professional badges">
              <span>AI ENGINEER</span>
              <span>GENERATIVE AI</span>
              <span>AGENT ARCHITECT</span>
              <span>OPEN SOURCE BUILDER</span>
              <span>SYSTEM DESIGNER</span>
            </p>

            <h1>
              Saragadam<br />
              Kalyan<span className="pink">.</span>
            </h1>

            <h2>
              I build AI systems and<br />
              autonomous agents that scale.
            </h2>

            <p className="intro">
              I’m Kalyan. I work in Generative AI and system design, building production-grade autonomous agent swarms, sub-200ms voice RAG pipelines, and open-source intelligence architectures.
            </p>

            <div className="actions">
              <a className="button" href="#systems">
                Explore my work <span>↗</span>
              </a>
              <a className="text-link" href="#speaking">
                Invite me to build ↗
              </a>
            </div>

            {/* Interactive Tiny Lab */}
            <div className="tiny-lab">
              <div className="lab-top">
                <span>
                  <i></i><i></i><i></i>
                </span>
                <span>curiosity.exe</span>
                <span aria-hidden="true">_</span>
              </div>
              <div className="lab-body">
                <div>
                  <p className="lab-code">
                    <span>while</span> (curious) &#123;<br />
                    &nbsp;&nbsp;learn();<br />
                    &nbsp;&nbsp;build();<br />
                    &#125;
                  </p>
                  <p className="lab-hint" id="lab-hint">
                    Click my study buddy for telemetry.
                  </p>
                </div>
                <button 
                  className="mascot-button hero-mascot"
                  aria-label="Play with the coding mascot"
                  onClick={(e) => handleMascotClick('code', e)}
                >
                  <img src="/assets/mascot-code.svg" alt="Coding Mascot" width="160" height="135" />
                  <span className="mascot-shadow"></span>
                </button>
              </div>
              <div className="lab-status">
                <span className="status-light"></span>
                <span id="lab-status">
                  curiosity level: {String(curiosityCount).padStart(2, '0')} · still figuring things out. still building.
                </span>
              </div>
            </div>
          </div>

          {/* Hero Portrait Panel */}
          <div className="portrait-panel">
            <div className="pixel p1" aria-hidden="true"></div>
            <img 
              className="portrait" 
              src="/assets/portrait.png" 
              alt="Saragadam Kalyan" 
              fetchPriority="high" 
              width="680" 
              height="800" 
            />
            <div className="community-stamp">
              <strong>50+</strong>
              <span>GLOBAL REPOS & PROJECTS</span>
            </div>
            <div className="pixel p2" aria-hidden="true"></div>
          </div>
        </section>

        {/* CREDENTIALS / TECH LOGO TICKER */}
        <div className="credentials">
          <div className="wrap credential-row">
            <p className="eyebrow">BUILT WITH & TRUSTED BY</p>
            <div className="company" title="Google Cloud & AI Studio">
              <img src="/assets/companies/google.svg" alt="Google" />
            </div>
            <div className="company" title="OpenAI">
              <img src="/assets/companies/openai.svg" alt="OpenAI" />
            </div>
            <div className="company" title="Anthropic Claude">
              <img src="/assets/companies/anthropic.svg" alt="Anthropic" />
            </div>
            <div className="company" title="NVIDIA AI">
              <img src="/assets/companies/nvidia.svg" alt="NVIDIA" />
            </div>
            <div className="company" title="Meta Llama">
              <img src="/assets/companies/meta.svg" alt="Meta" />
            </div>
            <div className="company" title="Mistral AI">
              <img src="/assets/companies/mistral-ai.svg" alt="Mistral AI" />
            </div>
            <div className="company" title="AWS">
              <img src="/assets/companies/aws.svg" alt="AWS" />
            </div>
          </div>
        </div>

        {/* ABOUT SECTION */}
        <section id="about" className="wrap section about">
          <div>
            <p className="eyebrow">A LITTLE ABOUT ME</p>
            <h2>How I got here.</h2>
            <div className="story-photo">
              <img 
                src="/assets/working.webp" 
                alt="Kalyan working on AI architectures" 
                loading="lazy" 
                width="500" 
                height="580" 
              />
            </div>
          </div>
          <div className="story">
            <p className="lead">
              I started coding because I was obsessed with understanding how intelligent systems think. When large language models arrived, I didn't want to just call APIs—I wanted to deconstruct their latent spaces, attention maps, and failure modes.
            </p>
            <p>
              I am pursuing my B.Tech in Computer Science & Engineering. Along the way, I’ve built over 50 public repositories on GitHub, spanning sub-200ms voice RAG pipelines, autonomous mock interview engines, multi-agent debate frameworks, and mathematical computer vision systems.
            </p>
            <p>
              Engineering matters deeply to me. When I design an agentic pipeline, I question every single architectural trade-off: Why this embedding model? What is our latency budget? How do we handle tool-calling hallucination? And how do we rigorously evaluate performance?
            </p>
            <p>
              Alongside building, I actively share my learnings, open-source codebases, and architectural blueprints with fellow developers across the globe.
            </p>
            <a 
              href="https://www.linkedin.com/in/kalyan-saragadam-49852b2b6/" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="text-link"
            >
              More about my journey on LinkedIn ↗
            </a>
          </div>
        </section>

        {/* A STUDY IN CURIOSITY: INTERACTIVE 6-DIMENSION WHEEL */}
        <section id="my-world" className="dimensions section" data-active={activeDimension}>
          <div className="wrap">
            <div className="dimension-heading">
              <div>
                <p className="eyebrow">A STUDY IN CURIOSITY</p>
                <h2>The things I do<span>.</span></h2>
              </div>
              <p className="dimension-hint">
                Six interactive windows.<br />
                Hover or click to inspect. <span aria-hidden="true">⤵</span>
              </p>
            </div>

            <div className="dimension-map">
              <div className="study-cross" aria-hidden="true">
                + FIG. 01 / AN AI ENGINEER IN PROGRESS +
              </div>

              {/* Center Art */}
              <div className="dimension-center">
                <img 
                  className="study-art" 
                  src="/assets/dimensions/study-center.jpg" 
                  alt="An engraved diagram of curiosity and engineering" 
                  width="460" 
                  height="540" 
                  loading="lazy" 
                />
                <div className="study-orbit" aria-hidden="true"></div>
                <div className="study-caption" aria-hidden="true">
                  a few different sides of me.
                </div>
                <img 
                  className="dimension-buddy" 
                  src={`/assets/mascot-${currentDim.mascot}.svg`} 
                  alt="Mascot Buddy" 
                  loading="lazy" 
                />
              </div>

              {/* 6 Dimension Nodes */}
              <button 
                className="dimension-node node-teach" 
                data-dimension="architect"
                aria-pressed={activeDimension === 'architect'}
                onMouseEnter={() => setActiveDimension('architect')}
                onClick={() => setActiveDimension('architect')}
              >
                <span className="photo-study">
                  <img src="/assets/dimensions/photo-1.jpg" alt="Agent Architect" loading="lazy" />
                  <span className="node-number">01</span>
                </span>
                <span className="node-label">Agent Architect</span>
                <span className="node-platform">Swarm Pipelines ↗</span>
              </button>

              <button 
                className="dimension-node node-practical" 
                data-dimension="rag"
                aria-pressed={activeDimension === 'rag'}
                onMouseEnter={() => setActiveDimension('rag')}
                onClick={() => setActiveDimension('rag')}
              >
                <span className="photo-study">
                  <img src="/assets/dimensions/photo-2.jpg" alt="Voice RAG" loading="lazy" />
                  <span className="node-number">02</span>
                </span>
                <span className="node-label">Voice & Audio RAG</span>
                <span className="node-platform">&lt;200ms Budgets ↗</span>
              </button>

              <button 
                className="dimension-node node-think" 
                data-dimension="fullstack"
                aria-pressed={activeDimension === 'fullstack'}
                onMouseEnter={() => setActiveDimension('fullstack')}
                onClick={() => setActiveDimension('fullstack')}
              >
                <span className="photo-study">
                  <img src="/assets/dimensions/photo-3.jpg" alt="Full Stack Systems" loading="lazy" />
                  <span className="node-number">03</span>
                </span>
                <span className="node-label">Full-Stack Systems</span>
                <span className="node-platform">FastAPI & Neon ↗</span>
              </button>

              <button 
                className="dimension-node node-build" 
                data-dimension="builder"
                aria-pressed={activeDimension === 'builder'}
                onMouseEnter={() => setActiveDimension('builder')}
                onClick={() => setActiveDimension('builder')}
              >
                <span className="photo-study">
                  <img src="/assets/dimensions/photo-4.jpg" alt="Open Source" loading="lazy" />
                  <span className="node-number">04</span>
                </span>
                <span className="node-label">Open Source</span>
                <span className="node-platform">50+ Repositories ↗</span>
              </button>

              <button 
                className="dimension-node node-engineer" 
                data-dimension="writer"
                aria-pressed={activeDimension === 'writer'}
                onMouseEnter={() => setActiveDimension('writer')}
                onClick={() => setActiveDimension('writer')}
              >
                <span className="photo-study">
                  <img src="/assets/dimensions/photo-5.jpg" alt="Technical Writing" loading="lazy" />
                  <span className="node-number">05</span>
                </span>
                <span className="node-label">AI Researcher</span>
                <span className="node-platform">Substack Deep Dives ↗</span>
              </button>

              <button 
                className="dimension-node node-write" 
                data-dimension="vision"
                aria-pressed={activeDimension === 'vision'}
                onMouseEnter={() => setActiveDimension('vision')}
                onClick={() => setActiveDimension('vision')}
              >
                <span className="photo-study">
                  <img src="/assets/dimensions/photo-6.jpg" alt="Computer Vision" loading="lazy" />
                  <span className="node-number">06</span>
                </span>
                <span className="node-label">Vision & Math</span>
                <span className="node-platform">PCA Eigenfaces ↗</span>
              </button>
            </div>

            {/* Dynamic Detail Card */}
            <div className="dimension-detail">
              <div className="dimension-detail-top">
                <span className="eyebrow">{currentDim.kicker}</span>
                <span className="dimension-live">
                  <i></i> {currentDim.tokens[0]} · {currentDim.tokens[1]}
                </span>
              </div>
              <div className="dimension-detail-body">
                <div>
                  <h3>{currentDim.title}</h3>
                  <p>{currentDim.description}</p>
                </div>
                <a 
                  className="button" 
                  href={currentDim.link} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  {currentDim.cta} <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* BRAND PARTNERS / TECH WALL */}
        <section id="companies" className="brand-partners section">
          <div className="wrap">
            <div className="brand-heading">
              <h2>Technologies & Tools<br />I Build With<span className="pink">.</span></h2>
              <span className="brand-spark" aria-hidden="true">✳</span>
            </div>
            <ul className="brand-wall" role="list">
              <li className="brand-tile">
                <img src="/assets/companies/openai.svg" alt="OpenAI" loading="lazy" />
                <span>OpenAI</span>
              </li>
              <li className="brand-tile">
                <img src="/assets/companies/google.svg" alt="Google Cloud" loading="lazy" />
                <span>Google AI</span>
              </li>
              <li className="brand-tile">
                <img src="/assets/companies/anthropic.svg" alt="Anthropic" loading="lazy" />
                <span>Anthropic</span>
              </li>
              <li className="brand-tile">
                <img src="/assets/companies/nvidia.svg" alt="NVIDIA" loading="lazy" />
                <span>NVIDIA</span>
              </li>
              <li className="brand-tile">
                <img src="/assets/companies/meta.svg" alt="Meta" loading="lazy" />
                <span>Meta Llama</span>
              </li>
              <li className="brand-tile">
                <img src="/assets/companies/mistral-ai.svg" alt="Mistral AI" loading="lazy" />
                <span>Mistral</span>
              </li>
              <li className="brand-tile">
                <img src="/assets/companies/aws.svg" alt="AWS" loading="lazy" />
                <span>AWS Cloud</span>
              </li>
              <li className="brand-tile">
                <img src="/assets/companies/coderabbit.svg" alt="CodeRabbit" loading="lazy" />
                <span>CodeRabbit</span>
              </li>
              <li className="brand-tile">
                <img src="/assets/companies/ibm.svg" alt="IBM" loading="lazy" />
                <span>IBM</span>
              </li>
              <li className="brand-tile">
                <img src="/assets/companies/slack.svg" alt="Slack" loading="lazy" />
                <span>Slack API</span>
              </li>
              <li className="brand-tile">
                <img src="/assets/companies/notion.svg" alt="Notion" loading="lazy" />
                <span>Notion</span>
              </li>
              <li className="brand-tile">
                <img src="/assets/companies/airtable.svg" alt="Airtable" loading="lazy" />
                <span>Airtable</span>
              </li>
            </ul>
          </div>
        </section>

        {/* AI SYSTEMS & FLAGSHIP LAB */}
        <section id="systems" className="education section">
          <div className="wrap">
            <div className="section-head">
              <div>
                <h2>Engineered AI<br /><span className="highlight">Systems.</span></h2>
              </div>
              <p>
                From sub-200ms latency voice RAG pipelines to autonomous mock interviewers and mathematical vision models, each project tackles real engineering constraints.
              </p>
            </div>

            <div className="learning-layout">
              {/* Flagship Card */}
              <article className="course">
                <div className="course-top">
                  <span className="eyebrow">FLAGSHIP PRODUCTION SYSTEM</span>
                  <span className="tag">SUB-200MS LATENCY</span>
                </div>
                <h3>Real-Time Multimodal Voice Agent</h3>
                <p>
                  A real-time voice intelligence pipeline with sub-200ms round-trip latency. Built with OpenAI Whisper audio tokenization, OpenRouter streaming inference, and persistent WebSockets for live voice interaction.
                </p>
                <div className="curriculum">
                  <span>FastAPI + Docker</span>
                  <span>Bi-directional WebSockets</span>
                  <span>Whisper ASR</span>
                  <span>OpenRouter Streaming</span>
                  <span>HNSW Vector Indexing</span>
                </div>
                <a 
                  className="button light" 
                  href="https://github.com/kalyan870" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Inspect Architecture & Code <span>↗</span>
                </a>
              </article>

              {/* Right Side Starter Projects */}
              <div className="learning-side">
                <div className="mascot-shelf">
                  <button 
                    className="mascot-button reader-mascot"
                    aria-label="Click the reading mascot"
                    onClick={(e) => handleMascotClick('read', e)}
                  >
                    <img src="/assets/mascot-read.svg" alt="Reading Mascot" width="160" height="110" />
                  </button>
                  <span>one more architecture diagram…</span>
                </div>

                <p className="eyebrow">FEATURED PRODUCTION SYSTEMS</p>

                <a className="lesson" href="https://github.com/kalyan870" target="_blank" rel="noopener noreferrer">
                  <span className="lesson-no">01</span>
                  <div>
                    <span className="eyebrow">AUTONOMOUS AGENTS</span>
                    <h3>InterviewIQ — AI Mock Interviewer</h3>
                  </div>
                  <span>↗</span>
                </a>

                <a className="lesson" href="https://github.com/kalyan870" target="_blank" rel="noopener noreferrer">
                  <span className="lesson-no">02</span>
                  <div>
                    <span className="eyebrow">MATHEMATICAL MACHINE LEARNING</span>
                    <h3>PCA + ANN Eigenfaces Classifier</h3>
                  </div>
                  <span>↗</span>
                </a>

                <a className="lesson" href="https://github.com/kalyan870" target="_blank" rel="noopener noreferrer">
                  <span className="lesson-no">03</span>
                  <div>
                    <span className="eyebrow">MULTI-AGENT DEBATE</span>
                    <h3>GrowthCortex — Autonomous Strategy Swarm</h3>
                  </div>
                  <span>↗</span>
                </a>

                <a 
                  className="text-link" 
                  href="https://github.com/kalyan870" 
                  target="_blank" 
                  rel="noopener noreferrer"
                  style={{ marginTop: '20px' }}
                >
                  Explore all 50+ repositories on GitHub ↗
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CONVERSATIONS & DISCUSSIONS */}
        <section id="conversations" className="wrap section">
          <div className="section-head">
            <div>
              <div className="podcast-mascot">
                <button 
                  className="mascot-button"
                  aria-label="Make the podcast mascot dance"
                  onClick={(e) => handleMascotClick('listen', e)}
                >
                  <img src="/assets/mascot-listen.svg" alt="Podcast Mascot" width="90" height="100" />
                </button>
                <span className="sound-bars" aria-hidden="true">
                  <i></i><i></i><i></i><i></i><i></i>
                </span>
                <span className="eyebrow">headphones on.</span>
              </div>
              <p className="eyebrow">TECHNICAL DISCUSSIONS</p>
              <h2>Discussions on<br />AI Architecture.</h2>
            </div>
            <p>
              How do we scale autonomous agent swarms? What are the true bottlenecks in enterprise RAG? I deconstruct these questions with builders and community leads.
            </p>
          </div>

          <div className="episodes">
            <a 
              className="episode" 
              href="https://saragadamkalyan.substack.com/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <div className="episode-image">
                <img src="/creator-journey/journey_building_now.jpg" alt="Building AI Agents" loading="lazy" />
                <span className="play" aria-hidden="true">↗</span>
              </div>
              <div className="episode-body">
                <p className="eyebrow">AGENTIC SYSTEMS</p>
                <h3>Superagency & Agent Swarms</h3>
                <p className="role">Architectural Walkthrough</p>
                <p>How multi-agent debate protocols prevent reasoning drift and reduce hallucination rates in complex workflows.</p>
                <span className="episode-link">Read the deconstruction ↗</span>
              </div>
            </a>

            <a 
              className="episode" 
              href="https://saragadamkalyan.substack.com/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <div className="episode-image">
                <img src="/creator-journey/journey_creator_study.jpg" alt="Low Latency RAG" loading="lazy" />
                <span className="play" aria-hidden="true">↗</span>
              </div>
              <div className="episode-body">
                <p className="eyebrow">LOW-LATENCY RAG</p>
                <h3>Sub-200ms Voice Pipelines</h3>
                <p className="role">Audio Stream Optimization</p>
                <p>Balancing token chunk sizes, WebSocket frame buffers, and neural speech synthesis for natural conversation.</p>
                <span className="episode-link">Explore the notes ↗</span>
              </div>
            </a>

            <a 
              className="episode" 
              href="https://saragadamkalyan.substack.com/" 
              target="_blank" 
              rel="noopener noreferrer"
            >
              <div className="episode-image">
                <img src="/creator-journey/journey_stage_speaking.jpg" alt="Evaluating Agents" loading="lazy" />
                <span className="play" aria-hidden="true">↗</span>
              </div>
              <div className="episode-body">
                <p className="eyebrow">EVALUATIONS</p>
                <h3>How Do You Know Your Agent Works?</h3>
                <p className="role">Deterministic Testing Protocols</p>
                <p>Designing unit tests, trajectory assertions, and automated red-teaming for LLM tool calling.</p>
                <span className="episode-link">View evaluation framework ↗</span>
              </div>
            </a>
          </div>
        </section>

        {/* SPEAKING & TOPICS */}
        <section id="speaking" className="speaking">
          <div className="stage-photo">
            <img 
              src="/assets/speaking.webp" 
              alt="Kalyan speaking about AI" 
              loading="lazy" 
              width="600" 
              height="480" 
            />
            <div className="stage-caption">
              <strong>50+</strong>
              <span>PROJECTS & REPOSITORIES<br />BUILT IN PUBLIC</span>
            </div>
          </div>

          <div className="stage-copy">
            <p className="eyebrow">WORKSHOPS & DEFENSE</p>
            <h2>
              What would you like to<br />
              <span className="lime">understand about AI?</span>
            </h2>
            <p>
              I speak and write about the concrete technical engineering behind AI systems, avoiding surface-level hype to focus on architectural trade-offs.
            </p>

            <div className="topics">
              <details open>
                <summary>
                  Designing & Evaluating Autonomous Agent Swarms <span>+</span>
                </summary>
                <p>
                  How to construct ReAct decision graphs, inject appropriate episodic context, and build automated verification loops for tool calls.
                </p>
              </details>

              <details>
                <summary>
                  Sub-200ms Voice RAG Architecture <span>+</span>
                </summary>
                <p>
                  Overcoming network jitter, chunk size optimization, speech activity detection (VAD), and streaming LLM tokenization.
                </p>
              </details>

              <details>
                <summary>
                  Mathematical Grounding: From PCA Eigenfaces to Attention <span>+</span>
                </summary>
                <p>
                  Connecting classical linear algebra, covariance matrix decomposition, and softmax attention projections.
                </p>
              </details>
            </div>

            <a href="#contact" className="button light">
              Get in touch <span>↗</span>
            </a>
          </div>
        </section>

        {/* EDITORIAL & WRITING (SUBSTACK) */}
        <section id="writing" className="wrap section editorial">
          <div className="section-head">
            <div>
              <h2>My writing.</h2>
            </div>
          </div>

          <div className="editorial-grid">
            <article className="newsletter">
              <img 
                className="book-balancer" 
                src="/assets/mascot-books.svg" 
                alt="Mascot balancing books" 
                width="120" 
                height="160" 
                loading="lazy" 
              />
              <span className="eyebrow">SUBSTACK · TECHNICAL ESSAYS</span>
              <h3>What I’m learning<br />about AI.</h3>
              <p>
                My deep-dive architectural deconstructions live on Substack: tracing attention matrices, next-token probabilities, and multi-agent system state machines.
              </p>
              <a 
                className="button" 
                href="https://saragadamkalyan.substack.com/" 
                target="_blank" 
                rel="noopener noreferrer"
              >
                Read on Substack <span>↗</span>
              </a>
            </article>

            <article className="book">
              <div>
                <p className="eyebrow">FLAGSHIP PUBLICATION</p>
                <h3>HOW LLM<br />WORKS</h3>
                <p>
                  Demystifying Transformer weights, multi-head attention projections, and next-token probability distributions from mathematical first principles.
                </p>
                <a 
                  className="text-link" 
                  href="https://saragadamkalyan.substack.com/" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  Read publication ↗
                </a>
              </div>
            </article>
          </div>

          <div className="social-row" id="socials">
            <p>Find me here.</p>
            <a href="https://www.linkedin.com/in/kalyan-saragadam-49852b2b6/" target="_blank" rel="noopener noreferrer">
              LinkedIn ↗
            </a>
            <a href="https://github.com/kalyan870" target="_blank" rel="noopener noreferrer">
              GitHub ↗
            </a>
            <a href="https://saragadamkalyan.substack.com/" target="_blank" rel="noopener noreferrer">
              Substack ↗
            </a>
            <a href="mailto:kalyansaragadam2004@gmail.com">
              Email ↗
            </a>
          </div>
        </section>

        {/* THE VAULT: KALYAN'S VAULT OF COOL STUFF */}
        <section id="vault" className="magic-vault section">
          <div className="wrap">
            <div className="vault-intro">
              <p className="eyebrow">A FEW SIDE PROJECTS ESCAPED THE NOTEBOOK.</p>
              <h2>Kalyan’s vault<br />of cool stuff<span>.</span></h2>
              <p>
                Interactive laboratories, mathematical explorers, and experiments built for pure curiosity.
              </p>
            </div>

            <details 
              className="pandora" 
              id="pandora"
              open={vaultOpen}
              onToggle={(e) => setVaultOpen((e.target as HTMLDetailsElement).open)}
            >
              <summary aria-controls="vault-treasures">
                <span className="vault-prompt">
                  <span className="closed-prompt">Psst. Open the box.</span>
                  <span className="open-prompt">Four discoveries unlocked.</span>
                </span>

                <span className="box-scene" aria-hidden="true">
                  <span className="magic-ring ring-one"></span>
                  <span className="magic-ring ring-two"></span>
                  <span className="vault-light"></span>
                  <span className="chest-lid">
                    <span>AI WITH KALYAN</span>
                    <i>✦</i>
                  </span>
                  <span className="chest-body">
                    <span className="chest-seam"></span>
                    <span className="chest-lock">✦</span>
                    <span className="chest-code">curiosity = unlimited</span>
                  </span>
                  <span className="chest-foot left"></span>
                  <span className="chest-foot right"></span>
                  <span className="magic-speck s1">+</span>
                  <span className="magic-speck s2">&#123; &#125;</span>
                  <span className="magic-speck s3">✦</span>
                  <span className="magic-speck s4">01</span>
                </span>

                <span className="vault-switch">
                  <span className="closed-prompt">UNLOCK THE VAULT ↗</span>
                  <span className="open-prompt">CLOSE THE VAULT ↙</span>
                </span>
              </summary>

              <div className="vault-treasures" id="vault-treasures">
                <a 
                  className="treasure treasure-guess" 
                  href="https://github.com/kalyan870" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <span className="artifact-icon guess-icon" aria-hidden="true">A</span>
                  <span className="eyebrow">01 / PLAY</span>
                  <h3>Attention Explorer</h3>
                  <p>Dynamic token dot product computation A = softmax(QK^T / sqrt(d)).</p>
                  <span className="treasure-link">Inspect heatmap ↗</span>
                </a>

                <a 
                  className="treasure treasure-world" 
                  href="https://github.com/kalyan870" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <span className="artifact-icon globe-icon" aria-hidden="true">◎</span>
                  <span className="eyebrow">02 / EMBEDDINGS</span>
                  <h3>Vector Latent Space</h3>
                  <p>3D cosine similarity metric visualizer between high-dimensional tokens.</p>
                  <span className="treasure-link">Explore vectors ↗</span>
                </a>

                <a 
                  className="treasure treasure-draw" 
                  href="https://github.com/kalyan870" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <span className="artifact-icon pencil-icon" aria-hidden="true">⚙</span>
                  <span className="eyebrow">03 / SIMULATOR</span>
                  <h3>ReAct Agent Loop</h3>
                  <p>Interactive step-by-step trace of Thought, Action, and Observation.</p>
                  <span className="treasure-link">Run simulation ↗</span>
                </a>

                <a 
                  className="treasure treasure-agent" 
                  href="https://github.com/kalyan870" 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  <span className="artifact-icon agent-icon" aria-hidden="true">&lt;/&gt;</span>
                  <span className="eyebrow">04 / VOICE SPEC</span>
                  <h3>Sub-200ms Voice RAG</h3>
                  <p>Packet architecture diagram for sub-200ms conversational audio.</p>
                  <span className="treasure-link">View pipeline ↗</span>
                </a>
              </div>

              <div className="vault-keeper" aria-hidden="true">
                <img src="/assets/mascot-nerd.svg" alt="Nerd Mascot" width="130" height="150" />
                <span>I may have opened it already.</span>
              </div>
            </details>

            <p className="vault-footnote">
              <span aria-hidden="true">✦</span> No curses. Pure open-source engineering.
            </p>
          </div>
        </section>

        {/* CONTACT & PRESS SECTION */}
        <section id="contact" className="contact section">
          <div className="wrap">
            <div className="contact-grid">
              <div>
                <button 
                  className="mascot-button idea-mascot"
                  aria-label="Click the idea mascot"
                  onClick={(e) => handleMascotClick('idea', e)}
                >
                  <img src="/assets/mascot-idea.svg" alt="Idea Mascot" width="170" height="170" />
                </button>
                <p className="eyebrow">CONTACT & COLLABORATION</p>
                <h2>Have an AI project<br />in mind<span className="violet">?</span></h2>
                <p className="contact-intro">
                  Whether you are planning an autonomous agent deployment, building low-latency RAG systems, or looking for an AI engineering collaborator, reach out anytime.
                </p>
                <a className="contact-email" href="mailto:kalyansaragadam2004@gmail.com">
                  kalyansaragadam2004@gmail.com ↗
                </a>
              </div>
            </div>

            <div className="press-row">
              <div>
                <span className="eyebrow">FOR RECRUITERS & ORGANIZERS</span>
              </div>
              <a href="/assets/kalyan-bio.txt" download className="text-link">
                Download bio ↓
              </a>
              <a href="/assets/portrait.png" download="Saragadam-Kalyan-Headshot.png" className="text-link">
                Download headshot ↓
              </a>
              <a href="/Saragadam_Kalyan_AI_Engineer_Resume.pdf" download className="text-link">
                Download Resume PDF ↓
              </a>
              <button className="text-link" onClick={handleCopyBio}>
                Copy short bio ↗
              </button>
              {copyStatus && (
                <span style={{ fontSize: '12px', color: 'var(--pink)', fontWeight: 700 }}>
                  {copyStatus}
                </span>
              )}
            </div>
          </div>
        </section>
      </main>

      {/* FLOATING PERSISTENT MASCOT SIDEKICK */}
      {!sidekickHidden && (
        <aside className={`sidekick ${sidekickChatting ? 'chatting' : ''}`} aria-label="Mascot sidekick">
          <button 
            className="sidekick-close" 
            aria-label="Hide mascot sidekick"
            onClick={() => setSidekickHidden(true)}
          >
            ×
          </button>
          <div className="sidekick-bubble" id="sidekick-bubble">
            {sidekickBubble}
          </div>
          <button 
            className="mascot-button sidekick-button" 
            aria-label="Say hello to the mascot"
            onClick={handleSidekickClick}
          >
            <img 
              id="sidekick-image" 
              src={`/assets/mascot-${sidekickMascot}.svg`} 
              alt="Mascot Sidekick" 
              width="90" 
              height="95" 
            />
          </button>
        </aside>
      )}

      {/* Interactive Mascot Toast */}
      <div className={`mascot-toast ${toastVisible ? 'visible' : ''}`} role="status">
        {toastMessage}
      </div>

      {/* FOOTER */}
      <footer className="wrap">
        <a href="#" className="logo">
          <img src="/assets/brand-logo.svg" alt="AI with Kalyan" width="140" height="38" />
        </a>
        <p>© 2026 Saragadam Kalyan · Built with Bricolage & Geist</p>
        <div className="play-controls">
          <button 
            onClick={() => setAnimationsPaused(!animationsPaused)}
            aria-pressed={animationsPaused}
          >
            {animationsPaused ? 'Resume animations' : 'Pause animations'}
          </button>
          <button 
            onClick={() => setSidekickHidden(!sidekickHidden)}
            aria-pressed={!sidekickHidden}
          >
            {sidekickHidden ? 'Show sidekick' : 'Hide sidekick'}
          </button>
        </div>
        <a href="#main" className="text-link">Back to top ↑</a>
      </footer>
    </div>
  );
};
