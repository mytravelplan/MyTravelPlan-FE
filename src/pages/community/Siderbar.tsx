import { Bell, Bookmark, Home, Search, User } from "lucide-react";
import { NavLink, useLocation, useNavigate } from "react-router";

export type Panel = "search" | "notifications" | "bookmarks" | null;

type SidebarProps = {
  panel: Panel;
  onTogglePanel: (panel: Exclude<Panel, null>) => void;
  onClosePanel: () => void;
};

const PANEL_ITEMS = [
  { id: "search" as const, icon: Search, label: "검색" },
  { id: "notifications" as const, icon: Bell, label: "알림" },
  { id: "bookmarks" as const, icon: Bookmark, label: "저장" },
];

const CURRENT_USER = "choonsik";

const Siderbar = ({ panel, onTogglePanel, onClosePanel }: SidebarProps) => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const isProfile = pathname.startsWith("/user/");
  const isFeed = pathname === "/community";

  const isIconActive = (id: string) => {
    if (id === "home") return isFeed && panel === null;
    if (id === "profile") return isProfile;
    return panel === id;
  };

  return (
    <aside className="flex w-[72px] shrink-0 flex-col items-center border-r border-slate-200 bg-white py-6">
      <nav className="flex flex-1 flex-col items-center gap-7">
        <NavLink
          to="/community"
          aria-label="홈"
          onClick={onClosePanel}
          className={() =>
            isIconActive("home")
              ? "text-violet-600"
              : "text-slate-700 hover:text-violet-600"
          }
        >
          <Home className="h-6 w-6" strokeWidth={1.75} />
        </NavLink>
        {PANEL_ITEMS.map(({ id, icon: Icon, label }) => (
          <button
            key={id}
            type="button"
            aria-label={label}
            onClick={() => onTogglePanel(id)}
            className={`transition ${
              isIconActive(id)
                ? "text-violet-600"
                : "text-slate-700 hover:text-violet-600"
            }`}
          >
            <Icon className="h-6 w-6" strokeWidth={1.75} />
          </button>
        ))}
      </nav>

      <button
        type="button"
        aria-label="내 프로필"
        onClick={() => {
          onClosePanel();
          navigate(`/user/${CURRENT_USER}`);
        }}
        className={`rounded-full p-1 transition ${
          isProfile
            ? "text-violet-600 ring-2 ring-violet-500 ring-offset-2"
            : "text-slate-700 hover:text-violet-600"
        }`}
      >
        <User className="h-6 w-6" strokeWidth={1.75} />
      </button>
    </aside>
  );
};

export default Siderbar;
