import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useLaporan } from "../../context/LaporanContext";
import ReportCard from "../../components/ui/ReportCard";

const DashboardPage = () => {
  const { user } = useAuth();
  const { laporan } = useLaporan();
  const navigate = useNavigate();

  // State untuk quick links modal
  const [activeModal, setActiveModal] = useState(null);

  // Filter laporan milik warga yang login saja
  const citizenReports = laporan.filter((l) => l.pelaporNik === user?.nik);

  const handleCloseModal = () => setActiveModal(null);

  return (
    <div className="space-y-6 md:space-y-8 animate-slide-up">
      {/* Featured CTA Section */}
      <section className="bg-primary text-on-primary rounded-xl p-6 shadow-lg relative overflow-hidden">
        <div className="absolute -right-10 -top-10 w-40 h-40 bg-white opacity-10 rounded-full blur-2xl"></div>
        <div className="relative z-10">
          <h2 className="font-headline-lg-mobile md:font-headline-lg text-[22px] md:text-[28px] mb-2 font-bold">
            Ada yang ingin dilaporkan?
          </h2>
          <p className="font-body-md text-sm md:text-base text-primary-fixed-dim mb-6 max-w-md">
            Laporkan masalah infrastruktur atau layanan publik desa dengan mudah dan pantau perkembangannya secara langsung.
          </p>
          <button
            onClick={() => navigate("/laporan/baru")}
            className="flex items-center justify-center w-full md:w-auto gap-2 bg-on-primary text-primary font-label-md text-sm py-3 px-6 rounded-lg font-semibold hover:bg-surface-container-low transition-colors shadow-sm min-h-[48px] active:scale-[0.98]"
          >
            <span className="material-symbols-outlined text-[20px]">add_circle</span>
            Buat Pengaduan Baru
          </button>
        </div>
      </section>

      {/* Report Tracking Section */}
      <section>
        <div className="flex justify-between items-center mb-4">
          <h3 className="font-headline-md text-[18px] md:text-[22px] font-bold text-on-background">
            Laporan Terkini Anda
          </h3>
          {citizenReports.length > 0 && (
            <Link className="font-label-md text-sm text-primary hover:underline font-semibold" to="/laporan">
              Lihat Semua
            </Link>
          )}
        </div>

        {citizenReports.length === 0 ? (
          <div className="bg-surface-container-lowest rounded-xl p-8 text-center border border-outline-variant/30">
            <span className="material-symbols-outlined text-[48px] text-outline-variant mb-2">assignment_late</span>
            <p className="font-bold text-on-surface">Belum Ada Laporan</p>
            <p className="text-xs text-on-surface-variant max-w-xs mx-auto mt-1">
              Anda belum mengirimkan laporan keluhan. Jika menemui masalah di lingkungan desa, silakan laporkan.
            </p>
          </div>
        ) : (
          <div className="flex gap-4 overflow-x-auto hide-scrollbar pb-4 snap-x">
            {citizenReports.map((item) => (
              <div key={item.id} className="snap-center shrink-0 w-[290px] md:w-[320px]">
                <ReportCard report={item} />
              </div>
            ))}
          </div>
        )}
      </section>

      {/* Quick Links (Bento Style) */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <Link
          to="/laporan"
          className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/30 flex flex-col items-center justify-center gap-3 hover:bg-surface-container-low transition-colors min-h-[100px]"
        >
          <div className="w-12 h-12 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              history
            </span>
          </div>
          <span className="font-label-md text-sm font-semibold text-on-background text-center">Riwayat Laporan</span>
        </Link>

        <button
          onClick={() => setActiveModal("panduan")}
          className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/30 flex flex-col items-center justify-center gap-3 hover:bg-surface-container-low transition-colors min-h-[100px]"
        >
          <div className="w-12 h-12 rounded-full bg-secondary-container text-on-secondary-container flex items-center justify-center">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              menu_book
            </span>
          </div>
          <span className="font-label-md text-sm font-semibold text-on-background text-center">Panduan Layanan</span>
        </button>

        <button
          onClick={() => setActiveModal("forum")}
          className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/30 flex flex-col items-center justify-center gap-3 hover:bg-surface-container-low transition-colors min-h-[100px]"
        >
          <div className="w-12 h-12 rounded-full bg-tertiary-container text-on-tertiary-container flex items-center justify-center">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              forum
            </span>
          </div>
          <span className="font-label-md text-sm font-semibold text-on-background text-center">Forum Desa</span>
        </button>

        <button
          onClick={() => setActiveModal("darurat")}
          className="bg-surface-container-lowest p-4 rounded-xl shadow-sm border border-outline-variant/30 flex flex-col items-center justify-center gap-3 hover:bg-surface-container-low transition-colors min-h-[100px]"
        >
          <div className="w-12 h-12 rounded-full bg-error-container text-on-error-container flex items-center justify-center">
            <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>
              emergency
            </span>
          </div>
          <span className="font-label-md text-sm font-semibold text-on-background text-center">Darurat</span>
        </button>
      </section>

      {/* Dynamic Popups for simulated Quick Links */}
      {activeModal && (
        <div className="fixed inset-0 bg-on-background/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl max-w-md w-full p-6 shadow-2xl animate-slide-up">
            <div className="flex justify-between items-start mb-4">
              <h4 className="text-lg font-bold text-on-surface">
                {activeModal === "panduan" && "📖 Panduan Layanan SIPEKA"}
                {activeModal === "forum" && "💬 Forum Warga Desa"}
                {activeModal === "darurat" && "🚨 Kontak Darurat Desa"}
              </h4>
              <button onClick={handleCloseModal} className="text-on-surface-variant hover:text-on-surface">
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <div className="space-y-3 text-sm text-on-surface-variant leading-relaxed">
              {activeModal === "panduan" && (
                <>
                  <p>Cara melapor masalah di SIPEKA DESA:</p>
                  <ol className="list-decimal pl-4 space-y-1">
                    <li>Tekan tombol <strong>Buat Pengaduan Baru</strong> di beranda.</li>
                    <li>Pilih kategori keluhan yang sesuai (jalan, air, sampah, dsb).</li>
                    <li>Tulis judul singkat & deskripsi kejadian dengan detail.</li>
                    <li>Unggah foto bukti dengan menekan kotak kamera.</li>
                    <li>Tentukan koordinat lokasi di peta Leaflet secara presisi.</li>
                    <li>Kirim laporan dan pantau proses verifikasinya secara real-time.</li>
                  </ol>
                </>
              )}

              {activeModal === "forum" && (
                <>
                  <p>Forum Warga Desa saat ini sedang dalam proses integrasi.</p>
                  <p>Fitur ini nantinya memungkinkan antar-warga saling berdiskusi, memberikan suara pada pengaduan yang mendesak, dan merencanakan kerja bakti di lingkungan RT/RW secara terpadu.</p>
                </>
              )}

              {activeModal === "darurat" && (
                <div className="space-y-3.5">
                  <p>Hubungi nomor berikut untuk keadaan darurat segera:</p>
                  <div className="grid grid-cols-2 gap-2 text-xs font-semibold">
                    <div className="bg-surface p-2.5 rounded border border-outline-variant/30">
                      <p className="text-on-surface-variant">Kepala Desa</p>
                      <p className="text-primary text-sm mt-0.5">0812-9988-1122</p>
                    </div>
                    <div className="bg-surface p-2.5 rounded border border-outline-variant/30">
                      <p className="text-on-surface-variant">Babinsa / Bhabinkamtibmas</p>
                      <p className="text-primary text-sm mt-0.5">0852-1122-3344</p>
                    </div>
                    <div className="bg-surface p-2.5 rounded border border-outline-variant/30">
                      <p className="text-on-surface-variant">Pos Pemadam Kebakaran</p>
                      <p className="text-primary text-sm mt-0.5">0877-2233-4455</p>
                    </div>
                    <div className="bg-surface p-2.5 rounded border border-outline-variant/30">
                      <p className="text-on-surface-variant">Ambulans Desa</p>
                      <p className="text-primary text-sm mt-0.5">0811-3344-5566</p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <button
              onClick={handleCloseModal}
              className="mt-6 w-full py-2.5 bg-primary text-on-primary rounded-xl font-bold hover:bg-primary/95 transition-all"
            >
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default DashboardPage;
