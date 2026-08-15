import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";
import { useToast } from "../context/ToastContext";

const LoginPage = () => {
  const [identifier, setIdentifier] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAuth();
  const { showToast } = useToast();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!identifier.trim() || !password.trim()) {
      showToast("Semua field wajib diisi!", "error");
      return;
    }

    setIsLoading(true);
    // Simulate brief network delay
    setTimeout(() => {
      const result = login(identifier, password);
      setIsLoading(false);
      
      if (result.success) {
        showToast(`Selamat datang kembali, ${result.user.nama}!`, "success");
        if (result.user.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }
      } else {
        showToast(result.message, "error");
      }
    }, 800);
  };

  const handleWhatsappOTP = () => {
    showToast(
      "Demo Mode: Fitur OTP dinonaktifkan. Silakan masuk menggunakan NIK & Password demo (tertera di halaman pendaftaran).",
      "info",
      5000
    );
  };

  return (
    <div className="bg-background text-on-background min-h-screen flex flex-col md:flex-row antialiased selection:bg-primary-container selection:text-on-primary-container">
      {/* Left/Top Section: Brand & Trust Building */}
      <div className="relative w-full md:w-1/2 min-h-[353px] md:min-h-screen flex flex-col justify-center items-start p-4 md:p-10 bg-primary text-on-primary overflow-hidden">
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
          {/* Decorative gradient overlay */}
          <div className="absolute inset-0 bg-gradient-to-t from-primary via-primary/50 to-transparent"></div>
        </div>
        
        {/* Content */}
        <div className="relative z-10 max-w-lg">
          <div className="flex items-center gap-2 mb-6">
            <div className="w-12 h-12 bg-surface rounded-lg flex items-center justify-center shadow-lg">
              <span
                className="material-symbols-outlined text-primary text-[28px]"
                style={{ fontVariationSettings: "'FILL' 1" }}
              >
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
          
          <h2 className="font-display-lg text-[28px] md:text-[40px] text-on-primary mb-4 leading-tight hidden md:block font-bold">
            Lapor Masalah Desa Lebih Mudah &amp; Transparan.
          </h2>
          <h2 className="font-headline-lg-mobile text-[24px] text-on-primary mb-4 leading-tight md:hidden font-bold">
            Pelayanan Desa dalam Genggaman.
          </h2>
          <p className="font-body-lg text-[16px] md:text-[18px] text-primary-fixed-dim mb-8 max-w-md hidden md:block">
            Akses layanan administrasi, pantau perkembangan pembangunan, dan sampaikan aspirasi Anda langsung kepada pemerintah desa melalui platform digital yang aman dan terpercaya.
          </p>
          
          {/* Trust Indicators */}
          <div className="grid grid-cols-2 gap-4 md:gap-6 mt-auto w-full">
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-secondary-fixed mt-1">image_search</span>
              <div>
                <h4 className="font-label-md text-sm text-on-primary font-bold">Data Aman</h4>
                <p className="font-body-md text-xs text-primary-fixed-dim opacity-90">Terintegrasi Dukcapil</p>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-tertiary-fixed mt-1">speed</span>
              <div>
                <h4 className="font-label-md text-sm text-on-primary font-bold">Respon Cepat</h4>
                <p className="font-body-md text-xs text-primary-fixed-dim opacity-90">Pemantauan Real-time</p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Right/Bottom Section: Login Form */}
      <div className="w-full md:w-1/2 flex items-center justify-center p-4 md:p-10 bg-surface z-10 -mt-6 md:mt-0 rounded-t-3xl md:rounded-none relative shadow-[0_-10px_20px_rgba(0,0,0,0.05)] md:shadow-none min-h-[500px]">
        <div className="w-full max-w-md px-2">
          <div className="mb-6 md:mb-8 text-center md:text-left">
            <h3 className="font-headline-md text-[20px] md:text-[24px] text-on-surface mb-1 font-semibold">Selamat Datang</h3>
            <p className="font-body-md text-sm text-on-surface-variant">
              Silakan masuk menggunakan NIK atau Nomor WhatsApp yang terdaftar.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4 w-full">
            {/* NIK / WA Input */}
            <div className="space-y-1 w-full">
              <label className="block font-label-md text-sm text-on-surface font-semibold" htmlFor="login-id">
                NIK / Nomor WhatsApp
              </label>
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-outline-variant">person</span>
                </div>
                <input
                  className="block w-full pl-10 pr-3 py-3 border border-outline-variant rounded-lg focus:ring-primary focus:border-primary sm:text-sm bg-surface-container-lowest text-on-surface h-[48px] transition-colors shadow-sm"
                  id="login-id"
                  name="login-id"
                  value={identifier}
                  onChange={(e) => setIdentifier(e.target.value)}
                  placeholder="Masukkan NIK atau Nomor WhatsApp"
                  type="text"
                />
              </div>
            </div>

            {/* Password Input */}
            <div className="space-y-1 w-full">
              <div className="flex justify-between items-center w-full">
                <label className="block font-label-md text-sm text-on-surface font-semibold" htmlFor="password">
                  Kata Sandi / PIN
                </label>
                <a className="font-label-md text-sm text-primary hover:text-primary-container transition-colors" href="#">
                  Lupa sandi?
                </a>
              </div>
              <div className="relative w-full">
                <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
                  <span className="material-symbols-outlined text-outline-variant">lock</span>
                </div>
                <input
                  className="block w-full pl-10 pr-10 py-3 border border-outline-variant rounded-lg focus:ring-primary focus:border-primary sm:text-sm bg-surface-container-lowest text-on-surface h-[48px] transition-colors shadow-sm"
                  id="password"
                  name="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Masukkan kata sandi Anda"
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

            {/* Submit Button */}
            <button
              className="w-full flex justify-center items-center py-3 px-4 border border-transparent rounded-lg shadow-sm font-label-md text-sm text-on-primary bg-primary hover:bg-surface-tint focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary h-[48px] transition-all hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] font-bold"
              type="submit"
              disabled={isLoading}
            >
              {isLoading ? "Memproses..." : "Masuk ke SIPEKA"}
            </button>

            {/* Divider */}
            <div className="relative py-4 w-full">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-outline-variant opacity-50"></div>
              </div>
              <div className="relative flex justify-center text-xs w-full">
                <span className="px-2 bg-surface text-on-surface-variant font-label-sm uppercase tracking-wider font-semibold">
                  ATAU MASUK DENGAN
                </span>
              </div>
            </div>

            {/* Alternative Login (WhatsApp OTP) */}
            <button
              onClick={handleWhatsappOTP}
              className="w-full flex justify-center items-center py-3 px-4 border border-outline-variant rounded-lg shadow-sm font-label-md text-sm text-on-surface bg-surface-container-lowest hover:bg-surface-container-low focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-primary h-[48px] transition-colors gap-2 font-bold"
              type="button"
            >
              <svg className="w-5 h-5 fill-[#25D366]" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"></path>
              </svg>
              Kirim OTP via WhatsApp
            </button>
          </form>

          <div className="mt-6 md:mt-8 text-center w-full">
            <p className="font-body-md text-sm text-on-surface-variant font-medium">
              Warga baru atau belum terdaftar?{" "}
              <Link
                className="font-label-md text-sm text-primary font-bold hover:underline underline-offset-4 decoration-2 decoration-primary-container"
                to="/register"
              >
                Daftar Akun Warga
              </Link>
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-outline-variant/30 text-center w-full">
            <p className="font-label-sm text-[11px] text-on-surface-variant uppercase tracking-wider font-semibold">
              Layanan Pengaduan &amp; Informasi Publik Resmi
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
