import "../styles/navbar.css";

export default function ThemeToggle({ theme, setTheme }) {
  return (
    <div className="container" style={{ display: "flex", justifyContent: "flex-end" }}>
      <button
        className="button button-ghost"
        style={{ marginTop: 16 }}
        onClick={() => setTheme(theme === "light" ? "dark" : "light")}
        aria-label="Toggle theme"
      >
        {theme === "light" ? "Dark mode" : "Light mode"}
      </button>
    </div>
  );
}
