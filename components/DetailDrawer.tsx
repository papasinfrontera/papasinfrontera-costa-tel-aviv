"use client";

import { useEffect } from "react";

type DetailDrawerProps = {
  open: boolean;
  title: string;
  children: React.ReactNode;
  onClose: () => void;
};

export function DetailDrawer({ open, title, children, onClose }: DetailDrawerProps) {
  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="drawer-layer" role="presentation">
      <button className="drawer-backdrop" aria-label="Cerrar detalle" onClick={onClose} />
      <section
        className="drawer-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="drawer-title"
      >
        <div className="drawer-header">
          <h2 id="drawer-title">{title}</h2>
          <button className="drawer-close" onClick={onClose} aria-label="Cerrar">
            ×
          </button>
        </div>
        <div className="drawer-body">{children}</div>
      </section>
    </div>
  );
}
