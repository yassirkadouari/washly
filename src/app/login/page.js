"use client";
import { useState, Suspense } from "react";
import { signIn } from "next-auth/react";
import { useRouter, useSearchParams } from "next/navigation";

function LoginForm() {
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const router = useRouter();
  const searchParams = useSearchParams();
  const registered = searchParams.get("registered");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setError("");
    const email = e.target.email.value;
    const password = e.target.password.value;

    const res = await signIn("credentials", {
      redirect: false,
      email,
      password,
    });

    if (res?.error) {
      setError("Email ou mot de passe incorrect");
      setLoading(false);
    } else {
      router.push("/dashboard");
      router.refresh();
    }
  }

  return (
    <div style={{ minHeight: "100vh", display: "flex", alignItems: "center", justifyContent: "center", padding: "20px" }}>
      <div style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", padding: "40px", borderRadius: "var(--radius-lg)", width: "100%", maxWidth: "400px" }}>
        <h2 style={{ textAlign: "center", marginBottom: "24px" }}>Connexion WASHLY</h2>
        {registered && <div style={{ color: "var(--teal-400)", marginBottom: "16px", fontSize: "0.9rem", textAlign: "center" }}>Inscription réussie ! Connectez-vous.</div>}
        {error && <div style={{ color: "#ef4444", marginBottom: "16px", fontSize: "0.9rem", textAlign: "center" }}>{error}</div>}
        
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "0.85rem", color: "#94a3b8" }}>Email</label>
            <input name="email" type="email" required style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid var(--glass-border)", background: "rgba(15,23,42,0.8)", color: "#fff" }} />
          </div>
          <div>
            <label style={{ display: "block", marginBottom: "8px", fontSize: "0.85rem", color: "#94a3b8" }}>Mot de passe</label>
            <input name="password" type="password" required style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid var(--glass-border)", background: "rgba(15,23,42,0.8)", color: "#fff" }} />
          </div>
          <button type="submit" disabled={loading} className="btn-primary" style={{ width: "100%", justifyContent: "center", marginTop: "8px" }}>
            {loading ? "Connexion..." : "Se connecter"}
          </button>
        </form>
        <p style={{ textAlign: "center", marginTop: "20px", fontSize: "0.85rem", color: "#64748b" }}>
          Pas encore de compte ? <a href="/register" style={{ color: "var(--teal-400)", textDecoration: "none" }}>S'inscrire</a>
        </p>
      </div>
    </div>
  );
}

export default function Login() {
  return (
    <Suspense fallback={<div style={{textAlign: "center", marginTop: "50px"}}>Chargement...</div>}>
      <LoginForm />
    </Suspense>
  );
}
