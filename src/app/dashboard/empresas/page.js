"use client";
import { useEffect, useState } from "react";

export default function EmpresasPage() {
  const [empresas, setEmpresas] = useState([]);

  useEffect(() => {
    fetch("/api/empresas")
      .then(res => res.json())
      .then(data => setEmpresas(data));
  }, []);

  return (
    <div style={{ padding: 20 }}>
      <h1>Empresas</h1>
      <ul>
        {empresas.map(emp => (
          <li key={emp.id}>{emp.nome}</li>
        ))}
      </ul>
    </div>
  );
}
