import React, { useState } from "react";
import "./Projects.css";
import conquistVideo from "../assets/videos/conquistvideo.mp4";
import moneyyouVideo from "../assets/videos/moneyyou.mp4";

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const projects = [
    {
      title: "MoneyYOU",
      description: "Um aplicativo de gerenciamento financeiro pessoal simples e eficiente, criado com Python + PyQt6, projetado para ajudar estudantes internacionais a controlar suas receitas e despesas durante seu tempo no exterior.",
      video: moneyyouVideo,
      github: "https://github.com/Rian1303/MoneyYOU_Project"
    },
    {
      title: "Conquist Energy - Site",
      description: "Site institucional da Conquist Energy, desenvolvido em React com interface moderna e responsiva, destacando serviços e projetos da empresa.",
      video: conquistVideo, // campo correto
      github: "https://github.com/Rian1303/Conquist-Energy",
      site: "https://conquistenergy.com.br"
    }
  ];

  const openModal = (project) => {
    setSelectedProject(project);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedProject(null);
    setIsModalOpen(false);
  };

  return (
    <main className="projects-page">
      <h1>Portfólio</h1>

      <section className="project-cards">
        {projects.map((proj, idx) => (
          <div key={idx} className="project-card">
            <h3>{proj.title}</h3>
            <p>{proj.description}</p>
            <button className="btn-cta" onClick={() => openModal(proj)}>Ver Projeto</button>
          </div>
        ))}
      </section>

      {isModalOpen && selectedProject && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={closeModal}>×</button>
            <h2>{selectedProject.title}</h2>

            {selectedProject.image && (
              <a href={selectedProject.image} target="_blank" rel="noopener noreferrer">
                <img src={selectedProject.image} alt={selectedProject.title} className="project-image" />
              </a>
            )}

            {selectedProject.video && (
              <video
                src={selectedProject.video}
                className="project-image"
                controls
              />
            )}

            <p>{selectedProject.description}</p>

            <div className="modal-buttons">
              {selectedProject.github && (
                <a href={selectedProject.github} target="_blank" rel="noopener noreferrer" className="btn-cta">
                  Ver no GitHub
                </a>
              )}
              {selectedProject.site && (
                <a href={selectedProject.site} target="_blank" rel="noopener noreferrer" className="btn-cta btn-site">
                  Abrir Site
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
