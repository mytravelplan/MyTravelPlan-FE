import { Link } from "react-router";

const Navbar = () => {
  return (
    <nav className="border-b border-slate-200 bg-white">
      <div className="mx-auto flex h-12 w-full max-w-6xl items-center justify-center gap-10 px-6">
        <Link
          to="/community"
          className="inline-flex items-center gap-2 text-[15px] font-medium text-slate-700 transition hover:text-sky-600"
        >
          <span aria-hidden>👥</span>
          <span>커뮤니티</span>
        </Link>
        <Link
          to="/shopping"
          className="inline-flex items-center gap-2 text-[15px] font-medium text-slate-700 transition hover:text-sky-600"
        >
          <span aria-hidden>🛍</span>
          <span>쇼핑</span>
        </Link>
        <Link
          to="/my-trips"
          className="inline-flex items-center gap-2 text-[15px] font-medium text-slate-700 transition hover:text-sky-600"
        >
          <span aria-hidden>✈</span>
          <span>여행</span>
        </Link>
        <Link
          to="/education"
          className="inline-flex items-center gap-2 text-[15px] font-medium text-slate-700 transition hover:text-sky-600"
        >
          <span aria-hidden>🎓</span>
          <span>학습</span>
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
