import { useEffect, useState } from "react";

const heroBadges = ["⚡ Motion-first UI", "🧠 Product Strategy", "🚀 Full Stack Delivery"];

const highlights = [
  {
    label: "Projects Delivered",
    value: 48,
    suffix: "+",
    detail: "SaaS, e-commerce, and internal tools across 6 industries."
  },
  {
    label: "Years Experience",
    value: 7,
    suffix: "",
    detail: "React, Node, cloud platforms, and product analytics."
  },
  {
    label: "Team Leadership",
    value: 12,
    suffix: "",
    detail: "Cross-functional squads mentored from MVP to scale."
  }
];

const skills = [
  "React + TypeScript",
  "Node.js + Nest",
  "GraphQL + REST",
  "AWS + Vercel",
  "PostgreSQL + MongoDB",
  "Docker + CI/CD",
  "Design Systems",
  "Product Strategy",
  "Realtime Systems",
  "Testing + Observability"
];

const projects = [
  {
    name: "Atlas Commerce",
    stack: "Next.js • Stripe • Prisma",
    summary:
      "Headless commerce engine with realtime inventory sync and AI merchandising.",
    outcome: "+38% conversion lift",
    tags: ["Growth", "E-commerce", "AI"]
  },
  {
    name: "Pulse Analytics",
    stack: "React • Node • Snowflake",
    summary:
      "Executive dashboards streaming multi-tenant data with sub-second latency.",
    outcome: "4x faster insights",
    tags: ["Data", "Realtime", "B2B"]
  },
  {
    name: "Nova Health",
    stack: "React Native • GraphQL • AWS",
    summary:
      "HIPAA-ready mobile experience for patient onboarding and telehealth.",
    outcome: "95% satisfaction",
    tags: ["Health", "Mobile", "Security"]
  }
];

const timeline = [
  {
    role: "Lead Full Stack Developer",
    company: "Aurora Labs",
    period: "2022 — Present",
    detail:
      "Architecting scalable platforms, coaching teams, and partnering with leadership on product direction."
  },
  {
    role: "Senior Frontend Engineer",
    company: "Neon Digital",
    period: "2019 — 2022",
    detail:
      "Built design systems and performance-first UX for consumer fintech apps."
  },
  {
    role: "Full Stack Engineer",
    company: "Studio Spark",
    period: "2017 — 2019",
    detail:
      "Delivered responsive web apps and API services for early-stage startups."
  }
];

const testimonials = [
  {
    quote:
      "Meet translated our vision into a seamless product experience in record time.",
    name: "Ava Patel",
    title: "VP Product, Atlas Commerce"
  },
  {
    quote:
      "A rare blend of engineering depth and design intuition.",
    name: "Lucas Hernandez",
    title: "CTO, Pulse Analytics"
  }
];

const services = [
  {
    title: "Product Discovery",
    copy: "Workshops, roadmaps, and rapid prototyping to align teams fast."
  },
  {
    title: "Full Stack Delivery",
    copy: "From UX to backend architecture, built for scale and velocity."
  },
  {
    title: "Design Systems",
    copy: "Reusable UI libraries with accessibility and performance baked in."
  }
];

const processSteps = [
  {
    title: "Vision & Strategy",
    description:
      "Define the north star, user journeys, and product metrics before a single sprint."
  },
  {
    title: "Design & Motion",
    description:
      "Craft high-fidelity UI/UX with interaction blueprints and prototyped flows."
  },
  {
    title: "Build & Launch",
    description:
      "Ship scalable systems with automated QA, analytics, and performance budgets."
  }
];

const toolbox = [
  "React",
  "Next.js",
  "Node",
  "Nest",
  "Postgres",
  "Prisma",
  "AWS",
  "Terraform",
  "Docker",
  "Figma",
  "Framer",
  "Storybook"
];

function CountUp({ value, suffix }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    let frame;
    const duration = 1200;
    const startTime = performance.now();

    const animate = (now) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const nextValue = Math.floor(progress * value);
      setDisplay(nextValue);
      if (progress < 1) {
        frame = requestAnimationFrame(animate);
      }
    };

    frame = requestAnimationFrame(animate);
    return () => cancelAnimationFrame(frame);
  }, [value]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export default function App() {
  useEffect(() => {
    const items = document.querySelectorAll("[data-reveal]");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
          }
        });
      },
      { threshold: 0.2 }
    );

    items.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="page">
      <header className="hero">
        <nav className="nav">
          <div className="logo">Meet.dev</div>
          <div className="nav-links">
            <a href="#about">About</a>
            <a href="#work">Work</a>
            <a href="#skills">Skills</a>
            <a href="#contact" className="button ghost">
              Let&apos;s Talk
            </a>
          </div>
        </nav>

        <div className="hero-content">
          <div className="hero-text" data-reveal>
            <p className="eyebrow">Full Stack Developer • Product Engineer</p>
            <h1>
              Building powerful, animated digital experiences that turn bold ideas into
              scalable products.
            </h1>
            <p className="subcopy">
              I help ambitious teams craft immersive UI/UX and modern platforms with
              measurable business impact.
            </p>
            <div className="hero-actions">
              <button className="button primary">Book a Strategy Call</button>
              <button className="button secondary">View Case Studies</button>
            </div>
            <div className="hero-badges">
              {heroBadges.map((badge) => (
                <span key={badge}>{badge}</span>
              ))}
            </div>
          </div>
          <div className="hero-visual" data-reveal>
            <div className="hero-card">
              <div className="hero-card__glow" />
              <div className="hero-card__content">
                <div className="pulse-dot" />
                <h3>Currently Crafting</h3>
                <p>Immersive dashboard experience for a health-tech scale-up.</p>
                <div className="stat-grid">
                  {highlights.map((item) => (
                    <div key={item.label} className="stat">
                      <strong>
                        <CountUp value={item.value} suffix={item.suffix} />
                      </strong>
                      <span>{item.label}</span>
                      <em>{item.detail}</em>
                    </div>
                  ))}
                </div>
              </div>
            </div>
            <div className="orbit">
              <div className="orbit-ring" />
              <div className="floating-card">
                <span>Available Q4 2026</span>
                <strong>Let&apos;s build your launch</strong>
              </div>
              <div className="floating-card alt">
                <span>Featured on</span>
                <strong>Product Hunt • Awwwards</strong>
              </div>
            </div>
          </div>
        </div>
      </header>

      <section id="about" className="section about" data-reveal>
        <div className="section-heading">
          <p className="eyebrow">About</p>
          <h2>Engineering with a product mindset.</h2>
        </div>
        <div className="about-grid">
          <p>
            I&apos;m Meet, a full stack developer blending pixel-perfect UI/UX with robust
            backend systems. I love transforming complex requirements into intuitive
            experiences that feel fast, fluid, and alive.
          </p>
          <p>
            My process unites research, motion design, and scalable architecture so every
            release feels polished and powerful. I partner closely with founders and
            teams to ensure the roadmap stays focused and impactful.
          </p>
        </div>
        <div className="service-grid">
          {services.map((service) => (
            <div key={service.title} className="service-card">
              <h3>{service.title}</h3>
              <p>{service.copy}</p>
              <button className="text-button">Learn more →</button>
            </div>
          ))}
        </div>
      </section>

      <section id="work" className="section work" data-reveal>
        <div className="section-heading">
          <p className="eyebrow">Featured Work</p>
          <h2>Bold products, powerful outcomes.</h2>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article key={project.name} className="project-card">
              <div className="project-glow" />
              <div className="project-tags">
                {project.tags.map((tag) => (
                  <span key={tag}>{tag}</span>
                ))}
              </div>
              <h3>{project.name}</h3>
              <p className="stack">{project.stack}</p>
              <p>{project.summary}</p>
              <span className="outcome">{project.outcome}</span>
              <button className="button ghost">View project</button>
            </article>
          ))}
        </div>
      </section>

      <section id="skills" className="section skills" data-reveal>
        <div className="section-heading">
          <p className="eyebrow">Skills</p>
          <h2>Full stack toolbox for end-to-end delivery.</h2>
        </div>
        <div className="skills-grid">
          {skills.map((skill) => (
            <span key={skill} className="skill-pill">
              {skill}
            </span>
          ))}
        </div>
        <div className="toolbox">
          <p className="toolbox-title">Daily toolkit</p>
          <div className="toolbox-grid">
            {toolbox.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </div>
      </section>

      <section className="section process" data-reveal>
        <div className="section-heading">
          <p className="eyebrow">Process</p>
          <h2>From vision to launch, without the chaos.</h2>
        </div>
        <div className="process-grid">
          {processSteps.map((step, index) => (
            <div key={step.title} className="process-card">
              <span className="process-index">0{index + 1}</span>
              <h3>{step.title}</h3>
              <p>{step.description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section timeline" data-reveal>
        <div className="section-heading">
          <p className="eyebrow">Experience</p>
          <h2>Experience that ships impact.</h2>
        </div>
        <div className="timeline-list">
          {timeline.map((item) => (
            <div key={item.company} className="timeline-item">
              <div>
                <h3>{item.role}</h3>
                <p>{item.company}</p>
              </div>
              <div>
                <span>{item.period}</span>
                <p>{item.detail}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="section testimonials" data-reveal>
        <div className="section-heading">
          <p className="eyebrow">Testimonials</p>
          <h2>Teams love building with me.</h2>
        </div>
        <div className="testimonial-grid">
          {testimonials.map((item) => (
            <div key={item.name} className="testimonial-card">
              <p>“{item.quote}”</p>
              <div>
                <strong>{item.name}</strong>
                <span>{item.title}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="section contact" data-reveal>
        <div className="contact-card">
          <div>
            <p className="eyebrow">Let&apos;s Build</p>
            <h2>Ready to launch a powerful product?</h2>
            <p>
              Share your vision, and I&apos;ll help you craft a high-performing platform with
              memorable UX.
            </p>
          </div>
          <form className="contact-actions">
            <div className="input-grid">
              <input type="text" placeholder="Your name" />
              <input type="email" placeholder="Email address" />
            </div>
            <input type="text" placeholder="Project type" />
            <textarea placeholder="Tell me about your product..." rows={4} />
            <button type="submit" className="button primary">
              Schedule a Call
            </button>
            <div className="contact-details">
              <span>meet@portfolio.dev</span>
              <span>Based in Remote / Worldwide</span>
            </div>
          </form>
        </div>
      </section>

      <footer className="footer">
        <div>
          <strong>Meet.dev</strong>
          <p>Full Stack Developer • UI/UX Motion Specialist</p>
        </div>
        <div className="footer-links">
          <a href="#">LinkedIn</a>
          <a href="#">GitHub</a>
          <a href="#">Behance</a>
        </div>
      </footer>
    </div>
  );
}
