
import {
  Activity, LayoutDashboard, BrainCircuit, FileBarChart,
  Users, Clock3, Settings, CircleHelp, ChevronDown, X
} from "lucide-react";

export type Page =
  | "Overview"
  | "Predict Churn"
  | "Analytics"
  | "Customers"
  | "Prediction History"
  | "Settings";

const navItems = [
  { label: "Overview", icon: LayoutDashboard },
  { label: "Predict Churn", icon: BrainCircuit },
  { label: "Analytics", icon: FileBarChart },
  { label: "Customers", icon: Users },
  { label: "Prediction History", icon: Clock3 },
  { label: "Settings", icon: Settings },
];

interface SidebarProps {
  page: Page;
  setPage: (page: Page) => void;
  open: boolean;
  close: () => void;
}

export default function Sidebar({ page, setPage, open, close }: SidebarProps) {
  return (
    <>
      <aside className={`sidebar ${open ? "sidebar-open" : ""}`}>
        <div className="brand">
          <div className="brand-icon"><Activity size={23} /></div>
          <div className="brand-text">
            <h2>ChurnGuard <span>AI</span></h2>
            <small>INTELLIGENCE PLATFORM</small>
          </div>
          <button className="mobile-close" onClick={close}><X /></button>
        </div>

        <div className="workspace">
          <div className="workspace-icon"><BrainCircuit size={19} /></div>
          <div>
            <strong>My Workspace</strong>
            <small>Customer Intelligence</small>
          </div>
          <ChevronDown size={16} />
        </div>

        <div className="nav-label">WORKSPACE</div>

        <nav className="nav-menu">
          {navItems.map((item) => {
            const Icon = item.icon;
            return (
              <button
                key={item.label}
                className={`nav-item ${page === item.label ? "active" : ""}`}
                onClick={() => {
                  setPage(item.label as Page);
                  close();
                }}
              >
                <Icon size={19} />
                <span>{item.label}</span>
                {item.label === "Predict Churn" && <span className="nav-new">AI</span>}
              </button>
            );
          })}
        </nav>

        <div className="sidebar-bottom">
          <div className="help-card">
            <CircleHelp size={20} />
            <strong>Need help?</strong>
            <p>Explore how Customer Churn Prediction works.</p>
            <button onClick={() => setPage("Settings")}>Help center ↗</button>
          </div>

          <div className="profile">
            <div className="avatar">VK</div>
            <div className="profile-info">
              <strong>Vishal Kumar</strong>
              <small>Administrator</small>
            </div>
          </div>
        </div>
      </aside>

      {open && <div className="sidebar-overlay" onClick={close} />}
    </>
  );
}
