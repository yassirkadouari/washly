"use client";
import { useState } from "react";
import { updateDeliveryOrderStatus } from "@/app/actions/delivery";

export default function DeliveryActionBtn({ orderId, currentStatus }) {
  const [loading, setLoading] = useState(false);

  async function handleClick() {
    setLoading(true);
    const nextStatus = currentStatus === "PENDING" ? "IN_WASHING" : "COMPLETED";
    await updateDeliveryOrderStatus(orderId, nextStatus);
    setLoading(false);
  }

  return (
    <button onClick={handleClick} disabled={loading} className="btn-primary" style={{ padding: "8px 16px", fontSize: "0.85rem" }}>
      {loading ? "..." : (currentStatus === "PENDING" ? "Marquer Collecté" : "Marquer Livré")}
    </button>
  );
}
