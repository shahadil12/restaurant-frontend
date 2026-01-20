"use client";

import "./globals.css";
import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import Navbar from "@/src/components/Navbar";
import { CartProvider } from "@/src/context/CartContext";
import { Inter } from "next/font/google";
import { Provider } from "react-redux";
import { store } from "@/src/store";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
});

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();

  const isPublicRoute = pathname === "/";

  useEffect(() => {
    const token = localStorage.getItem("access_token");

    if (!token && !isPublicRoute) {
      router.replace("/");
    }
  }, [pathname, isPublicRoute, router]);

  return (
    <html lang="en" className={inter.variable}>
      <body>
        <Provider store={store}>
          <CartProvider>
            {!isPublicRoute && <Navbar />}
            {children}
          </CartProvider>
        </Provider>
      </body>
    </html>
  );
}
