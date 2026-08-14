import { NavLink, Outlet } from "react-router";
import {
  Bookmark,
  Heart,
  MessageSquare,
  Package,
  ShoppingBag,
  Star,
  Truck,
  User,
} from "lucide-react";
import { cn } from "@/lib/utils";

export default function MyPage() {
  return (
    <div className="min-h-[calc(100svh-12rem)] bg-[#eef1f6] px-4 py-8">
      <div className="mx-auto w-full max-w-6xl space-y-6">
        <header className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
          <div className="bg-gradient-to-r from-sky-600 to-sky-500 px-6 py-5 sm:px-8">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/20 text-white backdrop-blur-sm">
                <ShoppingBag className="h-5 w-5" />
              </span>
              <div>
                <h1 className="text-xl font-bold text-white sm:text-2xl">
                  마이페이지
                </h1>
                <p className="mt-0.5 text-sm text-sky-100">
                  계정, 쇼핑, 여행, 커뮤니티 활동을 한곳에서 관리하세요
                </p>
              </div>
            </div>
          </div>
        </header>

        <div className="flex flex-col gap-6 lg:flex-row lg:items-start">
        <aside className="w-full shrink-0 rounded-2xl border border-slate-200 bg-white p-4 shadow-sm lg:w-60">
          <nav className="space-y-5">
            <div>
              <p className="mb-1.5 px-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                계정
              </p>
              <ul className="space-y-0.5">
                <li>
                  <NavLink
                    to="/my-page/user/edit"
                    end
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
                        isActive
                          ? "bg-sky-50 text-sky-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                      )
                    }
                  >
                    <User className="h-4 w-4 shrink-0" />
                    회원 정보 수정
                  </NavLink>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-1.5 px-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                나의 쇼핑
              </p>
              <ul className="space-y-0.5">
                <li>
                  <NavLink
                    to="/my-page/shopping/orders"
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
                        isActive
                          ? "bg-sky-50 text-sky-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                      )
                    }
                  >
                    <Package className="h-4 w-4 shrink-0" />
                    주문 내역
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my-page/shopping/inquiries"
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
                        isActive
                          ? "bg-sky-50 text-sky-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                      )
                    }
                  >
                    <MessageSquare className="h-4 w-4 shrink-0" />
                    문의
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my-page/shopping/reviews"
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
                        isActive
                          ? "bg-sky-50 text-sky-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                      )
                    }
                  >
                    <Star className="h-4 w-4 shrink-0" />
                    리뷰
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my-page/shopping/liked-reviews"
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
                        isActive
                          ? "bg-sky-50 text-sky-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                      )
                    }
                  >
                    <Heart className="h-4 w-4 shrink-0" />
                    좋아요
                  </NavLink>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-1.5 px-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                나의 여행
              </p>
              <ul className="space-y-0.5">
                <li>
                  <NavLink
                    to="/my-page/trip/scraps"
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
                        isActive
                          ? "bg-sky-50 text-sky-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                      )
                    }
                  >
                    <Bookmark className="h-4 w-4 shrink-0" />
                    스크랩
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my-page/trip/reviews"
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
                        isActive
                          ? "bg-sky-50 text-sky-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                      )
                    }
                  >
                    <Star className="h-4 w-4 shrink-0" />
                    리뷰
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my-page/trip/liked-reviews"
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
                        isActive
                          ? "bg-sky-50 text-sky-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                      )
                    }
                  >
                    <Heart className="h-4 w-4 shrink-0" />
                    좋아요
                  </NavLink>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-1.5 px-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                나의 커뮤니티
              </p>
              <ul className="space-y-0.5">
                <li>
                  <NavLink
                    to="/my-page/community/scraps"
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
                        isActive
                          ? "bg-sky-50 text-sky-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                      )
                    }
                  >
                    <Bookmark className="h-4 w-4 shrink-0" />
                    스크랩
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/my-page/community/liked-posts"
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
                        isActive
                          ? "bg-sky-50 text-sky-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                      )
                    }
                  >
                    <Heart className="h-4 w-4 shrink-0" />
                    좋아요
                  </NavLink>
                </li>
              </ul>
            </div>

            <div>
              <p className="mb-1.5 px-2 text-xs font-medium uppercase tracking-wide text-slate-400">
                배송
              </p>
              <ul className="space-y-0.5">
                <li>
                  <NavLink
                    to="/my-page/delivery-address"
                    end
                    className={({ isActive }) =>
                      cn(
                        "flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
                        isActive
                          ? "bg-sky-50 text-sky-700"
                          : "text-slate-600 hover:bg-slate-50 hover:text-slate-900",
                      )
                    }
                  >
                    <Truck className="h-4 w-4 shrink-0" />
                    배송지 관리
                  </NavLink>
                </li>
              </ul>
            </div>
          </nav>
        </aside>

        <div className="min-w-0 flex-1">
          <Outlet />
        </div>
        </div>
      </div>
    </div>
  );
}
