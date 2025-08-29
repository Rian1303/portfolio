import React, { useState } from "react";
import "./Services.css";

export default function Services() {
  const [selectedService, setSelectedService] = useState(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

const services = [
  {
    title: "Desenvolvimento Python",
    description: "Criação de sistemas personalizados e scripts automatizados para otimizar processos e aumentar produtividade.",
    details: `
      Exemplos de aplicações:
      • Automação de tarefas repetitivas
      • Dashboards interativos
      • Sistemas de controle e gestão
      • Integração com APIs externas
      Tudo projetado para gerar soluções eficientes e práticas para empresas e clientes.
    `
  },
  {
    title: "Dashboards",
    description: "Visualização e análise de dados por meio de dashboards interativos, ajudando na tomada de decisões estratégicas.",
    details: `
      Exemplos de soluções:
      • Gráficos interativos e painéis visuais
      • Relatórios detalhados
      • Integração com bases de dados e indicadores-chave
      • Monitoramento de métricas em tempo real
      Auxiliando empresas a transformar dados em insights acionáveis.
    `
  },
  {
    title: "Criação de Sites e Landing Pages",
    description: "Desenvolvimento de sites e landing pages modernos e responsivos em React, alinhando estética, performance e usabilidade ao objetivo do cliente.",
    details: `
      Criação de sites profissionais com:
      • Layouts responsivos e atraentes
      • Otimização de performance e SEO básico
      • Integração com formulários, WhatsApp, e-mail e redes sociais
      • Landing pages voltadas para conversão de leads
      • Personalização completa conforme identidade visual do cliente
      Tudo isso visando transformar visitantes em clientes e melhorar a presença online do seu negócio.
    `
  }
];


  const openModal = (service) => {
    setSelectedService(service);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedService(null);
    setIsModalOpen(false);
  };

  return (
    <main className="services-page">
      <h1>Meus Serviços</h1>
      <section className="services-cards">
        {services.map((service, idx) => (
          <div key={idx} className="service-card" onClick={() => openModal(service)}>
            <h3>{service.title}</h3>
            <p>{service.description}</p>
          </div>
        ))}
      </section>

      {isModalOpen && selectedService && (
        <div className="modal-overlay" onClick={closeModal}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <button className="close-btn" onClick={closeModal}>×</button>
            <h2>{selectedService.title}</h2>
            <p>{selectedService.details}</p>
          </div>
        </div>
      )}
    </main>
  );
}
