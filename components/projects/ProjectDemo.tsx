"use client";

import { useState } from "react";
import { MoveHorizontal } from "lucide-react";
import { projectAsset, type Project } from "./projectsData";
import style from "./projects.module.css";

function CaptureComparison() {
  const [position, setPosition] = useState(50);
  return (
    <div>
      <div className={style.comparison}>
        <img src={projectAsset("reality-after")} width="384" height="256" alt="Later board with blue and pink circles and a green rectangle" />
        <img className={style.comparisonBefore} style={{ clipPath: `inset(0 ${100-position}% 0 0)` }} src={projectAsset("reality-before")} width="384" height="256" alt="Earlier board with a pink circle, green rectangle and orange triangle" />
        <span className={style.divider} style={{ left: `${position}%` }} aria-hidden="true"><MoveHorizontal size={17} /></span>
      </div>
      <label className={style.sliderLabel} htmlFor="capture-divider">Before / after divider</label>
      <input className={style.slider} id="capture-divider" type="range" min="0" max="100" value={position}
        aria-valuetext={`${position}% earlier capture visible`} onChange={event => setPosition(Number(event.target.value))} />
      <div className={style.sliderEnds}><span>Later capture</span><span>Earlier capture</span></div>
    </div>
  );
}

export default function ProjectDemo({ project }: { project: Project }) {
  const [option, setOption] = useState(0);
  const selected = project.readings?.[option];
  return (
    <section aria-labelledby="project-demo-title" className={style.demo}>
      <h4 id="project-demo-title">{project.demoTitle}</h4>
      <p className={style.storyText}>{project.demoContext}</p>
      {project.readings && selected ? (
        <>
          <fieldset className={style.switches}>
            <legend className={style.visuallyHidden}>Select a recorded result</legend>
            {project.readings.map((reading, index) => (
              <label key={reading.label} className={option === index ? style.checked : ""}>
                <input type="radio" name={`recorded-${project.id}`} value={index} checked={option === index} onChange={() => setOption(index)} />
                {reading.label}
              </label>
            ))}
          </fieldset>
          <div aria-live="polite" aria-atomic="true">
            <dl className={style.readings}>
              {selected.metrics.map(([label,value]) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}
            </dl>
            <p className={style.interpretation}>{selected.interpretation}</p>
          </div>
        </>
      ) : <CaptureComparison />}
    </section>
  );
}
