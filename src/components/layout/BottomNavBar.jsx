import React from "react";
import { NavLink } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";

const BottomNavBar = () => {
  const { user } = useAuth();

  if (!user) return null;

  const isWarga = user.role === "warga";

  const navItems = isWarga
    ? [
        { to: "/dashboard", label: "Beranda", icon: "home" },
        { to: "/laporan", label: "Laporan", icon: "assignment" },
        { to: "/profil", label: "Profil", icon: "person" }
      ]
    : [
        { to: "/admin", label: "Beranda", icon: "home" },
        { to: "/admin/laporan", label: "Kelola", icon: "assignment" },
        { to: "/admin/peta", label: "Peta", icon: "map" },
        { to: "/profil", label: "Profil", icon: "person" }
      ];

  return (
    <nav className="fixed bottom-0 left-0 w-full z-40 flex justify-around items-center px-4 py-2 pb-safe bg-surface-container-lowest dark:bg-on-background shadow-[0_-4px_10px_rgba(0,0,0,0.05)] rounded-t-xl md:hidden">
      {navItems.map((item) => (
        <NavLink
          key={item.to}
          to={item.to}
          className={({ isActive }) =>
            `flex flex-col items-center justify-center px-4 py-1.5 rounded-xl transition-all duration-150 ${
              isActive
                ? "bg-primary-container text-on-primary-container font-semibold scale-95"
                : "text-on-surface-variant hover:bg-surface-container"
            }`
          }
        >
          {({ isActive }) => (
            <>
              <span
                className="material-symbols-outlined text-[24px]"
                style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}
              >
                {item.icon}
              </span>
              <span className="font-label-sm text-[11px] mt-1">{item.label}</span>
            </>
          )}
        </NavLink>
      ))}
    </nav>
  );
};

export default BottomNavBar;
