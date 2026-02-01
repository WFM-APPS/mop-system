"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import ProtectedRoute from "@/components/ProtectedRoute";
import "./dashboard.css";

export default function DashboardLayout({ children }) {
  const router = useRouter();

  async function handleLogout() {
    await fetch("/api/auth/logout", { method: "POST" });
    localStorage.removeItem("token");
    router.push("/login");
  }

  return (
    <ProtectedRoute>
      <div className="dashboard-layout">
        {/* SIDEBAR */}
        <aside className="sidebar">
          <h2 className="logo">MOP System</h2>

          <nav className="menu">
            <Link href="/dashboard">🏠 Início</Link>
            <Link href="/dashboard/processos">📁 Processos</Link>
            <Link href="/dashboard/empresas">🏢 Empresas</Link>
          </nav>

          <button className="logout-btn" onClick={handleLogout}>
            Sair
          </button>
        </aside>

        {/* CONTEÚDO */}
        <div className="main-area">
          <header className="topbar">
            <span>Painel de Controle</span>
          </header>

          <main className="page-content">{children}</main>
        </div>
      </div>
    </ProtectedRoute>
  );
}
