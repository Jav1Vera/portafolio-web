import React from "react";
import "./Section.css";

export default function SectionContact() {
  return (
    <section className="section contact-bg contact-section" id="contact">
      {/* Ilustración de fondo */}
      <img
        src="/img/fondo-contact.png"
        alt="Ilustración"
        className="contact-img-bg"
      />
      {/* Contenido*/}
      <div className="contact-content">
        <h1 className="titulo">CONTACT</h1>
        
        {/* 1. Enlace para Email (Usando mailto:) */}
        <div>
          <a 
            href="mailto:Javieraveracastro123@gimal.com" 
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: 'inherit', textDecoration: 'none' }} /* Estilo para mantener apariencia de texto */
          >
            Javieraveracastro123@gimal.com
          </a>
        </div>
        
        {/* 2. Enlace para Instagram */}
        <div>
          <a 
            href="https://instagram.com/catblue707" /* URL de Instagram */
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: 'inherit', textDecoration: 'none' }}
          >
            catblue707
          </a>
        </div>
        
        {/* 3. Enlace para GitHub */}
        <div>
          <a 
            href="https://github.com/Jav1Vera" /* URL de GitHub */
            target="_blank" 
            rel="noopener noreferrer"
            style={{ color: 'inherit', textDecoration: 'none' }}
          >
            Jav1Vera
          </a>
        </div>
        
      </div>
    </section>
  );
}