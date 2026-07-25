import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowUpRight, BriefcaseBusiness, CheckCircle2, Github, Linkedin, Mail, Sparkles, Star } from 'lucide-react';
import './styles.css';

const links = {
  github: 'https://github.com/rahmanizahra',
  linkedin: 'https://www.linkedin.com/in/zahra-rahmani-63a58b85/',
  upwork: 'https://www.upwork.com/freelancers/~017ea20fbe6855c413',
  movieAtlas: 'https://moviesatlas.netlify.app/',
  dashboardUi: 'https://dashboarduidemo.netlify.app/',
  ecommerceSkincare: 'https://e-commerce-skincare.netlify.app/',
};

const skills = [
  'React',
  'JavaScript',
  'TypeScript',
  'HTML5',
  'CSS3',
  'Responsive Design',
  'Tailwind CSS',
  'REST APIs',
  'React Query',
  'Zustand',
  'React Router',
  'Testing',
  'Vite',
  'Git',
  'Performance',
  'Accessibility',
];

const services = [
  'Build modern React websites and dashboards from Figma, wireframes, or product ideas.',
  'Improve frontend quality with clean components, reusable UI patterns, and maintainable code.',
  'Connect apps to APIs, add search/filter flows, loading states, error states, and responsive layouts.',
  'Polish existing websites for speed, accessibility, mobile usability, and professional presentation.',
];

const projects = [
  {
    title: 'MovieAtlas',
    image: '/movie-atlas.png',
    type: 'React Movie Discovery App',
    description:
      'A production-style movie discovery app with search, movie details, favorites, recently viewed items, localization support, API integration, and component tests.',
    stack: ['React', 'TypeScript', 'Vite', 'React Query', 'Zustand', 'React Router'],
    status: 'Featured project',
    href: links.movieAtlas,
  },
  {
    title: 'Dashboard UI',
    image: '/dashboard-ui.png',
    type: 'React Analytics Dashboard',
    description:
      'A polished dashboard UI with analytics cards, chart-focused layouts, data tables, filters, and responsive admin-style workflows.',
    stack: ['React', 'TypeScript', 'Charts', 'Tables', 'Responsive UI'],
    status: 'Completed project',
    href: links.dashboardUi,
  },
  {
    title: 'E-commerce for Skin Care',
    image: '/ecommerce-skincare.png',
    type: 'React E-commerce Store',
    description:
      'A fully responsive e-commerce storefront for a skin care brand, featuring product browsing, cart flows, checkout UI, and a clean, modern shopping experience.',
    stack: ['React', 'TypeScript', 'Cart UI', 'API', 'Responsive UX'],
    status: 'Completed project',
    href: links.ecommerceSkincare,
  },
];

function App() {
  return (
    <main>
      <header className="site-header">
        <a href="#" className="brand" aria-label="Zahra Rahmani home">
          ZR
        </a>
        <nav aria-label="Main navigation">
          <a href="#work">Work</a>
          <a href="#skills">Skills</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section className="hero">
        <div className="hero-content">
          <div className="eyebrow">
            <Sparkles size={16} aria-hidden="true" />
            Available for freelance frontend projects
          </div>
          <h1>Frontend Developer building clean, fast, and business-ready web apps.</h1>
          <p>
            Hi, I’m Zahra Rahmani — a frontend developer with 5 years of experience creating responsive interfaces,
            React applications, API-powered user flows, and polished web experiences for modern businesses.
          </p>
          <div className="actions">
            <a className="button primary" href={links.upwork} target="_blank" rel="noreferrer">
              Hire me on Upwork
              <ArrowUpRight size={18} aria-hidden="true" />
            </a>
            <a className="button secondary" href="#work">
              View projects
            </a>
          </div>
          <div className="hero-stats" aria-label="Professional highlights">
            <span>5 years experience</span>
            <span>React specialist</span>
            <span>Remote-ready</span>
          </div>
        </div>
        <div className="hero-photo-card" aria-label="Portrait of Zahra Rahmani">
          <img src="/zahra.png" alt="Zahra Rahmani" />
        </div>
      </section>

      <section className="section split">
        <div>
          <p className="section-label">What I Do</p>
          <h2>I help clients turn ideas into reliable frontend products.</h2>
        </div>
        <div className="service-list">
          {services.map((service) => (
            <article className="service-card" key={service}>
              <CheckCircle2 size={20} aria-hidden="true" />
              <p>{service}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="work">
        <div className="section-heading">
          <p className="section-label">Selected Work</p>
          <h2>Projects and case studies</h2>
          <p>
            This portfolio is designed to grow. MovieAtlas is featured now, with additional client-style case studies
            ready to add as new projects are completed.
          </p>
        </div>
        <div className="project-grid">
          {projects.map((project) => (
            <article className="project-card" key={project.title}>
              <img src={project.image} alt={`${project.title} screenshot`} />
              <div className="project-topline">
                <span>{project.status}</span>
                <BriefcaseBusiness size={18} aria-hidden="true" />
              </div>
              <h3>{project.title}</h3>
              <p className="project-type">{project.type}</p>
              <p>{project.description}</p>
              <div className="tags">
                {project.stack.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </div>
              <a href={project.href} target={project.href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                View project <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </article>
          ))}
        </div>
      </section>

      <section className="section" id="skills">
        <div className="section-heading">
          <p className="section-label">Skills</p>
          <h2>Frontend tools I use to build professional apps</h2>
        </div>
        <div className="skill-grid">
          {skills.map((skill) => (
            <span key={skill}>{skill}</span>
          ))}
        </div>
      </section>

      <section className="section testimonial">
        <Star size={24} aria-hidden="true" />
        <h2>Why clients should hire me</h2>
        <p>
          I focus on clear communication, clean implementation, mobile-first UI, and practical solutions that are easy
          for clients and teams to maintain after delivery.
        </p>
      </section>

      <section className="section contact" id="contact">
        <p className="section-label">Contact</p>
        <h2>Need a frontend developer for your next project?</h2>
        <p>
          I’m available for Upwork projects, frontend roles, and collaboration on React-based websites and applications.
        </p>
        <div className="contact-links">
          <a href={links.upwork} target="_blank" rel="noreferrer">
            <BriefcaseBusiness size={18} aria-hidden="true" /> Upwork
          </a>
          <a href={links.github} target="_blank" rel="noreferrer">
            <Github size={18} aria-hidden="true" /> GitHub
          </a>
          <a href={links.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={18} aria-hidden="true" /> LinkedIn
          </a>
          <a href="mailto:hello@example.com">
            <Mail size={18} aria-hidden="true" /> Email
          </a>
        </div>
      </section>
    </main>
  );
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
