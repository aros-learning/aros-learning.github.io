/* ---------- schémas ---------- */
var S={};
S.aa=()=>`<svg viewBox="0 0 360 180" class="sv" role="img" aria-label="Structure générale d'un acide aminé">
<line class="ink" x1="118" y1="90" x2="160" y2="90"/><line class="ink" x1="200" y1="90" x2="242" y2="90"/><line class="ink" x1="180" y1="56" x2="180" y2="74"/><line class="ink" x1="180" y1="102" x2="180" y2="122"/>
<text x="180" y="50" text-anchor="middle" class="b">H</text><text x="112" y="96" text-anchor="end" class="b">H₂N</text><text x="180" y="96" text-anchor="middle" class="b">Cα</text><text x="248" y="96" class="b">COOH</text><text x="180" y="142" text-anchor="middle" class="b">R</text>
<text x="78" y="120" text-anchor="middle" class="s">fonction amine</text><text x="276" y="120" text-anchor="middle" class="s">fonction acide</text><text x="180" y="166" text-anchor="middle" class="s">chaîne latérale, propre à chaque acide aminé</text></svg>`;
S.mm=()=>{let d="";for(let s=0;s<=290;s+=5){const v=140*s/(60+s);d+=(s?"L":"M")+(40+s)+","+(190-v).toFixed(1)}
return `<svg viewBox="0 0 360 220" class="sv" role="img" aria-label="Courbe de Michaelis-Menten">
<line class="ax" x1="40" y1="190" x2="345" y2="190"/><line class="ax" x1="40" y1="190" x2="40" y2="15"/>
<line class="ax ds" x1="40" y1="50" x2="340" y2="50"/><line class="ax ds" x1="40" y1="120" x2="100" y2="120"/><line class="ax ds" x1="100" y1="120" x2="100" y2="190"/>
<path class="cv" d="${d}"/><circle class="pt" cx="100" cy="120" r="4"/>
<text x="300" y="42">Vmax</text><text x="46" y="112">Vmax/2</text><text x="100" y="206" text-anchor="middle">Km</text><text x="340" y="206" text-anchor="end">[S]</text><text x="30" y="22" text-anchor="end">v</text></svg>`};
S.lb=()=>`<svg viewBox="0 0 360 220" class="sv" role="img" aria-label="Représentation de Lineweaver-Burk">
<line class="ax" x1="20" y1="170" x2="345" y2="170"/><line class="ax" x1="160" y1="200" x2="160" y2="15"/>
<line class="cv" x1="70" y1="190" x2="330" y2="16.7"/><line class="cv2 ds" x1="125" y1="176.7" x2="240" y2="23.3"/>
<circle cx="100" cy="170" r="4" class="pt"/><circle cx="160" cy="130" r="4" class="pt"/>
<text x="100" y="190" text-anchor="middle">−1/Km</text><text x="168" y="150">1/Vmax</text><text x="340" y="190" text-anchor="end">1/[S]</text><text x="168" y="24">1/v</text></svg>`;
S.memb=()=>{let h="";for(let x=20;x<=340;x+=20){if(x>140&&x<220)continue;
h+=`<line class="tail" x1="${x-3}" y1="62" x2="${x-3}" y2="96"/><line class="tail" x1="${x+3}" y1="62" x2="${x+3}" y2="96"/><circle class="head" cx="${x}" cy="56" r="7"/>`;
h+=`<line class="tail" x1="${x-3}" y1="104" x2="${x-3}" y2="138"/><line class="tail" x1="${x+3}" y1="104" x2="${x+3}" y2="138"/><circle class="head" cx="${x}" cy="144" r="7"/>`}
return `<svg viewBox="0 0 360 200" class="sv" role="img" aria-label="Bicouche phospholipidique avec une protéine transmembranaire">
<text x="12" y="24">Milieu extracellulaire</text>${h}<rect x="150" y="32" width="60" height="136" rx="20" class="soft"/>
<text x="180" y="96" text-anchor="middle">protéine</text><text x="180" y="110" text-anchor="middle" class="s">canal</text><text x="12" y="190">Cytoplasme</text></svg>`};
S.cell=()=>`<svg viewBox="0 0 400 240" class="sv" role="img" aria-label="Cellule eucaryote et ses organites">
<ellipse cx="160" cy="122" rx="145" ry="104" class="soft"/>
<circle cx="110" cy="122" r="42" fill="var(--card)" stroke="var(--pri)" stroke-width="2"/><circle cx="100" cy="114" r="11" fill="var(--pri)"/>
<path class="ink" d="M162,66 q14,-9 28,0 t28,0 M162,80 q14,-9 28,0 t28,0 M162,94 q14,-9 28,0 t28,0"/>
<g class="dot"><circle cx="169" cy="63" r="2.4"/><circle cx="183" cy="63" r="2.4"/><circle cx="197" cy="71" r="2.4"/><circle cx="211" cy="71" r="2.4"/><circle cx="169" cy="77" r="2.4"/><circle cx="197" cy="85" r="2.4"/><circle cx="211" cy="85" r="2.4"/><circle cx="183" cy="91" r="2.4"/></g>
<path class="ink" d="M216,116 q22,-14 44,0 M216,125 q22,-14 44,0 M216,134 q22,-14 44,0 M216,143 q22,-14 44,0"/>
<circle cx="280" cy="102" r="6" class="ink"/><circle cx="272" cy="160" r="6" class="ink"/>
<ellipse cx="185" cy="186" rx="34" ry="15" class="ink"/><path class="ink" d="M158,186 l6,-8 l6,16 l6,-16 l6,16 l6,-16 l6,16 l6,-16 l6,8"/>
<line class="lead" x1="58" y1="38" x2="88" y2="86"/><text x="14" y="32">Noyau</text>
<line class="lead" x1="232" y1="44" x2="212" y2="62"/><text x="226" y="38">REG</text>
<line class="lead" x1="316" y1="128" x2="262" y2="126"/><text x="320" y="132">Golgi</text>
<line class="lead" x1="316" y1="86" x2="286" y2="99"/><text x="320" y="88">Vésicule</text>
<line class="lead" x1="316" y1="202" x2="220" y2="190"/><text x="306" y="206">Mitochondrie</text></svg>`;
S.cycle=()=>{const cx=180,cy=120,r=80,P=(a,R)=>[cx+R*Math.sin(a*Math.PI/180),cy-R*Math.cos(a*Math.PI/180)];
const arc=(a0,a1,cl)=>{const[p,q]=[P(a0,r),P(a1,r)];return `<path d="M${p[0].toFixed(1)},${p[1].toFixed(1)} A${r},${r} 0 ${a1-a0>180?1:0} 1 ${q[0].toFixed(1)},${q[1].toFixed(1)}" fill="none" stroke="${cl}" stroke-width="22"/>`};
const lab=(a,t,s,anc)=>{const p=P(a,118);return `<text x="${p[0].toFixed(0)}" y="${p[1].toFixed(0)}" text-anchor="${anc}" class="b">${t}</text><text x="${p[0].toFixed(0)}" y="${(p[1]+15).toFixed(0)}" text-anchor="${anc}" class="s">${s}</text>`};
return `<svg viewBox="0 -14 360 268" class="sv" role="img" aria-label="Cycle cellulaire">
${arc(0,150,"#2F8A4E")}${arc(155,265,"#2B7FB0")}${arc(270,320,"#A77712")}${arc(325,355,"#C43D4B")}
${lab(75,"G1","croissance","start")}${lab(210,"S","réplication de l'ADN","middle")}${lab(295,"G2","préparation","end")}${lab(340,"M","mitose","middle")}
<text x="180" y="117" text-anchor="middle" style="font-weight:600">Interphase</text><text x="180" y="133" text-anchor="middle" class="s">G1 + S + G2</text></svg>`};
S.adn=()=>{const yb=x=>160-0.2895*(x-20);let lag="";[[100,62],[148,110],[196,158]].forEach(([a,b])=>{lag+=`<line class="cv2" x1="${a}" y1="${(yb(a)+12).toFixed(1)}" x2="${b}" y2="${(yb(b)+12).toFixed(1)}" marker-end="url(#ar2)"/>`});
return `<svg viewBox="0 0 360 210" class="sv" role="img" aria-label="Fourche de réplication de l'ADN">
<defs><marker id="ar1" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--pri)"/></marker><marker id="ar2" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--acc)"/></marker></defs>
<line class="ink" x1="20" y1="40" x2="210" y2="95"/><line class="ink" x1="20" y1="160" x2="210" y2="105"/><line class="ink" x1="210" y1="95" x2="340" y2="95"/><line class="ink" x1="210" y1="105" x2="340" y2="105"/>
<line class="cv" x1="34" y1="56" x2="190" y2="101" marker-end="url(#ar1)"/>${lag}
<text x="12" y="36" class="s">3'</text><text x="12" y="174" class="s">5'</text><text x="344" y="91" class="s">5'</text><text x="344" y="119" class="s">3'</text>
<text x="40" y="24">brin précoce : continu</text><text x="40" y="200">brin tardif : fragments d'Okazaki</text><text x="340" y="80" text-anchor="end" class="s">la fourche avance →</text></svg>`};
S.osmo=()=>{const dots=[[80,150],[120,135],[150,165],[205,130],[225,160],[245,140],[265,165],[285,128],[300,152],[215,105],[262,110],[300,100]];
return `<svg viewBox="0 0 360 214" class="sv" role="img" aria-label="Osmose entre deux compartiments">
<rect x="40" y="92" width="140" height="88" class="water"/><rect x="180" y="72" width="140" height="108" class="water"/>
<path class="ink" d="M40,50 V180 H320 V50"/><line x1="180" y1="50" x2="180" y2="180" stroke="var(--acc)" stroke-width="2" stroke-dasharray="5 4"/>
${dots.map(([x,y])=>`<circle class="dot" cx="${x}" cy="${y}" r="5"/>`).join("")}
<text x="180" y="30" text-anchor="middle">l'eau traverse la membrane →</text><text x="110" y="200" text-anchor="middle" class="s">peu concentré</text><text x="250" y="200" text-anchor="middle" class="s">très concentré</text></svg>`};
S.decay=()=>{let d="";for(let x=40;x<=340;x+=4){d+=(x>40?"L":"M")+x+","+(180-150*Math.pow(2,-(x-40)/60)).toFixed(1)}
const g=[[100,105,"T","N₀/2"],[160,142.5,"2T","N₀/4"],[220,161.3,"3T","N₀/8"]];
return `<svg viewBox="0 0 360 210" class="sv" role="img" aria-label="Décroissance radioactive">
<line class="ax" x1="40" y1="180" x2="345" y2="180"/><line class="ax" x1="40" y1="180" x2="40" y2="18"/>
${g.map(([x,y,t,n])=>`<line class="ax ds" x1="40" y1="${y}" x2="${x}" y2="${y}"/><line class="ax ds" x1="${x}" y1="${y}" x2="${x}" y2="180"/><text x="${x}" y="196" text-anchor="middle">${t}</text><text x="34" y="${y+4}" text-anchor="end">${n}</text>`).join("")}
<path class="cv" d="${d}"/><text x="34" y="34" text-anchor="end">N₀</text><text x="340" y="196" text-anchor="end">temps</text></svg>`};
S.gauss=()=>{const f=x=>170-130*Math.exp(-(((x-180)/45)**2)/2);let d="",a="M92,170";for(let x=0;x<=360;x+=4)d+=(x?"L":"M")+x+","+f(x).toFixed(1);for(let x=92;x<=268;x+=4)a+="L"+x+","+f(x).toFixed(1);a+="L268,170Z";
return `<svg viewBox="0 0 360 200" class="sv" role="img" aria-label="Loi normale et intervalle à 95 %">
<path class="area" d="${a}"/><path class="cv" d="${d}"/><line class="ax" x1="0" y1="170" x2="360" y2="170"/>
<line class="ax ds" x1="180" y1="40" x2="180" y2="170"/>
<text x="180" y="186" text-anchor="middle">μ</text><text x="92" y="186" text-anchor="middle">μ − 1,96σ</text><text x="268" y="186" text-anchor="middle">μ + 1,96σ</text>
<text x="180" y="125" text-anchor="middle" class="b">95 %</text><text x="40" y="150" text-anchor="middle" class="s">2,5 %</text><text x="320" y="150" text-anchor="middle" class="s">2,5 %</text></svg>`};
S.pa=()=>`<svg viewBox="0 0 360 210" class="sv" role="img" aria-label="Potentiel d'action">
<line class="ax" x1="40" y1="185" x2="345" y2="185"/><line class="ax" x1="40" y1="185" x2="40" y2="18"/>
<line class="ax ds" x1="40" y1="132" x2="340" y2="132"/><line class="ax ds" x1="40" y1="66" x2="340" y2="66"/>
<path class="cv" d="M40,150 L100,150 C108,150 110,140 114,130 C122,100 130,30 140,30 C150,30 158,120 168,150 C176,170 188,170 200,166 C215,160 225,150 240,150 L340,150"/>
<text x="34" y="34" text-anchor="end">+30</text><text x="34" y="70" text-anchor="end">0</text><text x="34" y="154" text-anchor="end">−70</text><text x="10" y="14" class="s">mV</text>
<text x="124" y="62" text-anchor="end">Na⁺ entre</text><text x="158" y="62">K⁺ sort</text><text x="250" y="126">seuil −55 mV</text><text x="250" y="166" class="s">repos</text><text x="196" y="200" text-anchor="middle" class="s">hyperpolarisation</text><text x="340" y="202" text-anchor="end" class="s">temps</text></svg>`;
S.circ=()=>{const B="#3D6FD1",R="#D23F3F";
const box=(x,y,t,c)=>`<rect x="${x}" y="${y}" width="96" height="48" rx="10" fill="${c}"/><text x="${x+48}" y="${y+29}" text-anchor="middle" class="w" style="fill:#fff">${t}</text>`;
return `<svg viewBox="0 0 360 250" class="sv" role="img" aria-label="Petite et grande circulation">
<defs><marker id="ab" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" fill="${B}"/></marker><marker id="arr" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" fill="${R}"/></marker></defs>
<rect x="130" y="8" width="100" height="34" rx="10" class="soft"/><text x="180" y="30" text-anchor="middle">Poumons</text>
<rect x="130" y="206" width="100" height="34" rx="10" class="soft"/><text x="180" y="228" text-anchor="middle">Organes</text>
${box(62,78,"OD",B)}${box(62,132,"VD",B)}${box(202,78,"OG",R)}${box(202,132,"VG",R)}
<path d="M62,156 H20 V25 H126" fill="none" stroke="${B}" stroke-width="2.5" marker-end="url(#ab)"/>
<path d="M230,25 H340 V102 H302" fill="none" stroke="${R}" stroke-width="2.5" marker-end="url(#arr)"/>
<path d="M298,156 H340 V223 H234" fill="none" stroke="${R}" stroke-width="2.5" marker-end="url(#arr)"/>
<path d="M130,223 H42 V102 H58" fill="none" stroke="${B}" stroke-width="2.5" marker-end="url(#ab)"/>
<text x="26" y="52" class="s">artère pulm.</text><text x="270" y="52" class="s">veines pulm.</text><text x="300" y="196" class="s">aorte</text><text x="48" y="196" class="s">veines caves</text></svg>`};
S.ph=()=>{const y=p=>190-12.1*p;let d=`M40,${y(2.9).toFixed(1)}`;for(let f=0.01;f<=0.99;f+=0.02){d+=`L${(40+200*f).toFixed(1)},${y(4.8+Math.log10(f/(1-f))).toFixed(1)}`}d+=`L240,${y(8.7)} L246,${y(11)} L260,${y(11.8)} L330,${y(12.4)}`;
return `<svg viewBox="0 0 360 214" class="sv" role="img" aria-label="Courbe de titrage d'un acide faible">
<rect x="100" y="20" width="80" height="170" class="area"/>
<line class="ax" x1="40" y1="190" x2="345" y2="190"/><line class="ax" x1="40" y1="190" x2="40" y2="16"/>
<line class="ax ds" x1="40" y1="${y(4.8)}" x2="140" y2="${y(4.8)}"/><line class="ax ds" x1="140" y1="${y(4.8)}" x2="140" y2="190"/><line class="ax ds" x1="240" y1="${y(8.7)}" x2="240" y2="190"/>
<path class="cv" d="${d}"/><circle class="pt" cx="140" cy="${y(4.8)}" r="4"/>
<text x="140" y="34" text-anchor="middle" class="s">zone tampon</text><text x="34" y="${y(4.8)+4}" text-anchor="end">pKa</text><text x="34" y="24" text-anchor="end">pH</text>
<text x="140" y="206" text-anchor="middle">V½éq</text><text x="240" y="206" text-anchor="middle">Véq</text><text x="340" y="206" text-anchor="end" class="s">base ajoutée</text></svg>`};
S.t2=()=>{const c=(x,y,t,b)=>`<text x="${x}" y="${y}" text-anchor="middle"${b?' style="font-weight:600"':""}>${t}</text>`;
return `<svg viewBox="0 0 360 184" class="sv" role="img" aria-label="Tableau de contingence d'un test diagnostique">
<rect x="110" y="40" width="125" height="50" class="soft"/><rect x="235" y="90" width="125" height="50" class="soft"/>
<path class="ax" d="M110,40 H360 M0,90 H360 M0,140 H360 M110,0 V180 M235,0 V180"/>
${c(172,26,"Malades",1)}${c(297,26,"Non malades",1)}${c(55,70,"Test +",1)}${c(55,120,"Test −",1)}${c(55,166,"Total",1)}
${c(172,70,"VP = 90")}${c(297,70,"FP = 40")}${c(172,120,"FN = 10")}${c(297,120,"VN = 860")}${c(172,166,"100")}${c(297,166,"900")}</svg>`};


var CAP={lb:"Trait plein : sans inhibiteur. Pointillés : avec inhibiteur compétitif (même 1/Vmax, −1/Km plus proche de zéro).",t2:"Test évalué chez 100 malades et 900 non-malades.",circ:"Bleu : sang pauvre en O₂. Rouge : sang oxygéné. Vue de face : le cœur droit est à gauche du schéma.",memb:"Têtes hydrophiles (cercles) vers l'eau, queues hydrophobes au centre."};
/* tampon encreur : patte d'Aros au centre, texte circulaire */
var STAMP=function(uid,col){col=col||"#0F6E78";const id="stp"+uid;
const toe=(x,y,r)=>`<ellipse cx="${x}" cy="${y}" rx="5.4" ry="7" transform="rotate(${r} ${x} ${y})" fill="${col}"/>`;
return `<svg viewBox="0 0 100 100" role="img" aria-label="Tampon : approuvé par Aros" style="transform:rotate(-12deg)"><defs><path id="${id}" d="M50,50 m-36,0 a36,36 0 1,1 72,0 a36,36 0 1,1 -72,0"/>
<filter id="${id}f"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="4"/><feColorMatrix values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 -0.9 1.45"/><feComposite in="SourceGraphic" operator="in"/></filter></defs>
<g filter="url(#${id}f)" opacity=".88"><circle cx="50" cy="50" r="47" fill="none" stroke="${col}" stroke-width="3"/><circle cx="50" cy="50" r="28" fill="none" stroke="${col}" stroke-width="1.4"/>
<text font-family="Outfit,'Inter Display',Inter,sans-serif" font-size="9.2" font-weight="800" letter-spacing="1.1" fill="${col}"><textPath href="#${id}" startOffset="0">DOC ★ APPROUVÉ PAR AROS ★</textPath></text>
<path d="M50 52c-7 0-13 6-13 11c0 4 3 6 7 6c3 0 4-1.5 6-1.5s3 1.5 6 1.5c4 0 7-2 7-6c0-5-6-11-13-11z" fill="${col}"/>${toe(35.5,45,-28)}${toe(44.5,36.5,-10)}${toe(55.5,36.5,10)}${toe(64.5,45,28)}</g></svg>`};
/* ---------- formules développées ----------
   MOL(largeur, hauteur, atomes [[x,y,"label",classe?]], liaisons [[i,j,type]], extra, titre)
   type : 1 simple, 2 double, 3 triple, "w" coin (vers l'avant), "h" hachures (vers l'arrière), "d" liaison hydrogène */
function MOL(W,H,A,B,extra,aria){
const tw=s=>[...s].reduce((t,c)=>t+(/[₀-₉⁰-⁹⁺⁻']/.test(c)?5:/[A-Z]/.test(c)?10:7.8),0);
const rad=a=>{const l=a[2]||"";return l?{rx:tw(l)/2+3,ry:10}:null};
const cut=(a,dx,dy)=>{const r=rad(a);if(!r)return 0;const L=Math.hypot(dx,dy);return 1/Math.sqrt((dx/L/r.rx)**2+(dy/L/r.ry)**2)};
let s="";
B.forEach(([i,j,t])=>{const a=A[i],b=A[j],dx=b[0]-a[0],dy=b[1]-a[1],L=Math.hypot(dx,dy),ux=dx/L,uy=dy/L,c1=cut(a,dx,dy),c2=cut(b,-dx,-dy);
const x1=a[0]+ux*c1,y1=a[1]+uy*c1,x2=b[0]-ux*c2,y2=b[1]-uy*c2,px=-uy,py=ux,f=v=>v.toFixed(1);
const ln=(o,cl)=>`<line class="${cl||"bd"}" x1="${f(x1+px*o)}" y1="${f(y1+py*o)}" x2="${f(x2+px*o)}" y2="${f(y2+py*o)}"/>`;
if(t===2)s+=ln(-2.6)+ln(2.6);else if(t===3)s+=ln(-3.4)+ln(0)+ln(3.4);
else if(t==="w")s+=`<polygon class="wd" points="${f(x1)},${f(y1)} ${f(x2+px*4)},${f(y2+py*4)} ${f(x2-px*4)},${f(y2-py*4)}"/>`;
else if(t==="h"){for(let k=1;k<=6;k++){const q=k/6.5,w=q*4.2,cx=x1+(x2-x1)*q,cy=y1+(y2-y1)*q;s+=`<line class="bd" x1="${f(cx+px*w)}" y1="${f(cy+py*w)}" x2="${f(cx-px*w)}" y2="${f(cy-py*w)}"/>`}}
else if(t==="d")s+=ln(0,"hb");else if(t==="x")s+=ln(0,"bdx");else s+=ln(0)});
A.forEach(a=>{if(a[2])s+=`<text x="${a[0]}" y="${a[1]+5}" text-anchor="middle" class="at ${a[3]||(/^C/.test(a[2])?"":/O/.test(a[2])?"aO":/N/.test(a[2])?"aN":"")}">${a[2]}</text>`});
return `<svg viewBox="0 0 ${W} ${H}" class="sv mol" role="img" aria-label="${aria}">${s}${extra||""}</svg>`}

/* acide aminé selon le pH */
S.zwit=()=>{let A=[],B=[],ex="";const rows=[["H₃N⁺","OH","pH < pKa₁ (≈ 2)","charge +1 : cation"],["H₃N⁺","O⁻","pH = pHi","charge 0 : zwitterion"],["H₂N","O⁻","pH > pKa₂ (≈ 9)","charge −1 : anion"]];
rows.forEach((r,k)=>{const y=52+k*104,o=A.length;
A.push([42,y,r[0]],[98,y,"C"],[98,y-30,"H"],[98,y+31,"R"],[148,y,"C"],[176,y-24,"O"],[180,y+24,r[1]]);
B.push([o,o+1],[o+1,o+2],[o+1,o+3],[o+1,o+4],[o+4,o+5,2],[o+4,o+6]);
ex+=`<text x="222" y="${y-4}" style="font-weight:700">${r[2]}</text><text x="222" y="${y+13}" class="s">${r[3]}</text>`+(k<2?`<line class="ax" x1="10" y1="${y+52}" x2="350" y2="${y+52}" stroke-dasharray="2 4"/>`:"")});
return MOL(360,312,A,B,ex,"Formes d'un acide aminé selon le pH")};

/* formation d'un dipeptide */
S.pep=()=>MOL(360,200,[[30,112,"H₂N"],[82,112,"C"],[82,80,"H"],[82,144,"R₁"],[132,112,"C"],[132,74,"O"],[184,112,"N"],[184,144,"H"],[236,112,"C"],[236,80,"H"],[236,144,"R₂"],[298,112,"COOH"]],
[[0,1],[1,2],[1,3],[1,4],[4,5,2],[4,6,"x"],[6,7],[6,8],[8,9],[8,10],[8,11]],
`<rect x="112" y="58" width="92" height="104" rx="10" fill="none" stroke="var(--acc)" stroke-width="1.6" stroke-dasharray="5 4"/>
<text x="180" y="26" text-anchor="middle" style="font-weight:600">AA₁ + AA₂ → dipeptide + H₂O</text><text x="158" y="182" text-anchor="middle" class="s" style="fill:var(--acc);font-weight:600">liaison peptidique</text>
<text x="34" y="182" text-anchor="middle" class="s">N-terminal</text><text x="298" y="182" text-anchor="middle" class="s">C-terminal</text>`,"Dipeptide et liaison peptidique");

/* glucose et fructose en projection de Fischer */
S.oses=()=>{const A=[],B=[];let ex="";
const fis=(c,top,rows,ket,name,sub)=>{const o=A.length;const ys=[38,74,108,142,176,210];
A.push([c,ys[0],top,top==="CHO"?"fx":""]);
for(let i=1;i<5;i++)A.push([c,ys[i],""]);
A.push([c,ys[5],"CH₂OH"]);
for(let i=0;i<5;i++)B.push([o+i,o+i+1]);
rows.forEach((r,i)=>{const y=ys[i+1],p=o+i+1;if(i===0&&ket){const q=A.length;A.push([c+40,y,"O","fx"]);B.push([p,q,2]);return}
const L=A.length;A.push([c-40,y,r[0]],[c+40,y,r[1]]);B.push([p,L],[p,L+1])});
ex+=`<text x="${c}" y="240" text-anchor="middle" style="font-weight:700">${name}</text><text x="${c}" y="256" text-anchor="middle" class="s">${sub}</text>`};
fis(95,"CHO",[["H","OH"],["HO","H"],["H","OH"],["H","OH"]],false,"D-glucose","aldose : aldéhyde en C1");
fis(265,"CH₂OH",[["",""],["HO","H"],["H","OH"],["H","OH"]],true,"D-fructose","cétose : cétone en C2");
return MOL(360,266,A,B,ex,"Glucose et fructose en projection de Fischer")};

/* cyclisation : beta-D-glucopyranose (Haworth) */
S.cyc=()=>MOL(360,230,[[262,122,""],[222,150,""],[142,150,""],[102,122,""],[142,94,""],[222,94,"O"],
[262,88,"OH","fx"],[262,156,"H"],[222,184,"OH"],[222,120,"H"],[142,116,"OH"],[142,184,"H"],[102,156,"OH"],[102,88,"H"],[142,58,"CH₂OH"]],
[[0,1],[2,3],[3,4],[4,5],[5,0],[1,2,"x"],[0,6],[0,7],[1,8],[1,9],[2,10],[2,11],[3,12],[3,13],[4,14]],
`<line class="bdx" x1="222" y1="150" x2="142" y2="150"/><text x="272" y="128" class="s">C1</text>
<text x="180" y="218" text-anchor="middle" class="s">β-D-glucopyranose (représentation de Haworth)</text>`,"Glucose cyclique");

/* phospholipide */
S.plip=()=>{const zig=(x0,kink)=>{let p=`M${x0},100`,x=x0,y=100;for(let k=0;k<11;k++){y+=10;x=(k%2?x0:x0+7);if(kink&&k>=5)x+=(k-4)*4.2;p+=` L${x.toFixed(1)},${y}`}return p};
return `<svg viewBox="0 0 360 230" class="sv mol" role="img" aria-label="Structure d'un phospholipide">
<circle cx="120" cy="35" r="31" class="soft"/><text x="120" y="32" text-anchor="middle" class="s" style="font-size:10.5px">phosphate</text><text x="120" y="46" text-anchor="middle" class="s" style="font-size:10.5px">+ choline</text>
<rect x="94" y="70" width="52" height="26" rx="6" fill="var(--card)" stroke="var(--mute)"/><text x="120" y="88" text-anchor="middle" class="s">glycérol</text><line class="bd" x1="120" y1="66" x2="120" y2="70"/>
<path class="bd" fill="none" d="${zig(106,false)}"/><path class="bd" fill="none" d="${zig(130,true)}"/>
<line class="lead" x1="153" y1="38" x2="190" y2="38"/><text x="194" y="42">tête hydrophile (polaire)</text>
<line class="lead" x1="156" y1="160" x2="190" y2="160"/><text x="194" y="156">queues hydrophobes :</text><text x="194" y="172" class="s">deux acides gras</text>
<text x="194" y="206" class="s" style="fill:var(--acc)">double liaison cis : coude</text><line class="lead" x1="190" y1="202" x2="152" y2="170"/></svg>`};

/* paires de bases */
S.bases=()=>{const pair=(y,l,r,n)=>{let s=`<rect x="58" y="${y-17}" width="118" height="34" rx="8" class="soft"/><rect x="206" y="${y-17}" width="96" height="34" rx="8" class="soft" style="fill:light-dark(rgba(217,80,44,.10),rgba(255,138,102,.14));stroke:var(--acc)"/>
<text x="117" y="${y+5}" text-anchor="middle" style="font-weight:700">${l}</text><text x="254" y="${y+5}" text-anchor="middle" style="font-weight:700">${r}</text>`;
for(let k=0;k<n;k++){const yy=y+(k-(n-1)/2)*9;s+=`<line class="hb" x1="176" y1="${yy}" x2="206" y2="${yy}"/>`}return s};
return `<svg viewBox="0 0 360 214" class="sv mol" role="img" aria-label="Appariement des bases de l'ADN">
<line class="bd" x1="40" y1="22" x2="40" y2="186" stroke-width="4"/><line class="bd" x1="320" y1="22" x2="320" y2="186" stroke-width="4"/>
<line class="bd" x1="40" y1="60" x2="58" y2="60"/><line class="bd" x1="40" y1="138" x2="58" y2="138"/><line class="bd" x1="302" y1="60" x2="320" y2="60"/><line class="bd" x1="302" y1="138" x2="320" y2="138"/>
<text x="40" y="16" text-anchor="middle" class="s">5'</text><text x="40" y="202" text-anchor="middle" class="s">3'</text><text x="320" y="16" text-anchor="middle" class="s">3'</text><text x="320" y="202" text-anchor="middle" class="s">5'</text>
${pair(60,"A (purine)","T",2)}${pair(138,"G (purine)","C",3)}
<text x="191" y="96" text-anchor="middle" class="s">2 liaisons H</text><text x="191" y="174" text-anchor="middle" class="s">3 liaisons H</text>
<text x="10" y="110" class="s" transform="rotate(-90 10 110)" text-anchor="middle">sucre-phosphate</text></svg>`};

/* eau : polarité et liaison hydrogène */
S.h2o=()=>MOL(360,200,[[110,92,"O"],[72,122,"H"],[148,122,"H"],[232,150,"O"],[268,126,"H"],[240,188,"H"]],
[[0,1],[0,2],[3,4],[3,5],[2,3,"d"]],
`<path d="M95,104 A20,20 0 0 0 125,104" fill="none" stroke="var(--mute)"/><text x="110" y="126" text-anchor="middle" class="s">104,5°</text>
<text x="110" y="72" text-anchor="middle" style="fill:var(--acc);font-weight:700">δ−</text><text x="58" y="146" text-anchor="middle" style="fill:var(--pri);font-weight:700">δ+</text><text x="160" y="146" text-anchor="middle" style="fill:var(--pri);font-weight:700">δ+</text>
<text x="232" y="124" text-anchor="middle" style="fill:var(--acc);font-weight:700">δ−</text><text x="128" y="180" text-anchor="middle" class="s" style="fill:var(--acc);font-weight:600">liaison hydrogène</text>
<text x="20" y="22" class="s">molécule 1</text><text x="270" y="190" class="s">molécule 2</text>`,"Molécule d'eau polarisée et liaison hydrogène");

/* géométrie */
S.geo=()=>MOL(360,160,[[60,72,"C"],[60,30,"H"],[24,96,"H"],[94,104,"H"],[96,64,"H"],
[180,76,"N"],[146,100,"H"],[212,104,"H"],[214,80,"H"],
[262,76,"O"],[300,76,"C"],[338,76,"O"]],
[[0,1],[0,2],[0,3,"w"],[0,4,"h"],[5,6],[5,7,"w"],[5,8,"h"],[9,10,2],[10,11,2]],
`<circle cx="175" cy="52" r="2.4" fill="var(--ink)"/><circle cx="185" cy="52" r="2.4" fill="var(--ink)"/><text x="196" y="50" class="s">doublet</text>
<text x="60" y="134" text-anchor="middle" style="font-weight:700">CH₄</text><text x="60" y="150" text-anchor="middle" class="s">tétraèdre, 109,5°</text>
<text x="180" y="134" text-anchor="middle" style="font-weight:700">NH₃</text><text x="180" y="150" text-anchor="middle" class="s">pyramide</text>
<text x="300" y="134" text-anchor="middle" style="font-weight:700">CO₂</text><text x="300" y="150" text-anchor="middle" class="s">linéaire, 180°</text>`,"Géométrie de CH4, NH3 et CO2");

/* énantiomères de l'alanine */
S.enan=()=>MOL(360,200,[[92,96,"C"],[92,48,"COOH"],[48,120,"CH₃"],[132,124,"NH₂"],[124,66,"H"],
[268,96,"C"],[268,48,"COOH"],[312,120,"CH₃"],[228,124,"NH₂"],[236,66,"H"]],
[[0,1],[0,2],[0,3,"w"],[0,4,"h"],[5,6],[5,7],[5,8,"w"],[5,9,"h"]],
`<line x1="180" y1="20" x2="180" y2="160" stroke="var(--mute)" stroke-width="1.5" stroke-dasharray="6 5"/><text x="180" y="14" text-anchor="middle" class="s">miroir</text>
<text x="74" y="90" class="s" style="fill:var(--acc);font-weight:700;font-size:16px">*</text><text x="280" y="90" class="s" style="fill:var(--acc);font-weight:700;font-size:16px">*</text>
<text x="90" y="178" text-anchor="middle" style="font-weight:700">L-alanine</text><text x="270" y="178" text-anchor="middle" style="font-weight:700">D-alanine</text>
<text x="180" y="196" text-anchor="middle" class="s">coin plein : vers toi · hachures : vers l'arrière</text>`,"Les deux énantiomères de l'alanine");

/* SN2 */
S.sn2=()=>MOL(360,186,[[96,88,"C"],[140,88,"X"],[74,54,"a"],[70,120,"b"],[54,94,"c"],
[266,88,"C"],[222,88,"Nu"],[290,54,"a"],[294,120,"b"],[310,94,"c"]],
[[0,1],[0,2],[0,3,"w"],[0,4,"h"],[5,6],[5,7],[5,8,"w"],[5,9,"h"]],
`<text x="20" y="40" style="font-weight:700;fill:var(--acc)">Nu⁻</text><path d="M30,46 C36,74 58,82 86,86" fill="none" stroke="var(--acc)" stroke-width="1.6" marker-end="url(#sna)"/>
<defs><marker id="sna" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0,0L10,5L0,10z" fill="var(--acc)"/></marker></defs>
<text x="180" y="93" text-anchor="middle" style="font-size:20px">→</text><text x="336" y="60" text-anchor="middle" style="font-weight:700">X⁻</text>
<text x="96" y="160" text-anchor="middle" class="s">attaque par l'arrière,</text><text x="96" y="174" text-anchor="middle" class="s">à l'opposé de X</text>
<text x="266" y="160" text-anchor="middle" class="s">configuration inversée</text><text x="266" y="174" text-anchor="middle" class="s">(inversion de Walden)</text>`,"Mécanisme SN2");

/* fonctions organiques */
S.fonc=()=>{const A=[],B=[];let ex="";
const cell=(k,name,kind)=>{const ox=(k%3)*120,oy=Math.floor(k/3)*100,o=A.length,y=oy+56;
if(kind[0]==="-"){A.push([ox+30,y,"R"],[ox+80,y,kind.slice(1)]);B.push([o,o+1])}
else{A.push([ox+18,y,"R"],[ox+56,y,"C"],[ox+56,y-34,"O"],[ox+96,y,kind]);B.push([o,o+1],[o+1,o+2,2],[o+1,o+3])}
ex+=`<text x="${ox+60}" y="${oy+90}" text-anchor="middle" class="s" style="font-weight:600;fill:var(--ink)${name.length>12?";font-size:10.5px":""}">${name}</text>`};
[["Alcool","-OH"],["Aldéhyde","H"],["Cétone","R'"],["Acide carboxylique","OH"],["Ester","OR'"],["Amine","-NH₂"],["Amide","NH₂"]].forEach((x,k)=>cell(k,x[0],x[1]));
return MOL(360,300,A,B,ex,"Les principales fonctions organiques")};
CAP.zwit="La même molécule change de charge selon le pH : c'est ce qui fixe son sens de migration en électrophorèse.";
CAP.pep="Le C=O et le N–H de la liaison peptidique sont dans le même plan : la liaison est rigide.";
CAP.oses="Projection de Fischer : chaque croisement est un carbone. Seul le C1 (glucose) ou le C2 (fructose) diffère.";
CAP.cyc="Le carbone 1 devient anomérique : l'OH dessiné en orange peut être en haut (β) ou en bas (α).";
CAP.enan="Même formule, mêmes liaisons, mais images l'une de l'autre dans un miroir : non superposables.";
CAP.sn2="Les substituants a, b et c se retournent comme un parapluie par grand vent.";

/* ===== biochimie : schémas ajoutés ===== */
var AR=(x1,y1,x2,y2,c)=>{const a=Math.atan2(y2-y1,x2-x1),bx=x2-7*Math.cos(a),by=y2-7*Math.sin(a),sx=3.6*Math.sin(a),sy=3.6*Math.cos(a);return `<line class="${c||"ink"}" x1="${x1}" y1="${y1}" x2="${bx.toFixed(1)}" y2="${by.toFixed(1)}"/><polygon class="wd" points="${x2},${y2} ${(bx-sx).toFixed(1)},${(by+sy).toFixed(1)} ${(bx+sx).toFixed(1)},${(by-sy).toFixed(1)}"/>`};
var BOX=(x,y,w,h,l1,l2,st)=>`<rect class="soft" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"${st?` style="${st}"`:""}/>`+(l2?`<text x="${x+w/2}" y="${y+h/2-3}" text-anchor="middle" style="font-weight:600">${l1}</text><text x="${x+w/2}" y="${y+h/2+11}" text-anchor="middle" class="s">${l2}</text>`:`<text x="${x+w/2}" y="${y+h/2+4}" text-anchor="middle" style="font-weight:600">${l1}</text>`);

/* énergie d'activation */
S.eact=()=>`<svg viewBox="0 0 360 212" class="sv" role="img" aria-label="Profil énergétique d'une réaction avec et sans enzyme">
<line class="ax" x1="30" y1="185" x2="345" y2="185"/><line class="ax" x1="30" y1="185" x2="30" y2="12"/>
<path class="cv" d="M40,110 H110 C150,110 150,30 195,30 C240,30 240,150 290,150 H335"/>
<path class="cv2" d="M40,110 H110 C150,110 150,70 195,70 C240,70 240,150 290,150 H335"/>
<line class="lead ds" x1="60" y1="30" x2="195" y2="30"/>
${AR(60,110,60,30)}<text x="46" y="74" text-anchor="end" class="at">Ea</text>
${AR(92,110,92,70,"hb")}<text x="98" y="94" class="at fx">Ea</text>
${AR(312,110,312,150)}<line class="lead ds" x1="290" y1="110" x2="335" y2="110"/><text x="318" y="134" class="at">ΔG</text>
<text x="40" y="128" class="s">Réactifs</text><text x="262" y="168" class="s">Produits</text>
<line class="cv" x1="236" y1="14" x2="256" y2="14"/><text x="262" y="18">Sans enzyme</text>
<line class="cv2" x1="236" y1="32" x2="256" y2="32"/><text x="262" y="36">Avec enzyme</text>
<text x="190" y="203" text-anchor="middle" class="s">Avancement de la réaction</text><text x="36" y="22" class="s">Énergie</text></svg>`;
CAP.eact="L'enzyme abaisse l'énergie d'activation (Ea) : la réaction est plus rapide. Les niveaux des réactifs et des produits, donc ΔG et l'équilibre, ne changent pas.";

/* quatre niveaux de structure */
S.niv=()=>{
const blob=(cx,cy,s,cl,st)=>`<path class="${cl}"${st?` style="${st}"`:""} transform="translate(${cx},${cy}) scale(${s})" d="M-42,-8 C-42,-33 -8,-38 8,-25 C30,-35 50,-10 38,8 C50,28 18,38 0,25 C-20,40 -45,20 -32,6 C-50,2 -45,-3 -42,-8 Z" vector-effect="non-scaling-stroke"/>`;
const T=(ox,oy,t,sub)=>`<text x="${ox+82}" y="${oy+12}" text-anchor="middle" style="font-weight:700">${t}</text><text x="${ox+82}" y="${oy+112}" text-anchor="middle" class="s">${sub}</text>`;
let p="";
// primaire
{const ox=8,oy=4;p+=T(ox,oy,"1. Primaire","suite d'acides aminés");
let pts=[];for(let i=0;i<7;i++)pts.push([ox+17+22*i,oy+60+(i%2?9:-9)]);
p+=`<polyline class="ink" points="${pts.map(a=>a.join(",")).join(" ")}"/>`;
pts.forEach((a,i)=>p+=`<circle cx="${a[0]}" cy="${a[1]}" r="8" class="${i%2?"pt":"soft"}"/>`);
p+=`<text x="${ox+17}" y="${oy+36}" text-anchor="middle" class="s">N</text><text x="${ox+149}" y="${oy+36}" text-anchor="middle" class="s">C</text>`}
// secondaire
{const ox=188,oy=4;p+=T(ox,oy,"2. Secondaire","liaisons H du squelette");
let d="";for(let x=0;x<=66;x+=2){const y=oy+58+17*Math.sin(x*2*Math.PI/22);d+=(x?"L":"M")+(ox+10+x)+","+y.toFixed(1)}
p+=`<path class="cv" d="${d}"/><text x="${ox+43}" y="${oy+94}" text-anchor="middle">hélice α</text>`;
[40,56,72].forEach((y,i)=>{p+=`<rect x="${ox+92}" y="${oy+y-5}" width="46" height="10" class="${i==1?"pt":"soft"}"/><polygon class="${i==1?"pt":"head"}" points="${ox+138},${oy+y-9} ${ox+152},${oy+y} ${ox+138},${oy+y+9}"/>`});
[104,124].forEach(x=>p+=`<line class="hb" x1="${ox+x}" y1="${oy+45}" x2="${ox+x}" y2="${oy+67}"/>`);
p+=`<text x="${ox+122}" y="${oy+94}" text-anchor="middle">feuillet β</text>`}
// tertiaire
{const ox=8,oy=124;p+=T(ox,oy,"3. Tertiaire","repliement global");
p+=blob(ox+52,oy+60,.95,"soft");
p+=`<circle cx="${ox+55}" cy="${oy+66}" r="11" style="fill:var(--acc);fill-opacity:.35"/>`;
p+=`<line class="ink" x1="${ox+28}" y1="${oy+46}" x2="${ox+78}" y2="${oy+44}"/><circle cx="${ox+28}" cy="${oy+46}" r="3" class="wd"/><circle cx="${ox+78}" cy="${oy+44}" r="3" class="wd"/>`;
p+=`<circle cx="${ox+112}" cy="${oy+52}" r="5" style="fill:var(--acc);fill-opacity:.5"/><text x="${ox+120}" y="${oy+56}" class="s">apolaires</text><line class="ink" x1="${ox+106}" y1="${oy+72}" x2="${ox+118}" y2="${oy+72}"/><text x="${ox+122}" y="${oy+76}" class="s">pont S–S</text>`}
// quaternaire
{const ox=188,oy=124;p+=T(ox,oy,"4. Quaternaire","plusieurs chaînes");
[[ox+42,oy+42,0],[ox+104,oy+42,1],[ox+42,oy+82,1],[ox+104,oy+82,0]].forEach(a=>p+=blob(a[0],a[1],.62,"soft",a[2]?"fill:var(--acc);fill-opacity:.2;stroke:var(--acc)":""))}
return `<svg viewBox="0 0 360 252" class="sv" role="img" aria-label="Les quatre niveaux de structure d'une protéine">${p}</svg>`};
CAP.niv="De la séquence (1) au repliement local (2), global (3), puis à l'assemblage de plusieurs chaînes (4). La dénaturation détruit 2, 3 et 4, mais pas 1.";

/* trois inhibitions en Lineweaver-Burk */
S.inh=()=>{
const defs=[["Compétitive",24,2,24,2,"Km ↑ · Vmax =","comp"],["Non compétitive",24,2,48,2,"Km = · Vmax ↓","nc"],["Incompétitive",24,1,48,1,"Km ↓ · Vmax ↓","inc"]];
let p="";
defs.forEach((d,i)=>{const ox=56+i*120,oy=152,x0=4+i*120;
const ln=(yi,sl,cl)=>{const xs=-yi/sl,xe=36;return `<line class="${cl}" style="stroke-width:2.3" x1="${ox+xs}" y1="${oy}" x2="${ox+xe}" y2="${oy-(yi+sl*xe)}"/>`};
p+=`<text x="${ox+4}" y="14" text-anchor="middle" style="font-weight:700">${d[0]}</text>`;
p+=`<line class="ax" x1="${ox-52}" y1="${oy}" x2="${ox+46}" y2="${oy}"/><line class="ax" x1="${ox}" y1="${oy+22}" x2="${ox}" y2="26"/>`;
p+=ln(24,1,"cv")+ln(d[3],d[4]===undefined?1:(i==0?2:(i==1?2:1)),"cv2");
if(i==0)p+=`<circle cx="${ox}" cy="${oy-24}" r="4" class="pt"/>`;
if(i==1)p+=`<circle cx="${ox-24}" cy="${oy}" r="4" class="pt"/>`;
p+=`<text x="${ox+44}" y="${oy+16}" text-anchor="end" class="s">1/[S]</text><text x="${ox+5}" y="34" class="s">1/v</text>`;
p+=`<text x="${ox+4}" y="196" text-anchor="middle" class="s" style="font-weight:600;fill:var(--ink)">${d[5]}</text>`});
p+=`<line class="cv" x1="62" y1="212" x2="82" y2="212"/><text x="88" y="216">sans inhibiteur</text><line class="cv2" x1="190" y1="212" x2="210" y2="212"/><text x="216" y="216">avec inhibiteur</text>`;
return `<svg viewBox="0 0 360 224" class="sv" role="img" aria-label="Lineweaver-Burk : inhibitions compétitive, non compétitive et incompétitive">${p}</svg>`};
CAP.inh="Le point orange est l'endroit où les droites se coupent : sur l'axe des ordonnées (compétitive) ou des abscisses (non compétitive). En incompétitive, les droites sont parallèles.";

/* bilan de la glycolyse */
S.glyc=()=>`<svg viewBox="0 0 360 262" class="sv" role="img" aria-label="Bilan de la glycolyse">
${BOX(90,6,180,32,"Glucose","6 carbones")}
${AR(180,38,180,76)}
<text x="172" y="54" text-anchor="end" class="s">hexokinase,</text><text x="172" y="67" text-anchor="end" class="s">PFK-1 (régulation)</text>
<text x="190" y="54" class="s">Investissement</text><text x="190" y="70" class="at aO">− 2 ATP</text>
${BOX(90,76,180,32,"2 trioses phosphates","3 carbones chacun")}
${AR(180,108,180,146)}
<text x="190" y="124" class="s">Rendement</text><text x="190" y="140" class="at aN">+ 4 ATP · + 2 NADH</text>
${BOX(90,146,180,32,"2 pyruvates","3 carbones chacun")}
<rect x="40" y="196" width="280" height="58" rx="9" style="fill:none;stroke:var(--acc);stroke-width:2"/>
<text x="180" y="216" text-anchor="middle" class="at">Bilan net : 2 ATP + 2 NADH</text>
<text x="180" y="233" text-anchor="middle" class="s">4 ATP produits − 2 ATP consommés</text><text x="180" y="247" text-anchor="middle" class="s">dans le cytosol, sans O₂</text></svg>`;
CAP.glyc="Une molécule de glucose donne 2 pyruvates. Le gain net est de 2 ATP, car 2 ATP ont été investis au départ.";

/* devenir du pyruvate */
S.pyr=()=>`<svg viewBox="0 0 360 262" class="sv" role="img" aria-label="Devenir du pyruvate en présence ou en l'absence d'oxygène">
${BOX(130,4,100,28,"Glucose")}${AR(180,32,180,52)}<text x="190" y="46" class="s">glycolyse</text>
${BOX(130,52,100,28,"Pyruvate")}
${AR(160,80,85,106)}${AR(200,80,275,106)}
<text x="88" y="96" text-anchor="end" class="at aN">avec O₂</text><text x="272" y="96" class="at aO">sans O₂</text>
${BOX(10,108,150,38,"Acétyl-CoA","dans la mitochondrie")}${AR(85,146,85,164)}
${BOX(10,164,150,42,"Krebs + chaîne","respiratoire")}${AR(85,206,85,220)}
${BOX(10,220,150,32,"≈ 30 à 32 ATP","","fill:var(--acc);fill-opacity:.22;stroke:var(--acc)")}
${BOX(200,108,150,38,"Lactate","dans le cytosol")}${AR(275,146,275,164)}
${BOX(200,164,150,42,"NAD⁺ régénéré","glycolyse continue")}${AR(275,206,275,220)}
${BOX(200,220,150,32,"2 ATP en tout","","fill:var(--acc);fill-opacity:.22;stroke:var(--acc)")}</svg>`;
CAP.pyr="Avec oxygène, le pyruvate est oxydé complètement. Sans oxygène, il est réduit en lactate : on ne gagne que les 2 ATP de la glycolyse, mais le NAD⁺ est régénéré.";

/* électrophorèse */
S.elec=()=>{const lane=(y,lab,sym,x,from,to)=>`<text x="88" y="${y+4}" text-anchor="end">${lab}</text>${from?AR(from,y,to,y):""}<circle cx="${x}" cy="${y}" r="11" class="soft"/><text x="${x}" y="${y+5}" text-anchor="middle" class="at">${sym}</text>`;
return `<svg viewBox="0 0 360 190" class="sv" role="img" aria-label="Migration d'un acide aminé en électrophorèse selon le pH">
<rect x="98" y="30" width="240" height="116" rx="7" style="fill:none;stroke:var(--mute);stroke-width:1.4"/>
<line class="lead ds" x1="218" y1="30" x2="218" y2="146"/><text x="218" y="24" text-anchor="middle" class="s">dépôt</text>
${lane(56,"pH < pHi","+",158,206,180)}${lane(88,"pH = pHi","0",218)}${lane(120,"pH > pHi","−",278,230,256)}
<text x="104" y="166" class="at">Cathode (−)</text><text x="332" y="166" text-anchor="end" class="at">Anode (+)</text>
<text x="104" y="182" class="s">vers elle : charge +</text><text x="332" y="182" text-anchor="end" class="s">vers elle : charge −</text></svg>`};
CAP.elec="Au même acide aminé, trois pH : en dessous du pHi il est positif et va vers la cathode, au pHi il reste sur place, au-dessus il est négatif et va vers l'anode.";

/* ===== biophysique : schémas ajoutés ===== */
/* tonicité : trois hématies */
S.osmt=()=>{
const cols=[[60,"Hypotonique","< 300 mOsm/L"],[180,"Isotonique","≈ 300 mOsm/L"],[300,"Hypertonique","> 300 mOsm/L"]];
let p="";cols.forEach(c=>p+=`<text x="${c[0]}" y="16" text-anchor="middle" style="font-weight:700">${c[1]}</text><text x="${c[0]}" y="31" text-anchor="middle" class="s">${c[2]}</text>`);
const cy=96;
p+=`<circle cx="60" cy="${cy}" r="34" class="soft"/>`+AR(60,46,60,58)+AR(60,146,60,134)+AR(10,cy,22,cy)+AR(110,cy,98,cy);
p+=`<circle cx="180" cy="${cy}" r="26" class="soft"/>`+AR(150,cy-8,138,cy-8)+AR(138,cy+8,150,cy+8)+AR(210,cy-8,222,cy-8)+AR(222,cy+8,210,cy+8);
let pts=[];for(let i=0;i<16;i++){const a=i*Math.PI/8,r=i%2?16:23;pts.push((300+r*Math.cos(a)).toFixed(1)+","+(cy+r*Math.sin(a)).toFixed(1))}
p+=`<polygon points="${pts.join(" ")}" class="soft"/>`+AR(300,58,300,70)+AR(300,134,300,122)+AR(262,cy,274,cy)+AR(338,cy,326,cy);
// l'eau sort : flèches inversées pour l'hypertonique
p=p.replace(AR(300,58,300,70)+AR(300,134,300,122)+AR(262,cy,274,cy)+AR(338,cy,326,cy),AR(300,66,300,52)+AR(300,126,300,140)+AR(274,cy,262,cy)+AR(326,cy,338,cy));
[[60,"L'eau entre","la cellule gonfle"],[180,"Pas de mouvement net","volume stable"],[300,"L'eau sort","cellule crénelée"]].forEach(c=>p+=`<text x="${c[0]}" y="168" text-anchor="middle" style="font-weight:600">${c[1]}</text><text x="${c[0]}" y="183" text-anchor="middle" class="s">${c[2]}</text>`);
return `<svg viewBox="0 0 360 192" class="sv" role="img" aria-label="Hématie en solution hypotonique, isotonique et hypertonique">${p}</svg>`};
CAP.osmt="Les flèches montrent le sens de l'eau. Hypotonique : l'eau entre et la cellule peut éclater (hémolyse). Hypertonique : l'eau sort et la cellule se ratatine.";

/* débit et section */
S.deb=()=>`<svg viewBox="0 0 360 196" class="sv" role="img" aria-label="Débit constant dans un tuyau qui se rétrécit">
<polygon class="water" style="stroke:var(--ink);stroke-width:1.6" points="20,50 150,50 210,70 340,70 340,110 210,110 150,130 20,130"/>
${AR(46,90,92,90)}${AR(232,90,326,90)}
<text x="85" y="40" text-anchor="middle" style="font-weight:600">Section S₁ grande</text><text x="85" y="148" text-anchor="middle">vitesse v₁ petite</text>
<text x="275" y="60" text-anchor="middle" style="font-weight:600">Section S₂ petite</text><text x="275" y="132" text-anchor="middle">vitesse v₂ grande</text>
<text x="180" y="176" text-anchor="middle" class="at fx">S₁ × v₁ = S₂ × v₂ = Q</text></svg>`;
CAP.deb="Le débit Q est le même partout : quand la section est divisée par 2, la vitesse double (flèche deux fois plus longue).";

/* Poiseuille : Q en fonction de r */
S.pois=()=>{const X=r=>40+r*170,Y=q=>180-q*24;let d="";for(let r=0;r<=1.6;r+=0.04)d+=(r?"L":"M")+X(r).toFixed(1)+","+Y(Math.pow(r,4)).toFixed(1);
const pt=(r,l,dx,dy,an)=>`<line class="lead ds" x1="${X(r)}" y1="180" x2="${X(r)}" y2="${Y(Math.pow(r,4))}"/><line class="lead ds" x1="40" y1="${Y(Math.pow(r,4))}" x2="${X(r)}" y2="${Y(Math.pow(r,4))}"/><circle cx="${X(r)}" cy="${Y(Math.pow(r,4))}" r="4.5" class="pt"/><text x="${X(r)+dx}" y="${Y(Math.pow(r,4))+dy}" text-anchor="${an||"start"}" class="at fx" style="font-size:13px">${l}</text>`;
return `<svg viewBox="0 0 360 212" class="sv" role="img" aria-label="Loi de Poiseuille : le débit varie comme la puissance 4 du rayon">
<line class="ax" x1="40" y1="180" x2="345" y2="180"/><line class="ax" x1="40" y1="180" x2="40" y2="12"/>
<path class="cv" d="${d}"/>
${pt(0.5,"r ÷ 2 : Q ÷ 16",-77,-10)}${pt(1,"r = 1 : Q = 1",-8,-10,"end")}${pt(1.2,"r + 20 % : Q ≈ × 2",-8,-8,"end")}
<text x="${X(0.5)}" y="196" text-anchor="middle" class="s">0,5</text><text x="${X(1)}" y="196" text-anchor="middle" class="s">1</text><text x="${X(1.5)}" y="196" text-anchor="middle" class="s">1,5</text>
<text x="340" y="206" text-anchor="end" class="s">rayon r (relatif)</text><text x="46" y="20" class="s">débit Q (relatif)</text></svg>`};
CAP.pois="Q = π r⁴ ΔP / (8 η L) : le débit suit la puissance 4 du rayon. Une petite variation de rayon change beaucoup le débit.";

/* Laplace : paroi d'un vaisseau */
S.lap=()=>{const v=(cx,cy,r,t,tl)=>`<circle cx="${cx}" cy="${cy}" r="${r}" style="fill:var(--prisoft);stroke:var(--pri);stroke-width:4"/><line class="ink" x1="${cx}" y1="${cy}" x2="${cx+r*0.71}" y2="${cy-r*0.71}"/><circle cx="${cx}" cy="${cy}" r="3" class="wd"/><text x="${cx+r*0.35-6}" y="${cy-r*0.35-10}" class="at" style="font-size:13px">r</text>${AR(cx-6,cy-r-14,cx-6-tl,cy-r-14,"hb")}${AR(cx+6,cy-r-14,cx+6+tl,cy-r-14,"hb")}<text x="${cx}" y="${cy-r-20}" text-anchor="middle" class="at fx" style="font-size:13px">${t}</text><text x="${cx}" y="${cy+6}" text-anchor="middle" class="s">P</text>`;
return `<svg viewBox="0 0 360 206" class="sv" role="img" aria-label="Loi de Laplace : la tension de la paroi augmente avec le rayon">
<text x="90" y="16" text-anchor="middle" style="font-weight:700">Artère normale</text><text x="260" y="16" text-anchor="middle" style="font-weight:700">Anévrisme</text>
${v(90,110,32,"T",16)}${v(260,116,62,"T ×2",30)}
<text x="90" y="170" text-anchor="middle">T = P × r</text><text x="260" y="198" text-anchor="middle">r double : T double</text></svg>`};
CAP.lap="Pour une même pression P, une paroi plus large doit supporter une tension T plus grande : l'anévrisme s'aggrave de lui-même.";

/* Nernst : équilibre du potassium */
S.nernst=()=>{let d="";[[22,0],[34,0],[28,1]].forEach(a=>{});
let out=[[60,40],[100,46],[130,38]].map(a=>`<circle cx="${a[0]}" cy="${a[1]}" r="5" class="pt"/>`).join("");
let inn="";for(let r=0;r<3;r++)for(let c=0;c<6;c++)inn+=`<circle cx="${210+c*20}" cy="${34+r*12}" r="5" class="pt"/>`;
return `<svg viewBox="0 0 360 200" class="sv" role="img" aria-label="Équilibre du potassium de part et d'autre de la membrane">
<rect x="168" y="22" width="24" height="132" class="soft"/>
<text x="90" y="16" text-anchor="middle" style="font-weight:700">Extérieur</text><text x="272" y="16" text-anchor="middle" style="font-weight:700">Intérieur</text>
${out}${inn}
<text x="90" y="80" text-anchor="middle" class="s">K⁺ : 5 mmol/L</text><text x="272" y="80" text-anchor="middle" class="s">K⁺ : 140 mmol/L</text><text x="180" y="170" text-anchor="middle" class="s">membrane</text>
${AR(250,98,110,98)}<text x="102" y="102" text-anchor="end" style="font-size:11.5px">diffusion de K⁺</text>
<text x="90" y="124" text-anchor="middle" class="at" style="fill:var(--acc)">+ + +</text><text x="272" y="124" text-anchor="middle" class="at" style="fill:var(--acc)">− − −</text>
${AR(110,142,250,142,"hb")}<text x="258" y="146" style="font-size:11.5px">force électrique</text>
<text x="180" y="192" text-anchor="middle" class="at fx">Équilibre : E(K) ≈ −89 mV</text></svg>`};
CAP.nernst="Le K⁺ sort par diffusion, l'intérieur devient négatif et retient le K⁺. À l'équilibre, les deux forces se compensent : c'est le potentiel de Nernst.";

/* pénétration des rayonnements */
S.pen=()=>`<svg viewBox="0 0 360 190" class="sv" role="img" aria-label="Pénétration des rayonnements alpha, bêta et gamma">
<text x="12" y="55" class="at">α</text><text x="12" y="105" class="at">β</text><text x="12" y="155" class="at">γ</text>
<circle cx="40" cy="50" r="4" class="pt"/><circle cx="40" cy="100" r="4" class="pt"/><circle cx="40" cy="150" r="4" class="pt"/>
${AR(44,50,96,50,"cv2")}<line class="ink" x1="100" y1="36" x2="100" y2="64" style="stroke-width:3"/><text x="100" y="30" text-anchor="middle" class="s">papier</text><text x="44" y="78" class="s">noyau d'hélium</text>
${AR(44,100,186,100,"cv2")}<rect x="190" y="84" width="9" height="32" class="soft"/><text x="194" y="78" text-anchor="middle" class="s">aluminium</text><text x="44" y="128" class="s">électron</text>
${AR(44,150,262,150,"cv2")}<rect x="266" y="134" width="26" height="32" style="fill:var(--ink);fill-opacity:.55"/><text x="279" y="128" text-anchor="middle" class="s">plomb épais</text><line class="cv2 ds" x1="296" y1="150" x2="342" y2="150" style="stroke-width:1.6;opacity:.6"/><text x="44" y="178" class="s">photon</text></svg>`;
CAP.pen="α : arrêté par une feuille de papier. β : arrêté par quelques millimètres d'aluminium. γ : très pénétrant, seulement atténué par un écran épais (plomb, béton).";

/* atténuation : couches de demi-atténuation */
S.att=()=>{let p="";const bars=[[14,100,"100 %"],[84,50,"50 %"],[154,25,"25 %"],[224,12.5,"12,5 %"]];
bars.forEach(b=>p+=`<rect x="${b[0]}" y="${150-b[1]}" width="22" height="${b[1]}" style="fill:var(--acc);fill-opacity:.85"/><text x="${b[0]+11}" y="168" text-anchor="middle" class="s">${b[2]}</text>`);
[[44,"1 CDA"],[114,"2 CDA"],[184,"3 CDA"]].forEach(s=>p+=`<rect x="${s[0]}" y="50" width="30" height="100" class="soft"/><text x="${s[0]+15}" y="44" text-anchor="middle" class="s">${s[1]}</text>`);
return `<svg viewBox="0 0 360 184" class="sv" role="img" aria-label="Atténuation d'un faisceau par des couches de demi-atténuation">
${p}<line class="ax" x1="8" y1="150" x2="252" y2="150"/>
<text x="258" y="86" class="s">Chaque CDA</text><text x="258" y="101" class="s">divise I par 2</text>
<text x="258" y="130" class="s">n couches :</text><text x="258" y="150" class="at fx">I = I₀ / 2ⁿ</text></svg>`};
CAP.att="Chaque couche de demi-atténuation (CDA) divise l'intensité du faisceau par 2 : 100 %, 50 %, 25 %, 12,5 %… Le faisceau n'est jamais totalement arrêté.";

/* distance : loi en 1/d² */
S.dist=()=>`<svg viewBox="0 0 360 180" class="sv" role="img" aria-label="La dose diminue comme l'inverse du carré de la distance">
<polygon points="40,86 200,52 200,120" style="fill:var(--prisoft)"/>
<line class="lead" x1="40" y1="86" x2="200" y2="52"/><line class="lead" x1="40" y1="86" x2="200" y2="120"/>
<line class="cv" x1="120" y1="69" x2="120" y2="103"/><line class="cv2" x1="200" y1="52" x2="200" y2="120"/>
<circle cx="40" cy="86" r="9" class="pt"/><text x="40" y="112" text-anchor="middle" class="s">source</text>
<line class="ax" x1="40" y1="146" x2="200" y2="146"/><line class="ax" x1="40" y1="140" x2="40" y2="152"/><line class="ax" x1="120" y1="140" x2="120" y2="152"/><line class="ax" x1="200" y1="140" x2="200" y2="152"/>
<text x="80" y="164" text-anchor="middle" class="at" style="font-size:13px">d</text><text x="160" y="164" text-anchor="middle" class="at" style="font-size:13px">d</text>
<text x="120" y="60" text-anchor="middle" class="s">1 unité</text><text x="212" y="90" class="s">4 fois la surface</text>
<text x="242" y="42" class="at">Distance × 2</text><text x="242" y="64" class="at aO">Dose ÷ 4</text><text x="242" y="130" class="s">La même énergie</text><text x="242" y="145" class="s">se répartit sur</text><text x="242" y="160" class="s">plus de surface.</text></svg>`;
CAP.dist="À distance double, le même rayonnement se répartit sur une surface 4 fois plus grande : la dose est divisée par 4 (loi en 1/d²).";

/* dissociation et osmolarité */
S.diss=()=>{const col=(cx,name,parts,i,osm)=>{let p=`<text x="${cx}" y="18" text-anchor="middle" style="font-weight:700">${name}</text><text x="${cx}" y="33" text-anchor="middle" class="s">0,1 mol/L</text>${AR(cx,40,cx,62)}`;
parts.forEach(a=>p+=`<circle cx="${cx+a[0]}" cy="88" r="${a[2]||15}" class="${a[3]||"soft"}"/>${a[1]?`<text x="${cx+a[0]}" y="92" text-anchor="middle" style="font-size:11px;font-weight:600">${a[1]}</text>`:""}`);
return p+`<text x="${cx}" y="132" text-anchor="middle" class="at fx">i = ${i}</text><text x="${cx}" y="150" text-anchor="middle" style="font-weight:600">${osm}</text>`};
return `<svg viewBox="0 0 360 176" class="sv" role="img" aria-label="Dissociation du glucose, du NaCl et du CaCl2 et osmolarité">
${col(60,"Glucose",[[0,"",21,"pt"]],1,"0,1 osmol/L")}${col(180,"NaCl",[[-17,"Na⁺"],[17,"Cl⁻"]],2,"0,2 osmol/L")}${col(300,"CaCl₂",[[-32,"Cl⁻"],[0,"Ca²⁺"],[32,"Cl⁻"]],3,"0,3 osmol/L")}
<text x="180" y="170" text-anchor="middle" class="s">Osmolarité = i × C</text></svg>`};
CAP.diss="Pour la même concentration molaire, plus la molécule se dissocie en particules, plus l'osmolarité est grande : il faut compter les particules.";

/* ===== physiologie : schémas ajoutés ===== */
/* le neurone */
S.neur=()=>{let sh="";[[110,140],[148,178],[186,216],[224,254],[262,292]].forEach(a=>sh+=`<rect x="${a[0]}" y="84" width="${a[1]-a[0]}" height="22" rx="8" class="soft"/>`);
return `<svg viewBox="0 0 360 184" class="sv" role="img" aria-label="Structure d'un neurone">
<g class="ink"><line x1="52" y1="80" x2="24" y2="54"/><line x1="24" y1="54" x2="10" y2="48"/><line x1="24" y1="54" x2="26" y2="38"/><line x1="48" y1="96" x2="12" y2="96"/><line x1="52" y1="112" x2="24" y2="140"/><line x1="24" y1="140" x2="10" y2="146"/><line x1="24" y1="140" x2="30" y2="156"/></g>
<line class="ink" x1="94" y1="95" x2="302" y2="95"/>${sh}
<circle cx="70" cy="95" r="26" class="soft"/><circle cx="70" cy="95" r="9" class="pt"/>
<g class="ink"><line x1="302" y1="95" x2="330" y2="72"/><line x1="302" y1="95" x2="336" y2="95"/><line x1="302" y1="95" x2="330" y2="118"/></g>
<circle cx="333" cy="70" r="5" class="pt"/><circle cx="339" cy="95" r="5" class="pt"/><circle cx="333" cy="120" r="5" class="pt"/>
<text x="6" y="30" class="s">dendrites</text>
<text x="70" y="176" text-anchor="middle">corps cellulaire</text><line class="lead" x1="70" y1="162" x2="70" y2="124"/>
<text x="102" y="68" text-anchor="middle">axone</text><line class="lead" x1="102" y1="72" x2="102" y2="92"/>
<text x="200" y="52" text-anchor="middle">gaine de myéline</text><line class="lead" x1="200" y1="57" x2="200" y2="82"/>
<text x="176" y="142" text-anchor="middle">nœud de Ranvier</text><line class="lead" x1="164" y1="128" x2="163" y2="100"/>
<text x="352" y="162" text-anchor="end">terminaisons axonales</text><text x="352" y="176" text-anchor="end" class="s">(synapses)</text></svg>`};
CAP.neur="Le signal va des dendrites vers le corps cellulaire, puis le long de l'axone, jusqu'aux terminaisons qui touchent la cellule suivante.";

/* les phases du potentiel d'action : ions et canaux */
S.pacan=()=>{const col=(cx,t,v,dir,len,cl,l1,l2)=>{const y0=95,a=dir>0?y0-len/2:y0+len/2,b=dir>0?y0+len/2:y0-len/2;return `<text x="${cx}" y="16" text-anchor="middle" style="font-weight:700;font-size:11.5px">${t}</text><text x="${cx}" y="31" text-anchor="middle" class="s">${v}</text><rect x="${cx-40}" y="88" width="80" height="14" rx="4" class="soft"/>${AR(cx,a,cx,b,cl)}<text x="${cx}" y="158" text-anchor="middle" style="font-size:11.5px">${l1}</text><text x="${cx}" y="172" text-anchor="middle" style="font-size:11.5px">${l2}</text>`};
return `<svg viewBox="0 0 360 190" class="sv" role="img" aria-label="Mouvements de Na+ et K+ pendant les phases du potentiel d'action">
${col(45,"Seuil","−55 mV",1,40,"cv2","canaux Na⁺","s'ouvrent")}${col(135,"Dépolar.","→ +30 mV",1,90,"cv2","Na⁺ entre","massivement")}${col(225,"Repolar.","→ −70 mV",-1,90,"cv","K⁺ sort,","Na⁺ inactivés")}${col(315,"Hyperpolar.","≈ −80 mV",-1,40,"cv","K⁺ sort","encore")}
<text x="6" y="62" class="s">ext.</text><text x="6" y="132" class="s">int.</text>
<line class="cv2" x1="30" y1="186" x2="44" y2="186"/><text x="48" y="190" class="s">Na⁺</text><line class="cv" x1="84" y1="186" x2="98" y2="186"/><text x="102" y="190" class="s">K⁺</text></svg>`};
CAP.pacan="Orange : le Na⁺ entre (dépolarisation). Bleu-vert : le K⁺ sort (repolarisation, puis hyperpolarisation). La longueur de la flèche indique l'importance du flux.";

/* périodes réfractaires */
S.refr=()=>`<svg viewBox="0 0 360 206" class="sv" role="img" aria-label="Potentiel d'action avec périodes réfractaires absolue et relative">
<rect x="90" y="36" width="55" height="134" style="fill:var(--acc);fill-opacity:.2"/><rect x="145" y="36" width="72" height="134" style="fill:var(--pri);fill-opacity:.14"/>
<line class="ax" x1="30" y1="190" x2="345" y2="190"/><line class="ax" x1="30" y1="190" x2="30" y2="20"/>
<line class="lead ds" x1="30" y1="50" x2="345" y2="50"/><line class="lead ds" x1="30" y1="135" x2="345" y2="135"/><line class="lead ds" x1="30" y1="150" x2="345" y2="150"/>
<path class="cv" d="M30,150 H70 C80,150 85,135 90,135 C95,100 100,50 110,50 C120,50 130,100 145,150 C155,162 175,166 190,160 C205,158 215,152 230,150 H340"/>
<text x="29" y="54" text-anchor="end" class="s">+30</text><text x="29" y="139" text-anchor="end" class="s">−55</text><text x="29" y="156" text-anchor="end" class="s">−70</text><text x="34" y="18" class="s">mV</text>
<text x="338" y="204" text-anchor="end" class="s">temps (ms)</text>
<text x="117" y="184" text-anchor="middle" style="font-size:11px;font-weight:600">Absolue</text><text x="181" y="184" text-anchor="middle" style="font-size:11px;font-weight:600">Relative</text>
<text x="117" y="30" text-anchor="middle" class="s">aucun PA</text><text x="150" y="16" class="s">relative : PA si stimulus fort</text></svg>`;
CAP.refr="Zone orange : réfractaire absolue (canaux Na⁺ inactivés, aucun PA possible). Zone bleue : réfractaire relative (PA possible avec un stimulus plus fort).";

/* conduction saltatoire */
S.salt=()=>{let sh="";[[8,64],[84,140],[160,216],[236,292],[312,348]].forEach(a=>sh+=`<rect x="${a[0]}" y="59" width="56" height="22" rx="8" class="soft"/>`);
let hop="";[74,150,226].forEach(x=>hop+=`<path class="cv2" d="M${x},56 Q${x+38},14 ${x+76},56"/><polygon class="pt" points="${x+76},58 ${x+69},46 ${x+82},48"/>`);
let sm="";for(let x=24;x<=300;x+=40)sm+=AR(x,150,x+24,150,"cv2");
return `<svg viewBox="0 0 360 178" class="sv" role="img" aria-label="Conduction saltatoire sur une fibre myélinisée et conduction continue sur une fibre non myélinisée">
<text x="8" y="14" style="font-weight:700">Fibre myélinisée : jusqu'à 100 m/s</text>
<line class="ink" x1="4" y1="70" x2="352" y2="70"/>${sh}${hop}
<circle cx="74" cy="70" r="4" class="pt"/><circle cx="150" cy="70" r="4" class="pt"/><circle cx="226" cy="70" r="4" class="pt"/><circle cx="302" cy="70" r="4" class="pt"/>
<text x="36" y="100" text-anchor="middle" class="s">myéline</text><text x="200" y="100" text-anchor="middle" class="s">nœud de Ranvier</text><line class="lead" x1="200" y1="88" x2="226" y2="74"/>
<text x="8" y="124" style="font-weight:700">Fibre non myélinisée : 0,5 à 2 m/s</text>
<line class="ink" x1="4" y1="150" x2="352" y2="150"/>${sm}
<text x="180" y="174" text-anchor="middle" class="s">Avec myéline, le PA saute de nœud en nœud.</text></svg>`};
CAP.salt="Dans une fibre myélinisée, le PA « saute » d'un nœud de Ranvier au suivant : conduction plus rapide et plus économe.";

/* synapse chimique */
S.syn=()=>{let ves="";[[84,44],[116,58],[148,40],[180,60],[212,42]].forEach(a=>ves+=`<circle cx="${a[0]}" cy="${a[1]}" r="9" class="soft"/><circle cx="${a[0]}" cy="${a[1]}" r="3" class="pt"/>`);
return `<svg viewBox="0 0 360 226" class="sv" role="img" aria-label="Synapse chimique">
<rect x="40" y="22" width="280" height="72" rx="14" style="fill:var(--prisoft);stroke:var(--pri);stroke-width:1.6"/>
<text x="180" y="14" text-anchor="middle" style="font-weight:700">Terminaison présynaptique</text>
${ves}<path d="M232,94 a9,9 0 0 1 18,0" class="soft"/>
<rect x="276" y="91" width="22" height="7" class="cv2" style="fill:var(--acc)"/>${AR(287,52,287,88,"cv2")}<text x="287" y="46" text-anchor="middle" class="at fx" style="font-size:13px">Ca²⁺</text>
<text x="112" y="82" text-anchor="middle" class="s">vésicules</text>
<circle cx="228" cy="108" r="3" class="pt"/><circle cx="242" cy="114" r="3" class="pt"/><circle cx="254" cy="106" r="3" class="pt"/>
${AR(228,110,228,126)}${AR(244,116,244,126)}${AR(256,108,256,126)}
<text x="120" y="114" text-anchor="middle" class="s">fente synaptique</text>
<rect x="40" y="128" width="280" height="22" rx="8" class="soft"/>
<polygon class="wd" points="220,128 228,138 236,128"/><polygon class="wd" points="236,128 244,138 252,128"/><polygon class="wd" points="252,128 260,138 268,128"/>
<text x="180" y="166" text-anchor="middle" style="font-weight:700">Cellule suivante (récepteurs)</text>
<text x="8" y="188" class="s">1. Le PA ouvre les canaux Ca²⁺ : le Ca²⁺ entre.</text>
<text x="8" y="203" class="s">2. Exocytose du neurotransmetteur.</text>
<text x="8" y="218" class="s">3. Il se fixe sur les récepteurs de la cellule suivante.</text></svg>`};
CAP.syn="Le calcium déclenche la libération du neurotransmetteur. Il est ensuite dégradé (acétylcholinestérase) ou recapté.";

/* débit cardiaque */
S.dcb=()=>`<svg viewBox="0 0 360 150" class="sv" role="img" aria-label="Débit cardiaque égal fréquence fois volume d'éjection">
${BOX(8,20,104,56,"FC","≈ 70 /min")}<text x="126" y="54" text-anchor="middle" class="at" style="font-size:22px">×</text>
${BOX(140,20,104,56,"VES","≈ 70 mL")}<text x="258" y="54" text-anchor="middle" class="at" style="font-size:22px">=</text>
${BOX(272,20,80,56,"DC","≈ 5 L/min","fill:var(--acc);fill-opacity:.22;stroke:var(--acc)")}
<text x="180" y="108" text-anchor="middle" class="s">70 × 70 = 4 900 mL/min ≈ 5 L/min au repos</text>
<text x="180" y="130" text-anchor="middle" style="font-weight:600">À l'effort : 20 à 25 L/min</text></svg>`;
CAP.dcb="Le débit cardiaque est le volume éjecté par chaque ventricule en une minute : fréquence cardiaque × volume d'éjection systolique.";

/* loi de Starling */
S.sta=()=>{const X=x=>40+x,Y=y=>180-y;let d="";for(let x=0;x<=285;x+=5)d+=(x?"L":"M")+X(x)+","+Y(135*(1-Math.exp(-x/80))).toFixed(1);
const A=70,B=150,fa=135*(1-Math.exp(-A/80)),fb=135*(1-Math.exp(-B/80));
return `<svg viewBox="0 0 360 214" class="sv" role="img" aria-label="Loi de Frank-Starling">
<line class="ax" x1="40" y1="180" x2="345" y2="180"/><line class="ax" x1="40" y1="180" x2="40" y2="14"/>
<path class="cv" d="${d}"/>
<line class="lead ds" x1="${X(A)}" y1="180" x2="${X(A)}" y2="${Y(fa)}"/><line class="lead ds" x1="40" y1="${Y(fa)}" x2="${X(A)}" y2="${Y(fa)}"/>
<line class="lead ds" x1="${X(B)}" y1="180" x2="${X(B)}" y2="${Y(fb)}"/><line class="lead ds" x1="40" y1="${Y(fb)}" x2="${X(B)}" y2="${Y(fb)}"/>
<circle cx="${X(A)}" cy="${Y(fa)}" r="5" class="pt"/><circle cx="${X(B)}" cy="${Y(fb)}" r="5" class="pt"/>
<text x="${X(A)+8}" y="${Y(fa)+18}" class="at fx" style="font-size:13px">repos</text><text x="${X(B)+8}" y="${Y(fb)+18}" class="at fx" style="font-size:13px">retour veineux ↑</text>
<text x="190" y="206" text-anchor="middle" class="s">remplissage du ventricule (précharge)</text><text x="46" y="24" class="s">VES</text></svg>`};
CAP.sta="Plus le ventricule est rempli en fin de diastole, plus ses fibres sont étirées et plus la contraction est forte : le volume d'éjection augmente.";

/* équilibre acido-basique : bascules */
S.acido=()=>{const p=(cx,t,a,rl,rr,pH,comp)=>`<text x="${cx}" y="16" text-anchor="middle" style="font-weight:700;font-size:11.5px">${t}</text><polygon points="${cx},108 ${cx-12},128 ${cx+12},128" class="wd"/><g transform="translate(${cx},100) rotate(${a})"><line class="ink" x1="-42" y1="0" x2="42" y2="0" style="stroke-width:3"/><circle cx="-38" cy="-${rl+2}" r="${rl}" class="pt"/><circle cx="38" cy="-${rr+2}" r="${rr}" class="soft"/></g><text x="${cx}" y="150" text-anchor="middle" style="font-weight:600">${pH}</text><text x="${cx}" y="166" text-anchor="middle" class="s">${comp}</text>`;
return `<svg viewBox="0 0 360 206" class="sv" role="img" aria-label="Équilibre entre CO2 et bicarbonates">
${p(60,"Normal",0,9,9,"pH 7,40","")}${p(180,"Acidose resp.",-14,15,8,"pH bas","reins : HCO₃⁻ ↑")}${p(300,"Alcalose resp.",14,6,12,"pH haut","reins : HCO₃⁻ ↓")}
<circle cx="14" cy="190" r="6" class="pt"/><text x="24" y="194" class="s">CO₂ (acide, poumons)</text><circle cx="182" cy="190" r="6" class="soft"/><text x="192" y="194" class="s">HCO₃⁻ (base, reins)</text></svg>`};
CAP.acido="Le plateau le plus lourd fait pencher la bascule. Trop de CO₂ (hypoventilation) : acidose respiratoire. Trop peu de CO₂ (hyperventilation) : alcalose respiratoire.";

/* néphron */
S.neph=()=>{const m=(x,y,n)=>`<circle cx="${x}" cy="${y}" r="9" class="head"/><text x="${x}" y="${y+4}" text-anchor="middle" class="w" style="font-size:11px">${n}</text>`;
return `<svg viewBox="0 0 360 312" class="sv" role="img" aria-label="Le néphron">
<circle cx="60" cy="42" r="24" style="fill:none;stroke:var(--pri);stroke-width:2.5"/><circle cx="60" cy="42" r="13" class="soft"/>${AR(6,42,32,42)}
<path class="cv" d="M60,66 C45,80 75,86 60,100 C45,114 75,120 60,134 L60,184 C60,206 110,206 110,184 L110,134 C120,118 150,128 160,110 C170,92 190,100 200,84 L250,84"/>
<line class="cv" x1="250" y1="40" x2="250" y2="196" style="stroke-width:6"/>${AR(250,196,250,222)}
${m(24,22,1)}${m(84,98,2)}${m(85,214,3)}${m(196,66,4)}${m(272,120,4)}${m(272,214,5)}
<text x="8" y="244" class="s">1  Glomérule : filtration (120 mL/min)</text>
<text x="8" y="259" class="s">2  Tubule proximal : réabsorption massive</text>
<text x="8" y="274" class="s">3  Anse de Henlé : concentre l'urine</text>
<text x="8" y="289" class="s">4  Tubule distal et collecteur : aldostérone, ADH</text>
<text x="8" y="304" class="s">5  Urine définitive : environ 1,5 L par jour</text></svg>`};
CAP.neph="Le sang est filtré dans le glomérule, presque tout est réabsorbé (tubule proximal), l'anse de Henlé concentre l'urine, puis le tubule distal et le collecteur ajustent l'eau et les sels. Reste environ 1,5 L d'urine par jour (5).";

/* régulation de la glycémie */
S.gly=()=>`<svg viewBox="0 0 360 200" class="sv" role="img" aria-label="Régulation de la glycémie par l'insuline et le glucagon">
<text x="6" y="12" style="font-weight:700">Quand la glycémie monte (repas)</text>
${BOX(6,20,96,46,"Glycémie ↑","après un repas")}${AR(102,43,132,43)}${BOX(132,20,96,46,"Cellules β","insuline")}${AR(228,43,258,43)}${BOX(258,20,96,46,"Stockage","du glucose")}
<text x="6" y="92" style="font-weight:700">Quand la glycémie baisse (jeûne)</text>
${BOX(6,100,96,46,"Glycémie ↓","à jeun")}${AR(102,123,132,123)}${BOX(132,100,96,46,"Cellules α","glucagon")}${AR(228,123,258,123)}${BOX(258,100,96,46,"Foie libère","du glucose","fill:var(--acc);fill-opacity:.2;stroke:var(--acc)")}
<text x="180" y="172" text-anchor="middle" style="font-weight:600">Insuline : seule hormone hypoglycémiante</text>
<text x="180" y="190" text-anchor="middle" class="s">Hyperglycémiants : glucagon, adrénaline, cortisol, GH</text></svg>`;
CAP.gly="Deux hormones antagonistes du pancréas maintiennent la glycémie autour de 1 g/L : l'insuline (cellules β) la fait baisser, le glucagon (cellules α) la fait monter.";

/* ---------- biostatistiques ---------- */
S.vars=()=>`<svg viewBox="0 0 360 184" class="sv" role="img" aria-label="Les types de variables">
${AR(180,34,91,56)}${AR(180,34,269,56)}${AR(91,86,47,116)}${AR(91,86,135,116)}${AR(269,86,225,116)}${AR(269,86,313,116)}
${BOX(130,6,100,28,"Variable")}${BOX(31,58,120,28,"Qualitative")}${BOX(209,58,120,28,"Quantitative")}
${BOX(6,116,82,28,"Nominale")}${BOX(94,116,82,28,"Ordinale")}${BOX(184,116,82,28,"Discrète")}${BOX(272,116,82,28,"Continue")}
<text x="47" y="161" text-anchor="middle" class="s">sexe</text><text x="47" y="175" text-anchor="middle" class="s">sans ordre</text>
<text x="135" y="161" text-anchor="middle" class="s">stade I à IV</text><text x="135" y="175" text-anchor="middle" class="s">ordonnées</text>
<text x="225" y="161" text-anchor="middle" class="s">nb d'enfants</text><text x="225" y="175" text-anchor="middle" class="s">entières</text>
<text x="313" y="161" text-anchor="middle" class="s">taille, poids</text><text x="313" y="175" text-anchor="middle" class="s">toute valeur</text></svg>`;
CAP.vars="Qualitative : des catégories. Quantitative : des nombres mesurés.";

S.pos=()=>{const X=v=>24+15.5*v;let d="";[1,3,7,8,20].forEach(v=>d+=`<circle cx="${X(v)}" cy="80" r="5" class="head"/><text x="${X(v)}" y="100" text-anchor="middle" class="s">${v}</text>`);
return `<svg viewBox="0 0 360 144" class="sv" role="img" aria-label="Moyenne et médiane de la série 1, 3, 7, 8, 20">
<line class="ax" x1="14" y1="80" x2="350" y2="80"/>${d}
<polygon class="pt" points="${X(7)},72 ${X(7)-6},60 ${X(7)+6},60"/><text x="${X(7)}" y="52" text-anchor="middle" class="fx" style="font-weight:600">médiane = 7</text>
<polygon class="wd" points="${X(7.8)},108 ${X(7.8)-6},120 ${X(7.8)+6},120"/><text x="${X(7.8)}" y="136" text-anchor="middle" style="font-weight:600">moyenne = 7,8</text>
<line class="lead" x1="334" y1="58" x2="334" y2="72"/><text x="340" y="52" text-anchor="end" class="s">valeur extrême</text></svg>`};
CAP.pos="La valeur extrême 20 tire la moyenne vers le haut ; la médiane reste au centre de la série.";

S.quart=()=>`<svg viewBox="0 0 360 138" class="sv" role="img" aria-label="Boîte à moustaches : minimum, Q1, médiane, Q3, maximum">
<line class="ink" x1="30" y1="62" x2="100" y2="62"/><line class="ink" x1="250" y1="62" x2="330" y2="62"/><line class="ink" x1="30" y1="52" x2="30" y2="72"/><line class="ink" x1="330" y1="52" x2="330" y2="72"/>
<rect x="100" y="42" width="150" height="40" class="soft"/><line class="cv2" x1="160" y1="42" x2="160" y2="82"/>
<text x="65" y="54" text-anchor="middle" class="s">25 %</text><text x="130" y="66" text-anchor="middle" class="s">25 %</text><text x="205" y="66" text-anchor="middle" class="s">25 %</text><text x="290" y="54" text-anchor="middle" class="s">25 %</text>
<text x="30" y="100" text-anchor="middle">min</text><text x="100" y="100" text-anchor="middle">Q1</text><text x="160" y="100" text-anchor="middle">médiane</text><text x="250" y="100" text-anchor="middle">Q3</text><text x="330" y="100" text-anchor="middle">max</text>
<path class="ax" d="M100,36 V30 H250 V36"/><text x="175" y="22" text-anchor="middle" style="font-weight:600">écart interquartile = Q3 − Q1</text>
<path class="ax" d="M30,108 V114 H330 V108"/><text x="180" y="130" text-anchor="middle" style="font-weight:600">étendue = max − min</text></svg>`;
CAP.quart="La boîte contient la moitié centrale des données ; chaque quart en contient 25 %.";

var VEN=c=>`<svg viewBox="0 0 360 172" class="sv" role="img" aria-label="${c?"Probabilité conditionnelle : A sachant B":"Réunion et intersection de deux événements"}">
<text x="180" y="18" text-anchor="middle" style="font-weight:600">${c?"P(A | B) = P(A ∩ B) / P(B)":"P(A ∪ B) = P(A) + P(B) − P(A ∩ B)"}</text>
<circle cx="140" cy="85" r="55" class="soft"/><circle cx="210" cy="85" r="55" class="soft"${c?' style="fill:var(--acc);fill-opacity:.16;stroke:var(--acc);stroke-width:2.4"':""}/>
<path d="M175,42.6 A55,55 0 0 0 175,127.4 A55,55 0 0 0 175,42.6 Z" style="fill:var(--acc);fill-opacity:${c?.55:.4}"/>
<text x="112" y="91" text-anchor="middle" class="b">A</text><text x="238" y="91" text-anchor="middle" class="b">B</text>
<line class="lead" x1="175" y1="100" x2="175" y2="150"/><text x="175" y="164" text-anchor="middle" class="s">A ∩ B</text>
${c?'<text x="338" y="152" text-anchor="end" class="s">on se place dans B</text>':""}</svg>`;
S.venn=()=>VEN(0);S.condv=()=>VEN(1);
CAP.venn="Les cas où A et B se produisent ensemble sont comptés deux fois : on retire A ∩ B une fois.";
CAP.condv="« Sachant B » : on ne regarde plus que B, et on cherche la part de B qui est aussi dans A.";

S.z=()=>{const f=x=>150-110*Math.exp(-(((x-180)/40)**2)/2);let d="",t="M260,150";for(let x=60;x<=300;x+=4)d+=(d?"L":"M")+x+","+f(x).toFixed(1);for(let x=260;x<=300;x+=4)t+="L"+x+","+f(x).toFixed(1);t+="L300,150Z";
let tk="";[["156","−2"],["163","−1"],["170","0"],["177","1"],["184","2"]].forEach((a,i)=>{const x=100+40*i;tk+=`<line class="ax" x1="${x}" y1="150" x2="${x}" y2="155"/><text x="${x}" y="168" text-anchor="middle" class="s">${a[0]}</text><text x="${x}" y="184" text-anchor="middle">${a[1]}</text>`});
return `<svg viewBox="0 0 360 192" class="sv" role="img" aria-label="Loi normale : échelle des tailles et échelle Z">
<text x="180" y="16" text-anchor="middle" style="font-weight:600">taille : μ = 170 cm, σ = 7 cm</text>
<path class="area" d="${t}" style="fill:var(--acc)"/><path class="cv" d="${d}"/><line class="ax" x1="20" y1="150" x2="340" y2="150"/><line class="ax ds" x1="180" y1="40" x2="180" y2="150"/>${tk}
<text x="4" y="168" class="s">X (cm)</text><text x="4" y="184" class="s">Z</text>
<line class="lead" x1="305" y1="124" x2="280" y2="146"/><text x="312" y="118" text-anchor="middle" style="font-weight:600">≈ 2,3 %</text></svg>`};
CAP.z="Z = (X − μ) / σ : nombre d'écarts-types entre la valeur et la moyenne. 184 cm correspond à Z = 2.";

S.es=()=>{const g=(s,h)=>x=>150-h*Math.exp(-(((x-180)/s)**2)/2);const p=f=>{let d="";for(let x=40;x<=320;x+=4)d+=(d?"L":"M")+x+","+f(x).toFixed(1);return d};
return `<svg viewBox="0 0 360 210" class="sv" role="img" aria-label="Dispersion des individus et dispersion des moyennes d'échantillons">
<line class="ax" x1="20" y1="150" x2="340" y2="150"/><line class="ax ds" x1="180" y1="22" x2="180" y2="150"/>
<path class="cv" d="${p(g(60,60))}"/><path class="cv2" d="${p(g(30,120))}"/>
<text x="180" y="166" text-anchor="middle">μ</text>
<line class="cv" x1="10" y1="184" x2="32" y2="184"/><text x="38" y="188">Valeurs individuelles : écart-type σ</text>
<line class="cv2" x1="10" y1="200" x2="32" y2="200"/><text x="38" y="204">Moyennes d'échantillons : σ / √n</text></svg>`};
CAP.es="Les moyennes d'échantillons varient moins que les individus : leur écart-type est σ / √n.";

S.ic=()=>{const X=v=>24+(v-46)*38;let tk="";[46,48,50,52,54].forEach(v=>tk+=`<line class="ax" x1="${X(v)}" y1="122" x2="${X(v)}" y2="127"/><text x="${X(v)}" y="140" text-anchor="middle" class="s">${v}</text>`);
const bar=(a,b,y,c,l,la,lb)=>`<line class="${c}" x1="${X(a)}" y1="${y}" x2="${X(b)}" y2="${y}"/><line class="${c}" x1="${X(a)}" y1="${y-6}" x2="${X(a)}" y2="${y+6}"/><line class="${c}" x1="${X(b)}" y1="${y-6}" x2="${X(b)}" y2="${y+6}"/><circle cx="${X(50)}" cy="${y}" r="4" class="pt"/><text x="8" y="${y+4}" style="font-weight:600">${l}</text><text x="${X(a)}" y="${y+22}" text-anchor="middle" class="s">${la}</text><text x="${X(b)}" y="${y+22}" text-anchor="middle" class="s">${lb}</text>`;
return `<svg viewBox="0 0 360 148" class="sv" role="img" aria-label="Intervalles de confiance à 95 % pour n = 100 et n = 400">
<line class="ax" x1="20" y1="122" x2="350" y2="122"/><line class="ax ds" x1="${X(50)}" y1="30" x2="${X(50)}" y2="122"/><text x="${X(50)}" y="22" text-anchor="middle" style="font-weight:600">m = 50</text>${tk}
${bar(48.04,51.96,50,"cv","n = 100","48,04","51,96")}<text x="258" y="54" class="s">largeur 3,92</text>
${bar(49.02,50.98,88,"cv2","n = 400","49,02","50,98")}<text x="221" y="92" class="s">largeur 1,96</text></svg>`};
CAP.ic="Avec 4 fois plus de sujets, l'intervalle de confiance est 2 fois plus étroit (m = 50, σ = 10).";

S.alpha=()=>{const g=c=>x=>160-100*Math.exp(-(((x-c)/36)**2)/2);const f0=g(120),f1=g(220);
const path=(f,a,b)=>{let d="";for(let x=a;x<=b;x+=3)d+=(d?"L":"M")+x+","+f(x).toFixed(1);return d};
const area=(f,a,b)=>{let d="M"+a+",160";for(let x=a;x<=b;x+=2)d+="L"+x+","+f(x).toFixed(1);return d+"L"+b+",160Z"};
return `<svg viewBox="0 0 360 192" class="sv" role="img" aria-label="Erreurs alpha et bêta, puissance d'un test">
<path d="${area(f0,178,226)}" style="fill:var(--pri);fill-opacity:.55"/><path d="${area(f1,114,178)}" style="fill:var(--acc);fill-opacity:.5"/>
<path class="cv" d="${path(f0,14,226)}"/><path class="cv2" d="${path(f1,114,326)}"/><line class="ax" x1="8" y1="160" x2="350" y2="160"/>
<line class="ax ds" x1="178" y1="70" x2="178" y2="160"/><text x="178" y="64" text-anchor="middle" class="s">seuil</text>
<text x="120" y="48" text-anchor="middle" class="b" style="fill:var(--pri)">H₀</text><text x="220" y="48" text-anchor="middle" class="b" style="fill:var(--acc)">H₁</text>
<text x="214" y="122" text-anchor="middle" class="at" style="fill:var(--pri)">α</text><line class="lead" x1="210" y1="128" x2="196" y2="150"/>
<text x="156" y="155" text-anchor="middle" class="at" style="fill:var(--acc)">β</text>
<text x="298" y="98" text-anchor="middle" style="font-weight:600">puissance</text><text x="298" y="112" text-anchor="middle" style="font-weight:600">= 1 − β</text><line class="lead" x1="278" y1="108" x2="254" y2="120"/>
<text x="172" y="182" text-anchor="end" class="s">← ne pas rejeter H₀</text><text x="184" y="182" class="s">rejeter H₀ →</text></svg>`};
CAP.alpha="α : rejeter H₀ alors qu'elle est vraie. β : ne pas rejeter H₀ alors qu'elle est fausse. Puissance = 1 − β.";

S.prev=()=>{const hi="fill:var(--acc);fill-opacity:.25;stroke:var(--acc)";
return `<svg viewBox="0 0 360 214" class="sv" role="img" aria-label="Test appliqué à 10 000 personnes avec une prévalence de 1 %">
${AR(180,32,95,60)}${AR(180,32,265,60)}${AR(95,92,48,120)}${AR(95,92,132,120)}${AR(265,92,228,120)}${AR(265,92,312,120)}
${BOX(110,6,140,26,"10 000 personnes")}${BOX(20,62,150,30,"100 malades (1 %)","Se = 90 %")}${BOX(190,62,150,30,"9 900 non-malades","Sp ≈ 95,6 %")}
${BOX(10,122,76,32,"VP 90",0,hi)}${BOX(94,122,76,32,"FN 10")}${BOX(190,122,76,32,"FP 440",0,hi)}${BOX(274,122,76,32,"VN 9 460")}
<path class="ax" d="M48,158 V168 H228 V158"/><text x="138" y="184" text-anchor="middle" class="s">tests positifs : 90 + 440 = 530</text>
<text x="138" y="204" text-anchor="middle" style="font-weight:600">VPP = 90 / 530 ≈ 17 %</text></svg>`};
CAP.prev="Même test (Se = 90 %, Sp ≈ 95,6 %) mais prévalence de 1 % : la plupart des tests positifs sont des faux positifs.";

var T2X=m=>{const c=(x,y,t,b)=>`<text x="${x}" y="${y}" text-anchor="middle"${b?' style="font-weight:600"':""}>${t}</text>`;
const hl=m?`<rect class="cv2" x="112" y="3" width="121" height="174" rx="5"/><rect class="cv" x="237" y="3" width="121" height="174" rx="5"/>`:`<rect class="cv2" x="3" y="42" width="354" height="46" rx="5"/><rect class="cv" x="3" y="92" width="354" height="46" rx="5"/>`;
const l1=m?"Se = VP / (VP + FN) = 90 / 100 = 90 %":"VPP = VP / (VP + FP) = 90 / 130 ≈ 69 %",l2=m?"Sp = VN / (VN + FP) = 860 / 900 ≈ 95,6 %":"VPN = VN / (VN + FN) = 860 / 870 ≈ 98,9 %";
return `<svg viewBox="0 0 360 232" class="sv" role="img" aria-label="${m?"Lecture de la sensibilité et de la spécificité":"Lecture des valeurs prédictives"}">
<rect x="110" y="40" width="125" height="50" class="soft"/><rect x="235" y="90" width="125" height="50" class="soft"/>
<path class="ax" d="M110,40 H360 M0,90 H360 M0,140 H360 M110,0 V180 M235,0 V180"/>
${c(172,26,"Malades",1)}${c(297,26,"Non malades",1)}${c(55,70,"Test +",1)}${c(55,120,"Test −",1)}${c(55,166,"Total",1)}
${c(172,70,"VP = 90")}${c(297,70,"FP = 40")}${c(172,120,"FN = 10")}${c(297,120,"VN = 860")}${c(172,166,"100")}${c(297,166,"900")}${hl}
<text x="180" y="204" text-anchor="middle" class="fx" style="font-weight:600">${l1}</text><text x="180" y="222" text-anchor="middle" style="font-weight:600;fill:var(--pri)">${l2}</text></svg>`};
S.t2se=()=>T2X(1);S.t2vp=()=>T2X(0);
CAP.t2se="Sensibilité : on lit la colonne des malades. Spécificité : la colonne des non-malades.";
CAP.t2vp="VPP : on lit la ligne « test + ». VPN : la ligne « test − ».";

/* ---------- biologie cellulaire ---------- */
S.trans=()=>`<svg viewBox="0 0 360 204" class="sv" role="img" aria-label="Transports passifs : diffusion simple, canal, transporteur">
<text x="180" y="14" text-anchor="middle" class="s">côté très concentré</text>
<rect x="10" y="84" width="340" height="28" rx="6" class="soft"/>
<rect x="160" y="74" width="12" height="48" rx="4" class="soft"/><rect x="188" y="74" width="12" height="48" rx="4" class="soft"/><ellipse cx="290" cy="98" rx="24" ry="30" class="soft"/>
${AR(70,40,70,160,"cv2")}${AR(180,40,180,160,"cv2")}${AR(290,40,290,160,"cv2")}
<text x="70" y="32" text-anchor="middle" style="font-weight:600">O₂, CO₂</text><text x="180" y="32" text-anchor="middle" style="font-weight:600">ions</text><text x="290" y="32" text-anchor="middle" style="font-weight:600">glucose</text>
<text x="70" y="178" text-anchor="middle">Diffusion simple</text><text x="180" y="178" text-anchor="middle">Canal</text><text x="290" y="178" text-anchor="middle">Transporteur</text>
<text x="180" y="198" text-anchor="middle" class="s">côté peu concentré</text></svg>`;
CAP.trans="Un transport passif suit le gradient, sans énergie. Seules les petites molécules apolaires traversent la bicouche seules.";

S.actif=()=>`<svg viewBox="0 0 360 244" class="sv" role="img" aria-label="Pompe Na+/K+ et symport SGLT">
<rect x="10" y="100" width="340" height="28" rx="6" class="soft"/><rect x="60" y="88" width="80" height="52" rx="12" class="soft"/><rect x="240" y="88" width="60" height="52" rx="12" class="soft"/>
<text x="6" y="70" class="s">extérieur</text><text x="6" y="160" class="s">intérieur</text>
${AR(82,160,82,54,"cv2")}${AR(118,54,118,160,"cv2")}${AR(248,54,248,160,"cv2")}${AR(292,54,292,160,"cv2")}
<text x="118" y="44" text-anchor="middle" style="font-weight:600">2 K⁺</text><text x="246" y="44" text-anchor="middle" style="font-weight:600">Na⁺</text><text x="296" y="44" text-anchor="middle" style="font-weight:600">glucose</text>
<text x="82" y="176" text-anchor="middle" style="font-weight:600">3 Na⁺</text><text x="100" y="196" text-anchor="middle" class="fx" style="font-weight:600">ATP → ADP + Pi</text>
<text x="100" y="220" text-anchor="middle">Pompe Na⁺/K⁺ (primaire)</text><text x="270" y="196" text-anchor="middle">SGLT (secondaire)</text>
<text x="270" y="220" text-anchor="middle" class="s">énergie : gradient de Na⁺</text></svg>`;
CAP.actif="Pompe Na⁺/K⁺ : transport actif primaire (ATP). SGLT : transport actif secondaire, l'énergie vient du gradient de Na⁺.";

S.noy=()=>{const pore=a=>{const r=a*Math.PI/180;return `<circle cx="${(110+75*Math.cos(r)).toFixed(1)}" cy="${(100+75*Math.sin(r)).toFixed(1)}" r="5" style="fill:var(--card);stroke:var(--acc);stroke-width:2.2"/>`};
return `<svg viewBox="0 0 360 200" class="sv" role="img" aria-label="Le noyau : enveloppe, pores, nucléole, chromatine">
<circle cx="110" cy="100" r="82" class="cv" style="stroke-width:2"/><circle cx="110" cy="100" r="68" class="cv" style="stroke-width:2"/>${pore(35)}${pore(140)}${pore(215)}${pore(325)}
<circle cx="92" cy="88" r="16" class="head"/>
<path class="ink" d="M72,126 q10,-10 20,0 t20,0 t20,0 M78,142 q10,-10 20,0 t20,0 M124,70 q8,-10 16,0 t16,0"/>
<line class="lead" x1="180" y1="48" x2="214" y2="38"/><text x="218" y="36" style="font-weight:600">enveloppe nucléaire</text><text x="218" y="50" class="s">(double membrane)</text>
<line class="lead" x1="108" y1="88" x2="214" y2="88"/><text x="218" y="92" style="font-weight:600">nucléole</text>
<line class="lead" x1="132" y1="123" x2="214" y2="128"/><text x="218" y="132" style="font-weight:600">chromatine</text>
<line class="lead" x1="171" y1="143" x2="214" y2="168"/><text x="218" y="172" style="font-weight:600">pore nucléaire</text></svg>`};
CAP.noy="Le noyau : double membrane percée de pores, nucléole (fabrique les ribosomes) et chromatine (ADN + histones).";

S.sec=()=>`<svg viewBox="0 0 360 172" class="sv" role="img" aria-label="Devenir des protéines selon leur adressage">
${AR(108,31,130,31)}${AR(180,52,58,110)}${AR(180,52,180,110)}${AR(180,52,302,110)}
${BOX(8,10,100,42,"REG","peptide signal")}${BOX(130,10,100,42,"Golgi","glycosylation")}${BOX(252,10,100,42,"Ribosomes","cytosol, noyau")}
${BOX(6,112,104,42,"Sécrétion","voie par défaut")}${BOX(128,112,104,42,"Lysosome","mannose-6-P")}${BOX(250,112,104,42,"Membrane","protéine ancrée")}
<text x="180" y="168" text-anchor="middle" class="s">sortie du Golgi : le signal porté décide</text></svg>`;
CAP.sec="Avec un peptide signal, la protéine passe par le REG puis le Golgi ; la suite dépend des signaux portés. Sans peptide signal : ribosome libre.";

S.mito=()=>`<svg viewBox="0 0 360 200" class="sv" role="img" aria-label="Structure d'une mitochondrie">
<rect x="10" y="20" width="230" height="150" rx="70" class="soft"/>
<rect x="26" y="36" width="198" height="118" rx="56" style="fill:var(--card);stroke:var(--pri);stroke-width:2"/>
<path class="cv" style="stroke-linecap:round;stroke-width:2.2" d="M80,38 V86 M130,38 V86 M180,38 V86 M105,152 V104 M155,152 V104 M205,152 V104"/>
<text x="125" y="100" text-anchor="middle" class="s">matrice</text><circle cx="52" cy="100" r="9" class="cv2" style="stroke-width:2"/>
<line class="lead" x1="214" y1="24" x2="250" y2="38"/><text x="252" y="34" style="font-weight:600">membrane</text><text x="252" y="47" style="font-weight:600">externe</text>
<line class="lead" x1="226" y1="90" x2="250" y2="88"/><text x="252" y="82" style="font-weight:600">membrane</text><text x="252" y="95" style="font-weight:600">interne</text>
<line class="lead" x1="180" y1="84" x2="250" y2="124"/><text x="252" y="128" style="font-weight:600">crêtes</text>
<line class="lead" x1="233" y1="140" x2="250" y2="152"/><text x="252" y="156" class="s">espace inter-</text><text x="252" y="170" class="s">membranaire</text>
<line class="lead" x1="52" y1="109" x2="40" y2="181"/><text x="8" y="194" style="font-weight:600">ADN mitochondrial</text></svg>`;
CAP.mito="Chaîne respiratoire et ATP synthase : membrane interne et crêtes. Cycle de Krebs : matrice.";

S.phox=()=>`<svg viewBox="0 0 360 212" class="sv" role="img" aria-label="Phosphorylation oxydative">
<text x="8" y="14" class="s">espace intermembranaire</text>
<rect x="10" y="96" width="340" height="24" rx="6" class="soft"/>
<rect x="40" y="84" width="40" height="48" rx="8" class="soft"/><rect x="90" y="84" width="40" height="48" rx="8" class="soft"/><rect x="140" y="84" width="40" height="48" rx="8" class="soft"/>
<rect x="262" y="84" width="36" height="48" rx="8" class="soft"/><circle cx="280" cy="148" r="14" class="soft"/>
${AR(60,84,60,48)}${AR(110,84,110,48)}${AR(160,84,160,48)}<text x="110" y="42" text-anchor="middle" style="font-weight:600">H⁺ pompés</text>
${AR(50,150,50,134,"cv2")}<text x="50" y="164" text-anchor="middle" style="font-weight:600">NADH</text>
<line class="cv2" x1="56" y1="108" x2="160" y2="108" style="stroke-dasharray:5 4"/><text x="85" y="76" text-anchor="middle" class="fx" style="font-weight:600">e⁻</text>
${AR(160,134,160,152)}<text x="160" y="166" text-anchor="middle" style="font-weight:600">O₂ → H₂O</text>
${AR(280,48,280,84)}<text x="280" y="42" text-anchor="middle" style="font-weight:600">H⁺ reviennent</text>
<text x="280" y="184" text-anchor="middle" class="fx" style="font-weight:600">ADP + Pi → ATP</text>
<text x="108" y="204" text-anchor="middle" class="s">chaîne respiratoire</text><text x="280" y="204" text-anchor="middle" class="s">ATP synthase</text><text x="350" y="152" text-anchor="end" class="s">matrice</text></svg>`;
CAP.phox="Les électrons du NADH vont jusqu'à l'O₂ et l'énergie sert à pomper des H⁺. Leur retour par l'ATP synthase fabrique l'ATP.";

S.expr=()=>`<svg viewBox="0 0 360 162" class="sv" role="img" aria-label="De l'ADN à la protéine">
${AR(100,27,132,27)}${AR(226,27,258,27)}
${BOX(8,10,92,34,"ADN","noyau")}${BOX(134,10,92,34,"ARNm","messager")}${BOX(260,10,92,34,"Protéine","ribosome")}
<text x="117" y="62" text-anchor="middle" class="s">transcription</text><text x="243" y="62" text-anchor="middle" class="s">traduction</text>
<text x="180" y="88" text-anchor="middle" class="s">ARNm lu par groupes de 3 bases : les codons</text>
${BOX(50,96,60,26,"AUG")}${BOX(116,96,60,26,"GCU")}${BOX(182,96,60,26,"UUC")}${BOX(248,96,60,26,"UAA")}
<text x="80" y="142" text-anchor="middle">Met (départ)</text><text x="146" y="142" text-anchor="middle">Ala</text><text x="212" y="142" text-anchor="middle">Phe</text><text x="278" y="142" text-anchor="middle">stop</text></svg>`;
CAP.expr="Transcription dans le noyau, traduction par les ribosomes : un codon de 3 bases code un acide aminé.";

S.mitose=()=>{const X=(x,y,s,c)=>`<path d="M${x-s},${y-s} L${x+s},${y+s} M${x+s},${y-s} L${x-s},${y+s}" class="${c||"cv2"}" style="stroke-linecap:round"/>`;
const vt=(x,y)=>`<path class="cv2" style="stroke-linecap:round;stroke-linejoin:round" d="M${x-5},${y+6} L${x},${y-4} L${x+5},${y+6}"/>`,vb=(x,y)=>`<path class="cv2" style="stroke-linecap:round;stroke-linejoin:round" d="M${x-5},${y-6} L${x},${y+4} L${x+5},${y-6}"/>`;
return `<svg viewBox="0 0 360 134" class="sv" role="img" aria-label="Les phases de la mitose">
<ellipse cx="48" cy="56" rx="38" ry="34" class="soft"/><ellipse cx="136" cy="56" rx="38" ry="34" class="soft"/><ellipse cx="224" cy="56" rx="38" ry="34" class="soft"/><ellipse cx="312" cy="56" rx="40" ry="28" class="soft"/>
<circle cx="48" cy="56" r="26" class="ax ds"/>${X(38,48,6)}${X(58,52,6)}${X(46,68,6)}
<line class="lead" x1="136" y1="24" x2="122" y2="56"/><line class="lead" x1="136" y1="24" x2="150" y2="56"/><line class="lead" x1="136" y1="88" x2="122" y2="56"/><line class="lead" x1="136" y1="88" x2="150" y2="56"/>${X(122,56,6)}${X(136,56,6)}${X(150,56,6)}
${vt(210,38)}${vt(224,36)}${vt(238,38)}${vb(210,76)}${vb(224,78)}${vb(238,76)}
<line class="ink" x1="312" y1="28" x2="312" y2="38"/><line class="ink" x1="312" y1="74" x2="312" y2="84"/>
<ellipse cx="292" cy="56" rx="12" ry="14" style="fill:var(--acc);fill-opacity:.3;stroke:var(--acc);stroke-width:1.6"/><ellipse cx="332" cy="56" rx="12" ry="14" style="fill:var(--acc);fill-opacity:.3;stroke:var(--acc);stroke-width:1.6"/>
<text x="48" y="110" text-anchor="middle" style="font-weight:600">Prophase</text><text x="136" y="110" text-anchor="middle" style="font-weight:600">Métaphase</text><text x="224" y="110" text-anchor="middle" style="font-weight:600">Anaphase</text><text x="312" y="110" text-anchor="middle" style="font-weight:600">Télophase</text>
<text x="48" y="126" text-anchor="middle" class="s">condensation</text><text x="136" y="126" text-anchor="middle" class="s">alignement</text><text x="224" y="126" text-anchor="middle" class="s">séparation</text><text x="312" y="126" text-anchor="middle" class="s">2 noyaux</text></svg>`};
CAP.mitose="Mitose : 2n → 2n. Les chromosomes s'alignent en métaphase, les chromatides sœurs se séparent en anaphase.";

S.meiose=()=>{const X=(x,y,s,c)=>`<path d="M${x-s},${y-s} L${x+s},${y+s} M${x+s},${y-s} L${x-s},${y+s}" class="${c}" style="stroke-linecap:round"/>`,I=(x,y,h,c)=>`<line class="${c}" x1="${x}" y1="${y-h}" x2="${x}" y2="${y+h}" style="stroke-linecap:round"/>`;
let l3="";[45,135,225,315].forEach(x=>{l3+=`<circle cx="${x}" cy="212" r="26" class="soft"/>${I(x-7,212,10,"cv")}${I(x+7,213,6,"cv2")}`});
return `<svg viewBox="0 0 360 254" class="sv" role="img" aria-label="Méiose : de une cellule diploïde à quatre cellules haploïdes">
<circle cx="180" cy="38" r="32" class="soft"/>${X(166,30,10,"cv")}${X(194,30,10,"cv")}${X(168,50,6,"cv2")}${X(192,50,6,"cv2")}
<text x="222" y="34" style="font-weight:600">2n = 4</text><text x="222" y="50" class="s">après réplication</text>
${AR(165,68,112,102)}${AR(195,68,248,102)}<text x="180" y="92" text-anchor="middle" style="font-weight:600">Méiose I</text>
<circle cx="90" cy="128" r="30" class="soft"/>${X(80,124,10,"cv")}${X(102,136,6,"cv2")}<circle cx="270" cy="128" r="30" class="soft"/>${X(260,124,10,"cv")}${X(282,136,6,"cv2")}
<text x="180" y="124" text-anchor="middle" style="font-weight:600">n = 2</text><text x="180" y="138" text-anchor="middle" class="s">2 chromatides</text>
${AR(82,159,52,185)}${AR(98,159,128,185)}${AR(262,159,232,185)}${AR(278,159,308,185)}<text x="180" y="172" text-anchor="middle" style="font-weight:600">Méiose II</text>
${l3}<text x="180" y="248" text-anchor="middle" class="s">4 cellules haploïdes : n = 2, 1 chromatide</text></svg>`};
CAP.meiose="Schéma avec 2n = 4 (chez l'humain 2n = 46). Méiose I : les homologues se séparent. Méiose II : les chromatides sœurs se séparent.";

S.p53=()=>`<svg viewBox="0 0 360 212" class="sv" role="img" aria-label="Rôle de p53 après une lésion de l'ADN">
${AR(180,36,180,56)}${AR(150,88,88,112)}${AR(210,88,272,112)}${AR(88,150,88,172)}
${BOX(100,6,160,30,"Lésion de l'ADN")}${BOX(100,58,160,30,"p53 activée")}${BOX(8,114,160,36,"Arrêt en G1","via p21")}${BOX(192,114,160,36,"Apoptose","si lésions trop graves")}${BOX(8,174,160,30,"Réparation de l'ADN")}
<text x="272" y="182" text-anchor="middle" class="s">p53 mutée : la cellule se</text><text x="272" y="196" text-anchor="middle" class="s">divise malgré l'ADN abîmé</text></svg>`;
CAP.p53="p53, gardienne du génome : lésion de l'ADN → arrêt en G1 pour réparer, sinon apoptose.";

/* ---------- chimie ---------- */
S.atome=()=>{const at=(cx,p,n,t)=>{let e="";[0,180].forEach(a=>{const r=a*Math.PI/180;e+=`<circle cx="${(cx+30*Math.cos(r)).toFixed(1)}" cy="${(78+30*Math.sin(r)).toFixed(1)}" r="4" class="head"/>`});[45,135,225,315].forEach(a=>{const r=a*Math.PI/180;e+=`<circle cx="${(cx+52*Math.cos(r)).toFixed(1)}" cy="${(78+52*Math.sin(r)).toFixed(1)}" r="4" class="head"/>`});
return `<circle cx="${cx}" cy="78" r="30" class="ax"/><circle cx="${cx}" cy="78" r="52" class="ax"/>${e}<circle cx="${cx}" cy="78" r="18" style="fill:var(--card);stroke:var(--acc);stroke-width:2.2"/>
<text x="${cx}" y="77" text-anchor="middle" style="font-size:11px">${p} p</text><text x="${cx}" y="90" text-anchor="middle" style="font-size:11px">${n} n</text>
<text x="${cx}" y="14" text-anchor="middle" style="font-weight:600">${t}</text>`};
return `<svg viewBox="0 0 360 184" class="sv" role="img" aria-label="Carbone 12 et carbone 14 : deux isotopes">
${at(82,6,6,"carbone 12")}${at(278,6,8,"carbone 14")}
<text x="82" y="152" text-anchor="middle" style="font-weight:600">A = 12 ; Z = 6</text><text x="82" y="168" text-anchor="middle" class="s">N = A − Z = 6</text>
<text x="278" y="152" text-anchor="middle" style="font-weight:600">A = 14 ; Z = 6</text><text x="278" y="168" text-anchor="middle" class="s">N = A − Z = 8</text>
<text x="180" y="72" text-anchor="middle" class="fx" style="font-weight:600">isotopes :</text><text x="180" y="86" text-anchor="middle" class="s">même Z,</text><text x="180" y="100" text-anchor="middle" class="s">A différent</text></svg>`};
CAP.atome="Isotopes : même nombre de protons (Z), nombre de neutrons différent, donc A différent. Mêmes propriétés chimiques.";

S.eneg=()=>{const v=[["C",2.5],["N",3.0],["O",3.5],["F",4.0],["Si",1.9],["P",2.2],["S",2.6],["Cl",3.2]];let g="";v.forEach((a,i)=>{const x=70+70*(i%4),y=40+48*Math.floor(i/4);g+=BOX(x,y,66,40,a[0],a[1].toFixed(1).replace(".",","),`fill:var(--acc);fill-opacity:${((a[1]-1.5)/2.5*.6).toFixed(2)}`)});
return `<svg viewBox="0 0 360 172" class="sv" role="img" aria-label="Électronégativité dans la classification périodique">
${g}${AR(40,130,40,42,"cv2")}<text x="40" y="30" text-anchor="middle" class="fx" style="font-weight:600">augmente</text>
${AR(70,144,346,144,"cv2")}<text x="208" y="164" text-anchor="middle" class="fx" style="font-weight:600">augmente</text></svg>`};
CAP.eneg="L'électronégativité augmente vers la droite d'une période et vers le haut d'une colonne (échelle de Pauling).";

S.polar=()=>`<svg viewBox="0 0 360 164" class="sv" role="img" aria-label="Liaison apolaire, polarisée et ionique">
<circle cx="40" cy="60" r="20" class="soft"/><circle cx="76" cy="60" r="20" class="soft"/><circle cx="56" cy="60" r="2.6" class="pt"/><circle cx="60" cy="60" r="2.6" class="pt"/>
<circle cx="150" cy="60" r="16" class="soft"/><circle cx="186" cy="60" r="22" class="soft"/><circle cx="173" cy="60" r="2.6" class="pt"/><circle cx="177" cy="60" r="2.6" class="pt"/>
<text x="150" y="28" text-anchor="middle" style="font-weight:600">δ+</text><text x="186" y="28" text-anchor="middle" style="font-weight:600">δ−</text>
<circle cx="282" cy="60" r="16" class="soft"/><circle cx="326" cy="60" r="24" class="soft"/><circle cx="324" cy="60" r="2.6" class="pt"/><circle cx="330" cy="60" r="2.6" class="pt"/>
<text x="282" y="28" text-anchor="middle" style="font-weight:600">+</text><text x="326" y="26" text-anchor="middle" style="font-weight:600">−</text>
<text x="58" y="104" text-anchor="middle" style="font-weight:600">Apolaire</text><text x="58" y="120" text-anchor="middle" class="s">C–C, H–H</text>
<text x="170" y="104" text-anchor="middle" style="font-weight:600">Polarisée</text><text x="170" y="120" text-anchor="middle" class="s">O–H, N–H</text>
<text x="304" y="104" text-anchor="middle" style="font-weight:600">Ionique</text><text x="304" y="120" text-anchor="middle" class="s">Na⁺ Cl⁻</text>
${AR(20,138,340,138,"cv2")}<text x="180" y="158" text-anchor="middle" class="fx" style="font-weight:600">différence d'électronégativité croissante</text></svg>`;
CAP.polar="Plus la différence d'électronégativité est grande, plus la paire d'électrons est attirée par un seul atome.";

S.redox=()=>`<svg viewBox="0 0 360 160" class="sv" role="img" aria-label="Transfert d'électrons du réducteur vers l'oxydant">
${BOX(10,20,120,44,"Réducteur","ex. NADH")}${BOX(230,20,120,44,"Oxydant","ex. O₂")}${AR(130,42,228,42,"cv2")}<text x="180" y="34" text-anchor="middle" class="fx" style="font-weight:600">e⁻</text>
<text x="70" y="88" text-anchor="middle" style="font-weight:600">est oxydé</text><text x="70" y="104" text-anchor="middle" class="s">perd des électrons</text>
<text x="290" y="88" text-anchor="middle" style="font-weight:600">est réduit</text><text x="290" y="104" text-anchor="middle" class="s">gagne des électrons</text>
<text x="180" y="134" text-anchor="middle" class="s">Les électrons vont du couple de E° le plus bas</text><text x="180" y="150" text-anchor="middle" class="s">vers le couple de E° le plus haut.</text></svg>`;
CAP.redox="Le réducteur cède des électrons (il s'oxyde) ; l'oxydant les capte (il se réduit).";

S.cstar=()=>{const hi="fill:var(--acc);fill-opacity:.3;stroke:var(--acc)";
const pan=(cx,t,b,l,r,c,st)=>`${BOX(cx-23,12,46,24,t,0,st)}${BOX(cx-23,96,46,24,b,0,st)}${BOX(cx-82,54,46,24,l)}${BOX(cx+36,54,46,24,r)}
<line class="ink" x1="${cx}" y1="56" x2="${cx}" y2="36"/><line class="ink" x1="${cx}" y1="76" x2="${cx}" y2="96"/><line class="ink" x1="${cx-14}" y1="66" x2="${cx-36}" y2="66"/><line class="ink" x1="${cx+14}" y1="66" x2="${cx+36}" y2="66"/>
<text x="${cx}" y="72" text-anchor="middle" class="b">${c}</text>`;
return `<svg viewBox="0 0 360 170" class="sv" role="img" aria-label="Carbone asymétrique : alanine et glycine">
${pan(90,"CH₃","H","NH₂","COOH","C*")}${pan(270,"H","H","NH₂","COOH","C",hi)}
<text x="90" y="144" text-anchor="middle" style="font-weight:600">Alanine</text><text x="90" y="160" text-anchor="middle" class="s">4 substituants différents : C*</text>
<text x="270" y="144" text-anchor="middle" style="font-weight:600">Glycine</text><text x="270" y="160" text-anchor="middle" class="s">2 H identiques : pas de C*</text></svg>`};
CAP.cstar="Un carbone asymétrique (C*) porte quatre substituants tous différents : il rend la molécule chirale.";

S.sn1=()=>`<svg viewBox="0 0 360 180" class="sv" role="img" aria-label="Mécanisme SN1 : carbocation plan et mélange racémique">
${AR(98,78,134,78)}${AR(226,70,260,44)}${AR(226,86,260,112)}
${BOX(6,58,92,40,"Substrat","C tertiaire")}${BOX(134,58,92,40,"Carbocation","plan")}${BOX(262,16,92,40,"Produit","énantiomère R")}${BOX(262,100,92,40,"Produit","énantiomère S")}
<text x="116" y="116" text-anchor="middle" class="s">étape 1 : lente</text>
<text x="300" y="11" text-anchor="middle" class="fx" style="font-weight:600">Nu⁻ par le haut</text><text x="300" y="156" text-anchor="middle" class="fx" style="font-weight:600">Nu⁻ par le bas</text>
<text x="180" y="176" text-anchor="middle" style="font-weight:600">deux côtés : mélange racémique</text></svg>`;
CAP.sn1="SN1 : le groupe partant s'en va d'abord (carbocation plan), puis le nucléophile attaque des deux côtés : mélange racémique.";

S.pka=()=>{const X=d=>44+(d+3)*49.33,Y=f=>160-120*f;let a="",b="";for(let d=-3;d<=3.001;d+=.1){const f=1/(1+10**d);a+=(a?"L":"M")+X(d).toFixed(1)+","+Y(f).toFixed(1);b+=(b?"L":"M")+X(d).toFixed(1)+","+Y(1-f).toFixed(1)}
return `<svg viewBox="0 0 360 186" class="sv" role="img" aria-label="Proportion de la forme acide et de la forme basique selon le pH">
<line class="ax" x1="44" y1="160" x2="344" y2="160"/><line class="ax" x1="44" y1="40" x2="44" y2="160"/><line class="ax ds" x1="${X(0)}" y1="40" x2="${X(0)}" y2="160"/>
<path class="cv" d="${a}"/><path class="cv2" d="${b}"/>
<text x="40" y="44" text-anchor="end" class="s">100 %</text><text x="40" y="104" text-anchor="end" class="s">50 %</text><text x="40" y="164" text-anchor="end" class="s">0 %</text>
<text x="${X(0)}" y="32" text-anchor="middle" style="font-weight:600">pH = pKa</text>
<text x="66" y="62" class="at" style="fill:var(--pri)">AH</text><text x="322" y="62" text-anchor="end" class="at fx">A⁻</text>
<text x="100" y="146" text-anchor="middle" class="s">AH domine</text><text x="288" y="146" text-anchor="middle" class="s">A⁻ domine</text>
<text x="${X(-1)}" y="177" text-anchor="middle" class="s">pKa − 1</text><text x="${X(0)}" y="177" text-anchor="middle" class="s">pKa</text><text x="${X(1)}" y="177" text-anchor="middle" class="s">pKa + 1</text><text x="344" y="177" text-anchor="end" class="s">pH</text></svg>`};
CAP.pka="À pH = pKa, AH et A⁻ sont à 50 / 50. À pH < pKa, AH domine ; à pH > pKa, A⁻ domine.";

S.phs=()=>{let bar="",tk="";for(let i=0;i<14;i++){const c=i+.5,st=c<7?`fill:var(--acc);fill-opacity:${((7-c)/7*.55).toFixed(2)}`:`fill:var(--pri);fill-opacity:${((c-7)/7*.55).toFixed(2)}`;bar+=`<rect x="${(20+i*22.857).toFixed(1)}" y="60" width="22.9" height="26" style="${st}"/>`}
for(let i=0;i<=14;i++)tk+=`<text x="${(20+i*22.857).toFixed(1)}" y="102" text-anchor="middle" class="s">${i}</text>`;
const xs=20+7.4*22.857;
return `<svg viewBox="0 0 360 160" class="sv" role="img" aria-label="Échelle de pH de 0 à 14">
<rect x="20" y="60" width="320" height="26" rx="3" class="ax"/>${bar}
<text x="70" y="77" text-anchor="middle">acide</text><text x="180" y="77" text-anchor="middle">neutre</text><text x="285" y="77" text-anchor="middle">basique</text>
<polygon class="pt" points="${xs.toFixed(1)},58 ${(xs-6).toFixed(1)},44 ${(xs+6).toFixed(1)},44"/><text x="${xs.toFixed(1)}" y="36" text-anchor="middle" class="fx" style="font-weight:600">sang 7,4</text>${tk}
<text x="6" y="128" class="s">[H₃O⁺] = 1 mol/L</text><text x="180" y="128" text-anchor="middle" class="s">10⁻⁷</text><text x="354" y="128" text-anchor="end" class="s">10⁻¹⁴</text>
<text x="180" y="152" text-anchor="middle" style="font-weight:600">1 unité de pH = facteur 10 sur [H₃O⁺]</text></svg>`};
CAP.phs="Une unité de pH correspond à un facteur 10 sur [H₃O⁺]. Le sang est légèrement basique : pH 7,4.";

S.bic=()=>`<svg viewBox="0 0 360 168" class="sv" role="img" aria-label="Rapport bicarbonates sur CO2 dans le sang">
<text x="180" y="16" text-anchor="middle" style="font-weight:600">pH = 6,1 + log ([HCO₃⁻] / [CO₂])</text>
<text x="8" y="52">HCO₃⁻</text><rect x="70" y="38" width="200" height="18" rx="3" class="soft"/><text x="278" y="52">24 mmol/L</text>
<text x="8" y="86">CO₂</text><rect x="70" y="72" width="10" height="18" rx="2" style="fill:var(--acc);fill-opacity:.5;stroke:var(--acc);stroke-width:1.5"/><text x="88" y="86">1,2 mmol/L</text>
<text x="180" y="118" text-anchor="middle" style="font-weight:600">24 / 1,2 = 20 ; log 20 = 1,3 ; pH = 7,4</text>
<text x="180" y="142" text-anchor="middle" class="s">CO₂ : réglé par les poumons (minutes)</text><text x="180" y="158" text-anchor="middle" class="s">HCO₃⁻ : réglé par les reins (jours)</text></svg>`;
CAP.bic="Valeurs usuelles du sang artériel. Le rapport 20 / 1 donne pH 7,4, bien que le pKa du couple soit de 6,1.";
