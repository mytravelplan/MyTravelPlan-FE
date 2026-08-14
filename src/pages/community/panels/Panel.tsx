import type { Panel } from "../Siderbar";
import BookmarksPanel from "./BookmarksPanel";
import NotificationsPanel from "./NotificationsPanel";
import SearchPanel, { type SearchTab } from "./SearchPanel";

type PanelProps = {
  panel: Panel;
  searchQuery: string;
  onSearchQueryChange: (v: string) => void;
  searchTab: SearchTab;
  onSearchTabChange: (v: SearchTab) => void;
};

const CommunityPanel = ({
  panel,
  searchQuery,
  onSearchQueryChange,
  searchTab,
  onSearchTabChange,
}: PanelProps) => {
  if (!panel) return null;

  return (
    <aside className="flex w-[360px] shrink-0 flex-col border-r border-slate-200 bg-white">
      {panel === "search" && (
        <SearchPanel
          query={searchQuery}
          onQueryChange={onSearchQueryChange}
          tab={searchTab}
          onTabChange={onSearchTabChange}
        />
      )}
      {panel === "notifications" && <NotificationsPanel />}
      {panel === "bookmarks" && <BookmarksPanel />}
    </aside>
  );
};

export default CommunityPanel;
