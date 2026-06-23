"use server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function updateDeliveryOrderStatus(orderId, newStatus) {
  const session = await getServerSession(authOptions);
  if (!session?.user || (session.user.role !== "DELIVERY" && session.user.role !== "ADMIN")) {
    return { error: "Non autorisé" };
  }

  const order = await prisma.order.findUnique({ where: { id: orderId } });

  // Si on marque la commande comme terminée, on attribue les points de fidélité au client
  // (ex: 1 point par tranche de 10 DH payée)
  let pointsEarned = 0;
  if (newStatus === "COMPLETED" && order.status !== "COMPLETED") {
    pointsEarned = Math.floor(order.totalPrice / 10);
    
    await prisma.user.update({
      where: { id: order.userId },
      data: { loyaltyPoints: { increment: pointsEarned } }
    });
  }

  await prisma.order.update({
    where: { id: orderId },
    data: { 
      status: newStatus,
      pointsEarned: newStatus === "COMPLETED" ? pointsEarned : order.pointsEarned
    }
  });

  revalidatePath("/delivery");
  return { success: true };
}
