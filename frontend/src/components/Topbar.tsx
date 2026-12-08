
import {
  Bell,
  Menu,
  Search,
  ChevronRight,
  Sparkles,
  Command,
} from "lucide-react";

import type { Page } from "./Sidebar";

type TopbarProps = {
  page: Page;
  openSidebar: () => void;
};

function Topbar({ page, openSidebar }: TopbarProps) {
  return (
    <header className="topbar">
      <div className="top-left">
        <button
          className="mobile-menu"
          onClick={openSidebar}
          aria-label="Open navigation"
        >
          <Menu size={21} />
        </button>

        <div className="breadcrumb">
          <span className="breadcrumb-home">ChurnGuard AI</span>
          <ChevronRight size={15} />
          <strong>{page}</strong>
        </div>
      </div>

      <div className="top-actions">
        <div className="top-search">
          <Search size={17} />
          <input
            type="text"
            placeholder="Search anything..."
            aria-label="Search"
          />
          <span className="search-shortcut">
            <Command size={11} /> K
          </span>
        </div>

        <button className="top-ai-button">
          <Sparkles size={15} />
          <span>AI Insights</span>
        </button>

        <button className="top-notification" aria-label="Notifications">
          <Bell size={19} />
          <span className="notification-dot" />
        </button>

        <div className="top-profile">
          <div className="top-avatar">VK</div>
          <div className="top-profile-info">
            <strong>Vishal Kumar</strong>
            <span>Administrator</span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default Topbar;
