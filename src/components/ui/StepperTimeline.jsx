import React from "react";
import { formatRelativeTime } from "./ReportCard";

const StepperTimeline = ({ status, tanggal, updatedAt, tanggapan, fotoPerbaikan }) => {
  const isDitolak = status === "ditolak";
  const isDiproses = status === "diproses" || status === "selesai";
  const isSelesai = status === "selesai";

  return (
    <div className="space-y-6 relative before:absolute before:left-[17px] before:top-2 before:bottom-2 before:w-[2px] before:bg-outline-variant/30">
      {/* Step 1: Laporan Dikirim */}
      <div className="relative flex gap-4 items-start">
        <div className="w-9 h-9 rounded-full bg-primary text-on-primary flex items-center justify-center z-10 shrink-0 shadow-sm">
          <span className="material-symbols-outlined text-[18px]">publish</span>
        </div>
        <div className="pt-1">
          <h5 className="font-semibold text-on-background text-sm md:text-base">Laporan Dikirim</h5>
          <p className="text-xs text-on-surface-variant mt-0.5">Laporan berhasil diterima sistem SIPEKA DESA.</p>
          <span className="inline-block mt-2 text-[12px] bg-surface-container-low px-2 py-0.5 rounded text-outline-variant font-medium">
            {new Date(tanggal).toLocaleDateString("id-ID", {
              day: "numeric",
              month: "long",
              year: "numeric",
              hour: "2-digit",
              minute: "2-digit"
            })}
          </span>
        </div>
      </div>

      {/* Step 2: Proses Verifikasi & Tindak Lanjut */}
      {!isDitolak ? (
        <div className="relative flex gap-4 items-start">
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center z-10 shrink-0 shadow-sm transition-colors duration-350 ${
              isDiproses
                ? "bg-tertiary-container text-on-tertiary-container"
                : "bg-surface-container-high text-outline"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">engineering</span>
          </div>
          <div className="pt-1">
            <h5 className={`font-semibold text-sm md:text-base ${isDiproses ? "text-on-background" : "text-outline"}`}>
              Diproses oleh Desa
            </h5>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Laporan telah diverifikasi oleh perangkat desa dan tim teknisi diterjunkan ke lokasi.
            </p>
            {isDiproses && tanggapan && (
              <div className="mt-3 bg-tertiary-fixed/30 border border-tertiary-fixed-dim/20 rounded-lg p-3 max-w-md animate-slide-up">
                <span className="text-[11px] font-bold text-tertiary uppercase tracking-wider block mb-1">Catatan Admin:</span>
                <p className="text-xs text-on-tertiary-fixed-variant leading-relaxed font-medium">{tanggapan}</p>
                {updatedAt && (
                  <span className="text-[10px] text-outline block mt-2">
                    Diperbarui {formatRelativeTime(updatedAt)}
                  </span>
                )}
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="relative flex gap-4 items-start">
          <div className="w-9 h-9 rounded-full bg-error-container text-on-error-container flex items-center justify-center z-10 shrink-0 shadow-sm">
            <span className="material-symbols-outlined text-[18px]">cancel</span>
          </div>
          <div className="pt-1">
            <h5 className="font-semibold text-error text-sm md:text-base">Laporan Ditolak</h5>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Mohon maaf, laporan tidak dapat ditindaklanjuti karena ketidaksesuaian data atau bukan wewenang desa.
            </p>
            {tanggapan && (
              <div className="mt-3 bg-error-container/40 border border-error-container rounded-lg p-3 max-w-md">
                <span className="text-[11px] font-bold text-error uppercase tracking-wider block mb-1">Alasan Penolakan:</span>
                <p className="text-xs text-on-error-container leading-relaxed font-medium">{tanggapan}</p>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Step 3: Laporan Selesai */}
      {!isDitolak && (
        <div className="relative flex gap-4 items-start">
          <div
            className={`w-9 h-9 rounded-full flex items-center justify-center z-10 shrink-0 shadow-sm transition-colors duration-350 ${
              isSelesai
                ? "bg-secondary text-on-secondary"
                : "bg-surface-container-high text-outline"
            }`}
          >
            <span className="material-symbols-outlined text-[18px]">check_circle</span>
          </div>
          <div className="pt-1">
            <h5 className={`font-semibold text-sm md:text-base ${isSelesai ? "text-on-background" : "text-outline"}`}>
              Selesai / Teratasi
            </h5>
            <p className="text-xs text-on-surface-variant mt-0.5">
              Pekerjaan perbaikan telah rampung dan masalah dinyatakan selesai.
            </p>
            {isSelesai && (
              <div className="mt-3 bg-secondary-container/20 border border-secondary-container rounded-lg p-3 max-w-md animate-slide-up">
                <span className="text-[11px] font-bold text-secondary uppercase tracking-wider block mb-1">Bukti Perbaikan:</span>
                {fotoPerbaikan ? (
                  <div className="mt-2 rounded-lg overflow-hidden border border-outline-variant/30 aspect-video w-full max-h-48 bg-surface-container">
                    <img className="w-full h-full object-cover" alt="Bukti Selesai" src={fotoPerbaikan} />
                  </div>
                ) : (
                  <p className="text-xs text-on-secondary-container leading-relaxed italic mt-1">Perbaikan selesai dikerjakan.</p>
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default StepperTimeline;
