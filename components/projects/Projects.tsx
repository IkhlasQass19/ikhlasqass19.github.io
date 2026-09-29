"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { MouseEvent, PointerEvent } from "react";
import { ArrowRight, ArrowUpRight, Code2, Play, X } from "lucide-react";
import { projects, projectAsset, type Category, type Project } from "./projectsData";
import ProjectDemo from "./ProjectDemo";
import style from "./projects.module.css";

const filters: ("All" | Category)[] = ["All", "Systems", "Machine learning", "Vision"];
type Mode = "case" | "demo";
interface Selection { project: Project; mode: Mode; }

function selectedFromLocation(): Selection | null {
  const match = /^#(case|demo)-([a-z]+)$/.exec(window.location.hash);
  if (!match) return null;
  const project = projects.find(item => item.id === match[2]);
  return project ? { project, mode: match[1] as Mode } : null;
}

function adjustTilt(event: PointerEvent<HTMLDivElement>) {
  if (event.pointerType !== "mouse" || !window.matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) return;
  const stage = event.currentTarget;
  const bounds = stage.getBoundingClientRect();
  stage.style.setProperty("--rx", `${(0.5 - (event.clientY - bounds.top) / bounds.height) * 4}deg`);
  stage.style.setProperty("--ry", `${((event.clientX - bounds.left) / bounds.width - 0.5) * 5}deg`);
}

function Preview({ project }: { project: Project }) {
  return (
    <div className={`${style.stage} ${style[project.id]}`} onPointerMove={adjustTilt}
      onPointerLeave={event => { event.currentTarget.style.removeProperty("--rx"); event.currentTarget.style.removeProperty("--ry"); }}>
      <div className={style.art}>
        {project.id === "realitydiff" && <img className={style.earlierBoard} src={projectAsset("reality-before")} width="384" height="256" loading="lazy" alt="Earlier calibration board with an orange triangle" />}
        <img className={style.mainArt} src={projectAsset(project.image)} loading="lazy" alt={project.imageAlt}
          width={project.id === "realitydiff" ? 384 : 900} height={project.id === "realitydiff" ? 256 : 540} />
      </div>
      <a className={style.codeIcon} href={project.repository} aria-label={`Browse ${project.title} source code on GitHub`} title="Source on GitHub">
        <Code2 size={17} aria-hidden="true" />
      </a>
    </div>
  );
}

export default function Projects() {
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const [selection, setSelection] = useState<Selection | null>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const invoker = useRef<{ link: HTMLAnchorElement; scrollY: number } | null>(null);
  const bodyScroll = useRef<string | null>(null);
  useEffect(() => {
    const sync = () => setSelection(selectedFromLocation());
    sync();
    window.addEventListener("hashchange", sync);
    window.addEventListener("popstate", sync);
    return () => {
      window.removeEventListener("hashchange", sync);
      window.removeEventListener("popstate", sync);
    };
  }, []);

  const restorePage = useCallback(() => {
    if (bodyScroll.current !== null) document.body.style.overflow = bodyScroll.current;
    bodyScroll.current = null;
  }, []);

  useEffect(() => {
    const node = dialog.current;
    if (!node) return;
    if (selection) {
      if (!node.open) {
        node.showModal();
        bodyScroll.current = document.body.style.overflow;
        document.body.style.overflow = "hidden";
      }
      node.scrollTop = 0;
    } else if (node.open) {
      node.close();
      restorePage();
      const origin = invoker.current;
      if (!origin) return;
      // Native history traversal can refocus the old fragment after popstate.
      // Restore the card and its viewport after the hash has finished scrolling.
      let frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          if (node.open || !origin.link.isConnected || selectedFromLocation()) return;
          window.scrollTo({ top: origin.scrollY, behavior: "instant" });
          origin.link.focus({ preventScroll: true });
        });
      });
      return () => cancelAnimationFrame(frame);
    }
  }, [selection, restorePage]);
  useEffect(() => restorePage, [restorePage]);

  function navigate(event: MouseEvent<HTMLAnchorElement>, project: Project, mode: Mode) {
    if (event.button !== 0 || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    const hash = `#${mode}-${project.id}`;
    if (!selection) {
      invoker.current = { link: event.currentTarget, scrollY: window.scrollY };
      window.history.pushState({ ...window.history.state, portfolioCaseEntry: true }, "", hash);
    } else {
      window.history.replaceState(window.history.state, "", hash);
    }
    setSelection({ project, mode });
  }

  function closeStudy() {
    if (window.history.state?.portfolioCaseEntry && invoker.current) {
      window.history.back();
    } else {
      window.history.replaceState(window.history.state, "", "#work");
      setSelection(null);
    }
  }

  const visibleProjects = projects.filter(project => filter === "All" || project.category === filter);
  return (
    <section className={style.section} id="work" aria-labelledby="work-title">
      <div className="wrap">
        <div className={style.heading}>
          <h2 id="work-title">Selected work<span>.</span></h2>
          <a href="https://github.com/IkhlasQass19?tab=repositories">All repositories <ArrowUpRight size={16} /></a>
        </div>
        <div className={style.filters} role="group" aria-label="Filter projects">
          {filters.map(label => <button type="button" key={label} aria-pressed={filter === label} onClick={() => setFilter(label)}>{label}</button>)}
        </div>
        <p className={style.visuallyHidden} aria-live="polite">{visibleProjects.length} {visibleProjects.length === 1 ? "project" : "projects"} shown.</p>
        <div className={style.grid}>
          {visibleProjects.map(project => (
            <article className={style.card} key={project.id}>
              <Preview project={project} />
              <div className={style.cardBody}>
                <p className={style.field}><i aria-hidden="true" />{project.field}</p>
                <h3>{project.title}</h3>
                <p className={style.summary}>{project.summary}</p>
                <ul className={style.stack} aria-label="Technologies">{project.technologies.map(technology => <li key={technology}>{technology}</li>)}</ul>
                <div className={style.cardActions}>
                  <a href={`#case-${project.id}`} onClick={event => navigate(event, project, "case")} aria-label={`Read the ${project.title} case study`}>Case study <ArrowRight size={16} /></a>
                  <a href={`#demo-${project.id}`} onClick={event => navigate(event, project, "demo")} aria-label={`Try the ${project.title} interactive demo`}><Play size={13} /> Try demo</a>
                </div>
              </div>
            </article>
          ))}
        </div>
        <noscript><p>Explore the project source links above for documentation, results and instructions to run each application.</p></noscript>
      </div>
      <dialog ref={dialog} className={style.dialog} aria-labelledby="open-project-title"
        onCancel={event => { event.preventDefault(); closeStudy(); }}
        onClick={event => {
          if (event.target !== event.currentTarget) return;
          const { left, right, top, bottom } = event.currentTarget.getBoundingClientRect();
          if (event.clientX < left || event.clientX > right || event.clientY < top || event.clientY > bottom) closeStudy();
        }}>
        {selection && (
          <div className={style.sheet} key={selection.project.id}>
            <header className={style.dialogHeader}>
              <div><p className={style.field}>{selection.project.field}</p><h3 id="open-project-title">{selection.project.title}</h3></div>
              <button className={style.close} type="button" onClick={closeStudy} aria-label="Close project"><X size={20} /></button>
            </header>
            <div className={style.sectionTabs} role="group" aria-label="Project view">
              <a href={`#case-${selection.project.id}`} aria-current={selection.mode === "case" ? "page" : undefined} onClick={event => navigate(event, selection.project, "case")}>Case study</a>
              <a href={`#demo-${selection.project.id}`} aria-current={selection.mode === "demo" ? "page" : undefined} onClick={event => navigate(event, selection.project, "demo")}>Interactive demo</a>
            </div>
            {selection.mode === "case" ? (
              <div className={style.story}>
                <h4>{selection.project.question}</h4>
                <img className={style.caseShot} src={projectAsset(selection.project.screenshot)} alt={selection.project.screenshotAlt} />
                <h5>Technical challenge</h5><p>{selection.project.challenge}</p>
                <h5>System design</h5><p>{selection.project.architecture}</p>
                <h5>Measured outcome</h5><p>{selection.project.outcome}</p>
              </div>
            ) : <ProjectDemo project={selection.project} />}
            <footer className={style.dialogFooter}>
              <a href={selection.project.repository}><Code2 size={16} /> GitHub repository</a>
              <a href={selection.project.evidence}>Project evidence <ArrowUpRight size={15} /></a>
            </footer>
          </div>
        )}
      </dialog>
    </section>
  );
}
