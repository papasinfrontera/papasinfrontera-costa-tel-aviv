"use client";

import { useState } from "react";
import { PurposeModal, purposeLabels } from "./PurposeModal";
import styles from "./PurposeModal.module.css";

export function PurposeSection() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section id="purpose" className="story-section story-section--purpose">
      <div className="story-visual story-visual--purpose" aria-hidden="true">
        <div className="story-visual-glow" />
        <div className="story-landform" />
      </div>
      <div className="story-scrim" />

      <div className="story-content">
        <p className="section-index">02 / PROPÓSITO</p>

        <h2 className="story-title">
          <span>RECONSTRUIR</span>
          <span>SIN PERDER</span>
          <span>LAS RAÍCES.</span>
        </h2>

        <p className="story-lead">
          Un nuevo hogar. La misma tierra. La misma comunidad.
        </p>

        <div className={styles.actions}>
          {purposeLabels.map((label,index)=><button type="button" className={"story-link "+styles.action} key={label} aria-haspopup="dialog" onClick={()=>setActive(index)}><span className={styles.actionNumber}>0{index+1}</span><span className={styles.actionLabel}>{label}</span><span aria-hidden="true">+</span></button>)}
        </div>
      </div>

      <PurposeModal active={active} onChange={setActive} />
    </section>
  );
}
