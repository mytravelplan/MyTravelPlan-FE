import { Link, Outlet } from "react-router";
import { ShoppingCart } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Shopping() {
  const cartItemCount = 0;

  return (
    <div className="min-h-[calc(100svh-12rem)] bg-[#f3f4f6]">
      <header className="sticky top-0 z-20 border-b border-slate-200 bg-white shadow-sm">
        <div className="mx-auto flex w-full max-w-7xl justify-end px-4 py-4 sm:px-6">
          <Button
            asChild
            variant="outline"
            className="relative h-11 shrink-0 gap-2 rounded-full border-slate-200 px-4 hover:border-sky-300 hover:bg-sky-50 hover:text-sky-700"
          >
            <Link to="/shopping/cart">
              <ShoppingCart className="h-4 w-4" />
              <span className="hidden sm:inline">장바구니</span>
              {cartItemCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-sky-600 px-1 text-[11px] font-semibold text-white">
                  {cartItemCount > 99 ? "99+" : cartItemCount}
                </span>
              )}
            </Link>
          </Button>
        </div>
      </header>

      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6">
        <Outlet />
      </div>
    </div>
  );
}
