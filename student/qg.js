/* Questions avec document : lecture de graphique, de schéma, d'observation microscopique.
   Format : [module, niveau, question, [bonne, faux1, faux2, faux3], explication, fiche, svg] */
(function(){
var F=window.FG,K=F.K,S=F.S,T=F.T,L=F.L,P=F.P,R=F.R,O=F.O,A=F.A,BX=F.BX,G=F.G,uid=0;
function Q(m,l,f,svg,q,o,e){QQ.push([m,l,q,o,e,f,svg])}
/* champ de microscope */
function MF(body,lab){var id="mf"+(++uid);return S('<defs><clipPath id="'+id+'"><circle cx="160" cy="100" r="92"/></clipPath></defs><circle cx="160" cy="100" r="93" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/><g clip-path="url(#'+id+')">'+body+'</g>'+(lab?T(4,196,lab,{c:K.t,s:9}):""))}
function ticks(g,xs,ys){var b="";(xs||[]).forEach(function(x){b+=L(g.X(x),g.Y(0)-3,g.X(x),g.Y(0)+3,K.t,1)+T(g.X(x),g.Y(0)+14,(x+"").replace(".",","),{a:"middle",c:K.t,s:9})});
 (ys||[]).forEach(function(y){b+=L(g.X(0)-3,g.Y(y),g.X(0)+3,g.Y(y),K.t,1)+T(g.X(0)-5,g.Y(y)+3,(y+"").replace(".",","),{a:"end",c:K.t,s:9})});g.add(b);return g}
function grid(g,x0,x1,dx,y0,y1,dy){var b="";for(var x=x0;x<=x1+1e-9;x+=dx)b+=L(g.X(x),g.Y(y0),g.X(x),g.Y(y1),K.l,.6);for(var y=y0;y<=y1+1e-9;y+=dy)b+=L(g.X(x0),g.Y(y),g.X(x1),g.Y(y),K.l,.6);g.b=b+g.b;return g}
function pts(g,arr,c){arr.forEach(function(p){g.add(O(g.X(p[0]),g.Y(p[1]),3.2,c||K.m,c||K.m))});return g}
function poly(g,arr,c,w){var d="";arr.forEach(function(p,i){d+=(i?"L":"M")+g.X(p[0])+" "+g.Y(p[1])});g.add(P(d,c||K.m,w||2.2));return g}
function bars(g,arr,wd,c){arr.forEach(function(p){g.add('<rect x="'+(g.X(p[0])-wd/2)+'" y="'+g.Y(p[1])+'" width="'+wd+'" height="'+(g.Y(0)-g.Y(p[1]))+'" fill="'+(c||"var(--mc)")+'" opacity=".85"/>')});return g}
function tab(rows,cw,x0,y0,rh){var b="";rows.forEach(function(r,i){var y=y0+i*rh;b+=L(x0,y+8,x0+cw.reduce(function(a,c){return a+c},0),y+8,K.l,1);var x=x0;r.forEach(function(c,j){b+=T(x+cw[j]/2,y,c,{a:"middle",w:!i||!j,s:10});x+=cw[j]})});return b}

/* ===================== MATHÉMATIQUES (spécialité) ===================== */
(function(){var g=grid(G({x:[-.5,4.5],y:[-.5,4],xl:"x",yl:"y"}),0,4,1,0,4,1),f=function(x){return -(x-2)*(x-2)+3};
 g.f(f,-.3,4.3).add(L(g.X(.6),g.Y(3),g.X(3.4),g.Y(3),K.a,1.6,"5 4")+O(g.X(2),g.Y(3),3.5,K.a,K.a)+T(g.X(2),g.Y(3)-8,"A",{a:"middle",w:1}));ticks(g,[1,2,3,4],[1,2,3]);
 Q("mat",1,2,g.out(),"On a tracé la courbe de f et sa tangente au point A d'abscisse 2. Que vaut f′(2) ?",["0","3","2","−1"],"La tangente en A est horizontale : son coefficient directeur, f′(2), est nul.")})();
(function(){var g=grid(G({x:[-.5,3.5],y:[-.5,7],xl:"x",yl:"y"}),0,3,1,0,7,1);
 g.f(function(x){return x*x+1},-.5,2.4).f(function(x){return 2*x},0,3.4,K.a,1.6,"5 4").add(O(g.X(1),g.Y(2),3.5,K.m,K.m)+T(g.X(1)-6,g.Y(2)-6,"A",{a:"end",w:1})+O(g.X(3),g.Y(6),3.5,K.a,K.a)+T(g.X(3)+6,g.Y(6)+4,"B",{w:1}));ticks(g,[1,2,3],[2,4,6]);
 Q("mat",2,2,g.out(),"La droite en pointillés est tangente à la courbe de f en A(1 ; 2) et passe par B(3 ; 6). Que vaut f′(1) ?",["2","6","4","1"],"f′(1) est le coefficient directeur de la tangente : (6 − 2)/(3 − 1) = 2.")})();
(function(){var g=grid(G({x:[-1,9],y:[-.5,6],xl:"x",yl:"y"}),0,9,1,0,6,1);
 g.f(function(x){return 2+3/(x+1)},-.55,9);ticks(g,[2,4,6,8],[1,2,3,4,5]);
 Q("mat",2,1,g.out(),"Voici la courbe d'une fonction f sur [0 ; +∞[. Quelle conjecture peut-on faire sur la limite de f(x) en +∞ ?",["Elle vaut 2","Elle vaut 0","Elle est égale à +∞","Elle vaut 5, valeur prise par f en 0"],"La courbe se rapproche de la droite y = 2 sans la couper : on conjecture que la limite vaut 2 (ici f(x) = 2 + 3/(x + 1)).")})();
(function(){var g=grid(G({x:[-.5,4.6],y:[-.5,4.6],xl:"x",yl:"y"}),0,4,1,0,4,1);
 g.add('<path d="M'+g.X(0)+' '+g.Y(0)+'L'+g.X(4)+' '+g.Y(4)+'L'+g.X(4)+' '+g.Y(0)+'Z" fill="var(--prisoft)"/>').f(function(x){return x},0,4.4);ticks(g,[1,2,3,4],[1,2,3,4]);
 Q("mat",2,4,g.out(),"La fonction f(x) = x est représentée ci-dessus. Que vaut l'intégrale de 0 à 4 de f(x) dx, égale à l'aire colorée ?",["8","16","4","2"],"L'aire colorée est un triangle rectangle de côtés 4 et 4 : 4 × 4 / 2 = 8 unités d'aire.")})();
(function(){var g=G({x:[-2.4,2.6],y:[-4,4],xl:"x",yl:"y"});g.f(function(x){return x*x*x-3*x},-2.4,2.4);ticks(g,[-2,-1,1,2],[-2,2]);
 var s=g.out();
 Q("mat",2,2,s,"Voici la courbe de f(x) = x³ − 3x. Quel est le signe de f′(x) ?",["Positif, puis négatif sur [−1 ; 1], puis positif","Négatif, puis positif sur [−1 ; 1], puis négatif","Toujours positif","Positif sur ]−∞ ; 0], négatif ensuite"],"f croît jusqu'à x = −1, décroît de −1 à 1, puis croît : f′ est positive, négative, puis positive.");
 Q("mat",3,2,s,"D'après la courbe de f(x) = x³ − 3x, sur quel intervalle f est-elle convexe ?",["[0 ; +∞[","]−∞ ; 0]","[−1 ; 1]","Sur tout ℝ"],"La courbe est au-dessus de ses tangentes à droite de 0 : f est convexe sur [0 ; +∞[ (f″(x) = 6x ≥ 0). Le point d'abscisse 0 est un point d'inflexion.")})();
(function(){var g=grid(G({x:[-.5,6],y:[-2.5,2.5],xl:"x",yl:"y"}),0,6,1,-2,2,1);g.f(Math.log,.08,6);g.add(O(g.X(1),g.Y(0),3.5,K.a,K.a)+O(g.X(Math.E),g.Y(1),3.5,K.a,K.a)+T(g.X(Math.E)+6,g.Y(1)-6,"(e ; 1)",{c:K.a,s:10}));ticks(g,[1,2,3,4,5],[-2,-1,1,2]);
 Q("mat",1,3,g.out(),"Quelle fonction est représentée ici ? (elle n'est définie que pour x > 0)",["ln","exp","x ↦ √x","x ↦ 1/x"],"La courbe passe par (1 ; 0) et (e ; 1), est croissante, concave et définie sur ]0 ; +∞[ : c'est la fonction logarithme népérien.")})();
(function(){var g=grid(G({x:[-.5,10.5],y:[0,5.5],xl:"n",yl:"uₙ"}),0,10,1,0,5,1),u=5,a=[];for(var n=0;n<=10;n++){a.push([n,u]);u=1+.6*(u-1)}pts(g,a);ticks(g,[2,4,6,8,10],[1,2,3,4,5]);
 Q("mat",1,0,g.out(),"On a représenté les premiers termes d'une suite (uₙ). Que peut-on conjecturer ?",["Décroissante, elle semble converger vers 1","Croissante, elle tend vers +∞","Décroissante, elle tend vers 0","Elle n'est pas monotone"],"Les points descendent et se rapprochent de la droite y = 1 : la suite semble décroissante et convergente, de limite 1.")})();
(function(){var p=[1,8,28,56,70,56,28,8,1].map(function(v){return v/256}),g=G({x:[-.8,8.8],y:[0,.3],xl:"k",yl:"P(X = k)"});
 p.forEach(function(v,k){bars(g,[[k,v]],20);g.add(T(g.X(k),g.Y(0)+13,k,{a:"middle",c:K.t,s:9}))});ticks(g,[],[.1,.2]);
 Q("mat",3,5,g.out(),"Ce diagramme représente la loi d'une variable X qui suit une loi binomiale. Laquelle ?",["B(8 ; 0,5)","B(4 ; 0,5)","B(8 ; 0,25)","B(9 ; 0,4)"],"X prend les valeurs de 0 à 8, donc n = 8 ; la loi est symétrique autour de 4 = np, donc p = 0,5.")})();
(function(){var b="",x0=20,y0=100;function br(x1,y1,x2,y2,p){return L(x1,y1,x2,y2,K.t,1.4)+T((x1+x2)/2-2,(y1+y2)/2+(y2<y1?-5:13),p,{a:"middle",c:K.m,w:1})}
 b+=O(x0,y0,3,K.i,K.i)+br(x0,y0,120,52,"0,4")+br(x0,y0,120,148,"0,6")+T(128,56,"A",{w:1})+T(128,152,"Ā",{w:1})+br(142,52,240,26,"0,5")+br(142,52,240,78,"0,5")+br(142,148,240,122,"0,3")+br(142,148,240,174,"0,7");
 [[26,"B"],[78,"B̄"],[122,"B"],[174,"B̄"]].forEach(function(r){b+=T(248,r[0]+4,r[1],{w:1})});
 Q("mat",1,5,S(b),"D'après cet arbre pondéré, que vaut P(A ∩ B) ?",["0,2","0,9","0,5","0,38"],"P(A ∩ B) = P(A) × P_A(B) = 0,4 × 0,5 = 0,2. (0,38 serait P(B) = 0,2 + 0,18.)");
 Q("mat",2,5,S(b),"D'après cet arbre pondéré, que vaut P(B) ?",["0,38","0,8","0,2","0,5"],"Formule des probabilités totales : P(B) = 0,4 × 0,5 + 0,6 × 0,3 = 0,2 + 0,18 = 0,38.")})();
(function(){var cx=160,cy=100,r=80,a=2*Math.PI/3,px=cx+r*Math.cos(a),py=cy-r*Math.sin(a),b="";
 b+=A(cx-r-15,cy,cx+r+20,cy,K.t,1.2)+A(cx,cy+r+12,cx,cy-r-14,K.t,1.2)+O(cx,cy,r,K.m,null,2)+L(cx,cy,px,py,K.i,1.8)+L(px,py,px,cy,K.a,1.4,"4 3")+L(px,py,cx,py,K.a,1.4,"4 3")+O(px,py,4,K.m,K.m)+T(px-8,py-6,"M",{a:"end",w:1});
 b+=T(px,cy+14,"−1/2",{a:"middle",c:K.a})+T(cx+6,py+4,"√3/2",{c:K.a})+T(cx+r+4,cy+14,"1",{c:K.t});
 Q("mat",2,8,S(b),"Sur le cercle trigonométrique, à quel réel de ]−π ; π] le point M est-il associé ?",["2π/3","π/3","5π/6","−π/3"],"M a pour coordonnées (−1/2 ; √3/2) : cos x = −1/2 et sin x > 0, donc x = 2π/3.")})();

/* ===================== MATHÉMATIQUES (épreuve anticipée) ===================== */
(function(){var g=grid(G({x:[-3.3,3.3],y:[-1.5,8.5],xl:"x",yl:"y"}),-3,3,1,-1,8,1),s;g.f(function(x){return x*x-1},-3.1,3.1);ticks(g,[-3,-2,-1,1,2,3],[2,4,6,8]);s=g.out();
 Q("ma1",1,3,s,"On a tracé la courbe de f. Quels sont les antécédents de 3 par f ?",["−2 et 2","8","3 seulement","−3 et 3"],"On cherche les abscisses des points de la courbe d'ordonnée 3 : x = −2 et x = 2 (en effet f(x) = x² − 1).");
 Q("ma1",1,3,s,"Lire graphiquement l'image de 0 par f.",["−1","0","1","3"],"Le point de la courbe d'abscisse 0 a pour ordonnée −1 : f(0) = −1.")})();
(function(){var g=grid(G({x:[-1.5,3.5],y:[-2,7],xl:"x",yl:"y"}),-1,3,1,-1,7,1);g.f(function(x){return 2*x+1},-1.5,3);pts(g,[[0,1],[2,5]],K.a);ticks(g,[-1,1,2,3],[1,3,5]);
 Q("ma1",1,3,g.out(),"Quelle est l'expression de la fonction affine représentée ?",["f(x) = 2x + 1","f(x) = x + 2","f(x) = 2x + 5","f(x) = −2x + 1"],"Ordonnée à l'origine : 1. Coefficient directeur : (5 − 1)/(2 − 0) = 2. Donc f(x) = 2x + 1.")})();
(function(){var g=grid(G({x:[-2.5,4.5],y:[-3,4.5],xl:"x",yl:"y"}),-2,4,1,-3,4,1);g.f(function(x){return -(x+1)*(x-3)},-2.2,4.2);ticks(g,[-2,-1,1,2,3,4],[-2,2,4]);
 Q("ma1",2,2,g.out(),"D'après la courbe de f, quel est l'ensemble des solutions de f(x) > 0 ?",["]−1 ; 3[","]−∞ ; −1[ ∪ ]3 ; +∞[","[−1 ; 3]","]0 ; 4]"],"La courbe est strictement au-dessus de l'axe des abscisses entre ses racines −1 et 3 (exclues).")})();
(function(){var x=function(v){return 30+(v-0)*13.5},y=95,b="",bx=[2,5,9,12,18];
 b+=L(x(0),150,x(20),150,K.t,1);for(var v=0;v<=20;v+=2)b+=L(x(v),146,x(v),154,K.t,1)+T(x(v),168,v,{a:"middle",c:K.t,s:10});
 b+=L(x(bx[0]),y,x(bx[1]),y,K.i,1.6)+L(x(bx[3]),y,x(bx[4]),y,K.i,1.6)+L(x(bx[0]),y-12,x(bx[0]),y+12,K.i,1.6)+L(x(bx[4]),y-12,x(bx[4]),y+12,K.i,1.6)+R(x(bx[1]),y-24,x(bx[3])-x(bx[1]),48,K.m,"var(--prisoft)",3,2)+L(x(bx[2]),y-24,x(bx[2]),y+24,K.m,2.6);
 b+=T(160,30,"Notes d'une classe (sur 20)",{a:"middle",c:K.t});
 Q("ma1",1,4,S(b,180),"Quelle est la médiane de cette série de notes ?",["9","10","12","5"],"La médiane est le trait à l'intérieur de la boîte : 9.");
 Q("ma1",2,4,S(b,180),"Quel est l'écart interquartile de cette série ?",["7","16","9","3"],"Q₁ = 5 et Q₃ = 12 (bords de la boîte) : Q₃ − Q₁ = 7. 16 est l'étendue (18 − 2).")})();
(function(){var g=G({x:[6.5,17.5],y:[0,9],xl:"note",yl:"effectif"}),d=[[8,2],[10,5],[12,8],[14,4],[16,1]];
 bars(g,d,24);d.forEach(function(p){g.add(T(g.X(p[0]),g.Y(0)+13,p[0],{a:"middle",c:K.t,s:10})+T(g.X(p[0]),g.Y(p[1])-5,p[1],{a:"middle",s:10,w:1}))});
 Q("ma1",2,4,g.out(),"Quelle est la moyenne des notes représentées par ce diagramme en barres ?",["11,7","12","11","12,5"],"Effectif total : 20. Moyenne = (8×2 + 10×5 + 12×8 + 14×4 + 16×1) / 20 = 234 / 20 = 11,7. 12 est le mode.")})();
(function(){var g=grid(G({x:[-1.5,3.5],y:[-2.5,4],xl:"x",yl:"y"}),-1,3,1,-2,4,1);g.f(function(x){return (x-1)*(x-1)-2},-1.5,3.5);g.add(O(g.X(1),g.Y(-2),3.5,K.a,K.a)+T(g.X(1)+6,g.Y(-2)+12,"S",{c:K.a,w:1}));ticks(g,[-1,1,2,3],[-2,2,4]);
 Q("ma1",2,5,g.out(),"Cette parabole a pour sommet S et la fonction s'écrit a(x − α)² + β avec a = 1. Quelle est sa forme canonique ?",["(x − 1)² − 2","(x + 1)² − 2","(x − 2)² + 1","(x − 1)² + 2"],"Le sommet S a pour coordonnées (1 ; −2), donc α = 1 et β = −2.")})();
(function(){var g=grid(G({x:[-.5,5.5],y:[0,17],xl:"n",yl:"uₙ"}),0,5,1,0,16,2),a=[];for(var n=0;n<=5;n++)a.push([n,1+3*n]);pts(g,a);ticks(g,[1,2,3,4,5],[4,8,12,16]);
 Q("ma1",1,5,g.out(),"Les points représentent une suite arithmétique (uₙ). Quelle est sa raison ?",["3","1","4","16"],"Les points sont alignés et on monte de 3 à chaque rang : u₀ = 1, u₁ = 4, u₂ = 7… La raison vaut 3.")})();
(function(){var g=G({x:[.3,2.7],y:[0,120],xl:"",yl:"prix (€)"});bars(g,[[1,80],[2,100]],60);g.add(T(g.X(1),g.Y(80)-6,"80 €",{a:"middle",w:1})+T(g.X(2),g.Y(100)-6,"100 €",{a:"middle",w:1})+T(g.X(1),g.Y(0)+14,"2023",{a:"middle",c:K.t})+T(g.X(2),g.Y(0)+14,"2024",{a:"middle",c:K.t}));
 Q("ma1",1,1,g.out(),"Quel est le taux d'évolution du prix entre 2023 et 2024 ?",["+25 %","+20 %","+20 €","+80 %"],"t = (100 − 80) / 80 = 0,25, soit +25 %. Attention : +20 % serait calculé à partir de 100, la valeur d'arrivée.")})();

/* ===================== PHYSIQUE-CHIMIE ===================== */
(function(){var g=grid(G({x:[0,10.5],y:[-3.8,3.8],xl:"t (ms)",yl:"u (V)"}),0,10,1,-3,3,1);g.f(function(t){return 3*Math.sin(2*Math.PI*t/4)},0,10.3);ticks(g,[2,4,6,8,10],[-3,-2,-1,1,2,3]);var s=g.out();
 Q("pc",2,1,s,"Quelle est la fréquence de ce signal ?",["250 Hz","4 Hz","25 Hz","2,5 kHz"],"On lit une période T = 4 ms = 0,004 s, donc f = 1/T = 250 Hz.");
 Q("pc",1,1,s,"Quelle est l'amplitude de ce signal ?",["3 V","6 V","4 V","1,5 V"],"L'amplitude est la valeur maximale de la tension : 3 V (6 V serait la valeur crête à crête).")})();
(function(){var g=grid(G({x:[0,24],y:[0,14],xl:"V (mL)",yl:"pH"}),0,24,2,0,14,2),pk=4.8,d="";
 function ph(v){var ve=12;if(v<=0)return 2.9;if(v<ve-.12)return Math.max(2.9,pk+Math.log10(v/(ve-v)));if(v<=ve+.12){var a=ph(ve-.121),c=ph(ve+.121);return a+(c-a)*(v-ve+.121)/.242}return Math.min(12.7,14+Math.log10(.1*(v-ve)/(20+v)))}
 for(var k=0;k<=480;k++){var v=24*k/480;d+=(k?"L":"M")+g.X(v)+" "+g.Y(ph(v))}g.add(P(d,K.m,2.2));ticks(g,[4,8,12,16,20,24],[2,4,6,8,10,12]);var s=g.out();
 Q("pc",1,6,s,"Titrage d'un acide faible par une solution de soude. Quel est le volume équivalent ?",["12 mL","6 mL","8,7 mL","24 mL"],"L'équivalence correspond au milieu du saut de pH, ici pour V = 12 mL.");
 Q("pc",2,6,s,"Avec cette courbe de titrage, comment estimer le pKa du couple de l'acide titré ?",["pH lu pour V = 6 mL, environ 4,8","pH lu pour V = 12 mL, environ 8,7","pH initial, environ 2,9","pH final, environ 12,5"],"À la demi-équivalence (V = 12/2 = 6 mL), [AH] = [A⁻] et pH = pKa ≈ 4,8.")})();
(function(){var g=grid(G({x:[0,10.5],y:[0,6],xl:"t (ms)",yl:"u_C (V)"}),0,10,1,0,5,1);g.f(function(t){return 5*(1-Math.exp(-t/2))},0,10.3);g.add(L(g.X(0),g.Y(5),g.X(10.5),g.Y(5),K.t,1.2,"5 4"));ticks(g,[2,4,6,8,10],[1,2,3,4,5]);
 Q("pc",2,5,g.out(),"Charge d'un condensateur sous une tension E = 5 V. Quelle est la constante de temps τ ?",["2 ms","5 ms","1 ms","10 ms"],"À t = τ, u_C = 0,63 × E ≈ 3,2 V : on le lit pour t = 2 ms.")})();
(function(){var g=grid(G({x:[0,21],y:[0,1100],xl:"t (ans)",yl:"N"}),0,20,5,0,1000,250);g.f(function(t){return 1000*Math.pow(.5,t/5)},0,20.5);ticks(g,[5,10,15,20],[250,500,750,1000]);
 Q("pc",2,5,g.out(),"Décroissance d'un échantillon radioactif. Quelle est la demi-vie du noyau ?",["5 ans","10 ans","20 ans","500 ans"],"Le nombre de noyaux passe de 1000 à 500 en 5 ans (puis de 500 à 250 en 5 ans de plus) : t₁/₂ = 5 ans.")})();
(function(){var b="";function ch(y,xs,lab){var s=T(10,y+4,lab,{w:1,s:10});xs.forEach(function(x,i){s+=O(x,y,4,K.m,K.m)+(i?"":"")});return s}
 b+=L(70,70,310,70,K.l,1)+L(70,140,310,140,K.l,1);
 b+=ch(70,[80,120,160,200,240,280],"Doc. 1")+ch(140,[80,88,104,128,160,200,248,304],"Doc. 2")+T(160,185,"Positions à intervalles de temps égaux",{a:"middle",c:K.t,s:10});
 Q("pc",1,0,S(b),"Les deux chronophotographies montrent un mobile se déplaçant vers la droite. Quelle est la nature du mouvement du document 2 ?",["Rectiligne accéléré","Rectiligne uniforme","Rectiligne ralenti","Circulaire uniforme"],"Les points sont alignés et de plus en plus espacés pour des durées égales : la vitesse augmente. Le document 1, à écarts constants, est uniforme.")})();
(function(){var g=G({x:[380,760],y:[0,1.2],xl:"λ (nm)",yl:"A",p:30});g.f(function(l){return .05+Math.exp(-Math.pow((l-620)/45,2))},380,760);ticks(g,[400,500,600,700],[.5,1]);
 g.add(L(g.X(620),g.Y(0),g.X(620),g.Y(1.05),K.a,1.2,"3 3"));
 Q("pc",3,6,g.out(),"Spectre d'absorption d'une solution colorée. De quelle couleur apparaît-elle ?",["Bleue","Orange","Rouge","Jaune"],"Le maximum d'absorption est vers 620 nm (orange-rouge). La solution prend la couleur complémentaire : bleue (cyan).")})();
(function(){var g=G({x:[1000,4000],y:[0,105],xl:"σ (cm⁻¹)",yl:"T (%)",p:30}),u=function(s){return 5000-s};
 g.f(function(x){var s=5000-x;return 92-70*Math.exp(-Math.pow((s-3330)/160,2))-50*Math.exp(-Math.pow((s-2940)/40,2))-40*Math.exp(-Math.pow((s-1050)/40,2))},1000,4000);ticks(g,[],[50,100]);
 [4000,3000,2000,1500,1000].forEach(function(s){g.add(T(g.X(u(s)),g.Y(0)+14,s,{a:"middle",c:K.t,s:9}))});
 Q("pc",3,6,g.out(),"Spectre infrarouge d'une molécule organique : bande large et forte vers 3300 cm⁻¹, aucune bande vers 1700 cm⁻¹. Quel groupe caractéristique contient-elle ?",["Hydroxyle (alcool)","Carbonyle (cétone)","Carboxyle (acide)","Ester"],"Une bande large vers 3200-3400 cm⁻¹ signale une liaison O–H (liée) ; l'absence de bande C=O vers 1700 cm⁻¹ exclut cétone, acide et ester.")})();
(function(){var b="",lv=[[-13.6,178],[-3.4,100],[-1.51,62],[-.85,40],[0,20]];
 lv.forEach(function(l){b+=L(80,l[1],250,l[1],l[0]===0?K.t:K.i,l[0]===0?1.2:2,l[0]===0?"4 3":null)+T(74,l[1]+4,(l[0]+"").replace(".",",")+" eV",{a:"end",c:K.t,s:10})});
 b+=A(165,62,165,100,K.r,2)+P("M180 82q6 -6 12 0t12 0t12 0",K.a,1.6)+A(216,82,232,82,K.a,1.6);
 Q("pc",2,8,S(b),"Atome d'hydrogène : quelle est l'énergie du photon émis lors de la transition représentée par la flèche ?",["1,89 eV","3,4 eV","4,91 eV","1,51 eV"],"ΔE = E₃ − E₂ = −1,51 − (−3,4) = 1,89 eV, ce qui correspond à une raie rouge (λ ≈ 656 nm).")})();
(function(){var b="",x=function(p){return 20+p*20};
 b+=A(x(0),100,x(14)+10,100,K.i,1.6)+T(x(14)+8,90,"pH",{a:"end",w:1});for(var p=0;p<=14;p+=2)b+=L(x(p),96,x(p),104,K.i,1)+T(x(p),118,p,{a:"middle",c:K.t,s:10});
 b+=R(x(0),58,x(9.2)-x(0),28,"none","var(--ko)",4,0)+T((x(0)+x(9.2))/2,77,"NH₄⁺",{a:"middle",w:1})+R(x(9.2),58,x(14)-x(9.2),28,"none","var(--ok)",4,0)+T((x(9.2)+x(14))/2,77,"NH₃",{a:"middle",w:1});
 b+=L(x(9.2),48,x(9.2),104,K.r,2)+T(x(9.2),42,"pKa = 9,2",{a:"middle",c:K.r,w:1})+A(x(11),150,x(11),108,K.a,2)+T(x(11),165,"solution : pH = 11",{a:"middle",c:K.a,w:1});
 Q("pc",1,3,S(b,180),"Quelle espèce du couple NH₄⁺ / NH₃ prédomine dans la solution de pH 11 ?",["NH₃","NH₄⁺","Aucune : elles sont en quantités égales","H₃O⁺"],"pH = 11 > pKa = 9,2 : la forme basique NH₃ prédomine.")})();

/* ===================== SVT ===================== */
function chromo(x,y,ang,c,sc,dbl){sc=sc||1;var s='<g transform="translate('+x+' '+y+') rotate('+ang+') scale('+sc+')">';
 s+=dbl?'<path d="M-6 -16Q-1 0 -6 16M6 -16Q1 0 6 16" stroke="'+c+'" stroke-width="5" fill="none" stroke-linecap="round"/>':'<path d="M0 -16L0 16" stroke="'+c+'" stroke-width="5" stroke-linecap="round"/>';return s+'</g>'}
function cellBg(){return '<rect width="320" height="200" fill="var(--prisoft)"/>'}
(function(){var M="var(--mc)",Ac="var(--acc)",b=cellBg()+'<ellipse cx="160" cy="100" rx="120" ry="70" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5"/>';
 for(var k=-3;k<=3;k++)b+=P("M60 100Q160 "+(100+k*18)+" 260 100",K.l,1);
 b+=chromo(105,80,90,M,1,1)+chromo(105,120,90,Ac,1,1)+chromo(215,80,90,M,1,1)+chromo(215,120,90,Ac,1,1);
 b+=A(130,100,92,100,K.t,1.2)+A(190,100,228,100,K.t,1.2);
 Q("svt",3,0,MF(b,"Dessin d'observation, cellule 2n = 4"),"Cette cellule (2n = 4) est observée au microscope. À quelle phase se trouve-t-elle ?",["Anaphase I de méiose","Anaphase de mitose","Anaphase II de méiose","Métaphase I de méiose"],"Chaque pôle reçoit 2 chromosomes encore formés de deux chromatides : ce sont les chromosomes homologues qui se séparent, donc anaphase I. En mitose ou en anaphase II, ce sont des chromatides isolées qui migrent.")})();
(function(){var M="var(--mc)",Ac="var(--acc)",b=cellBg()+'<ellipse cx="160" cy="100" rx="110" ry="78" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5"/>';
 for(var k=-3;k<=3;k++)b+=P("M60 100Q160 "+(100+k*20)+" 260 100",K.l,1);
 b+=chromo(150,72,0,M,.85,1)+chromo(170,72,0,M,.85,1)+chromo(150,128,0,Ac,.85,1)+chromo(170,128,0,Ac,.85,1);
 Q("svt",2,0,MF(b,"Dessin d'observation, cellule 2n = 4"),"Dans cette cellule, les chromosomes homologues sont appariés de part et d'autre du plan équatorial. De quelle phase s'agit-il ?",["Métaphase I de méiose","Métaphase de mitose","Prophase de mitose","Télophase II de méiose"],"Les chromosomes homologues forment des paires (bivalents) alignées sur l'équateur : c'est la métaphase I. En mitose, les chromosomes s'alignent un par un.")})();
(function(){var b='<rect width="320" height="200" fill="var(--prisoft)"/>';
 var cells="M0 30L60 20L110 40L170 25L230 45L290 20L320 30M0 90L50 80L120 100L180 85L250 105L320 90M0 150L70 140L130 160L200 145L260 165L320 150M60 20L50 80L70 140L60 200M110 40L120 100L130 160M170 25L180 85L200 145L190 200M230 45L250 105L260 165M290 20L320 90";
 b+=P(cells,K.t,1.2);
 function sto(x,y){return '<g transform="translate('+x+' '+y+')"><ellipse cx="-7" cy="0" rx="8" ry="15" fill="var(--ok)" stroke="var(--okb)" stroke-width="1.5"/><ellipse cx="7" cy="0" rx="8" ry="15" fill="var(--ok)" stroke="var(--okb)" stroke-width="1.5"/><ellipse cx="0" cy="0" rx="2" ry="9" fill="var(--card)"/></g>'}
 b+=sto(85,60)+sto(215,125)+sto(150,170)+A(270,60,228,115,K.r,2);
 Q("svt",1,5,MF(b,"Épiderme de feuille, dessin d'observation (× 400)"),"Quelles structures la flèche désigne-t-elle sur cet épiderme de feuille ?",["Un stomate (deux cellules de garde)","Un chloroplaste","Une cellule du phloème","Un grain de pollen"],"Les deux cellules en haricot qui bordent un orifice (ostiole) forment un stomate : il permet les échanges de gaz et la transpiration.")})();
(function(){var b='<rect width="320" height="200" fill="var(--card)"/>';
 var polys=["M70 20L150 30L160 100L90 110L60 70Z","M150 30L240 20L250 90L160 100Z","M240 20L300 60L290 130L250 90Z","M60 70L90 110L80 180L30 150L30 90Z","M90 110L160 100L180 170L80 180Z","M160 100L250 90L230 170L180 170Z","M250 90L290 130L270 190L230 170Z"],fills=["var(--prisoft)","var(--card)","var(--ko)","var(--card)","var(--ok)","var(--prisoft)","var(--card)"];
 polys.forEach(function(d,i){b+=P(d,K.i,1.4,fills[i])});b+=P("M100 130L140 150M190 120L220 140M200 125L230 115",K.t,.8);
 Q("svt",2,2,MF(b,"Lame mince, lumière polarisée (schéma)"),"Sur cette lame mince, tous les minéraux sont des cristaux jointifs bien visibles, sans verre. Que peut-on en déduire ?",["Roche plutonique, refroidie lentement en profondeur","Roche volcanique, refroidie rapidement en surface","Roche sédimentaire formée de débris","Roche formée uniquement de verre"],"Une structure grenue (cristaux visibles, pas de verre) indique un refroidissement lent du magma en profondeur, comme pour le granite.")})();
(function(){var b='<rect width="320" height="200" fill="var(--prisoft)"/>';
 for(var i=0;i<90;i++){var x=(i*53)%320,y=(i*37)%200,a=(i*41)%180;b+='<rect x="'+x+'" y="'+y+'" width="12" height="3" fill="var(--ink)" opacity=".55" transform="rotate('+a+' '+x+' '+y+')"/>'}
 b+=P("M120 70L170 60L180 100L130 110Z",K.i,1.5,"var(--card)")+P("M200 130L235 125L240 150L205 158Z",K.i,1.5,"var(--card)");
 b+=T(36,40,"verre",{c:K.t,s:10});
 Q("svt",2,2,MF(b,"Lame mince, lumière polarisée (schéma)"),"Cette lame mince montre quelques gros cristaux dans un fond de petits cristaux en bâtonnets (microlites) et de verre. De quelle roche s'agit-il ?",["Volcanique, refroidie rapidement","Plutonique, refroidie lentement","Métamorphique, recristallisée à l'état solide","Sédimentaire, détritique"],"La structure microlitique (verre + microlites + quelques phénocristaux) traduit un refroidissement rapide en surface, comme pour le basalte ou l'andésite.")})();
(function(){var g=G({x:[1960,2025],y:[300,440],xl:"année",yl:"CO₂ (ppm)",p:30});
 g.f(function(t){return 316+.0123*Math.pow(t-1958,2)+ .8*(t-1958)+3*Math.sin(2*Math.PI*t)},1960,2023,K.m,1.4);ticks(g,[],[320,360,400,440]);
 [1970,1990,2010].forEach(function(t){g.add(T(g.X(t),g.Y(300)+14,t,{a:"middle",c:K.t,s:9}))});
 Q("svt",2,3,g.out(),"Concentration en CO₂ mesurée à Hawaï (allure). Comment expliquer les oscillations annuelles en dents de scie ?",["La photosynthèse saisonnière de la végétation de l'hémisphère Nord","Les éruptions volcaniques régulières de l'île","Les variations de l'orbite terrestre","L'alternance du jour et de la nuit"],"Au printemps et en été, la végétation de l'hémisphère Nord absorbe du CO₂ par photosynthèse, et la concentration baisse ; elle remonte en hiver. La tendance de fond, en hausse, est due aux émissions humaines.")})();
(function(){var g=grid(G({x:[0,2.2],y:[.7,.78],xl:"⁸⁷Rb/⁸⁶Sr",yl:"⁸⁷Sr/⁸⁶Sr",p:34}),0,2,.5,.7,.78,.02);
 g.f(function(x){return .705+.03*x},0,2.1,K.m).f(function(x){return .705+.01*x},0,2.1,K.a);g.add(T(g.X(2.05),g.Y(.705+.03*2.05)-6,"A",{c:K.m,w:1})+T(g.X(2.05),g.Y(.705+.01*2.05)-6,"B",{c:K.a,w:1}));
 Q("svt",3,2,g.out(),"Deux droites isochrones Rb-Sr ont été obtenues pour les roches A et B. Que peut-on conclure ?",["A est plus âgée que B","B est plus âgée que A","A et B ont le même âge","On ne peut rien dire sans l'ordonnée à l'origine"],"La pente de l'isochrone vaut e^(λt) − 1 : elle augmente avec l'âge. La pente de A étant plus forte, A est plus âgée.")})();
(function(){var b="",tx={A:40,B:130,C:190,D:280};
 for(var k in tx)b+=T(tx[k],22,"Espèce "+k,{a:"middle",w:1,s:10});
 b+=L(120,185,120,160)+L(120,160,40,30)+L(120,160,200,120)+L(200,120,280,30)+L(200,120,160,80)+L(160,80,130,30)+L(160,80,190,30);
 Q("svt",1,1,S(b),"D'après cet arbre phylogénétique, quelle espèce est la plus proche parente de l'espèce C ?",["L'espèce B","L'espèce D","L'espèce A","A et D, à égalité"],"B et C partagent l'ancêtre commun le plus récent (le nœud le plus proche des feuilles).");
 Q("svt",2,1,S(b),"Dans cet arbre, quelle espèce est la plus éloignée des trois autres ?",["L'espèce A","L'espèce D","L'espèce B","Aucune : elles sont toutes à égale distance"],"A s'est séparée la première : B, C et D partagent un ancêtre commun plus récent qui n'est pas celui de A.")})();
(function(){var b="";function tr(y,n,lab){var s=T(8,y-20,lab,{c:K.t,s:10})+L(10,y,310,y,K.l,1);for(var i=0;i<n;i++){var x=30+i*(270/n);s+=P("M"+x+" "+y+"L"+(x+2)+" "+(y-28)+"L"+(x+5)+" "+(y+6)+"L"+(x+8)+" "+y,K.m,1.6)}return s}
 b+=tr(70,4,"Enregistrement 1")+tr(160,10,"Enregistrement 2")+A(30,185,300,185,K.t,1)+T(300,198,"temps (même durée)",{a:"end",c:K.t,s:9});
 Q("svt",2,6,S(b),"Deux enregistrements d'une même fibre nerveuse soumise à deux stimulations d'intensités différentes. Laquelle est la plus intense ?",["Celle de l'enregistrement 2","Celle de l'enregistrement 1","Elles sont identiques, l'amplitude étant la même","On ne peut pas savoir"],"Les potentiels d'action ont tous la même amplitude ; l'intensité du stimulus est codée par leur fréquence, plus élevée dans l'enregistrement 2.")})();
(function(){var g=grid(G({x:[0,4.2],y:[-90,50],xl:"t (ms)",yl:"potentiel (mV)",p:34}),0,4,1,-80,40,20);
 g.f(function(t){return t<1?-70:t<1.6?-70+100*Math.sin((t-1)/.6*Math.PI/2):t<2.4?30-115*(t-1.6)/.8:t<3.2?-85+15*(t-2.4)/.8:-70},0,4.2);ticks(g,[1,2,3,4],[-80,-60,-40,-20,20,40]);
 Q("svt",2,6,g.out(),"Quelle est l'amplitude du potentiel d'action enregistré ?",["100 mV","30 mV","70 mV","115 mV"],"Le potentiel passe de −70 mV (repos) à +30 mV au sommet : amplitude = 30 − (−70) = 100 mV.")})();
(function(){var g=grid(G({x:[0,4.2],y:[0,2],xl:"temps après le repas (h)",yl:"",p:30}),0,4,1,0,2,.5);
 g.f(function(t){return 1+.6*Math.exp(-Math.pow((t-.8)/.6,2))},0,4.2,K.m).f(function(t){return .3+1.2*Math.exp(-Math.pow((t-1)/.6,2))},0,4.2,K.a,2,"5 3");
 g.add(T(g.X(1.6),g.Y(1.55),"glycémie (g/L)",{c:K.m,w:1,s:10})+T(g.X(1.8),g.Y(.6),"hormone X (u.a.)",{c:K.a,w:1,s:10}));ticks(g,[1,2,3,4],[.5,1,1.5]);
 Q("svt",1,7,g.out(),"Après un repas sucré, la concentration de l'hormone X augmente en même temps que la glycémie. Quelle est cette hormone ?",["L'insuline","Le glucagon","L'adrénaline","Le cortisol"],"L'insuline, sécrétée par les cellules β du pancréas en réponse à l'hyperglycémie, fait revenir la glycémie vers 1 g/L.")})();
(function(){function bc(d){var g=G({x:[.3,4.7],y:[0,55],xl:"",yl:"%"});d.forEach(function(p,i){bars(g,[[i+1,p[1]]],40,i<2?"var(--mc)":"var(--acc)");g.add(T(g.X(i+1),g.Y(0)+14,p[0],{a:"middle",s:10,w:1})+T(g.X(i+1),g.Y(p[1])-5,p[1]+" %",{a:"middle",s:10}))});g.add(T(g.X(4.6),g.Y(52),"parentaux / recombinés",{a:"end",c:K.t,s:9}));return g.out()}
 Q("svt",3,0,bc([["[AB]",25],["[ab]",25],["[Ab]",25],["[aB]",25]]),"Test-cross d'un double hétérozygote : voici les proportions des phénotypes obtenus. Que peut-on conclure ?",["Les deux gènes sont indépendants","Les deux gènes sont liés, sans crossing-over","Les deux gènes sont liés, avec crossing-over","Les allèles a et b sont dominants"],"Quatre phénotypes équiprobables (25 % chacun) : brassage interchromosomique, les gènes sont portés par des chromosomes différents.");
 Q("svt",3,0,bc([["[AB]",42],["[ab]",42],["[Ab]",8],["[aB]",8]]),"Test-cross d'un double hétérozygote : voici les proportions des phénotypes obtenus. Que peut-on conclure ?",["Gènes liés : des crossing-over ont produit les recombinés","Gènes indépendants, portés par deux chromosomes","Gènes liés, sans aucun crossing-over","Une mutation a eu lieu dans chaque gamète"],"Phénotypes parentaux majoritaires (84 %) et recombinés minoritaires (16 %) : les gènes sont liés, et les recombinés résultent de crossing-over en prophase I.")})();
(function(){var b="";
 b+=P("M10 60L120 60C150 60 150 140 120 140L10 140",K.m,2,"var(--prisoft)");[[95,85],[108,105],[92,120]].forEach(function(v){b+=O(v[0],v[1],7,K.a,"var(--card)")+'<circle cx="'+v[0]+'" cy="'+v[1]+'" r="2.5" fill="var(--acc)"/>'});
 b+=P("M200 50C175 50 175 150 200 150L310 150L310 50Z",K.i,2,"var(--card)");for(var y=70;y<=130;y+=20)b+=R(176,y-4,8,8,K.o,"var(--ok)",2,1.5);
 b+=A(60,175,92,128,K.r,1.6)+T(56,190,"1",{a:"middle",c:K.r,w:1})+A(260,25,186,66,K.r,1.6)+T(266,24,"2",{c:K.r,w:1});
 Q("svt",1,6,S(b),"Sur ce schéma de synapse, que désigne l'élément 1 ?",["Une vésicule de neurotransmetteur","Un récepteur postsynaptique","La fente synaptique","Un noyau cellulaire"],"Les vésicules du neurone présynaptique contiennent le neurotransmetteur, libéré par exocytose à l'arrivée du message nerveux.");
 Q("svt",1,6,S(b),"Sur ce schéma de synapse, que désigne l'élément 2 ?",["Un récepteur du neurotransmetteur","Une vésicule synaptique","Un canal à calcium présynaptique","Un bouton terminal"],"Les récepteurs sont situés sur la membrane du neurone postsynaptique : le neurotransmetteur s'y fixe.")})();

/* ===================== SES ===================== */
(function(){var g=grid(G({x:[2009,2021],y:[90,125],xl:"année",yl:"indice",p:30}),2010,2020,2,90,125,5),v=[[2010,100],[2012,103],[2014,104],[2016,108],[2018,114],[2020,120]];
 poly(g,v);pts(g,v);v.forEach(function(p){g.add(T(g.X(p[0]),g.Y(90)+14,p[0],{a:"middle",c:K.t,s:9}))});ticks(g,[],[95,100,105,110,115,120]);
 Q("ses",1,7,g.out(),"Indice des prix (base 100 en 2010). Comment lire la valeur de 2020 ?",["Les prix ont augmenté de 20 % entre 2010 et 2020","Les prix valent 120 € en 2020","Les prix ont augmenté de 120 %","Les prix ont augmenté de 20 € entre 2010 et 2020"],"Un indice de 120 en base 100 signifie une hausse de 20 % par rapport à l'année de base.")})();
(function(){var g=G({x:[.3,3.7],y:[0,18],xl:"",yl:"taux de chômage (%)"}),d=[["Sans diplôme",15],["Bac",9],["Supérieur",5]];
 d.forEach(function(p,i){bars(g,[[i+1,p[1]]],50);g.add(T(g.X(i+1),g.Y(0)+14,p[0],{a:"middle",s:10,w:1})+T(g.X(i+1),g.Y(p[1])-5,p[1]+" %",{a:"middle",s:10}))});g.add(T(g.X(3.6),g.Y(17.5),"Données fictives",{a:"end",c:K.t,s:9}));
 Q("ses",2,2,g.out(),"Que montre ce graphique ?",["Le taux de chômage des non-diplômés est trois fois celui des diplômés du supérieur","Les non-diplômés sont 15 au chômage","10 points séparent les deux taux, soit 10 % de chômeurs en plus","15 % des chômeurs n'ont pas de diplôme"],"15 / 5 = 3. L'écart est de 10 points de pourcentage. Attention : 15 % est la part des chômeurs parmi les actifs sans diplôme, pas la part des non-diplômés parmi les chômeurs.")})();
(function(){var g=G({x:[0,10],y:[0,10],xl:"quantité",yl:"prix"});
 g.f(function(x){return 1+.8*x},.5,10,K.a).f(function(x){return 9-.8*x},.5,10.5,K.m,2,"5 4").f(function(x){return 11-.8*x},2,10,K.m);
 g.add(O(g.X(5),g.Y(5),3.5,K.t,K.t)+O(g.X(6.25),g.Y(6),3.5,K.i,K.i)+T(g.X(9.6),g.Y(9.4),"O",{a:"end",c:K.a,w:1})+T(g.X(9.2),g.Y(1.6)-6,"D₁",{a:"end",c:K.m})+T(g.X(9.8),g.Y(3.2)-6,"D₂",{a:"end",c:K.m,w:1})+A(g.X(3),g.Y(6.6)-14,g.X(4.2),g.Y(6.6)-14,K.r,1.6));
 Q("ses",2,8,g.out(),"La demande passe de D₁ à D₂ (par exemple, hausse des revenus). Quel est l'effet sur l'équilibre ?",["Le prix et la quantité d'équilibre augmentent","Le prix augmente, la quantité diminue","Le prix baisse, la quantité augmente","L'offre se déplace aussi vers la droite"],"La demande se déplace vers la droite le long d'une offre inchangée : le nouvel équilibre a un prix et une quantité plus élevés.")})();
(function(){var g=G({x:[0,10],y:[0,10],xl:"quantité",yl:"prix"});g.f(function(x){return 1+.8*x},.5,10,K.a).f(function(x){return 9-.8*x},.5,10.5,K.m);
 g.add(L(g.X(0),g.Y(7),g.X(10),g.Y(7),K.r,1.6,"5 4")+T(g.X(.2),g.Y(7)-6,"prix plancher",{c:K.r})+L(g.X(2.5),g.Y(7),g.X(7.5),g.Y(7),K.r,4)+T(g.X(9.6),g.Y(9.4),"Offre",{a:"end",c:K.a})+T(g.X(9.8),g.Y(2.7),"Demande",{a:"end",c:K.m}));
 Q("ses",2,8,g.out(),"Un prix plancher est fixé au-dessus du prix d'équilibre. Que représente le segment épais ?",["Un excès d'offre (quantité offerte non vendue)","Un excès de demande (pénurie)","Le surplus du consommateur","La quantité d'équilibre"],"Au prix plancher, les offreurs veulent vendre plus que les demandeurs n'achètent : l'écart est un excès d'offre.")})();
(function(){var b="",rows=[["Père \\ Fils","Cadre","Prof. int.","Employé","Ouvrier","Total"],["Cadre","50","25","15","10","100"],["Ouvrier","12","24","22","42","100"]];
 b+=tab(rows,[78,48,52,52,48,42],0,36,32)+T(160,140,"Table de destinée (en %) — données fictives simplifiées",{a:"middle",c:K.t,s:10})+R(76,48,50,24,K.r,null,4,2);
 Q("ses",3,4,S(b,160),"Comment lire la valeur encadrée (50) de cette table de destinée ?",["Sur 100 fils de cadres, 50 sont devenus cadres","Sur 100 cadres, 50 ont un père cadre","50 % des fils sont cadres","50 cadres sont fils de cadres"],"Dans une table de destinée, chaque ligne (l'origine) totalise 100 : on lit le devenir des fils selon la catégorie du père. « Sur 100 cadres, 50 ont un père cadre » serait une lecture de table de recrutement.")})();
(function(){var g=grid(G({x:[0,1.05],y:[0,1.05],xl:"part cumulée de la population",yl:"part cumulée des revenus",p:34}),0,1,.2,0,1,.2);
 g.f(function(x){return x},0,1,K.t,1.2,"4 3").f(function(x){return Math.pow(x,2.2)},0,1,K.m).f(function(x){return Math.pow(x,1.4)},0,1,K.a);
 g.add(T(g.X(.62),g.Y(.2),"pays A",{c:K.m,w:1,s:10})+T(g.X(.5),g.Y(.46),"pays B",{c:K.a,w:1,s:10}));ticks(g,[.2,.4,.6,.8,1],[.2,.4,.6,.8,1]);
 Q("ses",2,5,g.out(),"Courbes de Lorenz des revenus de deux pays. Lequel est le plus inégalitaire ?",["Le pays A","Le pays B","Ils sont aussi inégalitaires","On ne peut pas comparer sans le PIB"],"Plus la courbe s'éloigne de la diagonale (égalité parfaite), plus les revenus sont concentrés. La courbe de A est la plus éloignée : son indice de Gini est le plus élevé.")})();
(function(){var g=G({x:[2020.3,2023.7],y:[0,7],xl:"",yl:"croissance du PIB (%)"}),d=[[2021,6],[2022,2.5],[2023,1]];
 d.forEach(function(p){bars(g,[p],48);g.add(T(g.X(p[0]),g.Y(0)+14,p[0],{a:"middle",c:K.t,s:10})+T(g.X(p[0]),g.Y(p[1])-5,(p[1]+"").replace(".",",")+" %",{a:"middle",s:10,w:1}))});
 Q("ses",3,7,g.out(),"Taux de croissance annuel du PIB en volume. Que s'est-il passé entre 2021 et 2023 ?",["Le PIB a continué d'augmenter, mais de moins en moins vite","Le PIB a diminué","Le PIB a baissé de 5 %","Le pays est entré en récession"],"Les taux restent positifs : le PIB augmente chaque année. C'est le rythme de la hausse qui ralentit. Une récession supposerait des taux négatifs.")})();

/* ===================== SCIENCES DE L'INGÉNIEUR ===================== */
(function(){var g=grid(G({x:[0,10.5],y:[0,14],xl:"t (s)",yl:"vitesse (rad/s)",p:30}),0,10,1,0,14,2);
 g.f(function(t){return 10*(1-Math.exp(-.8*t)*(Math.cos(1.6*t)+.5*Math.sin(1.6*t)))},0,10.3).add(L(g.X(0),g.Y(10),g.X(10.5),g.Y(10),K.a,1.2,"5 4")+T(g.X(10.4),g.Y(10)-5,"consigne",{a:"end",c:K.a,s:10}));ticks(g,[2,4,6,8,10],[2,4,6,8,10,12]);
 Q("si",2,4,g.out(),"Réponse d'un système asservi à un échelon de consigne de 10 rad/s. Quel est le premier dépassement, en % ?",["Environ 20 %","Environ 2 %","Environ 12 %","Aucun : le système est précis"],"Le maximum atteint environ 12 rad/s pour une valeur finale de 10 : dépassement = (12 − 10)/10 = 20 %.")})();
(function(){var g=grid(G({x:[0,10.5],y:[0,11],xl:"t (s)",yl:"sortie",p:30}),0,10,1,0,10,2);
 g.f(function(t){return 8*(1-Math.exp(-t))},0,10.3).add(L(g.X(0),g.Y(10),g.X(10.5),g.Y(10),K.a,1.2,"5 4")+T(g.X(10.4),g.Y(10)-5,"consigne",{a:"end",c:K.a,s:10})+L(g.X(0),g.Y(7.6),g.X(10.5),g.Y(7.6),K.t,1,"2 3")+L(g.X(0),g.Y(8.4),g.X(10.5),g.Y(8.4),K.t,1,"2 3"));ticks(g,[1,2,3,4,5,6,7,8,9,10],[2,4,6,8,10]);var s=g.out();
 Q("si",2,4,s,"Réponse indicielle d'un système du premier ordre (consigne : 10). Quelle est l'erreur statique ?",["2, soit 20 % de la consigne","8","0 : la sortie se stabilise","10"],"La sortie se stabilise à 8 pour une consigne de 10 : l'erreur statique vaut 10 − 8 = 2, soit 20 %.");
 Q("si",3,4,s,"Les pointillés fins délimitent la bande à ± 5 % de la valeur finale (8). Quel est le temps de réponse à 5 % ?",["Environ 3 s","Environ 1 s","Environ 8 s","Environ 0,5 s"],"La courbe entre définitivement dans la bande [7,6 ; 8,4] vers t = 3 s, soit 3τ avec τ = 1 s (63 % de 8 ≈ 5 atteint à 1 s).")})();
(function(){var b="";function sig(y,v,lab){var s=T(8,y-6,lab,{w:1}),d="M40 "+(y+(v[0]?-20:0));v.forEach(function(x,i){var Y=y-(x?20:0);d+=(i?"L"+(40+i*35)+" "+Y:"")+"L"+(40+(i+1)*35)+" "+Y});return s+P(d,K.m,2)+L(40,y+2,320,y+2,K.l,1)}
 var a=[0,1,1,0,1,0,0,1],c=[0,0,1,1,1,1,0,1],out=a.map(function(x,i){return x&&c[i]?1:0});
 b+=sig(50,a,"a")+sig(105,c,"b")+sig(160,out,"S")+T(160,190,"chronogramme : niveau haut = 1",{a:"middle",c:K.t,s:9});
 Q("si",2,8,S(b),"D'après ce chronogramme, quelle fonction logique relie la sortie S aux entrées a et b ?",["S = a ET b","S = a OU b","S = a OU exclusif b","S = NON a"],"S vaut 1 uniquement lorsque a et b valent 1 simultanément : c'est la fonction ET.")})();
(function(){var g=G({x:[0,10.5],y:[0,15],xl:"t (ms)",yl:"u (V)",p:30}),d="M"+g.X(0)+" "+g.Y(0);
 for(var k=0;k<5;k++){var t=2*k;d+="L"+g.X(t)+" "+g.Y(12)+"L"+g.X(t+.5)+" "+g.Y(12)+"L"+g.X(t+.5)+" "+g.Y(0)+"L"+g.X(t+2)+" "+g.Y(0)}
 g.add(P(d,K.m,2));ticks(g,[.5,2,4,6,8,10],[12]);
 Q("si",2,6,g.out(),"Signal de commande MLI (modulation de largeur d'impulsion) d'amplitude 12 V. Quelle est sa valeur moyenne ?",["3 V","6 V","12 V","0,5 V"],"Le signal est à 12 V pendant 0,5 ms sur une période de 2 ms : rapport cyclique 25 %, valeur moyenne 0,25 × 12 = 3 V.")})();
(function(){var b="";[["Batterie","",10],["Variateur","η = 0,9",90],["Moteur","η = 0,8",170],["Réducteur","η = 0,5",250]].forEach(function(r,i){b+=BX(r[2],70,64,34,r[0],i?K.m:K.a)+(r[1]?T(r[2]+32,124,r[1],{a:"middle",c:K.t,s:10}):"")+(i?A(r[2]-16,87,r[2]-1,87,K.t,1.4):"")});
 b+=T(160,40,"Chaîne de puissance d'un portail",{a:"middle",c:K.t});
 Q("si",2,2,S(b,160),"Quel est le rendement global de cette chaîne de puissance ?",["0,36","0,73","2,2","0,5"],"Les rendements se multiplient : 0,9 × 0,8 × 0,5 = 0,36. Il n'y a que 36 % de l'énergie fournie par la batterie qui arrive en sortie.")})();

/* ===================== NSI ===================== */
(function(){var b="",N={8:[160,25],3:[90,75],10:[230,75],1:[50,125],6:[130,125],14:[270,125],4:[105,175],7:[155,175],13:[245,175]};
 [[8,3],[8,10],[3,1],[3,6],[10,14],[6,4],[6,7],[14,13]].forEach(function(e){b+=L(N[e[0]][0],N[e[0]][1],N[e[1]][0],N[e[1]][1],K.t,1.4)});for(var k in N)b+=O(N[k][0],N[k][1],14,K.m,K.c,2)+T(N[k][0],N[k][1]+4,k,{a:"middle",w:1});
 Q("nsi",2,5,S(b),"Que donne le parcours infixe (gauche, racine, droite) de cet arbre ?",["1 3 4 6 7 8 10 13 14","8 3 1 6 4 7 10 14 13","1 4 7 6 3 13 14 10 8","8 3 10 1 6 14 4 7 13"],"Dans un arbre binaire de recherche, le parcours infixe donne les clés triées. Les autres réponses sont les parcours préfixe, postfixe et en largeur.");
 Q("nsi",1,5,S(b),"Quelle est la hauteur de cet arbre, si l'on convient que la racine seule a une hauteur 1 ?",["4","3","9","8"],"Le plus long chemin de la racine à une feuille est 8 → 3 → 6 → 4 : il contient 4 nœuds.");
 Q("nsi",2,5,S(b),"On insère la clé 5 dans cet arbre binaire de recherche. Où se place-t-elle ?",["Fils droit de 4","Fils gauche de 6","Fils droit de 1","Fils gauche de 7"],"5 < 8 : à gauche ; 5 > 3 : à droite ; 5 < 6 : à gauche ; 5 > 4 : à droite de 4, qui n'a pas de fils droit.")})();
(function(){var b="",N={10:[160,30],5:[90,85],15:[230,85],2:[50,145],12:[130,145],20:[270,145]};
 [[10,5],[10,15],[5,2],[5,12],[15,20]].forEach(function(e){b+=L(N[e[0]][0],N[e[0]][1],N[e[1]][0],N[e[1]][1],K.t,1.4)});for(var k in N)b+=O(N[k][0],N[k][1],15,K.m,K.c,2)+T(N[k][0],N[k][1]+4,k,{a:"middle",w:1});
 Q("nsi",2,5,S(b),"Cet arbre binaire est-il un arbre binaire de recherche ?",["Non, car 12 est dans le sous-arbre gauche de 10","Oui, car chaque fils gauche est inférieur à son père","Non, car il n'est pas équilibré","Oui, car 20 est la plus grande clé"],"Toutes les clés du sous-arbre gauche de 10 doivent être inférieures à 10 ; or 12 s'y trouve. Vérifier chaque père et ses fils ne suffit pas.")})();
(function(){var b="",N={A:[50,50],B:[160,30],C:[270,60],D:[90,160],E:[220,160]};
 [["A","B",4],["A","D",2],["B","C",3],["B","D",5],["B","E",1],["C","E",6],["D","E",7]].forEach(function(e){var p=N[e[0]],q=N[e[1]];b+=L(p[0],p[1],q[0],q[1],K.t,1.6)+R((p[0]+q[0])/2-8,(p[1]+q[1])/2-8,16,16,"none",K.c,8,0)+T((p[0]+q[0])/2,(p[1]+q[1])/2+4,e[2],{a:"middle",c:K.a,w:1,s:10})});
 for(var k in N)b+=O(N[k][0],N[k][1],15,K.m,K.c,2)+T(N[k][0],N[k][1]+4,k,{a:"middle",w:1});
 Q("nsi",1,7,S(b),"Quel est le degré du sommet B dans ce graphe ?",["4","3","5","13"],"B est relié à A, C, D et E : son degré est 4 (13 est la somme des poids de ses arêtes).");
 Q("nsi",3,7,S(b),"Quelle est la longueur du plus court chemin de D à C (somme des poids) ?",["8","10","9","13"],"D → B → C coûte 5 + 3 = 8 ; D → A → B → C coûte 2 + 4 + 3 = 9 ; D → E → C coûte 7 + 6 = 13. Le minimum est 8.")})();
(function(){var b="",N={A:[60,50],B:[160,40],C:[260,60],D:[110,150],E:[230,150]};
 [["A","B"],["B","C"],["C","E"],["E","D"],["D","B"]].forEach(function(e){var p=N[e[0]],q=N[e[1]],a=Math.atan2(q[1]-p[1],q[0]-p[0]);b+=A(p[0]+16*Math.cos(a),p[1]+16*Math.sin(a),q[0]-17*Math.cos(a),q[1]-17*Math.sin(a),K.t,1.6)});
 for(var k in N)b+=O(N[k][0],N[k][1],15,K.m,K.c,2)+T(N[k][0],N[k][1]+4,k,{a:"middle",w:1});
 Q("nsi",2,7,S(b),"Ce graphe orienté contient-il un cycle ?",["Oui : B → C → E → D → B","Non, car A n'a aucun prédécesseur","Oui : A → B → A","Non, un graphe orienté n'a jamais de cycle"],"En suivant les flèches depuis B, on revient à B en passant par C, E et D.")})();
(function(){var b="",rows=[["nom","classe","note"],["Inès","T1","15"],["Léo","T2","11"],["Sami","T1","9"],["Zoé","T1","14"]];
 b+=T(10,20,"Table eleves",{c:K.t,s:10})+tab(rows,[90,70,60],10,42,26)+T(10,172,"SELECT nom FROM eleves",{c:K.m,s:10,w:1})+T(10,188,"WHERE classe = 'T1' AND note > 12;",{c:K.m,s:10,w:1});
 Q("nsi",2,3,S(b,200),"Que renvoie la requête écrite sous la table ?",["Inès et Zoé","Inès, Sami et Zoé","Inès, Léo et Zoé","Inès seulement"],"On garde les élèves de T1 (Inès, Sami, Zoé) dont la note dépasse 12 : Inès (15) et Zoé (14).")})();

/* ===================== BIOLOGIE-ÉCOLOGIE ===================== */
(function(){var b="";b+=BX(110,160,100,30,"Herbe, graines",K.o)+BX(20,95,90,30,"Criquet",K.m)+BX(210,95,90,30,"Mulot",K.m)+BX(20,25,90,30,"Grenouille",K.m)+BX(210,25,90,30,"Chouette",K.r);
 b+=A(140,158,80,127,K.t,1.4)+A(180,158,240,127,K.t,1.4)+A(65,93,65,57,K.t,1.4)+A(255,93,255,57,K.t,1.4)+A(112,40,208,40,K.t,1.4);
 Q("bio",1,0,S(b),"Dans ce réseau trophique, quel organisme est un consommateur primaire ?",["Le mulot","La grenouille","La chouette","L'herbe"],"Le mulot mange des végétaux (producteurs) : c'est un consommateur primaire. La grenouille, qui mange le criquet, est secondaire.")})();
(function(){var b="",lv=[["Producteurs","10 000 kJ",260],["Consommateurs I","1 000 kJ",190],["Consommateurs II","100 kJ",126]];
 lv.forEach(function(l,i){var y=150-i*45;b+=R(160-l[2]/2,y,l[2],40,K.m,i?"var(--prisoft)":"var(--ok)",4)+T(160,y+17,l[0],{a:"middle",w:1,s:10})+T(160,y+31,l[1],{a:"middle",s:10})});
 Q("bio",2,0,S(b),"Pyramide des énergies d'un écosystème. Quel est le rendement de transfert entre deux niveaux trophiques ?",["10 %","90 %","1 %","50 %"],"1 000 / 10 000 = 0,1 : seuls 10 % de l'énergie passent au niveau suivant, le reste est perdu (respiration, chaleur, déchets).")})();
(function(){var g=G({x:[0,10],y:[0,10],xl:"temps (années)",yl:"effectifs (u.a.)"});
 g.f(function(t){return 5+3.5*Math.sin(2*Math.PI*t/5)},0,10,K.o).f(function(t){return 3.5+2*Math.sin(2*Math.PI*(t-1.1)/5)},0,10,K.r,2,"5 3");
 g.add(T(g.X(1.25),g.Y(9.1),"lièvres",{a:"middle",c:K.o,w:1,s:10})+T(g.X(2.6),g.Y(6.3),"lynx",{a:"middle",c:K.r,w:1,s:10}));
 Q("bio",2,0,g.out(),"Évolution (allure) des populations de lièvres et de lynx. Comment expliquer le décalage des pics ?",["Le prédateur augmente après sa proie, puis la fait diminuer","Les lièvres mangent les lynx","Les deux populations sont indépendantes","Le climat fait varier les deux en même temps"],"Quand les proies abondent, les prédateurs se multiplient avec retard ; la prédation accrue fait chuter les proies, puis les prédateurs, faute de nourriture.")})();
(function(){var b="",hz=[["O","litière",18,"var(--ok)"],["A","horizon humifère",38,"var(--prisoft)"],["B","horizon d'accumulation",48,"var(--card)"],["C","roche altérée",40,"var(--line)"],["R","roche-mère",36,"var(--ko)"]],y=8;
 hz.forEach(function(h){b+=R(40,y,120,h[2],K.t,h[3],0,1)+T(28,y+h[2]/2+4,h[0],{a:"middle",w:1});y+=h[2]});
 Q("bio",1,4,S(b),"Profil de sol schématique. Où se trouve la matière organique la plus fraîche (feuilles mortes, débris) ?",["Dans l'horizon O, en surface","Dans l'horizon C","Dans la roche-mère R","Dans l'horizon B"],"La litière (horizon O) est en surface ; elle est décomposée par la faune et les micro-organismes, et l'humus se mélange aux minéraux dans l'horizon A.")})();

/* ===================== EPPCS ===================== */
(function(){var g=grid(G({x:[0,22],y:[40,200],xl:"temps (min)",yl:"FC (bpm)",p:32}),0,20,5,40,200,40);
 g.f(function(t){return t<3?62:t<15?62+98*(1-Math.exp(-(t-3)/1.2)):160-98*(1-Math.exp(-(t-15)/1.5))},0,22);ticks(g,[],[80,120,160,200]);[5,10,15,20].forEach(function(t){g.add(T(g.X(t),g.Y(40)+14,t,{a:"middle",c:K.t,s:9}))});
 g.add(T(g.X(9),g.Y(170),"effort",{a:"middle",c:K.t,s:10}));
 Q("eps",1,0,g.out(),"Fréquence cardiaque d'un élève avant, pendant et après un effort. Que traduit le plateau vers 160 bpm ?",["Un état stable : l'apport d'oxygène couvre les besoins","La fréquence cardiaque maximale de tout individu","Une fatigue extrême","Un arrêt de l'effort"],"Après une phase d'adaptation, la fréquence cardiaque se stabilise : c'est l'état stable d'un effort aérobie modéré. La FC de repos se lit avant l'effort, vers 60 bpm.")})();
(function(){var g=grid(G({x:[8,19],y:[0,10],xl:"vitesse (km/h)",yl:"lactate (mmol/L)",p:32}),8,18,2,0,10,2);
 g.f(function(v){return v<14?1.2+.05*(v-8):1.5+.45*Math.pow(v-14,1.7)},8,18.5);ticks(g,[],[2,4,6,8]);[10,12,14,16,18].forEach(function(v){g.add(T(g.X(v),g.Y(0)+14,v,{a:"middle",c:K.t,s:9}))});
 Q("eps",2,0,g.out(),"Concentration sanguine en lactate selon la vitesse de course. Vers quelle vitesse se situe le seuil lactique ?",["14 km/h","10 km/h","18 km/h","8 km/h"],"Jusqu'à 14 km/h, le lactate reste stable ; au-delà, il s'accumule rapidement : la production dépasse l'élimination.")})();

/* ===================== HGGSP ===================== */
(function(){var g=G({x:[.3,3.7],y:[0,1000],xl:"",yl:"Mds $"}),d=[["États-Unis",916],["Chine",296],["Russie",109]];
 d.forEach(function(p,i){bars(g,[[i+1,p[1]]],54);g.add(T(g.X(i+1),g.Y(0)+14,p[0],{a:"middle",s:10,w:1})+T(g.X(i+1),g.Y(p[1])-5,p[1],{a:"middle",s:10}))});g.add(T(g.X(3.6),g.Y(960),"Dépenses militaires 2023 (SIPRI, estimations)",{a:"end",c:K.t,s:9}));
 Q("hg",1,2,g.out(),"D'après ce graphique, combien de fois les dépenses militaires des États-Unis dépassent-elles celles de la Chine en 2023 ?",["Environ 3 fois","Environ 9 fois","Environ 1,5 fois","Environ 30 fois"],"916 / 296 ≈ 3,1. Les États-Unis restent de loin la première puissance militaire par les dépenses.")})();
(function(){var b="",xs=[46,96,132,262];
 b+=R(0,40,46,140,"none","var(--prisoft)",0,0)+T(23,115,"Terre",{a:"middle",w:1})+R(46,40,50,140,"none","var(--prisoft)",0,0);
 [[96,"12 milles"],[262,"200 milles"]].forEach(function(r){b+=L(r[0],35,r[0],176,K.m,1.4,"4 3")+T(r[0],190,r[1],{a:"middle",c:K.t,s:9})});
 b+=T(71,112,"1",{a:"middle",w:1,s:16,c:K.r})+T(180,112,"2",{a:"middle",w:1,s:16,c:K.r})+T(291,112,"3",{a:"middle",w:1,s:16,c:K.r});
 Q("hg",1,1,S(b),"Sur ce schéma des espaces maritimes, que désigne la zone 2 ?",["La zone économique exclusive (ZEE)","La mer territoriale","La haute mer","Les eaux intérieures"],"Au-delà de la mer territoriale (12 milles) et jusqu'à 200 milles des lignes de base, l'État côtier dispose de droits exclusifs sur les ressources : c'est la ZEE.")})();

/* ===================== ARTS ===================== */
(function(){var b='<rect x="10" y="10" width="300" height="180" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5"/>',vx=160,vy=90;
 [[10,10],[310,10],[10,190],[310,190],[10,60],[310,60],[10,140],[310,140]].forEach(function(p){b+=L(p[0],p[1],vx,vy,K.t,1,"3 3")});
 b+=P("M70 50L120 72L120 108L70 130Z",K.m,1.8,"var(--prisoft)")+P("M250 50L200 72L200 108L250 130Z",K.m,1.8,"var(--prisoft)")+R(140,78,40,24,K.m,"var(--prisoft)",0)+O(vx,vy,3.5,K.r,K.r);
 Q("art",1,6,S(b),"Les lignes de ce dessin convergent toutes vers un point unique au centre. Quel procédé est utilisé ?",["La perspective centrale (un point de fuite)","La perspective cavalière","La perspective atmosphérique","L'anamorphose"],"Les lignes fuyantes se rejoignent en un seul point de fuite situé sur la ligne d'horizon : c'est la perspective centrale (ou linéaire), théorisée à la Renaissance.")})();
(function(){var b='<rect x="40" y="10" width="240" height="180" fill="var(--card)" stroke="var(--ink)" stroke-width="2"/>';
 b+='<ellipse cx="160" cy="105" rx="78" ry="96" fill="var(--prisoft)" stroke="var(--mc)" stroke-width="2"/>'+O(132,90,9,K.i,null,2)+O(188,90,9,K.i,null,2)+P("M135 145Q160 160 185 145",K.i,2);
 Q("art",1,3,S(b),"Dans ce photogramme schématisé, le visage occupe presque tout le cadre. De quel type de plan s'agit-il ?",["Un gros plan","Un plan d'ensemble","Un plan américain","Un plan moyen"],"Le gros plan isole le visage et met l'accent sur les émotions du personnage.")})();
(function(){var b='<rect x="10" y="10" width="300" height="180" fill="var(--card)" stroke="var(--ink)" stroke-width="1.5"/>';
 b+=L(110,10,110,190,K.t,1,"4 3")+L(210,10,210,190,K.t,1,"4 3")+L(10,70,310,70,K.t,1,"4 3")+L(10,130,310,130,K.t,1,"4 3");
 b+=P("M10 150Q160 120 310 150L310 190L10 190Z",K.o,1.2,"var(--ok)")+'<path d="M206 70l4 -30l4 30z" fill="var(--mc)"/>'+R(201,70,18,60,K.m,"var(--prisoft)",2);
 Q("art",2,6,S(b),"Le phare est placé sur l'intersection de deux lignes qui divisent l'image en trois. Quelle règle de composition est appliquée ?",["La règle des tiers","La symétrie centrale","Le nombre d'or exact","La perspective inversée"],"La règle des tiers place les éléments forts sur les lignes ou intersections qui partagent l'image en tiers, pour une composition plus dynamique qu'un centrage.")})();
})();
