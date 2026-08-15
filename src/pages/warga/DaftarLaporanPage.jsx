import React, { useState } from "react";
import { useAuth } from "../../context/AuthContext";
import { useLaporan } from "../../context/LaporanContext";
import ReportCard from "../../components/ui/ReportCard";

const DaftarLaporanPage = () => {
  const { user } = useAuth();
  const { laporan } = useLaporan();
  const [activeFilter, setActiveFilter] = useState("semua");

  // Filter laporan milik warga yang login
  const citizenReports = laporan.filter((l) => l.pelaporNik === user?.nik);

  // Filter berdasarkan tab status
  const filteredReports = citizenReports.filter((item) => {
    if (activeFilter === "semua") return true;
    return item.status.toLowerCase() === activeFilter.toLowerCase();
  });

  const filterTabs = [
    { value: "semua", label: "Semua" },
    { value: "menunggu", label: "Menunggu" },
    { value: "diproses", label: "Diproses" },
    { value: "selesai", label: "Selesai" },
    { value: "ditolak", label: "Ditolak" },
  ];

  return (
    <div className="space-y-6 animate-slide-up">
      <div>
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-[24px] md:text-[32px] text-primary mb-1 font-bold font-sans">
          Daftar Laporan Anda
        </h2>
        <p className="font-body-md text-sm md:text-base text-on-surface-variant">
          Pantau riwayat pengaduan kependudukan dan status tindak lanjut dari aparat desa.
        </p>
      </div>

      {/* Tabs Filter */}
      <div className="flex gap-2 overflow-x-auto hide-scrollbar py-2">
        {filterTabs.map((tab) => {
          const isActive = activeFilter === tab.value;
          return (
            <button
              key={tab.value}
              onClick={() => setActiveFilter(tab.value)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider shrink-0 shadow-sm border transition-all ${
                isActive
                  ? "bg-primary text-on-primary border-primary scale-[0.98]"
                  : "bg-surface-container-lowest text-on-surface border-outline-variant/30 hover:bg-surface-container-low"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Grid Laporan */}
      {filteredReports.length === 0 ? (
        <div className="bg-surface-container-lowest rounded-xl p-12 text-center border border-outline-variant/30">
          <span className="material-symbols-outlined text-[56px] text-outline-variant mb-3 block">
            inbox
          </span>
          <p className="font-bold text-on-surface text-lg">Tidak Ada Laporan</p>
          <p className="text-xs text-on-surface-variant max-w-xs mx-auto mt-1">
            Tidak ada laporan dengan status <strong className="font-semibold uppercase text-primary">{activeFilter}</strong> saat ini.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredReports.map((item) => (
            <ReportCard key={item.id} report={item} />
          ))}
        </div>
      )}
    </div>
  );
};

export default DaftarLaporanPage;
