// SectionAbout.js
import React from "react";
import "./Section.css";

export default function SectionAbout() {
  return (
    <section className="section section-about about-bg" id="about">
      <h2 style={{writingMode: 'vertical-rl', fontWeight:900, fontSize:'2em', marginRight: '54px'}}>ABOUT</h2>
      
      <img src="/img/profile.png" 
      className="about-img" 
      alt="Cat" />

      <div className="section-content">
        <p>
          Soy diseñadora gráfica e ilustradora. Trabajo creando soluciones visuales claras, funcionales y con un estilo definido. Me especializo en diseño digital, ilustración y proyectos donde lo estético y lo práctico tienen que convivir sin pelearse. Me gusta resolver, simplificar y cuidar los detalles.
        </p>
      </div>
    </section>
  );
}