import React, { createContext, useContext, useState, useEffect } from "react";
import { mockLaporan, kategoriOptions } from "../data/mockData";

const LaporanContext = createContext();

export const LaporanProvider = ({ children }) => {
  const [laporan, setLaporan] = useState(() => {
    const savedLaporan = localStorage.getItem("sipeka_laporan");
    return savedLaporan ? JSON.parse(savedLaporan) : mockLaporan;
  });

  useEffect(() => {
    localStorage.setItem("sipeka_laporan", JSON.stringify(laporan));
  }, [laporan]);

  const tambahLaporan = (laporanBaru) => {
    const matchedKategori = kategoriOptions.find((k) => k.value === laporanBaru.kategori);
    const newEntry = {
      id: `LP-${String(laporan.length + 1).padStart(3, "0")}`,
      judul: laporanBaru.judul,
      kategori: laporanBaru.kategori,
      kategoriLabel: matchedKategori ? matchedKategori.label : "Lainnya",
      deskripsi: laporanBaru.deskripsi,
      foto: laporanBaru.foto || "https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=600&auto=format&fit=crop&q=60",
      lat: parseFloat(laporanBaru.lat) || -7.6322,
      lng: parseFloat(laporanBaru.lng) || 110.9234,
      status: "menunggu",
      tanggal: new Date().toISOString(),
      pelaporName: laporanBaru.pelaporName,
      pelaporNik: laporanBaru.pelaporNik,
      tanggapanAdmin: "",
      fotoPerbaikan: null,
      updatedAt: null
    };

    setLaporan((prev) => [newEntry, ...prev]);
    return newEntry;
  };

  const updateStatus = (id, newStatus, tanggapan, fotoPerbaikan = null) => {
    setLaporan((prev) =>
      prev.map((item) =>
        item.id === id
          ? {
              ...item,
              status: newStatus,
              tanggapanAdmin: tanggapan,
              fotoPerbaikan: fotoPerbaikan || item.fotoPerbaikan,
              updatedAt: new Date().toISOString()
            }
          : item
      )
    );
  };

  return (
    <LaporanContext.Provider value={{ laporan, tambahLaporan, updateStatus }}>
      {children}
    </LaporanContext.Provider>
  );
};

export const useLaporan = () => {
  const context = useContext(LaporanContext);
  if (!context) {
    throw new Error("useLaporan must be used within a LaporanProvider");
  }
  return context;
};
