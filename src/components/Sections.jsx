import './Sections.css';

const skills = [
  { name: 'HTML5', icon: '🌐', level: 'Frontend' },
  { name: 'CSS3', icon: '🎨', level: 'Frontend' },
  { name: 'JavaScript', icon: '⚡', level: 'Frontend' },
  { name: 'React', icon: '⚛️', level: 'Frontend' },
  { name: 'Bootstrap', icon: '🅱️', level: 'Frontend' },
  { name: 'Python', icon: '🐍', level: 'Programming' },
  { name: 'Java', icon: '☕', level: 'Programming' },
  { name: 'SQL', icon: '🗄️', level: 'Database' },
  { name: 'Git & GitHub', icon: '🔧', level: 'Tools' }
];

const projects = [
  {
    number: '01',
    title: 'Diploma Dost AI',
    description: 'An AI-powered chatbot concept designed to help diploma students access academic information and learning support.',
    tech: 'AI • Python • Web Development',
    link: 'https://github.com/'
  },
  {
    number: '02',
    title: 'IoT Fire Fighting Robot',
    description: 'An Arduino-based robotics project designed to demonstrate fire detection and automated response using sensors.',
    tech: 'Arduino • IoT • Electronics',
    link: 'https://github.com/'
  },
  {
    number: '03',
    title: 'Explore Paradise',
    description: 'A tourism website concept showcasing destinations and travel information through a user-friendly interface.',
    tech: 'HTML • CSS • JavaScript',
    link: 'https://github.com/'
  }
];

function SectionTitle({ tag, title, subtitle }) {
  return (
    <div className="section-title">
      <span>{tag}</span>
      <h2>{title}</h2>
      <p>{subtitle}</p>
    </div>
  );
}

export function About() {
  return (
    <section id="about" className="content-section">
      <SectionTitle
        tag="GET TO KNOW ME"
        title="About Me"
        subtitle="A little introduction about my journey."
      />

      <div className="about-card">
        <div className="about-text">
          <h3>Learning today, building for tomorrow.</h3>
          <p>
            I am a Computer Science student with a background
            in Computer Engineering. I enjoy developing web
            applications, exploring new technologies and
            solving practical problems through code.
          </p>
          <p>
            My interests include frontend development,
            artificial intelligence and software engineering.
            I believe consistent learning and practical
            experience are essential to becoming a good developer.
          </p>
        </div>

        <div className="about-facts">
          <div><strong>89.37%</strong><span>Diploma Score</span></div>
          <div><strong>CSE</strong><span>B.Tech Studies</span></div>
          <div><strong>React</strong><span>Current Focus</span></div>
          <div><strong>AI</strong><span>Area of Interest</span></div>
        </div>
      </div>
    </section>
  );
}

export function Skills() {
  return (
    <section id="skills" className="content-section">
      <SectionTitle
        tag="MY TECH STACK"
        title="Technical Skills"
        subtitle="Technologies and tools I am learning and using."
      />

      <div className="skills-grid">
        {skills.map((skill) => (
          <div className="skill-card" key={skill.name}>
            <span className="skill-icon">{skill.icon}</span>
            <h3>{skill.name}</h3>
            <p>{skill.level}</p>
          </div>
        ))}
      </div>
    </section>
  );
}

export function Projects() {
  return (
    <section id="projects" className="content-section">
      <SectionTitle
        tag="MY WORK"
        title="Featured Projects"
        subtitle="Some projects that demonstrate my learning and creativity."
      />

      <div className="projects-grid">
        {projects.map((project) => (
          <article className="project-card" key={project.number}>
            <span className="project-number">{project.number}</span>
            <div className="project-symbol">✦</div>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <span className="project-tech">{project.tech}</span>
            <a href={project.link} target="_blank" rel="noreferrer">
              GitHub Repository ↗
            </a>
          </article>
        ))}
      </div>
    </section>
  );
}

export function Education() {
  return (
    <section id="education" className="content-section">
      <SectionTitle
        tag="MY BACKGROUND"
        title="Education & Experience"
        subtitle="My academic and professional journey."
      />

      <div className="timeline">
        <article className="timeline-card">
          <span className="timeline-date">2026 – Present</span>
          <h3>B.Tech – Computer Science and Engineering</h3>
          <p>Madanapalle Institute of Technology & Science</p>
          <span>Undergraduate studies</span>
        </article>

        <article className="timeline-card">
          <span className="timeline-date">2023 – 2026</span>
          <h3>Diploma – Computer Engineering</h3>
          <p>Government Polytechnic for Women, Kadapa</p>
          <span>89.37%</span>
        </article>

        <article className="timeline-card">
          <span className="timeline-date">Professional Experience</span>
          <h3>Full Stack Developer Intern</h3>
          <p>Zorvixe Technologies</p>
          <span>Frontend and full-stack development learning</span>
        </article>
      </div>
    </section>
  );
}

export function Certifications() {
  return (
    <section id="certifications" className="content-section">
      <SectionTitle
        tag="CONTINUOUS LEARNING"
        title="Certifications & Learning"
        subtitle="Courses and workshops that support my growth."
      />

      <div className="certification-grid">
        <article className="certification-card">
          <span>✦</span>
          <h3>Generative AI & Advanced Python</h3>
          <p>MITS Workshop</p>
        </article>

        <article className="certification-card">
          <span>✦</span>
          <h3>Generative AI with Capstone</h3>
          <p>Learning Links Foundation & IBM SkillsBuild</p>
        </article>

        <article className="certification-card">
          <span>✦</span>
          <h3>Web Development</h3>
          <p>Practical frontend development learning</p>
        </article>
      </div>
    </section>
  );
}

export function Contact() {
  return (
    <section id="contact" className="content-section">
      <div className="contact-card">
        <span>LET'S CONNECT</span>
        <h2>Have a project in mind?</h2>
        <p>
          I am interested in learning, collaborating and
          connecting with people in technology.
        </p>

        <a href="mailto:YOUR_EMAIL@example.com" className="primary-btn">
          Contact Me ↗
        </a>

        <div className="contact-socials">
          <a href="https://github.com/susmitha-cme" target="_blank" rel="noreferrer">GitHub</a>
          <a href="www.linkedin.com/in/susmithabojanapu" target="_blank" rel="noreferrer">LinkedIn</a>
        </div>
      </div>
    </section>
  );
}