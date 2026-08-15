import React from "react";
import { Outlet } from "react-router-dom";
import TopAppBar from "./TopAppBar";
import Sidebar from "./Sidebar";
import BottomNavBar from "./BottomNavBar";

const AppShell = () => {
  return (
    <div className="min-h-screen bg-background text-on-background flex flex-col antialiased">
      {/* Top Header */}
      <TopAppBar />

      <div className="flex flex-1 flex-row">
        {/* Left Desktop Sidebar */}
        <Sidebar />

        {/* Main Content Area */}
        <main className="flex-1 min-h-[calc(100vh-64px)] pt-16 md:pl-64 pb-24 md:pb-8 transition-all duration-200">
          <div className="max-w-7xl mx-auto px-4 md:px-10 py-6">
            <Outlet />
          </div>
        </main>
      </div>

      {/* Bottom Mobile Nav */}
      <BottomNavBar />
    </div>
  );
};

export default AppShell;
