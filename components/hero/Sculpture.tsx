'use client';

import { useEffect, useRef, useState } from 'react';
import { Rotate3d } from 'lucide-react';

export default function Sculpture() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [requested, request] = useState(false);
  const [live, setLive] = useState(false);
  const [fallback, setFallback] = useState(false);
  const turnPending = useRef(false);

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)');
    const sync = () => setFallback(preference.matches);
    sync(); preference.addEventListener('change', sync);
    return () => preference.removeEventListener('change', sync);
  }, []);

  useEffect(() => {
    if (!requested || fallback || !canvas.current) return;
    const el = canvas.current;
    let ended = false;
    let dispose: (() => void) | undefined;
    const lost = (e:Event) => { e.preventDefault(); setFallback(true); setLive(false); };
    el.addEventListener('webglcontextlost',lost);
    import('./trefoil-renderer').then(({mountSculpture}) => {
      if (ended) return;
      try {
        dispose = mountSculpture(el, () => setLive(true));
        if (turnPending.current) el.dispatchEvent(new Event('sculpture-turn'));
      } catch { setFallback(true); }
    }).catch(() => { if (!ended) setFallback(true); });
    return () => {ended=true;el.removeEventListener('webglcontextlost',lost);dispose?.();};
  }, [requested,fallback]);

  return <div className="sculpture-stage">
    <div className="sculpture-orbit" aria-hidden="true" />
    <button type="button" className="sculpture-control" aria-label="Rotate the metallic trefoil sculpture"
      disabled={fallback} onPointerEnter={() => request(true)} onFocus={() => request(true)}
      onClick={() => {turnPending.current=true;request(true);if(live)canvas.current?.dispatchEvent(new Event('sculpture-turn'));}}>
      <img className="sculpture-poster" src="/sculpture.webp" width="880" height="880" alt="A folded metallic trefoil with violet ridges that catch the light in cyan." fetchPriority="high" />
      <canvas ref={canvas} aria-hidden="true" className={live && !fallback ? 'sculpture-canvas is-live' : 'sculpture-canvas'} />
    </button>
    <span className="art-instruction">{fallback ? 'Trefoil study' : <><Rotate3d size={15} strokeWidth={1.5} aria-hidden="true" />Rotate sculpture</>}</span>
  </div>;
}
