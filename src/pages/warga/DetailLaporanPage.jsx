import React from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useLaporan } from "../../context/LaporanContext";
import StatusBadge from "../../components/ui/StatusBadge";
import StepperTimeline from "../../components/ui/StepperTimeline";
import MapPicker from "../../components/ui/MapPicker";

const DetailLaporanPage = () => {
  const { id } = useParams();
  const { laporan } = useLaporan();
  const navigate = useNavigate();

  const report = laporan.find((l) => l.id === id);

  if (!report) {
    return (
      <div className="text-center py-12 animate-slide-up">
        <span className="material-symbols-outlined text-[64px] text-error mb-4">warning</span>
        <h3 className="text-xl font-bold text-on-surface">Laporan Tidak Ditemukan</h3>
        <p className="text-sm text-on-surface-variant mt-2 mb-6">
          Maaf, data laporan dengan ID {id} tidak dapat ditemukan atau telah dihapus.
        </p>
        <Link to="/laporan" className="px-6 py-2.5 bg-primary text-on-primary rounded-xl font-bold">
          Kembali ke Riwayat
        </Link>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-slide-up">
      {/* Header & Back Button */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-outline-variant/20">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="w-10 h-10 flex items-center justify-center rounded-full hover:bg-surface-container-low transition-colors border border-outline-variant/30 text-on-surface"
          >
            <span className="material-symbols-outlined text-[20px]">arrow_back</span>
          </button>
          <div>
            <div className="flex items-center gap-2">
              <span className="font-bold text-primary font-mono text-[18px]">{report.id}</span>
              <StatusBadge status={report.status} />
            </div>
            <h2 className="font-headline-md text-[20px] md:text-[24px] font-bold text-on-background mt-1 leading-tight">
              {report.judul}
            </h2>
          </div>
        </div>
        
        <span className="text-xs text-on-surface-variant font-medium bg-surface-container px-3 py-1.5 rounded-lg border border-outline-variant/20 self-start md:self-auto">
          Kategori: <strong>{report.kategoriLabel}</strong>
        </span>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Details, Photo, Map */}
        <div className="lg:col-span-2 space-y-6">
          {/* Photo Bukti */}
          <div className="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/20 shadow-sm">
            <h4 className="font-bold text-on-surface text-sm mb-3 uppercase tracking-wider text-primary">
              Bukti Foto Kejadian
            </h4>
            <div className="rounded-lg overflow-hidden bg-surface-container border border-outline-variant/30 aspect-video max-h-[360px]">
              <img
                className="w-full h-full object-cover"
                alt="Foto Laporan"
                src={report.foto}
              />
            </div>
          </div>

          {/* Deskripsi */}
          <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/20 shadow-sm space-y-3">
            <h4 className="font-bold text-on-surface text-sm uppercase tracking-wider text-primary">
              Deskripsi Masalah
            </h4>
            <p className="text-on-surface-variant text-sm md:text-base leading-relaxed whitespace-pre-line font-medium">
              {report.deskripsi}
            </p>
          </div>

          {/* Map Lokasi */}
          <div className="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/20 shadow-sm">
            <h4 className="font-bold text-on-surface text-sm mb-3 uppercase tracking-wider text-primary">
              Peta Lokasi Kejadian
            </h4>
            <MapPicker lat={report.lat} lng={report.lng} readonly={true} height="240px" />
          </div>
        </div>

        {/* Right Column: Timeline Tracking */}
        <div className="space-y-6">
          <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/20 shadow-sm">
            <h4 className="font-bold text-on-surface text-sm mb-4 uppercase tracking-wider text-primary border-b border-outline-variant/20 pb-2">
              Progres Laporan
            </h4>
            <StepperTimeline
              status={report.status}
              tanggal={report.tanggal}
              updatedAt={report.updatedAt}
              tanggapan={report.tanggapanAdmin}
              fotoPerbaikan={report.fotoPerbaikan}
            />
          </div>

          {/* Quick Info Box */}
          <div className="bg-primary/5 border border-primary/20 rounded-xl p-4 text-xs space-y-2 text-on-surface-variant">
            <h5 className="font-bold text-primary text-[11px] uppercase tracking-wider">Detail Pelapor</h5>
            <p>Nama: <strong className="text-on-surface font-semibold">{report.pelaporName}</strong></p>
            <p>NIK: <strong className="text-on-surface font-semibold">{report.pelaporNik.replace(/^(\d{4})\d+(\d{4})$/, "$1********$2")}</strong></p>
            <p>Dikirim: <strong className="text-on-surface font-semibold">{new Date(report.tanggal).toLocaleString("id-ID")}</strong></p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailLaporanPage;
