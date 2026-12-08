
import { useState } from "react";

import Sidebar, { type Page } from "./components/Sidebar";
import Topbar from "./components/Topbar";

import Overview from "./pages/Overview";
import Predict from "./pages/Predict";
import Analytics from "./pages/Analytics";
import Customers from "./pages/Customers";
import History from "./pages/History";
import Settings from "./pages/Settings";

import "./App.css";

function App() {
  const [page, setPage] = useState<Page>("Overview");
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const renderPage = () => {
    switch (page) {
      case "Overview":
        return <Overview setPage={setPage} />;

      case "Predict Churn":
        return <Predict />;

      case "Analytics":
        return <Analytics />;

      case "Customers":
        return <Customers />;

      case "Prediction History":
        return <History />;

      case "Settings":
        return <Settings />;

      default:
        return <Overview setPage={setPage} />;
    }
  };

  return (
    <div className="app-shell">
      <Sidebar
        page={page}
        setPage={setPage}
        open={sidebarOpen}
        close={() => setSidebarOpen(false)}
      />

      <main className="main-area">
        <Topbar
          page={page}
          openSidebar={() => setSidebarOpen(true)}
        />

        <div className="page-content">
          {renderPage()}
        </div>
      </main>
    </div>
  );
}

export default App;
