/* Schémas des fiches détaillées */
(function(){
var F=window.FG,K=F.K,S=F.S,T=F.T,L=F.L,P=F.P,R=F.R,O=F.O,A=F.A,BX=F.BX,G=F.G;
function fi(m,t){return (FI[m]||[]).find(function(f){return f.t===t})}
function add(m,t,arr){var f=fi(m,t);if(f)f.g=(f.g||[]).concat(arr.filter(function(x){return x&&x.s}))}
function old(m,i,k,c){var f=FI[m][i];return f&&f.g&&f.g[k||0]?{s:f.g[k||0].s,c:c||f.g[k||0].c}:null}
function qs(prefix,c){var q=QQ.find(function(q){return q[6]&&q[2].indexOf(prefix)===0});return q?{s:q[6],c:c}:null}
function tk(g,xs,ys,y0,x0){var b="";(xs||[]).forEach(function(x){b+=T(g.X(x),g.Y(y0||0)+14,(x+"").replace(".",","),{a:"middle",c:K.t,s:9})});(ys||[]).forEach(function(y){b+=T(g.X(x0||0)-5,g.Y(y)+3,(y+"").replace(".",","),{a:"end",c:K.t,s:9})});g.add(b);return g}
function pts(g,a,c){a.forEach(function(p){g.add(O(g.X(p[0]),g.Y(p[1]),3,c||K.m,c||K.m))});return g}
function poly(g,a,c,w,d){var s="";a.forEach(function(p,i){s+=(i?"L":"M")+g.X(p[0])+" "+g.Y(p[1])});g.add(P(s,c||K.m,w||2,null,d));return g}

/* ---------- mathématiques ---------- */
(function(){var g=G({x:[0,15.5],y:[0,2.1],xl:"n",yl:""}),v=[],w=[],u=[];for(var n=1;n<=15;n++){v.push([n,1-1/(n+1)]);w.push([n,1+1/(n+1)]);u.push([n,1+Math.pow(-1,n)*0.8/(n+1.5)])}
 poly(g,v,K.t,1.4,"4 3");poly(g,w,K.t,1.4,"4 3");pts(g,u,K.m);g.add(L(g.X(0),g.Y(1),g.X(15.5),g.Y(1),K.a,1.4,"6 4")+T(g.X(15.4),g.Y(1)-5,"ℓ = 1",{a:"end",c:K.a,w:1})+T(g.X(2.5),g.Y(1.62),"wₙ",{c:K.t})+T(g.X(2.5),g.Y(.47),"vₙ",{c:K.t})+T(g.X(9),g.Y(1.5),"vₙ ≤ uₙ ≤ wₙ",{c:K.m,w:1}));
 add("mat","Limites de suites",[{s:g.out(),c:"Théorème des gendarmes : uₙ (points) est encadrée par vₙ et wₙ, qui tendent toutes deux vers 1 ; donc uₙ tend aussi vers 1."}])})();
add("mat","Limites de fonctions et asymptotes",[old("mat",1)]);
(function(){var g=G({x:[-.3,3.3],y:[-1.5,3.5],xl:"x",yl:"y"}),f=function(x){return .45*x*x*x-.9*x*x+1.2*x-1.2},al=1.62;
 g.f(f,0,3.1).add(L(g.X(0),g.Y(f(al)),g.X(3.3),g.Y(f(al)),K.a,1.4,"5 4")+T(g.X(3.25),g.Y(f(al))-5,"y = k",{a:"end",c:K.a})+L(g.X(al),g.Y(0),g.X(al),g.Y(f(al)),K.a,1.2,"3 3")+O(g.X(al),g.Y(f(al)),3.5,K.a,K.a)+T(g.X(al),g.Y(0)+14,"α",{a:"middle",c:K.a,w:1})+L(g.X(.3),g.Y(0)-4,g.X(.3),g.Y(0)+4,K.i)+T(g.X(.3),g.Y(0)+14,"a",{a:"middle"})+L(g.X(3),g.Y(0)-4,g.X(3),g.Y(0)+4,K.i)+T(g.X(3),g.Y(0)+14,"b",{a:"middle"}));
 add("mat","Continuité et théorème des valeurs intermédiaires",[{s:g.out(),c:"f est continue et strictement croissante sur [a ; b], et k est compris entre f(a) et f(b) : l'équation f(x) = k a une unique solution α."}])})();
add("mat","Dérivation : composées, dérivée seconde, convexité",[old("mat",2)]);
(function(){var g=G({x:[-.3,6],y:[-3,2.5],xl:"x",yl:"y",grid:1});g.f(function(x){return x-1},-.3,3.4,K.a,1.6,"5 4").f(Math.log,.04,6);
 g.add(O(g.X(1),g.Y(0),3.5,K.m,K.m)+O(g.X(Math.E),g.Y(1),3.5,K.m,K.m)+T(g.X(Math.E)+5,g.Y(1)+14,"(e ; 1)",{c:K.m,s:10})+T(g.X(3.2),g.Y(2.3),"y = x − 1",{c:K.a,s:10})+T(g.X(5.6),g.Y(1.45),"ln",{c:K.m,w:1}));
 add("mat","Fonction logarithme népérien",[{s:g.out(),c:"ln est croissante et concave : sa courbe est sous sa tangente en 1, d'équation y = x − 1, d'où ln x ≤ x − 1."}])})();
(function(){var g=G({x:[-3.4,6.6],y:[-1.5,1.6],xl:"x",yl:"y"});g.f(Math.cos,-3.3,6.5,K.m).f(Math.sin,-3.3,6.5,K.a,2,"6 3");
 [[-Math.PI,"−π"],[Math.PI/2,"π/2"],[Math.PI,"π"],[2*Math.PI,"2π"]].forEach(function(p){g.add(L(g.X(p[0]),g.Y(0)-3,g.X(p[0]),g.Y(0)+3,K.t)+T(g.X(p[0]),g.Y(0)+14,p[1],{a:"middle",c:K.t,s:9}))});
 g.add(T(g.X(-3.2),g.Y(1.35),"cos",{c:K.m,w:1})+T(g.X(1.2),g.Y(1.35),"sin",{c:K.a,w:1}));
 add("mat","Fonctions sinus et cosinus",[{s:g.out(),c:"cos (trait plein) est paire, sin (pointillés) est impaire ; toutes deux sont 2π-périodiques et comprises entre −1 et 1."}])})();
(function(){var g=G({x:[0,8],y:[-1,6],xl:"x",yl:"y"});[-2,-1,1,2,3].forEach(function(C,i){g.f(function(x){return C*Math.exp(-.5*x)+2},0,8,i===3?K.r:K.m,i===3?2.4:1.4)});
 g.add(L(g.X(0),g.Y(2),g.X(8),g.Y(2),K.a,1.4,"5 4")+T(g.X(7.9),g.Y(2)-5,"y = 2",{a:"end",c:K.a})+O(g.X(0),g.Y(4),3.5,K.r,K.r)+T(g.X(0)+6,g.Y(4)-6,"y(0) = 4",{c:K.r,s:10}));
 add("mat","Équations différentielles",[{s:g.out(),c:"Solutions de y′ = −0,5y + 1 : y = C e^(−0,5x) + 2. Toutes tendent vers la solution constante 2 ; la condition y(0) = 4 sélectionne C = 2 (en rouge)."}])})();
(function(){var g=G({x:[-.3,3.3],y:[-.5,4.5],xl:"x",yl:"y"}),f=function(x){return -x*x+2*x+3},h=function(x){return .5*x+.5},d="M"+g.X(0)+" "+g.Y(h(0));
 for(var k=0;k<=40;k++){var x=3*k/40;d+="L"+g.X(x)+" "+g.Y(f(x))}for(k=40;k>=0;k--){x=3*k/40;d+="L"+g.X(x)+" "+g.Y(h(x))}
 g.add('<path d="'+d+'Z" fill="var(--prisoft)"/>').f(f,-.2,3.2).f(h,-.2,3.2,K.a);g.add(T(g.X(1),g.Y(2.3),"aire",{a:"middle",w:1})+T(g.X(.4),g.Y(4.1),"𝒞f",{c:K.m,w:1})+T(g.X(3.1),g.Y(1.7),"𝒞g",{c:K.a,w:1}));
 add("mat","Calcul intégral",[{s:g.out(),c:"Aire entre deux courbes : si f ≥ g sur [a ; b], elle vaut l'intégrale de a à b de (f − g)(x) dx."}])})();
(function(){var b="",C=function(n,k){var r=1;for(var i=1;i<=k;i++)r=r*(n-k+i)/i;return Math.round(r)};
 for(var n=0;n<=6;n++)for(var k=0;k<=n;k++){var x=160+(k-n/2)*40,y=22+n*26;b+=O(x,y,13,n===5&&(k===2||k===3)?K.a:K.m,n===6&&k===3?"var(--prisoft)":"var(--card)",1.4)+T(x,y+4,C(n,k),{a:"middle",s:10,w:1})}
 b+=T(4,22,"n = 0",{c:K.t,s:9})+T(4,198,"n = 6",{c:K.t,s:9});
 add("mat","Combinatoire et dénombrement",[{s:S(b),c:"Triangle de Pascal : chaque coefficient C(n, k) est la somme des deux au-dessus de lui (ici 10 + 10 = 20 = C(6, 3))."}])})();
add("mat","Vecteurs, droites et plans de l'espace",[qs("Dans le cube ABCDEFGH, quelle est la position relative des droites (AB) et (CG)","Dans le cube, (AB) et (CG) sont non coplanaires ; (AB) et (HG) sont parallèles.")]);
add("mat","Produit scalaire, orthogonalité, plans de l'espace",[old("mat",6)]);
(function(){var g=G({x:[0,200],y:[1,6],xl:"n (lancers)",yl:"moyenne",p:30}),s=0,a=[],r=7;for(var n=1;n<=200;n++){r=(r*9301+49297)%233280;s+=1+Math.floor(6*r/233280);a.push([n,s/n])}
 poly(g,a,K.m,1.6);g.add(L(g.X(0),g.Y(3.5),g.X(200),g.Y(3.5),K.a,1.4,"5 4")+T(g.X(198),g.Y(3.5)-6,"E(X) = 3,5",{a:"end",c:K.a,w:1}));tk(g,[50,100,150,200],[2,3,4,5],1);
 add("mat","Sommes de variables aléatoires et loi des grands nombres",[{s:g.out(),c:"Simulation : la moyenne des n premiers lancers d'un dé se rapproche de l'espérance 3,5 quand n augmente (loi des grands nombres)."}])})();

/* ---------- maths, épreuve anticipée ---------- */
(function(){var b=BX(10,80,70,36,"100 €",K.m)+BX(125,80,70,36,"110 €",K.m)+BX(240,80,70,36,"99 €",K.r);
 b+=A(82,98,123,98,K.t,1.6)+A(197,98,238,98,K.t,1.6)+T(102,70,"× 1,1",{a:"middle",c:K.o,w:1})+T(102,140,"+10 %",{a:"middle",c:K.t,s:10})+T(218,70,"× 0,9",{a:"middle",c:K.r,w:1})+T(218,140,"−10 %",{a:"middle",c:K.t,s:10});
 b+=T(160,180,"Bilan : 1,1 × 0,9 = 0,99, soit −1 %",{a:"middle",w:1});
 add("ma1","Évolutions et pourcentages",[{s:S(b,195),c:"Les évolutions successives se multiplient : une hausse de 10 % suivie d'une baisse de 10 % fait perdre 1 %."}])})();
(function(){var g=G({x:[-1,4],y:[-2,7],xl:"x",yl:"y",grid:1});g.f(function(x){return 2*x+1},-1,3).f(function(x){return -x+4},-1,4,K.a);
 g.add(L(g.X(1),g.Y(3),g.X(2),g.Y(3),K.r,1.6)+L(g.X(2),g.Y(3),g.X(2),g.Y(5),K.r,1.6)+T(g.X(1.5),g.Y(3)+14,"+1",{a:"middle",c:K.r,s:10})+T(g.X(2)+5,g.Y(4)+4,"+2",{c:K.r,s:10})+T(g.X(2.6),g.Y(6.6),"y = 2x + 1",{c:K.m,s:10,w:1})+T(g.X(3.2),g.Y(1.4),"y = −x + 4",{c:K.a,s:10,w:1}));
 add("ma1","Fonctions affines et équations de droites",[{s:g.out(),c:"Coefficient directeur : quand x augmente de 1, y augmente de m (ici m = 2). Une pente négative donne une fonction décroissante."}])})();
(function(){var b="",fs=[["x²",function(x){return x*x},-2,2],["1/x",function(x){return 1/x},-2,2],["√x",function(x){return Math.sqrt(x)},0,4],["x³",function(x){return x*x*x},-1.6,1.6]];
 fs.forEach(function(q,i){var ox=(i%2)*160,oy=Math.floor(i/2)*100,X=function(x){return ox+80+x*(q[0]==="√x"?16:30)-(q[0]==="√x"?32:0)},Y=function(y){return oy+55-y*14},d="",u=false;
  b+=L(ox+15,oy+55,ox+150,oy+55,K.t,1)+L(ox+80-(q[0]==="√x"?32:0),oy+8,ox+80-(q[0]==="√x"?32:0),oy+96,K.t,1);
  for(var k=0;k<=120;k++){var x=q[2]+(q[3]-q[2])*k/120;if(q[0]==="1/x"&&Math.abs(x)<.2){u=false;continue}var y=q[1](x);if(Math.abs(y)>3.1){u=false;continue}d+=(u?"L":"M")+X(x).toFixed(1)+" "+Y(y).toFixed(1);u=true}
  b+=P(d,K.m,2.2)+T(ox+148,oy+20,q[0],{a:"end",w:1,c:K.m})});
 add("ma1","Fonctions de référence",[{s:S(b),c:"Les quatre fonctions de référence : carré (parabole), inverse (hyperbole, définie sur ℝ*), racine carrée (définie sur [0 ; +∞[), cube (croissante sur ℝ)."}])})();
add("ma1","Second degré",[old("ma1",5),qs("Cette parabole a pour sommet S","Le sommet S(α ; β) se lit sur la parabole : ici f(x) = (x − 1)² − 2.")]);
add("ma1","Dérivation (Première)",[qs("La droite en pointillés est tangente à la courbe de f en A(1 ; 2)","Le nombre dérivé f′(1) est le coefficient directeur de la tangente : ici (6 − 2)/(3 − 1) = 2.")]);
(function(){var g=G({x:[-.5,6.5],y:[0,14],xl:"n",yl:"uₙ"}),a=[],q=[];for(var n=0;n<=6;n++){a.push([n,2+1.5*n]);q.push([n,1*Math.pow(1.5,n)])}pts(g,a,K.m);pts(g,q,K.a);tk(g,[1,2,3,4,5,6],[4,8,12]);
 g.add(T(g.X(6.3),g.Y(11.5),"arithmétique",{a:"end",c:K.m,s:10,w:1})+T(g.X(5.2),g.Y(13.2),"géométrique",{a:"end",c:K.a,s:10,w:1}));
 add("ma1","Suites arithmétiques et géométriques",[{s:g.out(),c:"Suite arithmétique (r = 1,5) : points alignés. Suite géométrique (q = 1,5) : croissance de plus en plus rapide."}])})();
(function(){var g=G({x:[-3,2.5],y:[-.5,7],xl:"x",yl:"y",grid:1});g.f(Math.exp,-3,1.95);g.add(O(g.X(0),g.Y(1),3.5,K.a,K.a)+T(g.X(0)+6,g.Y(1)-6,"(0 ; 1)",{c:K.a,s:10})+O(g.X(1),g.Y(Math.E),3.5,K.a,K.a)+T(g.X(1)+6,g.Y(Math.E)+4,"(1 ; e)",{c:K.a,s:10}));
 add("ma1","Fonction exponentielle (Première)",[{s:g.out(),c:"exp est strictement positive et croissante, passe par (0 ; 1) et (1 ; e ≈ 2,72) ; elle tend vers 0 en −∞."}])})();
add("ma1","Probabilités conditionnelles et indépendance",[qs("D'après cet arbre pondéré, que vaut P(A ∩ B)","Arbre pondéré : P(A ∩ B) = 0,4 × 0,5 = 0,2 ; P(B) = 0,2 + 0,6 × 0,3 = 0,38.")]);
add("ma1","Statistiques",[old("ma1",4)]);
add("ma1","Trigonométrie et produit scalaire (Première)",[old("mat",8)]);

/* ---------- physique-chimie ---------- */
(function(){var b="",x=function(p){return 20+p*20};
 for(var p=0;p<14;p++){var c=p<7?"var(--ko)":p===7?"var(--card)":"var(--prisoft)";b+='<rect x="'+x(p)+'" y="60" width="20" height="30" fill="'+c+'" opacity="'+(p<7?1-p*.1:.35+(p-7)*.09)+'"/>'}
 b+=R(x(0),60,280,30,K.t,null,0,1);for(p=0;p<=14;p+=1)b+=T(x(p),106,p,{a:"middle",c:K.t,s:9});
 b+=T(x(3.5),48,"acide",{a:"middle",c:K.r,w:1})+T(x(7),48,"neutre",{a:"middle",w:1})+T(x(10.5),48,"basique",{a:"middle",c:K.m,w:1});
 [["citron",2.3],["eau pure",7],["sang",7.4],["savon",10]].forEach(function(e,i){b+=L(x(e[1]),92,x(e[1]),122+i%2*16,K.t,1)+T(x(e[1]),132+i%2*16,e[0],{a:"middle",s:9})});
 add("pc","Réactions acide-base et pH",[{s:S(b,160),c:"Échelle de pH à 25 °C : une solution est acide si pH < 7, neutre si pH = 7, basique si pH > 7. Une unité de pH correspond à un facteur 10 sur [H₃O⁺]."}])})();
(function(){var g=G({x:[1,9],y:[0,105],xl:"pH",yl:"%",p:30});g.f(function(p){return 100/(1+Math.pow(10,p-4.8))},1,9).f(function(p){return 100/(1+Math.pow(10,4.8-p))},1,9,K.a);
 g.add(L(g.X(4.8),g.Y(0),g.X(4.8),g.Y(50),K.r,1.2,"3 3")+T(g.X(4.8),g.Y(0)+14,"pKa",{a:"middle",c:K.r,w:1})+T(g.X(2),g.Y(92),"% AH",{c:K.m,w:1})+T(g.X(7.2),g.Y(92),"% A⁻",{c:K.a,w:1}));tk(g,[2,3,6,7,8],[50,100],0,1);
 add("pc","Solutions tampons et acides aminés",[{s:g.out(),c:"Diagramme de distribution d'un couple AH/A⁻ (pKa = 4,8) : les courbes se croisent à pH = pKa, où [AH] = [A⁻] ; une solution tampon a un pH proche du pKa."}])})();
add("pc","Analyse par mesures physiques",[old("pc",6,1)]);
add("pc","Titrages",[old("pc",6,0)]);
(function(){var g=G({x:[0,10],y:[-3,.4],xl:"t",yl:"ln[A]"});g.f(function(t){return -.25*t},0,10);pts(g,[[1,-.25],[3,-.75],[5,-1.25],[7,-1.75],[9,-2.25]],K.a);g.add(T(g.X(5.5),g.Y(-.6),"pente −k",{c:K.m,w:1}));
 add("pc","Cinétique chimique",[old("pc",4),{s:g.out(),c:"Pour une loi d'ordre 1, ln[A] est une fonction affine du temps, de pente −k : des points alignés valident le modèle."}])})();
(function(){var b=A(20,100,300,100,K.i,1.6)+T(300,120,"Qr",{a:"end",w:1})+L(160,80,160,120,K.r,2.4)+T(160,72,"K",{a:"middle",c:K.r,w:1});
 b+=A(120,140,40,140,K.a,2)+T(80,160,"si Qr > K :",{a:"middle",c:K.a,s:10})+T(80,174,"sens inverse",{a:"middle",c:K.a,s:10,w:1})+A(200,140,280,140,K.m,2)+T(240,160,"si Qr < K :",{a:"middle",c:K.m,s:10})+T(240,174,"sens direct",{a:"middle",c:K.m,s:10,w:1});
 b+=T(160,40,"Qr évolue vers K jusqu'à l'équilibre",{a:"middle",c:K.t});
 add("pc","Équilibres chimiques et sens d'évolution",[{s:S(b,190),c:"Critère d'évolution spontanée : le système évolue de sorte que Qr se rapproche de K ; à l'équilibre, Qr = K."}])})();
add("pc","Oxydoréduction et piles",[old("pc",9)]);
(function(){var e=QQ.filter(function(q){return q[6]&&q[2].indexOf("Quel groupe caractéristique contient cette molécule")===0});
 add("pc","Chimie organique et synthèse",[e[0]?{s:e[0][6],c:"Un ester : carbone porteur d'une double liaison C=O et d'un O lié à une chaîne carbonée."}:null,e[1]?{s:e[1][6],c:"Un acide carboxylique : groupe –COOH en bout de chaîne (acide propanoïque)."}:null])})();
add("pc","Radioactivité et décroissance",[qs("Décroissance d'un échantillon radioactif","Décroissance radioactive : le nombre de noyaux est divisé par 2 à chaque demi-vie (ici 5 ans).")]);
add("pc","Description d'un mouvement",[qs("Satellite en orbite circulaire uniforme","Mouvement circulaire uniforme : la vitesse est tangente, l'accélération est dirigée vers le centre et vaut v²/R.")]);
add("pc","Deuxième loi de Newton et applications",[old("pc",0)]);
(function(){var b='<ellipse cx="160" cy="100" rx="130" ry="80" fill="none" stroke="var(--mc)" stroke-width="2"/>',c=Math.sqrt(130*130-80*80),fx=160+c;
 b+=O(fx,100,10,K.a,"var(--acc)")+T(fx,124,"Soleil (foyer)",{a:"middle",c:K.a,s:10});
 function pt(t){return[160+130*Math.cos(t),100+80*Math.sin(t)]}
 var a1=pt(-1),a2=pt(1),b1=pt(Math.PI-.189),b2=pt(Math.PI+.189);
 b+='<path d="M'+fx+' 100L'+a1[0].toFixed(1)+' '+a1[1].toFixed(1)+'A130 80 0 0 1 '+a2[0].toFixed(1)+' '+a2[1].toFixed(1)+'Z" fill="var(--prisoft)" stroke="var(--mc)"/>';
 b+='<path d="M'+fx+' 100L'+b1[0].toFixed(1)+' '+b1[1].toFixed(1)+'A130 80 0 0 1 '+b2[0].toFixed(1)+' '+b2[1].toFixed(1)+'Z" fill="var(--prisoft)" stroke="var(--mc)"/>';
 b+=T(a2[0]-4,a2[1]+16,"près du Soleil : rapide",{a:"middle",s:9})+T(b1[0]+14,b1[1]-14,"loin : lente",{s:9})+T(160,196,"Aires balayées égales en des durées égales",{a:"middle",c:K.t,s:10});
 add("pc","Satellites et lois de Kepler",[{s:S(b),c:"Lois de Kepler : orbite elliptique dont le Soleil occupe un foyer ; loi des aires (la planète va plus vite près du Soleil) ; T²/a³ constant."}])})();
(function(){var b=P("M10 50L110 50L170 80L310 80M10 150L110 150L170 120L310 120",K.i,2);
 b+=A(30,100,90,100,K.m,2.4)+A(200,100,300,100,K.m,4)+T(60,90,"v₁",{a:"middle",c:K.m,w:1})+T(250,90,"v₂ > v₁",{a:"middle",c:K.m,w:1});
 b+=T(60,175,"section S₁, pression P₁",{a:"middle",s:10})+T(240,175,"S₂ < S₁, P₂ < P₁",{a:"middle",s:10})+T(160,30,"S₁ v₁ = S₂ v₂ (débit conservé)",{a:"middle",c:K.t,s:10});
 add("pc","Mécanique des fluides",[{s:S(b,190),c:"Effet Venturi : dans le rétrécissement, la vitesse augmente (conservation du débit) et la pression diminue (relation de Bernoulli)."}])})();
(function(){var g=G({x:[0,50],y:[0,100],xl:"t (min)",yl:"θ (°C)",p:30});g.f(function(t){return 20+70*Math.exp(-.1*t)},0,50);g.add(L(g.X(0),g.Y(20),g.X(50),g.Y(20),K.a,1.4,"5 4")+T(g.X(49),g.Y(20)-5,"θ extérieure = 20 °C",{a:"end",c:K.a,s:10}));tk(g,[10,20,30,40,50],[20,50,90]);
 add("pc","Thermodynamique",[{s:g.out(),c:"Loi de Newton : un corps chaud (90 °C) se refroidit de façon exponentielle vers la température extérieure ; l'échange est d'autant plus rapide que l'écart est grand."}])})();
(function(){var b=R(8,88,36,24,K.r,"var(--ko)",4)+T(26,128,"laser",{a:"middle",c:K.r,s:10})+L(44,100,120,100,K.r,2);
 b+=L(120,30,120,94,K.i,4)+L(120,106,120,170,K.i,4)+T(120,184,"fente a",{a:"middle",s:10});
 b+=L(120,100,290,60,K.t,1,"4 3")+L(120,100,290,140,K.t,1,"4 3")+L(120,100,290,100,K.t,1)+P("M200 100A80 80 0 0 0 198 82",K.a,1.4)+T(206,92,"θ",{c:K.a,w:1});
 b+=L(290,20,290,180,K.i,2)+R(286,60,8,80,"none","var(--ko)",2,0)+R(286,40,8,14,"none","var(--ko)",2,0)+R(286,146,8,14,"none","var(--ko)",2,0)+T(300,104,"L",{c:K.r,w:1})+T(286,196,"écran (distance D)",{a:"end",s:9});
 add("pc","Ondes : diffraction, interférences, Doppler",[{s:S(b),c:"Diffraction par une fente de largeur a : écart angulaire θ ≈ λ/a ; la tache centrale a une largeur L ≈ 2λD/a."}])})();
(function(){var g=G({x:[0,12],y:[-2.5,4],xl:"ν (10¹⁴ Hz)",yl:"Ec (eV)",p:32});g.f(function(n){return .4136*(n-5.5)},5.5,12).f(function(n){return .4136*(n-5.5)},0,5.5,K.t,1.2,"4 3");
 g.add(O(g.X(5.5),g.Y(0),3.5,K.r,K.r)+T(g.X(5.5),g.Y(0)+14,"ν₀ (seuil)",{a:"middle",c:K.r,s:10})+T(g.X(.2),g.Y(-2.27)-4,"−W",{c:K.t,s:10})+T(g.X(8),g.Y(2.8),"pente h",{c:K.m,w:1}));
 add("pc","Effet photoélectrique et photons",[{s:g.out(),c:"Énergie cinétique maximale des électrons Ec = hν − W : aucun électron n'est émis en dessous de la fréquence seuil ν₀ = W/h."}])})();
add("pc","Circuit RC et capteurs capacitifs",[old("pc",5)]);

/* ---------- SVT ---------- */
(function(){var M="var(--mc)",Ac="var(--acc)";function ch(x,y,c,d){return d?'<path d="M'+(x-3)+' '+(y-10)+'Q'+x+' '+y+' '+(x-3)+' '+(y+10)+'M'+(x+3)+' '+(y-10)+'Q'+x+' '+y+' '+(x+3)+' '+(y+10)+'" stroke="'+c+'" stroke-width="3" fill="none" stroke-linecap="round"/>':L(x,y-10,x,y+10,c,3)}
 function cell(x,y,r,list){var s=O(x,y,r,K.i,"var(--card)",1.4);list.forEach(function(e){s+=ch(x+e[0],y+e[1],e[2],e[3])});return s}
 var b=cell(40,100,30,[[-12,0,M,1],[-4,0,M,1],[4,0,Ac,1],[12,0,Ac,1]])+T(40,150,"2n = 4",{a:"middle",s:9})+T(40,164,"(répliqués)",{a:"middle",s:9,c:K.t});
 b+=A(74,90,108,60,K.t,1.2)+A(74,110,108,140,K.t,1.2)+T(90,30,"méiose I",{a:"middle",c:K.m,s:10,w:1});
 b+=cell(132,55,22,[[-5,0,M,1],[5,0,Ac,1]])+cell(132,145,22,[[-5,0,M,1],[5,0,Ac,1]]);
 b+=A(156,48,196,28,K.t,1.2)+A(156,62,196,78,K.t,1.2)+A(156,138,196,122,K.t,1.2)+A(156,152,196,172,K.t,1.2)+T(240,12,"méiose II",{c:K.m,s:10,w:1});
 [28,78,122,172].forEach(function(y){b+=cell(214,y,16,[[-4,0,M,0],[4,0,Ac,0]])});b+=T(290,104,"4 cellules",{a:"middle",s:10,w:1})+T(290,118,"n = 2",{a:"middle",s:10});
 add("svt","Méiose et fécondation",[{s:S(b),c:"La méiose : une cellule diploïde dont l'ADN est répliqué donne, en deux divisions, quatre cellules haploïdes à chromosomes à une chromatide."}])})();
add("svt","Brassages génétiques et accidents",[old("svt",0),qs("Test-cross d'un double hétérozygote : voici les proportions des phénotypes obtenus. Que peut-on conclure ?","Test-cross : quatre phénotypes équiprobables indiquent des gènes indépendants.")]);
(function(){var g=G({x:[0,50],y:[0,1],xl:"générations",yl:"fréquence allèle",p:32}),r=11,p1=.5,p2=.5,a1=[],a2=[];
 for(var t=0;t<=50;t++){a1.push([t,p1]);a2.push([t,p2]);r=(r*9301+49297)%233280;p1=Math.min(1,Math.max(0,p1+(r/233280-.5)*.16));r=(r*9301+49297)%233280;p2=Math.min(1,Math.max(0,p2+(r/233280-.5)*.03))}
 poly(g,a1,K.r,1.8);poly(g,a2,K.m,1.8);g.add(T(g.X(30),g.Y(.95),"petite population",{c:K.r,s:10,w:1})+T(g.X(30),g.Y(.4),"grande population",{c:K.m,s:10,w:1}));tk(g,[10,20,30,40,50],[.5,1]);
 add("svt","Mécanismes de l'évolution",[{s:g.out(),c:"Dérive génétique (simulation) : les fréquences alléliques fluctuent au hasard, beaucoup plus fortement dans une petite population, où un allèle peut disparaître ou se fixer."}])})();
add("svt","Phylogénie et classification",[old("svt",1)]);
add("svt","De la plante sauvage à la plante domestiquée",[qs("Coupe schématique d'une fleur. Que désigne l'élément 2","Coupe de fleur : 1 ovaire (futur fruit), 2 étamine (pollen), 3 pétale.")]);
add("svt","Datation relative et absolue",[qs("Les couches 1 à 4 sont recoupées par la faille","Principe de recoupement : couches, puis faille, puis filon."),qs("Deux droites isochrones Rb-Sr","Isochrones : plus la pente est forte, plus la roche est ancienne.")]);
(function(){var b="";
 b+=R(0,150,320,50,"none","var(--prisoft)",0,0)+T(10,190,"manteau",{c:K.t,s:10});
 b+=P("M0 100L120 100L150 60L170 30L190 60L230 100L320 100L320 130L230 130L180 175L160 175L110 130L0 130Z",K.i,1.6,"var(--card)");
 b+=T(12,118,"plaque A",{s:10})+T(308,118,"plaque B",{a:"end",s:10});
 b+=P("M60 100L100 100L135 65M260 100L220 100L190 65",K.r,1.6,null,"4 3");
 b+=A(10,88,90,88,K.m,2)+A(310,88,230,88,K.m,2)+T(160,20,"chaîne de montagnes (Alpes, Himalaya)",{a:"middle",c:K.m,s:10,w:1});
 b+=T(160,193,"racine crustale",{a:"middle",c:K.r,s:10})+T(160,142,"croûte épaissie",{a:"middle",s:10});
 add("svt","Dynamique de la lithosphère : chaînes de montagnes",[{s:S(b),c:"Collision : deux lithosphères continentales se rapprochent après la fermeture d'un océan. La compression raccourcit et épaissit la croûte (plis, failles inverses, charriages) : elle forme un relief élevé et une racine crustale (Alpes, Himalaya)."}])})();
add("svt","Dynamique de la lithosphère : chaînes de montagnes",[old("svt",2),qs("Coupe dans une chaîne de montagnes","Chevauchement : des couches plus anciennes reposent sur des couches plus récentes, signe de compression.")]);
(function(){var g=G({x:[0,800],y:[0,2.5],xl:"température (°C)",yl:"pression (GPa)",p:32,grid:0});
 g.f(function(t){return t/650},0,800,K.t,2,"5 4").f(function(t){return t/220},0,550,K.m,2.4);
 g.add(T(g.X(660),g.Y(.55),"géotherme normal",{a:"middle",c:K.t,s:10})+T(g.X(30),g.Y(1.7),"subduction (froide)",{c:K.m,s:10,w:1}));
 g.add(T(g.X(420),g.Y(1.25),"schistes bleus",{a:"middle",c:K.m,s:10,w:1})+T(g.X(420),g.Y(1.25)+11,"glaucophane, lawsonite",{a:"middle",c:K.t,s:9})+T(g.X(540),g.Y(1.9),"éclogites",{a:"middle",c:K.m,s:10,w:1})+T(g.X(540),g.Y(1.9)+11,"grenat, omphacite",{a:"middle",c:K.t,s:9}));
 add("svt","Dynamique de la lithosphère : chaînes de montagnes",[{s:g.out(),c:"Métamorphisme de haute pression : en subduction, les roches s'enfoncent plus vite qu'elles ne se réchauffent (gradient froid) et traversent le domaine des schistes bleus puis des éclogites ; le géotherme normal est beaucoup plus chaud à pression égale. Minéraux caractéristiques : glaucophane et lawsonite (schistes bleus) ; grenat et omphacite (éclogites)."}])})();
(function(){var g=G({x:[0,450],y:[-1,1.3],xl:"",yl:"température (écart)",p:32}),a=[];
 for(var t=0;t<=450;t+=2){var p=(t%100)/100;a.push([t,p<.12?1-p/.12*1.8:-.8+(p-.12)/.88*1.6])}poly(g,a,K.m,1.6);[0,100,200,300,400].forEach(function(t){g.add(T(g.X(t),g.Y(-1)+14,t,{a:"middle",c:K.t,s:9}))});g.add(T(g.X(450),g.Y(-1)+28,"milliers d'années avant aujourd'hui",{a:"end",c:K.t,s:9,i:1}));
 g.add(T(g.X(8),g.Y(1.15),"interglaciaire actuel",{c:K.r,s:10})+T(g.X(30),g.Y(-.9),"glaciaire",{c:K.a,s:10}));
 add("svt","Climats passés",[{s:g.out(),c:"Allure des températures déduites des glaces de l'Antarctique : alternance de périodes glaciaires longues et d'interglaciaires brefs, selon un cycle d'environ 100 000 ans."}])})();
add("svt","Le climat actuel et futur",[qs("Concentration en CO₂ mesurée à Hawaï","Le CO₂ atmosphérique augmente depuis 1958 (tendance) avec des oscillations saisonnières liées à la végétation.")]);
add("svt","Commande du mouvement",[old("svt",4),old("svt",6)]);
add("svt","Le muscle et l'énergie",[qs("Sarcomère au repos et contracté","Contraction : les filaments glissent, le sarcomère raccourcit."),qs("Cet organite, schématisé d'après une observation au microscope électronique","Mitochondrie : siège de la respiration cellulaire et de la production d'ATP.")]);
add("svt","Glycémie et diabètes",[old("svt",7)]);
(function(){var b=BX(100,10,120,30,"Stress perçu",K.r)+BX(100,60,120,30,"Hypothalamus",K.m)+BX(100,110,120,30,"Hypophyse",K.m)+BX(100,160,120,30,"Corticosurrénale",K.m);
 b+=A(160,40,160,58,K.t,1.4)+A(160,90,160,108,K.t,1.4)+T(166,103,"CRH",{c:K.m,s:10,w:1})+A(160,140,160,158,K.t,1.4)+T(166,153,"ACTH",{c:K.m,s:10,w:1});
 b+=A(222,175,275,175,K.a,1.6)+T(298,170,"cortisol",{a:"middle",c:K.a,w:1})+P("M290 160C300 110 280 80 224 75",K.r,1.4,null,"4 3")+A(232,76,224,75,K.r,1.4)+T(310,110,"rétrocontrôle",{a:"end",c:K.r,s:9})+T(310,122,"négatif",{a:"end",c:K.r,s:9});
 add("svt","Le stress",[{s:S(b),c:"Axe corticotrope : CRH (hypothalamus) → ACTH (hypophyse) → cortisol (corticosurrénales) ; le cortisol freine sa propre production par rétrocontrôle négatif."}])})();

/* ---------- SES ---------- */
add("ses","Sources de la croissance économique",[old("ses",0)]);
add("ses","Commerce international et mondialisation de la production",[old("ses",1)]);
add("ses","Le chômage : mesures, causes, politiques",[old("ses",2)]);
add("ses","Crises financières",[old("ses",3)]);
(function(){var b=BX(110,8,100,34,"BCE",K.a,"var(--prisoft)")+T(160,58,"politique monétaire unique : taux, liquidités",{a:"middle",c:K.t,s:10});
 ["France","Allemagne","Italie","Espagne"].forEach(function(n,i){var x=8+i*78;b+=BX(x,110,72,32,n,K.m)+A(160,64,x+36,108,K.t,1)});
 b+=T(160,168,"politiques budgétaires nationales, encadrées",{a:"middle",c:K.t,s:10})+T(160,182,"par les règles européennes",{a:"middle",c:K.t,s:10});
 add("ses","Politiques économiques dans la zone euro",[{s:S(b,195),c:"Zone euro : une politique monétaire commune menée par la BCE, mais des politiques budgétaires nationales, d'où un besoin de coordination (policy mix)."}])})();
add("ses","École et mobilité sociale",[qs("Comment lire la valeur encadrée (50) de cette table de destinée","Table de destinée : chaque ligne (catégorie du père) totalise 100 %.")]);
add("ses","Justice sociale et inégalités",[qs("Courbes de Lorenz des revenus de deux pays","Courbes de Lorenz : plus la courbe s'éloigne de la diagonale, plus la répartition est inégale.")]);
(function(){var g=G({x:[0,10],y:[0,10],xl:"quantité",yl:"prix"});g.f(function(x){return 1+.7*x},.3,10,K.a).f(function(x){return 3+.7*x},.3,9.5,K.r,2,"6 3").f(function(x){return 9-.7*x},.3,10,K.m);
 g.add(O(g.X(5.71),g.Y(5),3.5,K.a,K.a)+O(g.X(4.29),g.Y(6),3.5,K.r,K.r)+A(g.X(5.6),g.Y(2),g.X(4.4),g.Y(2),K.r,1.6)+T(g.X(5),g.Y(2)+16,"moins de production polluante",{a:"middle",c:K.r,s:9})+T(g.X(9.6),g.Y(8),"offre",{a:"end",c:K.a,s:10})+T(g.X(8.3),g.Y(9.5),"offre + taxe",{a:"end",c:K.r,s:10})+T(g.X(9.8),g.Y(2.5),"demande",{a:"end",c:K.m,s:10}));
 add("ses","Action publique pour l'environnement",[{s:g.out(),c:"Taxe pigouvienne : elle augmente le coût de production du bien polluant, l'offre se déplace vers le haut, la quantité échangée (et donc la pollution) diminue."}])})();

/* ---------- HGGSP ---------- */
add("hg","Océans : conquête, maîtrise, enjeux",[old("hg",1),qs("D'après ce schéma, quel est l'intérêt de la route maritime du Nord-Est","Route du Nord-Est : un trajet Europe-Asie environ 40 % plus court que par Suez.")]);
add("hg","La conquête de l'espace",[qs("À quelle altitude environ se trouvent les satellites géostationnaires","Orbites : basse (ISS, environ 400 km) et géostationnaire (environ 36 000 km).")]);
add("hg","Histoire et mémoires des conflits",[qs("Sur cette frise des « lois mémorielles »","Frise des lois mémorielles : Gayssot (1990), Taubira (2001), loi du 23 février 2005.")]);

/* ---------- NSI ---------- */
(function(){var b="";["3","7","1","9"].forEach(function(v,i){var x=14+i*76;b+=R(x,80,40,30,K.m,"var(--card)",4)+T(x+20,100,v,{a:"middle",w:1})+R(x+40,80,18,30,K.m,"var(--prisoft)",4)+(i<3?A(x+52,95,x+74,95,K.t,1.4):T(x+49,100,"∅",{a:"middle",c:K.r}))});
 b+=T(14,70,"tête",{c:K.a,s:10})+T(160,140,"maillon = valeur + référence au suivant",{a:"middle",c:K.t,s:10});
 add("nsi","Listes chaînées, piles et files",[{s:S(b,160),c:"Liste chaînée : chaque maillon pointe vers le suivant ; le dernier pointe vers rien (None). Insérer en tête est immédiat."},old("nsi",0)]);
})();
(function(){var b="",fr=[["fact(3)","3 × fact(2)"],["fact(2)","2 × fact(1)"],["fact(1)","1 × fact(0)"],["fact(0)","renvoie 1"]];
 fr.forEach(function(f,i){var y=150-i*36;b+=R(40,y,150,30,i===3?K.a:K.m,i===3?"var(--prisoft)":"var(--card)",4)+T(52,y+19,f[0],{w:1,s:10})+T(180,y+19,f[1],{a:"end",s:10})});
 b+=A(210,160,210,52,K.t,1.4)+T(216,110,"empilement",{c:K.t,s:10})+A(250,52,250,160,K.o,1.4)+T(256,130,"retours :",{c:K.o,s:10})+T(256,144,"1, 1, 2, 6",{c:K.o,s:10,w:1});
 add("nsi","Récursivité",[{s:S(b,190),c:"Pile d'appels de fact(3) : les appels s'empilent jusqu'au cas de base, puis les résultats remontent (1, 1, 2, 6)."}])})();
(function(){var b="",lv=[[["38 27 43 3 9 82 10"]],[["38 27 43 3"],["9 82 10"]],[["27 38"],["3 43"],["9 82"],["10"]],[["3 27 38 43"],["9 10 82"]],[["3 9 10 27 38 43 82"]]],lab=["","diviser","trier","fusionner","fusionner"];
 lv.forEach(function(row,i){var n=row.length,w=300/n;row.forEach(function(c,j){var x=10+j*w+w/2,y=18+i*40;b+=R(x-Math.min(w-8,c[0].length*6.5)/2,y-12,Math.min(w-8,c[0].length*6.5),22,i<2?K.m:i===2?K.t:K.o,"var(--card)",4)+T(x,y+3,c[0],{a:"middle",s:9,w:1})})});
 add("nsi","Diviser pour régner et tri fusion",[{s:S(b,200),c:"Tri fusion : on coupe la liste en deux jusqu'à des morceaux triés, puis on fusionne deux à deux des listes triées ; coût O(n log n)."}])})();
add("nsi","Arbres : parcours et ABR",[old("nsi",5)]);
add("nsi","Graphes : représentations et parcours",[old("nsi",7)]);
(function(){var b=tabl(10,["eleves","id","nom","id_classe"],[["1","Inès","2"],["2","Léo","1"]])+tabl(200,["classes","id","niveau"],[["1","1re"],["2","Tle"]]);
 function tabl(x,h,rows){var s=T(x,22,h[0],{w:1,c:K.m}),cw=h.length===4?42:46;h.slice(1).forEach(function(c,j){s+=R(x+j*cw,30,cw,22,K.m,"var(--prisoft)",0,1)+T(x+j*cw+cw/2,45,c,{a:"middle",s:9,w:1})});rows.forEach(function(r,i){r.forEach(function(c,j){s+=R(x+j*cw,52+i*22,cw,22,K.t,"var(--card)",0,1)+T(x+j*cw+cw/2,67+i*22,c,{a:"middle",s:9})})});return s}
 b+=P("M136 52C170 120 190 120 200 52",K.r,1.6)+A(196,60,200,52,K.r,1.6)+T(170,128,"clé étrangère → clé primaire",{a:"middle",c:K.r,s:10});
 b+=T(10,160,"SELECT nom, niveau FROM eleves",{c:K.t,s:10})+T(10,176,"JOIN classes ON eleves.id_classe = classes.id;",{c:K.t,s:10});
 add("nsi","Modèle relationnel et SQL",[{s:S(b,190),c:"La clé étrangère id_classe de la table eleves référence la clé primaire id de classes ; la jointure réunit les lignes correspondantes."}])})();
add("nsi","Réseaux et routage",[qs("Le protocole RIP choisit la route","RIP choisit la route qui traverse le moins de routeurs.")]);
(function(){var g=G({x:[0,12],y:[0,3.6],xl:"temps",yl:"",p:30}),seq=[["P1",0,2],["P2",2,4],["P3",4,6],["P1",6,8],["P2",8,9],["P3",9,11]],row={P1:3,P2:2,P3:1},col={P1:K.m,P2:K.a,P3:K.o};
 seq.forEach(function(s){g.add('<rect x="'+g.X(s[1])+'" y="'+(g.Y(row[s[0]])-10)+'" width="'+(g.X(s[2])-g.X(s[1]))+'" height="20" fill="'+col[s[0]]+'" opacity=".8"/>')});
 ["P1","P2","P3"].forEach(function(p){g.add(T(g.X(0)-4,g.Y(row[p])+4,p,{a:"end",w:1,s:10}))});tk(g,[2,4,6,8,10],[]);
 add("nsi","Processus et ordonnancement",[{s:g.out(),c:"Diagramme de Gantt d'un ordonnancement en tourniquet (quantum de 2) : chaque processus reçoit le processeur à tour de rôle."}])})();

/* ---------- SI ---------- */
add("si","Statique : principe fondamental",[qs("Quel est le moment de la force F par rapport à l'axe O","Moment d'une force : M = F × d, avec d la distance de l'axe à la droite d'action.")]);
add("si","Dynamique et énergétique",[qs("Quel est le rendement global de cette chaîne de puissance","Les rendements se multiplient : 0,9 × 0,8 × 0,5 = 0,36.")]);
add("si","Cinématique et transmissions",[qs("La roue motrice (20 dents)","Engrenages : la vitesse de sortie est divisée par Z₂/Z₁, le couple multiplié (aux pertes près).")]);
(function(){var g=G({x:[0,10],y:[0,8.5],xl:"tension d'entrée",yl:"code",p:30});g.f(function(x){return x*.8},0,10,K.t,1.2,"4 3");var s="M"+g.X(0)+" "+g.Y(0);
 for(var k=0;k<8;k++){s+="L"+g.X((k+1)*1.25)+" "+g.Y(k)+"L"+g.X((k+1)*1.25)+" "+g.Y(k+1)}g.add(P(s,K.m,2.2)+A(g.X(3.75),g.Y(5.4),g.X(5),g.Y(5.4),K.r,1.2)+A(g.X(5),g.Y(5.4),g.X(3.75),g.Y(5.4),K.r,1.2)+T(g.X(4.4),g.Y(5.4)-6,"q",{a:"middle",c:K.r,w:1}));tk(g,[],[2,4,6,8]);
 add("si","Chaîne d'information : capteurs et numérisation",[{s:g.out(),c:"Conversion analogique-numérique sur 3 bits : la tension est codée par paliers de largeur q (le quantum) ; plus il y a de bits, plus q est petit."}])})();
add("si","Asservissements et correction",[old("si",4,1),old("si",4,0)]);
add("si","Conversion d'énergie électrique",[qs("Signal de commande MLI","MLI : valeur moyenne = rapport cyclique × amplitude (ici 25 % × 12 V = 3 V).")]);

/* ---------- EPPCS, biologie-écologie, arts, français ---------- */
add("eps","Les filières énergétiques",[old("eps",0)]);
add("eps","Système cardio-respiratoire et effort",[qs("Fréquence cardiaque d'un élève avant, pendant et après un effort","Fréquence cardiaque : repos, adaptation, état stable, puis récupération.")]);
add("bio","Flux d'énergie dans les écosystèmes",[qs("Pyramide des énergies d'un écosystème","Pyramide des énergies : environ 10 % de l'énergie passe d'un niveau au suivant.")]);
add("bio","Dynamique des populations",[qs("Évolution (allure) des populations de lièvres et de lynx","Proies et prédateurs : oscillations décalées des effectifs.")]);
(function(){var b=BX(105,8,110,30,"N₂ de l'air",K.a,"var(--prisoft)")+BX(10,82,110,30,"Matière organique",K.m)+BX(200,82,110,30,"Plantes",K.o)+BX(10,160,110,30,"Ammonium NH₄⁺",K.t)+BX(200,160,110,30,"Nitrates NO₃⁻",K.t);
 b+=A(196,38,238,80,K.o,1.6)+T(226,52,"fixation",{c:K.o,s:9})+T(226,63,"(légumineuses)",{c:K.o,s:9});
 b+=A(198,97,122,97,K.t,1.4)+T(160,90,"mort, déchets",{a:"middle",c:K.t,s:9})+A(65,114,65,158,K.t,1.4)+T(72,140,"ammonification",{c:K.t,s:9})+A(122,175,198,175,K.t,1.4)+T(160,168,"nitrification",{a:"middle",c:K.t,s:9})+A(255,158,255,114,K.o,1.4)+T(249,140,"absorption",{a:"end",c:K.o,s:9});
 b+=P("M310 175L316 175L316 23L222 23",K.r,1.2,null,"4 3")+A(226,23,217,23,K.r,1.2)+T(311,135,"dénitri-",{a:"end",c:K.r,s:9})+T(311,146,"fication",{a:"end",c:K.r,s:9});
 add("bio","Le cycle de l'azote",[{s:S(b),c:"Cycle de l'azote : fixation du N₂ par des bactéries, ammonification de la matière organique, nitrification, absorption des nitrates par les plantes, dénitrification."}])})();
add("art","Analyser une image fixe",[qs("Le phare est placé sur l'intersection","Règle des tiers : les éléments forts sont placés sur les lignes qui partagent l'image en tiers."),qs("Les lignes de ce dessin convergent toutes vers un point unique","Perspective centrale : un seul point de fuite sur la ligne d'horizon.")]);
(function(){var syl=["Je","suis","com","me","le","roi","d'un","pa","ys","plu","vi","eux"],b=T(160,30,"Baudelaire, « Spleen » (Les Fleurs du mal, 1857)",{a:"middle",c:K.t,s:10});
 syl.forEach(function(s,i){var x=22+i*24.5+(i>5?8:0);b+=R(x-11,60,22,26,i<6?K.m:K.a,i<6?"var(--prisoft)":"var(--card)",4,1.2)+T(x,77,s,{a:"middle",s:10,w:1})+T(x,104,i+1,{a:"middle",c:K.t,s:9})});
 b+=L(165,52,165,112,K.r,2.4)+T(165,128,"césure",{a:"middle",c:K.r,s:10})+T(90,150,"1er hémistiche (6)",{a:"middle",c:K.m,s:10})+T(240,150,"2d hémistiche (6)",{a:"middle",c:K.a,s:10})+T(160,176,"« pa-ys » et « plu-vi-eux » : diérèses",{a:"middle",c:K.t,s:10});
 add("fr","Versification",[{s:S(b,190),c:"Un alexandrin : 12 syllabes, coupé en deux hémistiches par la césure ; les diérèses (pa-ys, plu-vi-eux) allongent les mots et ralentissent le vers."}])})();
})();
