import React from 'react';
import { motion } from 'framer-motion';
import './App.css';

const profile = {
  name: 'Parv Kumar',
  email: 'parvkuma@andrew.cmu.edu',
  github: 'https://github.com/parvk11',
  linkedin: 'https://www.linkedin.com/in/parvkumar',
};

const experience = [
  {
    company: 'Google',
    role: 'Software Engineering Intern',
    location: 'Sunnyvale, CA',
    date: 'May 2026 – Aug 2026',
    current: false,
    bullets: [
      'Built an LLM agent with the Antigravity SDK to diagnose failed CI jobs and recommend fixes, reaching 75% top-1 accuracy on a verified benchmark.',
      'Built an evaluation platform with automated benchmarking, telemetry logging, and live monitoring across 500+ production runs.',
      'Developed a gRPC-based parallel-agent harness with job-state tracking across 10 repositories, and a GraphRAG knowledge base for retrieving similar past failures.',
    ],
  },
  {
    company: 'Lockheed Martin',
    role: 'Software Engineering Intern',
    location: 'Moorestown, NJ',
    date: 'May 2025 – Aug 2025',
    bullets: [
      'Redesigned a 100K+ LOC Python application for threat-response modeling, creating reusable interfaces for models, data, and API endpoints.',
      'Reduced Jenkins CI/CD test runtime by 50% using asynchronous Python and multithreading.',
      'Developed and debugged C++ simulation modules using GDB and Valgrind.',
    ],
  },
  {
    company: 'Deltek',
    role: 'Generative AI Data Science / Engineering Intern',
    location: 'Remote',
    date: 'Jun 2024 – Aug 2024',
    bullets: [
      'Built an LLM-powered RAG chatbot that helped users retrieve company-specific insights from 500+ internal web pages.',
      'Implemented a FastAPI service for chatbot access and system integration, with PyTest unit tests.',
    ],
  },
];

const research = [
  {
    eyebrow: 'Publication · ICSE 2026 JAWS Workshop',
    title: 'AgentHub: A Registry for Discoverable, Verifiable, and Reproducible AI Agents',
    organization: 'Purdue University · Agent discovery research',
    description: 'A two-stage agent discovery pipeline that combines retrieval with direct capability verification, helping users find agents based on task requirements rather than exact names or IDs.',
    links: [
      { label: 'arXiv', href: 'https://arxiv.org/abs/2510.03495' },
      { label: 'Conference page', href: 'https://conf.researchr.org/details/icse-2026/jaws-2026-papers/6/AgentHub-A-Registry-for-Discoverable-Verifiable-and-Reproducible-AI-Agents' },
      { label: 'PDF', href: 'https://arxiv.org/pdf/2510.03495' },
    ],
  },
  {
    eyebrow: 'Research · Purdue Digital Twin Lab · 2026',
    title: 'Multi-Agent Coordination for Autonomous Driving',
    organization: 'LLM-based collaborative driving agents',
    description: 'Developed a hierarchical coordination framework with parallel feedback for LLM-based autonomous-driving agents. Evaluated coordination and communication mechanisms across driving scenarios.',
    links: [
      { label: 'Project PDF', href: `${process.env.PUBLIC_URL}/HCP_Final_Draft.pdf` },
    ],
  },
  {
    eyebrow: 'Research · Carnegie Mellon University · 2026–Present',
    title: 'Foundation Models and Structured World Models',
    organization: 'Machine Learning research',
    description: 'Exploring weakly supervised training and reinforcement learning to improve model reasoning over structured world models, including planning with explicit relations and intermediate subgoals.',
    links: [],
  },
];

const projects = [
  {
    title: 'Software Package Registry',
    description: 'Built a TypeScript REST API for managing and distributing software packages, with versioning, package metrics, and cloud-backed storage.',
    tags: ['TypeScript', 'AWS', 'REST APIs', 'Jest'],
    href: 'https://github.com/Team-18-ECE-461/Phase2-461',
  },
  {
    title: 'Movie Recommendation System',
    description: 'Built a collaborative-filtering movie recommender with a TensorFlow model, FastAPI backend, React frontend, and MySQL user data store.',
    tags: ['Python', 'TensorFlow', 'FastAPI', 'React'],
    href: 'https://github.com/parvk11/Movie-Recommender/tree/master',
  },
];

function SectionHeading({ kicker, title, description }) {
  return (
    <div className="section-heading">
      {kicker && <p className="eyebrow">{kicker}</p>}
      <h2>{title}</h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

function ExternalLink({ href, children }) {
  return <a className="text-link" href={href} target="_blank" rel="noreferrer">{children}<span aria-hidden="true"> ↗</span></a>;
}

function App() {
  const nav = [
    ['About', '#about'],
    ['Experience', '#experience'],
    ['Research', '#research'],
    ['Projects', '#projects'],
    ['Education', '#education'],
  ];

  return (
    <div className="site-shell">
      <header className="topbar">
        <a className="wordmark" href="#home" aria-label="Parv Kumar home">PK<span>.</span></a>
        <nav className="nav-links" aria-label="Main navigation">
          {nav.map(([label, href]) => <a key={href} href={href}>{label}</a>)}
        </nav>
        <a className="nav-contact" href={`mailto:${profile.email}`}>Get in touch <span>↗</span></a>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <motion.div className="hero-copy" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.65 }}>
            <p className="eyebrow"><span className="status-dot" /> Machine Learning · Research · Engineering</p>
            <h1>Hi, I'm Parv<span className="accent">.</span></h1>
            <p className="hero-lede">I build and study intelligent systems, with interests in foundation models, LLM agents, multi-agent systems, and reinforcement learning.</p>
            <p className="hero-detail">M.S. Machine Learning student at Carnegie Mellon University. Previously, Software Engineering Intern at Google.</p>
            <div className="hero-actions">
              <a className="button button-primary" href="#research">Explore my research <span>↓</span></a>
              <a className="button button-secondary" href={`mailto:${profile.email}`}>Contact me</a>
            </div>
            <div className="social-row">
              <ExternalLink href={profile.github}>GitHub</ExternalLink>
              <ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink>
              <a className="text-link" href={`mailto:${profile.email}`}>Email</a>
            </div>
          </motion.div>
          <motion.aside className="hero-aside" initial={{ opacity: 0, x: 18 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.7, delay: 0.15 }}>
            <div className="aside-label">Currently</div>
            <div className="current-item"><span className="current-mark cmu-mark">CMU</span><div><strong>Carnegie Mellon University</strong><small>M.S. in Machine Learning</small></div></div>
            <div className="aside-rule" />
            <div className="aside-label">Previously</div>
            <div className="current-item"><span className="current-mark google-mark">G</span><div><strong>Google</strong><small>Software Engineering Intern</small></div></div>
            <div className="aside-rule" />
            <p className="aside-footnote">Interested in the intersection of machine learning research and real-world systems.</p>
          </motion.aside>
          <a className="scroll-cue" href="#about">Scroll to explore <span>↓</span></a>
        </section>

        <section className="content-section section-wrap" id="about">
          <SectionHeading kicker="A little about me" title="Research-minded. Systems-oriented." />
          <div className="about-grid">
            <p className="about-lede">I'm a machine learning graduate student at Carnegie Mellon University with a background in computer engineering from Purdue.</p>
            <div className="about-body">
              <p>My work and interests span foundation models, LLM agents, multi-agent coordination, and reinforcement learning. I enjoy understanding how learning and reasoning methods work, then building the systems needed to evaluate them in practice.</p>
              <p>I've worked on agent-based automation, multi-agent coordination for autonomous driving, and research on discovering and verifying AI agents. I'm currently exploring how models can reason and plan over structured world models.</p>
              <div className="interest-list"><span>Foundation models</span><span>LLM agents</span><span>Multi-agent systems</span><span>Reinforcement learning</span><span>ML systems</span></div>
            </div>
          </div>
        </section>

        <section className="content-section section-wrap section-tint" id="experience">
          <SectionHeading kicker="Where I've worked" title="Experience" description="Building practical AI systems and dependable software across research and industry." />
          <div className="experience-list">
            {experience.map((item, index) => (
              <motion.article className="experience-card" key={item.company} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: index * 0.06 }}>
                <div className="experience-meta"><span>{item.date}</span><span>{item.location}</span></div>
                <div className="experience-main"><div className="experience-title-row"><h3>{item.company}</h3>{item.current && <span className="current-badge">Current</span>}</div><p className="role-title">{item.role}</p><ul>{item.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul></div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="content-section section-wrap" id="research">
          <SectionHeading kicker="Selected work" title="Research" description="A few directions I've explored through research collaborations and projects." />
          <div className="research-list">
            {research.map((item, index) => (
              <motion.article className="research-card" key={item.title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: index * 0.06 }}>
                <div className="research-index">0{index + 1}</div>
                <div className="research-content">
                  <p className="eyebrow">{item.eyebrow}</p><h3>{item.title}</h3><p className="research-org">{item.organization}</p><p className="research-description">{item.description}</p>
                  {item.highlights?.length > 0 && <div className="research-highlights">{item.highlights.map((highlight) => <span key={highlight}>{highlight}</span>)}</div>}
                  {item.links.length > 0 && <div className="research-links">{item.links.map((link) => <ExternalLink key={link.label} href={link.href}>{link.label}</ExternalLink>)}</div>}
                </div>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="content-section section-wrap section-tint" id="projects">
          <SectionHeading kicker="Beyond research" title="Selected projects" description="A selection of engineering projects. More code and experiments are on GitHub." />
          <div className="project-grid">
            {projects.map((project, index) => (
              <motion.article className="project-card" key={project.title} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.2 }} transition={{ duration: 0.45, delay: index * 0.07 }}>
                <div className="project-number">PROJECT / 0{index + 1}</div><h3>{project.title}</h3><p>{project.description}</p><div className="tag-list">{project.tags.map((tag) => <span key={tag}>{tag}</span>)}</div><ExternalLink href={project.href}>View source</ExternalLink>
              </motion.article>
            ))}
          </div>
        </section>

        <section className="content-section section-wrap education-section" id="education">
          <SectionHeading kicker="Academic background" title="Education" />
          <div className="education-list">
            <article><div><h3>Carnegie Mellon University</h3><p>M.S. in Machine Learning</p></div><span>Aug 2026 – Dec 2027</span></article>
            <article><div><h3>Purdue University</h3><p>B.S. in Computer Engineering · AI/ML Concentration · GPA: 3.95/4.00</p></div><span>Aug 2022 – Dec 2025</span></article>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="section-wrap contact-inner"><p className="eyebrow">Have a question or want to connect?</p><h2>Let's talk.</h2><p>I'm always happy to connect about machine learning, research, and engineering.</p><a className="button button-light" href={`mailto:${profile.email}`}>Email me <span>↗</span></a><div className="contact-links"><ExternalLink href={profile.github}>GitHub</ExternalLink><ExternalLink href={profile.linkedin}>LinkedIn</ExternalLink></div></div>
        </section>
      </main>

      <footer className="footer section-wrap"><span>© {new Date().getFullYear()} Parv Kumar</span><a href="#home">Back to top ↑</a></footer>
    </div>
  );
}

export default App;
