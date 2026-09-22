"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight, ArrowUpRight, Network } from "lucide-react";
import { skills } from "./content";
import styles from "./Career.module.css";

export function CountUp({ value }: { value: number }) {
  const display = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const element = display.current;
    if (!element || !("IntersectionObserver" in window)) return;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (preference.matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      const draw = (time: number) => {
        const u = Math.min(1, (time - start) / 650);
        element.textContent = String(Math.round(value * (1 - (1 - u) ** 3)));
        if (u < 1) frame = requestAnimationFrame(draw);
      };
      frame = requestAnimationFrame(draw);
    }, { threshold: 0.65 });
    observer.observe(element);
    const finish = () => {
      if (preference.matches) {
        observer.disconnect();
        cancelAnimationFrame(frame);
        element.textContent = String(value);
      }
    };
    preference.addEventListener("change", finish);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
      preference.removeEventListener("change", finish);
    };
  }, [value]);

  return <><span className={styles.srOnly}>{value}</span><span aria-hidden="true" ref={display}>{value}</span></>;
}

function SkillMark({ name }: { name: string }) {
  if (!name) return <Network className={styles.graphMark} aria-hidden="true" />;
  return <span className={styles.brandMark} aria-hidden="true" data-brand={name} />;
}

export function SkillExplorer() {
  const [selected, setSelected] = useState(0);
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const ids = { ArrowDown: (index + 1) % skills.length, ArrowUp: (index - 1 + skills.length) % skills.length, Home: 0, End: skills.length - 1 };
    if (!Object.hasOwn(ids, event.key)) return;
    const next = ids[event.key as keyof typeof ids];
    event.preventDefault();
    setSelected(next);
    tabs.current[next]?.focus();
  };

  return (
    <div className={styles.skillsGrid}>
      <div role="tablist" aria-label="Technical expertise categories" aria-orientation="vertical" className={styles.skillTabs}>
        {skills.map((skill, index) => (
          <button type="button" key={skill.id} role="tab" id={`skill-${skill.id}`} aria-controls={`skill-panel-${skill.id}`}
            aria-selected={selected === index} tabIndex={selected === index ? 0 : -1} className={styles.skillTab}
            ref={node => { tabs.current[index] = node; }} onKeyDown={event => onKey(event, index)} onClick={() => setSelected(index)}>
            <SkillMark name={skill.icon} /><span>{skill.category}</span><ArrowRight size={15} className={styles.tabArrow} aria-hidden="true" />
          </button>
        ))}
      </div>
      <div className={styles.skillPanels}>
        {skills.map((skill, index) => (
          <div role="tabpanel" tabIndex={0} key={skill.id} id={`skill-panel-${skill.id}`} aria-labelledby={`skill-${skill.id}`}
            hidden={selected !== index} className={styles.skillPanel}>
            <div className={styles.skillEmblem}><SkillMark name={skill.icon} /></div>
            <div className={styles.skillBody}>
              <h3>{skill.title}</h3>
              <p>{skill.description}</p>
              <ul aria-label="Technologies" className={styles.techList}>{skill.technologies.map(tech => <li key={tech}>{tech}</li>)}</ul>
            </div>
            <a href={skill.href} className={styles.inlineLink}>{skill.evidence}<ArrowUpRight size={15} aria-hidden="true" /></a>
          </div>
        ))}
      </div>
    </div>
  );
}
