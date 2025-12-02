import React from "react";
import "./NavigationHorizontal.css";

export default function NavigationHorizontal({ scrollToInicio, scrollToAbout, scrollToWork, scrollToContact }) {
  return (
    <nav className="navigation-horizontal">
      <span className="nav-item" onClick={scrollToInicio}>INICIO</span>
      <span className="nav-item" onClick={scrollToAbout}>ABOUT</span>
      <span className="nav-item" onClick={scrollToWork}>WORK</span>
      <span className="nav-item" onClick={scrollToContact}>CONTACT</span>
    </nav>
  );
}