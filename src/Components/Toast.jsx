import React, { useEffect } from "react";

export default function Toast({ type = "success", message, onClose }) {
  useEffect(() => {
    const timer = setTimeout(onClose, 3000);
    return () => clearTimeout(timer);
  }, [onClose]);

  return (
    <div
      className={`
        fixed top-6 left-1/2 transform -translate-x-1/2 z-50
        px-4 py-2 rounded shadow-lg text-white flex items-center justify-between
        w-[320px] max-w-[90%]
        ${type === "success" ? "bg-green-600" : "bg-red-600"}
      `}
    >
      <span>{message}</span>
      <button onClick={onClose} className="ml-4 font-bold text-lg leading-none">
        ×
      </button>
    </div>
  );
}
