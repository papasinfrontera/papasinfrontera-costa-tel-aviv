"use client";

import { menuItems } from "@/data/site";

type SideMenuProps = {
  open: boolean;
  onClose: () => void;
};

export function SideMenu({ open, onClose }: SideMenuProps) {
  const goTo = (id: string) => {
    onClose();
    requestAnimationFrame(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    });
  };

  return (
    <div className={`menu-layer ${open ? "is-open" : ""}`} aria-hidden={!open}>
      <button className="menu-backdrop" aria-label="Cerrar menú" onClick={onClose} />
      <aside className="menu-panel" aria-label="Navegación principal">
        <div className="menu-topline">
          <span>MENÚ</span>
          <button onClick={onClose} className="menu-close" aria-label="Cerrar menú">
            ×
          </button>
        </div>

        <nav className="menu-links">
          {menuItems.map(([number, label, id]) => (
            <button key={id} onClick={() => goTo(id)} className="menu-link">
              <span>{number}</span>
              <strong>{label}</strong>
            </button>
          ))}
        </nav>

        <div className="menu-coalition">
          <strong>COALICIÓN HUMANITARIA</strong>
          <span>Gran articulador de voluntades.</span>
        </div>
      </aside>
    </div>
  );
}
