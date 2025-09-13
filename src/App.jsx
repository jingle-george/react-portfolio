import React from 'react';
import './index.css';
import ProfileImage from './assets/jingle1.jpg'; // ✅ Ensure correct path

export default function App() {
  return (
    <>
      {/* Navbar */}
      <header className="navbar navbar-expand-lg navbar-dark bg-dark sticky-top px-3">
        <a className="navbar-brand fw-bold" href="#home">Jingle</a>
        <nav className="ms-auto">
          <a className="nav-link d-inline px-2 text-white" href="#home">Home</a>
          <a className="nav-link d-inline px-2 text-white" href="#about">About</a>
          <a className="nav-link d-inline px-2 text-white" href="#education">Education</a>
          <a className="nav-link d-inline px-2 text-white" href="#projects">Projects</a>
          <a className="nav-link d-inline px-2 text-white" href="#skills">Skills</a>
          <a className="nav-link d-inline px-2 text-white" href="#contact">Contact</a>
        </nav>
      </header>

      {/* Home Section */}
      <section id="home" className="py-5 text-center bg-light">
        <div className="container d-flex flex-column align-items-center">
          <img src={ProfileImage} alt="Profile" className="rounded-circle mb-3" width="200" />
          <h1>Jingle George</h1>
          <p className="lead">Full Stack Developer | HTML | CSS | JavaScript | Python</p>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="mb-4">About Me</h2>
          <p>Hello! I'm <strong>Jingle George</strong>. I have a background in computer applications and completed my MCA in 2008.</p>
          <p>Currently learning <strong>HTML</strong>, <strong>CSS</strong>, and <strong>Python</strong> to build a career in tech.</p>
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="py-5 bg-white">
        <div className="container text-center">
          <h2 className="mb-4">Education</h2>
          <div className="row">
            <div className="col-md-6">
              <div className="card mb-3 p-3">
                <h4>MCA - M.G University</h4>
                <p>2005 – 2008</p>
              </div>
            </div>
            <div className="col-md-6">
              <div className="card mb-3 p-3">
                <h4>Degree - Assumption College</h4>
                <p>2003 – 2005</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="mb-4">Projects</h2>
          <div className="card bg-dark text-white p-4 mx-auto" style={{ maxWidth: "600px" }}>
            <h4>Portfolio Website</h4>
            <p>A responsive website built with React and Bootstrap.</p>
            <a href="#" className="btn btn-light mt-2" target="_blank">View Code</a>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section id="skills" className="py-5 bg-white">
        <div className="container text-center">
          <h2 className="mb-4">Skills</h2>
          <div>
            {['HTML', 'CSS', 'JavaScript', 'Python', 'C', 'C++'].map(skill => (
              <span className="badge bg-dark m-1 p-2" key={skill}>{skill}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-5 bg-light">
        <div className="container text-center">
          <h2 className="mb-3">Contact</h2>
          <p>Email: <a href="mailto:jinglegeorge@gmail.com">jinglegeorge@gmail.com</a></p>
          <p>Phone: <a href="tel:+919620302520">+91 9620302520</a></p>
          <div className="mt-3">
            <a href="https://facebook.com" className="text-dark me-3"><i className="bi bi-facebook"></i></a>
            <a href="https://instagram.com" className="text-dark me-3"><i className="bi bi-instagram"></i></a>
            <a href="https://wa.me/919620302520" className="text-dark me-3"><i className="bi bi-whatsapp"></i></a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-dark text-white text-center py-3">
        <p className="mb-0">&copy; 2025 Jingle George | Powered by creativity and code</p>
      </footer>
    </>
  );
}
