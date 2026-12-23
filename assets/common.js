/* Shared across every page: bookmarks, chrome, and the topic renderer. */
const CHEAT_URL='cheatsheets.html';
const MAX_BM=40;

const SUBJECTS=[], ROUTES={}, FLAT=[];
function registerSubject(s){
  SUBJECTS.push(s); s.count=0;
  const m=(typeof SUBJECT_META!=='undefined')?SUBJECT_META.find(x=>x.id===s.id):null;
  s.page=m?m.page:'index.html';
  s.ch.forEach(c=>c.t.forEach(tp=>{
    tp.sid=s.id; tp.sname=s.name; tp.spage=s.page; tp.chap=c.c;
    tp.route='t-'+s.id+'-'+tp.i;
    ROUTES[tp.route]=tp; FLAT.push(tp); s.count++;
  }));
}
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

/* ---------------- bookmarks (shared via localStorage) ---------------- */
let BM=[];
function loadBM(){
  try{const r=localStorage.getItem('studyhall:bm'); if(r)BM=JSON.parse(r)||[];}catch(e){BM=[]}
  if(!Array.isArray(BM))BM=[];
  BM=BM.filter(x=>x&&typeof x.r==='string').slice(0,MAX_BM);
}
function saveBM(){try{localStorage.setItem('studyhall:bm',JSON.stringify(BM))}catch(e){}}
const bmIndex=r=>BM.findIndex(x=>x.r===r);
const isBM=r=>bmIndex(r)>-1;
function toggleBM(tp){
  const k=bmIndex(tp.route);
  if(k>-1){BM.splice(k,1);saveBM();paintCounts();return 'removed'}
  if(BM.length>=MAX_BM)return 'full';
  BM.push({r:tp.route,t:tp.t,s:tp.sname,c:tp.chap,p:tp.spage});
  saveBM();paintCounts();return 'added';
}
function paintCounts(){
  const c=document.getElementById('bmc'); if(c)c.textContent=BM.length;
  const s=document.getElementById('statline');
  if(s)s.textContent=(typeof TOTAL_TOPICS!=='undefined'?TOTAL_TOPICS+' topics \u00b7 ':'')+BM.length+'/'+MAX_BM+' bookmarked';
}
let toastT=null;
function toast(msg){
  const old=document.querySelector('.toast'); if(old)old.remove();
  const d=document.createElement('div'); d.className='toast'; d.textContent=msg;
  document.body.appendChild(d); clearTimeout(toastT);
  toastT=setTimeout(()=>d.remove(),2200);
}

/* ---------------- chrome ---------------- */
function chrome(active){
  document.body.insertAdjacentHTML('afterbegin',
    '<div class="regalia" aria-hidden="true">'+Array(24).fill('<i></i>').join('')+'</div>'+
    '<div class="topbar"><div class="topbar-in">'+
      '<a class="brand" href="index.html"><span class="shield"></span>The Study Hall</a>'+
      '<div class="spacer"></div>'+
      '<input class="srch" id="srch" type="text" placeholder="Search this page\u2026" aria-label="Search topics">'+
      '<div class="tnav">'+
        '<a href="index.html"><button class="'+(active==='home'?'on':'')+'">Subjects</button></a>'+
        '<a href="notebook.html"><button class="'+(active==='nb'?'on':'')+'">Notebook</button></a>'+
        '<a href="cheatsheets.html"><button class="'+(active==='cs'?'on':'')+'">Cheat Sheets</button></a>'+
        '<a href="bookmarks.html"><button class="'+(active==='bm'?'on':'')+'">Bookmarks<span class="bmcount" id="bmc">0</span></button></a>'+
      '</div></div></div>');
}
function footer(){
  document.body.insertAdjacentHTML('beforeend',
    '<div class="wrap"><footer><span>The Study Hall \u2014 six subjects, one desk. <span class="ver">v2.3</span></span><span id="statline"></span></footer></div>');
}

/* ---------------- topic renderer ---------------- */
function topicHTML(tp){
  const idx=FLAT.indexOf(tp);
  const prev=idx>0&&FLAT[idx-1].sid===tp.sid?FLAT[idx-1]:null;
  const next=idx<FLAT.length-1&&FLAT[idx+1].sid===tp.sid?FLAT[idx+1]:null;
  const on=isBM(tp.route);
  const lines=a=>'<div class="work">'+a.map(l=>'<div>'+l+'</div>').join('')+'</div>';
  return '<div class="crumb"><a href="index.html"><button>All subjects</button></a><span>\u2044</span>'+
    '<button data-nav="index">'+esc(tp.sname)+'</button><span>\u2044</span><span>'+esc(tp.chap)+'</span></div>'+
  '<article class="paper"><div class="paper-stripe"></div><div class="paper-in">'+
    '<div class="ptag">'+esc(tp.sname)+' \u00b7 '+esc(tp.chap)+'</div>'+
    '<h1>'+esc(tp.t)+'</h1><p class="plede">'+esc(tp.b)+'</p>'+
    (tp.p?'<section class="tryit"><div class="tryhead"><span class="trylab">Try it first</span>'+
        '<a class="trynb" href="notebook.html#title-'+encodeURIComponent(tp.t)+'" target="_blank" rel="noopener">Work it in the Notebook \u2197</a></div>'+
      '<p class="tryq">'+tp.p+'</p>'+
      '<p class="trynote">Give it a real attempt before you read on \u2014 even a wrong attempt teaches you more than reading the answer cold.</p>'+
      '<button class="revealbtn" data-reveal="1" aria-expanded="false">Show the solution</button>'+
      '<div class="trysol" hidden><div class="sec-h">Solution</div>'+lines(tp.s||[])+'</div></section>':'')+
    (tp.f?'<div class="formula">'+tp.f+'</div>':'')+
    '<div class="sec-h">What it means</div><p>'+tp.m+'</p>'+
    '<div class="sec-h">Why it works</div><p>'+tp.w+'</p>'+
    (tp.fig&&typeof FIG!=='undefined'&&FIG[tp.fig]?'<figure class="fig">'+FIG[tp.fig]()+'<figcaption>'+esc(tp.t)+'</figcaption></figure>':'')+
    (tp.k?'<div class="concept"><b>Concept \u2014</b> '+tp.k+'</div>':'')+
    (tp.x?'<div class="sec-h">Worked through</div>'+lines(tp.x):'')+
    (tp.x2?'<div class="sec-h">Another example</div>'+lines(tp.x2):'')+
    (tp.n?'<div class="sidenote"><b>Sidenote \u2014</b> '+tp.n+'</div>':'')+
    (tp.g?'<div class="trap"><b>Where people slip \u2014</b> '+tp.g+'</div>':'')+
    '<div class="pfoot">'+
      '<button class="bmbtn '+(on?'on':'')+'" data-bm="'+tp.route+'">'+(on?'\u2605 Bookmarked':'\u2606 Bookmark this')+'</button>'+
      '<div class="pnav">'+
        '<button '+(prev?'data-nav="'+prev.route+'"':'disabled')+'><span class="pl">Previous</span>'+(prev?esc(prev.t):'\u2014')+'</button>'+
        '<button '+(next?'data-nav="'+next.route+'"':'disabled')+'><span class="pl">Next</span>'+(next?esc(next.t):'\u2014')+'</button>'+
      '</div></div></div></article>';
}
function rowHTML(tp,sub){
  return '<button class="toprow" data-nav="'+tp.route+'">'+
    '<span class="tt">'+esc(tp.t)+'</span>'+
    '<span class="tb">'+esc(sub||tp.b)+'</span>'+
    '<span class="star '+(isBM(tp.route)?'on':'')+'" data-star="'+tp.route+'" role="button" tabindex="0" '+
      'aria-label="Bookmark '+esc(tp.t)+'">'+(isBM(tp.route)?'\u2605':'\u2606')+'</span></button>';
}

/* ---------------- subject page driver ---------------- */
function startSubjectPage(){
  const s=SUBJECTS[0], app=document.getElementById('app');
  function index(){
    app.innerHTML='<div class="crumb"><a href="index.html"><button>All subjects</button></a><span>\u2044</span><span>Part '+s.n+'</span></div>'+
      '<div class="shead"><h1>'+esc(s.name)+'</h1><p>'+esc(s.blurb)+'</p></div>'+
      s.ch.map(c=>'<div class="chapgrp"><div class="chaplab"><span class="cn">'+esc(c.c)+'</span><span class="cl"></span></div>'+
        '<div class="toplist">'+c.t.map(tp=>rowHTML(tp)).join('')+'</div></div>').join('');
  }
  function search(q){
    const n=q.toLowerCase();
    const hits=FLAT.filter(tp=>(tp.t+' '+tp.b+' '+tp.chap).toLowerCase().indexOf(n)>-1);
    app.innerHTML='<div class="crumb"><a href="index.html"><button>All subjects</button></a><span>\u2044</span>'+
      '<button data-nav="index">'+esc(s.name)+'</button><span>\u2044</span><span>Search</span></div>'+
      '<div class="shead"><h1>'+hits.length+' result'+(hits.length===1?'':'s')+'</h1>'+
      '<p>Matching \u201c'+esc(q)+'\u201d in '+esc(s.name)+'.</p></div>'+
      (hits.length?'<div class="toplist">'+hits.map(tp=>rowHTML(tp,tp.chap)).join('')+'</div>'
        :'<div class="empty"><h3>No matches here</h3><p>This box searches '+esc(s.name)+' only. Try another subject from the home page.</p></div>');
  }
  function route(){
    const h=(location.hash||'').slice(1);
    if(ROUTES[h]){app.innerHTML=topicHTML(ROUTES[h])} else {index()}
    paintCounts(); window.scrollTo({top:0,behavior:'auto'});
  }
  addEventListener('hashchange',route);
  document.addEventListener('click',e=>{
    const nav=e.target.closest('[data-nav]');
    if(nav&&!e.target.closest('[data-star]')){
      const t=nav.dataset.nav;
      if(t==='index'){location.hash=''; if(!location.hash)route();}
      else{location.hash=t}
      return;
    }
  });
  const si=document.getElementById('srch');
  let sT=null;
  si.placeholder='Search '+s.name+'\u2026';
  si.addEventListener('input',e=>{
    clearTimeout(sT); const v=e.target.value.trim();
    sT=setTimeout(()=>{ v?search(v):route(); },160);
  });
  route();
}

/* ---------------- solution reveal ---------------- */
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-reveal]'); if(!b)return;
  const sol=b.parentElement.querySelector('.trysol'); if(!sol)return;
  const open=sol.hidden; sol.hidden=!open;
  b.setAttribute('aria-expanded',open?'true':'false');
  b.textContent=open?'Hide the solution':'Show the solution';
});

/* ---------------- shared bookmark clicks ---------------- */
document.addEventListener('click',e=>{
  const st=e.target.closest('[data-star]');
  if(st){
    e.preventDefault(); e.stopPropagation();
    const tp=ROUTES[st.dataset.star]; if(!tp)return;
    const res=toggleBM(tp);
    if(res==='full'){toast('Bookmarks are full at '+MAX_BM+'. Remove one first.');return}
    st.classList.toggle('on',res==='added');
    st.textContent=res==='added'?'\u2605':'\u2606';
    toast(res==='added'?'Bookmarked':'Removed');
    if(document.body.dataset.page==='bookmarks')location.reload();
    return;
  }
  const bm=e.target.closest('[data-bm]');
  if(bm){
    const tp=ROUTES[bm.dataset.bm]; if(!tp)return;
    const res=toggleBM(tp);
    if(res==='full'){toast('Bookmarks are full at '+MAX_BM+'. Remove one first.');return}
    bm.classList.toggle('on',res==='added');
    bm.textContent=res==='added'?'\u2605 Bookmarked':'\u2606 Bookmark this';
    toast(res==='added'?'Bookmarked':'Removed');
  }
});
document.addEventListener('keydown',e=>{
  if(e.key!=='Enter'&&e.key!==' ')return;
  const st=e.target.closest&&e.target.closest('[data-star]');
  if(st){e.preventDefault();st.click()}
});
