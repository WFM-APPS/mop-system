"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function ProtectedRoute({ children }) {
  const router = useRouter();
  const [status, setStatus] = useState("loading"); // loading | allowed | denied

  useEffect(() => {
    const token = localStorage.getItem("token");

    if (!token) {
      setStatus("denied");
      router.replace("/login");
      return;
    }

    fetch("/api/auth/me", {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then(res => {
        if (!res.ok) throw new Error("Token inválido");
        return res.json();
      })
      .then(() => setStatus("allowed"))
      .catch(() => {
        localStorage.removeItem("token");
        setStatus("denied");
        router.replace("/login");
      });
  }, [router]);

  if (status === "loading") {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          color: "var(--text)",
          background: "transparent",
          fontSize: "14px",
          letterSpacing: "0.5px",
        }}
      >
        Verificando acesso...
      </div>
    );
  }

  if (status === "denied") return null;

  return children;
}
