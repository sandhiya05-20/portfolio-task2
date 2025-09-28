import React from "react";
import "./App.css";

function App() {
  return (
    <div className="App">
      {/* Navbar */}
      <nav className="navbar">
        <h2>🌟 My Portfolio</h2>
        <ul>
          <li><a href="#home">Home</a></li>
          <li><a href="#about">About</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>

      {/* Home Section */}
      <section id="home" className="section">
        <h1>Hello, I’m <span>Your Name</span></h1>
        <p>Aspiring Web Developer | React Enthusiast 🚀</p>
      </section>

      {/* About Section */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          I am a 2nd year student passionate about building modern web
          applications. I enjoy learning new technologies and creating projects
          that solve real-world problems.
        </p>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2>Projects</h2>
        <ul>
          <li>📌 Event Registration App (Task 1)</li>
          <li>📌 Portfolio Website (Task 2)</li>
        </ul>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>
        <p>Email: <a href="mailto:youremail@gmail.com">youremail@gmail.com</a></p>
        <p>LinkedIn: <a href="https://linkedin.com">linkedin.com/in/yourprofile</a></p>
      </section>

      {/* Footer */}
      <footer>
        <p>© 2025 My Portfolio | Built with React</p>
      </footer>
    </div>
  );
}

export default App;
