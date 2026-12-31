// A small, deterministic constellation field. We change only the position of
// existing stars on each frame, so the linework stays steady as they drift.
type Point = [number, number];
type ColorScheme = 'dark' | 'light';
interface Star {
  x: number;
  y: number;
  r: number;
  phase: number;
  color: string;
}
const tones = {
  dark: { links: '#a6aec6', stars: ['#ffd15b','#dad9f4','#8ccaf3','#ffc346','#e6aaee','#a89cec','#ffbe83'] },
  light: { links: '#74634e', stars: ['#935500','#5770ac','#426593','#bf7800','#963a69','#706493','#dc7850'] }
};

const clusters: Point[][] = [
  [[-.03,.17],[.035,.22],[.07,.11],[.14,.09],[.158,.18],[.202,.13],[.164,.01],[.27,-.03]],
  [[.35,.005],[.385,.068],[.45,.13],[.486,.045],[.534,.09],[.53,.19],[.43,.235]],
  [[.693,-.02],[.693,.062],[.756,.127],[.79,.05],[.844,.089],[.884,.03],[.945,.095],[.985,.03]],
  [[1.01,.23],[.956,.278],[.95,.38],[.903,.434],[.974,.5],[1.024,.476]],
  [[-.02,.364],[.042,.426],[.075,.567],[.028,.587],[.052,.688],[-.015,.739]],
  [[.917,.62],[.989,.639],[.975,.732],[.924,.782],[.862,.767],[.83,.856],[.906,.933],[.987,.883],[1.02,.944]],
  [[-.016,.94],[.085,.938],[.121,.877],[.177,.912],[.212,.837],[.246,.94],[.327,.843],[.33,1.016]],
  [[.408,.704],[.444,.79],[.514,.746],[.552,.836],[.489,.931],[.588,.962],[.659,.876],[.7,.984],[.754,.968]],
  [[.557,.458],[.6,.379],[.569,.275],[.656,.239],[.652,.35]],
  [[.715,.777],[.791,.716],[.841,.638],[.907,.593]]
];
function sequence(seed: number) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export function drawSky(canvas: HTMLCanvasElement, mode: ColorScheme, still: boolean) {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const rand = sequence(132);
  const palette = tones[mode];
  const stars: Star[] = clusters.flat().map(([x,y])=>({
    x,y,r:rand()*1.9+1.05, phase:rand()*Math.PI*2,
    color:palette.stars[Math.floor(rand()*palette.stars.length)]
  }));
  const dust = Array.from({length:170},()=>[rand(),rand(),rand()*.95+.25,rand()*.39+.09]);
  const edges = clusters.flatMap((group,index) => {
    const start = clusters.slice(0,index).flat().length;
    return group.flatMap((_,i)=>[1,2,3].flatMap(j=>{
      if(i+j >= group.length || (j===3 && rand()>.3)) return [];
      return [[start+i,start+i+j]];
    }));
  });
  let width=0, height=0, frame=0, previous=-100, time=0;
  let visible=false;
  function paint() {
    if(!ctx) return;
    ctx.clearRect(0,0,width,height);
    const mobile = width < 760;
    ctx.fillStyle=palette.links;
    for (const [x,y,r,alpha] of dust) {
      ctx.globalAlpha=alpha*(mobile?.56:.82);
      ctx.beginPath(); ctx.arc(x*width,y*height,r,0,Math.PI*2); ctx.fill();
    }
    const points=stars.map(s=>[s.x*width+Math.sin(time*.18+s.phase)*13,s.y*height+Math.cos(time*.22+s.phase)*15]);
    ctx.strokeStyle=palette.links;
    ctx.lineWidth=.85;
    const limit=Math.min(240,Math.max(125,width*.145));
    for (const [i,j] of edges) {
      const [x,y]=points[i], [a,b]=points[j];
      const d=Math.hypot(a-x,b-y);
      if(d>limit) continue;
      ctx.globalAlpha=Math.min(1,(limit-d)/(limit*.34))*(mobile?.14:.195);
      ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(a,b);ctx.stroke();
    }
    stars.forEach((s,i)=>{
      const [x,y]=points[i];
      ctx.globalAlpha=(.74+Math.sin(time*.7+s.phase)*.15)*(mobile?.69:.95);
      ctx.fillStyle=s.color;ctx.beginPath();ctx.arc(x,y,s.r,0,Math.PI*2);ctx.fill();
    });
    ctx.globalAlpha=1;
  }
  function tick(now:number) {
    if(!visible || still) return;
    if(now-previous>=1000/30) {
      time+=Math.min(.08,(now-previous)/1000);
      previous=now;
      paint();
    }
    frame=requestAnimationFrame(tick);
  }
  const observer=new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    cancelAnimationFrame(frame);
    if(visible&&!still) frame=requestAnimationFrame(tick);
  });
  const resize=new ResizeObserver(()=>{
    const scale=Math.min(window.devicePixelRatio || 1, 2);
    width=canvas.clientWidth;height=canvas.clientHeight;
    canvas.width=Math.round(width*scale);canvas.height=Math.round(height*scale);
    ctx.setTransform(scale,0,0,scale,0,0);paint();
  });
  resize.observe(canvas);
  observer.observe(canvas);
  return ()=>{cancelAnimationFrame(frame);resize.disconnect();observer.disconnect()};
}
