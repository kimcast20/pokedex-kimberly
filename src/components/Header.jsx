import { Moon, Sun } from "lucide-react";

function Header({ darkMode, onToggleTheme }) {
  return (
    <header className="header">
      <a href="#home" className="logo">
        POKÉ<span>DEX</span>
      </a>

      <button
        className="theme-toggle"
        onClick={onToggleTheme}
        aria-label="Cambiar tema"
      >
        {darkMode ? <Sun size={19} /> : <Moon size={19} />}
        <span className="toggle-circle"></span>
      </button>
    </header>
  );
}

export default Header;
