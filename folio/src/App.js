import React, { useRef } from "react";
import "./App.css";
import { ThemeProvider } from "./ThemeContext";
import Header from "./components/Header";
import NavigationVertical from "./components/NavigationVertical";
import NavigationHorizontal from "./components/NavigationHorizontal";
import SectionInicio from "./components/SectionInicio";
import SectionAbout from "./components/SectionAbout";
import SectionWork from "./components/SectionWork";
import SectionContact from "./components/SectionContact";
import Footer from "./components/Footer";

function App() {
  // Refs para scroll suave
  const refInicio = useRef(null);
  const refAbout = useRef(null);
  const refWork = useRef(null);
  const refContact = useRef(null);

   const scrollToInicio = () => refInicio.current.scrollIntoView({ behavior: "smooth" });
  const scrollToAbout = () => refAbout.current.scrollIntoView({ behavior: "smooth" });
  const scrollToWork = () => refWork.current.scrollIntoView({ behavior: "smooth" });
  const scrollToContact = () => refContact.current.scrollIntoView({ behavior: "smooth" });

  return (
    <div>
      <ThemeProvider>
      <Header />
      <NavigationVertical
        scrollToInicio={scrollToInicio}
        scrollToAbout={scrollToAbout}
        scrollToWork={scrollToWork}
        scrollToContact={scrollToContact}
      />
      <NavigationHorizontal
        scrollToInicio={scrollToInicio}
        scrollToAbout={scrollToAbout}
        scrollToWork={scrollToWork}
        scrollToContact={scrollToContact}
      />
      <main style={{ paddingTop: 60, paddingBottom: 60 }}>
        <div ref={refInicio}><SectionInicio /></div>
        <div ref={refAbout}><SectionAbout /></div>
        <div ref={refWork}><SectionWork /></div>
        <div ref={refContact}><SectionContact /></div>
      </main>
      <Footer />
      </ThemeProvider>
    </div>
  );
}

export default App;