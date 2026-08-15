import React, { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import { useLaporan } from "../../context/LaporanContext";
import StatusBadge from "../../components/ui/StatusBadge";
import { formatRelativeTime } from "../../components/ui/ReportCard";

const ManajemenLaporanPage = () => {
  const { laporan } = useLaporan();
  const navigate = useNavigate();

  // Search & Filter state
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("semua");
  const [kategoriFilter, setKategoriFilter] = useState("semua");
  const [sortBy, setSortBy] = useState("terbaru"); // terbaru, terlama

  // Filter & Sort Logic
  const processedReports = useMemo(() => {
    let result = [...laporan];

    // Search
    if (searchTerm.trim()) {
      const term = searchTerm.toLowerCase();
      result = result.filter(
        (l) =>
          l.judul.toLowerCase().includes(term) ||
          l.pelaporName.toLowerCase().includes(term) ||
          l.id.toLowerCase().includes(term)
      );
    }

    // Filter Status
    if (statusFilter !== "semua") {
      result = result.filter((l) => l.status.toLowerCase() === statusFilter.toLowerCase());
    }

    // Filter Kategori
    if (kategoriFilter !== "semua") {
      result = result.filter((l) => l.kategori.toLowerCase() === kategoriFilter.toLowerCase());
    }

    // Sort
    if (sortBy === "terbaru") {
      result.sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal));
    } else if (sortBy === "terlama") {
      result.sort((a, b) => new Date(a.tanggal) - new Date(b.tanggal));
    }

    return result;
  }, [laporan, searchTerm, statusFilter, kategoriFilter, sortBy]);

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Title */}
      <div>
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-[24px] md:text-[32px] text-primary mb-xs font-bold font-sans">
          Manajemen Laporan Warga
        </h2>
        <p className="font-body-md text-sm md:text-base text-on-surface-variant">
          Daftar lengkap keluhan, lakukan penyaringan status tindak lanjut, dan verifikasi laporan warga.
        </p>
      </div>

      {/* Filters Bar */}
      <section className="bg-surface-container-lowest border border-outline-variant/20 rounded-xl p-4 shadow-sm grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Search */}
        <div className="relative">
          <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-outline-variant text-[20px]">
            search
          </span>
          <input
            type="text"
            className="w-full h-11 pl-10 pr-3 bg-surface-container-low border border-outline-variant text-on-surface rounded-lg focus:outline-none focus:border-primary text-sm"
            placeholder="Cari ID, judul, atau nama..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
        </div>

        {/* Filter Status */}
        <div className="relative">
          <select
            className="w-full h-11 px-3 appearance-none bg-surface-container-low border border-outline-variant text-on-surface rounded-lg focus:outline-none focus:border-primary text-sm"
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
          >
            <option value="semua">Semua Status</option>
            <option value="menunggu">Menunggu</option>
            <option value="diproses">Diproses</option>
            <option value="selesai">Selesai</option>
            <option value="ditolak">Ditolak</option>
          </select>
          <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-[20px]">
            expand_more
          </span>
        </div>

        {/* Filter Kategori */}
        <div className="relative">
          <select
            className="w-full h-11 px-3 appearance-none bg-surface-container-low border border-outline-variant text-on-surface rounded-lg focus:outline-none focus:border-primary text-sm"
            value={kategoriFilter}
            onChange={(e) => setKategoriFilter(e.target.value)}
          >
            <option value="semua">Semua Kategori</option>
            <option value="jalan">Infrastruktur Jalan</option>
            <option value="air">Saluran Air / Drainase</option>
            <option value="sampah">Pengelolaan Sampah</option>
            <option value="listrik">Penerangan / Listrik</option>
            <option value="lainnya">Lainnya</option>
          </select>
          <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-[20px]">
            expand_more
          </span>
        </div>

        {/* Sort */}
        <div className="relative">
          <select
            className="w-full h-11 px-3 appearance-none bg-surface-container-low border border-outline-variant text-on-surface rounded-lg focus:outline-none focus:border-primary text-sm"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="terbaru">Terbaru</option>
            <option value="terlama">Terlama</option>
          </select>
          <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-[20px]">
            swap_vert
          </span>
        </div>
      </section>

      {/* Reports Listing Table (Desktop) / Cards (Mobile) */}
      <section className="bg-surface-container-lowest border border-outline-variant/20 rounded-xl shadow-sm overflow-hidden">
        {processedReports.length === 0 ? (
          <div className="p-12 text-center">
            <span className="material-symbols-outlined text-[56px] text-outline-variant mb-2 block">
              folder_open
            </span>
            <p className="font-bold text-on-surface text-lg">Tidak Menemukan Laporan</p>
            <p className="text-xs text-on-surface-variant mt-1">
              Tidak ada data laporan yang cocok dengan filter atau kata kunci pencarian Anda.
            </p>
          </div>
        ) : (
          <>
            {/* Desktop Table View */}
            <div className="hidden md:block overflow-x-auto">
              <table className="w-full text-left text-sm text-on-surface">
                <thead>
                  <tr className="bg-surface border-b border-outline-variant/20 text-on-surface-variant text-[11px] font-bold uppercase tracking-wider">
                    <th className="py-3 px-4">ID</th>
                    <th className="py-3 px-4">Nama Pelapor</th>
                    <th className="py-3 px-4">Kategori</th>
                    <th className="py-3 px-4">Judul Laporan</th>
                    <th className="py-3 px-4">Tanggal Pengaduan</th>
                    <th className="py-3 px-4 text-right">Status</th>
                  </tr>
                </thead>
                <tbody>
                  {processedReports.map((report) => (
                    <tr
                      key={report.id}
                      onClick={() => navigate(`/admin/laporan/${report.id}`)}
                      className="border-b border-outline-variant/10 hover:bg-surface-container-low/50 transition-colors cursor-pointer group"
                    >
                      <td className="py-4 px-4 font-bold font-mono text-primary text-xs">{report.id}</td>
                      <td className="py-4 px-4 font-semibold text-on-surface">{report.pelaporName}</td>
                      <td className="py-4 px-4 text-on-surface-variant text-xs font-bold uppercase">
                        {report.kategoriLabel}
                      </td>
                      <td className="py-4 px-4 font-medium text-on-surface group-hover:text-primary transition-colors max-w-xs truncate">
                        {report.judul}
                      </td>
                      <td className="py-4 px-4 text-on-surface-variant text-xs">
                        {new Date(report.tanggal).toLocaleDateString("id-ID", {
                          day: "numeric",
                          month: "long",
                          year: "numeric",
                        })}
                      </td>
                      <td className="py-4 px-4 text-right">
                        <StatusBadge status={report.status} />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards View */}
            <div className="block md:hidden divide-y divide-outline-variant/10">
              {processedReports.map((report) => (
                <div
                  key={report.id}
                  onClick={() => navigate(`/admin/laporan/${report.id}`)}
                  className="p-4 hover:bg-surface-container-low/30 active:bg-surface-container-low transition-colors cursor-pointer space-y-2"
                >
                  <div className="flex justify-between items-start">
                    <span className="font-bold font-mono text-primary text-xs">{report.id}</span>
                    <StatusBadge status={report.status} />
                  </div>
                  
                  <h4 className="font-bold text-on-surface line-clamp-1">{report.judul}</h4>
                  
                  <div className="flex justify-between items-center text-xs text-on-surface-variant">
                    <span>Pelapor: <strong className="font-semibold text-on-surface">{report.pelaporName}</strong></span>
                    <span>{formatRelativeTime(report.tanggal)}</span>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </section>
    </div>
  );
};

export default ManajemenLaporanPage;
