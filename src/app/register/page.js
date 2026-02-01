"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import "./register.css";

export default function RegisterPage() {
  const router = useRouter();
  const [form, setForm] = useState({
    nome: "",
    email: "",
    senha: ""
  });

  const [erro, setErro] = useState("");

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleRegister(e) {
    e.preventDefault();
    setErro("");

    const res = await fetch("/api/auth/register", {
      method: "POST",
      body: JSON.stringify({
        ...form,
        empresas: ["empresa_a"],
        editor: true,
        admin: false
      }),
    });

    const data = await res.json();

    if (!res.ok) {
      setErro(data.error);
      return;
    }

    alert("Conta criada! Faça login.");
    router.push("/login");
  }

  return (
    <div className="register-container">
      <form className="register-box" onSubmit={handleRegister}>
        <h1>Criar Conta</h1>

        {erro && <span className="erro">{erro}</span>}

        <input name="nome" placeholder="Nome completo" onChange={handleChange} required />
        <input name="email" type="email" placeholder="Email" onChange={handleChange} required />
        <input name="senha" type="password" placeholder="Senha" onChange={handleChange} required />

        <button type="submit">Registrar</button>

        <small onClick={() => router.push("/login")}>
          Já tem conta? Entrar
        </small>
      </form>
    </div>
  );
}
    