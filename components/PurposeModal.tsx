"use client";

import { useEffect, useRef } from "react";
import styles from "./PurposeModal.module.css";

export const purposeLabels = ["NUESTRA RAZÓN DE SER", "LA GENTE DE LA GUAIRA", "EL POTENCIAL DEL LITORAL OESTE"] as const;
type IconName = "target" | "heart" | "compass" | "house" | "pin" | "users" | "briefcase" | "sprout" | "palm" | "store";
const paths: Record<IconName, string> = {
  target: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M12 6a6 6 0 1 0 0 12 6 6 0 0 0 0-12 M12 10a2 2 0 1 0 0 4 2 2 0 0 0 0-4",
  heart: "M20.8 4.6a5.5 5.5 0 0 0-7.8 0l-1 1-1-1a5.5 5.5 0 0 0-7.8 7.8L12 21l8.8-8.6a5.5 5.5 0 0 0 0-7.8Z",
  compass: "M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20 M16 8l-2.5 5.5L8 16l2.5-5.5L16 8Z",
  house: "M3 10l9-8 9 8v11H3V10Z M9 21v-7h6v7",
  pin: "M20 10c0 6-8 12-8 12S4 16 4 10a8 8 0 1 1 16 0Z M12 7a3 3 0 1 0 0 6 3 3 0 0 0 0-6",
  users: "M9 3a4 4 0 1 0 0 8 4 4 0 0 0 0-8 M2 21v-3a5 5 0 0 1 5-5h4a5 5 0 0 1 5 5v3 M17 3a4 4 0 0 1 0 8 M18 13a5 5 0 0 1 4 5v3",
  briefcase: "M3 7h18v14H3Z M8 7V3h8v4 M3 13h18 M10 13v2h4v-2",
  sprout: "M12 22v-9 M12 15C4 15 2 10 2 5c7 0 10 3 10 10Z M12 13c0-7 4-10 10-10 0 7-3 10-10 10Z",
  palm: "M12 22c2-7 2-12 0-16 M12 6C7 1 3 4 2 8c4-2 7-2 10-2 M12 6c5-5 9-2 10 2-4-2-7-2-10-2 M12 6C6 6 5 10 6 13l6-7 M12 6c6 0 7 4 6 7l-6-7",
  store: "M3 9l2-6h14l2 6 M3 9v3a3 3 0 0 0 6 0 3 3 0 0 0 6 0 3 3 0 0 0 6 0V9H3Z M5 15v7h14v-7 M10 22v-6h4v6",
};
function PurposeIcon({name}: {name: IconName}) {
  return <svg className={styles.icon} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={paths[name]}/></svg>;
}
const people: {icon: IconName; title: string; text: string}[] = [
  {icon:"house",title:"Vivienda definitiva",text:"Soluciones habitacionales para las familias afectadas."},
  {icon:"pin",title:"Permanencia territorial",text:"La oportunidad de continuar viviendo en La Guaira."},
  {icon:"users",title:"Arraigo familiar",text:"Preservación de los vínculos sociales, familiares y comunitarios."},
  {icon:"briefcase",title:"Continuidad laboral",text:"Conservar y desarrollar oportunidades productivas."},
];
const sectors: {icon: IconName; title: string; text: string}[] = [
  {icon:"sprout",title:"Agricultura",text:"Producción agrícola y abastecimiento local."},
  {icon:"palm",title:"Turismo",text:"Playas, naturaleza, gastronomía y experiencias."},
  {icon:"store",title:"Comercio",text:"Emprendimiento y nuevos negocios de proximidad."},
  {icon:"briefcase",title:"Servicios",text:"Empleo, capacitación y actividad profesional."},
];

export function PurposeModal({active,onChange}: {active: number | null; onChange: (index: number | null) => void}) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const bodyRef = useRef<HTMLDivElement>(null);
  const isOpen = active !== null;
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!isOpen || !dialog) return;
    const previousFocus = document.activeElement as HTMLElement | null;
    const previousOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    dialog.showModal();
    closeRef.current?.focus({preventScroll:true});
    return () => {
      if (dialog.open) dialog.close();
      document.body.style.overflow = previousOverflow;
      document.documentElement.style.overflow = previousRootOverflow;
      previousFocus?.focus({preventScroll:true});
    };
  }, [isOpen]);
  useEffect(() => { if (bodyRef.current) bodyRef.current.scrollTop = 0; }, [active]);
  const index = active ?? 0;
  return (
    <dialog ref={dialogRef} className={styles.modal} aria-labelledby="purpose-modal-title"
      onCancel={e => {e.preventDefault();onChange(null);}}
      onClick={e => {if(e.target === e.currentTarget) {const r=e.currentTarget.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) onChange(null);}}}>
      <header className={styles.header}>
        <span>COSTA TEL AVIV / 0{index+1}</span>
        <button ref={closeRef} type="button" className={styles.close} aria-label="Cerrar" onClick={()=>onChange(null)}>×</button>
      </header>
      <div ref={bodyRef} className={styles.body} tabIndex={0} aria-label="Contenido de la ventana">
        <div className={styles.intro}>
          <p className={styles.kicker}>{["IDENTIDAD INSTITUCIONAL","IMPACTO HUMANO · LA GUAIRA","DESARROLLO ECONÓMICO Y TERRITORIAL"][index]}</p>
          <h2 id="purpose-modal-title" className={styles.title}>{index===0?<><span>NUESTRA</span><span>RAZÓN DE SER.</span></>:index===1?<><span>SU GENTE.</span><span>SU TIERRA.</span><span>SU HOGAR.</span></>:<><span>LITORAL OESTE.</span><span>PRODUCTIVO.</span></>}</h2>
          {index===0?<p className={styles.subtitle}>Misión · Filosofía · Propósito</p>:index===1?<><p className={styles.subtitle}>Vivir y permanecer en La Guaira.</p><p className={styles.description}>El objetivo no es desplazar comunidades, sino facilitar que las familias reconstruyan su futuro dentro de su propio territorio.</p></>:<p className={styles.subtitle}>Más que viviendas. Un polo de desarrollo.</p>}
        </div>
        {index===0?<div className={styles.threeGrid}>
          <article className={styles.card}>
            <PurposeIcon name="target" />
            <span className="detail-kicker">MISIÓN</span>
            <h3>Reconstruir hogares sin romper el arraigo.</h3>
            <p>
              Transformar una plataforma habitacional real en una comunidad capaz de recuperar
              vivienda, vínculos y futuro dentro de La Guaira.
            </p>
          </article>
<article className={styles.card}>
            <PurposeIcon name="heart" />
            <span className="detail-kicker">FILOSOFÍA</span>
            <h3>Una causa humana puede unir voluntades distintas.</h3>
            <p>
              La acción humanitaria parte de poner la necesidad humana por encima de las
              diferencias y convertir cooperación, conocimiento y compromiso en resultados.
            </p>
          </article>
<article className={styles.card}>
            <PurposeIcon name="compass" />
            <span className="detail-kicker">PROPÓSITO</span>
            <h3>Crear una comunidad que permanezca y multiplique impacto.</h3>
            <p>
              Vivienda, educación, acompañamiento, cooperación internacional, tecnología y
              transparencia forman parte de una misma visión.
            </p>
          </article>
        </div>:<div className={styles.twoGrid}>
          {(index===1?people:sectors).map(item=><article key={item.title} className={styles.card} data-tone="green"><PurposeIcon name={item.icon}/><h3>{item.title}</h3><p>{item.text}</p></article>)}
        </div>}
        {index===1&&<p className={styles.conclusion}>Reconstruir hogares. Preservar comunidades.</p>}
        {index===2&&<div className={styles.conclusion}><div className={styles.equation}><span>VIVIENDA</span><b>+</b><span>EMPLEO</span><b>+</b><span>DESARROLLO</span></div><p>Una comunidad con futuro propio.</p></div>}
      </div>
      <footer className={styles.footer}>
        <button type="button" onClick={()=>onChange((index+2)%3)}>← Anterior</button>
        <div className={styles.dots} aria-label="Navegación entre ventanas">{purposeLabels.map((label,i)=><button type="button" key={label} aria-label={label} aria-current={i===index?"step":undefined} onClick={()=>onChange(i)}><span/></button>)}</div>
        <button type="button" onClick={()=>onChange((index+1)%3)}>Siguiente →</button>
      </footer>
    </dialog>
  );
}
