import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import LogoutButton from "../dashboard/LogoutButton";
import WorkerActionBtn from "./WorkerActionBtn";

export default async function WorkerDashboard() {
  await getServerSession(authOptions);
  
  // Le travailleur voit uniquement les commandes à laver
  const orders = await prisma.order.findMany({
    where: { status: "IN_WASHING" },
    orderBy: { createdAt: "asc" },
    include: { items: true, user: true }
  });

  return (
    <div className="container" style={{ paddingTop: "100px", paddingBottom: "100px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "2.5rem", fontWeight: "800" }}>Espace <span className="gradient-text">Pressing (Travailleur)</span></h1>
        <LogoutButton />
      </div>

      <div style={{ background: "var(--glass-bg)", padding: "40px", borderRadius: "var(--radius-lg)" }}>
        <h2 style={{ fontSize: "1.5rem", marginBottom: "20px" }}>Commandes en attente de lavage</h2>
        {orders.length === 0 ? (
          <p style={{ color: "#64748b" }}>Aucune commande à traiter pour le moment.</p>
        ) : (
          <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
            {orders.map(order => (
              <div key={order.id} style={{ border: "1px solid var(--glass-border)", padding: "20px", borderRadius: "var(--radius-md)", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <strong>Commande #{order.id.slice(-6)}</strong> — Client: {order.user.name}
                  <div style={{ color: "#94a3b8", fontSize: "0.9rem", marginTop: "8px" }}>
                    {order.items[0].quantity}x {order.items[0].serviceType}
                  </div>
                </div>
                <WorkerActionBtn orderId={order.id} />
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
