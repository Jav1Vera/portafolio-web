import React from "react";
import "./Section.css";

export default function SectionInicio() {
  return (
    <section className="section inicio-bg" id="inicio">
      <img src="/img/ilustracion2.png" className="section-bg-img" alt="fondo" />
      <div className="section-content">
        <h1>Lorem ipsum</h1>
        <p>Lorem ipsum dolor sit</p>
      </div>
    </section>
  );
}