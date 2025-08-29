import React from "react";
import { FaCode, FaProjectDiagram } from "react-icons/fa"; // Ícones para os destaques
import "./Home.css";

export default function Home() {
  return (
    <main className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <h1>Olá, sou Rian Pluma Gomes</h1>
          <p>
            Transformando ideias em soluções digitais inteligentes. Desenvolvedor Python e Freelancer, focado em projetos reais para clientes e iniciativas próprias.
          </p>
          <a href="/projects" className="btn-cta">Ver Portfólio</a>
        </div>
      </section>

      {/* Destaques rápidos */}
      <section className="highlights">
        <div className="highlight-card">
          <FaCode size={40} className="highlight-icon" />
          <h3>Programação</h3>
          <p>Desenvolvendo sistemas e automações eficientes para problemas reais.</p>
        </div>
        <div className="highlight-card">
          <FaProjectDiagram size={40} className="highlight-icon" />
          <h3>Projetos Reais</h3>
          <p>Experiência prática em aplicativos e sites de clientes e projetos pessoais.</p>
        </div>
      </section>
    </main>
  );
}
