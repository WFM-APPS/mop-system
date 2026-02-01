"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import "./login.css";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [erro, setErro] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e) {
    e.preventDefault();
    setErro("");
    setLoading(true);

    try {
      const res = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ email, senha }),
        credentials: "include", // 🔥 ESSENCIAL para salvar cookie
      });

      if (!res.ok) {
        const data = await res.json();
        setErro(data.error || "Erro ao entrar");
        setLoading(false);
        return;
      }

      // ✅ NÃO usa localStorage
      // ✅ Cookie já foi salvo pela API
      // ✅ Agora pode redirecionar
      window.location.href = "/dashboard";

    } catch (err) {
      setErro("Erro de conexão com o servidor");
      setLoading(false);
    }
  }

  return (
    <div className="login-container">
      <form className="login-box" onSubmit={handleLogin}>
        <h1>MOP System</h1>
        <p>Acesse sua conta</p>

        {erro && <span className="erro">{erro}</span>}

        <input
          type="email"
          placeholder="Seu email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />

        <input
          type="password"
          placeholder="Sua senha"
          value={senha}
          onChange={(e) => setSenha(e.target.value)}
          required
        />

        <button type="submit" disabled={loading}>
          {loading ? "Entrando..." : "Entrar"}
        </button>

        <small onClick={() => router.push("/register")}>
          Não tem conta? Criar agora
        </small>
      </form>
    </div>
  );
}
