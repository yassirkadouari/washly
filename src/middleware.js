import { withAuth } from "next-auth/middleware";
import { NextResponse } from "next/server";

export default withAuth(
  function middleware(req) {
    const token = req.nextauth.token;
    const path = req.nextUrl.pathname;

    // Redirections basées sur le rôle
    if (path.startsWith("/admin") && token?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
    if (path.startsWith("/worker") && token?.role !== "WORKER" && token?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
    if (path.startsWith("/delivery") && token?.role !== "DELIVERY" && token?.role !== "ADMIN") {
      return NextResponse.redirect(new URL("/dashboard", req.url));
    }
    
    // Si un admin/worker/delivery va sur /dashboard, on le redirige vers son espace spécifique
    if (path === "/dashboard") {
      if (token?.role === "ADMIN") return NextResponse.redirect(new URL("/admin", req.url));
      if (token?.role === "WORKER") return NextResponse.redirect(new URL("/worker", req.url));
      if (token?.role === "DELIVERY") return NextResponse.redirect(new URL("/delivery", req.url));
    }
  },
  {
    callbacks: {
      authorized: ({ token }) => !!token,
    },
  }
);

export const config = {
  matcher: ["/dashboard/:path*", "/admin/:path*", "/worker/:path*", "/delivery/:path*"],
};
