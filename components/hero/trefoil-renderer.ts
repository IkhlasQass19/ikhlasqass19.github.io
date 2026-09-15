import * as THREE from 'three';

/* The fluted surface follows an arc-length parameterised trefoil. Its cross-section
   gently swells at the turns, like a length of machined, flexible metal. */
class Trefoil extends THREE.Curve<THREE.Vector3> {
  constructor(){ super(); }
  getPoint(t: number, target = new THREE.Vector3()) {
    const a = t * 2 * Math.PI;
    const r = 1.64 + .73 * Math.cos(3 * a);
    return target.set(r * Math.cos(2 * a), r * Math.sin(2 * a), .95 * Math.sin(3 * a));
  }
}

function bodyGeometry() {
  const curve = new Trefoil();
  curve.arcLengthDivisions = 1800;
  const ridges = 112, steps = ridges * 10, sides = 52;
  const frame = curve.computeFrenetFrames(steps, true);
  const positions: number[] = [], normals: number[] = [], uvs: number[] = [], indices: number[] = [];
  const center = new THREE.Vector3(), radial = new THREE.Vector3(), normal = new THREE.Vector3(), position = new THREE.Vector3();
  const length = curve.getLength();
  for (let i = 0; i <= steps; i++) {
    const u = i / steps, phase = Math.PI * 2 * ridges * u;
    const wave = .5 + .5 * Math.cos(phase);
    const base = .463 + .032 * Math.sin(2 * Math.PI * u * 3 + .5);
    const radius = base + .089 * Math.pow(wave, .9);
    const slope = -.089 * .9 * Math.pow(Math.max(wave,.001), -.1) * .5 * Math.sin(phase) * 2 * Math.PI * ridges / length;
    curve.getPointAt(u, center);
    for (let j = 0; j <= sides; j++) {
      const v = j / sides, a = v * 2 * Math.PI;
      radial.copy(frame.normals[i]).multiplyScalar(Math.cos(a)).addScaledVector(frame.binormals[i], Math.sin(a));
      position.copy(center).addScaledVector(radial, radius);
      normal.copy(radial).addScaledVector(frame.tangents[i], -slope).normalize();
      positions.push(position.x,position.y,position.z);
      normals.push(normal.x,normal.y,normal.z);
      uvs.push(u,v);
      if (i < steps && j < sides) {
        const a = i * (sides + 1) + j, b = a + sides + 1;
        indices.push(a,a+1,b, b,a+1,b+1);
      }
    }
  }
  const geometry = new THREE.BufferGeometry();
  geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  geometry.setAttribute('normal', new THREE.Float32BufferAttribute(normals, 3));
  geometry.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  geometry.setIndex(indices);
  return geometry;
}

const vertex = `
  varying vec3 N; varying vec3 P; varying vec2 coord;
  void main() {
    P = (modelMatrix * vec4(position, 1.)).xyz;
    N = mat3(modelMatrix) * normal;
    coord = uv;
    gl_Position = projectionMatrix * viewMatrix * vec4(P,1.);
  }
`;
const fragment = `
  varying vec3 N; varying vec3 P; varying vec2 coord;
  float panel(vec3 R, vec3 direction, float inner, float outer){
    return smoothstep(outer, inner, dot(R,normalize(direction)));
  }
  void main(){
    vec3 n=normalize(N), v=normalize(cameraPosition-P), r=reflect(-v,n);
    float fres=pow(1.-clamp(dot(n,v),0.,1.),2.4);
    float ridge=.5+.5*cos(coord.x*6.2831853*112.);
    float angle=.5+.5*sin(P.y*1.15+P.x*.85+.3*r.y);
    vec3 tint=mix(vec3(.235,.175,.60),vec3(.65,.47,.98),angle);
    float diffuse=.26+.49*max(dot(n,normalize(vec3(-.6,.9,1.2))),0.)
                      +.22*max(dot(n,normalize(vec3(1.,-.3,1.))),0.);
    vec3 c=tint*diffuse*(.50+.50*ridge);
    c+=vec3(.18,.08,.46)*panel(r,vec3(.0,.6,-.7),.96,.35);
    c+=vec3(.94,.86,1.16)*panel(r,vec3(-.65,.85,1.),.986,.77);
    c+=vec3(.33,.12,1.)*panel(r,vec3(.92,.65,.3),.98,.50);
    c+=vec3(.035,.78,1.0)*panel(r,vec3(.93,-.4,.35),.985,.73);
    c+=vec3(.47,.55,1.04)*panel(r,vec3(-.63,-.48,.45),.987,.70);
    float strip=1.-smoothstep(.017,.105,abs(dot(r,normalize(vec3(.9,.2,-.65)))-.40));
    c+=vec3(.71,.76,1.06)*strip*smoothstep(-.45,.65,r.y);
    float edgeLight=.35+.65*smoothstep(-.7,.84,n.y);
    c+=mix(vec3(.36,.24,.73),vec3(.07,.63,.79),smoothstep(.15,1.8,P.x))*fres*edgeLight;
    c*=mix(.56,1.03,smoothstep(-1.5,1.25,P.z));
    gl_FragColor=vec4(pow(max(c,vec3(0.)), vec3(.82)),1.);
  }
`;

export function mountSculpture(canvas: HTMLCanvasElement, initialPaint: () => void) {
  const renderer = new THREE.WebGLRenderer({canvas, alpha:true, antialias:true, powerPreference:'low-power'});
  renderer.setClearColor(0x000000, 0);
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(-3.22,3.22,3.22,-3.22,.1,32);
  camera.position.set(0,0,9); camera.lookAt(0,0,0);
  const geometry=bodyGeometry();
  const material=new THREE.ShaderMaterial({vertexShader:vertex,fragmentShader:fragment,side:THREE.DoubleSide});
  const mesh=new THREE.Mesh(geometry,material);scene.add(mesh);
  const initial={x:-.38,y:.15,z:-.29};
  let targetX=0,targetY=0,frame=0,visible=true,drawn=false,disposed=false;
  let rx=0,ry=0,clickTurn=0;
  const render=()=>{
    frame=0;
    if(disposed || !visible || document.hidden)return;
    rx+=(targetX-rx)*.12; ry+=(targetY-ry)*.12;
    mesh.rotation.set(initial.x+ry*.34,initial.y+rx*.48,initial.z+rx*.08);
    renderer.render(scene,camera);
    if(!drawn){drawn=true;initialPaint();}
    if(Math.abs(targetX-rx)+Math.abs(targetY-ry)>.002)frame=requestAnimationFrame(render);
  };
  const schedule=()=>{if(!frame && visible && !disposed)frame=requestAnimationFrame(render);};
  const resize=()=>{
    const size=Math.round(canvas.clientWidth);
    if(!size)return;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio,1.65));
    renderer.setSize(size,size,false);schedule();
  };
  const point=(ev:PointerEvent)=>{
    const bounds=canvas.getBoundingClientRect();
    targetX=2*(ev.clientX-bounds.left)/bounds.width-1;
    targetY=2*(ev.clientY-bounds.top)/bounds.height-1;schedule();
  };
  const turn=()=>{clickTurn++;targetX=Math.sin(clickTurn*1.7)*1.35;targetY=Math.cos(clickTurn*1.7)*.8;schedule();};
  const reset=()=>{targetX=0;targetY=0;schedule();};
  const obs=new ResizeObserver(resize);obs.observe(canvas);
  const intersection=new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;if(visible)schedule();});
  intersection.observe(canvas);
  canvas.addEventListener('pointermove',point);canvas.addEventListener('pointerleave',reset);
  canvas.addEventListener('pointercancel',reset);canvas.addEventListener('sculpture-turn',turn);
  document.addEventListener('visibilitychange',schedule);
  resize();render();
  return () => {
    disposed=true;cancelAnimationFrame(frame);obs.disconnect();intersection.disconnect();
    canvas.removeEventListener('pointermove',point);canvas.removeEventListener('pointerleave',reset);
    canvas.removeEventListener('pointercancel',reset);canvas.removeEventListener('sculpture-turn',turn);document.removeEventListener('visibilitychange',schedule);
    geometry.dispose();material.dispose();renderer.dispose();renderer.forceContextLoss();
  };
}
