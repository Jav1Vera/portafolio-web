import React from "react";
import { useTheme } from "../ThemeContext";
import "./Header.css";

export default function Header() {
  const { theme, setTheme } = useTheme();

  const toggleTheme = () => setTheme(theme === "dark" ? "light" : "dark");;

  return (
    <header className="main-header">
      <img src="/img/cat.png" 
      alt="Logo" className="header-logo"
      style={{ filter: theme === "light" ? "invert(1)" : "none",
        transition: "filter 0.2s"
       }}
      />
      <span className="header-title">Folio-Folia</span>
      <img
        src="/img/deco.png"
        alt="Decorativo"
        className="header-deco"
        onClick={toggleTheme}
        style={{
        width: "32px",
        height: "32px",
        cursor: "pointer",
        filter: theme === "light" ? "invert(1)" : "none",
        marginRight: "50px"
  }}
/>
    </header>
  );
}