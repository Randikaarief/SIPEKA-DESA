import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const Sidebar = () => {
  const { user, logout } = useAuth();

  if (!user) return null;

  const isWarga = user.role === "warga";

  const navItems = isWarga
    ? [
        { to: "/dashboard", label: "Beranda", icon: "home" },
        { to: "/laporan", label: "Riwayat Laporan", icon: "assignment" },
        { to: "/laporan/baru", label: "Buat Laporan", icon: "add_circle" },
        { to: "/profil", label: "Profil Saya", icon: "person" }
      ]
    : [
        { to: "/admin", label: "Dashboard Statistik", icon: "analytics" },
        { to: "/admin/laporan", label: "Manajemen Laporan", icon: "assignment" },
        { to: "/admin/peta", label: "Peta Sebaran", icon: "map" },
        { to: "/profil", label: "Profil Admin", icon: "person" }
      ];

  return (
    <aside className="hidden md:flex fixed left-0 top-16 h-[calc(100vh-64px)] w-64 bg-surface-container-lowest border-r border-outline-variant/20 flex-col py-6 z-30 justify-between">
      <div className="px-4 flex flex-col gap-2">
        <div className="px-4 py-2 mb-4 text-xs font-semibold text-outline uppercase tracking-wider">
          Navigasi Utama
        </div>
        {navItems.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            className={({ isActive }) =>
              `flex items-center gap-3 px-4 py-3 rounded-lg font-medium transition-colors ${
                isActive
                  ? "bg-primary-container text-on-primary-container font-semibold"
                  : "text-on-surface-variant hover:bg-surface-container-low"
              }`
            }
          >
            {({ isActive }) => (
              <>
                <span
                  className="material-symbols-outlined"
                  style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
                >
                  {item.icon}
                </span>
                <span>{item.label}</span>
              </>
            )}
          </NavLink>
        ))}
      </div>

      <div className="px-4">
        <button
          onClick={logout}
          className="w-full flex items-center gap-3 px-4 py-3 rounded-lg font-medium text-error hover:bg-error-container/30 transition-colors"
        >
          <span className="material-symbols-outlined">logout</span>
          <span>Keluar</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
