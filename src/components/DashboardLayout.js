"use client";

import { useRouter } from "next/navigation";

export default function DashboardLayout({ children }) {
  const router = useRouter();

  function logout() {
    localStorage.removeItem("token");
    router.push("/login");
  }

  return (
    <div className="dash-wrapper">
      <aside className="sidebar">
        <h2>MOP</h2>

        <nav>
          <button onClick={() => router.push("/dashboard")}>🏠 Início</button>
          <button onClick={() => router.push("/dashboard/empresas")}>🏢 Empresas</button>
        </nav>

        <button className="logout" onClick={logout}>
          Sair
        </button>
      </aside>

      <main className="dash-content">{children}</main>
    </div>
  );
}
    