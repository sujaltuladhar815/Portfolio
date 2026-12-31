import { useEffect, useRef, useState } from "react";
import { FaGithub, FaLinkedin, FaWhatsapp } from "react-icons/fa";
import {
  SiCss,
  SiDocker,
  SiGit,
  SiGithubactions,
  SiHtml5,
  SiJavascript,
  SiKubernetes,
  SiMongodb,
  SiNodedotjs,
  SiTestinglibrary,
  SiReact,
} from "react-icons/si";
import "./App.css";

const skillGroups = [
  ["Frontend", ["HTML5", "CSS3", "JavaScript", "React.js", "Tailwind CSS"]],
  [
    "Backend",
    [
      "Node.js",
      "Express.js",
      "REST APIs",
      "MongoDB",
      "Mongoose",
      "MySQL",
      "PHP",
      "Java",
    ],
  ],
  [
    "DevOps & tools",
    [
      "Docker",
      "Docker Compose",
      "Kubernetes",
      "Jenkins",
      "Git",
      "GitHub Actions",
      "Linux",
    ],
  ],
  [
    "QA & automation",
    [
      "Manual Testing",
      "Playwright",
      "API Testing",
      "JavaScript Automation",
      "Test Case Design",
    ],
  ],
];

const marqueeSkills = [
  ["HTML5", SiHtml5],
  ["CSS3", SiCss],
  ["JavaScript", SiJavascript],
  ["React", SiReact],
  ["Node.js", SiNodedotjs],
  ["MongoDB", SiMongodb],
  ["Docker", SiDocker],
  ["Kubernetes", SiKubernetes],
  ["Git", SiGit],
  ["GitHub Actions", SiGithubactions],
  ["Playwright / QA", SiTestinglibrary],
];

const projects = [
  {
    number: "01",
    title: "Aawas",
    type: "Rental & tenancy management",
    description:
      "A MERN stack platform for making rental and tenancy management simpler, clearer, and more reliable.",
    stack: "MongoDB / Express / React / Node",
    tags: ["MongoDB", "Express", "React", "Node.js"],
    image: "/projects/aawas-hero.jpg",
    link: "https://github.com/sujaltuladhar815/Aawas",
  },
  {
    number: "02",
    title: "Parkify",
    type: "Parking management system",
    description:
      "A practical parking management system built with PHP to organize spaces, availability, and everyday operations.",
    stack: "PHP / MySQL / HTML / CSS / JavaScript",
    tags: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    image: "/projects/parkify-hero.jpg",
    link: "https://github.com/sujaltuladhar815/Parkify",
  },
  {
    number: "03",
    title: "Lifeline",
    type: "Blood management system",
    description:
      "A focused blood management system built with PHP, connecting blood availability with the people and moments that need it most.",
    stack: "PHP / MySQL / HTML / CSS / JavaScript",
    tags: ["PHP", "MySQL", "HTML", "CSS", "JavaScript"],
    image: "/projects/lifeline-banner.jpg",
    link: "https://github.com/sujaltuladhar815/Lifeline",
  },
  {
    number: "04",
    title: "QA automation",
    type: "Playwright testing",
    description:
      "An ongoing automation practice exploring Playwright, API testing, and reliable test cases through Reddit.",
    stack: "Playwright / JavaScript",
    tags: ["Playwright", "JavaScript", "API testing"],
    image: "/projects/Reddit.png",
    link: null,
  },
];

const bookProjects = projects.filter((project) => project.image);

const navigationSections = ["top", "about", "skills", "projects"];

const education = [
  {
    icon: "🎓",
    title: "Bachelor in Computer Application (BCA)",
    institution: "Tribhuvan University - National College of Computer Studies",
    location: "Kathmandu, Nepal",
    period: "2023 — Ongoing",
    level: "6th Semester",
    status: "Ongoing",
  },
  {
    icon: "▦",
    title: "10+2 in Management",
    institution: "National College of Computer Studies (NCCS)",
    location: "Kathmandu, Nepal",
    period: "2021 — 2023",
    level: "Higher Secondary",
    status: "Completed",
  },
];

function Arrow() {
  return (
    <span className="arrow" aria-hidden="true">
      &#8599;
    </span>
  );
}

function MarqueeSkills({ hidden = false }) {
  return (
    <div className="marquee-set" aria-hidden={hidden}>
      {marqueeSkills.map(([label, Icon]) => (
        <span className="marquee-skill" key={label}>
          <Icon aria-hidden="true" />
          {label}
        </span>
      ))}
    </div>
  );
}

function App() {
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [bookPage, setBookPage] = useState(0);
  const [darkMode, setDarkMode] = useState(false);
  const [activeSection, setActiveSection] = useState("top");
  const [navClicking, setNavClicking] = useState(false);
  const [themeAnimating, setThemeAnimating] = useState(false);
  const [heroHovered, setHeroHovered] = useState(false);
  const [pointer, setPointer] = useState({
    x: 50,
    y: 50,
    cursorX: 0,
    cursorY: 0,
    cursorVisible: false,
  });
  const heroRef = useRef(null);
  const themeButtonRef = useRef(null);
  const themeAnimationTimer = useRef(null);
  const navClickTimer = useRef(null);
  const navTargetRef = useRef(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 1900);
    return () => window.clearTimeout(timer);
  }, []);

  useEffect(() => {
    return () => {
      if (navClickTimer.current) window.clearTimeout(navClickTimer.current);
    };
  }, []);

  useEffect(() => {
    const updateActiveSection = () => {
      if (navTargetRef.current) {
        const targetSection = document.getElementById(navTargetRef.current);
        const navHeight = window.matchMedia("(max-width: 650px)").matches
          ? 44
          : 88;
        const targetScrollPosition = Math.max(
          0,
          (targetSection?.offsetTop ?? 0) - navHeight,
        );

        if (Math.abs(window.scrollY - targetScrollPosition) > 12) return;
        navTargetRef.current = null;
      }

      const scrollPosition = window.scrollY + window.innerHeight * 0.3;
      let currentSection = "top";

      navigationSections.forEach((sectionId) => {
        const section = document.getElementById(sectionId);
        if (section && section.offsetTop <= scrollPosition) {
          currentSection = sectionId;
        }
      });

      setActiveSection(currentSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", updateActiveSection, { passive: true });
    window.addEventListener("resize", updateActiveSection);

    return () => {
      window.removeEventListener("scroll", updateActiveSection);
      window.removeEventListener("resize", updateActiveSection);
    };
  }, []);

  useEffect(() => {
    const handleGlobalPointerMove = (event) => {
      setPointer((current) => ({
        ...current,
        cursorX: event.clientX,
        cursorY: event.clientY,
        cursorVisible: true,
      }));
    };

    const handleGlobalPointerLeave = () => {
      setPointer((current) => ({ ...current, cursorVisible: false }));
    };

    window.addEventListener("pointermove", handleGlobalPointerMove);
    window.addEventListener("pointerleave", handleGlobalPointerLeave);
    return () => {
      window.removeEventListener("pointermove", handleGlobalPointerMove);
      window.removeEventListener("pointerleave", handleGlobalPointerLeave);
    };
  }, []);

  function handlePointerMove(event) {
    if (!heroRef.current) return;
    const rect = heroRef.current.getBoundingClientRect();
    setPointer({
      x: ((event.clientX - rect.left) / rect.width) * 100,
      y: ((event.clientY - rect.top) / rect.height) * 100,
      cursorX: event.clientX,
      cursorY: event.clientY,
      cursorVisible: true,
    });
  }

  const handleNavClick = (sectionId) => {
    navTargetRef.current = sectionId;
    setActiveSection(sectionId);
    setNavClicking(true);
    setMenuOpen(false);

    if (navClickTimer.current) window.clearTimeout(navClickTimer.current);
    navClickTimer.current = window.setTimeout(() => {
      setNavClicking(false);
    }, 320);
  };

  function toggleTheme() {
    const button = themeButtonRef.current;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    if (!button || prefersReducedMotion) {
      setDarkMode((enabled) => !enabled);
      return;
    }

    const rect = button.getBoundingClientRect();
    const originX = rect.left + rect.width / 2;
    const originY = rect.top + rect.height / 2;
    const radius = Math.hypot(
      Math.max(originX, window.innerWidth - originX),
      Math.max(originY, window.innerHeight - originY),
    );

    document.documentElement.style.setProperty(
      "--theme-origin-x",
      `${originX}px`,
    );
    document.documentElement.style.setProperty(
      "--theme-origin-y",
      `${originY}px`,
    );
    document.documentElement.style.setProperty(
      "--theme-reveal-radius",
      `${radius}px`,
    );
    setThemeAnimating(true);

    if (themeAnimationTimer.current)
      window.clearTimeout(themeAnimationTimer.current);
    themeAnimationTimer.current = window.setTimeout(
      () => setThemeAnimating(false),
      940,
    );

    const updateTheme = () => setDarkMode((enabled) => !enabled);
    if (document.startViewTransition) {
      document.startViewTransition(updateTheme);
    } else {
      updateTheme();
    }
  }

  return (
    <main
      className={loaded ? "page is-loaded" : "page"}
      data-theme={darkMode ? "dark" : "light"}
    >
      <span
        className={`site-cursor ${pointer.cursorVisible ? "is-visible" : ""}`}
        aria-hidden="true"
        style={{
          "--cursor-x": `${pointer.cursorX}px`,
          "--cursor-y": `${pointer.cursorY}px`,
        }}
      />
      <div className="ink-splash" aria-hidden="true">
        <p className="splash-roles">
          WEB DEVELOPER <b>/</b> CRITICAL THINKING <b>/</b> ENTHUSIAST
        </p>
        <div className="splash-name">
          <span>SUJAL</span>
          <span>TULADHAR</span>
        </div>
      </div>
      <nav
        className={`nav shell ${loaded ? "is-visible" : ""}`}
        aria-label="Main navigation"
      >
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        <div
          id="nav-links"
          className={`nav-links ${menuOpen ? "is-open" : ""} ${navClicking ? "is-clicking" : ""}`}
        >
          <a
            className={`nav-home ${activeSection === "top" ? "is-active" : ""}`}
            href="#top"
            onClick={() => handleNavClick("top")}
            aria-current={activeSection === "top" ? "page" : undefined}
          >
            Home
          </a>
          <a
            className={activeSection === "about" ? "is-active" : ""}
            href="#about"
            onClick={() => handleNavClick("about")}
            aria-current={activeSection === "about" ? "page" : undefined}
          >
            About me
          </a>
          <a
            className={`center-mark ${activeSection === "top" ? "is-active" : ""}`}
            href="#top"
            onClick={() => handleNavClick("top")}
            aria-current={activeSection === "top" ? "page" : undefined}
          >
            SUJAL
          </a>
          <a
            className={activeSection === "skills" ? "is-active" : ""}
            href="#skills"
            onClick={() => handleNavClick("skills")}
            aria-current={activeSection === "skills" ? "page" : undefined}
          >
            Skills
          </a>
          <a
            className={activeSection === "projects" ? "is-active" : ""}
            href="#projects"
            onClick={() => handleNavClick("projects")}
            aria-current={activeSection === "projects" ? "page" : undefined}
          >
            Projects
          </a>
          <button
            ref={themeButtonRef}
            className={`theme-toggle ${themeAnimating ? "is-transitioning" : ""}`}
            type="button"
            onClick={toggleTheme}
            aria-label={`Switch to ${darkMode ? "light" : "dark"} theme`}
            title={`Switch to ${darkMode ? "light" : "dark"} theme`}
          >
            <span
              className={`theme-switch ${darkMode ? "is-dark" : ""}`}
              aria-hidden="true"
            >
              <span className="theme-switch-thumb" />
              <img src="/light-mode.png" alt="" />
              <img src="/dark-mode.png" alt="" />
            </span>
          </button>
        </div>
      </nav>

      <section
        ref={heroRef}
        className="reference-hero shell"
        id="top"
        onPointerMove={handlePointerMove}
        onPointerEnter={() => setHeroHovered(true)}
        onPointerLeave={() => setHeroHovered(false)}
        style={{
          "--pointer-x": `${pointer.x}%`,
          "--pointer-y": `${pointer.y}%`,
        }}
      >
        <div
          className={`spotlight ${heroHovered ? "is-visible" : ""}`}
          aria-hidden="true"
        />
        <div className="giant-name" aria-label="Sujal Tuladhar">
          <span className="giant-first">SUJAL</span>
          <span className="giant-last">TULADHAR</span>
        </div>
        <div className="reference-intro">
          <p className="roles">
            BUILDER <b>/</b> BREAKER <b>/</b> DREAMER
          </p>
          <h1>
            Web developer in
            <br />
            Nepal, building
            <br />
            meaningful products.
          </h1>
          <span className="red-rule" />
          <p className="intro-copy">
            I build React and MERN applications, automate quality with
            Playwright, and explore reliable DevOps workflows from Kathmandu,
            Nepal.
          </p>
          <div className="social-links">
            <a
              href="https://www.linkedin.com/in/sujal-tuladhar-b549a5426/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
            </a>
            <b>/</b>
            <a
              href="https://github.com/sujaltuladhar815"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
            </a>
            <b>/</b>
            <a
              href="https://wa.me/9779761818513"
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>
          </div>
        </div>
        <div className="portrait-layer">
          <img
            src="/profile.png"
            alt="Sujal Tuladhar, a web developer from Kathmandu, Nepal"
            fetchPriority="high"
          />
        </div>
        <div className="book-slot">
          <button
            className={`book-card ${bookPage > 0 ? "has-started" : ""}`}
            type="button"
            onClick={() =>
              setBookPage((page) => (page + 1) % (bookProjects.length + 1))
            }
            onMouseLeave={() => setBookPage(0)}
            aria-label={`Turn to ${bookPage === bookProjects.length ? "the cover" : `project page ${bookPage + 1}`} of ${bookProjects.length}`}
          >
            <span className="book-cover">
              <strong>
                BUILD
                <br />
                WITH
                <br />
                CONFIDENCE
              </strong>
              <small>SUJAL TULADHAR</small>
            </span>
            {bookProjects.map((project, index) => (
              <span
                className={`book-project-page ${index < bookPage - 1 ? "is-turned" : ""} ${index === bookPage - 1 ? "is-current" : ""}`}
                key={project.title}
              >
                {project.image && (
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    loading="lazy"
                    decoding="async"
                  />
                )}
                <strong>{project.title}</strong>
              </span>
            ))}
          </button>
          <div className="book-meta">
            <span>
              {bookPage === 0
                ? "Turn the page"
                : `${bookPage} / ${bookProjects.length} projects`}{" "}
              <i>&#8599;</i>
            </span>
          </div>
        </div>
        <div className="letter-card">
          <div className="letter-head">
            A LETTER TO TOMORROW{" "}
            <span>
              SEAL &amp;
              <br />
              SEND
            </span>
          </div>
          <p>Dear tomorrow,</p>
          <p>
            I'll keep building, stay curious, and trust the process.
            <span className="cursor-block" />
          </p>
        </div>
        {/* <div className="hero-index">01 <span>/ 03</span></div> */}
      </section>

      <div className="marquee" aria-label="Portfolio skills">
        <div className="marquee-track">
          <MarqueeSkills />
          <MarqueeSkills hidden />
        </div>
      </div>
      <section className="about shell" id="about">
        <div className="section-kicker">01 / About me</div>
        <div className="about-grid">
          <div className="about-intro">
            <h2>
              Practical ideas.
              <br />
              <span>Reliable software.</span>
            </h2>
            <div className="about-details">
              <div className="about-detail">
                <span className="about-detail-icon" aria-hidden="true">
                  ✉
                </span>
                <div>
                  <span>Email</span>
                  <strong>sujaltuladhar815@gmail.com</strong>
                </div>
              </div>
              <div className="about-detail">
                <span className="about-detail-icon" aria-hidden="true">
                  ▮▮
                </span>
                <div>
                  <span>Degree</span>
                  <strong>Bachelor in Computer Applications</strong>
                </div>
              </div>
              <div className="about-detail">
                <span className="about-detail-icon" aria-hidden="true">
                  ☎
                </span>
                <div>
                  <span>Phone</span>
                  <strong>+977 9823717048</strong>
                </div>
              </div>
              <div className="about-detail">
                <span className="about-detail-icon" aria-hidden="true">
                  ♥
                </span>
                <div>
                  <span>Interests</span>
                  <strong>
                    Web development, APIs, Open Source, UI/UX, CI/CD
                  </strong>
                </div>
              </div>
            </div>
          </div>
          <div className="about-body">
            <span className="about-role">
              WEB DEVELOPMENT / QA AUTOMATION / DEVOPS
            </span>
            <p>
              I’m Sujal Tuladhar, a web developer from Kathmandu, Nepal and a
              BCA student at NCCS. I enjoy turning real-world problems into
              practical web applications and thoughtful digital experiences.
            </p>
            <p>
              My work moves from backend development and REST APIs to polished
              frontends, QA automation with Playwright, and DevOps practices
              such as containerization, CI/CD, and deployment.
            </p>
            <a className="text-link" href="#projects">
              Explore my projects <span aria-hidden="true">&#8594;</span>
            </a>
          </div>
        </div>
        <div className="about-facts">
          <div>
            <span>Based in</span>
            <strong>Kathmandu, Nepal</strong>
          </div>
          <div>
            <span>Studying</span>
            <strong>Bachelor of Computer Applications</strong>
          </div>
          <div>
            <span>Currently exploring</span>
            <strong>Playwright · DevOps · CI/CD</strong>
          </div>
        </div>
      </section>

      <section className="education shell" id="education">
        <div className="section-heading">
          <div className="section-kicker">02 / Education</div>
          <h2>
            Learning by
            <br />
            <span>building.</span>
          </h2>
        </div>
        <div className="education-list">
          {education.map((item) => (
            <article className="education-item" key={item.title}>
              <span className="focus-number">{item.period}</span>
              <div>
                <h3>{item.title}</h3>
                <p>
                  {item.institution} · {item.location} · {item.level}
                </p>
              </div>
              <span className={`education-status ${item.status.toLowerCase()}`}>
                {item.status}
              </span>
            </article>
          ))}
        </div>
      </section>

      <section className="skills shell" id="skills">
        <div className="section-heading">
          <div className="section-kicker">03 / Technical skills</div>
          <h2>
            A stack for
            <br />
            <span>the whole journey.</span>
          </h2>
        </div>
        <div className="skill-groups">
          {skillGroups.map(([group, skills]) => (
            <div className="skill-group" key={group}>
              <h3>{group}</h3>
              <div className="skill-tags">
                {skills.map((skill) => (
                  <span key={skill}>{skill}</span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="projects shell" id="projects">
        <div className="section-heading">
          <div className="section-kicker">04 / Selected projects</div>
          <h2>
            Work with a
            <br />
            <span>reason to exist.</span>
          </h2>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <div
                className={`project-visual project-visual-${project.number} ${project.image ? "has-image" : "is-empty"}`}
              >
                {project.image && (
                  <img
                    src={project.image}
                    alt={`${project.title} project preview`}
                    loading="lazy"
                    decoding="async"
                  />
                )}
              </div>
              <div className="project-content">
                <p className="project-type">{project.type}</p>
                <h3>{project.title}</h3>
                <p>{project.description}</p>
                <div
                  className="project-tags"
                  aria-label={`${project.title} technologies`}
                >
                  {project.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <div className="project-footer">
                  {project.link ? (
                    <a href={project.link} target="_blank" rel="noreferrer">
                      View project <Arrow />
                    </a>
                  ) : (
                    <span className="project-status">In progress</span>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="certification shell" id="certification">
        <div className="section-kicker">05 / Certification</div>
        <div className="certification-row">
          <div className="certification-copy">
            <h2>
              DevOps
              <br />
              <span>Training</span>
            </h2>
            <p>Issued by CodeIT</p>
            <p>
              A foundation in modern deployment workflows, containerization, and
              the habits that help software move from local to reliable.
            </p>
          </div>
          <div>
            <img
              className="certification-image"
              src="/certifications/devops-training.png"
              alt="DevOps training certificate"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
        <div className="certification-row">
          <div className="certification-copy">
            <h2>
              Graphic
              <br />
              <span>Designing</span>
            </h2>
            <p>Animax Animation Academy</p>
            <p>
              Certificate course in Graphic Designing completed in 2023.
            </p>
          </div>
          <div>
            <img
              className="certification-image"
              src="/certifications/graphicdesigning.png"
              alt="Graphic Designing certificate from Animax Animation Academy"
              loading="lazy"
              decoding="async"
            />
          </div>
        </div>
      </section>

      <section className="contact shell" id="contact">
        <div className="contact-card">
          <div className="contact-copy">
            <span className="contact-eyebrow">
              <i aria-hidden="true" /> LET'S BUILD TOGETHER
            </span>
            <h2>
              Have a project in mind?
              <br />
              <span>Let's make it real.</span>
            </h2>
            <p>
              I&apos;m currently available for internships, collaborations, and
              meaningful products. Tell me about your idea — I usually reply
              within 24 hours.
            </p>
          </div>
          <div className="contact-actions">
            <a
              className="contact-primary"
              href="mailto:sujaltuladhar815@gmail.com?subject=Let%27s%20build%20together"
            >
              Start a project <Arrow />
            </a>
            <a
              className="contact-email"
              href="mailto:sujaltuladhar815@gmail.com"
            >
              <span aria-hidden="true">&#9993;</span> sujaltuladhar815@gmail.com
            </a>
          </div>
        </div>
      </section>
      <footer className="site-footer">
        <div className="footer-grid shell">
          <div className="footer-brand">
            <div className="footer-brand-head">
              <img
                src="/profile.png"
                alt="Portrait of Sujal Tuladhar"
                loading="lazy"
                decoding="async"
              />
              <strong>SUJAL TULADHAR</strong>
            </div>
            <p>
              Building clear, reliable web experiences from Kathmandu, Nepal.
              Open to internships, collaborations, and meaningful products.
            </p>
            <span className="availability">
              <i aria-hidden="true" /> Available for opportunities
            </span>
            <div className="footer-socials" aria-label="Social links">
              <a
                className="github"
                href="https://github.com/sujaltuladhar815"
                target="_blank"
                rel="noreferrer"
                aria-label="GitHub"
              >
                <FaGithub aria-hidden="true" />
              </a>
              <a
                className="linkedin"
                href="https://www.linkedin.com/in/sujal-tuladhar-b549a5426/"
                target="_blank"
                rel="noreferrer"
                aria-label="LinkedIn"
              >
                <FaLinkedin aria-hidden="true" />
              </a>
              <a
                className="whatsapp"
                href="https://wa.me/9779823717048"
                target="_blank"
                rel="noreferrer"
                aria-label="WhatsApp"
              >
                <FaWhatsapp aria-hidden="true" />
              </a>
            </div>
          </div>
          <nav className="footer-column" aria-label="Footer navigation">
            <h3>
              Explore <span />
            </h3>
            <a href="#top">Home</a>
            <a href="#about">About me</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
          </nav>
          <div className="footer-column">
            <h3>
              Focus <span />
            </h3>
            <span>Web development</span>
            <span>QA automation</span>
            <span>REST APIs</span>
            <span>DevOps &amp; CI/CD</span>
          </div>
          <div className="footer-column footer-contact">
            <h3>
              Get in touch <span />
            </h3>
            <a href="mailto:sujaltuladhar815@gmail.com">
              <small>Email</small>
              sujaltuladhar815@gmail.com
            </a>
            <a href="tel:+9779823717048">
              <small>Phone</small>
              +977 9823717048
            </a>
            <span>
              <small>Location</small>
              Kathmandu, Nepal
            </span>
          </div>
        </div>
        <div className="footer-bottom shell">
          <span>&copy; 2026 Sujal Tuladhar. All rights reserved.</span>
          {/* <span>Made with intent in Nepal</span> */}
          <a href="#top" aria-label="Back to top">
            &#8593;
          </a>
        </div>
      </footer>
    </main>
  );
}

export default App;
