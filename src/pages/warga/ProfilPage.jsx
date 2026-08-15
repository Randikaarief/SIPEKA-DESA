import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useLaporan } from "../../context/LaporanContext";
import { useToast } from "../../context/ToastContext";

const ProfilPage = () => {
  const { user, logout } = useAuth();
  const { laporan } = useLaporan();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const [showPasswordModal, setShowPasswordModal] = useState(false);
  const [oldPassword, setOldPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");

  const handleLogout = () => {
    logout();
    showToast("Anda telah berhasil keluar.", "success");
    navigate("/login");
  };

  const handlePasswordSubmit = (e) => {
    e.preventDefault();
    if (!oldPassword || !newPassword) {
      showToast("Semua field wajib diisi!", "error");
      return;
    }
    
    // Simulate password change
    showToast("Kata sandi berhasil diubah!", "success");
    setShowPasswordModal(false);
    setOldPassword("");
    setNewPassword("");
  };

  // Hitung statistik laporan untuk warga
  const citizenReports = laporan.filter((l) => l.pelaporNik === user?.nik);
  const totalReports = citizenReports.length;
  const selesaiReports = citizenReports.filter((l) => l.status === "selesai").length;
  const prosesReports = citizenReports.filter((l) => l.status === "diproses").length;
  const menungguReports = citizenReports.filter((l) => l.status === "menunggu").length;

  return (
    <div className="max-w-xl mx-auto space-y-6 animate-slide-up">
      {/* Profile Info Header */}
      <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-xl p-6 shadow-sm text-center relative overflow-hidden">
        <div className="absolute top-0 left-0 w-full h-24 bg-primary z-0"></div>
        
        <div className="relative z-10 flex flex-col items-center mt-6">
          <div className="w-24 h-24 rounded-full overflow-hidden border-4 border-surface shadow-md">
            <img
              className="w-full h-full object-cover"
              alt={user?.nama}
              src={user?.avatar || "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=120&auto=format&fit=crop&q=60"}
            />
          </div>
          <h3 className="font-headline-md text-xl font-bold mt-4 text-on-surface">{user?.nama}</h3>
          <span className="inline-block mt-1 text-xs font-bold text-primary uppercase tracking-wider bg-primary-container px-3 py-1 rounded-full">
            {user?.role === "admin" ? "Perangkat Desa / Admin" : "Warga Masyarakat"}
          </span>
        </div>

        {/* Detailed Fields */}
        <div className="mt-8 border-t border-outline-variant/20 pt-6 text-left space-y-4 text-sm text-on-surface">
          <div className="flex justify-between items-center py-2 border-b border-outline-variant/10">
            <span className="text-on-surface-variant font-medium">Nomor Induk Kependudukan (NIK)</span>
            <span className="font-mono font-bold text-on-surface">{user?.nik}</span>
          </div>
          <div className="flex justify-between items-center py-2 border-b border-outline-variant/10">
            <span className="text-on-surface-variant font-medium">Nomor WhatsApp</span>
            <span className="font-semibold text-on-surface">{user?.wa}</span>
          </div>
          <div className="flex justify-between items-center py-2">
            <span className="text-on-surface-variant font-medium">Status Akun</span>
            <span className="text-secondary font-bold flex items-center gap-1">
              <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                verified
              </span>
              Terverifikasi Dukcapil
            </span>
          </div>
        </div>
      </div>

      {/* Citizen Stats Card (Warga only) */}
      {user?.role === "warga" && (
        <div className="bg-surface-container-lowest border border-outline-variant/20 rounded-xl p-4 shadow-sm">
          <h4 className="font-bold text-on-surface text-xs mb-3 uppercase tracking-wider text-primary">
            Statistik Pengaduan Anda
          </h4>
          <div className="grid grid-cols-4 gap-2 text-center">
            <div className="bg-surface p-2.5 rounded border border-outline-variant/20">
              <span className="text-[20px] font-bold text-on-surface">{totalReports}</span>
              <span className="text-[10px] text-on-surface-variant block font-medium mt-0.5">Total</span>
            </div>
            <div className="bg-surface p-2.5 rounded border border-outline-variant/20">
              <span className="text-[20px] font-bold text-amber-600">{menungguReports}</span>
              <span className="text-[10px] text-on-surface-variant block font-medium mt-0.5">Menunggu</span>
            </div>
            <div className="bg-surface p-2.5 rounded border border-outline-variant/20">
              <span className="text-[20px] font-bold text-tertiary">{prosesReports}</span>
              <span className="text-[10px] text-on-surface-variant block font-medium mt-0.5">Proses</span>
            </div>
            <div className="bg-surface p-2.5 rounded border border-outline-variant/20">
              <span className="text-[20px] font-bold text-secondary">{selesaiReports}</span>
              <span className="text-[10px] text-on-surface-variant block font-medium mt-0.5">Selesai</span>
            </div>
          </div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="space-y-3">
        <button
          onClick={() => setShowPasswordModal(true)}
          className="w-full flex items-center justify-center gap-2 h-12 bg-surface-container-lowest hover:bg-surface-container-low border border-outline-variant text-on-surface rounded-xl font-bold transition-all shadow-sm"
        >
          <span className="material-symbols-outlined text-[20px]">lock_reset</span>
          Ubah Kata Sandi
        </button>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center gap-2 h-12 bg-error text-on-error rounded-xl font-bold transition-all hover:bg-error/95 shadow-md"
        >
          <span className="material-symbols-outlined text-[20px]">logout</span>
          Keluar dari Aplikasi
        </button>
      </div>

      {/* Password Modal */}
      {showPasswordModal && (
        <div className="fixed inset-0 bg-on-background/40 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-surface-container-lowest border border-outline-variant/30 rounded-2xl max-w-md w-full p-6 shadow-2xl animate-slide-up">
            <div className="flex justify-between items-start mb-4">
              <h4 className="text-lg font-bold text-on-surface">🔐 Ubah Kata Sandi</h4>
              <button
                onClick={() => setShowPasswordModal(false)}
                className="text-on-surface-variant hover:text-on-surface"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>

            <form onSubmit={handlePasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-sm text-on-surface font-semibold mb-1" htmlFor="old-pw">
                  Kata Sandi Lama
                </label>
                <input
                  type="password"
                  id="old-pw"
                  className="w-full h-11 border border-outline-variant rounded-lg px-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  value={oldPassword}
                  onChange={(e) => setOldPassword(e.target.value)}
                  placeholder="Masukkan kata sandi lama"
                />
              </div>

              <div>
                <label className="block text-sm text-on-surface font-semibold mb-1" htmlFor="new-pw">
                  Kata Sandi Baru
                </label>
                <input
                  type="password"
                  id="new-pw"
                  className="w-full h-11 border border-outline-variant rounded-lg px-3 text-sm focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary"
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Masukkan kata sandi baru"
                />
              </div>

              <div className="flex gap-3 pt-2">
                <button
                  type="button"
                  onClick={() => setShowPasswordModal(false)}
                  className="flex-1 h-11 border border-outline-variant text-on-surface rounded-xl font-bold hover:bg-surface-container-low"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="flex-1 h-11 bg-primary text-on-primary rounded-xl font-bold hover:bg-primary/95"
                >
                  Simpan
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default ProfilPage;
