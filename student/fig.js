/* Schémas et graphiques des fiches : f.g = [{s: svg, c: légende}] */
(function(){
var W=320,H=200;
var K={i:"var(--ink)",m:"var(--mc)",a:"var(--acc)",l:"var(--line)",t:"var(--mute)",r:"var(--kob)",o:"var(--okb)",c:"var(--card)"};
function S(b,h){return '<svg viewBox="0 0 '+W+' '+(h||H)+'" xmlns="http://www.w3.org/2000/svg" font-family="Inter,system-ui,sans-serif" font-size="11" role="img">'+b+'</svg>'}
function T(x,y,s,o){o=o||{};return '<text x="'+x+'" y="'+y+'" fill="'+(o.c||K.i)+'"'+(o.a?' text-anchor="'+o.a+'"':'')+(o.w?' font-weight="700"':'')+(o.s?' font-size="'+o.s+'"':'')+(o.i?' font-style="italic"':'')+'>'+s+'</text>'}
function L(x1,y1,x2,y2,c,w,d){return '<line x1="'+x1+'" y1="'+y1+'" x2="'+x2+'" y2="'+y2+'" stroke="'+(c||K.i)+'" stroke-width="'+(w||1.5)+'"'+(d?' stroke-dasharray="'+d+'"':'')+' stroke-linecap="round"/>'}
function P(d,c,w,f,da){return '<path d="'+d+'" stroke="'+(c||K.i)+'" stroke-width="'+(w==null?1.5:w)+'" fill="'+(f||"none")+'"'+(da?' stroke-dasharray="'+da+'"':'')+' stroke-linejoin="round" stroke-linecap="round"/>'}
function R(x,y,w,h,c,f,rx,sw){return '<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+(rx==null?6:rx)+'" stroke="'+(c||K.i)+'" stroke-width="'+(sw||1.5)+'" fill="'+(f||"none")+'"/>'}
function O(x,y,r,c,f,w){return '<circle cx="'+x+'" cy="'+y+'" r="'+r+'" stroke="'+(c||K.i)+'" stroke-width="'+(w||1.5)+'" fill="'+(f||"none")+'"/>'}
function A(x1,y1,x2,y2,c,w,d){c=c||K.i;var a=Math.atan2(y2-y1,x2-x1),h=7,s=.45;
 return L(x1,y1,x2-Math.cos(a)*3,y2-Math.sin(a)*3,c,w,d)+'<path d="M'+x2+' '+y2+'L'+(x2-h*Math.cos(a-s))+' '+(y2-h*Math.sin(a-s))+'L'+(x2-h*Math.cos(a+s))+' '+(y2-h*Math.sin(a+s))+'Z" fill="'+c+'"/>'}
function BX(x,y,w,h,s,c,f){return R(x,y,w,h,c||K.m,f||K.c)+T(x+w/2,y+h/2+4,s,{a:"middle"})}
/* repère */
function G(o){var p=o.p||26,x0=o.x[0],x1=o.x[1],y0=o.y[0],y1=o.y[1],hh=o.h||H;
 var X=function(x){return +(p+(x-x0)/(x1-x0)*(W-2*p)).toFixed(1)},Y=function(y){return +(hh-p-(y-y0)/(y1-y0)*(hh-2*p)).toFixed(1)};
 var b="";if(o.grid){for(var gx=Math.ceil(x0);gx<=x1;gx++)b+=L(X(gx),Y(y0),X(gx),Y(y1),K.l,.6);for(var gy=Math.ceil(y0);gy<=y1;gy++)b+=L(X(x0),Y(gy),X(x1),Y(gy),K.l,.6)}
 var ax=Math.min(Math.max(0,y0),y1),ay=Math.min(Math.max(0,x0),x1);
 b+=A(X(x0),Y(ax),X(x1)+8,Y(ax),K.t,1.2)+A(X(ay),Y(y0),X(ay),Y(y1)-8,K.t,1.2);
 if(o.xl)b+=T(X(x1)+6,Y(ax)-6,o.xl,{a:"end",c:K.t,i:1});if(o.yl)b+=T(X(ay)+6,Y(y1)-2,o.yl,{c:K.t,i:1});
 var g={X:X,Y:Y,b:b,add:function(s){g.b+=s;return g},
 f:function(fn,a,z,c,w,d){var d2="",up=false;for(var k=0;k<=160;k++){var x=a+(z-a)*k/160,y=fn(x);if(!isFinite(y)||y<y0-.5||y>y1+.5){up=false;continue}d2+=(up?"L":"M")+X(x)+" "+Y(y);up=true}g.b+=P(d2,c||K.m,w||2.2,null,d);return g},
 out:function(){return S(g.b,hh)}};return g}
window.FG={W:W,H:H,K:K,S:S,T:T,L:L,P:P,R:R,O:O,A:A,BX:BX,G:G};
function set(m,i,arr){if(FI[m]&&FI[m][i])FI[m][i].g=arr}

/* ===================== MATHÉMATIQUES (spécialité) ===================== */
(function(){var g=G({x:[0,10.5],y:[0,5],xl:"n",yl:"uₙ"}),u=0,s="";
 for(var n=0;n<=10;n++){s+=O(g.X(n),g.Y(u),3.2,K.m,K.m);u=.5*u+2}
 g.add(L(g.X(0),g.Y(4),g.X(10.5),g.Y(4),K.a,1.6,"5 4")+T(g.X(10.4),g.Y(4)-6,"ℓ = 4",{a:"end",c:K.a,w:1})+s+T(g.X(0)+4,g.Y(0)-6,"u₀ = 0",{c:K.t}));
 set("mat",0,[{s:g.out(),c:"uₙ₊₁ = 0,5uₙ + 2 : suite croissante et majorée par 4, donc convergente ; sa limite ℓ vérifie ℓ = 0,5ℓ + 2, soit ℓ = 4."}])})();
(function(){var g=G({x:[-3,5],y:[-4,6],xl:"x",yl:"y"});
 g.add(L(g.X(1),g.Y(-4),g.X(1),g.Y(6),K.a,1.4,"5 4")+L(g.X(-3),g.Y(1),g.X(5),g.Y(1),K.a,1.4,"5 4")+T(g.X(1)+4,g.Y(-3.4),"x = 1",{c:K.a})+T(g.X(4.9),g.Y(1)-5,"y = 1",{a:"end",c:K.a}));
 g.f(function(x){return 1/(x-1)+1},-3,.98).f(function(x){return 1/(x-1)+1},1.02,5);
 set("mat",1,[{s:g.out(),c:"f(x) = 1/(x − 1) + 1 : limite infinie en 1 (asymptote verticale x = 1) et limite 1 en ±∞ (asymptote horizontale y = 1)."}])})();
(function(){var g=G({x:[-2.4,2.6],y:[-4,4],xl:"x",yl:"y"}),f=function(x){return x*x*x-3*x},a=1.5,fa=f(a),da=3*a*a-3;
 g.f(function(x){return da*(x-a)+fa},.6,2.35,K.a,1.6,"5 4").f(f,-2.4,2.4);
 g.add(O(g.X(a),g.Y(fa),3.5,K.a,K.a)+T(g.X(a)+8,g.Y(fa)+4,"tangente en a",{c:K.a})+O(g.X(0),g.Y(0),3.5,K.r,K.r)+T(g.X(0)+8,g.Y(0)-6,"inflexion",{c:K.r})+T(g.X(-1.9),g.Y(3.3),"concave",{c:K.t})+T(g.X(1.1),g.Y(3.3),"convexe",{c:K.t}));
 set("mat",2,[{s:g.out(),c:"f(x) = x³ − 3x. Tangente en a : y = f′(a)(x − a) + f(a). f″(x) = 6x change de signe en 0 : point d'inflexion, f concave puis convexe."}])})();
(function(){var g=G({x:[-3,5],y:[-3,5],xl:"x",yl:"y",grid:1});
 g.f(function(x){return x},-3,5,K.t,1.2,"4 4").f(Math.exp,-3,1.7).f(Math.log,.03,5,K.a);
 g.add(O(g.X(0),g.Y(1),3,K.m,K.m)+O(g.X(1),g.Y(0),3,K.a,K.a)+T(g.X(1.25),g.Y(4.3),"exp",{c:K.m,w:1})+T(g.X(4.2),g.Y(1.75),"ln",{c:K.a,w:1})+T(g.X(3.7),g.Y(4.4),"y = x",{c:K.t}));
 set("mat",3,[{s:g.out(),c:"Les courbes de exp et ln sont symétriques par rapport à la droite y = x : exp(0) = 1 et ln(1) = 0."}])})();
(function(){var g=G({x:[0,4.2],y:[0,5],xl:"x",yl:"y"}),f=function(x){return .25*x*x+.6},d="M"+g.X(1)+" "+g.Y(0);
 for(var k=0;k<=40;k++){var x=1+2*k/40;d+="L"+g.X(x)+" "+g.Y(f(x))}d+="L"+g.X(3)+" "+g.Y(0)+"Z";
 g.add('<path d="'+d+'" fill="var(--prisoft)" stroke="none"/>').f(f,0,4.2);
 g.add(L(g.X(1),g.Y(0),g.X(1),g.Y(f(1)),K.t,1,"3 3")+L(g.X(3),g.Y(0),g.X(3),g.Y(f(3)),K.t,1,"3 3")+T(g.X(1),g.Y(0)+14,"a",{a:"middle"})+T(g.X(3),g.Y(0)+14,"b",{a:"middle"})+T(g.X(2),g.Y(.7),"∫ f(x) dx",{a:"middle",w:1})+T(g.X(3.6),g.Y(4.3),"𝒞f",{c:K.m,w:1}));
 set("mat",4,[{s:g.out(),c:"Si f est continue et positive sur [a ; b], l'intégrale de a à b de f(x) dx est l'aire sous la courbe, en unités d'aire."}])})();
(function(){var b="",x0=20,y0=100;
 function br(x1,y1,x2,y2,p){var mx=(x1+x2)/2,my=(y1+y2)/2;return L(x1,y1,x2,y2,K.t,1.4)+T(mx-2,my+(y2<y1?-5:13),p,{a:"middle",c:K.m,w:1})}
 b+=O(x0,y0,3,K.i,K.i)+br(x0,y0,110,52,"0,3")+br(x0,y0,110,148,"0,7")+T(118,56,"A",{w:1})+T(118,152,"Ā",{w:1});
 b+=br(132,52,215,26,"0,8")+br(132,52,215,78,"0,2")+br(132,148,215,122,"0,4")+br(132,148,215,174,"0,6");
 [[26,"B","0,24"],[78,"B̄","0,06"],[122,"B","0,28"],[174,"B̄","0,42"]].forEach(function(r){b+=T(222,r[0]+4,r[1],{w:1})+T(250,r[0]+4,"→ "+r[2],{c:K.t})});
 var b2="",p=[.0282,.1211,.2335,.2668,.2001,.1029,.0368,.009,.0014,.0001,0];
 var g=G({x:[-.8,10.8],y:[0,.3],xl:"k",yl:"P(X = k)"});
 p.forEach(function(v,k){g.add('<rect x="'+(g.X(k)-9)+'" y="'+g.Y(v)+'" width="18" height="'+(g.Y(0)-g.Y(v))+'" fill="var(--mc)" opacity=".85"/>');g.add(T(g.X(k),g.Y(0)+13,k,{a:"middle",c:K.t,s:9}))});
 g.add(T(g.X(6),g.Y(.26),"B(10 ; 0,3)",{w:1})+T(g.X(6),g.Y(.22),"E(X) = np = 3",{c:K.t}));
 set("mat",5,[{s:S(b),c:"Arbre pondéré : la somme des branches issues d'un même nœud vaut 1. Probabilités totales : P(B) = 0,24 + 0,28 = 0,52."},{s:g.out(),c:"Loi binomiale B(10 ; 0,3) : P(X = k) = C(10, k) × 0,3ᵏ × 0,7¹⁰⁻ᵏ ; le pic est en k = 3, l'espérance."}])})();
(function(){var b=P("M40 140L200 140L280 90L120 90Z",K.m,1.6,"var(--prisoft)")+T(255,132,"plan 𝒫",{c:K.m,w:1});
 b+=A(150,115,150,30,K.a,2.2)+T(158,38,"n (a ; b ; c)",{c:K.a,w:1})+A(110,125,200,125,K.i,1.8)+T(170,138,"u",{w:1})+A(110,125,150,98,K.i,1.8)+T(118,104,"v",{w:1});
 b+=P("M150 107L158 107L158 115",K.t,1)+T(160,182,"n · u = 0 et n · v = 0 (produits scalaires)",{a:"middle",c:K.t});
 set("mat",6,[{s:S(b),c:"Un vecteur normal n est orthogonal à deux vecteurs non colinéaires du plan. Le plan a alors une équation ax + by + cz + d = 0."}])})();
(function(){var cx=150,cy=100,r=78,a=Math.PI/3,px=cx+r*Math.cos(a),py=cy-r*Math.sin(a),b="";
 b+=A(cx-r-15,cy,cx+r+20,cy,K.t,1.2)+A(cx,cy+r+12,cx,cy-r-14,K.t,1.2)+O(cx,cy,r,K.m,null,2);
 b+=L(cx,cy,px,py,K.i,1.8)+L(px,py,px,cy,K.a,1.6,"4 3")+L(px,py,cx,py,K.a,1.6,"4 3")+O(px,py,3.5,K.m,K.m);
 b+=P("M"+(cx+22)+" "+cy+"A22 22 0 0 0 "+(cx+22*Math.cos(a))+" "+(cy-22*Math.sin(a)),K.r,1.5)+T(cx+26,cy-8,"π/3",{c:K.r});
 b+=T(px,cy+14,"cos = 1/2",{a:"middle",c:K.a})+T(cx-6,py+4,"sin = √3/2",{a:"end",c:K.a})+T(px+6,py-6,"M",{w:1})+T(cx+r+4,cy+14,"1",{c:K.t})+T(cx+4,cy-r-4,"1",{c:K.t});
 set("mat",8,[{s:S(b),c:"Cercle trigonométrique : le point M associé à x a pour coordonnées (cos x ; sin x). Ici x = π/3."}])})();

/* ===================== MATHÉMATIQUES (épreuve anticipée) ===================== */
(function(){var g=G({x:[-1,5],y:[-5,6],xl:"x",yl:"y"});
 g.f(function(x){return 2*x-4},-.5,2,K.r).f(function(x){return 2*x-4},2,4.9,K.o);
 g.add(O(g.X(2),g.Y(0),3.5,K.i,K.i)+T(g.X(2)+6,g.Y(0)+15,"2",{w:1})+T(g.X(.3),g.Y(-4),"f(x) < 0",{c:K.r,w:1})+T(g.X(3.3),g.Y(4.5),"f(x) > 0",{c:K.o,w:1}));
 set("ma1",2,[{s:g.out(),c:"f(x) = 2x − 4 s'annule en x = 2 ; comme a = 2 > 0, f est négative avant 2 et positive après."}])})();
(function(){var g=G({x:[-2.5,4.5],y:[-2,4],xl:"x",yl:"y",grid:1}),f=function(x){return .5*(x-1)*(x-1)-1};
 g.add(L(g.X(-2.5),g.Y(1),g.X(4.5),g.Y(1),K.a,1.5,"5 4")+T(g.X(4.4),g.Y(1)-5,"y = 1",{a:"end",c:K.a})).f(f,-2.5,4.5);
 [-1,3].forEach(function(x){g.add(L(g.X(x),g.Y(1),g.X(x),g.Y(0),K.a,1.2,"3 3")+O(g.X(x),g.Y(1),3.5,K.a,K.a)+T(g.X(x),g.Y(0)+14,x,{a:"middle",w:1}))});
 set("ma1",3,[{s:g.out(),c:"Résoudre f(x) = 1 graphiquement : on lit les abscisses des points d'intersection de la courbe avec la droite y = 1, ici x = −1 et x = 3."}])})();
(function(){var x=function(v){return 30+(v-2)*13.5},y=95,b="";
 b+=L(x(2),150,x(21),150,K.t,1);for(var v=2;v<=20;v+=2)b+=L(x(v),146,x(v),154,K.t,1)+T(x(v),168,v,{a:"middle",c:K.t,s:10});
 b+=L(x(4),y,x(8),y,K.i,1.6)+L(x(14),y,x(19),y,K.i,1.6)+L(x(4),y-12,x(4),y+12,K.i,1.6)+L(x(19),y-12,x(19),y+12,K.i,1.6);
 b+=R(x(8),y-24,x(14)-x(8),48,K.m,"var(--prisoft)",3,2)+L(x(11),y-24,x(11),y+24,K.m,2.6);
 [[4,"min"],[8,"Q₁"],[11,"Me"],[14,"Q₃"],[19,"max"]].forEach(function(r){b+=T(x(r[0]),y-32,r[1],{a:"middle",w:1,s:10})});
 b+=T(160,190,"Écart interquartile : Q₃ − Q₁ = 6",{a:"middle",c:K.t});
 set("ma1",4,[{s:S(b),c:"Boîte à moustaches : 50 % des valeurs sont entre Q₁ et Q₃ ; la médiane partage la série en deux moitiés."}])})();
(function(){var b="",fs=[[function(x){return x*x-1.5},"Δ > 0","2 racines"],[function(x){return x*x},"Δ = 0","1 racine double"],[function(x){return x*x+1},"Δ < 0","aucune racine"]];
 fs.forEach(function(q,i){var ox=8+i*104,X=function(x){return ox+48+x*24},Y=function(y){return 130-y*24},d="",u=false;
  b+=L(ox+4,130,ox+94,130,K.t,1)+L(X(0),168,X(0),30,K.t,1);
  for(var k=0;k<=60;k++){var xx=-2+4*k/60,yy=q[0](xx);if(yy>3.8){u=false;continue}d+=(u?"L":"M")+X(xx).toFixed(1)+" "+Y(yy).toFixed(1);u=true}
  b+=P(d,K.m,2.2)+T(ox+48,186,q[1],{a:"middle",w:1})+T(ox+48,22,q[2],{a:"middle",c:K.t,s:10})});
 set("ma1",5,[{s:S(b),c:"Second degré avec a > 0 : selon le signe du discriminant Δ = b² − 4ac, la parabole coupe l'axe des abscisses en 2, 1 ou 0 point."}])})();

/* ===================== SVT ===================== */
(function(){var b="";
 function ch(x,cols,lb){var s="";cols.forEach(function(c,k){s+=R(x+k*13,40,10,50,"none",c[0],4,0)+R(x+k*13,90,10,50,"none",c[1],4,0)+T(x+k*13+5,36,lb[k][0],{a:"middle",s:10,w:1})+T(x+k*13+5,155,lb[k][1],{a:"middle",s:10,w:1})});return s}
 var M="var(--mc)",Ac="var(--acc)";
 b+=T(70,20,"Avant (prophase I)",{a:"middle",c:K.t})+ch(30,[[M,M],[M,M],[Ac,Ac],[Ac,Ac]],[["A","B"],["A","B"],["a","b"],["a","b"]]);
 b+=P("M57 92C64 84 70 100 77 92",K.r,2)+T(67,178,"chiasma",{a:"middle",c:K.r});
 b+=A(120,90,175,90,K.t,1.6)+T(147,80,"échange",{a:"middle",c:K.t,s:10});
 b+=T(245,20,"Après",{a:"middle",c:K.t})+ch(205,[[M,M],[M,Ac],[Ac,M],[Ac,Ac]],[["A","B"],["A","b"],["a","B"],["a","b"]]);
 b+=T(245,178,"AB, Ab, aB, ab",{a:"middle",w:1});
 set("svt",0,[{s:S(b),c:"Crossing-over entre chromatides de chromosomes homologues (prophase I) : il crée des chromatides recombinées (Ab, aB), source de brassage intrachromosomique."}])})();
(function(){var b="",sp=["Lamproie","Requin","Grenouille","Lézard","Souris"],tx=[40,100,160,220,280],ty=40;
 sp.forEach(function(s,i){b+=T(tx[i],ty-8,s,{a:"middle",w:1,s:10})});
 var nodes=[[250,90,3,4],[205,120,2,"n1"],[165,145,1,"n2"],[130,170,0,"n3"]];
 b+=L(130,182,130,170)+L(130,170,40,ty)+L(130,170,165,145)+L(165,145,100,ty)+L(165,145,205,120)+L(205,120,160,ty)+L(205,120,250,90)+L(250,90,220,ty)+L(250,90,280,ty);
 [[150,158,"mâchoires"],[187,133,"4 membres"],[230,106,"amnios"],[268,66,"poils"]].forEach(function(r){b+=R(r[0]-4,r[1]-5,8,8,K.a,K.a,1,1)+T(r[0]+8,r[1]+3,r[2],{c:K.a,s:10})});
 b+=T(10,195,"■ caractère dérivé (innovation) acquis par l'ancêtre commun",{c:K.t,s:10});
 set("svt",1,[{s:S(b),c:"Arbre phylogénétique : chaque nœud représente un ancêtre commun hypothétique ; les espèces partageant un caractère dérivé forment un groupe."}])})();
(function(){var b="";
 b+=R(0,150,320,50,"none","var(--prisoft)",0,0)+T(10,190,"asthénosphère (manteau ductile)",{c:K.t,s:10});
 b+=P("M0 62L160 62",K.a,1.2)+T(50,55,"océan",{c:K.a,s:10});
 b+=P("M0 66L150 66C175 66 195 80 215 110L250 175L228 186L196 122C180 96 168 88 150 88L0 88Z",K.m,1.6,"var(--ok)");
 b+=T(14,81,"lithosphère océanique",{s:10});
 b+=P("M165 64L190 56L230 42L250 24L262 42L320 42L320 140L250 130C228 100 205 80 175 70Z",K.i,1.6,"var(--card)");
 b+=T(282,70,"plaque",{a:"middle",s:10})+T(282,83,"continentale",{a:"middle",s:10});
 b+=P("M250 24L256 12L262 42",K.r,1.6)+T(256,8,"volcan",{a:"middle",c:K.r,s:10});b+=T(236,20,"relief : chaîne de montagnes",{a:"end",c:K.m,s:10,w:1});
 b+=P("M226 132C238 100 248 70 256 30",K.r,1.4,null,"3 3")+O(226,134,6,K.r,"var(--ko)")+T(200,146,"fusion partielle",{a:"end",c:K.r,s:10});
 b+=T(163,58,"fosse",{a:"end",c:K.t,s:10})+A(60,110,130,110,K.m,2)+T(60,126,"la plaque plonge",{c:K.m,s:10});
 set("svt",2,[{s:S(b),c:"Subduction : la lithosphère océanique, ancienne et dense, plonge sous la plaque continentale ; sa déshydratation provoque la fusion partielle du manteau sus-jacent, un volcanisme explosif et l'épaississement de la marge, qui se soulève : c'est une chaîne de montagnes de type andin (Andes)."}])})();
(function(){var b="";
 b+=O(30,28,15,K.a,"var(--acc)")+T(52,32,"Soleil",{c:K.t,s:10});
 b+=R(0,150,320,50,"none","var(--prisoft)",0,0)+L(0,150,320,150,K.m,2)+T(160,182,"Surface terrestre",{a:"middle",w:1});
 b+=R(0,70,320,26,"none","var(--prisoft)",0,0)+T(316,88,"gaz à effet de serre",{a:"end",c:K.m,s:10});
 b+=A(42,42,100,148,K.a,2)+T(78,112,"lumière",{a:"end",c:K.a,s:10});
 b+=A(170,148,170,98,K.r,2)+A(190,98,190,146,K.r,2)+A(230,148,262,20,K.r,1.4,"4 3");
 b+=T(160,128,"IR émis",{a:"end",c:K.r,s:10})+T(198,128,"IR réémis",{c:K.r,s:10})+T(256,24,"vers l'espace",{a:"end",c:K.t,s:10});
 set("svt",3,[{s:S(b),c:"Effet de serre : la surface réchauffée par le Soleil émet des infrarouges (IR) ; les gaz à effet de serre en absorbent une partie et la réémettent vers le sol."}])})();
(function(){var b="";
 b+=R(10,40,90,140,K.t,null,40)+T(55,30,"muscle étiré",{a:"middle",c:K.t,s:10});
 b+=P("M40 120C50 105 60 105 70 120",K.m,2)+T(55,140,"fuseau",{a:"middle",c:K.m,s:10});
 b+=R(220,60,90,90,K.i,"var(--card)",45)+T(265,165,"moelle épinière",{a:"middle",s:10})+P("M250 80C255 105 275 105 280 80L280 130C275 110 255 110 250 130Z",K.t,1);
 b+=A(70,112,235,92,K.m,2)+T(150,88,"neurone sensitif",{a:"middle",c:K.m,s:10});
 b+=O(240,95,4,K.r,K.r)+A(255,115,72,160,K.a,2)+T(150,160,"motoneurone",{a:"middle",c:K.a,s:10});
 b+=T(160,195,"synapse dans la substance grise",{a:"middle",c:K.t,s:10});
 set("svt",4,[{s:S(b),c:"Réflexe myotatique : l'étirement stimule les fuseaux neuromusculaires ; le message sensitif atteint la moelle où une synapse active le motoneurone, qui fait contracter le muscle."}])})();
(function(){var b="";
 b+=P("M10 60L120 60C150 60 150 140 120 140L10 140",K.m,2,"var(--prisoft)")+T(20,100,"neurone",{s:10})+T(20,113,"présynaptique",{s:10});
 [[95,85],[108,105],[92,120],[115,75]].forEach(function(v){b+=O(v[0],v[1],7,K.a,"var(--card)")+'<circle cx="'+v[0]+'" cy="'+v[1]+'" r="2.5" fill="var(--acc)"/>'});
 b+=T(80,170,"vésicules",{a:"middle",c:K.a,s:10});
 b+=P("M200 50C175 50 175 150 200 150L310 150L310 50Z",K.i,2,"var(--card)")+T(255,180,"neurone postsynaptique",{a:"middle",s:10});
 for(var y=70;y<=130;y+=20)b+=R(176,y-4,8,8,K.o,"var(--ok)",2,1.5);
 b+=T(160,35,"fente synaptique",{a:"middle",c:K.t,s:10})+L(160,40,160,95,K.t,1,"3 3");
 [[150,90],[160,105],[148,115],[165,82]].forEach(function(v){b+='<circle cx="'+v[0]+'" cy="'+v[1]+'" r="2.5" fill="var(--acc)"/>'});
 b+=T(240,105,"récepteurs",{c:K.o,s:10})+A(205,100,236,100,K.o,1.2);
 set("svt",6,[{s:S(b),c:"Synapse chimique : le message électrique déclenche la libération du neurotransmetteur, qui se fixe sur les récepteurs du neurone postsynaptique."}])})();
(function(){var b="";
 b+=BX(100,84,120,32,"Glycémie ≈ 1 g/L",K.i,"var(--prisoft)");
 b+=BX(10,10,120,32,"Hyperglycémie",K.r)+BX(190,10,120,32,"Cellules β (pancréas)",K.m);
 b+=A(132,26,188,26,K.t,1.4)+A(250,44,190,82,K.m,1.8)+T(255,66,"insuline",{c:K.m,w:1});
 b+=BX(10,158,120,32,"Hypoglycémie",K.a)+BX(190,158,120,32,"Cellules α (pancréas)",K.a);
 b+=A(132,174,188,174,K.t,1.4)+A(250,156,190,118,K.a,1.8)+T(255,140,"glucagon",{c:K.a,w:1});
 b+=T(8,66,"stockage du glucose",{c:K.m,s:10})+T(8,79,"(foie, muscles)",{c:K.m,s:10})+T(8,128,"libération du glucose",{c:K.a,s:10})+T(8,141,"(foie)",{c:K.a,s:10});
 set("svt",7,[{s:S(b),c:"Régulation de la glycémie par rétrocontrôle : l'insuline la fait baisser (stockage du glucose), le glucagon la fait remonter (libération du glucose par le foie)."}])})();

/* ===================== SES ===================== */
(function(){var b="";
 b+=BX(10,20,120,34,"Facteur travail",K.m)+BX(10,83,120,34,"Facteur capital",K.m)+BX(10,146,120,34,"Progrès technique",K.a);
 b+=T(10,198,"(productivité globale des facteurs)",{a:"start",c:K.t,s:9});
 b+=A(132,37,198,90,K.t,1.4)+A(132,100,198,100,K.t,1.4)+A(132,163,198,110,K.a,1.6);
 b+=BX(200,80,110,40,"Croissance du PIB",K.i,"var(--prisoft)");
 set("ses",0,[{s:S(b),c:"Sources de la croissance : hausse de la quantité de facteurs (travail, capital) et gains de productivité globale des facteurs, liés au progrès technique."}])})();
(function(){var b="",rows=[["","Drap","Vin"],["Angleterre","100 h","120 h"],["Portugal","90 h","80 h"]];
 rows.forEach(function(r,i){var y=40+i*38;if(i)b+=L(20,y-24,310,y-24,K.l,1);r.forEach(function(c,j){b+=T(j?[0,150,250][j]:30,y,c,{a:j?"middle":"start",w:!i||!j})})});
 b+=R(118,60,64,28,K.o,null,6,2)+R(218,98,64,28,K.o,null,6,2);
 b+=T(160,160,"Coût relatif du vin : 120/100 = 1,2 en Angleterre",{a:"middle",c:K.t,s:10})+T(160,176,"contre 80/90 ≈ 0,89 au Portugal",{a:"middle",c:K.t,s:10});
 set("ses",1,[{s:S(b,190),c:"Exemple de Ricardo (heures de travail par unité) : le Portugal a un avantage absolu dans les deux biens, mais chaque pays gagne à se spécialiser selon son avantage comparatif (encadré)."}])})();
(function(){var g=G({x:[0,10],y:[0,10],xl:"emploi",yl:"salaire"});
 g.f(function(x){return 9-.8*x},.5,10.5,K.m).f(function(x){return 1+.8*x},.5,10,K.a);
 g.add(L(g.X(0),g.Y(7),g.X(10),g.Y(7),K.r,1.6,"5 4")+T(g.X(10),g.Y(7)+14,"salaire minimum",{a:"end",c:K.r})+O(g.X(5),g.Y(5),3.5,K.i,K.i)+L(g.X(0),g.Y(5),g.X(5),g.Y(5),K.t,1,"3 3")+T(g.X(0)+4,g.Y(5)-4,"w*",{c:K.t}));
 g.add(L(g.X(2.5),g.Y(7),g.X(7.5),g.Y(7),K.r,4)+T(g.X(5),g.Y(7)+16,"chômage",{a:"middle",c:K.r,w:1})+T(g.X(9.8),g.Y(2.7),"Demande",{a:"end",c:K.m})+T(g.X(9.6),g.Y(9.4),"Offre",{a:"end",c:K.a}));
 set("ses",2,[{s:g.out(),c:"Analyse néoclassique du marché du travail : un salaire fixé au-dessus du salaire d'équilibre w* crée un excès d'offre de travail, donc du chômage."}])})();
(function(){var g=G({x:[0,10],y:[0,10],xl:"temps",yl:"prix de l'actif"}),f=function(t){return t<7?2+.12*Math.exp(.6*t)*1.1:Math.max(2.2,9.2-3.5*(t-7))};
 g.f(f,0,9.8);g.add(L(g.X(0),g.Y(3.3),g.X(10),g.Y(3.3),K.t,1.2,"5 4")+T(g.X(4.6),g.Y(3.3)+14,"valeur fondamentale",{c:K.t,s:10}));
 g.add(T(g.X(3),g.Y(4.6),"euphorie",{a:"middle",c:K.m,s:10})+T(g.X(6),g.Y(9.4),"bulle",{a:"middle",c:K.r,w:1})+T(g.X(8.6),g.Y(6),"krach",{c:K.r,w:1}));
 set("ses",3,[{s:g.out(),c:"Bulle spéculative : le prix d'un actif s'écarte durablement de sa valeur fondamentale (comportements mimétiques, crédit abondant), puis s'effondre lors du krach."}])})();
(function(){var g=G({x:[2014.6,2020.4],y:[95,120],xl:"année",yl:"indice"}),v=[[2015,100],[2016,104],[2017,110],[2018,108],[2019,115],[2020,112]],d="";
 v.forEach(function(p,i){d+=(i?"L":"M")+g.X(p[0])+" "+g.Y(p[1])});g.add(P(d,K.m,2.2));
 v.forEach(function(p){g.add(O(g.X(p[0]),g.Y(p[1]),3.2,K.m,K.m)+T(g.X(p[0]),g.Y(p[1])-8,p[1],{a:"middle",s:10})+T(g.X(p[0]),g.Y(95)+14,p[0],{a:"middle",c:K.t,s:9}))});
 g.add(L(g.X(2015),g.Y(100),g.X(2020.4),g.Y(100),K.t,1,"3 3")+T(g.X(2017.5),g.Y(97),"base 100 en 2015",{a:"middle",c:K.t,s:10}));
 set("ses",7,[{s:g.out(),c:"Indice base 100 : 115 en 2019 signifie +15 % depuis 2015. De 2017 à 2018, la baisse est de 2 points, soit (108 − 110)/110 ≈ −1,8 %."}])})();
(function(){var g=G({x:[0,10],y:[0,10],xl:"quantité",yl:"prix"});
 g.f(function(x){return 9-.8*x},.5,10.5,K.m).f(function(x){return 1+.8*x},.5,10,K.a);
 g.add(O(g.X(5),g.Y(5),4,K.i,K.i)+L(g.X(0),g.Y(5),g.X(5),g.Y(5),K.t,1,"3 3")+L(g.X(5),g.Y(0),g.X(5),g.Y(5),K.t,1,"3 3")+T(g.X(0)+4,g.Y(5)-5,"p*",{c:K.t,w:1})+T(g.X(5)+4,g.Y(0)-5,"q*",{c:K.t,w:1}));
 g.add(T(g.X(1.4),g.Y(7.9)+16,"Demande",{c:K.m})+T(g.X(9.6),g.Y(9.4),"Offre",{a:"end",c:K.a}));
 set("ses",8,[{s:g.out(),c:"Marché concurrentiel : la demande diminue et l'offre augmente avec le prix ; leur intersection donne le prix et la quantité d'équilibre."}])})();

/* ===================== PHYSIQUE-CHIMIE ===================== */
(function(){var g=G({x:[0,10],y:[0,6],xl:"x",yl:"y"}),f=function(x){return -.22*(x-5)*(x-5)+5.2},sx=g.X(1)-g.X(0),sy=g.Y(0)-g.Y(1);
 g.f(f,0,10,K.m);
 [1,5,8.5].forEach(function(x){var y=f(x),s=-.44*(x-5),vx=sx,vy=-s*sy,n=Math.sqrt(vx*vx+vy*vy),X=g.X(x),Y=g.Y(y);
  g.add(O(X,Y,3,K.i,K.i)+A(X,Y,X+34*vx/n,Y+34*vy/n,K.a,2)+A(X,Y,X,Y+26,K.r,2))});
 g.add(T(g.X(1)+16,g.Y(f(1))-26,"v",{c:K.a,w:1})+T(g.X(1)+6,g.Y(f(1))+26,"g",{c:K.r,w:1}));
 set("pc",0,[{s:g.out(),c:"Chute libre : l'accélération vaut g (vecteur constant) en tout point (verticale, vers le bas) ; la vitesse est tangente à la trajectoire parabolique."}])})();
(function(){var g=G({x:[0,10],y:[-2,2.4],xl:"t",yl:"u"});
 g.f(function(t){return 1.6*Math.sin(2*Math.PI*t/4)},0,10);
 g.add(A(g.X(1),g.Y(2.05),g.X(5),g.Y(2.05),K.a,1.4)+A(g.X(5),g.Y(2.05),g.X(1),g.Y(2.05),K.a,1.4)+T(g.X(3),g.Y(2.05)-5,"T",{a:"middle",c:K.a,w:1}));
 g.add(A(g.X(9),g.Y(0),g.X(9),g.Y(1.6),K.r,1.4)+T(g.X(9)+5,g.Y(.8),"A",{c:K.r,w:1})+L(g.X(1),g.Y(1.6),g.X(1),g.Y(2.05),K.t,1,"2 2")+L(g.X(5),g.Y(1.6),g.X(5),g.Y(2.05),K.t,1,"2 2"));
 set("pc",1,[{s:g.out(),c:"Signal périodique : période T (en s), fréquence f = 1/T (en Hz), amplitude A. Pour une onde, la longueur d'onde vaut λ = v × T."}])})();
(function(){var b="",x=function(p){return 20+p*20};
 b+=A(x(0),100,x(14)+10,100,K.i,1.6)+T(x(14)+8,92,"pH",{a:"end",w:1});
 for(var p=0;p<=14;p+=2)b+=L(x(p),96,x(p),104,K.i,1)+T(x(p),118,p,{a:"middle",c:K.t,s:10});
 b+=R(x(0),55,x(4.8)-x(0),30,"none","var(--ko)",4,0)+T((x(0)+x(4.8))/2,74,"CH₃COOH",{a:"middle",s:10,w:1});
 b+=R(x(4.8),55,x(14)-x(4.8),30,"none","var(--ok)",4,0)+T((x(4.8)+x(14))/2,74,"CH₃COO⁻ (base)",{a:"middle",s:10,w:1});
 b+=L(x(4.8),45,x(4.8),104,K.r,2)+T(x(4.8),40,"pKa = 4,8",{a:"middle",c:K.r,w:1});
 b+=T(160,150,"pH < pKa : forme acide majoritaire",{a:"middle",c:K.t})+T(160,168,"pH = pKa : [AH] = [A⁻]",{a:"middle",c:K.t});
 set("pc",3,[{s:S(b,180),c:"Diagramme de prédominance du couple acide éthanoïque / ion éthanoate : la frontière se situe à pH = pKa."}])})();
(function(){var g=G({x:[0,10],y:[0,1.15],xl:"t",yl:"[A]"}),th=2.2;
 g.f(function(t){return Math.exp(-Math.LN2*t/th)},0,10);
 g.add(L(g.X(0),g.Y(.5),g.X(th),g.Y(.5),K.a,1.3,"4 3")+L(g.X(th),g.Y(.5),g.X(th),g.Y(0),K.a,1.3,"4 3")+T(g.X(th),g.Y(0)+14,"t₁/₂",{a:"middle",c:K.a,w:1})+T(g.X(0)+4,g.Y(1)-6,"[A]₀",{c:K.t})+T(g.X(0)+4,g.Y(.5)-5,"[A]₀/2",{c:K.a}));
 set("pc",4,[{s:g.out(),c:"Temps de demi-réaction t₁/₂ : durée au bout de laquelle l'avancement atteint la moitié de sa valeur finale (ici, le réactif est à moitié consommé)."}])})();
(function(){var g=G({x:[0,10],y:[0,1.2],xl:"t",yl:"u_C"}),ta=2;
 g.f(function(t){return 1-Math.exp(-t/ta)},0,10);
 g.add(L(g.X(0),g.Y(1),g.X(10),g.Y(1),K.t,1.2,"5 4")+T(g.X(10),g.Y(1)-5,"E",{a:"end",c:K.t,w:1}));
 g.add(L(g.X(0),g.Y(0),g.X(ta),g.Y(1),K.a,1.4)+L(g.X(ta),g.Y(.63),g.X(ta),g.Y(0),K.r,1.2,"3 3")+L(g.X(0),g.Y(.63),g.X(ta),g.Y(.63),K.r,1.2,"3 3")+T(g.X(0)+4,g.Y(.63)-5,"0,63 E",{c:K.r})+T(g.X(ta),g.Y(0)+14,"τ = RC",{a:"middle",c:K.r,w:1})+T(g.X(.9),g.Y(.9),"tangente",{c:K.a,s:10}));
 set("pc",5,[{s:g.out(),c:"Charge d'un condensateur : u_C(t) = E(1 − e^(−t/τ)). À t = τ = RC, u_C = 0,63 E ; la tangente à l'origine coupe l'asymptote en t = τ."}])})();
(function(){var g=G({x:[0,20],y:[0,14],xl:"V (mL)",yl:"pH"}),pk=4.8,d="";
 function ph(v){if(v<=0)return 2.9;if(v<9.9)return Math.max(2.9,pk+Math.log10(v/(10-v)));if(v<=10.1)return 8.7;var c=.1*(v-10)/(10+v);return Math.min(13,14+Math.log10(c))}
 for(var k=0;k<=400;k++){var v=20*k/400;d+=(k?"L":"M")+g.X(v)+" "+g.Y(ph(v))}g.add(P(d,K.m,2.2));
 g.add(L(g.X(10),g.Y(0),g.X(10),g.Y(8.7),K.r,1.2,"3 3")+O(g.X(10),g.Y(8.7),3.5,K.r,K.r)+T(g.X(10)+6,g.Y(8.7)+4,"E",{c:K.r,w:1})+T(g.X(10),g.Y(0)+14,"V_E",{a:"middle",c:K.r,w:1}));
 g.add(L(g.X(5),g.Y(0),g.X(5),g.Y(pk),K.a,1.2,"3 3")+L(g.X(0),g.Y(pk),g.X(5),g.Y(pk),K.a,1.2,"3 3")+T(g.X(0)+4,g.Y(pk)-5,"pKa",{c:K.a,w:1})+T(g.X(5),g.Y(0)+14,"V_E/2",{a:"middle",c:K.a}));
 var g2=G({x:[0,5.5],y:[0,1.2],xl:"c (mmol/L)",yl:"A"});g2.f(function(c){return .2*c},0,5.5);
 [[1,.21],[2,.39],[3,.61],[4,.8],[5,.99]].forEach(function(p){g2.add(O(g2.X(p[0]),g2.Y(p[1]),3,K.i,K.i))});
 g2.add(T(g2.X(1),g2.Y(1),"A = k × c",{w:1})+L(g2.X(0),g2.Y(.5),g2.X(2.5),g2.Y(.5),K.a,1.2,"3 3")+L(g2.X(2.5),g2.Y(.5),g2.X(2.5),g2.Y(0),K.a,1.2,"3 3")+T(g2.X(2.5),g2.Y(0)+14,"c inconnue",{a:"middle",c:K.a,s:10}));
 set("pc",6,[{s:g.out(),c:"Titrage pH-métrique d'un acide faible par la soude : saut de pH à l'équivalence (méthode des tangentes ou maximum de dpH/dV) ; à la demi-équivalence, pH = pKa."},{s:g2.out(),c:"Droite d'étalonnage (loi de Beer-Lambert) : on lit la concentration inconnue à partir de l'absorbance mesurée."}])})();
(function(){var b="",lv=[[-13.6,"n = 1",178],[-3.4,"n = 2",100],[-1.51,"n = 3",66],[-.85,"n = 4",44],[0,"ionisation",22]];
 lv.forEach(function(l){var y=l[2];b+=L(70,y,240,y,l[0]===0?K.t:K.i,l[0]===0?1.2:2,l[0]===0?"4 3":null)+T(64,y+4,(l[0]+"").replace(".",",")+" eV",{a:"end",c:K.t,s:10})+T(246,y+4,l[1],{s:10})});
 b+=A(150,100,150,178,K.r,2)+P("M160 132q6 -6 12 0t12 0t12 0t12 0",K.a,1.6)+A(206,132,222,132,K.a,1.6)+T(166,120,"photon émis",{c:K.a,s:10})+T(158,160,"ΔE = 10,2 eV",{c:K.r,w:1});
 b+=T(300,140,"échelle",{a:"end",c:K.t,s:9})+T(300,151,"non linéaire",{a:"end",c:K.t,s:9});
 set("pc",8,[{s:S(b),c:"Niveaux d'énergie de l'atome d'hydrogène : lors d'une désexcitation de n = 2 vers n = 1, un photon d'énergie ΔE = hν = hc/λ est émis (ici λ ≈ 122 nm)."}])})();
(function(){var b="";
 b+=P("M20 90L20 175L120 175L120 90",K.i,1.6)+P("M200 90L200 175L300 175L300 90",K.i,1.6);
 b+=R(21,115,98,59,"none","var(--prisoft)",0,0)+R(201,115,98,59,"none","var(--prisoft)",0,0);
 b+=R(55,60,14,95,K.t,"var(--line)",2)+R(250,60,14,95,K.a,"var(--acc)",2);
 b+=T(62,170,"Zn²⁺",{a:"middle",s:10})+T(257,170,"Cu²⁺",{a:"middle",s:10})+T(30,85,"Zn (−)",{w:1})+T(268,85,"Cu (+)",{w:1});
 b+=P("M95 135L95 70L225 70L225 135",K.t,8,null)+P("M95 135L95 70L225 70L225 135",K.c,4,null)+T(160,92,"pont salin",{a:"middle",c:K.t,s:10});
 b+=P("M62 60L62 20L257 20L257 60",K.i,1.5)+O(160,20,11,K.i,K.c)+T(160,24,"A",{a:"middle",w:1});
 b+=A(90,12,135,12,K.m,1.6)+A(185,12,230,12,K.m,1.6)+T(112,8,"e⁻",{c:K.m,s:10})+T(208,8,"e⁻",{c:K.m,s:10});
 b+=T(70,195,"oxydation (anode)",{a:"middle",c:K.r,s:10})+T(250,195,"réduction (cathode)",{a:"middle",c:K.o,s:10});
 set("pc",9,[{s:S(b),c:"Pile Daniell : Zn → Zn²⁺ + 2e⁻ à l'anode (pôle −) ; Cu²⁺ + 2e⁻ → Cu à la cathode (pôle +). Les électrons circulent dans le circuit extérieur du zinc vers le cuivre."}])})();

/* ===================== SCIENCES DE L'INGÉNIEUR ===================== */
(function(){var b="",w=72;
 b+=T(10,18,"Chaîne d'information",{c:K.m,w:1})+T(10,118,"Chaîne de puissance",{c:K.a,w:1});
 ["Acquérir","Traiter","Communiquer"].forEach(function(s,i){b+=BX(10+i*100,28,w+10,30,s,K.m);if(i)b+=A(10+i*100-18,43,10+i*100-2,43,K.t,1.4)});
 ["Alimenter","Distribuer","Convertir","Transmettre"].forEach(function(s,i){b+=BX(4+i*78,128,70,30,s,K.a);if(i)b+=A(4+i*78-8,143,4+i*78,143,K.t,1.2)});
 b+=A(250,60,118,126,K.t,1.4,"4 3")+T(200,96,"ordres",{c:K.t,s:10})+T(160,185,"→ effecteur → action sur la matière d'œuvre",{a:"middle",s:10});
 set("si",0,[{s:S(b),c:"Architecture d'un système : la chaîne d'information élabore les ordres, la chaîne de puissance agit sur la matière d'œuvre."}])})();
(function(){var b="";
 b+=T(4,60,"consigne",{c:K.t,s:10})+A(4,70,52,70,K.i,1.4)+O(62,70,10,K.i,K.c)+T(62,74,"±",{a:"middle"});
 b+=A(72,70,96,70,K.i,1.4)+T(84,62,"ε",{a:"middle",c:K.r,w:1})+BX(96,54,74,32,"Correcteur",K.m)+A(170,70,192,70,K.i,1.4)+BX(192,54,70,32,"Système",K.m)+A(262,70,316,70,K.i,1.4)+T(316,62,"sortie",{a:"end",c:K.t,s:10});
 b+=P("M290 70L290 130L210 130",K.i,1.4)+BX(140,114,70,32,"Capteur",K.a)+P("M140 130L62 130",K.i,1.4)+A(62,130,62,82,K.i,1.4)+T(54,110,"mesure",{a:"end",c:K.t,s:10});
 var g=G({x:[0,10],y:[0,1.4],xl:"t",yl:"s(t)"}),f=function(t){return .9*(1-Math.exp(-.8*t)*(Math.cos(1.6*t)+.5*Math.sin(1.6*t)))};
 g.add(L(g.X(0),g.Y(1),g.X(10),g.Y(1),K.t,1.2,"5 4")+T(g.X(10),g.Y(1)-5,"consigne",{a:"end",c:K.t,s:10})+L(g.X(0),g.Y(.9),g.X(10),g.Y(.9),K.a,1,"2 3")).f(f,0,10);
 var tm=1.96;g.add(A(g.X(9),g.Y(.9),g.X(9),g.Y(1),K.r,1.2)+T(g.X(9)-4,g.Y(.9)+16,"erreur statique",{a:"end",c:K.r,s:10})+L(g.X(tm),g.Y(f(tm)),g.X(tm),g.Y(.9),K.r,1.2)+T(g.X(tm)+5,g.Y(f(tm))-3,"dépassement",{c:K.r,s:10}));
 set("si",4,[{s:S(b,160),c:"Boucle fermée : le comparateur calcule l'écart ε entre la consigne et la mesure du capteur ; le correcteur agit sur le système pour réduire cet écart."},{s:g.out(),c:"Réponse indicielle : la rapidité se lit au temps de réponse à 5 %, la précision à l'erreur statique, la stabilité au dépassement et aux oscillations."}])})();

/* ===================== NSI ===================== */
(function(){var b="";
 b+=T(70,18,"Pile (LIFO)",{a:"middle",w:1});[0,1,2,3].forEach(function(i){b+=BX(35,140-i*28,70,26,["7","3","9","5"][i],K.m)});
 b+=A(130,40,108,60,K.a,1.6)+T(136,40,"empiler / dépiler",{c:K.a,s:10})+T(70,186,"on retire le dernier entré",{a:"middle",c:K.t,s:10});
 b+=T(240,58,"File (FIFO)",{a:"middle",w:1});[0,1,2,3].forEach(function(i){b+=BX(178+i*32,80,30,30,["2","8","4","6"][i],K.m)});
 b+=A(318,95,310,95,K.a,1.6)+T(316,128,"enfiler",{a:"end",c:K.a,s:10})+A(176,95,160,95,K.r,1.6)+T(160,128,"défiler",{c:K.r,s:10})+T(240,160,"on retire le premier entré",{a:"middle",c:K.t,s:10});
 set("nsi",0,[{s:S(b),c:"Pile : dernier entré, premier sorti (annulation, appels récursifs). File : premier entré, premier sorti (impression, parcours en largeur)."}])})();
(function(){var b="",N={8:[160,25],3:[90,75],10:[230,75],1:[50,125],6:[130,125],14:[270,125],4:[105,175],7:[155,175],13:[245,175]};
 [[8,3],[8,10],[3,1],[3,6],[10,14],[6,4],[6,7],[14,13]].forEach(function(e){b+=L(N[e[0]][0],N[e[0]][1],N[e[1]][0],N[e[1]][1],K.t,1.4)});
 for(var k in N)b+=O(N[k][0],N[k][1],14,K.m,K.c,2)+T(N[k][0],N[k][1]+4,k,{a:"middle",w:1});
 b+=T(10,20,"racine",{c:K.t,s:10})+A(48,17,140,23,K.t,1)+T(310,40,"< à gauche",{a:"end",c:K.a,s:10})+T(310,54,"> à droite",{a:"end",c:K.a,s:10});
 set("nsi",5,[{s:S(b),c:"Arbre binaire de recherche : les clés du sous-arbre gauche sont plus petites, celles du droit plus grandes. Le parcours infixe donne 1, 3, 4, 6, 7, 8, 10, 13, 14."}])})();
(function(){var b="",N={A:[50,50],B:[160,30],C:[270,60],D:[90,160],E:[220,160]};
 [["A","B",4],["A","D",2],["B","C",3],["B","D",5],["B","E",1],["C","E",6],["D","E",7]].forEach(function(e){var p=N[e[0]],q=N[e[1]];b+=L(p[0],p[1],q[0],q[1],K.t,1.6)+R((p[0]+q[0])/2-8,(p[1]+q[1])/2-8,16,16,"none",K.c,8,0)+T((p[0]+q[0])/2,(p[1]+q[1])/2+4,e[2],{a:"middle",c:K.a,w:1,s:10})});
 for(var k in N)b+=O(N[k][0],N[k][1],15,K.m,K.c,2)+T(N[k][0],N[k][1]+4,k,{a:"middle",w:1});
 b+=T(160,195,"Liste d'adjacence de B : A, C, D, E",{a:"middle",c:K.t,s:10});
 set("nsi",7,[{s:S(b),c:"Graphe non orienté pondéré : 5 sommets, 7 arêtes. Le plus court chemin de A à E passe par B (4 + 1 = 5), et non par D (2 + 7 = 9)."}])})();

/* ===================== BIOLOGIE-ÉCOLOGIE ===================== */
(function(){var b="";
 b+=BX(110,160,100,30,"Herbe, graines",K.o)+BX(20,95,90,30,"Criquet",K.m)+BX(210,95,90,30,"Mulot",K.m)+BX(20,25,90,30,"Grenouille",K.m)+BX(210,25,90,30,"Chouette",K.r);
 b+=A(140,158,80,127,K.t,1.4)+A(180,158,240,127,K.t,1.4)+A(65,93,65,57,K.t,1.4)+A(255,93,255,57,K.t,1.4)+A(112,40,208,40,K.t,1.4);
 b+=T(160,78,"flèche : « est mangé par »",{a:"middle",c:K.t,s:10});
 set("bio",0,[{s:S(b),c:"Réseau trophique : les flèches vont de la proie au consommateur, dans le sens du transfert de matière et d'énergie. Les producteurs (végétaux) sont à la base."}])})();
(function(){var b="";
 b+=BX(95,6,130,30,"CO₂ de l'atmosphère",K.a,"var(--prisoft)");
 b+=BX(6,86,84,30,"Végétaux",K.o)+BX(118,86,84,30,"Animaux",K.m)+BX(230,86,84,30,"Océans",K.m);
 b+=BX(6,162,120,30,"Sol, décomposeurs",K.t)+BX(170,162,144,30,"Combustibles fossiles",K.r);
 b+=A(100,30,50,84,K.o,1.8)+T(16,56,"photosynthèse",{c:K.o,s:9});
 b+=A(160,84,160,38,K.t,1.2,"3 3")+T(166,62,"respiration",{c:K.t,s:9});
 b+=A(92,101,116,101,K.t,1.2)+A(48,118,60,160,K.t,1.2)+A(160,118,90,160,K.t,1.2);
 b+=A(222,36,260,84,K.m,1.2)+A(276,84,238,36,K.m,1.2)+T(316,60,"échanges",{a:"end",c:K.m,s:9});
 b+=P("M200 160C200 120 205 70 212 38",K.r,1.6)+A(211,46,213,38,K.r,1.6)+T(232,150,"combustion",{c:K.r,s:9});
 set("bio",1,[{s:S(b),c:"Cycle du carbone : la photosynthèse fixe le CO₂, la respiration et la décomposition le restituent ; la combustion des énergies fossiles relâche du carbone stocké depuis des millions d'années."}])})();

/* ===================== HGGSP ===================== */
(function(){var b="",xs={0:46,12:96,24:132,200:262};
 b+=R(0,40,46,140,"none","var(--prisoft)",0,0)+T(23,115,"Terre",{a:"middle",w:1});
 b+=R(46,40,50,140,"none","var(--prisoft)",0,0);
 [[12,"12 milles",184],[24,"24 milles",198],[200,"200 milles",184]].forEach(function(r){b+=L(xs[r[0]],35,xs[r[0]],176,K.m,1.4,"4 3")+T(xs[r[0]],r[2],r[1],{a:"middle",c:K.t,s:9})});
 b+=T(71,100,"mer",{a:"middle",s:9,w:1})+T(71,112,"territoriale",{a:"middle",s:8,w:1});
 b+=T(114,100,"zone",{a:"middle",s:8})+T(114,111,"contiguë",{a:"middle",s:8});
 b+=T(197,100,"ZEE",{a:"middle",w:1,c:K.m})+T(197,115,"ressources",{a:"middle",c:K.t,s:9})+T(197,127,"réservées",{a:"middle",c:K.t,s:9});
 b+=T(291,100,"Haute",{a:"middle",c:K.a,w:1,s:10})+T(291,113,"mer",{a:"middle",c:K.a,w:1,s:10});
 b+=T(160,22,"Montego Bay (1982) : distances depuis la ligne de base",{a:"middle",c:K.t,s:9});
 set("hg",1,[{s:S(b),c:"Espaces maritimes : souveraineté dans la mer territoriale (12 milles), droits économiques exclusifs dans la ZEE (200 milles), liberté en haute mer. Échelle non proportionnelle."}])})();

/* ===================== EPPCS ===================== */
(function(){var g=G({x:[0,10],y:[0,100],xl:"durée de l'effort",yl:"part (%)"});
 g.f(function(t){return 95*Math.exp(-t*1.4)},0,10,K.r).f(function(t){return 70*Math.exp(-Math.pow((t-2.2)/1.6,2))},0,10,K.a).f(function(t){return 100/(1+Math.exp(-(t-3.5)*1.2))},0,10,K.m);
 g.add(T(g.X(.4),g.Y(92),"anaérobie alactique",{c:K.r,s:10})+T(g.X(2.4),g.Y(74),"anaérobie lactique",{c:K.a,s:10})+T(g.X(9.8),g.Y(88),"aérobie",{a:"end",c:K.m,w:1}));
 g.add(T(g.X(.5),g.Y(0)+14,"10 s",{a:"middle",c:K.t,s:9})+T(g.X(2.2),g.Y(0)+14,"1 min",{a:"middle",c:K.t,s:9})+T(g.X(6),g.Y(0)+14,"plusieurs min",{a:"middle",c:K.t,s:9}));
 set("eps",0,[{s:g.out(),c:"Allure de la contribution des filières énergétiques selon la durée d'un effort maximal : les trois filières fonctionnent ensemble, la dominante change avec la durée."}])})();
})();
