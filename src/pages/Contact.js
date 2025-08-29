import React from "react";
import { FaEnvelope, FaLinkedin, FaGithub } from "react-icons/fa";
import "./Contact.css";

export default function Contact() {
  const contacts = [
    {
      type: "Email",
      icon: <FaEnvelope />,
      link: "mailto:rian.programador@outlook.com"
    },
    {
      type: "LinkedIn",
      icon: <FaLinkedin />,
      link: "https://www.linkedin.com/in/rianplumagomes"
    },
    {
      type: "GitHub",
      icon: <FaGithub />,
      link: "https://www.github.com/Rian1303"
    }
  ];

  return (
    <main className="contact-page">
      <h1>Contato</h1>
      <p>Entre em contato comigo através das opções abaixo:</p>
      <div className="contact-cards">
        {contacts.map((contact, idx) => (
          <a
            key={idx}
            href={contact.link}
            target="_blank"
            rel="noopener noreferrer"
            className="contact-card"
          >
            <div className="icon">{contact.icon}</div>
            <p>{contact.type}</p>
          </a>
        ))}
      </div>
    </main>
  );
}
