import React from "react";
import "./Section.css";

export default function SectionContact() {
  return (
    <section className="section contact-bg contact-section" id="contact">
      {/* Ilustración (como en SectionInicio, pero abajo a la derecha) */}
      <img
        src="/img/fondo-contact.png"
        alt="Ilustración"
        className="contact-img-bg"
      />
      {/* Contenido */}
      <div className="contact-content">
        <h1 className="titulo">CONTACT</h1>
        <div>Javieraveracastro123@gimal.com</div>
        <div>catblue707</div>
        <div>Jav1Vera</div>
      </div>
    </section>
  );
}