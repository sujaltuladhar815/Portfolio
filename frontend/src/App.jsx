import { useEffect, useRef, useState } from "react";
import "./App.css";

const focusItems = [
  [
    "01",
    "Web development",
    "Responsive interfaces with a sharp eye for structure, detail, and the people using them.",
  ],
  [
    "02",
    "QA automation",
    "Thoughtful tests that help teams ship with confidence and catch the edge cases early.",
  ],
  [
    "03",
    "Product thinking",
    "A balanced approach that connects technical decisions to real user needs.",
  ],
];

function Arrow() {
  return (
    <span className="arrow" aria-hidden="true">
      &#8599;
    </span>
  );
}

function App() {
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [cardOpen, setCardOpen] = useState(false);
  const [heroHovered, setHeroHovered] = useState(false);
  const [pointer, setPointer] = useState({
    x: 50,
    y: 50,
    cursorX: 0,
    cursorY: 0,
    cursorVisible: false,
  });
  const heroRef = useRef(null);

  useEffect(() => {
    const timer = window.setTimeout(() => setLoaded(true), 1900);
    return () => window.clearTimeout(timer);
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

  const closeMenu = () => setMenuOpen(false);

  return (
    <main className={loaded ? "page is-loaded" : "page"}>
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
      <nav className="nav shell" aria-label="Main navigation">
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
          className={`nav-links ${menuOpen ? "is-open" : ""}`}
        >
          <a className="nav-home" href="#top" onClick={closeMenu}>
            <span />
            Home
          </a>
          <a href="#about" onClick={closeMenu}>
            About me
          </a>
          <a className="center-mark" href="#top" onClick={closeMenu}>
            SUJAL
          </a>
          <a href="#focus" onClick={closeMenu}>
            Focus
          </a>
          <a href="#contact" onClick={closeMenu}>
            Projects
          </a>
          <a className="nav-cta" href="mailto:sujal@example.com">
            Contact <Arrow />
          </a>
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
        <div
          className="giant-name"
          aria-label="Sujal Tuladhar"
        >
          <span className="giant-first">SUJAL</span>
          <span className="giant-last">TULADHAR</span>
        </div>
        <div className="reference-intro">
          <p className="roles">
            BUILDER <b>/</b> BREAKER <b>/</b> DREAMER
          </p>
          <h1>
            Building things
            <br />
            for a more meaningful
            <br />
            tomorrow.
          </h1>
          <span className="red-rule" />
          <p className="intro-copy">
            I explore the art of building, the logic of solving, and the
            possibilities of what comes next.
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
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
          </div>
        </div>
        <div className="portrait-layer">
          <img src="/profile.png" alt="Sujal Tuladhar wearing a winter coat" />
        </div>
        <div className="book-slot">
          <button
            className={`book-card ${cardOpen ? "is-open" : ""}`}
            type="button"
            onClick={() => setCardOpen((open) => !open)}
            aria-expanded={cardOpen}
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
            <span className="book-page">
              <small>WORK / FOCUS / CRAFT</small>
              <strong>
                Web interfaces
                <br />
                that feel <em>clear.</em>
              </strong>
            </span>
          </button>
          <div className="book-meta">
            <b>{cardOpen ? "Open folio" : "Selected work"}</b>
            <span>
              Web / Focus / Craft <i>&#8599;</i>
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

      <div className="marquee" aria-hidden="true">
        <div>
          WEB DEVELOPMENT <span>&#10033;</span> QA AUTOMATION{" "}
          <span>&#10033;</span> CREATIVE PROBLEM SOLVING <span>&#10033;</span>{" "}
          WEB DEVELOPMENT <span>&#10033;</span>
        </div>
      </div>
      <section className="about shell" id="about">
        <div className="section-kicker">01 / About me</div>
        <div className="about-grid">
          <h2>
            Curious mind.
            <br />
            <span>Reliable craft.</span>
          </h2>
          <div className="about-body">
            <p>
              I&#8217;m currently studying Bachelor of Computer Applications,
              turning curiosity into practical skills across the product journey
              &#8212; from the first interface to the last automated check.
            </p>
            <p>
              I care about clean frontends, clear user experiences, and software
              that feels dependable.
            </p>
            <a className="text-link" href="#contact">
              More about my journey <span aria-hidden="true">&#8594;</span>
            </a>
          </div>
        </div>
      </section>
      <section className="focus shell" id="focus">
        <div className="section-heading">
          <div className="section-kicker">02 / What I do</div>
          <h2>
            Where curiosity
            <br />
            <span>meets execution.</span>
          </h2>
        </div>
        <div className="focus-list">
          {focusItems.map(([number, title, description]) => (
            <article className="focus-item" key={title}>
              <span className="focus-number">{number}</span>
              <h3>{title}</h3>
              <p>{description}</p>
              <span className="focus-arrow" aria-hidden="true">
                &#8599;
              </span>
            </article>
          ))}
        </div>
      </section>
      <section className="contact shell" id="contact">
        <div className="section-kicker">03 / Start a conversation</div>
        <div className="contact-row">
          <h2>
            Have a good
            <br />
            <em>challenge?</em>
          </h2>
          <a className="contact-link" href="mailto:sujal@example.com">
            sujal@example.com <Arrow />
          </a>
        </div>
      </section>
      <footer className="footer shell">
        <span>&copy; 2026 Sujal Tuladhar</span>
        <span>Made with intent in Nepal</span>
        <a href="#top">Back to top &#8593;</a>
      </footer>
    </main>
  );
}

export default App;
