import React from "react";
import "./NotFound.css";

export default function NotFound() {
  return (
    <main className="notfound-page">
      <h1>404</h1>
      <p>Página não encontrada</p>
      <a href="/" className="btn-cta">Voltar para Home</a>
    </main>
  );
}
