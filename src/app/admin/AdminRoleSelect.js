"use client";
import { useState } from "react";
import { updateUserRole } from "@/app/actions/admin";

export default function AdminRoleSelect({ userId, currentRole }) {
  const [loading, setLoading] = useState(false);

  async function handleChange(e) {
    setLoading(true);
    await updateUserRole(userId, e.target.value);
    setLoading(false);
  }

  return (
    <select 
      value={currentRole} 
      onChange={handleChange} 
      disabled={loading}
      style={{ 
        padding: "4px 8px", 
        borderRadius: "4px", 
        background: "rgba(15,23,42,0.8)", 
        color: "#fff", 
        border: "1px solid var(--glass-border)",
        fontSize: "0.8rem"
      }}
    >
      <option value="CLIENT">Client</option>
      <option value="WORKER">Travailleur</option>
      <option value="DELIVERY">Livreur</option>
    </select>
  );
}
