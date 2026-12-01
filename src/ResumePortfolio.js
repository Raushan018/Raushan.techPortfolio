import React, {useState} from "react";
import {
  profile,
  experiences,
  projects,
  skills,
  education,
  achievements
} from "./resumeData";
import "./ResumePortfolio.scss";
import ProjectDirectory from "./ProjectDirectory";
import repositories from "./projectDirectory.json";
import ToolkitIcon from "./ToolkitIcon";
import DeveloperAnimation from "./DeveloperAnimation";

const toolkit = Array.from(new Set(skills.flatMap(group => group.items)));

function ExternalLink({href, children, className}) {
  return (
    <a
      className={className}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
    >
      {children}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function SectionHeading({label, title, children}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{label}</p>
        <h2>{title}</h2>
      </div>
      {children && <p className="section-description">{children}</p>}
    </div>
  );
}

function ContactIcon({name}) {
  const paths = {
    email: (
      <>
        <rect x="3" y="5" width="18" height="14" rx="3" />
        <path d="m4 7 8 6 8-6" />
      </>
    ),
    resume: (
      <>
        <path d="M14 3H6a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9l-6-6Z" />
        <path d="M14 3v6h6M12 12v6m-3-3 3 3 3-3" />
      </>
    )
  };
  return (
    <svg
      viewBox="0 0 24 24"
      width="24"
      height="24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  );
}

export default function ResumePortfolio() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [filter, setFilter] = useState("All work");
  const visibleProjects = projects.filter(
    project => filter === "All work" || project.category === filter
  );
  return (
    <div className="portfolio">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>
      <header className="site-header">
        <a href="#home" className="wordmark" aria-label="Raushan Kumar home">
          rk<span>.</span>
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={menuOpen}
          aria-controls="site-nav"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? "Close menu" : "Menu"}
        </button>
        <nav
          id="site-nav"
          className={menuOpen ? "navigation is-open" : "navigation"}
          aria-label="Main navigation"
        >
          {[
            ["About", "about"],
            ["Work", "projects"],
            ["Experience", "experience"],
            ["Skills", "skills"],
            ["Education", "education"],
            ["Achievements", "achievements"]
          ].map(([label, id]) => (
            <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>
              {label}
            </a>
          ))}
          <a
            href="#contact"
            className="nav-contact"
            onClick={() => setMenuOpen(false)}
          >
            Let’s talk
          </a>
        </nav>
      </header>
      <main id="main-content">
        <section id="home" className="hero page-width">
          <div className="hero-copy">
            <p className="hero-intro">Hello, I&#8217;m</p>
            <h1>
              <span className="hero-first-name">Raushan</span>
              <br />
              <span className="hero-last-name">Kumar.</span>
            </h1>
            <p className="hero-role">
              Full-stack developer. Based in Bihar, India.
            </p>
            <p className="hero-description">
              I build React and Node.js apps, from real-time watch parties to
              location-based social platforms.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                <span>See my projects</span>
              </a>
              <a
                className="button button-outline"
                href={profile.resume}
                download
              >
                <span>
                  Download resume <span aria-hidden="true">&#8595;</span>
                </span>
              </a>
            </div>
            <div className="hero-links">
              <ExternalLink href={profile.github}>
                <img
                  className="social-logo social-logo-github"
                  src={`${process.env.PUBLIC_URL}/toolkit/github.svg`}
                  alt=""
                  width="19"
                  height="19"
                />
                GitHub
              </ExternalLink>
              <ExternalLink href={profile.linkedin}>
                <img
                  className="social-logo"
                  src={`${process.env.PUBLIC_URL}/toolkit/linkedin.svg`}
                  alt=""
                  width="19"
                  height="19"
                />
                LinkedIn
              </ExternalLink>
              <ExternalLink href={profile.leetcode}>
                <span
                  className="social-logo social-logo-leetcode"
                  aria-hidden="true"
                  style={{
                    maskImage: `url(${process.env.PUBLIC_URL}/toolkit/leetcode.svg)`,
                    WebkitMaskImage: `url(${process.env.PUBLIC_URL}/toolkit/leetcode.svg)`
                  }}
                />
                LeetCode
              </ExternalLink>
            </div>
          </div>
          <DeveloperAnimation />
        </section>
        <div className="expertise-strip">
          <div className="page-width">
            <span>Web development</span>
            <i aria-hidden="true">✳</i>
            <span>Real-time systems</span>
            <i aria-hidden="true">✳</i>
            <span>Embedded & IoT</span>
            <i aria-hidden="true">✳</i>
            <span>Problem solving</span>
          </div>
        </div>
        <section id="about" className="section page-width about-section">
          <div>
            <p className="eyebrow">A little about me</p>
            <h2>
              Curiosity meets
              <br />
              engineering.
            </h2>
          </div>
          <div className="about-copy">
            <p className="large-copy">
              An ECE graduate with a full-stack mindset.
            </p>
            <p>
              I’m a B.Tech graduate in Electronics and Communication Engineering
              from Netaji Subhash Engineering College, Kolkata. My work spans
              React interfaces, Node.js APIs, MongoDB-backed applications, and
              embedded computer vision.
            </p>
            <p>
              I’ve contributed to production web applications, deployed PinPoint
              Connect and CineSync, and co-led an intelligent elevator project
              that received a patent offer from Jadavpur University.
            </p>
            <div className="about-facts">
              <div>
                <strong>30+</strong>
                <span>Projects built & deployed</span>
              </div>
              <div>
                <strong>3</strong>
                <span>Industry & research roles</span>
              </div>
              <div>
                <strong>2026</strong>
                <span>B.Tech · ECE</span>
              </div>
            </div>
          </div>
        </section>
        <section id="projects" className="section project-section">
          <div className="page-width">
            <SectionHeading
              label="Selected work"
              title={
                <>
                  Built to solve.
                  <br />
                  <span className="projects-heading-accent">
                    Designed to connect.
                  </span>
                </>
              }
            >
              A selection of full-stack platforms, real-time experiences, and
              connected systems. Built around real problems, from idea to
              implementation.
            </SectionHeading>
            <div className="project-toolbar">
              <div
                className="project-filters"
                role="group"
                aria-label="Filter projects"
              >
                {["All work", "Full stack", "Embedded & IoT"].map(category => (
                  <button
                    type="button"
                    key={category}
                    aria-pressed={filter === category}
                    className={filter === category ? "filter active" : "filter"}
                    onClick={() => setFilter(category)}
                  >
                    {category}
                  </button>
                ))}
              </div>
              <a className="project-browse" href="#project-directory">
                All {repositories.length} repositories{" "}
                <span aria-hidden="true">↗</span>
              </a>
            </div>
            <div className="project-grid" aria-live="polite">
              {visibleProjects.map(project => (
                <article key={project.title} className="project-card">
                  <div className={`project-art image-art ${project.id}`}>
                    <img
                      src={project.image}
                      alt={project.imageAlt}
                      loading="lazy"
                    />
                  </div>
                  <div className="project-body">
                    <div className="project-meta">
                      <p className="project-category">{project.category}</p>
                      <span className="project-number" aria-hidden="true">
                        {String(projects.indexOf(project) + 1).padStart(2, "0")}
                      </span>
                    </div>
                    <h3>{project.title}</h3>
                    <p>{project.description}</p>
                    <ul className="project-highlights">
                      {project.highlights.map(text => (
                        <li key={text}>{text}</li>
                      ))}
                    </ul>
                    <div className="tags">
                      {project.tech.map(tech => (
                        <span key={tech}>{tech}</span>
                      ))}
                    </div>
                    <div className="project-links">
                      {project.live && (
                        <ExternalLink className="text-link" href={project.live}>
                          Visit live site
                          <span aria-hidden="true"> ↗</span>
                        </ExternalLink>
                      )}
                      {project.github && (
                        <ExternalLink
                          className="text-link secondary-link"
                          href={project.github}
                        >
                          Source code
                          <span aria-hidden="true"> ↗</span>
                        </ExternalLink>
                      )}
                      {!project.live && !project.github && (
                        <span className="research-note">
                          Research project · Jadavpur University
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
          <ProjectDirectory />
        </section>
        <section id="experience" className="section page-width">
          <SectionHeading
            label="My journey"
            title="Experience that shaped my craft."
          >
            Building for the web. Learning from research. Working with teams to
            make it happen.
          </SectionHeading>
          <div className="timeline">
            {experiences.map(item => (
              <article className="experience-row" key={item.company}>
                <div className="experience-date">
                  {item.date}
                  <span>{item.location}</span>
                </div>
                <div className="experience-detail">
                  <div className="role-heading">
                    <div>
                      <h3>{item.role}</h3>
                      <p className="company">{item.company}</p>
                    </div>
                    <span className="role-type">{item.type}</span>
                  </div>
                  <ul>
                    {item.bullets.map(bullet => (
                      <li key={bullet}>{bullet}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section
          id="skills"
          className="section skills-section"
          aria-label="My toolkit"
        >
          <div className="page-width">
            <SectionHeading
              label="My toolkit"
              title="The tools behind the work."
            >
              From the first interface to the API behind it, a practical toolkit
              for building complete applications.
            </SectionHeading>
            <div className="toolkit-controls">
              <span>
                {toolkit.length} skills &amp; technologies / one toolkit
              </span>
            </div>
          </div>
          <div className="toolkit-lanes">
            <div className="toolkit-lane">
              <div
                className="toolkit-track"
                style={{"--toolkit-duration": "160s"}}
              >
                {[0, 1].map(copy => (
                  <div
                    className="toolkit-set"
                    key={copy}
                    aria-hidden={copy > 0 ? "true" : undefined}
                  >
                    {toolkit.map(item => (
                      <span className="toolkit-chip" key={item}>
                        <ToolkitIcon name={item} />
                        {item}
                      </span>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>
        <section id="education" className="section page-width">
          <SectionHeading label="The foundation" title="Education." />
          <div className="education-list">
            {education.map(item => (
              <article key={item.degree} className="education-row">
                <img src={item.logo} alt="" loading="lazy" />
                <div>
                  <h3>{item.degree}</h3>
                  <p>{item.school}</p>
                </div>
                <span className="education-year">{item.year}</span>
              </article>
            ))}
          </div>
        </section>
        <section
          id="achievements"
          className="section page-width achievement-section"
        >
          <SectionHeading
            label="Beyond the code"
            title="Milestones & recognition."
          />
          <div className="achievement-grid">
            {achievements.map(item => (
              <article className="achievement-item" key={item.title}>
                <span className="achievement-symbol" aria-hidden="true">
                  {item.symbol}
                </span>
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <span className="achievement-label">{item.label}</span>
              </article>
            ))}
          </div>
        </section>
      </main>
      <footer className="contact-footer">
        <section
          id="contact"
          className="contact-section"
          aria-labelledby="contact-title"
        >
          <div className="page-width contact-inner">
            <div className="contact-copy">
              <p className="eyebrow">Good things start with a conversation</p>
              <h2 id="contact-title">
                Let’s build
                <br />
                <span>what’s next.</span>
              </h2>
              <p>
                I’m seeking a Full Stack Developer role and welcome
                conversations about web development, real-time systems, and
                interesting engineering challenges.
              </p>
              <a
                className="button button-primary"
                href={`mailto:${profile.email}`}
              >
                <ContactIcon name="email" />
                Start a conversation
              </a>
              <div className="contact-opportunity">
                Open to full stack developer roles
              </div>
            </div>
            <div className="contact-details">
              <p className="contact-group-label">Get in touch</p>
              <a className="contact-card" href={`mailto:${profile.email}`}>
                <span className="contact-icon">
                  <ContactIcon name="email" />
                </span>
                <span className="contact-card-copy">
                  <span className="contact-label">Email me</span>
                  <span className="contact-value">{profile.email}</span>
                </span>
              </a>
              <p className="contact-group-label contact-online-label">
                Find me online
              </p>
              <div className="contact-socials">
                {[
                  ["GitHub", "github", profile.github, "@Raushan018"],
                  ["LinkedIn", "linkedin", profile.linkedin, "Raushan Kumar"],
                  ["LeetCode", "leetcode", profile.leetcode, "CodeCrafters0"]
                ].map(([label, icon, href, handle]) => (
                  <ExternalLink
                    key={icon}
                    href={href}
                    className={`contact-social contact-social-${icon}`}
                  >
                    {icon === "linkedin" ? (
                      <img
                        className="contact-brand-logo"
                        src={`${process.env.PUBLIC_URL}/toolkit/linkedin.svg`}
                        alt=""
                        width="26"
                        height="26"
                      />
                    ) : (
                      <span
                        className="contact-brand-icon"
                        aria-hidden="true"
                        style={{
                          maskImage: `url(${process.env.PUBLIC_URL}/toolkit/${icon}.svg)`,
                          WebkitMaskImage: `url(${process.env.PUBLIC_URL}/toolkit/${icon}.svg)`
                        }}
                      />
                    )}
                    <span>
                      <strong>{label}</strong>
                      <span className="contact-handle">{handle}</span>
                    </span>
                  </ExternalLink>
                ))}
              </div>
              <a className="resume-link" href={profile.resume} download>
                <ContactIcon name="resume" />
                Download resume <span className="resume-file-type">PDF</span>
              </a>
            </div>
          </div>
        </section>
        <div className="site-footer page-width">
          <div className="footer-identity">
            <a
              className="wordmark"
              href="#home"
              aria-label="Raushan Kumar home"
            >
              rk<span>.</span>
            </a>
            <span>
              {profile.name}
              <span className="footer-role">Full Stack Developer</span>
            </span>
          </div>
          <p>© 2024 {profile.name}. Built with React.</p>
          <a href="#home">Back to top</a>
        </div>
      </footer>
    </div>
  );
}
