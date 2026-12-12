
import { useState } from "react";
import { Outlet } from "react-router-dom";

import Navbar from "../components/Navigation/Navbar/Navbar";
import Sidebar from "../components/Navigation/Sidebar/Sidebar";
import BottomBar from "../components/BottomBar/BottomBar";

export default function MainLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="apv-app">

      <Sidebar
        open={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <Navbar
        sidebarOpen={sidebarOpen}
        onToggleSidebar={() => setSidebarOpen((value) => !value)}
      />

      <main
        className={`apv-main ${sidebarOpen ? "is-shifted" : ""}`}
      >
        <Outlet />
      </main>

    <BottomBar />
    </div>
  );
}
