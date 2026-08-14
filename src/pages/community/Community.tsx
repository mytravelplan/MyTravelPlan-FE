import { useState } from "react";
import { Outlet } from "react-router";
import Siderbar, { type Panel } from "./Siderbar";
import CommunityPanel from "./panels/Panel";
import type { SearchTab } from "./panels/SearchPanel";

const Community = () => {
  const [panel, setPanel] = useState<Panel>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [searchTab, setSearchTab] = useState<SearchTab>("이름");

  const togglePanel = (next: Exclude<Panel, null>) => {
    setPanel((prev) => (prev === next ? null : next));
  };

  return (
    <div className="flex min-h-[calc(100svh-12rem)] bg-[#eef1f6]">
      <Siderbar
        panel={panel}
        onTogglePanel={togglePanel}
        onClosePanel={() => setPanel(null)}
      />

      <CommunityPanel
        panel={panel}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        searchTab={searchTab}
        onSearchTabChange={setSearchTab}
      />

      <main className="flex flex-1 justify-center overflow-y-auto px-4 py-8">
        <Outlet />
      </main>
    </div>
  );
};

export default Community;
