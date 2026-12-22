/* The Study Hall — Notebook
   Logical page is 1000 x 1300 units; everything is stored in those units so a page
   looks the same on a phone, a tablet and a monitor. */
(function(){
const PW=1000, PH=1300, KEY='studyhall:notebook';
const PENS={fine:{w:2,label:'Fine'},medium:{w:4,label:'Medium'},large:{w:8,label:'Large'},hl:{w:24,label:'Highlighter'}};
const COLORS={black:'#16140F',blue:'#1F57C3',green:'#14894A',red:'#D0312D'};
const ERASERS={s:14,m:34,l:80};
const GRID=25;            /* one graph-paper square */
const AX={cx:500,cy:650,unit:50};   /* coordinate axes: 1 unit = 2 squares */

/* ---------------- state ---------------- */
let book={v:1,cur:0,pages:[]};
let tool='pen', pen='medium', color='black', eraser='m', snap=false, penOnly=false, sawPen=false;
/* stylus feel: how much pressure changes line width, and how much the line is smoothed */
const SETKEY='studyhall:nbset';
const PRESS={off:0,light:.4,full:1}, SMOOTH={off:1,low:.6,medium:.4,high:.25};
let feel={pressure:'light',smooth:'medium'};
try{const f=JSON.parse(localStorage.getItem(SETKEY)||'null'); if(f&&PRESS[f.pressure]!=null&&SMOOTH[f.smooth]!=null)feel=f;}catch(e){}
function saveFeel(){try{localStorage.setItem(SETKEY,JSON.stringify(feel))}catch(e){}}
let page, redo=[];
let scale=1, dpr=Math.max(1,Math.min(3,window.devicePixelRatio||1));

const $=id=>document.getElementById(id);
const stage=$('stage'), bg=$('bg'), ink=$('ink'), fx=$('fx');
const bgx=bg.getContext('2d'), inx=ink.getContext('2d'), fxx=fx.getContext('2d');

function blankPage(title){return {title:title||'',paper:'graph',items:[]}}
function load(){
  try{const r=localStorage.getItem(KEY); if(r){const b=JSON.parse(r); if(b&&Array.isArray(b.pages)&&b.pages.length)book=b;}}catch(e){}
  if(!book.pages.length)book.pages=[blankPage('')];
  book.cur=Math.max(0,Math.min(book.cur|0,book.pages.length-1));
  page=book.pages[book.cur];
}
let saveT=null, dirty=false;
function writeNow(){
  clearTimeout(saveT); if(!dirty)return; dirty=false;
  try{localStorage.setItem(KEY,JSON.stringify(book)); setStatus('Saved');}
  catch(e){setStatus('Not saved \u2014 browser storage is full. Delete a page or export it.',true);}
}
function save(){ dirty=true; clearTimeout(saveT); saveT=setTimeout(writeNow,350); }
addEventListener('pagehide',writeNow);
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='hidden')writeNow(); });
function setStatus(t,warn){const s=$('nbstatus'); s.textContent=t; s.classList.toggle('warn',!!warn);}

/* ---------------- sizing ---------------- */
function resize(){
  const w=Math.min(stage.parentElement.clientWidth,1100);
  scale=w/PW;
  for(const c of [bg,ink,fx]){
    c.width=Math.round(PW*scale*dpr); c.height=Math.round(PH*scale*dpr);
    c.style.width=(PW*scale)+'px'; c.style.height=(PH*scale)+'px';
  }
  stage.style.width=(PW*scale)+'px'; stage.style.height=(PH*scale)+'px';
  renderAll();
}
const tx=c=>{c.setTransform(scale*dpr,0,0,scale*dpr,0,0)};

/* ---------------- paper ---------------- */
function drawPaper(c,kind){
  tx(c); c.clearRect(0,0,PW,PH);
  c.fillStyle='#FBF8F1'; c.fillRect(0,0,PW,PH);
  if(kind==='graph'||kind==='axes'){
    c.lineWidth=1;
    for(let x=0;x<=PW;x+=GRID){c.strokeStyle=(x%(GRID*4)===0)?'#B9CADB':'#DCE5EE';c.beginPath();c.moveTo(x+.5,0);c.lineTo(x+.5,PH);c.stroke();}
    for(let y=0;y<=PH;y+=GRID){c.strokeStyle=(y%(GRID*4)===0)?'#B9CADB':'#DCE5EE';c.beginPath();c.moveTo(0,y+.5);c.lineTo(PW,y+.5);c.stroke();}
  }
  if(kind==='dots'){
    c.fillStyle='#A9B8C7';
    for(let x=GRID;x<PW;x+=GRID)for(let y=GRID;y<PH;y+=GRID){c.beginPath();c.arc(x,y,1.3,0,7);c.fill();}
  }
  if(kind==='lined'){
    c.strokeStyle='#C7D6E6'; c.lineWidth=1.2;
    for(let y=110;y<PH;y+=34){c.beginPath();c.moveTo(0,y);c.lineTo(PW,y);c.stroke();}
    c.strokeStyle='#E7A3A0'; c.lineWidth=1.6; c.beginPath();c.moveTo(80,0);c.lineTo(80,PH);c.stroke();
  }
  if(kind==='axes'){
    c.strokeStyle='#3A4656'; c.lineWidth=2.2;
    c.beginPath();c.moveTo(0,AX.cy);c.lineTo(PW,AX.cy);c.moveTo(AX.cx,0);c.lineTo(AX.cx,PH);c.stroke();
    c.fillStyle='#3A4656';
    arrowHead(c,PW-2,AX.cy,0,12); arrowHead(c,AX.cx,2,-Math.PI/2,12);
    c.font='13px "IBM Plex Mono",monospace'; c.textAlign='center'; c.textBaseline='top';
    for(let i=-9;i<=9;i++){if(!i)continue;const x=AX.cx+i*AX.unit;
      c.beginPath();c.moveTo(x,AX.cy-6);c.lineTo(x,AX.cy+6);c.stroke(); c.fillText(String(i),x,AX.cy+9);}
    c.textAlign='right'; c.textBaseline='middle';
    for(let j=-12;j<=12;j++){if(!j)continue;const y=AX.cy-j*AX.unit; if(y<8||y>PH-8)continue;
      c.beginPath();c.moveTo(AX.cx-6,y);c.lineTo(AX.cx+6,y);c.stroke(); c.fillText(String(j),AX.cx-10,y);}
    c.font='italic 17px Spectral,Georgia,serif'; c.textAlign='left';
    c.fillText('x',PW-22,AX.cy-16); c.fillText('y',AX.cx+12,14);
  }
  if(page&&page.title){
    c.font='600 20px Spectral,Georgia,serif'; c.fillStyle='#A85400'; c.textAlign='left'; c.textBaseline='alphabetic';
    c.fillText(page.title,kind==='lined'?96:22,34);
  }
}
function arrowHead(c,x,y,ang,s){
  c.save();c.translate(x,y);c.rotate(ang);
  c.beginPath();c.moveTo(0,0);c.lineTo(-s,-s*.45);c.lineTo(-s,s*.45);c.closePath();c.fill();c.restore();
}

/* ---------------- items ---------------- */
/* segment i (i>=1) runs from mid(i-2,i-1) to mid(i-1,i), bending through point i-1 */
function seg(c,pts,i,move){
  const x0=pts[(i-1)*3],y0=pts[(i-1)*3+1],x1=pts[i*3],y1=pts[i*3+1];
  if(move){ if(i>1)c.moveTo((pts[(i-2)*3]+x0)/2,(pts[(i-2)*3+1]+y0)/2); else c.moveTo(x0,y0); }
  c.quadraticCurveTo(x0,y0,(x0+x1)/2,(y0+y1)/2);
}
/* Draw the whole stroke with as few stroke() calls as possible. Widths are
   rounded to quarter units, so a stroke is a handful of continuous runs rather
   than hundreds of overlapping pieces (which is what made lines look beaded). */
function strokePath(c,pts,ws){
  const n=pts.length/3;
  if(n===1){c.beginPath();c.arc(pts[0],pts[1],ws(0)/2,0,7);c.fill();return;}
  const q=w=>Math.max(.5,Math.round(w*4)/4);
  let cur=null;
  for(let i=1;i<n;i++){
    const w=q((ws(i-1)+ws(i))/2);
    if(w!==cur){ if(cur!==null)c.stroke(); cur=w; c.lineWidth=w; c.beginPath(); seg(c,pts,i,true); }
    else seg(c,pts,i,false);
  }
  c.lineTo(pts[(n-1)*3],pts[(n-1)*3+1]); c.stroke();
}
/* eraser: draw only the new part, straight onto the ink (destination-out is safe to repeat) */
function eraseChunk(c,it){
  const n=it.pts.length/3; let from=it.drawn||0;
  c.save(); tx(c); c.globalCompositeOperation='destination-out'; c.strokeStyle='#000'; c.fillStyle='#000'; c.lineCap='round'; c.lineJoin='round';
  if(from===0){ c.beginPath(); c.arc(it.pts[0],it.pts[1],it.w/2,0,7); c.fill(); from=1; }
  if(n>from){ c.lineWidth=it.w; c.beginPath(); for(let i=from;i<n;i++)seg(c,it.pts,i,i===from); c.lineTo(it.pts[(n-1)*3],it.pts[(n-1)*3+1]); c.stroke(); }
  c.restore(); it.drawn=n;
}
function drawItem(c,it){
  c.save(); c.lineCap='round'; c.lineJoin='round';
  if(it.type==='clear'){tx(c);c.clearRect(0,0,PW,PH);c.restore();return;}
  if(it.type==='stroke'){
    if(it.tool==='erase'){
      c.globalCompositeOperation='destination-out'; c.strokeStyle='#000'; c.fillStyle='#000';
      strokePath(c,it.pts,()=>it.w);
    }else if(it.tool==='hl'){
      c.globalAlpha=.32; c.strokeStyle=COLORS[it.color]; c.lineCap='butt'; c.lineWidth=it.w;
      strokePath(c,it.pts,()=>it.w);
    }else{
      c.strokeStyle=COLORS[it.color]; c.fillStyle=COLORS[it.color];
      const p=it.pts;
      strokePath(c,p,i=>{const pr=p[i*3+2]; return it.w*(0.45+pr*1.1);});
    }
  }
  if(it.type==='shape'){
    c.strokeStyle=COLORS[it.color]; c.fillStyle=COLORS[it.color]; c.lineWidth=it.w;
    const [ax,ay]=it.a,[bx,by]=it.b;
    c.beginPath();
    if(it.kind==='line'||it.kind==='arrow'){c.moveTo(ax,ay);c.lineTo(bx,by);c.stroke();
      if(it.kind==='arrow')arrowHead(c,bx,by,Math.atan2(by-ay,bx-ax),Math.max(12,it.w*3.2));}
    if(it.kind==='rect'){c.strokeRect(Math.min(ax,bx),Math.min(ay,by),Math.abs(bx-ax),Math.abs(by-ay));}
    if(it.kind==='circle'){c.arc(ax,ay,Math.hypot(bx-ax,by-ay),0,Math.PI*2);c.stroke();}
  }
  if(it.type==='text'){
    c.fillStyle=COLORS[it.color]; c.font=it.size+'px "IBM Plex Sans",sans-serif'; c.textBaseline='alphabetic';
    String(it.str).split('\n').forEach((ln,i)=>c.fillText(ln,it.x,it.y+i*it.size*1.25));
  }
  if(it.type==='plot'){
    const f=compile(it.expr); if(!f){c.restore();return;}
    c.strokeStyle=COLORS[it.color]; c.lineWidth=3; c.beginPath();
    let pen=false, lastY=null;
    for(let px=0;px<=PW;px+=1.5){
      const x=(px-AX.cx)/AX.unit; let y;
      try{y=f(x);}catch(e){y=NaN}
      const py=AX.cy-y*AX.unit;
      if(!isFinite(py)||Math.abs(py)>PH*4||(lastY!==null&&Math.abs(py-lastY)>PH)){pen=false;lastY=null;continue;}
      if(!pen){c.moveTo(px,py);pen=true}else c.lineTo(px,py);
      lastY=py;
    }
    c.stroke();
    c.font='italic 16px Spectral,Georgia,serif'; c.fillStyle=COLORS[it.color];
    c.fillText('y = '+it.expr, 18+(it.slot||0)%3*320, PH-22-Math.floor((it.slot||0)/3)*24);
  }
  c.restore();
}
function renderInk(){
  tx(inx); inx.clearRect(0,0,PW,PH);
  for(const it of page.items){ if(it.type==='clear'){inx.clearRect(0,0,PW,PH);continue;} tx(inx); drawItem(inx,it); }
}
function renderAll(){ drawPaper(bgx,page.paper); renderInk(); tx(fxx); fxx.clearRect(0,0,PW,PH); paintUI(); }

/* ---------------- tiny safe expression compiler for the grapher ---------------- */
function compile(src){
  const s=String(src).replace(/\s+/g,'').replace(/\u2212/g,'-').replace(/\u00d7|\*\*/g,m=>m==='**'?'^':'*').replace(/\u00f7/g,'/').replace(/\u03c0/g,'pi').toLowerCase();
  let i=0;
  const FN={sin:Math.sin,cos:Math.cos,tan:Math.tan,asin:Math.asin,acos:Math.acos,atan:Math.atan,
    sqrt:Math.sqrt,abs:Math.abs,ln:Math.log,log:v=>Math.log10(v),exp:Math.exp,floor:Math.floor,ceil:Math.ceil,
    sec:v=>1/Math.cos(v),csc:v=>1/Math.sin(v),cot:v=>1/Math.tan(v)};
  const peek=()=>s[i];
  function num(){const m=s.slice(i).match(/^\d*\.?\d+(e[+-]?\d+)?/); if(!m)return null; i+=m[0].length; const v=+m[0]; return ()=>v;}
  function atom(){
    if(peek()==='('){i++; const e=expr(); if(peek()!==')')throw 0; i++; return e;}
    if(peek()==='|'){i++; const e=expr(); if(peek()!=='|')throw 0; i++; return x=>Math.abs(e(x));}
    const n=num(); if(n)return n;
    const m=s.slice(i).match(/^[a-z]+/); if(!m)throw 0;
    const w=m[0];
    for(const name of Object.keys(FN).sort((a,b)=>b.length-a.length)){
      if(w.startsWith(name)&&s[i+name.length]==='('){i+=name.length; const a=atom(); const f=FN[name]; return x=>f(a(x));}
    }
    if(w.startsWith('pi')){i+=2; return ()=>Math.PI;}
    if(w[0]==='x'){i+=1; return x=>x;}
    if(w[0]==='e'){i+=1; return ()=>Math.E;}
    throw 0;
  }
  function power(){ const b=unary2(); if(peek()==='^'){i++; const e=unaryPow(); return x=>Math.pow(b(x),e(x));} return b; }
  function unaryPow(){ if(peek()==='-'){i++; const e=power(); return x=>-e(x);} return power(); }
  function unary2(){ return atom(); }
  function implicit(){
    let left=power();
    while(i<s.length&&(peek()==='('||/[a-z0-9.]/.test(peek()))){const r=power(); const l=left; left=x=>l(x)*r(x);}
    return left;
  }
  function unary(){ if(peek()==='-'){i++; const e=unary(); return x=>-e(x);} if(peek()==='+'){i++; return unary();} return implicit(); }
  function term(){ let l=unary(); while(peek()==='*'||peek()==='/'){const op=s[i++]; const r=unary(); const a=l; l=op==='*'?x=>a(x)*r(x):x=>a(x)/r(x);} return l; }
  function expr(){ let l=term(); while(peek()==='+'||peek()==='-'){const op=s[i++]; const r=term(); const a=l; l=op==='+'?x=>a(x)+r(x):x=>a(x)-r(x);} return l; }
  try{ const f=expr(); if(i!==s.length)return null; f(1.234); return f; }catch(e){ return null; }
}
window.__nbCompile=compile; window.__nbDiag=()=>diag;

/* ---------------- input ---------------- */
let drawing=null;
function toPage(e){
  const r=fx.getBoundingClientRect();
  return [ (e.clientX-r.left)/scale, (e.clientY-r.top)/scale ];
}
const snapPt=p=>snap?[Math.round(p[0]/GRID)*GRID,Math.round(p[1]/GRID)*GRID]:p;
function constrain(a,b,shift,kind){
  if(!shift)return b;
  let dx=b[0]-a[0], dy=b[1]-a[1];
  if(kind==='rect'||kind==='circle'){const m=Math.max(Math.abs(dx),Math.abs(dy)); return [a[0]+Math.sign(dx||1)*m,a[1]+Math.sign(dy||1)*m];}
  const ang=Math.round(Math.atan2(dy,dx)/(Math.PI/4))*(Math.PI/4), L=Math.hypot(dx,dy);
  return [a[0]+Math.cos(ang)*L,a[1]+Math.sin(ang)*L];
}
/* pressure: ignore zero/missing readings (keep the last good one), scale by the
   Pressure setting, then ease toward it so the width can't jump point to point */
let rawP=.5, easedP=.5;
function readP(e){
  if(e.pointerType==='pen'){ if(e.pressure>0&&e.pressure<=1)rawP=e.pressure; }
  else rawP=.5;
  return .5+(rawP-.5)*PRESS[feel.pressure];
}
function startP(e){ rawP=.5; easedP=readP(e); return easedP; }
function nextP(e){ easedP+= (readP(e)-easedP)*.25; return easedP; }
function accept(e){
  if(e.pointerType==='pen'&&!sawPen){sawPen=true; if(!penOnly){penOnly=true; paintUI(); setStatus('Stylus detected \u2014 fingers now scroll (palm rejection on)');}}
  if(penOnly&&e.pointerType==='touch')return false;
  return true;
}
/* With "Pen only" on, a finger on the page scrolls it. We do the scrolling ourselves
   so the canvas can tell the browser "never pan here" — otherwise the browser would
   sometimes grab a pen stroke as a scroll and cut the line off. */
let finger=null;
/* ---- stylus rescue + diagnostics ----
   Cheap Android tablets drop pen strokes in three ways:
   1. the browser cancels the pen pointer mid-stroke (pointercancel) — we keep the
      stroke going from the raw touch events, which keep arriving;
   2. the tip loses contact for a split second on a turn — a new touch-down right
      where the line broke is joined back onto the same stroke;
   3. the palm lands on the glass — touches are ignored while the pen is busy.
   "Stylus check" shows which of these is happening. */
const diag={last:'\u2014',strokes:0,lift:0,cancel:0,rescued:0,joined:0,implicit:0,palm:0};
let lastEnd=null, lastPenAt=0, rescueT=0, diagT=0;
const now=()=>performance.now();
function diagShow(){
  const d=$('nbdiag'); if(!d||d.hidden)return;
  d.textContent='Last input: '+diag.last+'  \u00b7  strokes '+diag.strokes+'  \u00b7  ended by lifting '+diag.lift+
    '  \u00b7  cut off by browser '+diag.cancel+' (kept going '+diag.rescued+')  \u00b7  gaps joined '+diag.joined+
    '  \u00b7  missed pen-downs recovered '+diag.implicit+'  \u00b7  palm touches ignored '+diag.palm;
}
function noteInput(e){ diag.last=e.pointerType+(e.pointerType==='pen'?' \u00b7 pressure '+(+e.pressure||0).toFixed(2):''); if(!diagT)diagT=setTimeout(()=>{diagT=0;diagShow();},120); }
const sigNow=()=>tool==='erase'?'e'+eraser:'p'+pen+color;
function addPt(p,pp){
  const t=now();
  if(drawing.lastRaw){ const d=Math.hypot(p[0]-drawing.lastRaw[0],p[1]-drawing.lastRaw[1]), dt=Math.max(1,t-drawing.lastT); drawing.v=(drawing.v||0)*.7+(d/dt)*.3; }
  drawing.lastRaw=p; drawing.lastT=t; drawing.raw=p;
  /* adaptive smoothing: tiny wobbles get smoothed, real movement is followed closely,
     so curves keep their shape even when the tablet sends few points */
  const k0=drawing.tool==='erase'?1:SMOOTH[feel.smooth];
  const gap=Math.hypot(p[0]-drawing.sx,p[1]-drawing.sy), k=k0+(1-k0)*Math.min(1,gap/10);
  drawing.sx+=(p[0]-drawing.sx)*k; drawing.sy+=(p[1]-drawing.sy)*k;
  const q=drawing.pts,n=q.length;
  if(Math.hypot(drawing.sx-q[n-3],drawing.sy-q[n-2])<.8)return;
  q.push(+drawing.sx.toFixed(1),+drawing.sy.toFixed(1),+pp.toFixed(2));
}
function startStroke(e){
  const p=toPage(e);
  if(tool==='text'){openText(p);return;}
  if(['line','arrow','rect','circle'].includes(tool)){
    drawing={type:'shape',kind:tool,color,w:PENS[pen==='hl'?'medium':pen].w+1,a:snapPt(p),b:snapPt(p),id:e.pointerId,lastAt:now()};
    return;
  }
  const t=now(), sig=sigNow(), L=lastEnd;
  /* join onto the stroke that broke a moment ago, if the pen came back right where it left off */
  if(L&&L.item===page.items[page.items.length-1]&&L.sig===sig&&t-L.t<160&&
     Math.hypot(p[0]-L.x,p[1]-L.y)<Math.min(40,Math.max(12,L.v*(t-L.t)*1.6))){
    const it=page.items.pop(); renderInk();
    drawing=it; drawing.sig=sig; drawing.sx=p[0]; drawing.sy=p[1]; drawing.drawn=0;
    drawing.pts.push(+p[0].toFixed(1),+p[1].toFixed(1),+easedP.toFixed(2));
    diag.joined++;
  }else if(tool==='erase'){
    drawing={type:'stroke',tool:'erase',w:ERASERS[eraser],pts:[+p[0].toFixed(1),+p[1].toFixed(1),.5],sig,sx:p[0],sy:p[1]};
  }else{
    const hl=pen==='hl';
    drawing={type:'stroke',tool:hl?'hl':'pen',color,w:PENS[pen].w,pts:[+p[0].toFixed(1),+p[1].toFixed(1),+startP(e).toFixed(2)],sig,sx:p[0],sy:p[1]};
  }
  drawing.id=e.pointerId; drawing.ptype=e.pointerType; drawing.raw=p; drawing.lastRaw=p; drawing.lastT=t; drawing.lastAt=t;
  schedule();
}
fx.addEventListener('pointerdown',e=>{
  noteInput(e);
  if(e.pointerType==='pen')lastPenAt=now();
  if(!accept(e)){
    if(e.pointerType==='touch'){
      if(drawing||now()-lastPenAt<600){diag.palm++;diagShow();return;}      /* palm while writing */
      if(!finger){finger={id:e.pointerId,y:e.clientY}; try{fx.setPointerCapture(e.pointerId)}catch(_){}}
    }
    return;
  }
  if(e.button&&e.button!==0)return;
  e.preventDefault(); try{fx.setPointerCapture(e.pointerId)}catch(_){}
  if(drawing){
    if(drawing.rescue||now()-drawing.lastAt>1000)finish();                  /* stale stroke: close it */
    else { if(e.pointerType==='touch'){diag.palm++;diagShow();} return; }  /* second contact: ignore */
  }
  closeText();
  startStroke(e);
});
fx.addEventListener('pointermove',e=>{
  if(finger&&e.pointerId===finger.id){ const dy=e.clientY-finger.y; finger.y=e.clientY; window.scrollBy(0,-dy); return; }
  if(e.pointerType==='pen'){lastPenAt=now(); noteInput(e);}
  if(!drawing){
    /* pen is pressed on the glass but its pen-down never arrived: start anyway */
    if(e.pointerType==='pen'&&(e.buttons&1)&&(tool==='pen'||tool==='erase')&&!finger){
      try{fx.setPointerCapture(e.pointerId)}catch(_){}
      diag.implicit++; closeText(); startStroke(e); return;
    }
    if(tool==='erase'&&e.pointerType!=='touch')hoverEraser(toPage(e));
    return;
  }
  if(e.pointerId!==drawing.id)return;
  e.preventDefault(); drawing.lastAt=now();
  if(drawing.type==='shape'){drawing.b=constrain(drawing.a,snapPt(toPage(e)),e.shiftKey,drawing.kind);schedule();return;}
  const evs=e.getCoalescedEvents?e.getCoalescedEvents():[];
  for(const ev of (evs.length?evs:[e])) addPt(toPage(ev),nextP(ev));
  schedule();
  if(tool==='erase')drawing.hover=toPage(e);
});
function finish(e){
  if(finger&&e&&e.pointerId===finger.id){finger=null;return;}
  if(!drawing||(e&&e.pointerId!==drawing.id))return;
  clearTimeout(rescueT);
  const it=drawing; drawing=null;
  if(it.type==='stroke'&&it.raw){ const q=it.pts,n=q.length,r=it.raw;
    if(Math.hypot(r[0]-q[n-3],r[1]-q[n-2])>.5)q.push(+r[0].toFixed(1),+r[1].toFixed(1),q[n-1]); }
  const end=it.type==='stroke'?{t:now(),x:it.raw?it.raw[0]:it.pts[it.pts.length-3],y:it.raw?it.raw[1]:it.pts[it.pts.length-2],item:it,sig:it.sig,v:it.v||0}:null;
  for(const k of ['id','sx','sy','raw','drawn','hover','sig','ptype','lastRaw','lastT','lastAt','v','rescue','rescued'])delete it[k];
  if(it.type==='shape'&&Math.hypot(it.b[0]-it.a[0],it.b[1]-it.a[1])<3){tx(fxx);fxx.clearRect(0,0,PW,PH);return;}
  if(it.type==='shape'){it.a=it.a.map(v=>+v.toFixed(1));it.b=it.b.map(v=>+v.toFixed(1));}
  commit(it); lastEnd=end; diag.strokes=page.items.filter(x=>x.type==='stroke').length; diagShow();
}
fx.addEventListener('pointerup',e=>{ if(drawing&&e.pointerId===drawing.id)diag.lift++; finish(e); });
/* The browser took the pointer away mid-stroke. Keep the stroke alive on the raw
   touch events (they keep coming), and close it when those stop. */
function rescueWatch(){ if(!drawing||!drawing.rescue)return; if(now()-drawing.lastAt>400)finish(); else rescueT=setTimeout(rescueWatch,120); }
fx.addEventListener('pointercancel',e=>{
  if(finger&&e.pointerId===finger.id){finger=null;return;}
  if(!drawing||e.pointerId!==drawing.id)return;
  diag.cancel++; diagShow();
  if(drawing.type!=='stroke'){finish(e);return;}
  drawing.rescue=true; drawing.id=null; drawing.lastAt=now();
  clearTimeout(rescueT); rescueT=setTimeout(rescueWatch,120);
});
fx.addEventListener('touchmove',e=>{
  if(e.cancelable)e.preventDefault();
  if(!drawing||!drawing.rescue)return;
  const q=drawing.pts,n=q.length; let best=null,bd=1e9;
  for(const t of e.changedTouches){const p=toPage(t),d=Math.hypot(p[0]-q[n-3],p[1]-q[n-2]); if(d<bd){bd=d;best=t;}}
  if(!best||bd>120)return;
  if(!drawing.rescued){drawing.rescued=true;diag.rescued++;diagShow();}
  drawing.lastAt=now();
  addPt(toPage(best),nextP({pointerType:drawing.ptype,pressure:best.force||0}));
  schedule();
},{passive:false});
['touchend','touchcancel'].forEach(t=>fx.addEventListener(t,e=>{ if(e.cancelable)e.preventDefault(); if(drawing&&drawing.rescue&&!e.touches.length)finish(); },{passive:false}));
fx.addEventListener('pointerleave',()=>{if(!drawing){tx(fxx);fxx.clearRect(0,0,PW,PH);}});

let rafId=0;
function schedule(){ if(!rafId)rafId=requestAnimationFrame(()=>{rafId=0;livePaint();}); }
function livePaint(){
  tx(fxx); fxx.clearRect(0,0,PW,PH);
  if(!drawing)return;
  if(drawing.type==='stroke'&&drawing.tool==='erase'){
    eraseChunk(inx,drawing);            /* honest feedback: erase the real ink as you go */
    if(drawing.hover)hoverEraser(drawing.hover,true);
    return;
  }
  drawItem(fxx,drawing);
}
function hoverEraser(p,live){
  if(!live){tx(fxx); fxx.clearRect(0,0,PW,PH);}
  fxx.save(); tx(fxx); fxx.strokeStyle='rgba(168,84,0,.85)'; fxx.lineWidth=1.5/scale;
  fxx.setLineDash([4/scale,3/scale]); fxx.beginPath(); fxx.arc(p[0],p[1],ERASERS[eraser]/2,0,7); fxx.stroke(); fxx.restore();
}
function commit(it){
  page.items.push(it); redo=[];
  tx(fxx); fxx.clearRect(0,0,PW,PH);
  if(it.type==='stroke'&&it.tool==='erase'){renderInk();} else {tx(inx); drawItem(inx,it);}
  paintUI(); save();
}

/* ---------------- text tool + symbol palette ---------------- */
const SYMS=['π','√','∛','²','³','ⁿ','½','⅓','¼','±','×','÷','≠','≈','≤','≥','∞','θ','α','β','λ','Δ','∑','∫','∂','→','⇒','∠','°','⊥','∥','∈','ℝ'];
const tb=$('textbox'), ti=$('textin');
$('syms').innerHTML=SYMS.map(s=>'<button type="button" data-sym="'+s+'" title="Insert '+s+'">'+s+'</button>').join('');
let textAt=null;
function openText(p){
  textAt=p; tb.hidden=false;
  tb.style.left=Math.min(p[0]*scale,PW*scale-300)+'px';
  tb.style.top=(p[1]*scale-34)+'px';
  ti.value=''; ti.style.color=COLORS[color];
  setTimeout(()=>ti.focus(),0);
}
function closeText(commitIt){
  if(tb.hidden)return;
  const v=ti.value.replace(/\s+$/,'');
  if(commitIt!==false&&v&&textAt) commit({type:'text',x:+textAt[0].toFixed(1),y:+textAt[1].toFixed(1),str:v,color,size:28});
  tb.hidden=true; textAt=null;
}
$('syms').addEventListener('mousedown',e=>e.preventDefault());
$('syms').addEventListener('click',e=>{
  const b=e.target.closest('[data-sym]'); if(!b)return;
  const s=ti.selectionStart, en=ti.selectionEnd;
  ti.value=ti.value.slice(0,s)+b.dataset.sym+ti.value.slice(en);
  ti.selectionStart=ti.selectionEnd=s+b.dataset.sym.length; ti.focus();
});
ti.addEventListener('keydown',e=>{
  if(e.key==='Enter'&&!e.shiftKey){e.preventDefault();closeText();}
  if(e.key==='Escape'){e.preventDefault();closeText(false);}
});
$('textok').addEventListener('click',()=>closeText());

/* ---------------- grapher ---------------- */
$('plotgo').addEventListener('click',plot);
$('plotin').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();plot();}});
function plot(){
  const v=$('plotin').value.trim().replace(/^y\s*=\s*/i,'');
  if(!v)return;
  if(!compile(v)){$('ploterr').textContent='Could not read that. Try forms like 2x+1, x^2-3, sin(x), sqrt(x), |x|.';return;}
  $('ploterr').textContent='';
  if(page.paper!=='axes'){page.paper='axes'; drawPaper(bgx,page.paper);}
  const slot=page.items.filter(i=>i.type==='plot').length;
  commit({type:'plot',expr:v,color,slot});
  $('plotin').value='';
}

/* ---------------- toolbar ---------------- */
function paintUI(){
  document.querySelectorAll('[data-pen]').forEach(b=>b.classList.toggle('on',tool==='pen'&&b.dataset.pen===pen));
  document.querySelectorAll('[data-color]').forEach(b=>b.classList.toggle('on',b.dataset.color===color));
  document.querySelectorAll('[data-eraser]').forEach(b=>b.classList.toggle('on',tool==='erase'&&b.dataset.eraser===eraser));
  document.querySelectorAll('[data-tool]').forEach(b=>b.classList.toggle('on',tool===b.dataset.tool));
  $('paper').value=page.paper;
  $('undo').disabled=!page.items.length; $('redo').disabled=!redo.length;
  $('snap').classList.toggle('on',snap); $('snap').setAttribute('aria-pressed',snap);
  $('penonly').classList.toggle('on',penOnly); $('penonly').setAttribute('aria-pressed',penOnly);
  fx.style.touchAction='none';
  fx.dataset.tool=tool;
  $('pgnum').textContent=(book.cur+1)+' / '+book.pages.length;
  $('pgprev').disabled=book.cur===0; $('pgnext').disabled=book.cur===book.pages.length-1;
  $('pgtitle').value=page.title||'';
}
$('diagbtn').addEventListener('click',()=>{const d=$('nbdiag'); d.hidden=!d.hidden; $('diagbtn').classList.toggle('on',!d.hidden); $('diagbtn').setAttribute('aria-pressed',!d.hidden); diagShow();});
$('pressure').value=feel.pressure; $('smooth').value=feel.smooth;
$('pressure').addEventListener('change',e=>{feel.pressure=e.target.value; saveFeel(); setStatus('Pressure: '+e.target.selectedOptions[0].text);});
$('smooth').addEventListener('change',e=>{feel.smooth=e.target.value; saveFeel(); setStatus('Smoothing: '+e.target.selectedOptions[0].text);});
$('nbbar').addEventListener('click',e=>{
  const b=e.target.closest('button'); if(!b)return;
  if(b.dataset.pen){tool='pen';pen=b.dataset.pen;}
  else if(b.dataset.color){color=b.dataset.color; if(tool==='erase')tool='pen';}
  else if(b.dataset.eraser){tool='erase';eraser=b.dataset.eraser;}
  else if(b.dataset.tool){tool=b.dataset.tool;}
  else if(b.id==='undo'){undo();}
  else if(b.id==='redo'){redoIt();}
  else if(b.id==='clearall'){ask('Erase everything on this page?','Erase page',()=>{commit({type:'clear'});setStatus('Page erased \u2014 Undo brings it back');});}
  else if(b.id==='snap'){snap=!snap;}
  else if(b.id==='penonly'){penOnly=!penOnly;setStatus(penOnly?'Pen only: fingers scroll, only the stylus draws':'Fingers draw too');}
  else if(b.id==='export'){exportPNG();}
  else return;
  closeText(); paintUI();
});
$('paper').addEventListener('change',e=>{page.paper=e.target.value; drawPaper(bgx,page.paper); save();});
function undo(){ if(!page.items.length)return; redo.push(page.items.pop()); renderInk(); paintUI(); save(); }
function redoIt(){ if(!redo.length)return; page.items.push(redo.pop()); renderInk(); paintUI(); save(); }

/* ---------------- pages ---------------- */
function goPage(n){ closeText(); book.cur=n; page=book.pages[n]; redo=[]; renderAll(); save(); }
$('pgprev').addEventListener('click',()=>{if(book.cur>0)goPage(book.cur-1)});
$('pgnext').addEventListener('click',()=>{if(book.cur<book.pages.length-1)goPage(book.cur+1)});
$('pgnew').addEventListener('click',()=>{const p=blankPage(''); p.paper=page.paper; book.pages.splice(book.cur+1,0,p); goPage(book.cur+1); writeNow(); setStatus('New page added');});
$('pgdel').addEventListener('click',()=>{
  ask('Delete this whole page? This cannot be undone.','Delete page',()=>{
    book.pages.splice(book.cur,1);
    if(!book.pages.length)book.pages.push(blankPage(''));
    goPage(Math.min(book.cur,book.pages.length-1)); writeNow(); setStatus('Page deleted');
  });
});
$('pgtitle').addEventListener('input',e=>{page.title=e.target.value.slice(0,80); drawPaper(bgx,page.paper); save();});

/* ---------------- in-page confirm (no browser dialogs) ---------------- */
let askFn=null;
function ask(msg,yes,fn){ $('askmsg').textContent=msg; $('askyes').textContent=yes; askFn=fn; $('ask').hidden=false; $('askno').focus(); }
$('askyes').addEventListener('click',()=>{ $('ask').hidden=true; const f=askFn; askFn=null; if(f)f(); });
$('askno').addEventListener('click',()=>{ $('ask').hidden=true; askFn=null; });

/* ---------------- export ---------------- */
function exportPNG(){
  const c=document.createElement('canvas'); c.width=PW*2; c.height=PH*2;
  const x=c.getContext('2d'); x.setTransform(2,0,0,2,0,0);
  const s0=scale,d0=dpr; scale=1;dpr=2; drawPaper(x,page.paper);
  const tmp=document.createElement('canvas'); tmp.width=PW*2; tmp.height=PH*2; const t=tmp.getContext('2d');
  for(const it of page.items){ if(it.type==='clear'){t.setTransform(1,0,0,1,0,0);t.clearRect(0,0,tmp.width,tmp.height);continue;} t.setTransform(2,0,0,2,0,0); drawItem(t,it); }
  scale=s0;dpr=d0;
  x.setTransform(1,0,0,1,0,0); x.drawImage(tmp,0,0);
  const name=((page.title||'notebook-page-'+(book.cur+1)).replace(/[^\w\- ]+/g,'').trim().replace(/\s+/g,'-')||'notebook')+'.png';
  try{
    c.toBlob(b=>{
      const a=document.createElement('a'); a.href=URL.createObjectURL(b); a.download=name;
      document.body.appendChild(a); a.click(); a.remove();
      setTimeout(()=>URL.revokeObjectURL(a.href),4000);
      setStatus(window.self!==window.top?'Export sent \u2014 if nothing downloaded, open the site directly (previews block downloads)':'Exported '+name);
    },'image/png');
  }catch(e){ setStatus('This browser blocked the download.',true); }
}

/* ---------------- keyboard ---------------- */
document.addEventListener('keydown',e=>{
  if(e.target===ti||e.target.tagName==='INPUT'||e.target.tagName==='SELECT')return;
  const k=e.key.toLowerCase();
  if((e.ctrlKey||e.metaKey)&&k==='z'){e.preventDefault(); e.shiftKey?redoIt():undo(); return;}
  if((e.ctrlKey||e.metaKey)&&k==='y'){e.preventDefault(); redoIt(); return;}
  if(e.ctrlKey||e.metaKey||e.altKey)return;
  const map={p:()=>{tool='pen';if(pen==='hl')pen='medium'},h:()=>{tool='pen';pen='hl'},e:()=>{tool='erase'},l:()=>{tool='line'},a:()=>{tool='arrow'},r:()=>{tool='rect'},c:()=>{tool='circle'},t:()=>{tool='text'},
    '1':()=>{tool='pen';pen='fine'},'2':()=>{tool='pen';pen='medium'},'3':()=>{tool='pen';pen='large'},'4':()=>{tool='pen';pen='hl'}};
  if(map[k]){map[k]();paintUI();}
});

/* ---------------- start ---------------- */
load();
function fromHash(){
  const h=location.hash||'';
  if(h.indexOf('#title-')!==0)return false;
  let t=''; try{t=decodeURIComponent(h.slice(7))}catch(e){}
  t=t.slice(0,80);
  try{history.replaceState(null,'',location.pathname+location.search)}catch(e){}
  if(!t)return false;
  const last=book.pages[book.pages.length-1];
  if(last&&!last.items.length&&!last.title){last.title=t; book.cur=book.pages.length-1;}
  else if(!(last&&last.title===t&&!last.items.length)){book.pages.push(blankPage(t)); book.cur=book.pages.length-1;}
  else book.cur=book.pages.length-1;
  page=book.pages[book.cur]; redo=[];
  return true;
}
fromHash();
addEventListener('hashchange',()=>{ if(fromHash()){ closeText(); renderAll(); save(); setStatus('New page: '+page.title); } });
addEventListener('resize',()=>{clearTimeout(window.__rz);window.__rz=setTimeout(resize,120)});
resize(); paintUI(); save();
window.__nb={get book(){return book},get page(){return page},compile,undo,redo:redoIt};
})();
