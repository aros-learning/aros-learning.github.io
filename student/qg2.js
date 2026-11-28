/* Questions avec document (2) : schémas et dessins */
(function(){
var F=window.FG,K=F.K,S=F.S,T=F.T,L=F.L,P=F.P,R=F.R,O=F.O,A=F.A,BX=F.BX,G=F.G,uid=100;
function Q(m,l,f,svg,q,o,e){QQ.push([m,l,q,o,e,f,svg])}
function MF(body,lab){var id="mg"+(++uid);return S('<defs><clipPath id="'+id+'"><circle cx="160" cy="100" r="92"/></clipPath></defs><circle cx="160" cy="100" r="93" fill="var(--card)" stroke="var(--ink)" stroke-width="3"/><g clip-path="url(#'+id+')">'+body+'</g>'+(lab?T(4,196,lab,{c:K.t,s:9}):""))}
function num(x,y,n){return O(x,y,9,K.r,"var(--card)",1.6)+T(x,y+4,n,{a:"middle",c:K.r,w:1,s:10})}

/* ===================== SVT ===================== */
(function(){var b="";
 b+=P("M160 190L160 120",K.o,4)+P("M160 120C110 120 70 90 60 40C100 60 130 80 160 110C190 80 220 60 260 40C250 90 210 120 160 120Z",K.r,1.6,"var(--ko)");
 b+=P("M150 118C140 90 145 70 152 50L168 50C175 70 180 90 170 118Z",K.m,1.6,"var(--ok)")+'<ellipse cx="160" cy="106" rx="13" ry="12" fill="var(--prisoft)" stroke="var(--mc)" stroke-width="1.6"/>';
 [[120,40],[200,40]].forEach(function(p){b+=L(p[0]+(p[0]<160?18:-18),112,p[0],p[1],K.a,2)+'<ellipse cx="'+p[0]+'" cy="'+(p[1]-6)+'" rx="6" ry="10" fill="var(--acc)"/>'});
 b+=A(260,110,175,106,K.t,1.4)+num(272,110,"1")+A(270,30,212,32,K.t,1.4)+num(282,30,"2")+A(40,120,108,92,K.t,1.4)+num(28,120,"3");
 var s=S(b);
 Q("svt",1,5,s,"Coupe schématique d'une fleur. Que désigne l'élément 2 ?",["Une étamine","Un pétale coloré","Le pistil, organe femelle","Un sépale protecteur"],"L'étamine est formée d'un filet et d'une anthère, où se forment les grains de pollen.");
 Q("svt",1,5,s,"Coupe schématique d'une fleur. Que désigne l'élément 1 ?",["L'ovaire","Une anthère chargée de pollen","Une glande à nectar","Le réceptacle du pollen"],"L'ovaire, à la base du pistil, contient les ovules ; après fécondation, il devient le fruit et les ovules deviennent les graines.")})();
(function(){var IM="var(--prisoft)",MX="var(--ok)",ST="var(--okb)",b='<ellipse cx="160" cy="100" rx="132" ry="72" fill="'+IM+'" stroke="'+ST+'" stroke-width="3"/><ellipse cx="160" cy="100" rx="120" ry="60" fill="'+MX+'" stroke="'+ST+'" stroke-width="2"/>';
 function ey(x,top){var e=60*Math.sqrt(1-Math.pow((x-160)/120,2));return top?100-e:100+e}
 function cr(x,top){var w=12,y1=ey(x,top),y2=ey(x+w,top),yb=top?Math.max(y1,y2)+40:Math.min(y1,y2)-40;
  return '<path d="M'+x+' '+y1.toFixed(1)+'L'+x+' '+yb.toFixed(1)+'A6 6 0 0 '+(top?0:1)+' '+(x+w)+' '+yb.toFixed(1)+'L'+(x+w)+' '+y2.toFixed(1)+'" fill="'+IM+'" stroke="'+ST+'" stroke-width="2"/>'+'<path d="M'+(x+1.3)+' '+(y1+(y2-y1)*.1).toFixed(1)+'L'+(x+w-1.3)+' '+(y1+(y2-y1)*.9).toFixed(1)+'" stroke="'+IM+'" stroke-width="3.5"/>'}
 [78,124,170,216].forEach(function(x){b+=cr(x,true)});[101,147,193,236].forEach(function(x){b+=cr(x,false)});
 Q("svt",1,7,S(b),"Cet organite, schématisé d'après une observation au microscope électronique, possède deux membranes, l'interne formant des replis. Lequel est-ce ?",["Une mitochondrie, siège de la respiration","Un chloroplaste, siège de la photosynthèse","Le noyau","Une vacuole"],"Les replis de la membrane interne (crêtes) caractérisent la mitochondrie, où se déroule la chaîne respiratoire qui produit l'ATP.")})();
(function(){var b='<ellipse cx="160" cy="100" rx="135" ry="72" fill="var(--ok)" stroke="var(--okb)" stroke-width="2.5"/>';
 [[90,85],[130,115],[170,80],[210,112],[245,88]].forEach(function(p){for(var k=0;k<4;k++)b+='<rect x="'+(p[0]-16)+'" y="'+(p[1]-12+k*7)+'" width="32" height="5" rx="2.5" fill="var(--okb)"/>'});
 b+=L(106,90,114,115,K.o,1.4)+L(146,115,154,85,K.o,1.4)+L(186,85,194,112,K.o,1.4)+L(226,112,229,90,K.o,1.4);
 Q("svt",1,5,S(b),"Cet organite végétal contient des empilements de saccules membranaires (thylakoïdes). De quoi s'agit-il ?",["Un chloroplaste","Une mitochondrie","Un ribosome","L'appareil de Golgi"],"Les thylakoïdes empilés, qui portent la chlorophylle, caractérisent le chloroplaste, lieu de la photosynthèse.")})();
(function(){var b="";
 b+=R(10,40,90,140,K.t,null,40)+P("M40 120C50 105 60 105 70 120",K.m,2)+R(220,60,90,90,K.i,"var(--card)",45);
 b+=A(70,112,235,92,K.m,2)+O(240,95,4,K.r,K.r)+A(255,115,72,160,K.a,2);
 b+=num(55,138,"1")+num(150,86,"2")+num(265,150,"3")+num(150,152,"4");
 var s=S(b);
 Q("svt",1,4,s,"Schéma de l'arc réflexe myotatique. Que désigne l'élément 3 ?",["La moelle épinière","Le fuseau neuromusculaire","Le motoneurone","Le muscle effecteur"],"Le centre nerveux du réflexe myotatique est la moelle épinière, où le neurone sensitif fait synapse avec le motoneurone.");
 Q("svt",2,4,s,"Dans cet arc réflexe, quel élément conduit le message nerveux de la moelle épinière vers le muscle ?",["L'élément 4, le motoneurone","L'élément 2, le neurone sensitif","L'élément 1, le récepteur","L'élément 3, le centre nerveux"],"Le motoneurone (4) part de la moelle épinière et commande la contraction du muscle. Le neurone sensitif (2) va dans l'autre sens.")})();
(function(){function sarc(y,w,lab){var cx=160,s=T(10,y+4,lab,{c:K.t,s:10})+L(cx-w,y-22,cx-w,y+22,K.i,3)+L(cx+w,y-22,cx+w,y+22,K.i,3);
  [-12,0,12].forEach(function(d){s+=L(cx-w,y+d-4,cx-w+70,y+d-4,K.a,2)+L(cx+w,y+d-4,cx+w-70,y+d-4,K.a,2)+L(cx-45,y+d+2,cx+45,y+d+2,K.m,4)});return s}
 var b=sarc(55,110,"Repos")+sarc(145,80,"Contracté")+T(270,190,"strie Z | actine | myosine",{a:"end",c:K.t,s:9});
 Q("svt",2,4,S(b),"Sarcomère au repos et contracté. Que se passe-t-il lors de la contraction ?",["Les filaments glissent, le sarcomère raccourcit","Les filaments d'actine et de myosine raccourcissent","La myosine disparaît","Les stries Z s'écartent"],"Les têtes de myosine tirent l'actine (en consommant de l'ATP) : les filaments glissent les uns sur les autres et les stries Z se rapprochent, sans que les filaments changent de longueur.")})();
(function(){var b="",c=["var(--prisoft)","var(--ok)","var(--ko)","var(--prisoft)"],lab=["1","2","3","4"];
 b+=P("M10 40L310 40L310 70L10 70Z",K.t,1,c[3])+P("M10 70L310 70L310 105L10 105Z",K.t,1,c[2])+P("M10 105L310 105L310 140L10 140Z",K.t,1,c[1])+P("M10 140L310 140L310 180L10 180Z",K.t,1,c[0]);
 b+=T(18,60,"4",{w:1})+T(18,92,"3",{w:1})+T(18,127,"2",{w:1})+T(18,165,"1",{w:1});
 b+=P("M210 180L230 40",K.r,2.2)+T(238,30,"faille",{c:K.r,s:10})+P("M90 180C100 140 95 100 105 40",K.a,6)+T(80,30,"filon",{c:K.a,s:10});
 Q("svt",2,2,S(b),"Les couches 1 à 4 sont recoupées par la faille, elle-même recoupée par le filon. Quelle est la chronologie ?",["Couches, puis faille, puis filon","Filon, puis faille, puis couches","Faille, puis couches, puis filon","Couches et filon en même temps, puis faille"],"Principe de recoupement : une structure qui en recoupe une autre lui est postérieure. Les couches existent avant la faille, qui existe avant le filon. Le filon ne semble pas recoupé par la faille.");
 })();
(function(){var b="",ly=[["2 (−150 Ma)",40,"var(--ko)"],["1 (−200 Ma)",70,"var(--ok)"],["3 (−100 Ma)",100,"var(--prisoft)"],["2 (−150 Ma)",130,"var(--ko)"],["1 (−200 Ma)",160,"var(--ok)"]];
 ly.forEach(function(l){b+=R(10,l[1],150,30,K.t,l[2],0,1)+T(168,l[1]+20,"couche "+l[0],{s:10})});
 b+=P("M4 99L166 99",K.r,2.5)+T(168,32,"contact anormal en rouge",{c:K.r,s:9});
 Q("svt",2,2,S(b),"Coupe dans une chaîne de montagnes : au-dessus du contact en rouge, des couches plus anciennes reposent sur des couches plus récentes. Qu'en déduire ?",["Un chevauchement (compression)","Un simple dépôt dans l'ordre normal","Un étirement de la croûte (faille normale)","Une érosion récente"],"Normalement les couches les plus récentes sont au-dessus. Une série ancienne posée sur une série plus récente indique un chevauchement, déformation due à la compression lors de la collision.")})();

/* ===================== PHYSIQUE-CHIMIE ===================== */
(function(){var b=P("M20 170L300 170L300 60Z",K.t,1.6,"var(--prisoft)"),cx=185,cy=124;
 b+='<g transform="rotate(-21.4 '+cx+' '+cy+')"><rect x="'+(cx-22)+'" y="'+(cy-20)+'" width="44" height="30" fill="var(--card)" stroke="var(--mc)" stroke-width="2"/></g>';
 b+=A(cx,cy-5,cx,cy+60,K.r,2.2)+T(cx+6,cy+56,"P",{c:K.r,w:1})+A(cx,cy-5,cx-22,cy-61,K.a,2.2)+T(cx-30,cy-60,"R",{c:K.a,w:1});
 Q("pc",1,0,S(b),"Un solide glisse sans frottement sur un plan incliné. Quelle est la direction de la réaction R du support ?",["Perpendiculaire au plan incliné","Verticale vers le haut","Parallèle au plan, vers le haut","Parallèle au plan, vers le bas"],"Sans frottement, la réaction du support est perpendiculaire à la surface de contact. Elle ne compense donc pas entièrement le poids P, d'où le mouvement.")})();
(function(){var b="";
 b+=P("M60 40L60 160L260 160L260 40L60 40",K.i,1.6);
 b+=L(50,92,70,92,K.i,2.5)+L(44,108,76,108,K.i,1.5)+T(36,104,"E",{a:"end",w:1});
 b+=R(140,30,40,20,K.i,"var(--card)",0,1.6)+T(160,24,"R",{a:"middle",w:1});
 b+=R(250,90,20,24,"none","var(--card)",0,0)+L(244,98,276,98,K.i,2.5)+L(244,106,276,106,K.i,2.5)+T(284,106,"?",{c:K.r,w:1,s:14});
 b+=O(160,160,9,K.i,"var(--card)")+P("M154 166L166 154",K.i,1.4)+T(160,184,"K",{a:"middle",w:1});
 Q("pc",1,5,S(b),"Dans ce circuit, quel dipôle est représenté par le symbole marqué « ? » ?",["Un condensateur","Une bobine d'induction","Une résistance variable","Une pile"],"Deux plaques parallèles en regard : c'est le symbole du condensateur. Avec la résistance R, il forme un circuit RC.")})();
(function(){function mol(o){var b="";b+=P(o.d,K.i,2);(o.t||[]).forEach(function(t){b+='<rect x="'+(t[0]-8)+'" y="'+(t[1]-9)+'" width="'+(t[2].length*8+8)+'" height="18" fill="var(--card)"/>'+T(t[0],t[1]+5,t[2],{c:K.r,w:1,s:13})});return S(b,150)}
 var ester=mol({d:"M40 100L90 70L140 100L190 70L240 100M137 96L137 50M143 96L143 50",t:[[134,40,"O"],[184,74,"O"]]});
 var acide=mol({d:"M60 100L110 70L160 100L210 70M157 96L157 50M163 96L163 50",t:[[154,40,"O"],[206,74,"OH"]]});
 Q("pc",2,6,ester,"Quel groupe caractéristique contient cette molécule (formule topologique) ?",["Ester","Carboxyle (acide)","Hydroxyle (alcool)","Cétone"],"Un atome de carbone lié à un O par une double liaison et à un O lui-même lié à une chaîne carbonée : c'est le groupe ester, –COO–.");
 Q("pc",1,6,acide,"Quel groupe caractéristique contient cette molécule (formule topologique) ?",["Carboxyle","Ester méthylique","Hydroxyle seul : c'est un alcool","Aldéhyde"],"Un carbone porteur d'une double liaison C=O et d'un groupe OH forme le groupe carboxyle –COOH, ici dans l'acide propanoïque.")})();
(function(){var b=O(160,100,70,K.t,null,1.4)+O(160,100,20,K.m,"var(--prisoft)",2)+T(160,104,"Terre",{a:"middle",s:10,w:1}),a=-Math.PI/4,x=160+70*Math.cos(a),y=100+70*Math.sin(a);
 b+=O(x,y,6,K.i,K.i)+A(x,y,x+45*Math.cos(a+Math.PI/2),y+45*Math.sin(a+Math.PI/2),K.a,2.2)+T(x+30,y+50,"v",{c:K.a,w:1})+A(x,y,x-38*Math.cos(a),y-38*Math.sin(a),K.r,2.2)+T(x-36,y+10,"a",{c:K.r,w:1});
 Q("pc",2,7,S(b),"Satellite en orbite circulaire uniforme. Comment est orienté son vecteur accélération a ?",["Vers le centre de la Terre","Dans le sens du vecteur vitesse","Il est nul, car la vitesse est constante","Vers l'extérieur de l'orbite"],"En mouvement circulaire uniforme, la valeur de la vitesse est constante mais sa direction change : l'accélération, de valeur v²/r, est dirigée vers le centre.")})();
(function(){var b="";
 b+=P("M20 90L20 175L120 175L120 90",K.i,1.6)+P("M200 90L200 175L300 175L300 90",K.i,1.6)+R(21,115,98,59,"none","var(--prisoft)",0,0)+R(201,115,98,59,"none","var(--prisoft)",0,0);
 b+=R(55,60,14,95,K.t,"var(--line)",2)+R(250,60,14,95,K.a,"var(--acc)",2)+T(62,170,"Zn²⁺",{a:"middle",s:10})+T(257,170,"Cu²⁺",{a:"middle",s:10})+T(30,85,"Zn",{w:1})+T(272,85,"Cu",{w:1});
 b+=P("M95 135L95 70L225 70L225 135",K.t,8)+P("M95 135L95 70L225 70L225 135",K.c,4)+P("M62 60L62 20L257 20L257 60",K.i,1.5)+O(160,20,11,K.i,K.c)+T(160,24,"A",{a:"middle",w:1})+A(90,12,135,12,K.m,1.6)+T(112,8,"e⁻",{c:K.m,s:10});
 Q("pc",2,9,S(b),"Dans cette pile, les électrons circulent du zinc vers le cuivre dans le circuit extérieur. Quelle électrode est le pôle négatif ?",["Le zinc, siège d'une oxydation","Le cuivre, siège d'une réduction","Le zinc, siège d'une réduction","Le pont salin"],"Les électrons quittent la pile par le pôle négatif : l'électrode de zinc, où Zn s'oxyde en Zn²⁺ en libérant des électrons.")})();

/* ===================== SES ===================== */
(function(){var b=BX(10,80,100,40,"Ménages",K.m)+BX(210,80,100,40,"Entreprises",K.a);
 b+=P("M210 90C170 40 150 40 110 90",K.t,1.6)+A(115,85,110,90,K.t,1.6)+T(160,44,"? (contre le travail)",{a:"middle",c:K.r,w:1,s:10});
 b+=P("M110 110C150 160 170 160 210 110",K.t,1.6)+A(205,115,210,110,K.t,1.6)+T(160,168,"consommation",{a:"middle",c:K.t,s:10});
 Q("ses",1,8,S(b,190),"Circuit économique simplifié. Quel flux monétaire va des entreprises vers les ménages en échange de leur travail ?",["Les salaires","Les impôts","La consommation","L'épargne"],"Les ménages fournissent leur travail aux entreprises, qui leur versent des salaires ; avec ce revenu, les ménages consomment les biens produits.")})();
(function(){var g=G({x:[2000,2024],y:[0,12],xl:"année",yl:"taux de chômage (%)",p:30}),d=[[2000,8.5],[2002,7.8],[2004,8.5],[2006,8.4],[2008,7.1],[2010,8.9],[2012,9.4],[2014,10.3],[2016,10.1],[2018,9.0],[2020,8.0],[2022,7.3],[2024,7.4]],s="";
 d.forEach(function(p,i){s+=(i?"L":"M")+g.X(p[0])+" "+g.Y(p[1])});g.add(P(s,K.m,2.2));[2000,2008,2016,2024].forEach(function(t){g.add(T(g.X(t),g.Y(0)+14,t,{a:"middle",c:K.t,s:9}))});
 [4,8,12].forEach(function(y){g.add(T(g.X(2000)-5,g.Y(y)+3,y,{a:"end",c:K.t,s:9})+L(g.X(2000),g.Y(y),g.X(2024),g.Y(y),K.l,.6))});g.add(T(g.X(2023.8),g.Y(11.5),"Allure, données arrondies",{a:"end",c:K.t,s:9}));
 Q("ses",2,2,g.out(),"Évolution du taux de chômage (allure). Comment interpréter la hausse de 2008 à 2015 ?",["Surtout un chômage conjoncturel","Uniquement une hausse de la population active","Une baisse de l'emploi public seulement","Un chômage purement structurel apparu brusquement"],"La hausse suit la crise financière de 2008 puis la crise des dettes souveraines : la demande globale insuffisante a fait reculer l'emploi, d'où un chômage conjoncturel.")})();

/* ===================== SCIENCES DE L'INGÉNIEUR ===================== */
(function(){var b="",bl=["Alimenter","Distribuer","?","Transmettre"];
 bl.forEach(function(s,i){b+=BX(4+i*78,80,70,34,s,s==="?"?K.r:K.a);if(i)b+=A(4+i*78-8,97,4+i*78,97,K.t,1.2)});
 b+=T(160,60,"Chaîne de puissance",{a:"middle",c:K.t})+T(160,150,"→ effecteur",{a:"middle",c:K.t,s:10});
 Q("si",1,0,S(b,170),"Quelle fonction manque dans cette chaîne de puissance ?",["Convertir","Acquérir","Traiter","Communiquer"],"La chaîne de puissance enchaîne alimenter, distribuer, convertir (par exemple un moteur) et transmettre. Acquérir, traiter et communiquer relèvent de la chaîne d'information.")})();
(function(){function gear(cx,cy,r,n,c){var d="";for(var k=0;k<n*2;k++){var a=k*Math.PI/n,rr=k%2?r:r+6;d+=(k?"L":"M")+(cx+rr*Math.cos(a)).toFixed(1)+" "+(cy+rr*Math.sin(a)).toFixed(1)}return P(d+"Z",c,1.6,"var(--prisoft)")+O(cx,cy,4,c,c)}
 var b=gear(95,100,30,10,K.m)+gear(201,100,70,30,K.a)+T(95,165,"Z₁ = 20 dents",{a:"middle",s:10,w:1})+T(201,190,"Z₂ = 60 dents",{a:"middle",s:10,w:1})+T(95,40,"moteur : 1 500 tr/min",{a:"middle",c:K.m,s:10});
 Q("si",2,7,S(b),"La roue motrice (20 dents) tourne à 1 500 tr/min et entraîne une roue de 60 dents. À quelle vitesse tourne la roue de sortie ?",["500 tr/min","4 500 tr/min","1 500 tr/min","3 000 tr/min"],"Rapport de transmission : Z₁/Z₂ = 20/60 = 1/3. La roue de sortie tourne trois fois moins vite : 1 500 / 3 = 500 tr/min (et son couple est multiplié, aux pertes près).")})();
(function(){var b=L(40,120,280,120,K.i,4)+P("M40 120L30 140L50 140Z",K.i,1.6,"var(--line)")+T(40,160,"O (axe)",{a:"middle",s:10});
 b+=A(200,120,200,180,K.r,2.4)+T(208,176,"F = 50 N",{c:K.r,w:1})+A(40,95,200,95,K.t,1.2)+A(200,95,40,95,K.t,1.2)+T(120,88,"d = 0,4 m",{a:"middle",c:K.t,w:1});
 Q("si",2,1,S(b),"Quel est le moment de la force F par rapport à l'axe O ?",["20 N·m","125 N·m","50,4 N·m","200 N·m"],"Le moment vaut F × d, avec d la distance de l'axe à la droite d'action de la force (ici perpendiculaire au bras) : 50 × 0,4 = 20 N·m.")})();
(function(){var b="";function bon(x,y){return O(x,y-26,8,K.i,null,1.6)+L(x,y-18,x,y+4,K.i,1.6)+L(x-12,y-10,x+12,y-10,K.i,1.6)+L(x,y+4,x-10,y+20,K.i,1.6)+L(x,y+4,x+10,y+20,K.i,1.6)}
 b+=R(100,20,200,160,K.t,null,4)+T(200,38,"Portail automatique",{a:"middle",w:1,s:10})+bon(45,110)+T(45,148,"Utilisateur",{a:"middle",s:10});
 b+='<ellipse cx="200" cy="80" rx="70" ry="20" fill="var(--card)" stroke="var(--mc)" stroke-width="1.6"/>'+T(200,84,"Ouvrir le portail",{a:"middle",s:10})+'<ellipse cx="200" cy="140" rx="70" ry="20" fill="var(--card)" stroke="var(--mc)" stroke-width="1.6"/>'+T(200,144,"Fermer le portail",{a:"middle",s:10});
 b+=L(58,100,130,82,K.t,1.2)+L(58,110,130,138,K.t,1.2);
 Q("si",1,0,S(b),"Quel diagramme SysML est représenté ici ?",["Un diagramme des cas d'utilisation","Un diagramme de séquence","Un diagramme d'états-transitions","Un diagramme de blocs internes"],"Un acteur (bonhomme) relié à des services rendus par le système (ellipses) : c'est le diagramme des cas d'utilisation.")})();

/* ===================== NSI ===================== */
(function(){var b="",v=["12","7","3","9"];v.forEach(function(s,i){b+=BX(120,40+i*32,80,28,s,i?K.m:K.a)});b+=T(210,58,"← sommet",{c:K.a,s:10})+T(160,190,"Pile p",{a:"middle",c:K.t,s:10});
 Q("nsi",1,0,S(b),"On exécute depiler(p) sur cette pile. Quelle valeur est renvoyée ?",["12","9, la base de la pile","3","7"],"Une pile suit le principe LIFO : on retire l'élément du sommet, ici 12, le dernier empilé.")})();
(function(){var b="",v=["5","8","2","6"];v.forEach(function(s,i){b+=BX(40+i*62,80,56,34,s,K.m)});
 b+=A(20,97,36,97,K.a,1.6)+T(14,130,"tête",{c:K.a,s:10})+A(300,97,290,97,K.t,1.6)+T(300,130,"queue",{a:"end",c:K.t,s:10})+T(160,60,"File f (on défile en tête)",{a:"middle",c:K.t,s:10});
 Q("nsi",1,0,S(b,160),"On exécute defiler(f) sur cette file. Quelle valeur est renvoyée ?",["5","6","8","2"],"Une file suit le principe FIFO : on retire l'élément en tête, ici 5, le premier enfilé.")})();
(function(){var b="",N={A:[40,100],R1:[110,50],R2:[110,150],R3:[200,50],R4:[200,150],B:[280,100]};
 [["A","R1"],["A","R2"],["R1","R3"],["R2","R4"],["R3","R4"],["R3","B"],["R1","R4"]].forEach(function(e){b+=L(N[e[0]][0],N[e[0]][1],N[e[1]][0],N[e[1]][1],K.t,1.6)});
 for(var k in N)b+=(k.length>1?R(N[k][0]-18,N[k][1]-13,36,26,K.a,"var(--card)",6):O(N[k][0],N[k][1],15,K.m,"var(--card)",2))+T(N[k][0],N[k][1]+4,k,{a:"middle",w:1,s:10});
 Q("nsi",2,4,S(b),"Le protocole RIP choisit la route qui traverse le moins de routeurs. Quelle route prend un paquet de A vers B ?",["A → R1 → R3 → B","A → R2 → R4 → R3 → B","A → R1 → R4 → R3 → B","A → R2 → R4 → B"],"A → R1 → R3 → B ne traverse que deux routeurs. A → R2 → R4 → B est impossible : R4 n'est pas relié à B.")})();
(function(){var b="",N={a:[160,25],b:[90,75],c:[230,75],d:[50,125],e:[130,125],f:[200,125],g:[270,125],h:[110,175]};
 [["a","b"],["a","c"],["b","d"],["b","e"],["c","f"],["c","g"],["e","h"]].forEach(function(e){b+=L(N[e[0]][0],N[e[0]][1],N[e[1]][0],N[e[1]][1],K.t,1.4)});for(var k in N)b+=O(N[k][0],N[k][1],13,K.m,K.c,2)+T(N[k][0],N[k][1]+4,k,{a:"middle",w:1});
 Q("nsi",1,5,S(b),"Combien de feuilles possède cet arbre binaire ?",["4","3","5","8"],"Les feuilles sont les nœuds sans enfant : d, f, g et h. Le nœud e a un enfant (h), ce n'est donc pas une feuille.")})();

/* ===================== BIOLOGIE-ÉCOLOGIE ===================== */
(function(){var b=R(0,0,320,80,"none","var(--prisoft)",0,0)+L(0,80,320,80,K.o,2)+T(10,20,"Air : 78 % de N₂",{c:K.t,s:10});
 b+=P("M160 80L160 60M160 60C140 40 130 30 120 20M160 60C180 40 190 30 200 20",K.o,2.5);
 b+=P("M160 80L160 180M160 110L110 140M160 130L215 160M160 150L130 185",K.o,2);
 [[120,135],[110,140],[205,155],[218,162],[160,165],[134,180]].forEach(function(p){b+=O(p[0],p[1],6,K.r,"var(--ko)",1.4)});
 b+=A(250,120,222,158,K.r,1.6)+T(254,116,"nodosités",{c:K.r,w:1,s:10})+T(186,192,"Racines d'une légumineuse",{c:K.t,s:9});
 Q("bio",2,1,S(b),"Les racines de cette légumineuse (pois, trèfle…) portent des nodosités. Quel est leur rôle ?",["Abriter des bactéries fixatrices d'azote","Stocker l'eau en période sèche","Absorber le phosphore du sol","Réaliser la photosynthèse"],"Dans les nodosités, des bactéries (Rhizobium) transforment le diazote de l'air en azote assimilable par la plante. C'est pourquoi les légumineuses enrichissent le sol en azote.")})();
(function(){var b=R(10,10,300,180,K.o,"var(--ok)",4);for(var i=0;i<26;i++){var x=20+(i*67)%280,y=20+(i*43)%160;b+=P("M"+x+" "+(y+8)+"l4 -10l4 10",K.o,1.4)}
 b+=R(120,60,80,80,K.r,null,0,3)+T(160,155,"1 m × 1 m",{a:"middle",c:K.r,w:1,s:10});
 Q("bio",1,6,S(b),"Pour estimer la densité des plantes d'une prairie, on compte les individus dans ce cadre posé au hasard, plusieurs fois. Comment s'appelle cette méthode ?",["Les quadrats","La capture-marquage-recapture","Le transect lumineux","Le piégeage Barber"],"Le quadrat est une surface délimitée où l'on compte les espèces ; en répétant les mesures, on estime la densité ou la diversité de la parcelle.")})();
(function(){var b="",lv=[["Plancton","0,04 µg/kg",260,"var(--ok)"],["Petits poissons","0,5 µg/kg",200,"var(--prisoft)"],["Thon","5 µg/kg",140,"var(--prisoft)"],["Orque","50 µg/kg",80,"var(--ko)"]];
 lv.forEach(function(l,i){var y=150-i*40;b+=R(160-l[2]/2,y,l[2],34,K.m,l[3],4)+T(160,y+15,l[0],{a:"middle",w:1,s:10})+T(160,y+28,l[1],{a:"middle",s:9})});
 b+=T(160,196,"Concentration d'un polluant persistant (données fictives)",{a:"middle",c:K.t,s:9});
 Q("bio",2,0,S(b,200),"Concentration d'un polluant le long d'une chaîne alimentaire marine. Quel phénomène est mis en évidence ?",["La bioamplification","La dilution du polluant chez les prédateurs","La photosynthèse du polluant","La biodégradation complète du polluant"],"Un polluant peu dégradable et stocké dans les graisses se concentre à chaque niveau trophique : les superprédateurs sont les plus contaminés.")})();
(function(){var b=R(10,30,300,140,K.o,"var(--ok)",2)+T(160,195,"Parcelles cultivées bordées de haies",{a:"middle",c:K.t,s:9});
 b+=L(10,100,310,100,K.o,1)+L(160,30,160,170,K.o,1);
 [[10,30,310,30],[10,170,310,170],[10,30,10,170],[310,30,310,170],[160,30,160,170]].forEach(function(l){var n=Math.round(Math.hypot(l[2]-l[0],l[3]-l[1])/14);for(var k=0;k<=n;k++){var x=l[0]+(l[2]-l[0])*k/n,y=l[1]+(l[3]-l[1])*k/n;b+=O(x,y,6,K.o,"var(--okb)",1)}});
 Q("bio",1,3,S(b),"En agroécologie, quel service rendent ces haies autour des parcelles ?",["Abri pour les auxiliaires, frein à l'érosion","Elles augmentent l'usage de pesticides","Elles remplacent la rotation des cultures","Elles assèchent les sols"],"Les haies offrent refuge à des prédateurs des ravageurs (oiseaux, insectes auxiliaires), freinent le vent et le ruissellement, et favorisent la biodiversité.")})();

/* ===================== EPPCS ===================== */
(function(){var b="";
 b+=P("M88 40C70 80 72 120 90 156",K.m,9)+T(20,96,"triceps",{c:K.m,w:1,s:10});
 b+=P("M112 40C140 80 142 120 132 150",K.r,10)+T(150,96,"biceps",{c:K.r,w:1,s:10});
 b+=L(100,30,100,152,K.i,6)+L(100,152,262,152,K.i,6)+O(100,30,8,K.i,"var(--card)",2)+O(100,152,8,K.i,"var(--card)",2)+T(86,176,"coude",{a:"middle",c:K.t,s:10});
 b+=O(272,150,13,K.a,"var(--acc)")+T(272,182,"charge",{a:"middle",c:K.a,s:10})+P("M240 132C250 110 250 95 240 78",K.t,1.4)+A(243,86,240,78,K.t,1.4)+T(254,84,"flexion",{c:K.t,s:10});
 Q("eps",1,5,S(b),"Lors de cette flexion du coude, quel muscle est l'agoniste ?",["Le biceps, qui se contracte","Le triceps, qui se contracte","Le triceps, qui se relâche","Aucun : l'os bouge seul"],"Le biceps, agoniste, se contracte et raccourcit pour fléchir le coude ; le triceps, antagoniste, se relâche et s'allonge.");
 Q("eps",3,5,S(b),"Dans cette flexion, l'insertion du biceps est entre l'articulation du coude et la charge. Quel type de levier est-ce ?",["Un levier interpuissant","Un levier inter-appui","Un levier inter-résistant","Aucun levier"],"L'appui (le coude) est à une extrémité, la résistance (la charge) à l'autre et la force motrice (biceps) entre les deux : levier interpuissant, qui favorise la vitesse plus que la force.")})();

/* ===================== HGGSP ===================== */
(function(){var b=O(160,100,22,K.m,"var(--prisoft)",2)+T(160,104,"Terre",{a:"middle",s:10,w:1})+O(160,100,32,K.a,null,1.4,"3 2")+O(160,100,88,K.r,null,1.6);
 b+=T(196,74,"orbite basse : ISS",{c:K.a,s:9})+T(316,16,"orbite géostationnaire",{a:"end",c:K.r,s:10,w:1})+T(160,196,"Échelle non respectée",{a:"middle",c:K.t,s:9});
 Q("hg",1,1,S(b,200),"À quelle altitude environ se trouvent les satellites géostationnaires, qui restent au-dessus d'un même point de l'équateur ?",["36 000 km","400 km","384 000 km","3 600 km"],"L'orbite géostationnaire est à environ 36 000 km d'altitude. L'ISS orbite vers 400 km ; 384 000 km est la distance Terre-Lune.")})();
(function(){var b="",ev=[[1990,"Loi Gayssot"],[2001,"Loi Taubira"],[2005,"Loi du 23 février"]],x=function(y){return 40+(y-1985)*12};
 b+=A(20,100,305,100,K.t,1.6);for(var y=1985;y<=2005;y+=5)b+=L(x(y),96,x(y),104,K.t,1)+T(x(y),122,y,{a:"middle",c:K.t,s:9});
 ev.forEach(function(e,i){var X=x(e[0]);b+=O(X,100,5,K.m,K.m)+L(X,95,X,70-i*16,K.m,1)+T(X,64-i*16,e[1],{a:"middle",w:1,s:10})});
 Q("hg",2,3,S(b,150),"Sur cette frise des « lois mémorielles », laquelle reconnaît en 2001 la traite et l'esclavage comme crimes contre l'humanité ?",["La loi Taubira","La loi Gayssot","La loi du 23 février 2005","La loi Veil"],"La loi Taubira (21 mai 2001) reconnaît la traite négrière et l'esclavage comme crimes contre l'humanité. La loi Gayssot (1990) réprime le négationnisme.")})();
(function(){var b=R(10,20,300,150,"none","var(--prisoft)",6,0);
 b+=P("M70 140C60 110 90 80 120 70C150 60 170 70 175 95C180 120 200 140 230 150",K.m,2.4,null,"6 4")+T(150,160,"via Suez : ≈ 21 000 km",{a:"middle",c:K.m,s:10,w:1});
 b+=P("M70 140C90 60 150 30 230 150",K.r,2.4)+T(130,40,"route du Nord-Est : ≈ 13 000 km",{a:"middle",c:K.r,s:10,w:1});
 b+=O(70,140,5,K.i,K.i)+T(64,158,"Rotterdam",{a:"end",s:9})+O(230,150,5,K.i,K.i)+T(240,150,"Yokohama",{s:9})+T(160,192,"Schéma simplifié",{a:"middle",c:K.t,s:9});
 Q("hg",2,1,S(b),"D'après ce schéma, quel est l'intérêt de la route maritime du Nord-Est, ouverte par la fonte de la banquise ?",["Raccourcir le trajet d'environ 40 %","Éviter tout passage par les eaux russes","Allonger le trajet pour plus de sécurité","Relier directement l'Atlantique au Pacifique par l'équateur"],"(21 000 − 13 000) / 21 000 ≈ 38 %. La route longe la Sibérie, dans des eaux que la Russie contrôle en partie, ce qui en fait un enjeu géopolitique.")})();

/* ===================== ARTS ===================== */
(function(){var b=L(10,180,310,180,K.t,1.4)+O(220,90,10,K.i,null,1.8)+L(220,100,220,150,K.i,1.8)+L(220,150,205,180,K.i,1.8)+L(220,150,235,180,K.i,1.8)+L(200,118,240,118,K.i,1.8);
 b+=R(40,150,34,22,K.m,"var(--prisoft)",3)+P("M74 156L90 150L90 172L74 166Z",K.m,1.6,"var(--prisoft)")+L(90,160,210,90,K.a,1.4,"5 4")+T(60,196,"caméra",{a:"middle",c:K.t,s:9});
 Q("art",1,3,S(b),"La caméra, placée au sol, filme le personnage de bas en haut. Comment s'appelle ce cadrage ?",["Une contre-plongée","Une plongée","Un plan frontal","Un travelling avant"],"En contre-plongée, la caméra est sous le sujet : celui-ci paraît grand, puissant ou menaçant. La plongée fait l'inverse.")})();
(function(){var b="";for(var i=0;i<5;i++)b+=L(20,60+i*12,300,60+i*12,K.i,1);
 function note(x,y,fill,stem){return '<ellipse cx="'+x+'" cy="'+y+'" rx="8" ry="6" transform="rotate(-20 '+x+' '+y+')" fill="'+(fill?"var(--ink)":"var(--card)")+'" stroke="var(--ink)" stroke-width="2"/>'+(stem?L(x+7,y-2,x+7,y-40,K.i,1.8):"")}
 b+=note(70,96,false,false)+note(140,96,false,true)+O(140,90,22,K.r,null,2)+note(210,96,true,true)+note(270,96,true,true)+T(160,160,"ronde · blanche · noire",{a:"middle",c:K.t,s:10});
 Q("art",1,4,S(b,180),"Combien de noires vaut la note entourée ?",["2 (c'est une blanche)","4 (c'est une ronde)","1 (c'est une noire)","1/2 (c'est une croche)"],"La blanche (tête vide avec une hampe) vaut deux noires ; la ronde (tête vide sans hampe) en vaut quatre.")})();
(function(){var b="",cols=[["Rouge","#D7263D"],["Orange","#F28C28"],["Jaune","#F2D024"],["Vert","#3FA34D"],["Bleu","#2E64B5"],["Violet","#7B3FA0"]];
 cols.forEach(function(c,i){var a0=(i*60-90)*Math.PI/180,a1=((i+1)*60-90)*Math.PI/180,r=70,cx=160,cy=100;
  b+='<path d="M'+cx+' '+cy+'L'+(cx+r*Math.cos(a0)).toFixed(1)+' '+(cy+r*Math.sin(a0)).toFixed(1)+'A'+r+' '+r+' 0 0 1 '+(cx+r*Math.cos(a1)).toFixed(1)+' '+(cy+r*Math.sin(a1)).toFixed(1)+'Z" fill="'+c[1]+'" stroke="var(--card)" stroke-width="2"/>';
  var am=(a0+a1)/2;b+=T(cx+94*Math.cos(am),cy+94*Math.sin(am)+4,c[0],{a:"middle",s:10,w:1})});
 Q("art",1,6,S(b),"Sur ce cercle chromatique, quelle couleur est complémentaire du rouge ?",["Le vert","L'orange","Le violet","Le jaune"],"Les couleurs complémentaires sont diamétralement opposées sur le cercle : le vert est en face du rouge. Juxtaposées, elles se renforcent mutuellement.")})();

/* ===================== MATHÉMATIQUES ===================== */
(function(){var p={A:[60,160],B:[190,160],C:[250,120],D:[120,120],E:[60,50],F:[190,50],G:[250,10],H:[120,10]},b="";
 [["A","B"],["B","C"],["A","E"],["B","F"],["C","G"],["E","F"],["F","G"],["G","H"],["H","E"]].forEach(function(e){b+=L(p[e[0]][0],p[e[0]][1],p[e[1]][0],p[e[1]][1],K.i,1.6)});
 [["A","D"],["D","C"],["D","H"]].forEach(function(e){b+=L(p[e[0]][0],p[e[0]][1],p[e[1]][0],p[e[1]][1],K.t,1.2,"4 3")});
 for(var k in p)b+=T(p[k][0]+(p[k][0]>150?8:-8),p[k][1]+(p[k][1]>100?14:-2),k,{a:p[k][0]>150?"start":"end",w:1});
 var s=S(b,185);
 Q("mat",2,6,s,"Dans le cube ABCDEFGH, quelle est la position relative des droites (AB) et (CG) ?",["Non coplanaires","Parallèles","Sécantes en B, sommet du cube","Confondues"],"(AB) est dans la face du bas et (CG) est une arête verticale qui ne passe pas par B : elles ne se coupent pas et ne sont pas parallèles, donc elles ne sont pas dans un même plan.");
 Q("mat",1,6,s,"Dans le cube ABCDEFGH, quelle est la position relative des droites (AB) et (HG) ?",["Elles sont parallèles","Elles sont sécantes","Elles sont non coplanaires","Elles sont perpendiculaires"],"(AB) et (HG) sont deux arêtes opposées de même direction : elles sont parallèles (et coplanaires, dans le plan ABGH).")})();
(function(){var b="",d=[[25,"var(--mc)","Transports"],[50,"var(--acc)","Logement"],[25,"var(--okb)","Loisirs"]],a=-90;
 d.forEach(function(s){var a0=a*Math.PI/180,a1=(a+s[0]*3.6)*Math.PI/180,r=70,cx=120,cy=100;b+='<path d="M'+cx+' '+cy+'L'+(cx+r*Math.cos(a0)).toFixed(1)+' '+(cy+r*Math.sin(a0)).toFixed(1)+'A'+r+' '+r+' 0 '+(s[0]>50?1:0)+' 1 '+(cx+r*Math.cos(a1)).toFixed(1)+' '+(cy+r*Math.sin(a1)).toFixed(1)+'Z" fill="'+s[1]+'" stroke="var(--card)" stroke-width="2"/>';a+=s[0]*3.6});
 b+=R(210,50,12,12,"none","var(--mc)",2,0)+T(228,60,"Transports",{s:10})+R(210,80,12,12,"none","var(--acc)",2,0)+T(228,90,"Logement",{s:10})+R(210,110,12,12,"none","var(--okb)",2,0)+T(228,120,"Loisirs",{s:10})+T(210,150,"Budget mensuel :",{s:10,w:1})+T(210,165,"1 600 €",{s:10,w:1});
 Q("ma1",1,1,S(b),"Le secteur « Transports » occupe un quart du disque. Quel montant représente-t-il ?",["400 €","250 €","800 €","160 €"],"Un quart correspond à 25 % (un angle de 90°) : 0,25 × 1 600 = 400 €.")})();
})();
