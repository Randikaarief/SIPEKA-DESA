import React from "react";

const StatusBadge = ({ status }) => {
  const config = {
    menunggu: {
      label: "Menunggu",
      classes: "bg-surface-variant text-on-surface-variant border border-outline-variant/30",
    },
    diproses: {
      label: "Diproses",
      classes: "bg-tertiary-fixed text-on-tertiary-fixed",
    },
    selesai: {
      label: "Selesai",
      classes: "bg-secondary-container text-on-secondary-container",
    },
    ditolak: {
      label: "Ditolak",
      classes: "bg-error-container text-on-error-container",
    },
  };

  const current = config[status?.toLowerCase()] || config.menunggu;

  return (
    <span className={`px-2.5 py-1 rounded-full font-label-sm text-[12px] font-semibold uppercase tracking-wider ${current.classes}`}>
      {current.label}
    </span>
  );
};

export default StatusBadge;
