import { Suspense, lazy } from 'react';
import CapabilityGrid from './components/CapabilityGrid';
import ContactPanel from './components/ContactPanel';
import ProjectCard from './components/ProjectCard';
import SectionHeader from './components/SectionHeader';
import VisualLab from './components/VisualLab';

const AmbientBackground = lazy(() => import('./components/AmbientBackground'));

const projects = [
  {
    title: 'Signal Studio',
    description:
      'A realtime analytics surface that turns complex operational data into calm, high-signal workflows.',
    tags: ['React', 'TypeScript', 'D3', 'Cloud'],
    href: '#',
  },
  {
    title: 'Procedural Atlas',
    description:
      'A creative coding system for generating navigable mathematical landscapes and visual identities.',
    tags: ['Three.js', 'Shaders', 'Canvas', 'R3F'],
    href: '#',
  },
  {
    title: 'Agent Console',
    description:
      'A polished AI tooling interface for orchestrating research, code review, and production tasks.',
    tags: ['AI Tooling', 'Node', 'Design Systems'],
    href: '#',
  },
];

const capabilities = [
  'Frontend architecture',
  'Backend systems',
  'Cloud deployment',
  'Creative coding',
  'Game development',
  'AI tooling',
];

function App() {
  return (
    <>
      <Suspense fallback={<div className="ambient-background fallback-background" aria-hidden="true" />}>
        <AmbientBackground />
      </Suspense>
      <div className="site-shell">
        <header className="site-nav" aria-label="Primary navigation">
          <a className="brand-mark" href="#top" aria-label="Go to top">
            JR
          </a>
          <nav>
            <a href="#about">About</a>
            <a href="#projects">Projects</a>
            <a href="#lab">Lab</a>
            <a href="#contact">Contact</a>
          </nav>
        </header>

        <main id="top">
          <section className="hero-section" aria-labelledby="hero-title">
            <div className="hero-copy">
              <p className="eyebrow">Creative engineer / systems designer</p>
              <h1 id="hero-title">Your Name</h1>
              <p className="hero-tagline">
                Building elegant interfaces, intelligent tools, and generative visual systems with
                engineering discipline and artistic intent.
              </p>
              <div className="hero-actions" aria-label="Primary calls to action">
                <a className="button primary" href="#projects">
                  View Projects
                </a>
                <a className="button secondary" href="#contact">
                  Contact
                </a>
              </div>
            </div>
            <div className="hero-panel glass-card" aria-label="Profile summary">
              <span className="panel-kicker">Current focus</span>
              <p>
                Premium frontend systems, ambient 3D experiences, scalable product platforms, and
                AI-assisted workflows that make complex work feel fluid.
              </p>
            </div>
          </section>

          <section id="about" className="content-section" aria-labelledby="about-title">
            <SectionHeader
              id="about-title"
              eyebrow="About"
              title="Engineering with a visual imagination"
              text="I work across product engineering, interaction design, and generative systems. The throughline is clarity: resilient code, readable interfaces, and digital spaces that feel deliberate."
            />
            <div className="about-grid">
              <article className="glass-card narrative-card">
                <h3>Systems-minded craft</h3>
                <p>
                  I shape frontend platforms, design systems, and full-stack products with an eye
                  for performance, maintainability, and the small details users actually feel.
                </p>
              </article>
              <article className="glass-card narrative-card">
                <h3>Creative technology</h3>
                <p>
                  I use code as a visual medium: procedural geometry, ambient motion, shader-like
                  effects, and interactive experiences that stay useful rather than ornamental.
                </p>
              </article>
            </div>
          </section>

          <section id="projects" className="content-section" aria-labelledby="projects-title">
            <SectionHeader
              id="projects-title"
              eyebrow="Featured projects"
              title="Selected work"
              text="A compact set of polished project placeholders ready to be replaced with live case studies, repositories, or product launches."
            />
            <div className="project-grid">
              {projects.map((project, index) => (
                <ProjectCard key={project.title} index={index} {...project} />
              ))}
            </div>
          </section>

          <section className="content-section" aria-labelledby="skills-title">
            <SectionHeader
              id="skills-title"
              eyebrow="Skills / capabilities"
              title="From interface polish to infrastructure"
              text="A practical blend of product engineering, system design, cloud delivery, and experimental visual development."
            />
            <CapabilityGrid capabilities={capabilities} />
          </section>

          <section id="lab" className="content-section" aria-labelledby="lab-title">
            <SectionHeader
              id="lab-title"
              eyebrow="Experiments / visual lab"
              title="Procedural studies"
              text="Small explorations in fractals, particle fields, procedural shapes, and atmospheric rendering."
            />
            <VisualLab />
          </section>

          <section id="contact" className="content-section contact-section" aria-labelledby="contact-title">
            <SectionHeader
              id="contact-title"
              eyebrow="Contact"
              title="Let’s build something with depth"
              text="Available for thoughtful product work, creative technology, and ambitious interfaces."
            />
            <ContactPanel />
          </section>
        </main>
      </div>
    </>
  );
}

export default App;
