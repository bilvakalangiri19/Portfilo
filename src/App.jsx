
import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* NAVBAR */}
      <nav className="navbar">
        <h2 className="logo">Bilva<span>.</span></h2>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#education">Education</a>
          <a href="#certifications">Certifications</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#resume">Resume</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="#contact" className="nav-button">Let's Talk</a>
      </nav>

      {/* HERO SECTION */}
      <section className="hero-section" id="home">

        <div className="hero-content">

          <p className="intro">HELLO, I'M</p>

          <h1>
            Bilva Sai <span>Mani Deepika</span>
          </h1>

          <h2>AI & ML Enthusiast | Frontend Developer</h2>

          <p className="description">
            I build intelligent solutions and creative digital experiences
            using technology, design, and innovation.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              Explore My Work
            </a>

            <a href="#contact" className="secondary-btn">
              Contact Me
            </a>
          </div>

        </div>

        {/* PROFILE IMAGE */}
        <div className="hero-image-container">

          <img
            src="/profile.jpeg"
            alt="Bilva Sai Mani Deepika"
            className="profile-image"
          />

          <div className="profile-image-decoration"></div>

        </div>

      </section>

      {/* ABOUT SECTION */}
      <section className="about-section" id="about">

        <div className="section-heading">
          <p className="intro">GET TO KNOW ME</p>
          <h2>About <span>Me</span></h2>
        </div>

        <div className="about-content">

          <div className="about-text">

            <h3>Turning ideas into meaningful digital experiences.</h3>

            <p>
              I'm a Computer Science Engineering student specializing in
              Artificial Intelligence and Machine Learning. I enjoy exploring
              new technologies and building practical solutions to real-world
              problems.
            </p>

            <p>
              My interests include Artificial Intelligence, Machine Learning,
              Generative AI, Web Development and UI/UX Design.
              I believe in continuous learning, creativity and building
              technology that makes a difference.
            </p>

            <a href="#contact" className="primary-btn">
              Let's Connect
            </a>

          </div>

          <div className="about-card">

            <div className="about-detail">
              <span>01</span>
              <div>
                <h4>Education</h4>
                <p>B.Tech – Computer Science Engineering</p>
                <p>Specialization in AI & ML</p>
              </div>
            </div>

            <div className="about-detail">
              <span>02</span>
              <div>
                <h4>Interests</h4>
                <p>Artificial Intelligence</p>
                <p>Web Development & UI/UX</p>
              </div>
            </div>

            <div className="about-detail">
              <span>03</span>
              <div>
                <h4>Currently Exploring</h4>
                <p>Generative AI & Agentic AI</p>
                <p>Intelligent Applications</p>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* EDUCATION SECTION */}
      <section className="education-section" id="education">

        <div className="section-heading">

          <p className="intro">MY ACADEMIC JOURNEY</p>

          <h2>
            Educational <span>Background</span>
          </h2>

          <p className="section-description">
            My academic journey and the foundation behind my technical interests.
          </p>

        </div>

        <div className="education-container">

          <div className="education-card">

            <div className="education-number">01</div>

            <div className="education-info">

              <span className="education-status">
                CURRENTLY PURSUING
              </span>

              <h3>Bachelor of Technology</h3>

              <h4>Computer Science Engineering</h4>

              <p>
                Specialization in Artificial Intelligence and Machine Learning.
              </p>

              <div className="education-tags">
                <span>Artificial Intelligence</span>
                <span>Machine Learning</span>
                <span>Computer Science</span>
              </div>

            </div>

            <div className="education-icon">
              <span>🎓</span>
            </div>

          </div>

        </div>
      </section>

      {/* CERTIFICATIONS SECTION */}
      <section className="certifications-section" id="certifications">

        <div className="section-heading">

          <p className="intro">MY PROFESSIONAL DEVELOPMENT</p>

          <h2>
            Certifications <span>& Achievements</span>
          </h2>

          <p className="section-description">
            Professional certifications and courses that reflect my
            commitment to continuous learning and technical growth.
          </p>

        </div>

        <div className="certifications-grid">

          <div className="certification-card">
            <span className="certification-number">01</span>
            <div className="certification-icon">☁️</div>
            <h3>Azure AI Fundamentals</h3>
            <p className="certification-issuer">Microsoft</p>
            <p className="certification-date">Issued: June 2025</p>
            <span className="certification-category">AI & Cloud</span>
          </div>

          <div className="certification-card">
            <span className="certification-number">02</span>
            <div className="certification-icon">🤖</div>
            <h3>
              Oracle Cloud Infrastructure 2025 Certified AI Foundations Associate
            </h3>
            <p className="certification-issuer">Oracle University</p>
            <p className="certification-date">Issued: April 2026</p>
            <span className="certification-category">AI & Cloud</span>
          </div>

          <div className="certification-card">
            <span className="certification-number">03</span>
            <div className="certification-icon">🗄️</div>
            <h3>Introduction to Database Systems</h3>
            <p className="certification-issuer">NPTEL – IIT Madras</p>
            <p className="certification-date">January – April 2025</p>
            <span className="certification-category">Database Systems</span>
          </div>

          <div className="certification-card">
            <span className="certification-number">04</span>
            <div className="certification-icon">💻</div>
            <h3>Compiler Design – Elite</h3>
            <p className="certification-issuer">NPTEL – IIT Kharagpur</p>
            <p className="certification-date">January – April 2026</p>
            <span className="certification-category">Computer Science</span>
          </div>

        </div>
      </section>

      {/* SKILLS SECTION */}
      <section className="skills-section" id="skills">

        <div className="section-heading">

          <p className="intro">WHAT I WORK WITH</p>

          <h2>
            Technical <span>Skills</span>
          </h2>

          <p className="section-description">
            Technologies and tools I use to explore ideas and build solutions.
          </p>

        </div>

        <div className="skills-grid">

          <div className="skill-card">
            <span className="skill-number">01</span>
            <h3>Programming</h3>
            <p>Python</p>
            <p>Java</p>
            <p>JavaScript</p>
            <p>SQL</p>
          </div>

          <div className="skill-card">
            <span className="skill-number">02</span>
            <h3>AI & Machine Learning</h3>
            <p>Machine Learning</p>
            <p>Deep Learning</p>
            <p>Generative AI</p>
            <p>Agentic AI</p>
          </div>

          <div className="skill-card">
            <span className="skill-number">03</span>
            <h3>Web Development</h3>
            <p>HTML & CSS</p>
            <p>React.js</p>
            <p>Angular</p>
            <p>Responsive Design</p>
          </div>

          <div className="skill-card">
            <span className="skill-number">04</span>
            <h3>Tools & Platforms</h3>
            <p>Git & GitHub</p>
            <p>VS Code</p>
            <p>Google Colab</p>
            <p>Figma</p>
          </div>

        </div>
      </section>

      {/* PROJECTS SECTION */}
      <section className="projects-section" id="projects">

        <div className="section-heading">

          <p className="intro">MY RECENT WORK</p>

          <h2>
            Featured <span>Projects</span>
          </h2>

          <p className="section-description">
            A collection of projects where I turn ideas into practical
            applications using AI and web technologies.
          </p>

        </div>

        <div className="projects-grid">

          {/* PROJECT 1 - NEXORA */}
          <div className="project-card">

            <div className="project-image">

              <img
                src="https://www.slashgear.com/img/gallery/what-devices-are-usually-classified-as-a-gadget-what-does-the-word-mean/l-intro-1744728481.jpg"
                alt="Modern gadgets including laptop, smartphone and headphones"
              />

              <span>01 / WEB DEVELOPMENT</span>

            </div>

            <div className="project-content">

              <h3>NEXORA</h3>

              <p>
                A modern e-commerce platform for gadgets, featuring product
                browsing, search, cart management and a responsive interface.
              </p>

              <div className="project-tech">
                <span>React</span>
                <span>JavaScript</span>
                <span>CSS</span>
              </div>

              <a
                href="https://nexoraonline-app.vercel.app/"
                target="_blank"
                rel="noreferrer"
              >
                View Project ↗
              </a>

            </div>
          </div>

          {/* PROJECT 2 - LECTURAGENIE */}
          <div className="project-card">

            <div className="project-image">

              <img
                src="https://a-us.storyblok.com/f/1015735/1536x1024/f32d35a98c/how-to-take-notes-from-video-lectures-automatically.png"
                alt="AI-powered lecture note-taking and summarization"
              />

              <span>02 / GENERATIVE AI</span>

            </div>

            <div className="project-content">

              <h3>LecturaGenie</h3>

              <p>
                An AI-powered lecture summarization concept designed to help
                learners understand lengthy educational content more easily.
              </p>

              <div className="project-tech">
                <span>Python</span>
                <span>AI</span>
                <span>NLP</span>
              </div>

              <a href="#contact">Know More ↗</a>

            </div>
          </div>

          {/* PROJECT 3 - SMART LOGISTICS */}
          <div className="project-card">

            <div className="project-image">

              <img
                src="https://www.shenzhenkd.com/uploads/images/procurement-to-delivery.webp"
                alt="Smart logistics warehouse and digital supply chain"
              />

              <span>03 / AGENTIC AI</span>

            </div>

            <div className="project-content">

              <h3>Smart Logistics Framework</h3>

              <p>
                An intelligent framework exploring Agentic AI for logistics
                and supply chain management, with a focus on optimization
                and smarter decision-making.
              </p>

              <div className="project-tech">
                <span>Python</span>
                <span>Agentic AI</span>
                <span>Optimization</span>
              </div>

              <a href="#contact">Know More ↗</a>

            </div>
          </div>

        </div>
      </section>

      {/* RESUME SECTION */}
      <section className="resume-section" id="resume">

        <div className="resume-content">

          <p className="intro">MY PROFESSIONAL PROFILE</p>

          <h2>
            Explore My <span>Resume</span>
          </h2>

          <p className="resume-description">
            Interested in learning more about my academic background,
            technical skills, projects and experience?
            Take a look at my resume.
          </p>

          <div className="resume-highlights">

            <div className="resume-highlight">
              <span>🎓</span>
              <h3>Education</h3>
              <p>B.Tech – AI & ML</p>
            </div>

            <div className="resume-highlight">
              <span>💻</span>
              <h3>Technical Skills</h3>
              <p>Programming & AI</p>
            </div>

            <div className="resume-highlight">
              <span>🚀</span>
              <h3>Projects</h3>
              <p>AI & Web Development</p>
            </div>

          </div>

          <div className="resume-buttons">

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noreferrer"
              className="resume-view-btn"
            >
              View Resume ↗
            </a>

            <a
              href="/resume.pdf"
              download="Bilva_Sai_Mani_Deepika_Resume.pdf"
              className="resume-download-btn"
            >
              Download Resume ↓
            </a>

          </div>

        </div>

      </section>

      {/* CONTACT SECTION */}
      <section className="contact-section" id="contact">

        <div className="contact-content">

          <p className="intro">LET'S CONNECT</p>

          <h2>
            Have a project in <span>mind?</span>
          </h2>

          <p className="contact-description">
            I'm always open to discussing new opportunities,
            creative ideas and interesting projects.
            Let's connect and create something meaningful together.
          </p>

          {/* WHATSAPP BUTTON */}
          <a
            href="https://wa.me/919392674820?text=Hello%20Bilva!%20I%20visited%20your%20portfolio%20and%20would%20like%20to%20connect."
            target="_blank"
            rel="noreferrer"
            className="contact-email-btn"
          >
            Say Hello ↗
          </a>

          <div className="contact-details">

            <a href="mailto:bilvasai19@gmail.com">
              Email
              <span>bilvasai19@gmail.com</span>
            </a>

            <a
              href="https://www.linkedin.com/in/kalangiri-bilva-sai-mani-deepika-7ba318301/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn
              <span>Connect with me ↗</span>
            </a>

            <a
              href="https://github.com/bilvakalangiri19"
              target="_blank"
              rel="noreferrer"
            >
              GitHub
              <span>Explore my work ↗</span>
            </a>

          </div>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="footer">

        <h3>Bilva<span>.</span></h3>

        <p>
          Designed & developed with creativity and passion.
        </p>

        <p className="copyright">
          © {new Date().getFullYear()} Bilva Sai Mani Deepika. All rights reserved.
        </p>

      </footer>

    </div>
  )
}

export default App




