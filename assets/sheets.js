/* Cheat Sheets: index + sheet renderer. Sheet data lives in assets/sheets/*.js
   and calls registerSheet({...}). Every rule carries: the rule, a formula,
   worked examples, WHY it works, a real-life use, and the usual trap. */
const SHEETS=[], SHEET_BY={};
function registerSheet(s){ SHEETS.push(s); SHEET_BY[s.id]=s; }

const SHEET_GROUPS=[
  {g:'Foundations', ids:['rules','times','arithmetic','integers','fractions','decimals-percents','ratios']},
  {g:'Algebra', ids:['exponents','radicals','equations','polynomials','quadratics','lines']},
  {g:'Functions, Precalculus & Trig', ids:['functions','explog','trig','geometry','precalc']},
  {g:'Beyond', ids:['calculus','stats','linalg','diffeq']}
];

function ruleCount(s){ return s.sections.reduce((n,x)=>n+x.items.length,0); }
const paras=t=>(Array.isArray(t)?t:String(t).split(/\n\n+/)).map(p=>'<p>'+p+'</p>').join('');

function sheetIndexHTML(){
  let h='<header class="cs-hero"><div class="kicker">Reference cards</div><h1>Cheat Sheets</h1>'+
    '<p class="lede">Every rule comes with an example, the reason it works, and where you would meet it in real life. '+
    'Learn the <em>why</em> and you will never have to memorise the rule again.</p></header>';
  SHEET_GROUPS.forEach(gr=>{
    h+='<section class="cs-group"><h2>'+gr.g+'</h2><div class="cs-cards">';
    gr.ids.forEach(id=>{
      if(id==='rules'){
        h+='<a class="cs-card cs-orig" href="rules-of-math.html"><span class="cs-tag">The original</span><h3>The Rules of Math</h3>'+
           '<p>40 core rules of arithmetic and algebra, each with a short proof. The first cheat sheet, in its own friendly style.</p><span class="cs-meta">40 rules</span></a>';
        return;
      }
      const s=SHEET_BY[id]; if(!s)return;
      h+='<a class="cs-card" href="#s-'+s.id+'"><span class="cs-tag">'+esc(s.sub)+'</span><h3>'+esc(s.title)+'</h3><p>'+esc(s.blurb)+'</p>'+
         '<span class="cs-meta">'+(s.custom==='times'?'12 × 12 table · ':'')+ruleCount(s)+' rules explained</span></a>';
    });
    h+='</div></section>';
  });
  return h;
}

function itemHTML(it,sid,k){
  let h='<article class="cs-item" id="'+sid+'-'+k+'"><h4>'+it.r+'</h4>';
  if(it.f)h+='<div class="cs-f">'+it.f+'</div>';
  h+='<div class="cs-cols"><div class="cs-why"><div class="cs-lab">Why it works</div>'+paras(it.why)+'</div>';
  if(it.ex&&it.ex.length)h+='<div class="cs-ex"><div class="cs-lab">Examples</div><ul>'+it.ex.map(e=>'<li>'+e+'</li>').join('')+'</ul></div>';
  h+='</div>';
  if(it.life)h+='<div class="cs-life"><span class="cs-lab">In real life</span> '+it.life+'</div>';
  if(it.trap)h+='<div class="cs-trap"><span class="cs-lab">Watch out</span> '+it.trap+'</div>';
  return h+'</article>';
}

function timesTableHTML(){
  let h='<div class="tt-wrap"><div class="tt-tools">'+
    '<button data-tt="squares">Show the squares</button>'+
    '<button data-tt="mirror">Show the mirror</button>'+
    '<label>Highlight multiples of <select id="ttmul"><option value="">—</option>'+
    Array.from({length:12},(_,i)=>'<option>'+(i+1)+'</option>').join('')+'</select></label>'+
    '<button data-tt="quiz">Quiz me</button></div>'+
    '<div class="tt-read" id="ttread" aria-live="polite">Tap any square. Its row and column light up, and you will see what the product means.</div>'+
    '<div class="tt-scroll"><table class="mtab" id="tt"><thead><tr><th class="tt-x">×</th>';
  for(let c=1;c<=12;c++)h+='<th data-c="'+c+'">'+c+'</th>';
  h+='</tr></thead><tbody>';
  for(let r=1;r<=12;r++){
    h+='<tr><th data-r="'+r+'">'+r+'</th>';
    for(let c=1;c<=12;c++)h+='<td data-r="'+r+'" data-c="'+c+'" tabindex="0">'+(r*c)+'</td>';
    h+='</tr>';
  }
  h+='</tbody></table></div>'+
    '<div class="tt-quiz" id="ttquiz" hidden><div class="tt-q" id="ttq"></div>'+
    '<input id="tta" inputmode="numeric" autocomplete="off" aria-label="Your answer"><button id="ttgo">Check</button>'+
    '<span class="tt-fb" id="ttfb" aria-live="polite"></span><span class="tt-score" id="ttscore"></span></div></div>';
  return h;
}

function wireTimes(){
  const T=document.getElementById('tt'); if(!T)return;
  const cells=[...T.querySelectorAll('td')], read=document.getElementById('ttread');
  const clearHi=()=>T.querySelectorAll('.hi,.hx').forEach(e=>e.classList.remove('hi','hx'));
  function pick(td){
    clearHi(); const r=+td.dataset.r,c=+td.dataset.c;
    T.querySelectorAll('[data-r="'+r+'"],[data-c="'+c+'"]').forEach(e=>{ if(e.tagName==='TH'||+e.dataset.r===r&&+e.dataset.c<=c||+e.dataset.c===c&&+e.dataset.r<=r)e.classList.add('hi'); });
    td.classList.add('hx');
    let extra='';
    if(r===c)extra=' It sits on the diagonal: a perfect square, an actual '+r+'-by-'+r+' square of tiles.';
    else extra=' Flip it: '+c+' × '+r+' is also '+(r*c)+'. Same rectangle, turned on its side.';
    if(r>=10||c>=10){const big=Math.max(r,c),small=Math.min(r,c); if(big===12)extra+=' Trick: 12 × '+small+' = 10 × '+small+' + 2 × '+small+' = '+(10*small)+' + '+(2*small)+'.'; if(big===11&&small<10)extra+=' Trick: 11 × '+small+' = 10 × '+small+' + '+small+'.';}
    if((r===9||c===9)&&Math.min(r,c)<=10){const o=r===9?c:r; extra+=' Nines: 9 × '+o+' = 10 × '+o+' − '+o+' = '+(10*o)+' − '+o+'.';}
    read.innerHTML='<b>'+r+' × '+c+' = '+(r*c)+'</b> means '+r+' groups of '+c+' (or '+c+' groups of '+r+').'+extra;
  }
  T.addEventListener('click',e=>{const td=e.target.closest('td'); if(td)pick(td);});
  T.addEventListener('keydown',e=>{const td=e.target.closest('td'); if(!td)return; if(e.key==='Enter'||e.key===' '){e.preventDefault();pick(td);}});
  document.querySelector('.tt-tools').addEventListener('click',e=>{
    const b=e.target.closest('button[data-tt]'); if(!b)return; const k=b.dataset.tt;
    if(k==='quiz'){const q=document.getElementById('ttquiz'); q.hidden=!q.hidden; b.classList.toggle('on',!q.hidden); if(!q.hidden)newQ(); return;}
    b.classList.toggle('on');
    if(k==='squares')cells.forEach(td=>td.classList.toggle('sq',b.classList.contains('on')&&td.dataset.r===td.dataset.c));
    if(k==='mirror'){const on=b.classList.contains('on'); cells.forEach(td=>td.classList.toggle('lo',on&&+td.dataset.r>+td.dataset.c));
      read.innerHTML=on?'The faded half is a mirror image of the bright half: <b>a × b = b × a</b>. That cuts the facts you need to learn from 144 to 78.':read.innerHTML;}
  });
  document.getElementById('ttmul').addEventListener('change',e=>{
    const m=+e.target.value; cells.forEach(td=>td.classList.toggle('ml',m>0&&(+td.textContent)%m===0));
    if(m)read.innerHTML='Every lit square is a multiple of <b>'+m+'</b>. They appear in row '+m+' and column '+m+', and anywhere else the product happens to be divisible by '+m+'.';
  });
  let qa=0,qb=0,right=0,tries=0;
  function newQ(){if(!document.getElementById('ttq'))return; qa=1+Math.floor(Math.random()*12); qb=1+Math.floor(Math.random()*12);
    document.getElementById('ttq').textContent=qa+' × '+qb+' = ?'; const a=document.getElementById('tta'); a.value=''; a.focus(); document.getElementById('ttfb').textContent='';}
  function check(){const a=document.getElementById('tta'), v=parseInt(a.value,10), fb=document.getElementById('ttfb'); if(isNaN(v))return;
    tries++; if(v===qa*qb){right++; fb.textContent='Right!'; fb.className='tt-fb ok'; setTimeout(newQ,700);}
    else{fb.textContent='Not quite: '+qa+' × '+qb+' = '+(qa*qb)+'. Think '+qa+' groups of '+qb+'.'; fb.className='tt-fb no'; setTimeout(newQ,2200);}
    document.getElementById('ttscore').textContent=right+' / '+tries;}
  document.getElementById('ttgo').addEventListener('click',check);
  document.getElementById('tta').addEventListener('keydown',e=>{if(e.key==='Enter')check();});
}

function sheetHTML(s){
  const order=SHEET_GROUPS.flatMap(g=>g.ids).filter(id=>SHEET_BY[id]);
  const i=order.indexOf(s.id), prev=SHEET_BY[order[i-1]], next=SHEET_BY[order[i+1]];
  let h='<nav class="cs-crumb"><a href="#">← All cheat sheets</a><button class="cs-print" onclick="window.print()">Print this sheet</button></nav>'+
    '<header class="cs-hero"><div class="kicker">'+esc(s.sub)+' · cheat sheet</div><h1>'+esc(s.title)+'</h1><p class="lede">'+s.intro+'</p></header>';
  h+='<div class="cs-jump">'+s.sections.map((x,k)=>'<a href="#s-'+s.id+'/'+k+'">'+esc(x.h)+'</a>').join('')+'</div>';
  if(s.custom==='times')h+=timesTableHTML();
  s.sections.forEach((x,k)=>{
    h+='<section class="cs-sec" id="sec-'+s.id+'-'+k+'"><h2>'+esc(x.h)+'</h2>'+(x.note?'<p class="cs-note">'+x.note+'</p>':'');
    x.items.forEach((it,j)=>h+=itemHTML(it,s.id,k+'-'+j));
    h+='</section>';
  });
  h+='<nav class="cs-pn">'+(prev?'<a href="#s-'+prev.id+'">← '+esc(prev.title)+'</a>':'<span></span>')+(next?'<a href="#s-'+next.id+'">'+esc(next.title)+' →</a>':'<span></span>')+'</nav>';
  return h;
}

function routeSheets(){
  const app=document.getElementById('app'), h=decodeURIComponent(location.hash.slice(1));
  const m=h.match(/^s-([a-z-]+)(?:\/(\d+))?$/);
  const s=m&&SHEET_BY[m[1]];
  if(s){
    if(app.dataset.cur!==s.id){app.innerHTML=sheetHTML(s); app.dataset.cur=s.id; document.title=s.title+' — Cheat Sheets — The Study Hall'; wireTimes();}
    const target=m[2]!=null?document.getElementById('sec-'+s.id+'-'+m[2]):null;
    if(target)target.scrollIntoView({behavior:'smooth',block:'start'}); else if(m[2]==null)window.scrollTo(0,0);
  }else{
    app.innerHTML=sheetIndexHTML(); app.dataset.cur=''; document.title='Cheat Sheets — The Study Hall'; window.scrollTo(0,0);
  }
  const q=document.getElementById('srch'); if(q&&q.value)filterSheets(q.value);
}

/* the top-bar search filters whatever is on screen */
function filterSheets(q){
  q=q.trim().toLowerCase();
  const items=document.querySelectorAll('.cs-item, .cs-card');
  items.forEach(el=>{el.hidden=!!q&&!el.textContent.toLowerCase().includes(q);});
  document.querySelectorAll('.cs-sec, .cs-group').forEach(sec=>{
    const vis=[...sec.querySelectorAll('.cs-item, .cs-card')].some(x=>!x.hidden); sec.hidden=!!q&&!vis;
  });
}

function startSheetsPage(){
  addEventListener('hashchange',routeSheets);
  const q=document.getElementById('srch');
  if(q){q.placeholder='Search the cheat sheets\u2026'; q.addEventListener('input',()=>filterSheets(q.value));}
  routeSheets();
}
