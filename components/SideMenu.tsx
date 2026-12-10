"use client";

import { useEffect, useRef, useState } from "react";
import { menuItems } from "@/data/site";
import { useInstitutionalIdentity } from "@/components/InstitutionalIdentity";

type SideMenuProps = { open: boolean; onClose: () => void };
type SectionId = typeof menuItems[number][2];

function currentSection(): SectionId {
  const marker = window.innerHeight * .35;
  let active: SectionId = "vision";
  for (const [, , id] of menuItems) {
    const section = document.getElementById(id);
    if (section && section.getBoundingClientRect().top <= marker) active = id;
  }
  return active;
}

export function SideMenu({ open, onClose }: SideMenuProps) {
  const [active, setActive] = useState<SectionId>("vision");
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const triggerRef = useRef<HTMLElement | null>(null);
  const pending = useRef<SectionId | "identity" | null>(null);
  const openIdentity = useInstitutionalIdentity();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (!open) return;
    setActive(currentSection());
    triggerRef.current = document.activeElement as HTMLElement | null;
    const bodyOverflow = document.body.style.overflow;
    const rootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    dialog.showModal();
    closeRef.current?.focus({ preventScroll: true });
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = rootOverflow;
      if (triggerRef.current?.isConnected) triggerRef.current.focus({ preventScroll: true });
    };
  }, [open]);

  useEffect(() => {
    if (open || !pending.current) return;
    const action = pending.current;
    pending.current = null;
    const frame = requestAnimationFrame(() => {
      if (action === "identity") {
        const trigger = triggerRef.current ?? document.querySelector<HTMLElement>(".menu-trigger");
        if (trigger && openIdentity) openIdentity(trigger);
      } else {
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        document.getElementById(action)?.scrollIntoView({ behavior: reduced ? "instant" : "smooth" });
      }
    });
    return () => cancelAnimationFrame(frame);
  }, [open, openIdentity]);

  const goTo = (id: SectionId | "identity") => { pending.current = id; onClose(); };

  return (
    <dialog id="navigation-menu" ref={dialogRef} className={`menu-layer smart-menu ${open ? "is-open" : ""}`}
      aria-labelledby="navigation-title" onCancel={e=>{e.preventDefault();onClose();}}
      onKeyDown={e=>{
        if(e.key!=="Tab") return;
        const controls=Array.from(e.currentTarget.querySelectorAll<HTMLButtonElement>("button:not([tabindex='-1']):not(:disabled)"));
        const first=controls[0], last=controls[controls.length-1];
        if(e.shiftKey && document.activeElement===first){e.preventDefault();last?.focus();}
        else if(!e.shiftKey && document.activeElement===last){e.preventDefault();first?.focus();}
      }}>
      <button type="button" className="menu-backdrop" aria-label="Cerrar menú al pulsar fuera" tabIndex={-1} onClick={onClose} />
      <aside className="menu-panel" aria-label="Navegación principal">
        <div className="menu-topline">
          <span>EXPLORAR</span>
          <button ref={closeRef} type="button" onClick={onClose} className="menu-close" aria-label="Cerrar menú">×</button>
        </div>
        <div className="menu-intro">
          <h2 id="navigation-title">COSTA TEL AVIV</h2>
          <p>Una comunidad con propósito.</p>
        </div>
        <nav className="menu-links" aria-label="Bloques del proyecto">
          {menuItems.map(([number, label, id]) => (
            <button type="button" key={id} onClick={() => goTo(id)} className="menu-link"
              aria-current={active===id?"location":undefined} data-section={id}>
              <span>{number}</span>
              <strong>{label}</strong>
              <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><path d="m6 3 5 5-5 5"/></svg>
            </button>
          ))}
        </nav>
        <button type="button" className="menu-coalition" aria-haspopup="dialog" aria-controls="identidad-institucional" onClick={()=>goTo("identity")}>
          <strong>COALICIÓN HUMANITARIA</strong>
          <span>Gran articulador de voluntades. <span aria-hidden="true">↗</span></span>
        </button>
      </aside>
    </dialog>
  );
}
