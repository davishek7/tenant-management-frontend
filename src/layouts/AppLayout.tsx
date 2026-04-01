import { Outlet, useLoaderData } from "react-router-dom";
import { useEffect, useState } from "react";
import Navbar from "../components/layout/Navbar";
import Sidebar from "../components/layout/Sidebar";
import Footer from "../components/layout/Footer";
import type { User } from "../types/userTypes";
import { useAuth } from "../context/AuthContext";

export default function AppLayout() {
  const user = useLoaderData() as User;
  const { setUser } = useAuth();

  const SIDEBAR_KEY = "sb|sidebar-toggle";

  const [isSidebarOpen, setIsSidebarOpen] = useState(() => {
    return localStorage.getItem(SIDEBAR_KEY) === "true";
  });

  useEffect(() => {
    localStorage.setItem(SIDEBAR_KEY, String(isSidebarOpen));
    setUser(user);
  }, [isSidebarOpen, user]);

  return (
    <>
      {/* <link rel="stylesheet" href="/css/admin.css" media="all" /> */}

      <div className={isSidebarOpen ? "sb-sidenav-toggled" : ""}>
        <Navbar onToggleSidebar={() => setIsSidebarOpen((prev) => !prev)} />
        <div id="layoutSidenav">
          <Sidebar />
          <div id="layoutSidenav_content">
            <main>
              <div className="container-xxl px-2 py-4">
                <Outlet />
              </div>
            </main>
            <Footer />
          </div>
        </div>
      </div>
    </>
  );
}
