import { NavLink, Outlet, useNavigate, useParams } from "react-router";

const PROFILE = {
  displayName: "춘식이",
  posts: 3,
  following: 7,
  followers: 9,
};

const TABS = [
  { to: "", label: "게시물" },
  { to: "following", label: "팔로잉" },
  { to: "follower", label: "팔로워" },
  { to: "saved", label: "저장된 목록" },
] as const;

const Profile = () => {
  const { username } = useParams();
  const navigate = useNavigate();
  const handle = username ?? "user";

  return (
    <section className="w-full max-w-[640px]">
      <button
        type="button"
        onClick={() => navigate("/community")}
        className="mb-4 text-sm text-slate-500 hover:text-slate-800"
      >
        ← 피드로
      </button>

      <div className="rounded-xl bg-white px-8 py-8 shadow-sm">
        <div className="flex items-center gap-8">
          <span className="flex h-24 w-24 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-violet-400 to-sky-400 text-4xl text-white">
            {PROFILE.displayName[0]}
          </span>
          <div className="flex-1">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="text-xl font-bold text-slate-900">
                {PROFILE.displayName}
              </h2>
              <button
                type="button"
                className="rounded-lg border border-slate-300 px-4 py-1.5 text-sm font-medium text-slate-700 hover:bg-slate-50"
              >
                프로필 편집
              </button>
            </div>
            <p className="mt-1 text-sm text-slate-500">@{handle}</p>
            <ul className="mt-4 flex gap-8 text-sm">
              <li>
                <span className="font-semibold">{PROFILE.posts}</span> 게시물
              </li>
              <li>
                <span className="font-semibold">{PROFILE.following}</span>{" "}
                팔로잉
              </li>
              <li>
                <span className="font-semibold">{PROFILE.followers}</span>{" "}
                팔로워
              </li>
            </ul>
          </div>
        </div>

        <nav className="mt-8 flex border-b border-slate-200">
          {TABS.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              end={to === ""}
              className={({ isActive }) =>
                `flex-1 pb-3 text-center text-sm font-medium transition ${
                  isActive
                    ? "border-b-2 border-rose-500 text-rose-500"
                    : "text-slate-500 hover:text-slate-800"
                }`
              }
            >
              {label}
            </NavLink>
          ))}
        </nav>

        <div className="mt-2 min-h-[200px]">
          <Outlet />
        </div>
      </div>
    </section>
  );
};

export default Profile;
