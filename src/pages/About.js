import React from "react";
import "./About.css";

export default function About() {
  return (
    <main className="about-page main-content">
      {/* Hero Section */}
      <section className="about-hero">
        <h1>Sobre Mim</h1>
        <p>
          Olá! Sou Rian Pluma Gomes, estudante e desenvolvedor Python focado em criar soluções digitais eficientes. Tenho experiência em projetos pessoais, como o MoneyYOU, e também em projetos para clientes, como o site da Conquist Energy, onde desenvolvi um site moderno e responsivo.
        </p>
        <a href="/projects" className="btn-cta">Ver Portfólio</a>
      </section>

      {/* Experiência e Habilidades */}
      <section className="about-details">
        <h2>Habilidades e Experiência</h2>
        <div className="details-cards">
          <div className="detail-card">
            <h3>Desenvolvimento Python</h3>
            <p>Criação de sistemas personalizados, automações e integração com APIs.</p>
          </div>
          <div className="detail-card">
            <h3>Projetos Web</h3>
            <p>Desenvolvimento de sites e aplicações web simples e funcionais.</p>
          </div>
          <div className="detail-card">
            <h3>Dashboards e BI</h3>
            <p>Análise de dados com dashboards interativos e relatórios claros.</p>
          </div>
        </div>
      </section>
    </main>
  );
}
