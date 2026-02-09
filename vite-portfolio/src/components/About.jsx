import "../styles/about.css";

export default function About() {
  return (
    <section id="about" className="anchor-offset section-bg">
      <div className="container fade-in">
        <h2 className="section-title">About me</h2>
        <div className="about card">
          <p>
            I’m a Computer Science student and aspiring Web Developer focused on building
            responsive, accessible, and scalable interfaces. I enjoy turning ideas into
            polished products and collaborating across the stack.
          </p>
          <p className="text-muted">
            Core strengths: React component architecture, clean CSS, REST APIs, and
            Node.js + MongoDB integrations. I value maintainable code, clarity in structure,
            and thoughtful UX.
          </p>
        </div>
      </div>
    </section>
  );
}
