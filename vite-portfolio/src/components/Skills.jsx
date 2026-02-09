import "../styles/skills.css";

export default function Skills() {
  return (
    <section id="skills" className="anchor-offset section-bg">
      <div className="container fade-in">
        <h2 className="section-title">Skills</h2>
        <div className="grid grid-4 skills-grid">
          <div className="card skill">
            <h3>Frontend</h3>
            <ul>
              <li>React, React Router</li>
              <li>JavaScript (ES6+)</li>
              <li>HTML5, CSS3</li>
              <li>Responsive design, Accessibility</li>
            </ul>
          </div>
          <div className="card skill">
            <h3>Backend</h3>
            <ul>
              <li>Node.js, Express</li>
              <li>REST APIs, JWT</li>
              <li>Authentication & Authorization</li>
            </ul>
          </div>
          <div className="card skill">
            <h3>Database</h3>
            <ul>
              <li>MongoDB, Mongoose</li>
              <li>Data modeling</li>
            </ul>
          </div>
          <div className="card skill">
            <h3>Tools</h3>
            <ul>
              <li>Git, GitHub</li>
              <li>Vite, npm</li>
              <li>Postman</li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
