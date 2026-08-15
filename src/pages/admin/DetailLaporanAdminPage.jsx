import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import { useLaporan } from "../../context/LaporanContext";
import { useToast } from "../../context/ToastContext";
import StatusBadge from "../../components/ui/StatusBadge";
import StepperTimeline from "../../components/ui/StepperTimeline";
import MapPicker from "../../components/ui/MapPicker";

const DetailLaporanAdminPage = () => {
  const { id } = useParams();
  const { laporan, updateStatus } = useLaporan();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const report = laporan.find((l) => l.id === id);

  // Action Panel states
  const [selectedStatus, setSelectedStatus] = useState("");
  const [tanggapan, setTanggapan] = useState("");
  const [fotoSelesai, setFotoSelesai] = useState(null);
  const [fotoSelesaiPreview, setFotoSelesaiPreview] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    if (report) {
      setSelectedStatus(report.status);
      setTanggapan(report.tanggapanAdmin || "");
      if (report.fotoPerbaikan) {
        setFotoSelesaiPreview(report.fotoPerbaikan);
        setFotoSelesai(report.fotoPerbaikan);
      }
    }
  }, [report]);

  if (!report) {
    return (
      <div className="text-center py-12 animate-slide-up">
        <span className="material-symbols-outlined text-[64px] text-error mb-4">warning</span>
        <h3 className="text-xl font-bold text-on-surface">Laporan Tidak Ditemukan</h3>
        <p className="text-sm text-on-surface-variant mt-2 mb-6">
          Maaf, data laporan dengan ID {id} tidak dapat ditemukan.
        </p>
        <Link to="/admin/laporan" className="px-6 py-2.5 bg-primary text-on-primary rounded-xl font-bold">
          Kembali ke Daftar Laporan
        </Link>
      </div>
    );
  }

  const handleFotoPerbaikanChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast("Ukuran file maksimal 5MB.", "error");
        return;
      }

      const reader = new FileReader();
      reader.onloadend = () => {
        setFotoSelesaiPreview(reader.result);
        setFotoSelesai(reader.result); // Base64
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveChanges = (e) => {
    e.preventDefault();
    if (selectedStatus === "selesai" && !fotoSelesai) {
      showToast("Foto bukti perbaikan wajib diunggah untuk status Selesai!", "error");
      return;
    }
    if (!tanggapan.trim()) {
      showToast("Catatan/tanggapan dari perangkat desa wajib diisi!", "error");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      updateStatus(report.id, selectedStatus, tanggapan, fotoSelesai);
      setIsSubmitting(false);
      showToast(`Laporan ${report.id} berhasil diperbarui menjadi: ${selectedStatus.toUpperCase()}`, "success");
    }, 800);
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 animate-slide-up">
      {/* Header & Back */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-4 border-b border-outline-variant/20">
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate("/admin/laporan")}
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

        <div className="flex gap-2">
          <span className="text-xs text-on-surface-variant font-medium bg-surface-container px-3 py-1.5 rounded-lg border border-outline-variant/20">
            Pelapor: <strong>{report.pelaporName}</strong>
          </span>
          <span className="text-xs text-on-surface-variant font-medium bg-surface-container px-3 py-1.5 rounded-lg border border-outline-variant/20">
            NIK: <strong>{report.pelaporNik}</strong>
          </span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Left Column: Warga Info, Photo, Map (8 cols) */}
        <div className="lg:col-span-7 space-y-6">
          {/* Foto Pengaduan */}
          <div className="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/20 shadow-sm">
            <h4 className="font-bold text-on-surface text-sm mb-3 uppercase tracking-wider text-primary">
              Foto Keluhan Warga
            </h4>
            <div className="rounded-lg overflow-hidden bg-surface-container border border-outline-variant/30 aspect-video max-h-[300px]">
              <img
                className="w-full h-full object-cover"
                alt="Foto Keluhan"
                src={report.foto}
              />
            </div>
          </div>

          {/* Deskripsi */}
          <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/20 shadow-sm space-y-2">
            <h4 className="font-bold text-on-surface text-sm uppercase tracking-wider text-primary">
              Isi Pengaduan
            </h4>
            <p className="text-on-surface-variant text-sm leading-relaxed whitespace-pre-line font-medium">
              {report.deskripsi}
            </p>
          </div>

          {/* Map Lokasi */}
          <div className="bg-surface-container-lowest rounded-xl p-4 border border-outline-variant/20 shadow-sm">
            <h4 className="font-bold text-on-surface text-sm mb-3 uppercase tracking-wider text-primary">
              Titik Koordinat Peta
            </h4>
            <MapPicker lat={report.lat} lng={report.lng} readonly={true} height="240px" />
          </div>
        </div>

        {/* Right Column: Admin Actions & Stepper (5 cols) */}
        <div className="lg:col-span-5 space-y-6">
          {/* Action Form Panel */}
          <div className="bg-surface-container-lowest rounded-xl p-6 border border-primary/20 shadow-md">
            <h4 className="font-bold text-primary text-sm mb-4 uppercase tracking-wider border-b border-outline-variant/20 pb-2">
              🛠️ Tindak Lanjut Perangkat Desa
            </h4>

            <form onSubmit={handleSaveChanges} className="space-y-4">
              {/* Select Status */}
              <div>
                <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1.5" htmlFor="status-select">
                  Ubah Status Pengaduan
                </label>
                <div className="relative">
                  <select
                    id="status-select"
                    value={selectedStatus}
                    onChange={(e) => setSelectedStatus(e.target.value)}
                    className="w-full h-11 px-3 appearance-none bg-surface-container-low border border-outline-variant text-on-surface rounded-lg focus:outline-none focus:border-primary text-sm font-semibold"
                  >
                    <option value="menunggu">Menunggu Verifikasi</option>
                    <option value="diproses">Diproses (Kerja Lapangan)</option>
                    <option value="selesai">Selesai (Teratasi)</option>
                    <option value="ditolak">Ditolak</option>
                  </select>
                  <span className="material-symbols-outlined absolute right-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none text-[20px]">
                    expand_more
                  </span>
                </div>
              </div>

              {/* Tanggapan Textarea */}
              <div>
                <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1.5" htmlFor="tanggapan-txt">
                  Catatan / Tanggapan Desa
                </label>
                <textarea
                  id="tanggapan-txt"
                  value={tanggapan}
                  onChange={(e) => setTanggapan(e.target.value)}
                  className="w-full p-3 bg-surface-container-low border border-outline-variant text-on-surface rounded-lg focus:outline-none focus:border-primary text-sm h-28 resize-none leading-relaxed"
                  placeholder="Ketik progres, instruksi perbaikan, koordinasi warga, atau alasan penolakan..."
                  rows={3}
                ></textarea>
              </div>

              {/* Bukti Foto Perbaikan (Only for status === selesai) */}
              {selectedStatus === "selesai" && (
                <div className="animate-slide-up border-t border-outline-variant/20 pt-4">
                  <label className="block text-xs font-bold text-on-surface uppercase tracking-wider mb-1.5">
                    Bukti Hasil Perbaikan <span className="text-error font-bold">*</span>
                  </label>
                  
                  <label className="file-upload-label block w-full" htmlFor="foto-selesai-upload">
                    {fotoSelesaiPreview ? (
                      <div className="relative border border-dashed border-primary bg-surface-container-low rounded-lg p-1 h-32 flex items-center justify-center overflow-hidden group">
                        <img className="w-full h-full object-contain rounded" alt="Bukti Selesai" src={fotoSelesaiPreview} />
                        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 flex items-center justify-center text-white text-[11px] font-bold transition-opacity">
                          Ganti Foto Bukti
                        </div>
                      </div>
                    ) : (
                      <div className="border-2 border-dashed border-outline-variant hover:border-primary bg-surface-container-low rounded-lg p-4 flex flex-col items-center justify-center text-center transition-colors h-32">
                        <span className="material-symbols-outlined text-[24px] text-primary mb-1">add_a_photo</span>
                        <p className="text-[11px] text-primary font-semibold">Unggah Foto Hasil Perbaikan</p>
                        <p className="text-[10px] text-on-surface-variant mt-0.5">Maks. 5MB</p>
                      </div>
                    )}
                  </label>
                  <input
                    accept="image/*"
                    id="foto-selesai-upload"
                    type="file"
                    onChange={handleFotoPerbaikanChange}
                  />
                </div>
              )}

              {/* Submit Button */}
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 bg-primary text-on-primary rounded-lg font-semibold text-sm shadow hover:bg-primary/95 transition-all active:scale-[0.98] flex items-center justify-center gap-1.5"
              >
                <span className="material-symbols-outlined text-[18px]">save</span>
                {isSubmitting ? "Menyimpan..." : "Simpan Perubahan"}
              </button>
            </form>
          </div>

          {/* Stepper Progres Preview */}
          <div className="bg-surface-container-lowest rounded-xl p-6 border border-outline-variant/20 shadow-sm">
            <h4 className="font-bold text-on-surface text-sm mb-4 uppercase tracking-wider text-primary border-b border-outline-variant/20 pb-2">
              Pratinjau Alur Progres
            </h4>
            <StepperTimeline
              status={report.status}
              tanggal={report.tanggal}
              updatedAt={report.updatedAt}
              tanggapan={report.tanggapanAdmin}
              fotoPerbaikan={report.fotoPerbaikan}
            />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DetailLaporanAdminPage;
