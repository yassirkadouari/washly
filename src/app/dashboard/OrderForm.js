"use client";
import { useState } from "react";
import { createOrder } from "@/app/actions/order";

export default function OrderForm({ loyaltyPoints }) {
  const [loading, setLoading] = useState(false);
  const [msg, setMsg] = useState("");

  async function handleSubmit(e) {
    e.preventDefault();
    setLoading(true);
    setMsg("");
    const formData = new FormData(e.target);
    const res = await createOrder(formData);
    if (res.error) setMsg("Erreur : " + res.error);
    else {
      setMsg("Commande passée avec succès !");
      e.target.reset();
    }
    setLoading(false);
  }

  return (
    <div style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", padding: "24px", borderRadius: "var(--radius-lg)" }}>
      <h3 style={{ marginBottom: "20px" }}>Nouvelle Commande</h3>
      {msg && <div style={{ padding: "10px", background: msg.startsWith("Erreur") ? "#ef4444" : "#10b981", color: "#fff", borderRadius: "8px", marginBottom: "16px", fontSize: "0.85rem" }}>{msg}</div>}
      <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
        <div>
          <label style={{ display: "block", marginBottom: "8px", fontSize: "0.85rem", color: "#94a3b8" }}>Type de service</label>
          <select name="service" style={{ width: "100%", padding: "10px", borderRadius: "8px", background: "rgba(15,23,42,0.8)", color: "#fff", border: "1px solid var(--glass-border)" }}>
            <option value="classic">Classique — 15 DH/pièce</option>
            <option value="premium">Premium — 25 DH/pièce</option>
            <option value="kilo">Au Kilo — 70 DH/kg</option>
          </select>
        </div>
        <div>
          <label style={{ display: "block", marginBottom: "8px", fontSize: "0.85rem", color: "#94a3b8" }}>Quantité</label>
          <input name="quantity" type="number" min="1" defaultValue="5" required style={{ width: "100%", padding: "10px", borderRadius: "8px", background: "rgba(15,23,42,0.8)", color: "#fff", border: "1px solid var(--glass-border)" }} />
        </div>
        <div>
          <label style={{ display: "block", marginBottom: "8px", fontSize: "0.85rem", color: "#94a3b8" }}>Livraison</label>
          <select name="delivery" style={{ width: "100%", padding: "10px", borderRadius: "8px", background: "rgba(15,23,42,0.8)", color: "#fff", border: "1px solid var(--glass-border)" }}>
            <option value="yes">Oui (+30 DH)</option>
            <option value="no">Non (Dépôt)</option>
          </select>
        </div>
        <div>
          <label style={{ display: "block", marginBottom: "8px", fontSize: "0.85rem", color: "#94a3b8" }}>Adresse de collecte/livraison</label>
          <input name="address" type="text" placeholder="Votre adresse..." style={{ width: "100%", padding: "10px", borderRadius: "8px", background: "rgba(15,23,42,0.8)", color: "#fff", border: "1px solid var(--glass-border)" }} />
        </div>
        <div>
          <label style={{ display: "block", marginBottom: "8px", fontSize: "0.85rem", color: "#94a3b8" }}>Téléphone</label>
          <input name="phone" type="tel" placeholder="+212..." required style={{ width: "100%", padding: "10px", borderRadius: "8px", background: "rgba(15,23,42,0.8)", color: "#fff", border: "1px solid var(--glass-border)" }} />
        </div>
        {loyaltyPoints >= 10 && (
          <div style={{ display: "flex", alignItems: "center", gap: "10px", background: "rgba(13,148,136,0.1)", padding: "10px", borderRadius: "8px" }}>
            <input type="checkbox" name="usePoints" id="usePoints" />
            <label htmlFor="usePoints" style={{ fontSize: "0.85rem", color: "var(--teal-400)" }}>Utiliser mes points pour réduire le prix</label>
          </div>
        )}
        <button type="submit" disabled={loading} className="btn-primary" style={{ justifyContent: "center" }}>
          {loading ? "En cours..." : "Valider la commande"}
        </button>
      </form>
    </div>
  );
}
