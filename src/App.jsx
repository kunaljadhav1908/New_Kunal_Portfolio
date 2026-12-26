import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import {
  ArrowDown, ArrowRight, ArrowUpRight, AtSign, BriefcaseBusiness, Check,
  Code2, Download, ExternalLink, GraduationCap, Mail,
  MapPin, Menu, Moon, Sun, X, Terminal, Layers3, Database, Sparkles,
} from 'lucide-react'

// Brand marks are rendered locally because lucide-react v1 removed brand logos.
function Github({ size = 16, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.1 3.3 9.42 7.87 10.95.58.1.79-.25.79-.56v-2.02c-3.2.7-3.87-1.36-3.87-1.36-.53-1.34-1.3-1.7-1.3-1.7-1.06-.73.08-.72.08-.72 1.17.08 1.79 1.2 1.79 1.2 1.04 1.78 2.73 1.27 3.4.97.1-.75.4-1.27.74-1.56-2.56-.29-5.25-1.28-5.25-5.7 0-1.26.45-2.29 1.2-3.1-.12-.3-.52-1.48.12-3.08 0 0 .98-.31 3.2 1.18a11.1 11.1 0 0 1 5.82 0c2.22-1.5 3.2-1.18 3.2-1.18.64 1.6.24 2.78.12 3.08.75.81 1.2 1.84 1.2 3.1 0 4.43-2.7 5.4-5.27 5.69.42.36.79 1.06.79 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z" />
    </svg>
  )
}

function Linkedin({ size = 16, ...props }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.35V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0 4.124zM7.119 20.452H3.554V9h3.565v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
    </svg>
  )
}

const profile = {
  name: 'Kunal Rajendra Jadhav',
  shortName: 'Kunal Jadhav',
  title: 'Python Full Stack Developer',
  location: 'Pune, Maharashtra, India',
  email: 'kunaljadhav1982020@gmail.com',
  phone: '+91 9975124110',
  github: 'https://github.com/kunaljadhav1908',
  // Replace this with your exact LinkedIn profile URL before publishing.
  linkedin: 'https://www.linkedin.com/',
}

const skills = [
  { group: 'Frontend', icon: Code2, items: ['HTML5', 'CSS3', 'JavaScript ES6+', 'React.js', 'Vite', 'Bootstrap', 'Responsive Design'] },
  { group: 'Backend', icon: Terminal, items: ['Python', 'Django', 'Django REST Framework', 'Server-side Rendering'] },
  { group: 'APIs & security', icon: Sparkles, items: ['REST APIs', 'JWT Authentication', 'Authentication Systems', 'Authorization', 'REST API Basics'] },
  { group: 'Database', icon: Database, items: ['PostgreSQL', 'MySQL', 'SQLite', 'Database Design', 'Query Optimization', 'CRUD Operations'] },
  { group: 'Developer tools', icon: Layers3, items: ['Git', 'GitHub', 'VS Code', 'Render', 'Vercel', 'npm', 'pip', 'Virtual Environments'] },
  { group: 'Core concepts', icon: Code2, items: ['OOP', 'SOLID Principles', 'MVC Architecture', 'Component-Based Architecture'] },
]

const projects = [
  {
    number: '01',
    name: 'My_Dairy',
    type: 'Full Stack Dairy Management System',
    description:
      'A web-based dairy management platform designed to simplify daily milk collection, customer management and billing operations.',
    stack: ['React.js', 'JavaScript'],
    highlights: [
      'Milk collection management',
      'Customer record management',
      'Daily transaction tracking',
      'Responsive React components'
    ],
    github: 'https://github.com/kunaljadhav1908/My_Dairy',
    live: 'https://my-dairy-sable.vercel.app',
    visual: 'dairy',
    label: 'BUSINESS / MANAGEMENT',
  },

  {
    number: '02',
    name: 'KCart',
    type: 'Full Stack E-commerce Platform',
    description:
      'A full-stack e-commerce application with REST API integration, user authentication and shopping cart functionality.',
    stack: [
      'React.js',
      'Vite',
      'Django REST Framework',
      'PostgreSQL',
      'JWT'
    ],
    highlights: [
      'Product and user APIs',
      'JWT authentication',
      'Add, update and remove cart items',
      'PostgreSQL database integration'
    ],
    github: 'https://github.com/kunaljadhav1908/KCart',
    visual: 'kcart',
    live:'https://kcart-shopingplatform.ai.studio',
    label: 'ECOMMERCE / PLATFORM',
  },

  {
    number: '03',
    name: 'TweetBar',
    type: 'Full Stack Microblogging Application',
    description:
      'A social posting platform where users can securely log in, create and edit posts, and search content.',
    stack: [
      'Python',
      'Django',
      'React.js',
      'Bootstrap',
      'SQLite'
    ],
    highlights: [
      'Secure user login',
      'Create and edit posts',
      'Real-time search',
      'Complete CRUD operations'
    ],
    live: 'https://tweet-story-app.onrender.com',
    visual: 'tweet',
    label: 'SOCIAL / COMMUNITY',
  },

  {
    number: '04',
    name: 'Cab Management System',
    type: 'Cab Booking Web Application',
    description:
      'A cab booking platform with driver and booking management, authentication and ride status tracking.',
    stack: [
      'Web Development',
      'Authentication',
      'Database Integration'
    ],
    highlights: [
      'User authentication',
      'Ride booking workflow',
      'Real-time status tracking',
      'Driver and booking management'
    ],
    visual: 'cab',
    label: 'MOBILITY / BOOKINGS',
  },

  {
    number: '05',
    name: 'MyBlog',
    type: 'Blogging Web Application',
    description:
      'A dynamic blogging platform where users can manage content through a responsive interface.',
    stack: [
      'Web Development',
      'CRUD Operations',
      'Responsive UI'
    ],
    highlights: [
      'Create and manage blog posts',
      'Complete CRUD functionality',
      'Dynamic content rendering',
      'Responsive user interface'
    ],
    visual: 'blog',
    label: 'CONTENT / PUBLISHING',
  },
];
const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] } },
}

function SectionHeading({ eyebrow, title, description }) {
  return (
    <motion.div className="section-heading" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.25 }}>
      <span className="eyebrow"><span className="eyebrow-line" />{eyebrow}</span>
      <h2>{title}</h2>
      {description && <p>{description}</p>}
    </motion.div>
  )
}

function ProjectVisual({ type }) {
  return (
    <div className={`project-visual visual-${type}`} aria-hidden="true">
      <div className="visual-window">
        <div className="window-top"><span /><span /><span /><i>preview.app</i></div>
        {type === 'dairy' && <div className="mini-dashboard"><div className="mini-side" /><div className="mini-content"><b>Good morning 👋</b><div className="mini-metrics"><i /><i /><i /></div><div className="mini-chart"><span /><span /><span /><span /><span /><span /><span /></div></div></div>}
        {type === 'kcart' && <div className="mini-shop"><div className="shop-nav" /><div className="shop-hero"><span /><span /><span /></div><div className="shop-products"><i /><i /><i /></div></div>}
        {type === 'tweet' && <div className="mini-feed"><div className="feed-head" /><div className="feed-post"><i /><span /><b /></div><div className="feed-post second"><i /><span /><b /></div></div>}
        {type === 'cab' && <div className="mini-map"><div className="map-road road-one" /><div className="map-road road-two" /><div className="map-route" /><i className="map-pin" /></div>}
        {type === 'blog' && <div className="mini-blog"><div className="blog-cover" /><b /><span /><span /><span /></div>}
      </div>
      <span className="visual-glow" />
    </div>
  )
}

function App() {
  const [theme, setTheme] = useState(() => localStorage.getItem('portfolio-theme') || 'dark')
  const [menuOpen, setMenuOpen] = useState(false)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    localStorage.setItem('portfolio-theme', theme)
  }, [theme])

  const toggleTheme = () => setTheme(current => current === 'dark' ? 'light' : 'dark')
  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(profile.email)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      window.location.href = `mailto:${profile.email}`
    }
  }
  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="site-shell">
      <div className="ambient ambient-one" /><div className="ambient ambient-two" />
      <header className="site-header">
        <a className="brand" href="#home" onClick={closeMenu} aria-label="Kunal Jadhav home"><span className="brand-mark">K<span>.</span></span><span className="brand-name">KUNAL<span>JADHAV</span></span></a>
        <nav className={`nav-links ${menuOpen ? 'nav-open' : ''}`}>
          {['About', 'Skills', 'Projects', 'Experience', 'Contact'].map(item => <a key={item} href={`#${item.toLowerCase()}`} onClick={closeMenu}>{item}</a>)}
        </nav>
        <div className="header-actions">
          <button className="icon-button theme-button" onClick={toggleTheme} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}>{theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}</button>
          <a className="header-cta" href="/Kunal_Rajendra_Jadhav_Resume.pdf" download>Resume <Download size={15} /></a>
          <button className="icon-button menu-button" onClick={() => setMenuOpen(open => !open)} aria-label="Toggle navigation">{menuOpen ? <X size={19} /> : <Menu size={19} />}</button>
        </div>
      </header>

      <main>
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <motion.div className="availability" initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .15 }}><span className="availability-dot" /> OPEN TO ENTRY-LEVEL OPPORTUNITIES</motion.div>
            <motion.p className="hero-kicker" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .25 }}>HELLO, I'M KUNAL JADHAV</motion.p>
            <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .32, duration: .75 }}>Building digital<br /><span className="gradient-text">experiences</span><br />that work.</motion.h1>
            <motion.p className="hero-description" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .48 }}>I'm a <strong>Python Full Stack Developer</strong> focused on building responsive web applications with React, Django and modern databases.</motion.p>
            <motion.div className="hero-buttons" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: .58 }}><a href="#projects" className="button button-primary">Explore my work <ArrowUpRight size={17} /></a><a href="#contact" className="button button-ghost">Let's talk <ArrowRight size={16} /></a></motion.div>
            <motion.div className="hero-meta" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: .75 }}><span><MapPin size={14} /> {profile.location}</span><span className="meta-divider" /><a href={profile.github} target="_blank" rel="noreferrer"><Github size={15} /> GitHub</a><a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={15} /> LinkedIn</a></motion.div>
          </div>

          <motion.div className="hero-art" initial={{ opacity: 0, scale: .88, rotate: 3 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ delay: .35, duration: .9, ease: 'easeOut' }}>
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <motion.div className="floating-chip chip-react" animate={{ y: [0, -9, 0], rotate: [-5, 0, -5] }} transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}><span className="chip-icon">⚛</span><span>React.js</span></motion.div>
            <motion.div className="floating-chip chip-python" animate={{ y: [0, 10, 0], rotate: [4, 0, 4] }} transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}><span className="python-icon">Py</span><span>Python</span></motion.div>
            <motion.div className="floating-chip chip-django" animate={{ y: [0, -7, 0] }} transition={{ duration: 3.8, repeat: Infinity, ease: 'easeInOut' }}><span className="django-icon">D</span><span>Django</span></motion.div>
            <div className="core-card"><div className="core-card-top"><span className="core-live"><i /> DEVELOPER MODE</span><span className="core-dots">•••</span></div><div className="core-avatar"><Code2 size={43} strokeWidth={1.3} /></div><p className="core-overline">FULL STACK DEVELOPER</p><h3>Kunal<br /><span>Jadhav.</span></h3><div className="core-rule" /><div className="core-footer"><span>FRONTEND</span><span>BACKEND</span><span>DATABASE</span></div></div>
            <div className="art-spark spark-one">✳</div><div className="art-spark spark-two">✦</div><div className="art-spark spark-three">+</div>
          </motion.div>
          <a className="scroll-cue" href="#about"><span className="scroll-icon"><ArrowDown size={14} /></span> SCROLL TO EXPLORE</a>
        </section>

        <section className="intro-strip"><div className="section-wrap strip-inner"><span>WHAT I DO</span><p>From thoughtful interfaces to dependable backend systems — I enjoy bringing useful ideas to life.</p><div className="strip-orbit">✳</div></div></section>

        <section className="section-wrap content-section" id="about">
          <SectionHeading eyebrow="A LITTLE ABOUT ME" title={<>Developer mindset.<br /><span className="muted-heading">Builder at heart.</span></>} description="Curious by nature, practical in approach, and always learning by building." />
          <motion.div className="about-grid" variants={fadeUp} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .18 }}>
            <div className="about-main"><span className="about-index">01 / THE INTRODUCTION</span><p className="about-lead">I’m a 2026 B.Tech Computer Science graduate who enjoys turning ideas into <span className="text-accent">useful, user-friendly applications.</span></p><p className="body-copy">My work spans frontend interfaces, backend development, API integration and database management. During my internship at Maxgen Technologies, I gained practical exposure to debugging, database handling, feature enhancements and working alongside senior developers.</p><p className="body-copy">I’m currently looking for an entry-level opportunity where I can contribute, keep improving and grow as a full stack developer.</p><a className="text-link" href="#contact">More about working together <ArrowUpRight size={15} /></a></div>
            <div className="about-facts"><div className="fact-card"><span className="fact-icon"><GraduationCap size={19} /></span><div><small>EDUCATION</small><strong>D Y Patil Agriculture and Technical University</strong><span>B.Tech Computer Science · 2026 · CGPA 7.19</span></div></div><div className="fact-card"><span className="fact-icon"><BriefcaseBusiness size={19} /></span><div><small>INTERNSHIP</small><strong>Maxgen Technologies Pvt. Ltd.</strong><span>Web Development Intern · Pune</span></div></div><div className="fact-card"><span className="fact-icon"><MapPin size={19} /></span><div><small>BASED IN</small><strong>Pune, India</strong><span>Open to opportunities</span></div></div></div>
          </motion.div>
        </section>

        <section className="section-wrap content-section skills-section" id="skills">
          <SectionHeading eyebrow="MY TOOLKIT" title={<>Tools I use to<br /><span className="muted-heading">make things happen.</span></>} description="A practical toolkit across the frontend, backend and data layers." />
          <div className="skills-grid">{skills.map((skill, index) => { const Icon = skill.icon; return <motion.article className="skill-card" key={skill.group} initial="hidden" whileInView="visible" viewport={{ once: true, amount: .2 }} variants={fadeUp} transition={{ delay: index * .08 }}><div className="skill-card-head"><span className="skill-icon"><Icon size={19} /></span><span className="skill-count">0{index + 1}</span></div><h3>{skill.group}</h3><div className="skill-tags">{skill.items.map(item => <span key={item}>{item}</span>)}</div></motion.article> })}</div>
        </section>

        <section className="section-wrap content-section projects-section" id="projects">
          <SectionHeading eyebrow="SELECTED WORK" title={<>A few things I've<br /><span className="muted-heading">put into the world.</span></>} description="Real projects, practical problems, and lessons learned along the way." />
          <div className="projects-grid">

  {projects.map((project, index) => (

    <motion.article
      className={`project-card ${
        index === 0 ? 'project-featured' : ''
      }`}
      key={project.name}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.12 }}
      variants={fadeUp}
      transition={{ delay: index * 0.08 }}
    >

      {/* Project Preview */}
      <ProjectVisual type={project.visual} />

      <div className="project-info">

        {/* Project Number */}
        <div className="project-topline">
          <span>{project.label}</span>
          <span>{project.number} / 05</span>
        </div>

        {/* Project Title */}
        <h3>{project.name}</h3>

        <p className="project-type">
          {project.type}
        </p>

        {/* Description */}
        <p className="project-description">
          {project.description}
        </p>

        {/* Project Highlights */}
        <div className="project-highlights">

          {project.highlights.map((point) => (

            <span key={point}>
              <Check size={13} />
              {point}
            </span>

          ))}

        </div>

        {/* Technologies */}
        <div className="project-stack-wrap">

          <small>BUILT WITH</small>

          <div className="project-stack">

            {project.stack.map((tag) => (

              <span key={tag}>
                {tag}
              </span>

            ))}

          </div>

        </div>

        {/* Project Links */}
        <div className="project-links">

          {project.github && (

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
            >
              <Github size={15} />
              GitHub
              <ExternalLink size={12} />
            </a>

          )}

          {project.live && (

            <a
              href={project.live}
              target="_blank"
              rel="noreferrer"
            >
              Live Demo
              <ArrowUpRight size={15} />
            </a>

          )}

          {!project.github && !project.live && (

            <span className="project-private">
              Project details available on request
            </span>

          )}

        </div>

      </div>

    </motion.article>

  ))}

</div>
        </section>

        {/* EXPERIENCE SECTION */}
<section id="experience" className="journey-section">

  <div className="section-heading">
    <span className="section-eyebrow">
      MY JOURNEY
    </span>

    <h2>
      Experience that shapes
      <span> my growth.</span>
    </h2>

    <p>
      Learning, building and growing as a developer.
    </p>
  </div>

  <div className="journey-grid">

    {/* EXPERIENCE */}
    <div className="journey-column">

      <h3 className="journey-subtitle">
        <span className="journey-symbol">01</span>
        Experience
      </h3>

      <div className="journey-timeline">

        <article className="journey-card">

          <div className="timeline-dot"></div>

          <span className="journey-label">
            INTERNSHIP
          </span>

          <h3>Web Development Intern</h3>

          <h4>Maxgen Technologies Pvt. Ltd.</h4>

          <p className="journey-location">
            Pune, Maharashtra
          </p>

          <p>
            Worked on full-stack web applications and
            gained practical experience in backend
            development, debugging, database handling,
            feature enhancement and API integration
            alongside senior developers.
          </p>

          <div className="journey-tags">
            <span>Python</span>
            <span>Django</span>
            <span>Web Development</span>
            <span>API Integration</span>
          </div>

        </article>

      </div>

    </div>

    {/* EDUCATION */}
    <div className="journey-column">

      <h3 className="journey-subtitle">
        <span className="journey-symbol">02</span>
        Education
      </h3>

      <div className="journey-timeline">

        <article className="journey-card">

          <div className="timeline-dot"></div>

          <span className="journey-label">
            GRADUATION · 2026
          </span>

          <h3>B.Tech Computer Science</h3>

          <h4>
            D Y Patil Agriculture and Technical University
          </h4>

          <p>
            Completed my Bachelor's degree in
            Computer Science Engineering.
          </p>

          <div className="journey-tags">
            <span>CGPA: 7.19</span>
            <span>Computer Science</span>
          </div>

        </article>

        <article className="journey-card">

          <div className="timeline-dot"></div>

          <span className="journey-label">
            HIGHER SECONDARY EDUCATION
          </span>

          <h3>HSC – 12th Grade</h3>

          <h4>Balawant College, Vita</h4>

          <p>
            Completed higher secondary education
            with 71%.
          </p>

          <div className="journey-tags">
            <span>71%</span>
          </div>

        </article>

      </div>

    </div>

  </div>

  {/* CERTIFICATIONS */}
  <div className="certification-area">

    <div className="certification-heading">
      <span className="section-eyebrow">
        CONTINUOUS LEARNING
      </span>

      <h3>
        Certifications & <span>Achievements.</span>
      </h3>

      <p>
        Learning beyond the classroom through
        industry-oriented experiences.
      </p>
    </div>

    <div className="certification-grid">

      <div className="certification-card">

        <div className="certificate-icon">✦</div>

        <span>JOB SIMULATION</span>

        <h4>Forage</h4>

        <p>
          Software Engineering Job Simulation
          – Certificate of Completion.
        </p>

      </div>

      <div className="certification-card">

        <div className="certificate-icon">✦</div>

        <span>JOB SIMULATION</span>

        <h4>Tata</h4>

        <p>
          Software Engineering Job Simulation
          – Certificate of Completion.
        </p>

      </div>

      <div className="certification-card">

        <div className="certificate-icon">✦</div>

        <span>JOB SIMULATION</span>

        <h4>Deloitte</h4>

        <p>
          Software Engineering Job Simulation
          – Certificate of Completion.
        </p>

      </div>

    </div>

  </div>

</section>

        {/* CONTACT SECTION */}
<section id="contact" className="contact-section">

  <div className="contact-heading">
    <span className="section-eyebrow">
      LET'S CONNECT
    </span>

    <h2>
      Have a project in mind?
      <br />
      <span>Let's build something great.</span>
    </h2>

    <p>
      I'm open to entry-level software development
      opportunities, collaborations and exciting projects.
      Let's connect!
    </p>
  </div>

  <div className="contact-grid">

    {/* LEFT SIDE */}
    <div className="contact-info">

      <div className="availability-card">
        <span className="availability-dot"></span>
        AVAILABLE FOR OPPORTUNITIES
      </div>

      <h3>Let's start a conversation.</h3>

      <p>
        Have an opportunity or just want to say hello?
        My inbox is always open.
      </p>

      <a
        className="contact-info-card"
        href="mailto:kunaljadhav1982020@gmail.com"
      >
        <span className="contact-icon">✉</span>
        <div>
          <small>EMAIL ME</small>
          <strong>kunaljadhav1982020@gmail.com</strong>
        </div>
      </a>

      <a
        className="contact-info-card"
        href="https://github.com/kunaljadhav1908"
        target="_blank"
        rel="noreferrer"
      >
        <span className="contact-icon">⌘</span>
        <div>
          <small>GITHUB</small>
          <strong>kunaljadhav1908</strong>
        </div>
      </a>

      <a
        className="contact-info-card"
        href="https://www.linkedin.com/"
        target="_blank"
        rel="noreferrer"
      >
        <span className="contact-icon">in</span>
        <div>
          <small>LINKEDIN</small>
          <strong>Connect with me</strong>
        </div>
      </a>

      <div className="contact-location">
        <span>📍</span>
        Pune, Maharashtra, India
      </div>

    </div>

    {/* RIGHT SIDE - CONTACT FORM */}
    <form
      className="contact-form"
      onSubmit={(e) => {
        e.preventDefault();

        const formData = new FormData(e.currentTarget);

        const name = formData.get("name").trim();
        const email = formData.get("email").trim();
        const subject = formData.get("subject").trim();
        const message = formData.get("message").trim();

        const mailSubject =
          subject || `Portfolio enquiry from ${name}`;

        const mailBody =
          `Hello Kunal,\n\n${message}\n\n` +
          `Name: ${name}\n` +
          `Email: ${email}`;

        const mailto =
          `mailto:kunaljadhav1982020@gmail.com` +
          `?subject=${encodeURIComponent(mailSubject)}` +
          `&body=${encodeURIComponent(mailBody)}`;

        window.location.href = mailto;
      }}
    >

      <h3>Send me a message</h3>

      <p>
        Fill in the details below to get in touch.
      </p>

      <div className="contact-input-group">

        <label>Your Name</label>

        <input
          type="text"
          name="name"
          placeholder="Enter your name"
          required
        />

      </div>

      <div className="contact-input-group">

        <label>Your Email</label>

        <input
          type="email"
          name="email"
          placeholder="Enter your email"
          required
        />

      </div>

      <div className="contact-input-group">

        <label>Subject</label>

        <input
          type="text"
          name="subject"
          placeholder="What would you like to discuss?"
        />

      </div>

      <div className="contact-input-group">

        <label>Message</label>

        <textarea
          name="message"
          rows="5"
          placeholder="Write your message here..."
          required
        />

      </div>

      <button type="submit" className="contact-submit">
        Send Message
        <span>↗</span>
      </button>

      <small className="contact-note">
        Your default email application will open with
        your message ready to send.
      </small>

    </form>

  </div>

</section>

{/* FOOTER */}
<footer className="portfolio-footer">

  <div className="footer-brand">
    KUNAL <span>JADHAV.</span>
  </div>

  <p>
    Designed and built with React.js
  </p>

  <p>
    © {new Date().getFullYear()} Kunal Jadhav.
    All rights reserved.
  </p>

  <a href="#home">Back to top ↑</a>

</footer>
      </main>

      <footer className="site-footer section-wrap"><a className="brand footer-brand" href="#home"><span className="brand-mark">K<span>.</span></span><span className="brand-name">KUNAL<span>JADHAV</span></span></a><p>Designed & built with curiosity. © {new Date().getFullYear()} Kunal Jadhav.</p><a href="#home" className="back-top">BACK TO TOP <ArrowUpRight size={14} /></a></footer>
    </div>
  )
}

export default App
