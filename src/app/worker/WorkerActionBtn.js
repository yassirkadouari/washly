"use client";
import { useState } from "react";
import { updateWorkerOrderStatus } from "@/app/actions/worker";

export default function WorkerActionBtn({ orderId }) {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    await updateWorkerOrderStatus(orderId, "TO_DELIVER");
    setLoading(false);
  }

  return (
    <button onClick={handleClick} disabled={loading} className="btn-primary" style={{ padding: "8px 16px", fontSize: "0.85rem" }}>
      {loading ? "..." : "Valider Lavage Terminé"}
    </button>
  );
}
