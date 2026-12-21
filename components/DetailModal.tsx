"use client";

import { useId, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { MasterModal } from "./MasterModal";
import styles from "./DetailModal.module.css";

type DetailModalProps = { open: boolean; title: string; section: string; children: ReactNode; onClose: () => void; headerActions?: ReactNode; footer?: ReactNode; compact?: boolean; id?: string; titleActions?: ReactNode };

export function DetailModal({open,title,section,children,onClose,headerActions,footer,compact=false,id,titleActions}:DetailModalProps) {
  const titleId = useId();
  if (!open || typeof document === "undefined") return null;
  return createPortal(
    <MasterModal id={id} open={open} onClose={onClose} labelledBy={titleId}
      headerActions={headerActions} footer={footer} headerLabel={"COSTA TEL AVIV / "+section} resetKey={title} bodyClassName={styles.content+(compact?" "+styles.compact:"")} kind="detail">
      {titleActions ? <div className={styles.titleRow}><h2 id={titleId} className={styles.title}>{title}</h2>{titleActions}</div> : <h2 id={titleId} className={styles.title}>{title}</h2>}
      <div className={styles.details}>{children}</div>
    </MasterModal>,
    document.body
  );
}
