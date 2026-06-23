import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import OrderForm from "./OrderForm";
import { signOut } from "next-auth/react";
import LogoutButton from "./LogoutButton";

export default async function Dashboard() {
  const session = await getServerSession(authOptions);
  
  const user = await prisma.user.findUnique({
    where: { id: session.user.id },
    include: {
      orders: {
        orderBy: { createdAt: "desc" },
        include: { items: true }
      }
    }
  });

  const getStatusBadge = (status) => {
    switch (status) {
      case "PENDING": return <span style={{background:"#f59e0b", padding:"4px 8px", borderRadius:"4px", fontSize:"0.8rem"}}>En attente de collecte</span>;
      case "TO_PICKUP": return <span style={{background:"#3b82f6", padding:"4px 8px", borderRadius:"4px", fontSize:"0.8rem"}}>Livreur en route (Collecte)</span>;
      case "IN_WASHING": return <span style={{background:"#8b5cf6", padding:"4px 8px", borderRadius:"4px", fontSize:"0.8rem"}}>En cours de lavage</span>;
      case "TO_DELIVER": return <span style={{background:"#10b981", padding:"4px 8px", borderRadius:"4px", fontSize:"0.8rem"}}>Prêt pour livraison</span>;
      case "COMPLETED": return <span style={{background:"#14b8a6", padding:"4px 8px", borderRadius:"4px", fontSize:"0.8rem"}}>Terminé</span>;
      default: return status;
    }
  };

  return (
    <div className="container" style={{ paddingTop: "100px", paddingBottom: "100px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "2.5rem", fontWeight: "800" }}>Mon Espace <span className="gradient-text">Client</span></h1>
        <LogoutButton />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 2fr", gap: "40px" }}>
        
        {/* COLONNE GAUCHE: Stats & Formulaire */}
        <div>
          <div style={{ background: "var(--glass-bg)", border: "1px solid var(--teal-500)", padding: "24px", borderRadius: "var(--radius-lg)", marginBottom: "24px", textAlign: "center" }}>
            <h3 style={{ color: "#94a3b8", fontSize: "0.9rem", textTransform: "uppercase" }}>Mes Points de Fidélité</h3>
            <div style={{ fontSize: "3rem", fontWeight: "900", color: "var(--teal-400)", fontFamily: "Outfit" }}>{user.loyaltyPoints}</div>
            <p style={{ fontSize: "0.8rem", color: "#64748b" }}>10 points = 1 DH de réduction</p>
          </div>

          <OrderForm loyaltyPoints={user.loyaltyPoints} />
        </div>

        {/* COLONNE DROITE: Historique */}
        <div>
          <h2 style={{ fontSize: "1.5rem", marginBottom: "20px" }}>Mes Commandes</h2>
          {user.orders.length === 0 ? (
            <div style={{ background: "var(--glass-bg)", padding: "40px", borderRadius: "var(--radius-lg)", textAlign: "center", color: "#64748b" }}>
              Vous n'avez pas encore passé de commande.
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "16px" }}>
              {user.orders.map(order => (
                <div key={order.id} style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", padding: "20px", borderRadius: "var(--radius-lg)" }}>
                  <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "12px" }}>
                    <span style={{ color: "#94a3b8", fontSize: "0.85rem" }}>{new Date(order.createdAt).toLocaleDateString("fr-FR")}</span>
                    {getStatusBadge(order.status)}
                  </div>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <div>
                      <strong style={{ display: "block" }}>{order.items[0].quantity}x {order.items[0].serviceType}</strong>
                      <span style={{ fontSize: "0.85rem", color: "#64748b" }}>{order.deliveryOption ? "Livraison incluse" : "Dépôt en point relais"}</span>
                    </div>
                    <div style={{ textAlign: "right" }}>
                      <div style={{ fontSize: "1.2rem", fontWeight: "700", color: "#fff" }}>{order.totalPrice} DH</div>
                      {order.pointsUsed > 0 && <div style={{ fontSize: "0.8rem", color: "var(--teal-400)" }}>-{order.pointsUsed} pts utilisés</div>}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
        
      </div>
    </div>
  );
}
