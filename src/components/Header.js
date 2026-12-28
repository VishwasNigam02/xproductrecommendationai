import { MdBrightness4, MdMenu } from "react-icons/md";

function Header({ theme, onToggleTheme, onOpenMenu }) {
  const isDark = theme === "dark";

  return (
    <header className="header">
      <button
        type="button"
        className="icon-button menu-button"
        aria-label="Open menu"
        onClick={onOpenMenu}
      >
        <MdMenu aria-hidden="true" />
      </button>
      <h1>Product Recommendation AI</h1>
      <button
        type="button"
        className="icon-button theme-button"
        aria-label={
          isDark ? "Dark mode, switch to light" : "Light mode, switch to dark"
        }
        onClick={onToggleTheme}
      >
        <span>{isDark ? "Dark" : "Light"}</span>
        <MdBrightness4 aria-hidden="true" />
      </button>
    </header>
  );
}

export default Header;
