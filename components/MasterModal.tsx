"use client";

import { useEffect, useRef, type ReactNode, type RefObject } from "react";
import styles from "./PurposeModal.module.css";

type MasterModalProps = {
  open: boolean;
  onClose: () => void;
  labelledBy: string;
  headerLabel: ReactNode;
  children: ReactNode;
  id?: string;
  bodyLabel?: string;
  bodyClassName?: string;
  beforeBody?: ReactNode;
  footer?: ReactNode;
  headerActions?: ReactNode;
  resetKey?: string | number | null;
  returnFocusRef?: RefObject<HTMLElement | null>;
  kind?: "detail" | "purpose" | "identity";
};

/** Shared central dialog shell. Content, navigation and approved typography remain in the caller. */
export function MasterModal({
  open, onClose, labelledBy, headerLabel, children, id, bodyLabel = "Contenido de la ventana",
  bodyClassName, beforeBody, footer, headerActions, resetKey, returnFocusRef, kind = "detail",
}: MasterModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!open || !dialog) return;
    const previousFocus = returnFocusRef?.current ?? document.activeElement as HTMLElement | null;
    const bodyOverflow = document.body.style.overflow;
    const rootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    dialog.showModal();
    closeRef.current?.focus({preventScroll:true});
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = bodyOverflow;
      document.documentElement.style.overflow = rootOverflow;
      if (previousFocus?.isConnected) previousFocus.focus({preventScroll:true});
    };
  }, [open, returnFocusRef]);

  useEffect(() => {
    if (bodyRef.current) bodyRef.current.scrollTop = 0;
  }, [open, resetKey]);

  return (
    <dialog id={id} ref={dialogRef} className={styles.modal} aria-labelledby={labelledBy}
      data-master-modal={kind}
      onCancel={e=>{e.preventDefault();onClose();}}
      onClick={e=>{
        if(e.target!==e.currentTarget)return;
        const r=e.currentTarget.getBoundingClientRect();
        if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)onClose();
      }}>
      <header className={styles.header}>
        <span>{headerLabel}</span>
        <div style={{display:"flex",alignItems:"center",gap:8}}>{headerActions}<button ref={closeRef} type="button" className={styles.close} aria-label="Cerrar" onClick={onClose}>×</button></div>
      </header>
      {beforeBody}
      <div ref={bodyRef} className={styles.body+(bodyClassName?" "+bodyClassName:"")} tabIndex={0} aria-label={bodyLabel}>
        {children}
      </div>
      {footer}
    </dialog>
  );
}
