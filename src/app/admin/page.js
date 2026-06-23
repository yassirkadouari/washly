import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import LogoutButton from "../dashboard/LogoutButton";
import AdminRoleSelect from "./AdminRoleSelect";

export default async function AdminDashboard() {
  await getServerSession(authOptions);
  
  const users = await prisma.user.findMany({
    orderBy: { createdAt: "desc" }
  });

  const orders = await prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: { user: true }
  });

  const totalRevenue = orders.reduce((acc, o) => acc + o.totalPrice, 0);

  return (
    <div className="container" style={{ paddingTop: "100px", paddingBottom: "100px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "40px" }}>
        <h1 style={{ fontSize: "2.5rem", fontWeight: "800" }}>Dashboard <span className="gradient-text">Admin</span></h1>
        <LogoutButton />
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "24px", marginBottom: "40px" }}>
        <div style={{ background: "var(--gradient-primary)", padding: "24px", borderRadius: "var(--radius-lg)", color: "white" }}>
          <h3 style={{ fontSize: "1rem", fontWeight: "600", opacity: 0.9 }}>Revenus Totaux</h3>
          <div style={{ fontSize: "2.5rem", fontWeight: "900", fontFamily: "Outfit" }}>{totalRevenue} DH</div>
        </div>
        <div style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", padding: "24px", borderRadius: "var(--radius-lg)" }}>
          <h3 style={{ fontSize: "1rem", fontWeight: "600", color: "#94a3b8" }}>Commandes</h3>
          <div style={{ fontSize: "2.5rem", fontWeight: "900", fontFamily: "Outfit", color: "white" }}>{orders.length}</div>
        </div>
        <div style={{ background: "var(--glass-bg)", border: "1px solid var(--glass-border)", padding: "24px", borderRadius: "var(--radius-lg)" }}>
          <h3 style={{ fontSize: "1rem", fontWeight: "600", color: "#94a3b8" }}>Utilisateurs</h3>
          <div style={{ fontSize: "2.5rem", fontWeight: "900", fontFamily: "Outfit", color: "white" }}>{users.length}</div>
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "40px" }}>
        
        {/* UTILISATEURS */}
        <div style={{ background: "var(--glass-bg)", padding: "30px", borderRadius: "var(--radius-lg)" }}>
          <h2 style={{ fontSize: "1.3rem", marginBottom: "20px" }}>Gestion des Utilisateurs</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {users.map(u => (
              <div key={u.id} style={{ borderBottom: "1px solid var(--glass-border)", paddingBottom: "12px", display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <div>
                  <div style={{ fontWeight: "600" }}>{u.name}</div>
                  <div style={{ fontSize: "0.8rem", color: "#94a3b8" }}>{u.email} | Points: {u.loyaltyPoints}</div>
                </div>
                {u.role !== "ADMIN" ? (
                  <AdminRoleSelect userId={u.id} currentRole={u.role} />
                ) : (
                  <span style={{ fontSize: "0.8rem", background: "var(--teal-600)", padding: "2px 8px", borderRadius: "4px" }}>ADMIN</span>
                )}
              </div>
            ))}
          </div>
        </div>

        {/* DERNIERES COMMANDES */}
        <div style={{ background: "var(--glass-bg)", padding: "30px", borderRadius: "var(--radius-lg)" }}>
          <h2 style={{ fontSize: "1.3rem", marginBottom: "20px" }}>Toutes les Commandes</h2>
          <div style={{ display: "flex", flexDirection: "column", gap: "12px" }}>
            {orders.map(o => (
              <div key={o.id} style={{ borderBottom: "1px solid var(--glass-border)", paddingBottom: "12px" }}>
                <div style={{ display: "flex", justifyContent: "space-between" }}>
                  <strong>#{o.id.slice(-6)} - {o.user?.name}</strong>
                  <span style={{ fontSize: "0.85rem", color: "var(--teal-400)" }}>{o.status}</span>
                </div>
                <div style={{ fontSize: "0.85rem", color: "#94a3b8" }}>Total: {o.totalPrice} DH</div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
