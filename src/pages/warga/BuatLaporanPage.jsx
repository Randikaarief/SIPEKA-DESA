import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext";
import { useLaporan } from "../../context/LaporanContext";
import { useToast } from "../../context/ToastContext";
import MapPicker from "../../components/ui/MapPicker";

const BuatLaporanPage = () => {
  const { user } = useAuth();
  const { tambahLaporan } = useLaporan();
  const { showToast } = useToast();
  const navigate = useNavigate();

  // Form states
  const [kategori, setKategori] = useState("");
  const [judul, setJudul] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [foto, setFoto] = useState("");
  const [lat, setLat] = useState(-7.6322);
  const [lng, setLng] = useState(110.9234);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // File upload state for preview
  const [fotoPreview, setFotoPreview] = useState(null);

  const handleFotoChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      if (file.size > 5 * 1024 * 1024) {
        showToast("Ukuran file maksimal 5MB.", "error");
        return;
      }
      
      const reader = new FileReader();
      reader.onloadend = () => {
        setFotoPreview(reader.result);
        setFoto(reader.result); // Base64 data url
      };
      reader.readAsDataURL(file);
    }
  };

  const handleLocationChange = (latitude, longitude) => {
    setLat(latitude);
    setLng(longitude);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!kategori) {
      showToast("Kategori laporan wajib dipilih!", "error");
      return;
    }
    if (!judul.trim()) {
      showToast("Judul singkat wajib diisi!", "error");
      return;
    }
    if (!deskripsi.trim()) {
      showToast("Deskripsi masalah wajib diisi!", "error");
      return;
    }
    if (!foto) {
      showToast("Bukti foto wajib diunggah!", "error");
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      tambahLaporan({
        judul,
        kategori,
        deskripsi,
        foto,
        lat,
        lng,
        pelaporName: user?.nama || "Warga Anonim",
        pelaporNik: user?.nik || "unknown"
      });
      setIsSubmitting(false);
      showToast("Laporan berhasil terkirim!", "success");
      navigate("/dashboard");
    }, 1000);
  };

  return (
    <div className="max-w-3xl mx-auto animate-slide-up">
      <div className="mb-6">
        <h2 className="font-headline-lg-mobile md:font-headline-lg text-[24px] md:text-[32px] text-primary mb-1 font-bold">
          Buat Laporan Baru
        </h2>
        <p className="font-body-md text-sm md:text-base text-on-surface-variant">
          Sampaikan permasalahan di lingkungan Anda agar segera ditindaklanjuti oleh perangkat desa.
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        {/* Category & Title Section */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(0,97,148,0.05)] p-4 md:p-6 border border-outline-variant/20">
          <div className="space-y-4">
            <div>
              <label className="block font-label-md text-sm text-on-surface mb-2 font-semibold" htmlFor="kategori">
                Kategori Laporan <span className="text-error font-bold">*</span>
              </label>
              <div className="relative">
                <select
                  className="w-full h-12 px-4 appearance-none bg-surface-container-low border border-outline-variant rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-body-md text-sm transition-colors text-on-surface"
                  id="kategori"
                  name="kategori"
                  value={kategori}
                  onChange={(e) => setKategori(e.target.value)}
                >
                  <option value="" disabled>Pilih Kategori...</option>
                  <option value="jalan">Infrastruktur Jalan</option>
                  <option value="air">Saluran Air / Drainase</option>
                  <option value="sampah">Pengelolaan Sampah</option>
                  <option value="listrik">Penerangan / Listrik</option>
                  <option value="lainnya">Lainnya</option>
                </select>
                <span className="material-symbols-outlined absolute right-4 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none">
                  expand_more
                </span>
              </div>
            </div>

            <div>
              <label className="block font-label-md text-sm text-on-surface mb-2 font-semibold" htmlFor="judul">
                Judul Singkat <span className="text-error font-bold">*</span>
              </label>
              <input
                className="w-full h-12 px-4 bg-surface-container-low border border-outline-variant text-on-surface rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-body-md text-sm transition-colors placeholder:text-outline-variant shadow-sm"
                id="judul"
                name="judul"
                value={judul}
                onChange={(e) => setJudul(e.target.value)}
                placeholder="Contoh: Jalan berlubang di dekat Balai RT 03"
                type="text"
              />
            </div>
          </div>
        </div>

        {/* Description Section */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(0,97,148,0.05)] p-4 md:p-6 border border-outline-variant/20">
          <label className="block font-label-md text-sm text-on-surface mb-2 font-semibold" htmlFor="deskripsi">
            Deskripsi Masalah <span className="text-error font-bold">*</span>
          </label>
          <textarea
            className="w-full p-4 bg-surface-container-low border border-outline-variant text-on-surface rounded-lg focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary font-body-md text-sm transition-colors placeholder:text-outline-variant resize-none h-32"
            id="deskripsi"
            name="deskripsi"
            value={deskripsi}
            onChange={(e) => setDeskripsi(e.target.value)}
            placeholder="Jelaskan detail kronologi, lokasi spesifik, atau dampak permasalahan bagi warga..."
            rows={4}
          ></textarea>
        </div>

        {/* Media Section */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(0,97,148,0.05)] p-4 md:p-6 border border-outline-variant/20">
          <label className="block font-label-md text-sm text-on-surface mb-3 font-semibold">
            Bukti Foto Kejadian <span className="text-error font-bold">*</span>
          </label>
          
          <label className="file-upload-label block w-full" htmlFor="foto-upload">
            {fotoPreview ? (
              <div className="relative border-2 border-dashed border-primary bg-surface-container-low rounded-xl p-2 flex flex-col items-center justify-center h-48 overflow-hidden group">
                <img className="w-full h-full object-contain rounded-lg" alt="Preview" src={fotoPreview} />
                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                  <span className="material-symbols-outlined text-white text-3xl">photo_camera</span>
                  <span className="text-white text-xs font-bold font-sans">Ubah Foto</span>
                </div>
              </div>
            ) : (
              <div className="border-2 border-dashed border-outline-variant hover:border-primary bg-surface-container-low rounded-xl p-6 flex flex-col items-center justify-center text-center transition-all h-48 group">
                <div className="w-14 h-14 rounded-full bg-primary-container text-on-primary-container flex items-center justify-center mb-3 group-hover:scale-110 transition-transform">
                  <span className="material-symbols-outlined text-2xl">photo_camera</span>
                </div>
                <p className="font-label-md text-sm text-primary font-semibold">Ambil atau Pilih Foto</p>
                <p className="font-body-md text-xs text-on-surface-variant mt-1">
                  Maks. ukuran file 5MB (Format: JPG, PNG, WEBP)
                </p>
              </div>
            )}
          </label>
          <input
            accept="image/*"
            id="foto-upload"
            type="file"
            onChange={handleFotoChange}
          />
        </div>

        {/* Location Section */}
        <div className="bg-surface-container-lowest rounded-xl shadow-[0_4px_20px_rgba(0,97,148,0.05)] p-4 md:p-6 border border-outline-variant/20 overflow-hidden">
          <label className="block font-label-md text-sm text-on-surface mb-3 font-semibold">
            Lokasi Kejadian di Peta <span className="text-error font-bold">*</span>
          </label>
          
          <MapPicker lat={lat} lng={lng} onChange={handleLocationChange} height="260px" />
          
          <div className="mt-3 flex items-center gap-2 bg-surface p-2.5 rounded-lg border border-outline-variant/20 text-xs text-on-surface-variant">
            <span className="material-symbols-outlined text-primary text-[18px]">info</span>
            <span>
              Koordinat saat ini: <strong className="font-semibold text-on-surface">{lat.toFixed(6)}, {lng.toFixed(6)}</strong>. Klik lokasi baru di peta atau gunakan tombol GPS untuk menyesuaikan.
            </span>
          </div>
        </div>

        {/* Submit Button */}
        <div className="pt-2 pb-6">
          <button
            className="w-full h-14 bg-primary text-on-primary rounded-xl font-label-md text-base font-bold shadow-md hover:bg-primary/95 hover:shadow-lg transition-all active:scale-[0.98] flex items-center justify-center gap-2"
            type="submit"
            disabled={isSubmitting}
          >
            <span className="material-symbols-outlined">{isSubmitting ? "hourglass_empty" : "send"}</span>
            {isSubmitting ? "Mengirim Laporan..." : "Kirim Laporan"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default BuatLaporanPage;
