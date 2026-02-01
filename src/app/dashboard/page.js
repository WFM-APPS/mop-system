"use client";

import { useEffect, useState } from "react";

export default function Dashboard() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const token = localStorage.getItem("token");

    fetch("/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => res.json())
      .then(setUser);
  }, []);

  if (!user) return <p>Carregando...</p>;

  return (
    <div>
      <h1 style={{ color: "var(--highlight)", marginBottom: "20px" }}>
        Bem-vindo, {user.nome}
      </h1>

      <div style={{
        background: "var(--surface-alt)",
        padding: "20px",
        borderRadius: "12px",
        marginBottom: "20px"
      }}>
        <h3>Seu acesso</h3>
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Tipo:</strong> {user.admin ? "Administrador" : "Usuário"}</p>
      </div>

      <div style={{
        background: "var(--surface-alt)",
        padding: "20px",
        borderRadius: "12px"
      }}>
        <h3>Empresas liberadas</h3>
        <ul>
          {user.empresas.map(emp => (
            <li key={emp}>{emp}</li>
          ))}
        </ul>
      </div>
    </div>
  );
}
