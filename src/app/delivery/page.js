import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import LogoutButton from "../dashboard/LogoutButton";
import DeliveryActionBtn from "./DeliveryActionBtn";

export default async function DeliveryDashboard() {
  await getServerSession(authOptions);
  
  // Le livreur voit les commandes à collecter et à livrer
  const orders = await prisma.order.findMany({
    where: { 
      status: { in: ["PENDING", "TO_DELIVER"] },
      deliveryOption: true // Seules les commandes avec livraison
    },
    orderBy: { createdAt: "asc" },
    include: { items: true, user: true }
  });

  return (
    <div className="container" style={{ paddingTop: "100px", paddingBottom: "100px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "2.5rem", fontWeight: "800" }}>Espace <span className="gradient-text">Livreur</span></h1>
        <LogoutButton />
      </div>

      <div style={{ background: "var(--glass-bg)", padding: "40px", borderRadius: "var(--radius-lg)" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "20px" }}>Courses à effectuer</h2>
        {orders.length === 0 ? (
          <p style={{ color: "#64748b" }}>Aucune course prévue.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {orders.map(order => (
              <div key={order.id} style={{ border: "1px solid var(--glass-border)", padding: "20px", borderRadius: "var(--radius-md)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <strong>{order.status === "PENDING" ? "COLLECTE" : "LIVRAISON"} — {order.user.name}</strong>
                  <div style={{ color: "#94a3b8", fontSize: "0.9rem", marginTop: "4px" }}>
                    📍 {order.clientAddress} | 📞 {order.clientPhone}
                  </div>
                  <div style={{ color: "var(--teal-400)", fontSize: "0.85rem", marginTop: "4px" }}>
                    Total: {order.totalPrice} DH (À payer: {order.pointsUsed > 0 ? "Points utilisés" : "Cash"})
                  </div>
                </div>
                <DeliveryActionBtn orderId={order.id} currentStatus={order.status} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
