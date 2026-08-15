import React, { useState, useEffect, useMemo } from "react";
import { MapContainer, TileLayer, Marker, Popup, useMap, useMapEvents } from "react-leaflet";
import L from "leaflet";

// Fix for default Leaflet marker icon in React-Leaflet
const DefaultIcon = L.icon({
  iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
  shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
  iconSize: [25, 41],
  iconAnchor: [12, 41],
  popupAnchor: [1, -34],
});

// Custom Icons for Status Markers in Admin Peta
const getIconByStatus = (status) => {
  const colorMap = {
    menunggu: "red",
    diproses: "orange",
    selesai: "green",
    ditolak: "violet"
  };
  const color = colorMap[status?.toLowerCase()] || "blue";
  
  return L.icon({
    iconUrl: `https://raw.githubusercontent.com/pointhi/leaflet-color-markers/master/img/marker-icon-2x-${color}.png`,
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
  });
};

// Component to handle map center updates programmatically
const ChangeView = ({ center }) => {
  const map = useMap();
  useEffect(() => {
    if (center) {
      map.setView(center, map.getZoom());
    }
  }, [center, map]);
  return null;
};

// Draggable & Clickable Marker handler
const MapClickHandler = ({ position, setPosition, readonly, onChange }) => {
  const map = useMapEvents({
    click(e) {
      if (!readonly) {
        const { lat, lng } = e.latlng;
        setPosition([lat, lng]);
        if (onChange) onChange(lat, lng);
        map.flyTo(e.latlng, map.getZoom());
      }
    },
  });

  const eventHandlers = useMemo(
    () => ({
      dragend(e) {
        const marker = e.target;
        if (marker != null) {
          const { lat, lng } = marker.getLatLng();
          setPosition([lat, lng]);
          if (onChange) onChange(lat, lng);
        }
      },
    }),
    [onChange, setPosition]
  );

  return (
    <Marker
      position={position}
      draggable={!readonly}
      eventHandlers={eventHandlers}
      icon={DefaultIcon}
    />
  );
};

const MapPicker = ({
  lat = -7.6322,
  lng = 110.9234,
  onChange,
  readonly = false,
  markers = null, // Array of reports: { id, judul, lat, lng, status }
  height = "350px",
}) => {
  const [position, setPosition] = useState([lat, lng]);

  useEffect(() => {
    setPosition([lat, lng]);
  }, [lat, lng]);

  const handleGetCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (pos) => {
          const { latitude, longitude } = pos.coords;
          setPosition([latitude, longitude]);
          if (onChange) onChange(latitude, longitude);
        },
        (error) => {
          console.error("Gagal mendapatkan lokasi GPS:", error);
          alert("Gagal mendapatkan lokasi GPS. Pastikan izin lokasi diaktifkan.");
        },
        { enableHighAccuracy: true }
      );
    } else {
      alert("Browser Anda tidak mendukung Geolocation.");
    }
  };

  return (
    <div className="relative w-full rounded-xl overflow-hidden border border-outline-variant/50 shadow-inner">
      <div style={{ height }}>
        <MapContainer
          center={position}
          zoom={14}
          scrollWheelZoom={true}
          style={{ width: "100%", height: "100%" }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <ChangeView center={position} />

          {markers ? (
            // Mode Multiple Markers (Admin Peta Sebaran)
            markers.map((item) => (
              <Marker
                key={item.id}
                position={[item.lat, item.lng]}
                icon={getIconByStatus(item.status)}
              >
                <Popup className="custom-popup">
                  <div className="p-1 font-sans">
                    <span className="text-[10px] uppercase font-bold text-primary tracking-wider">{item.kategoriLabel}</span>
                    <h6 className="font-semibold text-sm text-on-surface mb-0.5 mt-0.5 line-clamp-1">{item.judul}</h6>
                    <p className="text-xs text-on-surface-variant line-clamp-2 leading-tight mb-2">{item.deskripsi}</p>
                    <div className="flex justify-between items-center text-[10px] border-t border-outline-variant/20 pt-1.5">
                      <span className="font-bold text-outline uppercase">{item.status}</span>
                      <a
                        href={`/admin/laporan/${item.id}`}
                        className="text-primary hover:underline font-semibold"
                      >
                        Detail &rarr;
                      </a>
                    </div>
                  </div>
                </Popup>
              </Marker>
            ))
          ) : (
            // Mode Single Marker (Buat Laporan / Detail Laporan)
            <MapClickHandler
              position={position}
              setPosition={setPosition}
              readonly={readonly}
              onChange={onChange}
            />
          )}
        </MapContainer>
      </div>

      {!readonly && !markers && (
        <button
          type="button"
          onClick={handleGetCurrentLocation}
          className="absolute bottom-4 right-4 z-[1000] flex items-center gap-2 px-4 py-2.5 rounded-lg bg-surface/90 backdrop-blur border border-primary text-primary font-semibold text-xs shadow hover:bg-surface transition-all active:scale-[0.98]"
        >
          <span className="material-symbols-outlined text-[16px] font-bold">my_location</span>
          Gunakan Lokasi Saat Ini
        </button>
      )}
    </div>
  );
};

export default MapPicker;
