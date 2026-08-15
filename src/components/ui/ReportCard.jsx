import React from "react";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

export const formatRelativeTime = (dateString) => {
  if (!dateString) return "";
  const now = new Date();
  const date = new Date(dateString);
  const diffMs = now - date;
  const diffMins = Math.floor(diffMs / (1000 * 60));
  const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
  const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));

  if (diffMins < 60) {
    return `${Math.max(1, diffMins)} menit lalu`;
  } else if (diffHours < 24) {
    return `${diffHours} jam lalu`;
  } else if (diffDays < 7) {
    return `${diffDays} hari lalu`;
  } else {
    return date.toLocaleDateString("id-ID", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  }
};

const ReportCard = ({ report, isAdmin = false }) => {
  const categoryConfig = {
    jalan: { icon: "traffic", bg: "bg-primary-container text-on-primary-container" },
    air: { icon: "water_drop", bg: "bg-secondary-container text-on-secondary-container" },
    sampah: { icon: "delete_outline", bg: "bg-tertiary-fixed text-on-tertiary-fixed-variant" },
    listrik: { icon: "lightbulb", bg: "bg-error-container text-on-error-container" },
    lainnya: { icon: "help_outline", bg: "bg-surface-variant text-on-surface-variant" },
  };

  const config = categoryConfig[report.kategori?.toLowerCase()] || categoryConfig.lainnya;
  const targetLink = isAdmin ? `/admin/laporan/${report.id}` : `/laporan/${report.id}`;

  return (
    <Link
      to={targetLink}
      className="block bg-surface-container-lowest rounded-xl p-4 shadow-[0_4px_12px_rgba(0,97,148,0.08)] border border-outline-variant/30 hover:shadow-[0_6px_16px_rgba(0,97,148,0.12)] hover:-translate-y-0.5 transition-all duration-200"
    >
      <div className="flex justify-between items-start mb-3">
        <div className="flex items-center gap-2">
          <div className={`p-2 rounded-lg ${config.bg}`}>
            <span className="material-symbols-outlined text-[20px] block">{config.icon}</span>
          </div>
          <span className="font-label-sm text-[12px] text-on-surface-variant uppercase tracking-wider font-semibold">
            {report.kategoriLabel}
          </span>
        </div>
        <StatusBadge status={report.status} />
      </div>

      <h4 className="font-body-lg text-[16px] md:text-[18px] font-bold text-on-background mb-1 line-clamp-1">
        {report.judul}
      </h4>
      
      <p className="font-body-md text-[14px] text-on-surface-variant line-clamp-2 mb-4 min-h-[40px]">
        {report.deskripsi}
      </p>

      <div className="flex items-center justify-between text-outline text-[13px] border-t border-outline-variant/20 pt-3">
        <div className="flex items-center gap-1.5">
          <span className="material-symbols-outlined text-[16px]">schedule</span>
          <span>{formatRelativeTime(report.tanggal)}</span>
        </div>
        <div className="text-[12px] font-semibold text-primary">
          Detail Laporan &rarr;
        </div>
      </div>
    </Link>
  );
};

export default ReportCard;
