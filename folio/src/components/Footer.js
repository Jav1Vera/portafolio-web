// Footer.js
import React from "react";
import "./Footer.css";

export default function Footer() {
  return (
   <footer className="main-footer">
{/* 1. Enlace para Email (Mailto) */}
      <a 
        href="mailto:Javieraveracastro123@gmail.com" 
        title="Email"
        target="_blank" 
        rel="noopener noreferrer"
>
        <img src="/img/Email.png" alt="Mail" className="footer-icon"/>
</a>
{/* 2. Enlace para Instagram */}
      <a 
        href="https://instagram.com/catblue707"
        title="Instagram"
        target="_blank" 
        rel="noopener noreferrer"
      >
           <img src="/img/Instagram.png" alt="Instagram" className="footer-icon"/>
</a>
{/* 3. Enlace para GitHub */}
        <a 
        href="https://github.com/Jav1Vera"
        title="GitHub"
        target="_blank"
        rel="noopener noreferrer"
 >
        <img src="/img/GitHub.png" alt="Github" className="footer-icon"/>
        </a>
    </footer>
  );
}