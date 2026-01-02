export default function Header() {
  return (
    <header className="header">
      <div>
        <h1>Nirali Ramani</h1>
        <p>Frontend Developer | React</p>
      </div>

      <a
        href="/resume.pdf"
        target="_blank"
        rel="noreferrer"
        className="resume-btn"
      >
        Download Resume
      </a>
    </header>
  );
}