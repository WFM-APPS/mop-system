"use client";
import { useEffect, useState } from "react";

export default function ProcessosPage() {
  const [processos, setProcessos] = useState([]);
  const [titulo, setTitulo] = useState("");
  const [descricao, setDescricao] = useState("");
  const [passos, setPassos] = useState("");
  const [empresaId, setEmpresaId] = useState("empresa_a");

  const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

  async function carregar() {
    const res = await fetch("/api/processos", {
      headers: { Authorization: `Bearer ${token}` }
    });
    const data = await res.json();
    setProcessos(data);
  }

  async function criar(e) {
    e.preventDefault();

    await fetch("/api/processos", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`
      },
      body: JSON.stringify({
        titulo,
        descricao,
        passos: passos.split("\n"),
        empresaId
      })
    });

    setTitulo("");
    setDescricao("");
    setPassos("");
    carregar();
  }

  useEffect(() => { carregar(); }, []);

  return (
    <div>
      <h1>Processos (MOPs)</h1>

      <form onSubmit={criar}>
        <input placeholder="Título" value={titulo} onChange={e => setTitulo(e.target.value)} />
        <textarea placeholder="Descrição" value={descricao} onChange={e => setDescricao(e.target.value)} />
        <textarea placeholder="Passos (um por linha)" value={passos} onChange={e => setPassos(e.target.value)} />
        <button type="submit">Criar Processo</button>
      </form>

      <hr />

      <ul>
        {processos.map(p => (
          <li key={p.id}>
            <strong>{p.titulo}</strong>
            <p>{p.descricao}</p>
            <ul>
              {p.passos.map((passo, i) => <li key={i}>{passo}</li>)}
            </ul>
          </li>
        ))}
      </ul>
    </div>
  );
}
