"use server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function updateWorkerOrderStatus(orderId, newStatus) {
  const session = await getServerSession(authOptions);
  if (!session?.user || (session.user.role !== "WORKER" && session.user.role !== "ADMIN")) {
    return { error: "Non autorisé" };
  }

  await prisma.order.update({
    where: { id: orderId },
    data: { status: newStatus }
  });

  revalidatePath("/worker");
  return { success: true };
}
