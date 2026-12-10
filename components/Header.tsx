"use client";

import { useState } from "react";
import { SideMenu } from "@/components/SideMenu";

export function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <>
      <header className="site-header">
        <a href="#vision" className="site-name" aria-label="Costa Tel Aviv, inicio">
          COSTA TEL AVIV
        </a>

        <div className="header-actions">
          <div className="coalition-lockup">
            <strong>COALICIÓN HUMANITARIA</strong>
            <span>Gran articulador de voluntades</span>
          </div>
          <button
            type="button"
            className="menu-trigger"
            aria-label="Abrir menú"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen(true)}
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>

      <SideMenu open={menuOpen} onClose={() => setMenuOpen(false)} />
    </>
  );
}
