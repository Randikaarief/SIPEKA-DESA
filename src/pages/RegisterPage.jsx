import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const RegisterPage = () => {
  const [nama, setNama] = useState("");
  const [wa, setWa] = useState("");
  const [nik, setNik] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { registerUser } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nama.trim() || !wa.trim() || !nik.trim() || !password.trim() || !confirmPassword.trim()) {
      showToast("Semua field wajib diisi!", "error");
      return;
    }

    if (nik.length !== 16) {
      showToast("NIK harus terdiri dari 16 digit angka.", "error");
      return;
    }

    if (password !== confirmPassword) {
      showToast("Konfirmasi kata sandi tidak cocok.", "error");
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const result = registerUser(nik, wa, nama, password);
      setIsLoading(false);
      
      if (result.success) {
        showToast("Registrasi berhasil! Akun Anda telah aktif.", "success");
        navigate("/dashboard");
      } else {
        showToast(result.message, "error");
      }
    }, 800);
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col md:flex-row antialiased selection:bg-primary-container selection:text-on-primary-container">
      {/* Left/Top Section: Brand & Trust Building */}
      <div className="relative w-full md:w-1/2 min-h-[250px] md:min-h-screen flex flex-col justify-center items-start p-4 md:p-10 bg-primary text-on-primary overflow-hidden">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <div
            className="w-full h-full bg-cover bg-center"
            style={{
              backgroundImage:
                "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAp4nqGXhUJbRGcXeQBIAv2oIPn7VP_oGNawfeKruLTNzaQWHbkFmLyE5_Gs7tvwQ83r0_Elmh0PFKg9e_SX0oVxNbFR3MuRL2ubXS_JWkkN-Vh3Toes8lqXffOg0OuT3p00ZMhp3lKS8bNo4_m0ITv9cWpCQ_DSYM43p7_831803gbTnGGwGGo6vpsCAIFuhGpaM0zmMzWueWK-9Me15CcwyedVYWoB0wDRoVT9qogNou2PQmaHEcU3Q')",
            }}
          ></div>
          <div className="absolute inset-0 bg-primary/80 mix-blend-multiply"></div>
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 max-w-lg">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center shadow-lg">
              <span className="material-symbols-outlined text-primary text-[28px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                account_balance
              </span>
            </div>
            <div>
              <h1 className="font-headline-lg-mobile md:font-headline-lg text-[22px] md:text-[32px] text-on-primary m-0 font-bold">
                SIPEKA DESA
              </h1>
              <p className="font-label-sm text-[10px] text-primary-fixed uppercase tracking-wider opacity-90 font-semibold">
                Sistem Informasi Pelayanan &amp; Pengaduan Desa
              </p>
            </div>
          </div>
          
          <h2 className="font-headline-lg-mobile text-[22px] md:text-[32px] text-on-primary mb-4 leading-tight font-bold">
            Mulai Laporkan Aspirasi & Pengaduan Anda
          </h2>
          <p className="font-body-lg text-sm md:text-base text-primary-fixed-dim max-w-md hidden md:block">
            Proses verifikasi terintegrasi data kependudukan desa untuk validitas laporan dan tanggapan langsung dari kepala desa dan jajaran perangkat desa.
          </p>

          <div className="mt-8 bg-surface/10 border border-white/20 rounded-xl p-4 hidden md:block text-xs text-primary-fixed-dim">
            <span className="font-bold text-white uppercase block mb-1">Akun Demo yang Tersedia:</span>
            <div className="grid grid-cols-2 gap-2 mt-2">
              <div>
                <p className="font-bold text-white">1. Warga (Budi)</p>
                <p>NIK: 3201011234560001</p>
                <p>Password: password123</p>
              </div>
              <div>
                <p className="font-bold text-white">2. Admin Desa</p>
                <p>NIK/WA: admin</p>
                <p>Password: admin123</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right/Bottom Section: Register Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-4 md:p-10 bg-surface z-10 -mt-6 md:mt-0 rounded-t-3xl md:rounded-none relative shadow-[0_-10px_20px_rgba(0,0,0,0.05)] md:shadow-none min-h-[500px]">
        <div className="w-full max-w-md px-2">
          <div className="mb-6 text-center md:text-left">
            <h3 className="font-headline-md text-[20px] md:text-[24px] text-on-surface mb-1 font-semibold">Daftar Akun Warga</h3>
            <p className="font-body-md text-sm text-on-surface-variant">
              Masukkan data lengkap kependudukan Anda untuk mendaftar.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 w-full">
            {/* Nama Lengkap Input */}
            <div className="space-y-1 w-full">
              <label className="block text-sm text-on-surface font-semibold" htmlFor="nama">
                Nama Lengkap
              </label>
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-outline-variant text-[20px]">badge</span>
                </div>
                <input
                  className="block w-full pl-10 pr-3 py-2.5 border border-outline-variant rounded-lg focus:ring-primary focus:border-primary sm:text-sm bg-surface-container-lowest text-on-surface h-[44px] transition-colors shadow-sm"
                  id="nama"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                  placeholder="Contoh: Budi Santoso"
                  type="text"
                />
              </div>
            </div>

            {/* Nomor WA Input */}
            <div className="space-y-1 w-full">
              <label className="block text-sm text-on-surface font-semibold" htmlFor="wa">
                Nomor WhatsApp
              </label>
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-outline-variant text-[20px]">call</span>
                </div>
                <input
                  className="block w-full pl-10 pr-3 py-2.5 border border-outline-variant rounded-lg focus:ring-primary focus:border-primary sm:text-sm bg-surface-container-lowest text-on-surface h-[44px] transition-colors shadow-sm"
                  id="wa"
                  value={wa}
                  onChange={(e) => setWa(e.target.value)}
                  placeholder="Contoh: 08123456789"
                  type="tel"
                />
              </div>
            </div>

            {/* NIK Input */}
            <div className="space-y-1 w-full">
              <label className="block text-sm text-on-surface font-semibold" htmlFor="nik">
                Nomor Induk Kependudukan (NIK)
              </label>
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-outline-variant text-[20px]">fingerprint</span>
                </div>
                <input
                  className="block w-full pl-10 pr-3 py-2.5 border border-outline-variant rounded-lg focus:ring-primary focus:border-primary sm:text-sm bg-surface-container-lowest text-on-surface h-[44px] transition-colors shadow-sm"
                  id="nik"
                  value={nik}
                  onChange={(e) => setNik(e.target.value)}
                  placeholder="16 digit angka NIK KTP Anda"
                  maxLength={16}
                  type="text"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1 w-full">
              <label className="block text-sm text-on-surface font-semibold" htmlFor="password">
                Kata Sandi
              </label>
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-outline-variant text-[20px]">lock</span>
                </div>
                <input
                  className="block w-full pl-10 pr-10 py-2.5 border border-outline-variant rounded-lg focus:ring-primary focus:border-primary sm:text-sm bg-surface-container-lowest text-on-surface h-[44px] transition-colors shadow-sm"
                  id="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi baru"
                  type={showPassword ? "text" : "password"}
                />
                <button
                  className="absolute inset-y-0 right-0 pr-3 flex items-center text-outline-variant hover:text-on-surface"
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  <span className="material-symbols-outlined text-[20px]">
                    {showPassword ? "visibility" : "visibility_off"}
                  </span>
                </button>
              </div>
            </div>

            {/* Confirm Password Input */}
            <div className="space-y-1 w-full">
              <label className="block text-sm text-on-surface font-semibold" htmlFor="confirm-password">
                Konfirmasi Kata Sandi
              </label>
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-outline-variant text-[20px]">lock_reset</span>
                </div>
                <input
                  className="block w-full pl-10 pr-3 py-2.5 border border-outline-variant rounded-lg focus:ring-primary focus:border-primary sm:text-sm bg-surface-container-lowest text-on-surface h-[44px] transition-colors shadow-sm"
                  id="confirm-password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Ketik ulang kata sandi"
                  type={showPassword ? "text" : "password"}
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm font-label-md text-sm text-on-primary bg-primary hover:bg-surface-tint focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary h-[48px] transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] font-bold mt-2"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? "Mendaftarkan..." : "Daftar Sekarang"}
            </button>
          </form>

          <div className="mt-6 text-center">
            <p className="font-body-md text-sm text-on-surface-variant font-medium">
              Sudah punya akun?{" "}
              <Link
                className="font-label-md text-sm text-primary font-bold hover:underline underline-offset-4 decoration-2 decoration-primary-container"
                to="/login"
              >
                Masuk ke SIPEKA
              </Link>
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
