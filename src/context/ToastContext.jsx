import React, { createContext, useContext, useState, useCallback } from "react";

const ToastContext = createContext();

const ToastNotification = ({ toast, onClose }) => {
  const isSuccess = toast.type === "success";
  const isError = toast.type === "error";

  return (
    <div className="fixed bottom-20 md:bottom-6 right-6 z-[9999] animate-slide-up">
      <div className={`flex items-center gap-3 px-4 py-3.5 rounded-xl shadow-lg border backdrop-blur ${
        isSuccess
          ? "bg-secondary-container/90 border-secondary text-on-secondary-container"
          : isError
          ? "bg-error-container/90 border-error text-on-error-container"
          : "bg-surface-container-high/90 border-outline-variant text-on-surface"
      }`}>
        <span className="material-symbols-outlined text-[20px]">
          {isSuccess ? "check_circle" : isError ? "error" : "info"}
        </span>
        <span className="font-label-md text-sm font-semibold">{toast.message}</span>
        <button onClick={onClose} className="p-1 hover:opacity-75 transition-opacity">
          <span className="material-symbols-outlined text-[16px] block">close</span>
        </button>
      </div>
    </div>
  );
};

export const ToastProvider = ({ children }) => {
  const [toast, setToast] = useState({ show: false, message: "", type: "success" });

  const showToast = useCallback((message, type = "success", duration = 3000) => {
    setToast({ show: true, message, type });
    setTimeout(() => {
      setToast((prev) => ({ ...prev, show: false }));
    }, duration);
  }, []);

  const hideToast = useCallback(() => {
    setToast((prev) => ({ ...prev, show: false }));
  }, []);

  return (
    <ToastContext.Provider value={{ showToast, toast, hideToast }}>
      {children}
      {toast.show && <ToastNotification toast={toast} onClose={hideToast} />}
    </ToastContext.Provider>
  );
};

export const useToast = () => {
  const context = useContext(ToastContext);
  if (!context) {
    throw new Error("useToast must be used within a ToastProvider");
  }
  return context;
};
