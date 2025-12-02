import React from "react";
import "./NavigationVertical.css";

export default function NavigationVertical({ scrollToInicio, scrollToAbout, scrollToWork, scrollToContact }) {
  return (
    <nav className="navigation-vertical">
      <span className="nav-item" onClick={scrollToInicio}>INICIO</span>
      <span className="nav-item" onClick={scrollToAbout}>ABOUT</span>
      <span className="nav-item" onClick={scrollToWork}>WORK</span>
      <span className="nav-item" onClick={scrollToContact}>CONTACT</span>
    </nav>
  );
}