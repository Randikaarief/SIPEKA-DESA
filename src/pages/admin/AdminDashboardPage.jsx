import React, { useMemo } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useLaporan } from "../../context/LaporanContext";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";
import StatusBadge from "../../components/ui/StatusBadge";
import { formatRelativeTime } from "../../components/ui/ReportCard";

const COLORS = ["#006194", "#006c49", "#825100", "#ba1a1a", "#707881"];

const AdminDashboardPage = () => {
  const { laporan } = useLaporan();
  const navigate = useNavigate();

  // Hitung jumlah laporan berdasarkan status
  const stats = useMemo(() => {
    const total = laporan.length;
    const menunggu = laporan.filter((l) => l.status === "menunggu").length;
    const diproses = laporan.filter((l) => l.status === "diproses").length;
    const selesai = laporan.filter((l) => l.status === "selesai").length;
    const persentaseSelesai = total > 0 ? Math.round((selesai / total) * 100) : 0;

    return { total, menunggu, diproses, selesai, persentaseSelesai };
  }, [laporan]);

  // Siapkan data untuk grafik distribusi Kategori
  const categoryChartData = useMemo(() => {
    const counts = {};
    laporan.forEach((l) => {
      const label = l.kategoriLabel || "Lainnya";
      counts[label] = (counts[label] || 0) + 1;
    });

    return Object.keys(counts).map((key) => ({
      name: key,
      value: counts[key],
    }));
  }, [laporan]);

  // Siapkan data untuk grafik Status bulanan (mock data bulan + actual)
  const monthlyChartData = [
    { name: "Juni", Selesai: 4, Diproses: 2, Menunggu: 0 },
    { name: "Juli", Selesai: 7, Diproses: 3, Menunggu: 1 },
    {
      name: "Agustus",
      Selesai: stats.selesai,
      Diproses: stats.diproses,
      Menunggu: stats.menunggu,
    },
  ];

  // Ambil 4 laporan terbaru untuk daftar cepat
  const recentReports = useMemo(() => {
    return [...laporan]
      .sort((a, b) => new Date(b.tanggal) - new Date(a.tanggal))
      .slice(0, 4);
  }, [laporan]);

  return (
    <div className="space-y-6 animate-slide-up">
      {/* Title */}
      <div>
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-[24px] md:text-[32px] text-primary mb-xs font-bold font-sans">
          Command Center Admin Desa
        </h2>
        <p className="font-body-md text-sm md:text-base text-on-surface-variant">
          Pusat visualisasi data, pengawasan laporan warga, dan statistik pelayanan infrastruktur desa.
        </p>
      </div>

      {/* Stats Cards */}
      <section className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-surface-container-lowest border border-outline-variant/20 p-4 rounded-xl shadow-sm">
          <div className="flex justify-between items-center text-on-surface-variant mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Total Laporan</span>
            <span className="material-symbols-outlined text-primary text-[20px]">assignment</span>
          </div>
          <p className="text-[28px] font-bold text-on-surface leading-none">{stats.total}</p>
          <span className="text-[10px] text-on-surface-variant font-medium block mt-2">Seluruh Laporan Warga</span>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant/20 p-4 rounded-xl shadow-sm border-l-4 border-l-amber-500">
          <div className="flex justify-between items-center text-on-surface-variant mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Menunggu</span>
            <span className="material-symbols-outlined text-amber-500 text-[20px]">pending_actions</span>
          </div>
          <p className="text-[28px] font-bold text-amber-600 leading-none">{stats.menunggu}</p>
          <span className="text-[10px] text-on-surface-variant font-medium block mt-2">Butuh Verifikasi Segera</span>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant/20 p-4 rounded-xl shadow-sm border-l-4 border-l-tertiary">
          <div className="flex justify-between items-center text-on-surface-variant mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">Diproses</span>
            <span className="material-symbols-outlined text-tertiary text-[20px]">engineering</span>
          </div>
          <p className="text-[28px] font-bold text-tertiary leading-none">{stats.diproses}</p>
          <span className="text-[10px] text-on-surface-variant font-medium block mt-2">Tindakan Lapangan Aktif</span>
        </div>

        <div className="bg-surface-container-lowest border border-outline-variant/20 p-4 rounded-xl shadow-sm border-l-4 border-l-secondary">
          <div className="flex justify-between items-center text-on-surface-variant mb-2">
            <span className="text-xs font-bold uppercase tracking-wider">% Selesai</span>
            <span className="material-symbols-outlined text-secondary text-[20px]">check_circle</span>
          </div>
          <p className="text-[28px] font-bold text-secondary leading-none">{stats.persentaseSelesai}%</p>
          <span className="text-[10px] text-on-surface-variant font-medium block mt-2">{stats.selesai} Laporan Teratasi</span>
        </div>
      </section>

      {/* Charts Grid */}
      <section className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* BarChart Monthly */}
        <div className="bg-surface-container-lowest border border-outline-variant/20 p-4 rounded-xl shadow-sm lg:col-span-2 space-y-4">
          <h4 className="font-bold text-on-surface text-sm uppercase tracking-wider text-primary">
            Perkembangan Laporan Bulanan
          </h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={monthlyChartData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" stroke="#707881" fontSize={12} />
                <YAxis stroke="#707881" fontSize={12} allowDecimals={false} />
                <Tooltip />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                <Bar dataKey="Selesai" fill="#006c49" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Diproses" fill="#825100" radius={[4, 4, 0, 0]} />
                <Bar dataKey="Menunggu" fill="#ba1a1a" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* PieChart Category */}
        <div className="bg-surface-container-lowest border border-outline-variant/20 p-4 rounded-xl shadow-sm flex flex-col justify-between">
          <h4 className="font-bold text-on-surface text-sm uppercase tracking-wider text-primary mb-3">
            Distribusi Kategori Masalah
          </h4>
          <div className="h-48 relative flex items-center justify-center">
            {categoryChartData.length === 0 ? (
              <span className="text-xs text-on-surface-variant italic">Belum ada data kategori</span>
            ) : (
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={categoryChartData}
                    cx="50%"
                    cy="50%"
                    innerRadius={50}
                    outerRadius={70}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {categoryChartData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip formatter={(value) => [`${value} Laporan`, "Jumlah"]} />
                </PieChart>
              </ResponsiveContainer>
            )}
          </div>
          
          <div className="mt-4 space-y-1.5 text-xs text-on-surface-variant">
            {categoryChartData.map((entry, index) => (
              <div key={entry.name} className="flex justify-between items-center">
                <span className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full inline-block" style={{ backgroundColor: COLORS[index % COLORS.length] }}></span>
                  {entry.name}
                </span>
                <span className="font-bold text-on-surface">{entry.value}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Recent Activity Table List */}
      <section className="bg-surface-container-lowest border border-outline-variant/20 rounded-xl p-4 md:p-6 shadow-sm">
        <div className="flex justify-between items-center mb-4 border-b border-outline-variant/20 pb-3">
          <h4 className="font-bold text-on-surface text-[16px] md:text-[18px]">
            Keluhan Masuk Terbaru
          </h4>
          <Link to="/admin/laporan" className="font-label-md text-sm text-primary hover:underline font-bold">
            Kelola Semua
          </Link>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm text-on-surface">
            <thead>
              <tr className="border-b border-outline-variant/30 text-on-surface-variant text-[11px] font-bold uppercase tracking-wider">
                <th className="py-3 px-2">ID</th>
                <th className="py-3 px-2">Pelapor</th>
                <th className="py-3 px-2">Kategori</th>
                <th className="py-3 px-2">Judul Laporan</th>
                <th className="py-3 px-2">Tanggal</th>
                <th className="py-3 px-2 text-right">Status</th>
              </tr>
            </thead>
            <tbody>
              {recentReports.map((report) => (
                <tr
                  key={report.id}
                  onClick={() => navigate(`/admin/laporan/${report.id}`)}
                  className="border-b border-outline-variant/10 hover:bg-surface-container-lowest transition-colors cursor-pointer group"
                >
                  <td className="py-3 px-2 font-bold font-mono text-primary text-xs">{report.id}</td>
                  <td className="py-3 px-2 font-medium">{report.pelaporName}</td>
                  <td className="py-3 px-2 text-on-surface-variant text-xs font-semibold uppercase">{report.kategori}</td>
                  <td className="py-3 px-2 font-semibold line-clamp-1 max-w-xs group-hover:text-primary transition-colors">{report.judul}</td>
                  <td className="py-3 px-2 text-on-surface-variant text-xs">{formatRelativeTime(report.tanggal)}</td>
                  <td className="py-3 px-2 text-right">
                    <StatusBadge status={report.status} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  );
};

export default AdminDashboardPage;
