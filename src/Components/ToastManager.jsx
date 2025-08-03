// components/ToastManager.jsx
import React, { useState, useCallback } from "react";
import Toast from "./Toast";

let showToastExternal;

export default function ToastManager() {
  const [toasts, setToasts] = useState([]);

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id));
  }, []);

  const addToast = useCallback((message, type = "success") => {
    const id = Date.now();
    setToasts((prev) => [...prev, { id, message, type }]);
    setTimeout(() => removeToast(id), 3000);
  }, [removeToast]);

  // expose showToast globally
  showToastExternal = addToast;

  return (
    <>
      {toasts.map(({ id, message, type }) => (
        <Toast
          key={id}
          type={type}
          message={message}
          onClose={() => removeToast(id)}
        />
      ))}
    </>
  );
}

// export globally usable toast function
export const showToast = (message, type = "success") => {
  if (showToastExternal) {
    showToastExternal(message, type);
  } else {
    console.warn("ToastManager not mounted yet");
  }
};
