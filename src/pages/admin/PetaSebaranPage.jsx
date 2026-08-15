import React, { useMemo } from "react";
import { useLaporan } from "../../context/LaporanContext";
import MapPicker from "../../components/ui/MapPicker";

const PetaSebaranPage = () => {
  const { laporan } = useLaporan();

  const stats = useMemo(() => {
    const total = laporan.length;
    const menunggu = laporan.filter((l) => l.status === "menunggu").length;
    const diproses = laporan.filter((l) => l.status === "diproses").length;
    const selesai = laporan.filter((l) => l.status === "selesai").length;
    return { total, menunggu, diproses, selesai };
  }, [laporan]);

  return (
    <div className="space-y-6 animate-slide-up relative">
      {/* Title */}
      <div>
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-[24px] md:text-[32px] text-primary mb-xs font-bold font-sans">
          Peta Sebaran Laporan Warga
        </h2>
        <p className="font-body-md text-sm md:text-base text-on-surface-variant">
          Visualisasi geospasial seluruh keluhan kependudukan untuk menganalisis area rawan kerusakan infrastruktur.
        </p>
      </div>

      {/* Floating Stats Bar */}
      <section className="bg-surface-container-lowest border border-outline-variant/20 rounded-xl p-4 shadow-sm flex flex-wrap gap-x-6 gap-y-2 items-center justify-between text-xs font-semibold text-on-surface">
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-blue-500 inline-block border border-white"></span>
          <span>Total Laporan: <strong className="text-primary font-bold">{stats.total}</strong></span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-red-500 inline-block border border-white"></span>
          <span>Menunggu: <strong className="text-error font-bold">{stats.menunggu}</strong></span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-orange-500 inline-block border border-white"></span>
          <span>Diproses: <strong className="text-tertiary font-bold">{stats.diproses}</strong></span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-3 h-3 rounded-full bg-green-500 inline-block border border-white"></span>
          <span>Selesai: <strong className="text-secondary font-bold">{stats.selesai}</strong></span>
        </div>
      </section>

      {/* Leaflet Sebaran Map */}
      <section className="bg-surface-container-lowest border border-outline-variant/20 rounded-xl p-2 shadow-sm">
        <MapPicker readonly={true} height="520px" markers={laporan} />
      </section>
    </div>
  );
};

export default PetaSebaranPage;
