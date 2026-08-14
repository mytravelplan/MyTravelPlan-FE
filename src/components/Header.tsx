import { Link, useNavigate } from "react-router";
import { authApi } from "@/api/auth/authApi";
import useAuthStore from "@/stores/useAuthStore";

const Header = () => {
  const navigate = useNavigate();
  const { isAuthenticated, clearAuth } = useAuthStore();

  const handleLogout = async () => {
    const { signOut } = authApi;
    try {
      await signOut();
    } finally {
      clearAuth();
      navigate("/");
    }
  };

  return (
    <header className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-20 w-full max-w-6xl items-center gap-6 px-6">
        <Link to="/" className="shrink-0 text-4xl font-bold text-sky-600">
          <span className="text-3xl">✈</span> MyTravelPlan
        </Link>

        <nav className="flex shrink-0 items-center gap-1">
          <Link
            to="/notices"
            className="inline-flex h-10 items-center rounded-lg px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-sky-600"
          >
            공지사항
          </Link>
          <Link
            to="/inquiries"
            className="inline-flex h-10 items-center rounded-lg px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-sky-600"
          >
            문의
          </Link>
        </nav>

        <div className="flex-1">
          <input
            type="text"
            placeholder="통합검색"
            className="h-11 w-full rounded-lg border border-slate-200 bg-slate-50 px-4 text-sm text-slate-700 placeholder:text-slate-400 focus:border-sky-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-sky-100"
          />
        </div>

        {isAuthenticated ? (
          <div className="flex shrink-0 items-center gap-3">
            <Link
              to="/my-page"
              className="inline-flex h-10 items-center rounded-lg px-3 text-sm font-semibold text-slate-700 transition hover:bg-slate-100 hover:text-sky-600"
            >
              마이페이지
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="inline-flex h-10 items-center rounded-lg border border-slate-200 bg-white px-4 text-sm font-semibold text-slate-700 transition hover:border-slate-300 hover:bg-slate-50"
            >
              로그아웃
            </button>
          </div>
        ) : (
          <Link
            to="/auth/sign-in"
            className="inline-flex h-10 shrink-0 items-center rounded-lg bg-sky-600 px-4 text-sm font-semibold text-white transition hover:bg-sky-700"
          >
            로그인
          </Link>
        )}
      </div>
    </header>
  );
};

export default Header;
