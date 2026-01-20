"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useEffect, useState } from "react";

import { cn } from "@/src/lib/utils";
import { useCart } from "../context/CartContext";
import { Button } from "./ui/button";
import { Badge } from "lucide-react";
import { User } from "../schemas/auth.schema";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { cartItems } = useCart();

  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem("user");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const isActive = (path: string) => pathname.startsWith(path);

  const logout = () => {
    localStorage.removeItem("access_token");
    localStorage.removeItem("user");
    router.push("/");
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-zinc-200 bg-white">
      <div
        className="
          mx-auto
          flex
          h-16
          max-w-6xl
          items-center
          justify-between
          px-4
          sm:px-6
        "
      >
        <Link
          href="/restaurants"
          className="flex flex-col leading-tight hover:opacity-80"
        >
          {user && (
            <>
              <span className="text-sm font-medium text-zinc-900">
                {user.userName}
              </span>
              <span className="text-xs text-zinc-500">
                {user.roleName} • {user.regionName}
              </span>
            </>
          )}
        </Link>

        {/* Right: Actions */}
        <div className="flex items-center gap-1 sm:gap-2">
          <Button
            asChild
            variant="ghost"
            className={cn(
              "h-9 px-3 cursor-pointer hover:bg-zinc-100",
              isActive("/orders") && "bg-zinc-100"
            )}
          >
            <Link href="/orders">Orders</Link>
          </Button>

          <Button
            asChild
            variant="ghost"
            className={cn(
              "relative h-9 px-3 cursor-pointer hover:bg-zinc-100",
              isActive("/cart") && "bg-zinc-100"
            )}
          >
            <Link href="/cart" className="flex items-center">
              Cart
              {cartItems.length > 0 && (
                <Badge className="ml-1 h-5 px-1 text-xs">
                  {cartItems.length}
                </Badge>
              )}
            </Link>
          </Button>

          <Button
            onClick={logout}
            className="
              h-9
              px-4
              bg-zinc-900
              text-white
              hover:bg-zinc-800
              cursor-pointer
            "
          >
            Logout
          </Button>
        </div>
      </div>
    </header>
  );
}
