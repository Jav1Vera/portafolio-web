import React, { useState } from "react";
import "./Section.css";

const TRABAJOS = [
  {
    id: 1,
    titulo: "Cervezas Artesanales",
    categoria: "Diseño",
    imagen: "/img/Beers.jpg",
    descripcion: "Identidad visual para marca de cervezas, trabajo de branding y empaques.",
  },
  {
    id: 2,
    titulo: "Retrato digital",
    categoria: "Ilustracion",
    imagen: "/img/ilustracion1.png",
    descripcion: "Ilustración digital personalizada en estilo cartoon.",
  },
  {
    id: 3,
    titulo: "Cartel Festival",
    categoria: "Diseño",
    imagen: "/img/textura.png",
    descripcion: "Afiche ilustrado y maqueta para festival de música independiente.",
  },
  {
    id: 4,
    titulo: "Pato mascota",
    categoria: "Ilustracion",
    imagen: "/img/ilustracion2.png",
    descripcion: "Ilustración de un pato mascota en medio digital.",
  },
];

const CATEGORIAS = ["Diseño", "Ilustracion"];
const CAT_ICONS = { "Diseño": "O", "Ilustracion": "O" };

export default function SectionWork() {
  const [categoria, setCategoria] = useState(CATEGORIAS[0]);
  const trabajosFiltrados = TRABAJOS.filter(t => t.categoria === categoria);
  const [trabajoIdx, setTrabajoIdx] = useState(0);

  function handleCategoria(nuevaCat) {
    setCategoria(nuevaCat);
    setTrabajoIdx(0);
  }
  function mostrarTrabajo(idx) {
    setTrabajoIdx(idx);
  }
  const trabajoDestacado = trabajosFiltrados[trabajoIdx];

  return (
     <section className="section section-work work-bg" id="work">
     <div className="section-about work-about-flex">  
     <div className="work-info" style={{ 
            display: "flex", 
            flexDirection: "column", 
            alignItems: "flex-start", 
            minWidth: 100
        }}> 
 {/* Titulo vertical igual que "ABOUT" */}
     <h2 className="work-titulo-vertical" style={{ writingMode: 'vertical-rl', fontWeight: 900, fontSize: '2em' }}>
                WORK
            </h2>

     {/* Botones redondos pequeños para categorías */}
     <div className="work-categorias-circulos" style={{ marginTop: 20 }}>
        {CATEGORIAS.map(cat => (
             <button
              key={cat}
              className={`work-circulo-btn${cat === categoria ? " activo" : ""}`}
              onClick={() => handleCategoria(cat)}
              title={cat}
>
 {/* Icono, inicial o etiqueta */}
         {CAT_ICONS[cat] || cat[0]}
            </button>
))}
</div>
</div>
        <div style={{ display: "flex", flexDirection: "column", alignItems: "center" }}>
         {trabajoDestacado.video ? (
             <video
                src={trabajoDestacado.video}
                controls
                loop
                muted
                style={{
                    width: "218px",
                    height: "218px",
                    objectFit: "cover",
                    borderRadius: "18px",
                    marginBottom: 18,
                    background: "#191711"
}}
    poster={trabajoDestacado.imagen}
 />
):(
    <img
        src={trabajoDestacado.imagen}
        alt={trabajoDestacado.titulo}
        className="about-img work-principal-img"
        style={{ marginBottom: 18 }}
/>
)}

    <div className="work-lista">
        {trabajosFiltrados.map((trabajo, idx) => (
            <img
            src={trabajo.imagen}
            alt={trabajo.titulo}
            key={trabajo.id}
            className={`work-thumb-mini${idx === trabajoIdx ? " seleccionado" : ""}`}
            onClick={() => mostrarTrabajo(idx)}
/>
))}
</div>
</div>
 
    <div className="work-info">
    {/* Info descriptiva */}
    <div className="work-principal-info">
        <h3 style={{ marginTop: 2, marginBottom: 4 }}>{trabajoDestacado.titulo}</h3>
        <p style={{ margin: 0 }}>{trabajoDestacado.descripcion}</p>
</div>
</div>
</div>
</section>
);
}