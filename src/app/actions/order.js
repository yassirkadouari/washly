"use server";
import { prisma } from "@/lib/prisma";
import { getServerSession } from "next-auth/next";
import { authOptions } from "@/lib/auth";
import { revalidatePath } from "next/cache";

export async function createOrder(formData) {
  const session = await getServerSession(authOptions);
  if (!session?.user) return { error: "Non autorisé" };

  const service = formData.get("service");
  const quantity = parseInt(formData.get("quantity"));
  const delivery = formData.get("delivery") === "yes";
  const address = formData.get("address");
  const phone = formData.get("phone");
  const usePoints = formData.get("usePoints") === "on";

  if (!service || !quantity || (delivery && !address)) {
    return { error: "Veuillez remplir tous les champs nécessaires." };
  }

  const prices = { classic: 15, premium: 25, kilo: 70 };
  const unitPrice = prices[service];
  let subtotal = unitPrice * quantity;
  let deliveryCost = delivery ? 30 : 0;
  let total = subtotal + deliveryCost;

  const user = await prisma.user.findUnique({ where: { id: session.user.id } });
  let pointsUsed = 0;
  
  if (usePoints && user.loyaltyPoints >= 10) {
    // 10 points = 1 DH de réduction (par exemple)
    const discount = Math.floor(user.loyaltyPoints / 10);
    if (total >= discount) {
      total -= discount;
      pointsUsed = discount * 10;
    } else {
      pointsUsed = total * 10;
      total = 0;
    }
  }

  await prisma.$transaction([
    prisma.order.create({
      data: {
        userId: user.id,
        totalPrice: total,
        pointsUsed: pointsUsed,
        deliveryOption: delivery,
        clientAddress: address,
        clientPhone: phone,
        items: {
          create: [
            { serviceType: service, quantity, unitPrice }
          ]
        }
      }
    }),
    prisma.user.update({
      where: { id: user.id },
      data: {
        loyaltyPoints: { decrement: pointsUsed }
      }
    })
  ]);

  revalidatePath("/dashboard");
  return { success: true };
}
