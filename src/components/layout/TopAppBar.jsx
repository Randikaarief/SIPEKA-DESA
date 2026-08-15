import React from "react";
import { useAuth } from "../../context/AuthContext";
import { useLaporan } from "../../context/LaporanContext";

const TopAppBar = () => {
  const { user } = useAuth();
  const { laporan } = useLaporan();

  // Hitung jumlah laporan berstatus "menunggu" untuk notifikasi admin
  // Atau "selesai" untuk warga, mari kita hitung yang menunggu untuk admin & yang baru diproses/selesai untuk warga
  const menungguCount = laporan.filter((l) => l.status === "menunggu").length;
  const showBadge = user?.role === "admin" ? menungguCount > 0 : false;

  return (
    <header className="fixed top-0 left-0 w-full z-40 flex justify-between items-center px-4 md:px-10 h-16 bg-surface dark:bg-on-background shadow-sm border-b border-outline-variant/20">
      <div className="flex items-center gap-3">
        <div className="w-10 h-10 rounded-full overflow-hidden border-2 border-primary">
          <img
            className="w-full h-full object-cover"
            alt={user?.nama || "User"}
            src={user?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=60"}
          />
        </div>
        <div>
          <h1 className="font-headline-md text-[18px] md:text-[20px] font-bold text-primary dark:text-primary-fixed leading-tight">
            SIPEKA DESA
          </h1>
          <p className="text-xs md:text-sm text-on-surface-variant font-medium">
            Halo, {user?.nama || "Tamu"} {user?.role === "admin" && "(Admin)"}
          </p>
        </div>
      </div>
      
      <div className="flex items-center gap-2">
        <button className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-low transition-colors text-primary relative">
          <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
            notifications
          </span>
          {showBadge && (
            <span className="absolute top-2 right-2 w-5 h-5 bg-error text-white text-[10px] font-bold rounded-full flex items-center justify-center">
              {menungguCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};

export default TopAppBar;
