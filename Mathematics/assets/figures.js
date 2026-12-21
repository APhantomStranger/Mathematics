const FIG={};
const svg=(h,inner)=>`<svg viewBox="0 0 620 ${h}" role="img" xmlns="http://www.w3.org/2000/svg">${inner}</svg>`;
const AX='stroke="#45403A" stroke-width="1.5"', GR='stroke="#E5DFD0" stroke-width="1"',
      OR='stroke="#E77500" stroke-width="2.5" fill="none"', TX='font-family="IBM Plex Mono,monospace" font-size="12" fill="#45403A"';

FIG.numline=()=>svg(96,`
<line x1="30" y1="52" x2="590" y2="52" ${AX}/>
${[0,1,2,3,4,5,6,7,8,9,10].map(i=>{const x=30+i*56;const v=i-5;
  return `<line x1="${x}" y1="46" x2="${x}" y2="58" ${AX}/><text x="${x}" y="76" text-anchor="middle" ${TX}>${v}</text>`}).join('')}
<circle cx="310" cy="52" r="5" fill="#E77500"/>
<text x="310" y="32" text-anchor="middle" ${TX} fill="#E77500">zero</text>
<text x="120" y="32" text-anchor="middle" ${TX}>← smaller</text>
<text x="500" y="32" text-anchor="middle" ${TX}>larger →</text>`);

FIG.plane=()=>svg(260,`
${[...Array(9)].map((_,i)=>`<line x1="${110+i*50}" y1="20" x2="${110+i*50}" y2="240" ${GR}/>`).join('')}
${[...Array(5)].map((_,i)=>`<line x1="110" y1="${30+i*50}" x2="510" y2="${30+i*50}" ${GR}/>`).join('')}
<line x1="110" y1="130" x2="510" y2="130" ${AX}/>
<line x1="310" y1="20" x2="310" y2="240" ${AX}/>
<text x="516" y="134" ${TX}>x</text><text x="300" y="18" ${TX}>y</text>
<circle cx="410" cy="80" r="5" fill="#E77500"/><text x="420" y="74" ${TX} fill="#E77500">(2, 1)</text>
<line x1="310" y1="130" x2="410" y2="130" stroke="#E77500" stroke-width="2" stroke-dasharray="4 3"/>
<line x1="410" y1="130" x2="410" y2="80" stroke="#E77500" stroke-width="2" stroke-dasharray="4 3"/>
<text x="150" y="48" ${TX} fill="#8C8577">II</text><text x="460" y="48" ${TX} fill="#8C8577">I</text>
<text x="150" y="222" ${TX} fill="#8C8577">III</text><text x="460" y="222" ${TX} fill="#8C8577">IV</text>`);

FIG.slope=()=>svg(250,`
<line x1="60" y1="210" x2="570" y2="210" ${AX}/><line x1="60" y1="20" x2="60" y2="210" ${AX}/>
<path d="M80 200 Q 230 190 320 120 T 560 40" ${OR}/>
<line x1="150" y1="206" x2="448" y2="35" stroke="#45403A" stroke-width="2" stroke-dasharray="6 4"/>
<circle cx="208" cy="173" r="5" fill="#141210"/><circle cx="372" cy="79" r="5" fill="#141210"/>
<line x1="208" y1="173" x2="372" y2="173" stroke="#8C8577" stroke-width="1.5"/>
<line x1="372" y1="173" x2="372" y2="79" stroke="#8C8577" stroke-width="1.5"/>
<text x="286" y="190" text-anchor="middle" ${TX}>run</text>
<text x="382" y="130" ${TX}>rise</text>
<text x="300" y="236" text-anchor="middle" ${TX} fill="#8C8577">slide the two points together and the secant becomes the tangent</text>`);

FIG.area=()=>svg(240,`
<line x1="60" y1="200" x2="570" y2="200" ${AX}/><line x1="60" y1="20" x2="60" y2="200" ${AX}/>
${[...Array(9)].map((_,i)=>{const x=110+i*44;const h=170-Math.pow((i-4)/4,2)*110;
  return `<rect x="${x}" y="${200-h}" width="42" height="${h}" fill="#E77500" fill-opacity="0.22" stroke="#E77500" stroke-width="1.2"/>`}).join('')}
<path d="M110 60 Q 310 -6 506 60 L 506 200 L 110 200 Z" fill="none" stroke="#141210" stroke-width="2"/>
<text x="110" y="218" text-anchor="middle" ${TX}>a</text><text x="508" y="218" text-anchor="middle" ${TX}>b</text>
<text x="308" y="150" text-anchor="middle" ${TX} fill="#A85400">area under the curve</text>`);

FIG.limit=()=>svg(220,`
<line x1="60" y1="180" x2="570" y2="180" ${AX}/><line x1="60" y1="20" x2="60" y2="180" ${AX}/>
<path d="M90 160 L 290 70" ${OR}/><path d="M330 70 L 540 35" ${OR}/>
<circle cx="310" cy="70" r="6" fill="#fff" stroke="#E77500" stroke-width="2.5"/>
<line x1="310" y1="70" x2="310" y2="180" stroke="#8C8577" stroke-width="1.2" stroke-dasharray="4 3"/>
<text x="310" y="198" text-anchor="middle" ${TX}>c</text>
<text x="330" y="52" ${TX} fill="#A85400">the hole doesn't matter</text>
<text x="150" y="110" ${TX}>→</text><text x="470" y="78" ${TX}>←</text>`);

FIG.vector=()=>svg(230,`
<defs><marker id="ah" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5L0 9z" fill="#E77500"/></marker>
<marker id="ah2" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5L0 9z" fill="#141210"/></marker></defs>
${[...Array(9)].map((_,i)=>`<line x1="${110+i*50}" y1="20" x2="${110+i*50}" y2="210" ${GR}/>`).join('')}
${[...Array(5)].map((_,i)=>`<line x1="110" y1="${20+i*48}" x2="510" y2="${20+i*48}" ${GR}/>`).join('')}
<line x1="110" y1="164" x2="510" y2="164" ${AX}/><line x1="160" y1="20" x2="160" y2="210" ${AX}/>
<line x1="160" y1="164" x2="310" y2="68" stroke="#E77500" stroke-width="3" marker-end="url(#ah)"/>
<line x1="160" y1="164" x2="410" y2="116" stroke="#141210" stroke-width="3" marker-end="url(#ah2)"/>
<text x="230" y="98" ${TX} fill="#A85400">v</text><text x="330" y="128" ${TX}>w</text>
<text x="420" y="196" ${TX} fill="#8C8577">arrows: direction + length</text>`);

FIG.slopefield=()=>svg(240,`
${[...Array(8)].map((_,r)=>[...Array(11)].map((_,c)=>{
  const x=70+c*46,y=30+r*26,s=((y-130)/70)*0.9,dx=15,dy=s*13;
  return `<line x1="${x-dx}" y1="${y-dy}" x2="${x+dx}" y2="${y+dy}" stroke="#A85400" stroke-width="1.6" stroke-opacity="0.65"/>`}).join('')).join('')}
<path d="M72 206 C 200 190 330 120 566 36" stroke="#E77500" stroke-width="3" fill="none"/>
<text x="300" y="232" text-anchor="middle" ${TX} fill="#8C8577">tiny slopes everywhere; a solution follows them like a current</text>`);

FIG.unitcircle=()=>svg(300,`
<circle cx="310" cy="150" r="118" fill="none" stroke="#141210" stroke-width="2"/>
<line x1="170" y1="150" x2="450" y2="150" ${AX}/><line x1="310" y1="12" x2="310" y2="288" ${AX}/>
<line x1="310" y1="150" x2="393" y2="67" stroke="#E77500" stroke-width="3"/>
<circle cx="393" cy="67" r="5.5" fill="#E77500"/>
<line x1="393" y1="150" x2="393" y2="67" stroke="#A85400" stroke-width="2" stroke-dasharray="4 3"/>
<line x1="310" y1="150" x2="393" y2="150" stroke="#A85400" stroke-width="2" stroke-dasharray="4 3"/>
<path d="M345 150 A 35 35 0 0 0 334 125" fill="none" stroke="#45403A" stroke-width="1.5"/>
<text x="352" y="140" ${TX}>θ</text>
<text x="404" y="60" ${TX} fill="#A85400">(cos θ, sin θ)</text>
<text x="346" y="168" text-anchor="middle" ${TX} fill="#A85400">cos θ</text>
<text x="400" y="112" ${TX} fill="#A85400">sin θ</text>
<text x="310" y="290" text-anchor="middle" ${TX} fill="#8C8577">radius 1 — so the sides ARE the sine and cosine</text>`);

FIG.eigen=()=>svg(240,`
<defs><marker id="ae" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5L0 9z" fill="#E77500"/></marker>
<marker id="ag" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 1L9 5L0 9z" fill="#8C8577"/></marker></defs>
<line x1="60" y1="190" x2="560" y2="190" ${AX}/><line x1="170" y1="20" x2="170" y2="215" ${AX}/>
<line x1="170" y1="190" x2="280" y2="110" stroke="#8C8577" stroke-width="2.5" marker-end="url(#ag)"/>
<line x1="170" y1="190" x2="390" y2="30" stroke="#E77500" stroke-width="3" marker-end="url(#ae)"/>
<text x="238" y="100" ${TX} fill="#8C8577">x</text>
<text x="396" y="30" ${TX} fill="#A85400">Ax = λx</text>
<text x="300" y="214" text-anchor="middle" ${TX} fill="#8C8577">same line, just stretched — that's an eigenvector</text>`);
