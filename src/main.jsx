import React from "react";
import { createRoot } from "react-dom/client";
import { motion } from "framer-motion";

import {
  Github,
  Linkedin,
  Mail,
  Download,
  ArrowUpRight,
  Code2,
  BrainCircuit,
  Rocket,
  GraduationCap,
  BriefcaseBusiness,
  Terminal,
  Cpu,
  Database,
  Globe,
  Sparkles,
  Send,
  ExternalLink,
  Bot,
  MapPin,
} from "lucide-react";

import "./style.css";
import profilePhoto from "./assets/piyush-profile.webp";

// ==========================================
// PERSONAL INFORMATION
// ==========================================

const personalInfo = {
  name: "Piyush Upadhyay",
  title: "AI & Full Stack Developer",
  email: "piyushu707@gmail.com",
  github: "https://github.com/piyushu707-cell",
  linkedin: "https://linkedin.com/in/piyush-upadhyay-b04b783b3/",
  location: "Ghaziabad, India",
};

// ==========================================
// SKILLS
// ==========================================

const skillGroups = [
  {
    title: "Programming Languages",
    icon: <Code2 />,
    skills: ["Python", "Java", "JavaScript", "C", "C++"],
  },
  {
    title: "Web Development",
    icon: <Globe />,
    skills: ["HTML", "CSS", "React.js", "Node.js", "Express.js", "MERN"],
  },
  {
    title: "AI & Generative AI",
    icon: <BrainCircuit />,
    skills: [
      "Generative AI",
      "LLMs",
      "LangChain",
      "LangGraph",
      "RAG",
      "Prompt Engineering",
      "AI Agents",
    ],
  },
  {
    title: "Database & Tools",
    icon: <Database />,
    skills: ["MongoDB", "MySQL", "Git", "GitHub", "VS Code", "REST APIs"],
  },
];

// ==========================================
// PROJECTS
// ==========================================

const projects = [
  {
    number: "01",
    title: "AI Resume Analyzer",
    category: "Generative AI",
    description:
      "An AI-powered application that analyzes resumes, extracts important information and helps evaluate candidate skills using LLM-based processing and document retrieval.",
    technologies: ["Python", "LangChain", "LLM", "ChromaDB", "Streamlit"],
    icon: <BrainCircuit />,
    github: "https://github.com/piyushu707-cell",
  },
  {
    number: "02",
    title: "Hiring Multi-Agent System",
    category: "AI Agent System",
    description:
      "A multi-agent AI application designed to automate hiring-related tasks through specialized agents, intelligent workflows and coordinated decision-making.",
    technologies: ["Python", "LangGraph", "LLMs", "AI Agents"],
    icon: <Bot />,
    github: "https://github.com/piyushu707-cell",
  },
  {
    number: "03",
    title: "TravelMate",
    category: "Full Stack Development",
    description:
      "A MERN-stack travel planning application that helps users organize journeys, explore travel options and create personalized trip plans.",
    technologies: ["MongoDB", "Express.js", "React.js", "Node.js"],
    icon: <Globe />,
    github: "https://github.com/piyushu707-cell",
  },
];

// ==========================================
// CERTIFICATIONS
// ==========================================

const certifications = [
  {
    name: "Oracle Agentic AI Certified Foundations Associate",
    organization: "Oracle",
    year: "2026",
  },
  {
    name: "AI Skills Passport",
    organization: "EY & Microsoft",
    year: "2026",
  },
  {
    name: "Generative AI",
    organization: "NASSCOM",
    year: "2026",
  },
  {
    name: "Programming Fundamentals Using Python",
    organization: "Infosys Springboard",
    year: "2026",
  },
  {
    name: "Software Engineering",
    organization: "Infosys Springboard",
    year: "2025",
  },
  {
    name: "Java Programming Fundamentals",
    organization: "Infosys Springboard",
    year: "2025",
  },
];

// ==========================================
// ANIMATION SETTINGS
// ==========================================

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

// ==========================================
// ROBOT COMPONENT
// ==========================================

function RobotAssistant() {
  return (
    <motion.div
      className="robot-container"
      animate={{ y: [0, -15, 0] }}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut",
      }}
    >
      <div className="robot-glow"></div>

      <div className="robot">
        <div className="robot-antenna"></div>

        <div className="robot-head">
          <div className="robot-eye"></div>
          <div className="robot-eye"></div>
          <div className="robot-mouth"></div>
        </div>

        <div className="robot-neck"></div>

        <div className="robot-body">
          <div className="robot-core">
            <Cpu size={22} />
          </div>
        </div>

        <div className="robot-arm left-arm"></div>
        <div className="robot-arm right-arm"></div>
      </div>

      <div className="robot-label">
        <span className="online-dot"></span>
        AI ASSISTANT ONLINE
      </div>
    </motion.div>
  );
}

// ==========================================
// SECTION HEADING
// ==========================================

function SectionHeading({ number, title, subtitle }) {
  return (
    <motion.div
      className="section-heading"
      variants={fadeUp}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <span className="section-number">{number} / SECTION</span>

      <h2>
        {title} <span className="gradient-text">.</span>
      </h2>

      <p>{subtitle}</p>
    </motion.div>
  );
}

// ==========================================
// NAVBAR
// ==========================================

function Navbar() {
  const links = [
    ["Home", "#home"],
    ["About", "#about"],
    ["Skills", "#skills"],
    ["Projects", "#projects"],
    ["Journey", "#journey"],
    ["Contact", "#contact"],
  ];

  return (
    <header className="navbar">
      <a href="#home" className="logo">
        PU<span>.</span>
      </a>

      <nav>
        {links.map(([name, link]) => (
          <a href={link} key={name}>
            {name}
          </a>
        ))}
      </nav>

      <a href="#contact" className="nav-button">
        LET'S TALK <ArrowUpRight size={16} />
      </a>
    </header>
  );
}

// ==========================================
// HERO SECTION
// ==========================================

function Hero() {
  return (
    <section className="hero section" id="home">
      <div className="hero-background">
        <div className="hero-orb orb-one"></div>
        <div className="hero-orb orb-two"></div>
      </div>

      <div className="hero-content">
        <motion.div
          className="hero-text"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: {
              transition: { staggerChildren: 0.2 },
            },
          }}
        >
          <motion.div className="availability" variants={fadeUp}>
            <span className="online-dot"></span>
            AVAILABLE FOR OPPORTUNITIES
          </motion.div>

          <motion.p className="hero-small" variants={fadeUp}>
            HELLO, WORLD! I'M
          </motion.p>

          <motion.h1 variants={fadeUp}>
            PIYUSH
            <br />
            <span className="gradient-text">UPADHYAY</span>
          </motion.h1>

          <motion.h2 variants={fadeUp}>
            AI & FULL STACK DEVELOPER
          </motion.h2>

          <motion.p className="hero-description" variants={fadeUp}>
            Exploring AI. Building Intelligence. Creating Impact.
            I enjoy building intelligent applications, AI-powered
            solutions and modern full-stack experiences.
          </motion.p>

          <motion.div className="hero-buttons" variants={fadeUp}>
            <a href="#projects" className="primary-button">
              EXPLORE PROJECTS <ArrowUpRight size={18} />
            </a>

            <a href="#contact" className="secondary-button">
              CONTACT ME <Mail size={17} />
            </a>
          </motion.div>

          <motion.div className="social-links" variants={fadeUp}>
            <a
              href={personalInfo.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
            >
              <Github />
            </a>

            <a
              href={personalInfo.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
            >
              <Linkedin />
            </a>

            <a href={`mailto:${personalInfo.email}`} aria-label="Email">
              <Mail />
            </a>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual"
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="planet">
            <div className="planet-ring"></div>

            <img
              className="profile-photo"
              src={profilePhoto}
              alt="Piyush Upadhyay"
            />
          </div>

          <RobotAssistant />

          <div className="floating-card card-one">
            <BrainCircuit size={18} />
            <span>GENERATIVE AI</span>
          </div>

          <div className="floating-card card-two">
            <Code2 size={18} />
            <span>MERN STACK</span>
          </div>
        </motion.div>
      </div>

      <div className="scroll-indicator">
        SCROLL TO EXPLORE <span>↓</span>
      </div>
    </section>
  );
}

// ==========================================
// ABOUT SECTION
// ==========================================

function About() {
  return (
    <section className="section about-section" id="about">
      <SectionHeading
        number="01"
        title="About Me"
        subtitle="A little introduction about my journey."
      />

      <div className="about-grid">
        <motion.div
          className="about-card"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
        >
          <span className="card-tag">WHO AM I?</span>

          <h3>
            Turning Ideas Into <span className="gradient-text">Reality.</span>
          </h3>

          <p>
            I am an MCA student at KIET Group of Institutions with
            an interest in Artificial Intelligence, Generative AI
            and Full Stack Web Development.
          </p>

          <p>
            I have worked on AI-powered applications, LLM-based
            solutions, multi-agent systems and MERN-stack projects.
            I enjoy learning new technologies and solving
            real-world problems through software development.
          </p>

          <p>
            My goal is to build useful, intelligent and scalable
            applications that create meaningful impact.
          </p>

          <div className="about-location">
            <MapPin size={17} />
            {personalInfo.location}
          </div>
        </motion.div>

        <div className="about-stats">
          <motion.div className="stat-card" variants={fadeUp}>
            <GraduationCap size={25} />
            <h3>MCA</h3>
            <p>Postgraduate Student</p>
          </motion.div>

          <motion.div className="stat-card" variants={fadeUp}>
            <BrainCircuit size={25} />
            <h3>AI</h3>
            <p>Generative AI Development</p>
          </motion.div>

          <motion.div className="stat-card" variants={fadeUp}>
            <Code2 size={25} />
            <h3>MERN</h3>
            <p>Full Stack Development</p>
          </motion.div>

          <motion.div className="stat-card" variants={fadeUp}>
            <Rocket size={25} />
            <h3>BUILD</h3>
            <p>Learning Through Projects</p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// SKILLS SECTION
// ==========================================

function Skills() {
  return (
    <section className="section skills-section" id="skills">
      <SectionHeading
        number="02"
        title="My Skills"
        subtitle="Technologies and tools I use to build solutions."
      />

      <div className="skills-grid">
        {skillGroups.map((group, index) => (
          <motion.div
            className="skill-card"
            key={group.title}
            initial={{ opacity: 0, y: 35 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="skill-icon">{group.icon}</div>

            <h3>{group.title}</h3>

            <div className="skill-tags">
              {group.skills.map((skill) => (
                <span key={skill}>{skill}</span>
              ))}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ==========================================
// PROJECTS SECTION
// ==========================================

function Projects() {
  return (
    <section className="section projects-section" id="projects">
      <SectionHeading
        number="03"
        title="Featured Projects"
        subtitle="Some applications and systems I have worked on."
      />

      <div className="projects-grid">
        {projects.map((project, index) => (
          <motion.article
            className="project-card"
            key={project.number}
            initial={{ opacity: 0, y: 40 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.15 }}
          >
            <div className="project-top">
              <span className="project-number">{project.number}</span>
              <div className="project-icon">{project.icon}</div>
            </div>

            <span className="project-category">{project.category}</span>

            <h3>{project.title}</h3>

            <p>{project.description}</p>

            <div className="project-tech">
              {project.technologies.map((technology) => (
                <span key={technology}>{technology}</span>
              ))}
            </div>

            <a
              href={project.github}
              target="_blank"
              rel="noreferrer"
              className="project-link"
            >
              VIEW ON GITHUB <ExternalLink size={16} />
            </a>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

// ==========================================
// JOURNEY SECTION
// ==========================================

function Journey() {
  return (
    <section className="section journey-section" id="journey">
      <SectionHeading
        number="04"
        title="My Journey"
        subtitle="My educational and professional journey so far."
      />

      <div className="timeline">
        <motion.div className="timeline-item" variants={fadeUp}>
          <div className="timeline-icon">
            <GraduationCap />
          </div>

          <div className="timeline-content">
            <span className="timeline-date">OCT 2025 – MAY 2027</span>
            <h3>Master of Computer Applications</h3>
            <h4>KIET Group of Institutions</h4>
            <p>Ghaziabad, Uttar Pradesh</p>
          </div>
        </motion.div>

        <motion.div className="timeline-item" variants={fadeUp}>
          <div className="timeline-icon">
            <BriefcaseBusiness />
          </div>

          <div className="timeline-content">
            <span className="timeline-date">JUNE 2026 – JULY 2026</span>
            <h3>AI Development Intern</h3>
            <h4>MetaUpSpace LLP</h4>
            <p>
              Worked with Python, Generative AI, LLMs and AI
              development workflows.
            </p>
          </div>
        </motion.div>

        <motion.div className="timeline-item" variants={fadeUp}>
          <div className="timeline-icon">
            <GraduationCap />
          </div>

          <div className="timeline-content">
            <span className="timeline-date">NOV 2022 – MAY 2025</span>
            <h3>Bachelor of Computer Applications</h3>
            <h4>IAMR Group of Institutions</h4>
            <p>Ghaziabad, Uttar Pradesh</p>
          </div>
        </motion.div>

        <motion.div className="timeline-item" variants={fadeUp}>
          <div className="timeline-icon">
            <Terminal />
          </div>

          <div className="timeline-content">
            <span className="timeline-date">2021 – 2022</span>
            <h3>Class XII</h3>
            <h4>MotherIndia Public School</h4>
            <p>Completed Senior Secondary Education.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ==========================================
// CERTIFICATIONS SECTION
// ==========================================

function Certifications() {
  return (
    <section className="section certifications-section" id="certifications">
      <SectionHeading
        number="05"
        title="Certifications"
        subtitle="Courses and certifications supporting my learning journey."
      />

      <div className="certifications-grid">
        {certifications.map((certificate, index) => (
          <motion.div
            className="certificate-card"
            key={certificate.name}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="certificate-icon">
              <Sparkles />
            </div>

            <div>
              <h3>{certificate.name}</h3>
              <p>{certificate.organization}</p>
              <span>{certificate.year}</span>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}

// ==========================================
// CONTACT SECTION
// ==========================================

function Contact() {
  return (
    <section className="section contact-section" id="contact">
      <SectionHeading
        number="06"
        title="Let's Connect"
        subtitle="Have an opportunity or an interesting idea? Let's talk."
      />

      <motion.div
        className="contact-card"
        initial={{ opacity: 0, y: 35 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <div className="contact-icon">
          <Send size={35} />
        </div>

        <h3>
          Let's Build Something <span className="gradient-text">Amazing.</span>
        </h3>

        <p>
          I am interested in AI development, software engineering
          and full-stack development opportunities.
        </p>

        <a
          href={`mailto:${personalInfo.email}`}
          className="primary-button"
        >
          <Mail size={18} /> SEND ME AN EMAIL
        </a>

        <div className="contact-socials">
          <a
            href={personalInfo.github}
            target="_blank"
            rel="noreferrer"
          >
            <Github /> GitHub
          </a>

          <a
            href={personalInfo.linkedin}
            target="_blank"
            rel="noreferrer"
          >
            <Linkedin /> LinkedIn
          </a>
        </div>

        <p className="contact-email">{personalInfo.email}</p>
      </motion.div>
    </section>
  );
}

// ==========================================
// FOOTER
// ==========================================

function Footer() {
  return (
    <footer className="footer">
      <a href="#home" className="logo">
        PU<span>.</span>
      </a>

      <p>
        Designed & Built by <span>Piyush Upadhyay</span>
      </p>

      <p>© {new Date().getFullYear()} All Rights Reserved.</p>
    </footer>
  );
}

// ==========================================
// MAIN APP
// ==========================================

function App() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Journey />
        <Certifications />
        <Contact />
      </main>

      <Footer />
    </>
  );
}

// ==========================================
// RENDER APPLICATION
// ==========================================

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);