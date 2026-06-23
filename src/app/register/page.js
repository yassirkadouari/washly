"use client";
import { useState } from "react";
import { registerUser } from "@/app/actions/auth";
import { useRouter } from "next/navigation";

export default function Register() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const formData = new FormData(e.target);
    const res = await registerUser(formData);
    if (res.error) {
      setError(res.error);
    } else {
      router.push("/login?registered=true");
    }
    setLoading(false);
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
      <div style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", padding: "40px", borderRadius: "var(--radius-lg)", width: "100%", maxWidth: "400px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "24px" }}>Inscription WASHLY</h2>
        {error && <div style={{ color: "#ef4444", marginBottom: "16px", fontSize: "0.9rem" }}>{error}</div>}
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "0.85rem", color: "#94a3b8" }}>Nom complet</label>
            <input name="name" type="text" required style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid var(--glass-border)", background: "rgba(15,23,42,0.8)", color: "#fff" }} />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "0.85rem", color: "#94a3b8" }}>Email</label>
            <input name="email" type="email" required style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid var(--glass-border)", background: "rgba(15,23,42,0.8)", color: "#fff" }} />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "0.85rem", color: "#94a3b8" }}>Mot de passe</label>
            <input name="password" type="password" required style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid var(--glass-border)", background: "rgba(15,23,42,0.8)", color: "#fff" }} />
          </div>
          <button type="submit" disabled={loading} className="btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: "8px" }}>
            {loading ? "Création..." : "S'inscrire"}
          </button>
        </form>
        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "0.85rem", color: "#64748b" }}>
          Déjà un compte ? <a href="/login" style={{ color: "var(--teal-400)", textDecoration: "none" }}>Se connecter</a>
        </p>
      </div>
    </div>
  );
}
