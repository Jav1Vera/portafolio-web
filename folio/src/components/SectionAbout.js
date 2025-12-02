import React from "react";
import "./Section.css";

export default function SectionAbout() {
  return (
    <section className="section section-about about-bg" id="about">
      <img src="/img/profile.png" 
      className="about-img" 
      alt="Cat" />
      <div className="section-content">
        <h2 style={{writingMode: 'vertical-rl', fontWeight:900, fontSize:'2em'}}>ABOUT</h2>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipiscing elit class orci, porta mus dui vitae primis fusce quis felis inceptos nullam, condimentum erat curabitur lobortis at aliquet morbi.
        </p>
      </div>
    </section>
  );
}