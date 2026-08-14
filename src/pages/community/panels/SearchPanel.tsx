import { X } from "lucide-react";

const SEARCH_USERS = [
  { username: "PabloPicasso_5071780", name: "김경현" },
  { username: "VanGogh_Star", name: "이수진" },
  { username: "Monet_Garden", name: "박지훈" },
];

export const SEARCH_TABS = ["이름", "닉네임", "태그"] as const;
export type SearchTab = (typeof SEARCH_TABS)[number];

type SearchPanelProps = {
  query: string;
  onQueryChange: (v: string) => void;
  tab: SearchTab;
  onTabChange: (v: SearchTab) => void;
};

const UserRow = ({ username, name }: { username: string; name: string }) => (
  <li className="flex cursor-pointer items-center gap-3 rounded-lg px-1 py-2.5 hover:bg-slate-50">
    <span className="h-11 w-11 shrink-0 rounded-full bg-gradient-to-br from-slate-200 to-slate-300" />
    <div className="min-w-0">
      <p className="truncate text-sm font-semibold text-slate-900">{username}</p>
      <p className="truncate text-xs text-slate-500">{name}</p>
    </div>
  </li>
);

const SearchPanel = ({ query, onQueryChange, tab, onTabChange }: SearchPanelProps) => {
  const filtered = SEARCH_USERS.filter(
    (u) =>
      u.name.includes(query) ||
      u.username.toLowerCase().includes(query.toLowerCase()),
  );

  return (
    <div className="flex h-full flex-col overflow-hidden p-6">
      <h2 className="text-xl font-bold text-slate-900">검색</h2>
      <div className="relative mt-4">
        <input
          type="text"
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="검색"
          className="w-full rounded-lg border border-violet-400 bg-white px-3 py-2.5 pr-9 text-sm outline-none focus:ring-2 focus:ring-violet-100"
        />
        {query && (
          <button
            type="button"
            aria-label="검색어 지우기"
            onClick={() => onQueryChange("")}
            className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
          >
            <X className="h-4 w-4" />
          </button>
        )}
      </div>

      <div className="mt-4 flex border-b border-slate-200">
        {SEARCH_TABS.map((t) => (
          <button
            key={t}
            type="button"
            onClick={() => onTabChange(t)}
            className={`flex-1 pb-2 text-sm font-medium transition ${
              tab === t
                ? "border-b-2 border-violet-600 text-violet-600"
                : "text-slate-500 hover:text-slate-800"
            }`}
          >
            {t}
          </button>
        ))}
      </div>

      <ul className="mt-4 flex-1 overflow-y-auto">
        {filtered.map((u) => (
          <UserRow key={u.username} username={u.username} name={u.name} />
        ))}
      </ul>
    </div>
  );
};

export default SearchPanel;
