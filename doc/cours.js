window.COURS_SRC=window.COURS_SRC||{};
COURS_SRC.bc=`
# Les acides aminés {bc-aa}
## Structure générale {bc-aa-struct}
Les acides aminés (AA) sont les briques des protéines. Il en existe 20 dits « standards », codés par le code génétique.

Tous ont la même structure de base, organisée autour d'un carbone central appelé **carbone α** (alpha). Ce carbone porte quatre groupes :
- un groupe **amine** –NH₂ (basique) ;
- un groupe **carboxyle** –COOH (acide) ;
- un atome d'**hydrogène** ;
- une **chaîne latérale R**, différente pour chaque acide aminé.
@aa
C'est la chaîne latérale R qui donne à chaque acide aminé ses propriétés : taille, charge, polarité.

On classe les acides aminés selon leur chaîne latérale :
- **apolaires (hydrophobes)** : glycine, alanine, valine, leucine, isoleucine, méthionine, proline, phénylalanine, tryptophane ;
- **polaires non chargés** : sérine, thréonine, cystéine, asparagine, glutamine, tyrosine ;
- **acides (chargés négativement à pH 7)** : aspartate, glutamate ;
- **basiques (chargés positivement à pH 7)** : lysine, arginine, histidine.
!R Un acide aminé = un carbone α portant un NH₂, un COOH, un H et une chaîne latérale R. La chaîne R fait toute la différence entre les 20 acides aminés.
## Chiralité des acides aminés {bc-aa-chir}
Un carbone lié à quatre substituants tous différents est un **carbone asymétrique** : la molécule est alors **chirale**, c'est-à-dire non superposable à son image dans un miroir. Elle existe sous deux formes appelées **énantiomères**, notées **L** et **D** pour les acides aminés.

Le carbone α porte NH₂, COOH, H et R. Ces quatre groupes sont différents pour tous les acides aminés **sauf la glycine**, dont la chaîne latérale R est un simple atome d'hydrogène : son carbone α porte donc deux H et n'est pas asymétrique.

Dans les protéines humaines, les acides aminés sont tous de **série L**.
!R Tous les acides aminés standards sont chiraux, sauf la glycine (R = H). Les protéines sont faites d'acides aminés L.
!P Ne pas confondre L/D (configuration) et le sens de rotation de la lumière (+/−) : ce sont deux notions indépendantes.
## Propriétés acido-basiques {bc-aa-pka}
Un acide aminé possède au moins deux groupes ionisables, chacun caractérisé par un **pKa** :
- le groupe carboxyle, de **pKa1 ≈ 2** : au-dessus de ce pH, il perd son proton et devient –COO⁻ ;
- le groupe amine, de **pKa2 ≈ 9 à 10** : en dessous de ce pH, il capte un proton et devient –NH₃⁺.

À pH physiologique (7,4), un acide aminé porte donc à la fois une charge négative (COO⁻) et une charge positive (NH₃⁺) : c'est un **zwitterion** (ion mixte), globalement neutre.

Rappel général : quand le pH est **inférieur** au pKa d'un groupe, c'est la forme **protonée** (acide) qui domine ; quand le pH est **supérieur** au pKa, c'est la forme **déprotonée** (basique) qui domine.
!R pH < pKa : forme protonée majoritaire. pH > pKa : forme déprotonée majoritaire.
## Le pHi et l'électrophorèse {bc-pHi}
Le **pH isoélectrique (pHi)** est le pH pour lequel la charge globale de l'acide aminé est **nulle**.

Pour un acide aminé dont la chaîne latérale n'est pas ionisable, le pHi est la **moyenne des deux pKa** :
!F pHi = (pKa1 + pKa2) / 2
!E Pour pKa1 = 2,2 et pKa2 = 9,4 : pHi = (2,2 + 9,4) / 2 = 5,8.
@zwit

Si la chaîne latérale est ionisable, on fait la moyenne des deux pKa qui **encadrent la forme neutre** (par exemple, pour l'acide aspartique, les deux pKa les plus bas).

Charge selon le pH :
- **pH < pHi** : le milieu est plus acide, les groupes captent des protons, la charge globale est **positive** ;
- **pH = pHi** : charge globale nulle ;
- **pH > pHi** : la charge globale est **négative**.

En **électrophorèse**, on place les molécules dans un champ électrique. Une molécule positive migre vers la **cathode** (pôle −), une molécule négative migre vers l'**anode** (pôle +). À son pHi, une molécule ne migre pas.
@elec
!R Sous le pHi : charge positive, migration vers la cathode (−). Au-dessus du pHi : charge négative, migration vers l'anode (+).
!P Moyen mnémotechnique : les cations vont à la cathode. Les deux mots commencent par « cat ».

# Peptides et protéines {bc-prot}
## La liaison peptidique {bc-pep}
Deux acides aminés s'unissent par une **liaison peptidique**. Elle se forme entre le groupe **carboxyle (COOH) du premier** acide aminé et le groupe **amine (NH₂) du second**, avec libération d'une molécule d'eau : c'est une réaction de **condensation**.

La liaison obtenue (–CO–NH–) a des caractéristiques importantes :
- elle est **plane** et **rigide** (caractère partiel de double liaison) ;
- elle ne permet pas de rotation libre, ce qui contraint la forme des protéines ;
- elle est très stable et se rompt par **hydrolyse** (enzymes : peptidases).

Une chaîne d'acides aminés a un sens : elle commence par l'extrémité **N-terminale** (NH₂ libre) et se termine par l'extrémité **C-terminale** (COOH libre). On parle de dipeptide, tripeptide, oligopeptide (moins d'une dizaine d'AA), polypeptide, puis de protéine au-delà d'environ 50 acides aminés.
@pep
!R Liaison peptidique = COOH d'un AA + NH₂ du suivant, avec perte d'une molécule d'eau. Elle est plane et rigide.
## Les quatre niveaux de structure {bc-struct}
- **Structure primaire** : l'enchaînement (séquence) des acides aminés, maintenu par les liaisons peptidiques. Elle est codée par les gènes et détermine toutes les autres.
- **Structure secondaire** : le repliement local du squelette en **hélice α** ou en **feuillet β**. Elle est stabilisée par des **liaisons hydrogène entre le C=O d'une liaison peptidique et le N–H d'une autre**. Les chaînes latérales n'y participent pas directement.
- **Structure tertiaire** : le repliement global de la chaîne dans l'espace. Elle est stabilisée par des interactions entre **chaînes latérales** : interactions hydrophobes (les AA apolaires se regroupent au centre), liaisons hydrogène, liaisons ioniques et **ponts disulfure** (liaisons covalentes entre deux cystéines).
- **Structure quaternaire** : l'association de plusieurs chaînes (sous-unités). Exemple : l'hémoglobine, formée de 4 sous-unités.
@niv

La **dénaturation** (chaleur, pH extrême, solvants) détruit les structures secondaire, tertiaire et quaternaire, mais pas la structure primaire. La protéine perd sa fonction.
!R Secondaire = liaisons H du squelette (C=O et N–H). Tertiaire = interactions des chaînes latérales, dont les ponts disulfure.
!P Les ponts disulfure ne stabilisent pas l'hélice α : ils interviennent dans la structure tertiaire ou quaternaire.

# Les glucides {bc-glu}
## Les oses {bc-oses}
Les glucides simples, ou **oses**, sont des molécules de formule générale (CH₂O)n. On les classe selon deux critères :
- leur **fonction carbonyle** : **aldéhyde** (sur le carbone 1) pour les **aldoses**, **cétone** (en général sur le carbone 2) pour les **cétoses** ;
- leur **nombre de carbones** : triose (3), tétrose (4), pentose (5), hexose (6).

|Ose|Carbones|Fonction|Nom complet|
|Glucose|6|aldéhyde|aldohexose|
|Fructose|6|cétone|cétohexose|
|Galactose|6|aldéhyde|aldohexose|
|Ribose|5|aldéhyde|aldopentose|

@oses

Les oses naturels sont surtout de **série D**. En solution, les pentoses et hexoses se **cyclisent** : la fonction carbonyle réagit avec un alcool de la même molécule. Il apparaît un nouveau carbone asymétrique (carbone anomérique), d'où deux formes, **α et β**.
@cyc
!R Glucose = aldohexose (6 C, aldéhyde). Fructose = cétohexose. Ribose = aldopentose.
## Diholosides et polyosides {bc-poly}
Les oses s'unissent par des **liaisons osidiques** (ou glycosidiques).
- **Saccharose** = glucose + fructose (sucre de table).
- **Lactose** = glucose + galactose (sucre du lait).
- **Maltose** = glucose + glucose.

Les **polyosides** sont de longues chaînes de glucose :
- **amidon** : réserve des végétaux ;
- **glycogène** : réserve des animaux, très ramifié, stocké dans le foie et les muscles ;
- **cellulose** : structure des parois végétales (liaisons β, non digérée par l'être humain).
!R Glycogène = réserve de glucose chez l'animal (foie et muscles).

# Les lipides {bc-lip}
## Acides gras, triglycérides, phospholipides {bc-lip1}
Les lipides sont des molécules **insolubles dans l'eau**.
- Les **acides gras** sont de longues chaînes carbonées terminées par un groupe COOH. Ils sont **saturés** (sans double liaison) ou **insaturés** (avec une ou plusieurs doubles liaisons, qui créent des coudes).
- Les **triglycérides** associent un glycérol et trois acides gras : c'est la forme de **stockage** de l'énergie (tissu adipeux).
- Les **phospholipides** associent un glycérol, deux acides gras et une tête phosphatée (phosphate + un petit groupe polaire) : ils sont **amphiphiles**, avec une tête hydrophile et deux queues hydrophobes. Ils forment spontanément des bicouches : ce sont les constituants principaux des **membranes**.
@plip
- Le **cholestérol** est un stérol : il module la fluidité des membranes et sert de précurseur aux hormones stéroïdes et à la vitamine D.
!R Phospholipides = amphiphiles : tête hydrophile, queues hydrophobes. Ils forment les membranes.

# Enzymologie {bc-enz}
## Rôle d'une enzyme {bc-cata}
Une **enzyme** est un catalyseur biologique, presque toujours une protéine. Elle accélère une réaction chimique, parfois d'un facteur un million ou plus.

Comment ? Une réaction doit franchir une barrière d'énergie, l'**énergie d'activation**. L'enzyme **abaisse cette énergie d'activation** en offrant un chemin réactionnel plus facile.
@eact

Ce que l'enzyme **ne change pas** :
- la variation d'énergie libre **ΔG** de la réaction (une réaction défavorable le reste) ;
- la **position de l'équilibre** : elle permet seulement de l'atteindre plus vite ;
- elle-même : elle est **régénérée** à la fin de chaque cycle et n'est pas consommée.

Le substrat se fixe sur une région précise de l'enzyme, le **site actif**, ce qui explique la grande **spécificité** des enzymes. L'activité dépend de la **température** et du **pH**, avec un optimum (dénaturation au-delà).
!R Une enzyme abaisse l'énergie d'activation. Elle ne modifie ni ΔG ni l'équilibre, et elle n'est pas consommée.
!P « L'enzyme rend la réaction plus favorable » est faux : elle la rend seulement plus rapide.
## Le modèle de Michaelis-Menten {bc-mm}
On mesure la **vitesse initiale v** de la réaction en fonction de la concentration en substrat [S], la quantité d'enzyme restant constante.
@mm
La courbe est une **hyperbole** :
- à faible [S], la vitesse augmente presque proportionnellement à [S] ;
- à forte [S], l'enzyme est **saturée** : la vitesse tend vers un plateau, la **vitesse maximale Vmax**.
!F v = Vmax × [S] / (Km + [S])
La **constante de Michaelis Km** est la concentration en substrat pour laquelle la vitesse vaut **la moitié de Vmax**. Elle s'exprime en mol/L. Elle reflète l'**affinité** de l'enzyme pour le substrat : **plus Km est faible, plus l'affinité est grande** (il faut peu de substrat pour atteindre Vmax/2).

Vmax dépend de la quantité d'enzyme : si on double la concentration d'enzyme, Vmax double, mais Km ne change pas.
!R Km = [S] donnant v = Vmax/2. Km faible = forte affinité. Vmax est proportionnelle à la quantité d'enzyme.
## La représentation de Lineweaver-Burk {bc-lb}
Lire Vmax sur une hyperbole est imprécis, car le plateau n'est jamais atteint. On utilise donc la représentation en **doubles inverses** : on trace **1/v en fonction de 1/[S]**, et on obtient une **droite**.
!F 1/v = (Km/Vmax) × (1/[S]) + 1/Vmax
@lb
Sur cette droite :
- la **pente** vaut Km/Vmax ;
- l'**ordonnée à l'origine** (intersection avec l'axe des y) vaut **1/Vmax** ;
- l'intersection avec l'**axe des abscisses** (quand 1/v = 0) vaut **−1/Km**.
!E Démonstration : 1/v = 0 donne (Km/Vmax)(1/[S]) = −1/Vmax, donc 1/[S] = −1/Km.
!R Lineweaver-Burk : ordonnée à l'origine = 1/Vmax ; abscisse à l'origine = −1/Km ; pente = Km/Vmax.
## Les inhibitions enzymatiques {bc-inhib}
Un **inhibiteur** diminue l'activité de l'enzyme. Il en existe trois grands types réversibles.

**1. Inhibition compétitive.** L'inhibiteur ressemble au substrat et se fixe sur le **site actif**. Il est en compétition avec le substrat. Avec beaucoup de substrat, on finit par le déplacer : Vmax est toujours atteinte.
- **Vmax inchangée** ;
- **Km apparent augmenté** (il faut plus de substrat pour atteindre Vmax/2) ;
- en Lineweaver-Burk : les droites se coupent sur l'**axe des ordonnées** (même 1/Vmax), la pente augmente.

**2. Inhibition non compétitive pure.** L'inhibiteur se fixe **ailleurs** que sur le site actif, aussi bien sur l'enzyme libre que sur le complexe enzyme-substrat. Il « retire » une partie des enzymes actives.
- **Vmax diminuée** ;
- **Km inchangé** ;
- en Lineweaver-Burk : les droites se coupent sur l'**axe des abscisses** (même −1/Km).

**3. Inhibition incompétitive.** L'inhibiteur se fixe uniquement sur le **complexe enzyme-substrat**.
- Vmax et Km **diminuent tous les deux**, dans la même proportion ;
- en Lineweaver-Burk : les droites sont **parallèles** (même pente).

|Type|Vmax|Km|Droites (Lineweaver-Burk)|
|Compétitive|inchangée|augmente|se coupent sur l'axe des ordonnées|
|Non compétitive pure|diminue|inchangé|se coupent sur l'axe des abscisses|
|Incompétitive|diminue|diminue|parallèles|
@inh
!R Compétitive : Km augmente, Vmax inchangée. Non compétitive : Vmax diminue, Km inchangé. Incompétitive : droites parallèles.
!P Ne pas inverser : « compétitive » joue sur Km (affinité apparente), « non compétitive » joue sur Vmax.

# Le métabolisme énergétique {bc-meta}
## L'ATP et les coenzymes {bc-atp}
L'**ATP** (adénosine triphosphate) est la « monnaie énergétique » de la cellule. L'hydrolyse de sa dernière liaison phosphate (ATP → ADP + Pi) libère de l'énergie utilisée pour les contractions musculaires, les transports actifs, les synthèses.

Les coenzymes **NAD⁺** et **FAD** sont des **transporteurs d'électrons**. Quand ils captent des électrons (et des protons) lors des oxydations, ils deviennent **NADH** et **FADH₂**. Ils déposeront ensuite ces électrons dans la chaîne respiratoire mitochondriale, ce qui permettra de fabriquer beaucoup d'ATP.
!R NAD⁺ et FAD captent des électrons et deviennent NADH et FADH₂, qui seront « échangés » contre de l'ATP dans la mitochondrie.
## La glycolyse {bc-glyco}
La **glycolyse** dégrade une molécule de glucose (6 carbones) en **deux molécules de pyruvate** (3 carbones chacune).
- Lieu : le **cytosol**.
- Elle ne nécessite **pas d'oxygène**.
- Elle se déroule en 10 réactions, en deux phases.

**Phase d'investissement** : la cellule **consomme 2 ATP** pour phosphoryler le glucose et le rendre réactif (enzyme clé : hexokinase, puis phosphofructokinase-1, principale enzyme régulatrice).

**Phase de rendement** : elle **produit 4 ATP** et **2 NADH**.
@glyc
!F Bilan net : glucose + 2 NAD⁺ + 2 ADP + 2 Pi → 2 pyruvates + 2 NADH + 2 ATP
!E 4 ATP produits − 2 ATP consommés = 2 ATP net par glucose.
!R Glycolyse : cytosol, sans O₂. Bilan net par glucose : 2 pyruvates, 2 ATP, 2 NADH.
!P Ne pas répondre « 4 ATP » : c'est le produit brut, pas le gain net. Et ce sont des NADH, pas des FADH₂.
## Devenir du pyruvate {bc-pyr}
**En présence d'oxygène (aérobie)** : le pyruvate entre dans la **mitochondrie**, où il est transformé en **acétyl-CoA**. L'acétyl-CoA est oxydé dans le **cycle de Krebs** (matrice mitochondriale), qui produit du CO₂, des NADH, du FADH₂ et un peu d'ATP (ou GTP). Les NADH et FADH₂ alimentent la **chaîne respiratoire** (membrane interne mitochondriale) : c'est la **phosphorylation oxydative**, qui produit la majorité de l'ATP. L'oxygène est l'accepteur final des électrons et forme de l'eau. Bilan total : environ **30 à 32 ATP par glucose**.

**En l'absence d'oxygène (anaérobie)** : le pyruvate est réduit en **lactate** (fermentation lactique, dans le muscle en effort intense ou dans les globules rouges, qui n'ont pas de mitochondries). Cette réaction ne produit pas d'ATP, mais elle **régénère le NAD⁺** indispensable pour que la glycolyse continue.
@pyr
!R Aérobie : pyruvate → acétyl-CoA → cycle de Krebs → chaîne respiratoire, environ 30-32 ATP par glucose. Anaérobie : pyruvate → lactate, seulement 2 ATP.
`;

COURS_SRC.bp=`
# Solutions et osmolarité {bp-sol}
## Les concentrations {bp-conc}
Une **solution** est formée d'un **solvant** (en biologie, l'eau) et de **solutés** dissous.
- **Concentration molaire (molarité)** : nombre de moles de soluté par litre de solution, en mol/L.
- **Molalité** : nombre de moles de soluté par kilogramme de solvant, en mol/kg.
- **Concentration massique** : masse de soluté par litre, en g/L. On passe de l'une à l'autre avec la masse molaire : C (mol/L) = Cm (g/L) / M (g/mol).
!E NaCl, M = 58,5 g/mol. Le sérum physiologique contient 9 g/L de NaCl, soit 9 / 58,5 ≈ 0,154 mol/L.
## L'osmolarité {bp-osm}
L'**osmolarité** est le nombre de **particules** de soluté par litre de solution, en **osmol/L** (ou mOsm/L). Ce qui compte, c'est le nombre de particules libres, pas leur nature ni leur taille.

Un soluté qui se **dissocie** en solution donne plusieurs particules. On utilise le **coefficient de dissociation i** (nombre de particules par molécule, pour une dissociation totale) :
!F Osmolarité = i × C
- Glucose, urée (ne se dissocient pas) : i = 1.
- NaCl → Na⁺ + Cl⁻ : i = 2.
- CaCl₂ → Ca²⁺ + 2 Cl⁻ : i = 3.
!E NaCl à 0,15 mol/L : osmolarité = 2 × 0,15 = 0,30 osmol/L = 300 mOsm/L.
@diss
L'osmolarité du **plasma** est d'environ **285 à 300 mOsm/L**. On l'estime en clinique par la formule : 2 × [Na⁺] + glycémie + urée (en mmol/L).
!R Osmolarité = i × C. NaCl : i = 2. Plasma : environ 300 mOsm/L. Le sérum physiologique (NaCl 0,9 %) est iso-osmotique au plasma.
!P Ne pas oublier la dissociation : 0,15 mol/L de NaCl ne fait pas 0,15 mais 0,30 osmol/L.

# Osmose et tonicité {bp-osmo}
## Le phénomène d'osmose {bp-osmose}
Une membrane **semi-perméable** laisse passer l'eau mais pas certains solutés. Si on sépare par une telle membrane deux solutions de concentrations différentes, l'**eau se déplace du compartiment le moins concentré vers le compartiment le plus concentré** en solutés : c'est l'**osmose**.
@osmo
On peut le comprendre ainsi : l'eau va là où elle est « la moins abondante », pour diluer le compartiment concentré. Le mouvement s'arrête à l'équilibre des concentrations, ou quand une pression s'y oppose.

La **pression osmotique π** est la pression qu'il faudrait exercer pour empêcher ce passage d'eau. Elle est donnée par la loi de **van 't Hoff** :
!F π = i × C × R × T
avec C en mol/m³, R = 8,31 J·mol⁻¹·K⁻¹ et T en kelvins. La pression osmotique est proportionnelle à l'osmolarité : doubler la concentration double π.

La pression osmotique due aux **protéines** du plasma s'appelle **pression oncotique**. Elle retient l'eau dans les vaisseaux. Si les protéines du sang diminuent (dénutrition, insuffisance hépatique), l'eau fuit vers les tissus : ce sont les **œdèmes**.
!R L'eau va vers le compartiment le plus concentré en solutés qui ne traversent pas la membrane. π = iCRT.
## Osmolarité et tonicité {bp-toni}
Attention, deux notions différentes :
- l'**osmolarité** compte **toutes** les particules dissoutes ;
- la **tonicité** ne compte que les particules qui **ne traversent pas** la membrane cellulaire : ce sont les **osmoles efficaces** (Na⁺, glucose en l'absence d'insuline…).

Une particule qui traverse librement la membrane, comme l'**urée**, finit par avoir la même concentration des deux côtés : elle ne crée pas de mouvement d'eau durable. C'est un **osmole inefficace**.

Comportement d'une **hématie** (globule rouge) :
- solution **isotonique** (environ 300 mOsm/L d'osmoles efficaces, comme NaCl 0,9 %) : volume stable ;
- solution **hypotonique** (moins concentrée) : l'eau entre, l'hématie **gonfle** et peut éclater : c'est l'**hémolyse** ;
- solution **hypertonique** (plus concentrée) : l'eau sort, l'hématie **se ratatine** (on dit qu'elle est crénelée).
@osmt
!E Une hématie dans une solution d'urée à 300 mmol/L : la solution est iso-osmotique (300 mOsm/L), mais l'urée entre dans la cellule et l'eau la suit. Pour la cellule, tout se passe comme dans de l'eau pure : la solution est hypotonique, l'hématie gonfle et éclate.
!R Tonicité = seulement les osmoles efficaces (qui ne traversent pas). Hypotonique : la cellule gonfle (hémolyse). Hypertonique : elle se ratatine.
!P Iso-osmotique ne veut pas dire isotonique. Une solution d'urée iso-osmotique est hypotonique.

# Mécanique des fluides {bp-flu}
## Débit et conservation {bp-debit}
Le **débit Q** est le volume de fluide qui traverse une section par unité de temps (en m³/s ou L/min). Pour un fluide qui avance à la vitesse moyenne v dans un tuyau de section S :
!F Q = S × v
Pour un liquide incompressible, le **débit se conserve** le long d'un tuyau sans branchement : Q est le même partout. Donc **là où la section diminue, la vitesse augmente**.
!E Si la section est divisée par 2 avec un débit constant, la vitesse double. C'est pour cela que le sang accélère au niveau d'un rétrécissement (sténose), ce qu'on entend parfois au stéthoscope (souffle).
@deb

En cas de branchements (par exemple l'aorte qui se divise en milliards de capillaires), c'est la **somme** des débits qui se conserve. La section totale des capillaires est énorme, donc le sang y circule très lentement, ce qui favorise les échanges.
!R Q = S × v ; le débit se conserve ; section plus petite = vitesse plus grande.
## Viscosité et loi de Poiseuille {bp-pois}
Un fluide réel a une **viscosité η** (frottements internes). Pour un écoulement régulier (**laminaire**) dans un tube de rayon r et de longueur L, soumis à une différence de pression ΔP, la **loi de Poiseuille** donne :
!F Q = (π × r⁴ × ΔP) / (8 × η × L)
Le point essentiel : le débit est proportionnel à la **puissance 4 du rayon**.
!E Rayon divisé par 2 : débit divisé par 2⁴ = 16. Rayon augmenté de 20 % : débit multiplié par 1,2⁴ ≈ 2.
@pois
On définit la **résistance à l'écoulement** R = 8ηL / (πr⁴), avec ΔP = R × Q (analogue de la loi d'Ohm). C'est par la vasoconstriction et la vasodilatation des petites artères (artérioles) que l'organisme règle les débits sanguins : une petite variation de rayon a un effet énorme.
!R Poiseuille : Q proportionnel à r⁴. Rayon ÷ 2 → débit ÷ 16.
## Loi de Laplace {bp-laplace}
La **loi de Laplace** relie la pression P à l'intérieur d'une structure creuse, son rayon r et la **tension T** de sa paroi.
!F Pour un cylindre (vaisseau) : T = P × r. Pour une sphère (alvéole) : P = 2T / r.
@lap
Conséquences médicales :
- **Anévrisme** : une zone de l'artère se dilate. À pression égale, si le rayon augmente, la tension de la paroi augmente, ce qui la dilate encore davantage. C'est un **cercle vicieux** qui peut aller jusqu'à la rupture.
- **Alvéoles pulmonaires** : les petites alvéoles devraient avoir une pression plus forte et se vider dans les grandes. Le **surfactant** diminue la tension de surface et les stabilise. Son absence chez le grand prématuré provoque une détresse respiratoire.
!R Laplace (vaisseau) : T = P × r. Plus le rayon augmente, plus la paroi est tendue : l'anévrisme s'aggrave tout seul.

# Électricité membranaire {bp-elec}
## Le potentiel d'équilibre (loi de Nernst) {bp-nernst}
Les ions sont répartis de façon inégale de part et d'autre de la membrane cellulaire.

|Ion|Intérieur (mmol/L)|Extérieur (mmol/L)|
|K⁺|140|5|
|Na⁺|15|145|
|Cl⁻|10|110|

Prenons le K⁺, plus concentré dedans. Il tend à **sortir** selon son gradient de concentration. En sortant, il emporte des charges positives, et l'intérieur devient **négatif**. Ce potentiel négatif finit par retenir le K⁺. L'équilibre est atteint quand la force électrique compense exactement la force due à la concentration : c'est le **potentiel d'équilibre** de l'ion, donné par la **loi de Nernst**.
@nernst
!F E(ion) = (RT / zF) × ln(Cext / Cint), soit à 37 °C : E = (61,5 / z) × log(Cext / Cint) en mV
z est la charge de l'ion (+1 pour K⁺ et Na⁺, −1 pour Cl⁻, +2 pour Ca²⁺).
!E Pour K⁺ : E(K) = 61,5 × log(5 / 140) = 61,5 × (−1,45) ≈ −89 mV. Pour Na⁺ : E(Na) = 61,5 × log(145 / 15) ≈ +61 mV. Pour Cl⁻ (z = −1) : E(Cl) = −61,5 × log(110 / 10) ≈ −64 mV.
Interprétation : un ion pousse le potentiel de membrane vers **son** potentiel d'équilibre quand ses canaux sont ouverts. Le potentiel de repos (environ −70 mV) est proche de E(K), car au repos la membrane est surtout perméable au K⁺.
!R Nernst à 37 °C : E = (61,5 / z) × log(Cext / Cint). E(K) ≈ −90 mV ; E(Na) ≈ +60 mV.
!P Attention au sens du rapport : log(Cext / Cint). Si on écrit Cint / Cext, il faut changer le signe : E = −61,5 × log(Cint / Cext).

# Radioactivité {bp-radio}
## Noyaux et désintégrations {bp-noyau}
Un noyau atomique contient Z **protons** et N **neutrons** ; A = Z + N est le **nombre de masse**. Les **isotopes** d'un élément ont le même Z mais un nombre de neutrons différent.

Certains noyaux sont instables : ils se transforment spontanément en émettant un rayonnement. C'est la **radioactivité**.
- **α** : émission d'un noyau d'hélium (2 protons, 2 neutrons). Peu pénétrant, arrêté par une feuille de papier, mais très dangereux s'il est ingéré.
- **β⁻** : un neutron devient proton, avec émission d'un électron.
- **β⁺** : un proton devient neutron, avec émission d'un positon. Le positon s'annihile avec un électron en donnant deux photons de 511 keV : c'est la base de la **TEP** (tomographie par émission de positons).
- **γ** : émission d'un photon par un noyau excité, sans changement de Z ni de A. Très pénétrant.
@pen

La désintégration d'un noyau donné est **aléatoire** : on ne peut pas prédire quand il se désintégrera, seulement une probabilité.
## Loi de décroissance et période {bp-decr}
Le nombre de noyaux radioactifs N diminue de façon **exponentielle** :
!F N(t) = N₀ × e^(−λt)
λ est la **constante radioactive** (en s⁻¹). La **période** (ou demi-vie) T est le temps au bout duquel **la moitié** des noyaux s'est désintégrée :
!F T = ln 2 / λ ≈ 0,693 / λ
@decay
Après n périodes, il reste N₀ / 2ⁿ noyaux.

|Temps écoulé|Fraction restante|
|1 période|1/2 = 50 %|
|2 périodes|1/4 = 25 %|
|3 périodes|1/8 = 12,5 %|
|4 périodes|1/16 = 6,25 %|
|10 périodes|environ 1/1000 = 0,1 %|

L'**activité A** est le nombre de désintégrations par seconde, en **becquerels (Bq)** :
!F A = λ × N, et A(t) = A₀ × e^(−λt)
L'activité décroît donc avec la même période que N.
!E Le technétium 99m (période 6 h) est le traceur le plus utilisé en scintigraphie. Après 24 h, soit 4 périodes, il reste 1/16 = 6,25 % de l'activité. Une période courte limite l'irradiation du patient.
!R Après n périodes : il reste 1/2ⁿ. T = ln 2 / λ. A = λN, en becquerels.
!P Après 2 périodes il ne reste pas 0 % mais 25 % : la décroissance est exponentielle, jamais complète.
## Période effective {bp-teff}
Dans l'organisme, un radio-élément disparaît par décroissance physique (période physique Tp) **et** par élimination biologique (urines, selles ; période biologique Tb). La **période effective** Te combine les deux et est toujours plus courte que chacune :
!F 1/Te = 1/Tp + 1/Tb
!E Tp = 6 h et Tb = 6 h : 1/Te = 1/6 + 1/6 = 1/3, donc Te = 3 h.

# Rayonnements et matière {bp-ray}
## Atténuation des photons {bp-att}
Un faisceau de photons (rayons X, γ) qui traverse une épaisseur x de matière est **atténué** de façon exponentielle :
!F I = I₀ × e^(−μx)
μ est le **coefficient d'atténuation linéique** : il augmente avec la densité et le numéro atomique Z du matériau, et diminue quand l'énergie des photons augmente. C'est pour cela que l'os (riche en calcium) apparaît blanc en radiographie, et que le plomb protège bien.

La **couche de demi-atténuation (CDA)** est l'épaisseur qui divise l'intensité par 2 :
!F CDA = ln 2 / μ
Après n CDA, l'intensité transmise vaut I₀ / 2ⁿ.
@att
!E 2 CDA : 1/4 = 25 % transmis. 3 CDA : 12,5 %. Le faisceau n'est jamais totalement arrêté.
!R CDA = ln 2 / μ ; n CDA → 1/2ⁿ transmis. Même logique que la période radioactive, mais avec une épaisseur au lieu d'un temps.
## Doses et radioprotection {bp-dose}
- **Dose absorbée** : énergie déposée par kilogramme de matière, en **gray (Gy)** ; 1 Gy = 1 J/kg.
- **Dose efficace** : tient compte du type de rayonnement et de la sensibilité des organes, en **sievert (Sv)**. L'exposition naturelle moyenne en France est de l'ordre de 3 mSv par an (environ 4,5 mSv avec les examens médicaux).

Les trois règles de la **radioprotection** : réduire le **temps** d'exposition, augmenter la **distance** à la source (la dose diminue comme le carré de la distance), interposer un **écran** (plomb, béton).
@dist
!R Gray = dose absorbée (J/kg). Sievert = dose efficace. Radioprotection : temps, distance, écran.
`;
COURS_SRC.ce=`
# La cellule eucaryote {ce-cel}
## Vue d'ensemble {ce-vue}
La cellule est l'unité de base du vivant. On distingue :
- les cellules **procaryotes** (bactéries) : pas de noyau, ADN libre dans le cytoplasme, pas d'organites entourés de membrane ;
- les cellules **eucaryotes** (animaux, végétaux, champignons) : un **noyau** contient l'ADN, et le cytoplasme est divisé en **compartiments** (organites) entourés de membranes.

Une cellule humaine mesure en général 10 à 30 µm. Elle comprend :
- la **membrane plasmique**, qui la délimite ;
- le **cytosol**, gel aqueux où se déroulent de nombreuses réactions (dont la glycolyse et la synthèse de protéines par les ribosomes libres) ;
- les **organites** : noyau, réticulum endoplasmique, appareil de Golgi, lysosomes, peroxysomes, mitochondries ;
- le **cytosquelette** (microtubules, microfilaments d'actine, filaments intermédiaires), qui donne sa forme à la cellule et permet les mouvements et transports internes.
@cell
!R Eucaryote = noyau + organites entourés de membranes. Procaryote = ni noyau ni organites membranaires.

# La membrane plasmique {ce-memb}
## Composition et organisation {ce-mstruct}
La membrane plasmique est une **bicouche de phospholipides** d'environ 7 à 8 nm d'épaisseur.

Les phospholipides sont **amphiphiles** : une tête **hydrophile** (polaire) et deux queues d'acides gras **hydrophobes**. Dans l'eau, ils s'organisent spontanément en deux couches :
- les **têtes hydrophiles** sont tournées vers l'**extérieur** de chaque couche, au contact de l'eau (milieu extracellulaire d'un côté, cytoplasme de l'autre) ;
- les **queues hydrophobes** se regroupent au **centre** de la bicouche, à l'abri de l'eau.
@memb
Les autres constituants :
- le **cholestérol**, inséré entre les phospholipides, règle la **fluidité** de la membrane ;
- les **protéines membranaires** : **intrinsèques** (transmembranaires, qui traversent la bicouche : canaux, transporteurs, récepteurs) ou **extrinsèques** (posées à la surface) ;
- les **glucides**, fixés aux lipides et aux protéines sur la face **externe** uniquement, forment le **glycocalyx** (reconnaissance cellulaire, groupes sanguins).

Le modèle actuel est celui de la **mosaïque fluide** : lipides et protéines se déplacent latéralement dans la membrane. La membrane est **asymétrique** : ses deux faces n'ont pas la même composition.
!R Bicouche : têtes hydrophiles vers l'eau (dehors et cytoplasme), queues hydrophobes au centre. Modèle de la mosaïque fluide.

# Les transports membranaires {ce-trans}
## Transports passifs {ce-passif}
Un transport **passif** se fait dans le sens du **gradient** (du plus concentré vers le moins concentré, ou selon le gradient électrochimique pour les ions). Il ne consomme **pas d'énergie**.

**Diffusion simple** : la molécule traverse directement la bicouche lipidique. C'est possible seulement pour les **petites molécules apolaires** (hydrophobes) : **O₂, CO₂**, N₂, hormones stéroïdes, certains médicaments liposolubles. L'eau passe un peu, mais surtout par des canaux spécifiques, les **aquaporines**.

La bicouche est **imperméable** aux **ions** (Na⁺, K⁺, Cl⁻…), aux grosses molécules polaires comme le **glucose**, et aux macromolécules comme les protéines.

**Diffusion facilitée** : la molécule traverse grâce à une protéine, toujours dans le sens du gradient :
- les **canaux** forment un pore (canaux ioniques : canaux K⁺, canaux Na⁺…) ; ils peuvent être ouverts en permanence (canaux de fuite) ou s'ouvrir selon le voltage ou un ligand ;
- les **transporteurs** fixent la molécule et changent de forme (exemple : **GLUT**, transporteurs du glucose).
@trans
!R Diffusion simple : seulement les petites molécules apolaires (O₂, CO₂). Ions et glucose ont besoin d'une protéine (canal ou transporteur).
!P Le glucose est petit mais polaire : il ne traverse pas la bicouche seul.
## Transports actifs {ce-actif}
Un transport **actif** se fait **contre le gradient** : il consomme de l'énergie.

**Transport actif primaire** : il utilise directement l'**ATP**. L'exemple essentiel est la **pompe Na⁺/K⁺-ATPase** :
- pour **1 ATP** hydrolysé, elle fait **sortir 3 Na⁺** et **entrer 2 K⁺** ;
- elle maintient le Na⁺ **bas** et le K⁺ **élevé** dans la cellule ;
- elle sort plus de charges positives qu'elle n'en fait entrer : elle est **électrogène** et contribue un peu à la négativité intérieure ;
- elle consomme une grande partie de l'énergie de la cellule au repos (jusqu'à 70 % dans un neurone).

Rôles de la pompe : créer les gradients de Na⁺ et de K⁺ indispensables au potentiel de repos et au potentiel d'action, contrôler le **volume cellulaire** (en sortant du Na⁺, elle limite l'entrée d'eau), fournir l'énergie des transports secondaires.

**Blocage de la pompe** (par l'**ouabaïne** ou les digitaliques comme la digoxine) : le Na⁺ qui entre en permanence par les fuites n'est plus expulsé. Il **s'accumule dans la cellule**, l'eau suit par osmose et la cellule **gonfle**. Le K⁺ intracellulaire diminue, les gradients se dissipent et la membrane se **dépolarise**.

**Transport actif secondaire** : il utilise l'énergie du **gradient de Na⁺** créé par la pompe. Exemple : le **SGLT** (intestin, rein) fait entrer en même temps Na⁺ et glucose (symport) : le Na⁺ « descend » son gradient et entraîne le glucose contre le sien.

@actif
**Transports vésiculaires** : l'**endocytose** fait entrer de grosses particules en invaginant la membrane ; l'**exocytose** libère le contenu de vésicules à l'extérieur (sécrétion d'hormones, de neurotransmetteurs).
!R Pompe Na⁺/K⁺ : 3 Na⁺ sortent, 2 K⁺ entrent, 1 ATP. Électrogène. Si on la bloque : Na⁺ s'accumule, la cellule gonfle et se dépolarise.

# Les organites {ce-org}
## Le noyau {ce-noyau}
Le **noyau** contient l'ADN, associé à des protéines (histones) sous forme de **chromatine**. Il est entouré d'une **enveloppe nucléaire** (double membrane) percée de **pores nucléaires**, qui contrôlent les échanges avec le cytoplasme (sortie des ARN messagers, entrée des protéines nucléaires). L'enveloppe est en continuité avec le réticulum endoplasmique.

Le **nucléole**, zone dense du noyau, fabrique les ARN ribosomiques et assemble les sous-unités des **ribosomes**.

@noy
C'est dans le noyau qu'ont lieu la **réplication** de l'ADN et la **transcription** (ADN → ARN).
## Réticulum endoplasmique et appareil de Golgi {ce-reg}
Le **réticulum endoplasmique granuleux (REG)**, ou rugueux, est un réseau de sacs aplatis couvert de **ribosomes**. Ces ribosomes synthétisent :
- les protéines **sécrétées** (hormones, enzymes digestives, anticorps) ;
- les protéines **membranaires** ;
- les protéines des **lysosomes**.

Le **réticulum endoplasmique lisse (REL)**, sans ribosomes, synthétise les **lipides** (phospholipides, hormones stéroïdes), détoxifie certaines substances (foie) et stocke le **calcium** (dans le muscle, on l'appelle réticulum sarcoplasmique).

L'**appareil de Golgi** est une pile de saccules. Il reçoit les protéines du REG par sa face **cis**, les **modifie** (notamment par **glycosylation**, ajout de sucres), les **trie** et les expédie par sa face **trans** dans des vésicules vers leur destination.

Les protéines fabriquées par les ribosomes **libres** (dans le cytosol) restent dans le cytosol ou vont vers le noyau, les mitochondries ou les peroxysomes.
!R REG : synthèse des protéines sécrétées, membranaires et lysosomales. REL : lipides, détoxification, calcium. Golgi : modification (glycosylation) et tri.
## L'adressage des protéines {ce-adress}
Une protéine est envoyée au bon endroit grâce à des **signaux d'adressage**, de courtes séquences d'acides aminés.

**Le peptide signal** (en N-terminal) : dès qu'il sort du ribosome, il est reconnu par une particule (la **SRP**) qui amène le ribosome sur le **REG**. La protéine est synthétisée directement dans le réticulum. Elle passe ensuite par le **Golgi**.

À la sortie du Golgi :
- **sans autre signal**, la protéine suit la **voie par défaut** : vésicules de sécrétion, puis **exocytose**. Elle est **sécrétée** hors de la cellule ;
- avec un signal de **rétention** (séquence KDEL), elle reste dans le **réticulum** ;
- avec un marquage **mannose-6-phosphate**, elle part vers les **lysosomes** ;
- avec des segments hydrophobes transmembranaires, elle reste ancrée dans une **membrane**.

Les protéines **sans peptide signal** sont synthétisées par les ribosomes libres. Elles restent dans le **cytosol**, sauf si elles possèdent un signal vers le **noyau** (séquence NLS) ou vers la **mitochondrie**.
@sec
!R Peptide signal seul : REG → Golgi → vésicules → sécrétion (voie par défaut).
!P Sans peptide signal, une protéine ne peut pas être sécrétée par la voie classique, même si elle possède un signal nucléaire.
## Lysosomes et peroxysomes {ce-lyso}
Les **lysosomes** sont des vésicules à **pH acide (environ 5)** qui contiennent des enzymes de digestion (hydrolases acides). Ils dégradent les éléments captés par endocytose et les organites usés (autophagie).

Les **peroxysomes** réalisent des oxydations (dégradation des acides gras à très longue chaîne) et détruisent l'eau oxygénée (H₂O₂) grâce à la catalase.
## Les mitochondries {ce-mito}
La **mitochondrie** est la centrale énergétique de la cellule. Elle possède :
- une **membrane externe**, perméable aux petites molécules ;
- une **membrane interne**, très imperméable, repliée en **crêtes** qui augmentent sa surface. Elle porte la **chaîne respiratoire** et l'**ATP synthase** : c'est le siège de la **phosphorylation oxydative** ;
- une **matrice**, qui contient les enzymes du **cycle de Krebs** et de la β-oxydation des acides gras ;
- son propre **ADN** circulaire (ADN mitochondrial), transmis **par la mère**, et ses propres ribosomes. C'est un héritage d'une ancienne bactérie (théorie endosymbiotique).

@mito
Principe de la phosphorylation oxydative : les électrons apportés par NADH et FADH₂ circulent le long de la chaîne respiratoire jusqu'à l'**oxygène**, qui forme de l'eau. Cette circulation pompe des protons vers l'espace entre les deux membranes. Les protons reviennent dans la matrice à travers l'**ATP synthase**, qui fabrique de l'ATP.

@phox
Les **globules rouges** n'ont pas de mitochondries : ils ne produisent leur ATP que par la glycolyse.
!R Membrane interne mitochondriale = chaîne respiratoire + ATP synthase = phosphorylation oxydative. Matrice = cycle de Krebs.

# L'ADN et sa réplication {ce-adn}
## Structure de l'ADN {ce-adnstruct}
L'**ADN** est formé de deux brins enroulés en **double hélice**. Chaque brin est une chaîne de **nucléotides** ; un nucléotide = un sucre (désoxyribose) + un phosphate + une **base** : A (adénine), T (thymine), G (guanine), C (cytosine).

Les deux brins sont :
- **complémentaires** : A s'apparie avec T (2 liaisons hydrogène), G avec C (3 liaisons hydrogène, donc plus solides) ;
- **antiparallèles** : un brin va de 5' vers 3', l'autre de 3' vers 5' (5' et 3' désignent les extrémités, d'après la numérotation des carbones du sucre).

Dans l'ARN, le sucre est un ribose et la thymine est remplacée par l'**uracile (U)**.
@bases
!R ADN : double hélice, brins complémentaires (A-T, G-C) et antiparallèles (5'→3' face à 3'→5').
## La réplication {ce-repli}
La **réplication** copie l'ADN avant chaque division, pendant la **phase S**. Elle est **semi-conservative** : chaque nouvelle molécule contient un brin ancien et un brin neuf.

Les acteurs :
- l'**hélicase** ouvre la double hélice et crée une **fourche de réplication** ;
- la **primase** dépose une courte amorce d'ARN ;
- l'**ADN polymérase** allonge le nouveau brin. Règle fondamentale : elle ne sait ajouter des nucléotides qu'à une extrémité **3'**. Elle synthétise donc **toujours dans le sens 5' → 3'**, en lisant la matrice de 3' vers 5' ;
- la **ligase** relie les fragments entre eux.
@adn
Comme les deux brins sont antiparallèles et que la fourche avance dans un seul sens :
- le **brin précoce** (ou direct) est synthétisé **en continu**, dans le même sens que la fourche ;
- le **brin tardif** (ou retardé) est synthétisé **à rebours**, en petits morceaux de 100 à 200 nucléotides chez l'humain : les **fragments d'Okazaki**. Ils sont ensuite reliés par la ligase.

L'ADN polymérase **corrige ses erreurs** (relecture), ce qui rend la copie très fidèle.
!R ADN polymérase : synthèse 5' → 3' uniquement. D'où un brin continu (précoce) et un brin discontinu en fragments d'Okazaki (tardif).
## De l'ADN aux protéines {ce-expr}
- La **transcription** (dans le noyau) copie un gène en **ARN messager**, grâce à l'ARN polymérase.
- La **traduction** (dans le cytoplasme, par les ribosomes) lit l'ARNm par groupes de trois bases, les **codons**, et assemble la chaîne d'acides aminés correspondante. Le code génétique compte 64 codons pour 20 acides aminés, avec un codon de départ (AUG) et trois codons stop.
@expr

# Le cycle cellulaire {ce-cyc}
## Les phases du cycle {ce-phases}
Une cellule qui se divise passe par un **cycle** composé de l'**interphase** puis de la **mitose**.
@cycle
- **G1** (gap 1) : croissance, activité normale de la cellule. Les chromosomes ont **une chromatide**.
- **S** (synthèse) : **réplication de l'ADN**. Chaque chromosome passe à **deux chromatides** sœurs, reliées au niveau du centromère. La quantité d'ADN double.
- **G2** : préparation à la division, vérification de la réplication.
- **M** : mitose, puis division du cytoplasme (cytodiérèse).

Une cellule peut sortir du cycle et entrer en **G0** : elle est **quiescente**, elle ne se divise plus (c'est le cas des neurones et de la plupart des cellules du muscle cardiaque).
!R G1 → S (réplication de l'ADN) → G2 → M (mitose). G0 = cellule qui ne se divise plus.
## Le contrôle du cycle et p53 {ce-p53}
Le passage d'une phase à l'autre est commandé par des complexes **cyclines-CDK** (kinases dépendantes des cyclines). Des **points de contrôle** vérifient que tout est en ordre :
- point **G1/S** : l'ADN est-il intact avant de le copier ?
- point **G2/M** : la réplication est-elle complète et correcte ?
- point en **métaphase** : tous les chromosomes sont-ils bien accrochés au fuseau ?

La protéine **p53**, surnommée « **gardienne du génome** », est activée quand l'ADN est endommagé. Elle :
- **bloque le cycle en G1** (via la protéine p21), pour laisser le temps de **réparer** l'ADN ;
- si les lésions sont trop graves, déclenche l'**apoptose** (mort cellulaire programmée).

@p53
Le gène de p53 est muté dans environ la moitié des cancers : les cellules continuent alors à se diviser malgré un ADN abîmé.
!R p53 : lésion de l'ADN → arrêt en G1 pour réparer, sinon apoptose. Gène suppresseur de tumeur.
## La mitose {ce-mitose}
La mitose produit **deux cellules filles identiques** à la cellule mère (2n → 2n). Elle comprend :
- **prophase** : les chromosomes se condensent et deviennent visibles ; le fuseau mitotique se forme ;
- **prométaphase** : l'enveloppe nucléaire disparaît ; les chromosomes s'accrochent au fuseau par leurs kinétochores ;
- **métaphase** : les chromosomes s'alignent sur la **plaque équatoriale** ;
- **anaphase** : les **chromatides sœurs se séparent** (les cohésines qui les reliaient sont coupées) et migrent chacune vers un pôle ;
- **télophase** : les chromosomes se décondensent, deux noyaux se reforment ;
- **cytodiérèse** : le cytoplasme se divise en deux.
@mitose
!R Métaphase : alignement. Anaphase : séparation des chromatides sœurs.
## La méiose {ce-meiose}
La méiose produit les **gamètes**. À partir d'une cellule **diploïde (2n = 46)**, elle donne **quatre cellules haploïdes (n = 23)**, toutes génétiquement différentes. Elle comprend deux divisions successives, après une seule réplication.

**Méiose I (division réductionnelle)** : les chromosomes **homologues** s'apparient puis se **séparent**. Pendant l'appariement, ils échangent des morceaux : c'est le **crossing-over**, source de brassage. À la fin, chaque cellule a **n = 23 chromosomes, chacun encore à deux chromatides**.

**Méiose II (division équationnelle)** : elle ressemble à une mitose : les **chromatides sœurs se séparent**. On obtient des cellules à **n = 23 chromosomes à une chromatide**.

|Étape|Nombre de chromosomes|Chromatides par chromosome|
|Avant réplication (G1)|46|1|
|Après la phase S|46|2|
|Après la méiose I|23|2|
|Après la méiose II|23|1|
@meiose
!R Méiose I sépare les homologues (on passe à n = 23, chromosomes encore doubles). Méiose II sépare les chromatides.
!P Ne pas confondre nombre de chromosomes et quantité d'ADN : après la méiose I, il y a 23 chromosomes mais encore 2 chromatides chacun.
`;

COURS_SRC.ch=`
# L'atome {ch-atome}
## Constitution de l'atome {ch-noyau}
Un atome est formé d'un **noyau** et d'**électrons**.
- Le noyau contient des **protons** (charge +) et des **neutrons** (sans charge) : ce sont les **nucléons**.
- Le **numéro atomique Z** est le **nombre de protons**. Il définit l'élément chimique (Z = 6 : carbone ; Z = 8 : oxygène).
- Le **nombre de masse A** est le **nombre de nucléons** (protons + neutrons). Le nombre de neutrons vaut N = A − Z.
- Un atome neutre possède autant d'électrons que de protons, soit Z électrons.

On note un noyau avec A en haut et Z en bas à gauche du symbole, par exemple carbone 12 : A = 12, Z = 6.

Les **isotopes** sont des atomes de **même Z** mais de **A différent** (nombre de neutrons différent) : carbone 12 et carbone 14, iode 127 et iode 131. Ils ont les mêmes propriétés chimiques.
@atome
!R Z = nombre de protons (il définit l'élément). A = protons + neutrons. Isotopes : même Z, A différent.
## Électrons et classification périodique {ch-elec}
Les électrons se répartissent en **couches** (K, L, M…) et en sous-couches (s, p, d). Les électrons de la dernière couche, les **électrons de valence**, déterminent la réactivité chimique.

La **classification périodique** range les éléments par Z croissant. Les éléments d'une même **colonne** ont le même nombre d'électrons de valence et des propriétés chimiques voisines.

L'**électronégativité** mesure la capacité d'un atome à attirer vers lui les électrons d'une liaison. Elle **augmente vers la droite** d'une période et **vers le haut** d'une colonne. Valeurs à connaître (échelle de Pauling) :

|Élément|F|O|N|Cl|C|H|
|Électronégativité|4,0|3,5|3,0|3,2|2,5|2,1|
@eneg
!R Électronégativité : F > O > N ≈ Cl > C > H.

# Les liaisons chimiques {ch-liai}
## La liaison covalente {ch-cov}
Dans une **liaison covalente**, deux atomes **mettent en commun une paire d'électrons** (en général un électron apporté par chacun). Une double liaison met en commun deux paires, une triple liaison trois paires.

Si les deux atomes ont la même électronégativité (C–C, H–H), les électrons sont partagés également : la liaison est **apolaire**.

Si l'un est plus électronégatif, il attire davantage la paire d'électrons : la liaison est **polarisée**. L'atome le plus électronégatif porte une **charge partielle négative (δ−)**, l'autre une charge partielle positive (δ+).
!E Dans O–H, l'oxygène (3,5) est bien plus électronégatif que l'hydrogène (2,1) : la densité électronique est attirée vers O, qui porte δ−, et H porte δ+. La molécule d'eau est donc polaire.
@h2o
Si la différence d'électronégativité est très grande (plus de 1,7 environ), un électron est carrément **transféré** : on obtient deux ions et une **liaison ionique** (Na⁺ Cl⁻).
@polar
!R Covalente = paire d'électrons partagée. Polarisée si les électronégativités diffèrent : δ− sur l'atome le plus électronégatif.
## Géométrie des molécules {ch-geo}
Les paires d'électrons autour d'un atome se repoussent et s'écartent au maximum (théorie VSEPR) :
- **CH₄** (4 liaisons) : **tétraèdre**, angles de 109,5° ;
- **H₂O** (2 liaisons + 2 doublets non liants) : molécule **coudée**, angle d'environ 104,5° ;
- **NH₃** (3 liaisons + 1 doublet) : pyramide ;
- **CO₂** : molécule linéaire, donc apolaire malgré ses liaisons polarisées.
@geo
## Les liaisons faibles {ch-faibles}
Entre molécules (ou entre parties d'une grosse molécule), il existe des interactions plus faibles que la liaison covalente :
- la **liaison hydrogène** : entre un H lié à un atome très électronégatif (O, N) et un autre atome électronégatif portant un doublet. Elle explique les propriétés de l'eau, l'appariement des bases de l'ADN et les structures secondaires des protéines ;
- les **interactions ioniques** entre charges opposées ;
- les **forces de Van der Waals**, très faibles, entre toutes les molécules proches ;
- l'**effet hydrophobe** : les molécules apolaires se regroupent dans l'eau.
!R Liaison hydrogène : H lié à O ou N, attiré par un autre O ou N. Elle structure l'eau, l'ADN et les protéines.

# Acides et bases {ch-ab}
## Définitions et pH {ch-ph}
Selon **Brønsted** :
- un **acide** est une espèce capable de **céder un proton H⁺** ;
- une **base** est une espèce capable de **capter un proton H⁺**.

Un acide AH et sa base conjuguée A⁻ forment un **couple acide/base** : AH ⇌ A⁻ + H⁺.

Le **pH** mesure l'acidité d'une solution aqueuse :
!F pH = −log [H₃O⁺], et donc [H₃O⁺] = 10^(−pH)
!E [H₃O⁺] = 10⁻³ mol/L donne pH = 3 (solution acide). [H₃O⁺] = 10⁻⁷ mol/L donne pH = 7 (neutre à 25 °C).
L'eau se dissocie légèrement : **Ke = [H₃O⁺] × [OH⁻] = 10⁻¹⁴** à 25 °C, d'où pH + pOH = 14.

Une solution est **acide** si pH < 7, **neutre** si pH = 7, **basique** si pH > 7. Une unité de pH correspond à un facteur **10** sur [H₃O⁺].
@phs
!R pH = −log[H₃O⁺]. Une unité de pH = facteur 10 de concentration en H₃O⁺.
## Force des acides : Ka et pKa {ch-pka}
Un **acide fort** se dissocie **totalement** dans l'eau (HCl, HNO₃, H₂SO₄ pour sa première acidité). Un **acide faible** ne se dissocie que **partiellement** (acide acétique, acide carbonique, acides aminés).

La force d'un acide faible est mesurée par sa **constante d'acidité Ka** :
!F Ka = [A⁻] × [H₃O⁺] / [AH], et pKa = −log Ka
**Plus le pKa est petit, plus l'acide est fort.** Pour un couple donné : à pH < pKa, la forme acide AH domine ; à pH > pKa, la forme basique A⁻ domine ; à pH = pKa, les deux sont en quantités égales.
@pka
## Calculer le pH d'une solution {ch-calc}
|Solution (concentration C)|Formule du pH|
|Acide fort|pH = −log C|
|Base forte|pH = 14 + log C|
|Acide faible|pH = ½ (pKa − log C)|
|Base faible|pH = 7 + ½ (pKa + log C)|
!E Acide faible de pKa 4,8 à C = 0,1 mol/L : pH = ½ (4,8 − log 0,1) = ½ (4,8 + 1) = 2,9. Un acide fort à la même concentration donnerait pH = 1.
La formule de l'acide faible n'est valable que si l'acide est peu dissocié (en pratique si pH < pKa − 1).
!R Acide faible : pH = ½ (pKa − log C).
!P log C est négatif pour C < 1 : « − log C » ajoute donc une valeur positive.
## Henderson-Hasselbalch et solutions tampons {ch-tampon}
Pour un mélange d'un acide faible AH et de sa base conjuguée A⁻ :
!F pH = pKa + log ([A⁻] / [AH])
!E Si [A⁻] = 10 × [AH] : pH = pKa + log 10 = pKa + 1. Si [A⁻] = [AH] : pH = pKa.
Une **solution tampon** contient un acide faible et sa base conjuguée en quantités voisines. Son pH varie **peu** quand on ajoute un peu d'acide ou de base, ou quand on dilue. Le tampon est le plus efficace quand **pH = pKa**, et il reste efficace sur environ **pKa ± 1**.

Lors du **titrage** d'un acide faible par une base forte :
@ph
- au départ, le pH est celui de l'acide faible ;
- à la **demi-équivalence** (la moitié de l'acide a réagi), [A⁻] = [AH] et **pH = pKa** : c'est ainsi qu'on mesure un pKa ;
- autour de ce point, la courbe est presque plate : c'est la **zone tampon** ;
- à l'**équivalence**, le pH fait un **saut** ; pour un acide faible, le pH à l'équivalence est **supérieur à 7**.
!R Henderson-Hasselbalch : pH = pKa + log([A⁻]/[AH]). À la demi-équivalence, pH = pKa. Tampon efficace sur pKa ± 1.
## Le tampon bicarbonate du sang {ch-sang}
Le pH du sang artériel est maintenu entre **7,38 et 7,42**. Le principal tampon est le couple **CO₂ / HCO₃⁻** (dioxyde de carbone dissous / ion bicarbonate), de **pKa = 6,1** :
!F pH = 6,1 + log ([HCO₃⁻] / [CO₂])
!E À pH 7,4 : log ([HCO₃⁻]/[CO₂]) = 7,4 − 6,1 = 1,3, donc le rapport vaut 10^1,3 ≈ 20. Il y a 20 fois plus de bicarbonates que de CO₂ dissous.
@bic
Ce tampon est très efficace bien que son pKa soit loin de 7,4, parce que ses deux composantes sont **régulées** : le **CO₂ par les poumons** (ventilation, en quelques minutes) et les **bicarbonates par les reins** (en quelques jours).
- **Acidose** (pH < 7,38) : respiratoire si le CO₂ augmente ; métabolique si les bicarbonates baissent.
- **Alcalose** (pH > 7,42) : respiratoire si le CO₂ baisse (hyperventilation) ; métabolique si les bicarbonates augmentent.
!R Sang : pH 7,4 ; pKa (CO₂/HCO₃⁻) = 6,1 ; rapport [HCO₃⁻]/[CO₂] = 20. CO₂ réglé par les poumons, HCO₃⁻ par les reins.

# Oxydoréduction {ch-redox}
## Oxydants et réducteurs {ch-ox}
Une réaction d'**oxydoréduction** est un **transfert d'électrons**.
- Un **réducteur** est une espèce qui **cède des électrons**. En les cédant, il **est oxydé**.
- Un **oxydant** est une espèce qui **capte des électrons**. En les captant, il **est réduit**.
- **Oxydation = perte d'électrons. Réduction = gain d'électrons.**

Chaque oxydant forme avec son réducteur conjugué un **couple redox** : Ox + n e⁻ ⇌ Red. Exemples : Fe³⁺/Fe²⁺, O₂/H₂O, NAD⁺/NADH.

En biologie, le **NADH** est un **réducteur** : il cède ses électrons à la chaîne respiratoire et redevient NAD⁺ (forme oxydée). L'**oxygène** est l'oxydant final, réduit en eau.

Le **potentiel standard E°** mesure le pouvoir oxydant d'un couple : plus E° est élevé, plus l'oxydant est fort. Les électrons vont spontanément du couple de plus bas E° vers le couple de plus haut E°.
@redox
!R Réducteur : cède des électrons et s'oxyde. Oxydant : capte des électrons et se réduit.
!P Moyen mnémotechnique : « le réducteur réduit l'autre, donc lui-même s'oxyde ».

# Stéréochimie {ch-stereo}
## Chiralité et carbone asymétrique {ch-chir}
Une molécule est **chirale** si elle n'est **pas superposable à son image dans un miroir**, comme une main gauche et une main droite.

La cause la plus fréquente est un **carbone asymétrique** (noté C*) : un carbone lié à **quatre substituants tous différents**.
!E Dans l'alanine, le carbone α porte H, CH₃, NH₂ et COOH : c'est un C*. Dans la glycine, il porte deux H : pas de C*.
@cstar
!R Carbone asymétrique : 4 substituants différents. Il rend la molécule chirale.
## Énantiomères et diastéréoisomères {ch-enan}
Les **stéréoisomères** ont la même formule et les mêmes liaisons, mais une disposition différente dans l'espace.

Les **énantiomères** sont des stéréoisomères **images l'un de l'autre dans un miroir**, non superposables.
@enan
- Ils ont les **mêmes propriétés physiques** (température de fusion, solubilité) et chimiques face à des réactifs non chiraux.
- **Seule différence** : ils dévient la lumière polarisée d'un **même angle mais en sens opposé** (pouvoir rotatoire + ou −).
- En biologie, leurs effets peuvent être **très différents**, car les récepteurs et les enzymes sont eux-mêmes chiraux. Exemple historique : la thalidomide.
- Un mélange 50/50 des deux énantiomères est un **mélange racémique** : il n'a pas de pouvoir rotatoire.

Les **diastéréoisomères** sont des stéréoisomères qui **ne sont pas** images l'un de l'autre dans un miroir. Ils ont des propriétés physiques **différentes**.
!R Énantiomères : images miroir, mêmes propriétés physiques sauf le sens du pouvoir rotatoire. Racémique = mélange 50/50.
## Nombre de stéréoisomères et nomenclature {ch-nomb}
Une molécule à **n carbones asymétriques** possède **au maximum 2ⁿ stéréoisomères**.
!E 3 C* : au maximum 2³ = 8 stéréoisomères (4 couples d'énantiomères).
Ce nombre peut être plus petit si la molécule possède une symétrie interne : il existe alors des composés **méso**, qui ont des C* mais ne sont pas chiraux (exemple : l'acide tartrique, 2 C* mais seulement 3 stéréoisomères).

**Nomenclature R/S (règles de Cahn-Ingold-Prelog)** : on classe les 4 substituants par numéro atomique décroissant, on regarde la molécule avec le substituant de plus faible priorité vers l'arrière, et on lit le sens 1 → 2 → 3 : sens horaire = **R**, sens antihoraire = **S**.

**Nomenclature D/L** (représentation de Fischer), utilisée pour les sucres et les acides aminés : elle dépend de la position du groupe OH (sucres) ou NH₂ (acides aminés) sur le carbone asymétrique de référence.

Pour les doubles liaisons C=C, on parle d'isomérie **Z/E** (anciennement cis/trans).
!R n carbones asymétriques : au maximum 2ⁿ stéréoisomères.

# Réactivité en chimie organique {ch-reac}
## Les fonctions organiques {ch-fonc}
@fonc
|Fonction|Groupe|Exemple|
|Alcool|–OH|éthanol|
|Aldéhyde|–CHO|glucose (forme ouverte)|
|Cétone|C=O au milieu de la chaîne|acétone, fructose|
|Acide carboxylique|–COOH|acide acétique|
|Ester|–COO–|triglycérides|
|Amine|–NH₂|acides aminés|
|Amide|–CO–NH–|liaison peptidique|
## Nucléophiles et électrophiles {ch-nuc}
- Un **nucléophile** est riche en électrons (doublet libre ou charge négative : OH⁻, NH₃, H₂O). Il attaque les zones pauvres en électrons.
- Un **électrophile** est pauvre en électrons (carbone lié à un atome électronégatif, carbocation, H⁺). Il est attaqué par les nucléophiles.
## Les substitutions nucléophiles SN1 et SN2 {ch-sn}
Dans une **substitution nucléophile**, un nucléophile remplace un **groupe partant** (souvent un halogène) fixé sur un carbone.

**SN2 (bimoléculaire)** :
- se fait en **une seule étape** : le nucléophile attaque le carbone **du côté opposé** au groupe partant, pendant que celui-ci s'en va ;
- la vitesse dépend des **deux réactifs** : v = k [substrat] [nucléophile], réaction d'**ordre 2** ;
- la configuration du carbone est **inversée**, comme un parapluie qui se retourne : c'est l'**inversion de Walden**. Un énantiomère pur donne un produit pur, de configuration inversée ;
- favorisée sur les carbones **primaires** (peu encombrés) et par un bon nucléophile.
@sn2

**SN1 (monomoléculaire)** :
- se fait en **deux étapes** : le groupe partant s'en va d'abord en formant un **carbocation** plan, puis le nucléophile l'attaque ;
- la vitesse ne dépend que du **substrat** : v = k [substrat], réaction d'**ordre 1** ;
- le carbocation plan peut être attaqué des deux côtés : on obtient un **mélange racémique** (racémisation) ;
- favorisée sur les carbones **tertiaires** (carbocation stabilisé) et dans les solvants polaires protiques.

@sn1

|Critère|SN1|SN2|
|Étapes|2 (carbocation)|1|
|Ordre|1|2|
|Stéréochimie|racémisation|inversion de Walden|
|Substrat favorable|tertiaire|primaire|
!R SN2 : une étape, ordre 2, inversion de Walden. SN1 : carbocation, ordre 1, racémique.
!P Le mélange racémique est la marque de la SN1, pas de la SN2.
`;
COURS_SRC.ph=`
# Le neurone au repos {ph-repos}
## Structure du neurone {ph-neur}
Le **neurone** est la cellule qui transmet l'information nerveuse sous forme de signaux électriques. Il comprend :
- les **dendrites**, qui reçoivent les signaux d'autres neurones ;
- le **corps cellulaire** (soma), qui contient le noyau ;
- l'**axone**, long prolongement qui conduit le signal ; il est souvent entouré d'une gaine de **myéline**, interrompue régulièrement par les **nœuds de Ranvier** ;
- les **terminaisons axonales**, qui transmettent le signal à la cellule suivante par une **synapse**.

La myéline est produite par les **cellules de Schwann** dans les nerfs périphériques et par les **oligodendrocytes** dans le cerveau et la moelle.
@neur
## Le potentiel de repos {ph-pr}
Au repos, l'intérieur du neurone est **négatif** par rapport à l'extérieur : le **potentiel de repos** vaut environ **−70 mV**.
@pa
Il repose sur deux éléments :
- des **gradients de concentration** : beaucoup de **K⁺ dedans** (140 mmol/L contre 5 dehors) et beaucoup de **Na⁺ dehors** (145 contre 15 dedans). Ils sont entretenus par la **pompe Na⁺/K⁺-ATPase** ;
- une **perméabilité sélective** : au repos, la membrane est surtout perméable au **K⁺**, grâce à des **canaux de fuite** potassiques toujours ouverts.

Le K⁺ sort donc selon son gradient, emportant des charges positives : l'intérieur devient négatif. Le potentiel de repos est proche du potentiel d'équilibre du K⁺ (environ −90 mV), un peu moins négatif car une petite fuite de Na⁺ existe aussi.
!R Repos : environ −70 mV, intérieur négatif. Dû surtout à la sortie de K⁺ par les canaux de fuite.
## Effet de la kaliémie {ph-kal}
La **kaliémie** est la concentration de K⁺ dans le plasma (normale : 3,5 à 5 mmol/L).

En cas d'**hyperkaliémie** (K⁺ extracellulaire élevé), le gradient de K⁺ entre l'intérieur et l'extérieur **diminue**. D'après la loi de Nernst, E(K) devient **moins négatif**, et le potentiel de repos aussi : la membrane est **dépolarisée**.
!E K⁺ extérieur passant de 5 à 8 mmol/L : E(K) passe de −89 mV à environ −76 mV.
Conséquence : les cellules excitables, notamment **cardiaques**, fonctionnent mal. L'hyperkaliémie peut provoquer des **troubles du rythme** graves, voire un arrêt cardiaque. À l'inverse, l'**hypokaliémie** hyperpolarise les cellules.
!R Hyperkaliémie → potentiel de repos moins négatif (dépolarisation) → risque cardiaque.

# Le potentiel d'action {ph-pa}
## Déroulement du potentiel d'action {ph-padeb}
Le **potentiel d'action (PA)** est une inversion brève (environ 1 à 2 ms) et stéréotypée du potentiel de membrane.
@pa
**1. Seuil.** Une stimulation dépolarise la membrane. Si elle atteint le **seuil** (environ **−55 mV**), le PA se déclenche.

**2. Dépolarisation.** Les **canaux Na⁺ voltage-dépendants** s'ouvrent. Le **Na⁺ entre massivement** dans la cellule, selon son gradient électrochimique. L'entrée de Na⁺ dépolarise encore, ce qui ouvre encore plus de canaux : c'est un emballement (rétroaction positive). Le potentiel monte jusqu'à environ **+30 mV** (vers E(Na) ≈ +60 mV, sans l'atteindre).

**3. Repolarisation.** Deux événements font redescendre le potentiel :
- les canaux Na⁺ se **ferment par inactivation** ;
- les **canaux K⁺ voltage-dépendants** s'ouvrent, avec un léger retard : le **K⁺ sort** et le potentiel redescend.

**4. Hyperpolarisation.** Les canaux K⁺ se referment lentement : le potentiel descend un peu en dessous du repos (vers −80 mV), puis revient à −70 mV.
@pacan

La **pompe Na⁺/K⁺** ne participe pas directement au PA : elle restaure les gradients sur le long terme. Un seul PA ne déplace qu'une quantité infime d'ions.
!R Seuil −55 mV. Dépolarisation = entrée de Na⁺. Repolarisation = sortie de K⁺ (et inactivation des canaux Na⁺).
!P La repolarisation n'est pas due à la pompe Na⁺/K⁺, mais à l'ouverture des canaux K⁺ voltage-dépendants.
## Loi du tout ou rien et codage {ph-tout}
Le PA obéit à la **loi du tout ou rien** : si le seuil n'est pas atteint, rien ne se passe ; s'il est atteint, le PA a **toujours la même amplitude**, quelle que soit l'intensité de la stimulation.

Comment le neurone code-t-il alors l'intensité d'un stimulus ? Par la **fréquence** des PA : un stimulus plus fort déclenche des PA **plus rapprochés**. C'est le **codage en fréquence**.
!R Tout ou rien : amplitude du PA constante. L'intensité est codée par la fréquence des PA.
## Les périodes réfractaires {ph-refr}
Juste après un PA, le neurone ne peut pas en produire un autre normalement.
- **Période réfractaire absolue** : les canaux Na⁺ sont **inactivés** et ne peuvent pas se rouvrir tout de suite. **Aucun PA** n'est possible, **quelle que soit l'intensité** de la stimulation.
- **Période réfractaire relative** : une partie des canaux Na⁺ est récupérée, mais des canaux K⁺ sont encore ouverts (hyperpolarisation). Un PA est possible avec une stimulation **plus forte** que la normale.
@refr

Rôles : les périodes réfractaires imposent un **sens unique** de propagation (le PA ne peut pas revenir en arrière) et **limitent la fréquence** maximale des PA.
!R Réfractaire absolue : canaux Na⁺ inactivés, aucun PA possible. Relative : PA possible avec un stimulus plus fort.
## Propagation et myéline {ph-myel}
Le PA se propage le long de l'axone : la dépolarisation d'une zone dépolarise la zone voisine jusqu'au seuil.

Sur une fibre **non myélinisée**, le PA est régénéré de proche en proche, sur toute la longueur : la conduction est **lente** (0,5 à 2 m/s).

Sur une fibre **myélinisée**, la myéline **isole** électriquement la membrane, et les canaux Na⁺ sont **concentrés aux nœuds de Ranvier**. Le PA n'est régénéré qu'aux nœuds : il « **saute** » d'un nœud au suivant. C'est la **conduction saltatoire**. Elle est :
- beaucoup plus **rapide** (jusqu'à 100 m/s ou plus) ;
- plus **économe** en énergie, car moins d'ions traversent la membrane.
@salt

La vitesse augmente aussi avec le **diamètre** de l'axone. Les maladies qui détruisent la myéline (comme la sclérose en plaques) ralentissent ou bloquent la conduction.
!R Myéline : conduction saltatoire de nœud de Ranvier en nœud de Ranvier, plus rapide et plus économe.
## La synapse chimique {ph-syn}
À la synapse, l'arrivée du PA dans la terminaison ouvre des **canaux calciques** : le **Ca²⁺ entre** et déclenche l'**exocytose** des vésicules contenant le **neurotransmetteur** (acétylcholine, glutamate, GABA…). Le neurotransmetteur traverse la fente synaptique et se fixe sur des **récepteurs** de la cellule suivante, ce qui l'excite ou l'inhibe. Il est ensuite dégradé (l'acétylcholinestérase dégrade l'acétylcholine) ou recapté.
@syn

# Le cœur et la circulation {ph-coeur}
## Anatomie et circulations {ph-circ}
Le cœur est une double pompe formée de quatre cavités : deux **oreillettes** (OD et OG) en haut, deux **ventricules** (VD et VG) en bas. Le cœur droit et le cœur gauche ne communiquent pas entre eux.
@circ
**Petite circulation (pulmonaire)** : le sang pauvre en O₂ arrive dans l'**oreillette droite** par les **veines caves**, passe dans le **ventricule droit**, qui l'envoie aux poumons par l'**artère pulmonaire**. Il s'y charge en O₂ et revient par les **veines pulmonaires** dans l'**oreillette gauche**.

**Grande circulation (systémique)** : le sang **oxygéné** passe de l'oreillette gauche au **ventricule gauche**, qui l'éjecte dans l'**aorte** vers tous les organes. Il revient par les veines caves.

Les **valves** empêchent le reflux : tricuspide (OD-VD), mitrale (OG-VG), pulmonaire (VD-artère pulmonaire), aortique (VG-aorte).

Le ventricule gauche a une paroi **plus épaisse** que le droit, car il doit vaincre une pression bien plus élevée (environ 120 mmHg contre 25 mmHg).
!R Le sang oxygéné sort par le ventricule gauche et l'aorte. Artère = sang qui part du cœur (l'artère pulmonaire transporte du sang pauvre en O₂).
!P « Artère » ne veut pas dire « sang oxygéné » : l'artère pulmonaire transporte du sang pauvre en O₂, les veines pulmonaires du sang oxygéné.
## Débit cardiaque {ph-dc}
Le **débit cardiaque (DC)** est le volume de sang éjecté par chaque ventricule en une minute :
!F DC = FC × VES
- **FC** : fréquence cardiaque (environ 70 battements/min au repos) ;
- **VES** : volume d'éjection systolique, le volume éjecté à chaque battement (environ 70 mL). VES = volume télédiastolique − volume télésystolique.
!E 70 battements/min × 70 mL = 4 900 mL/min, soit environ 5 L/min au repos. À l'effort, le débit peut atteindre 20 à 25 L/min.
@dcb
La **fraction d'éjection** est la part du volume télédiastolique éjectée à chaque battement : normalement environ 60 %.

La **pression artérielle moyenne** dépend du débit et des résistances : PA = DC × RPT (résistances périphériques totales).
!R DC = FC × VES ≈ 5 L/min au repos.
## Régulation du volume d'éjection : loi de Starling {ph-starling}
Le VES dépend de trois facteurs :
- la **précharge** : le remplissage du ventricule en fin de diastole, lié au **retour veineux** ;
- la **contractilité** : la force intrinsèque de contraction (augmentée par le système sympathique) ;
- la **postcharge** : la résistance que le ventricule doit vaincre pour éjecter (pression aortique).

La **loi de Frank-Starling** : plus le ventricule est **rempli**, plus ses fibres sont **étirées**, et plus elles se contractent **fort**. Une augmentation du retour veineux entraîne donc une **augmentation du VES**. Ainsi, le cœur éjecte automatiquement ce qu'il reçoit, et les deux ventricules restent équilibrés.
@sta

La **fréquence cardiaque** est réglée par le **système nerveux autonome** : le sympathique l'accélère (noradrénaline), le parasympathique la ralentit (nerf vague, acétylcholine).
!R Starling : plus de retour veineux → fibres plus étirées → contraction plus forte → VES augmenté.

# La respiration {ph-resp}
## Ventilation et échanges gazeux {ph-vent}
La **ventilation** renouvelle l'air des alvéoles pulmonaires. L'inspiration est active (contraction du diaphragme) ; l'expiration au repos est passive.

Dans les alvéoles, les gaz diffusent selon leur gradient de pression partielle :
- l'**O₂** passe de l'alvéole vers le sang ;
- le **CO₂** passe du sang vers l'alvéole.

Transport dans le sang :
- l'**O₂** est transporté à 98 % par l'**hémoglobine** des globules rouges ;
- le **CO₂** est transporté surtout sous forme de **bicarbonates (HCO₃⁻)**, un peu dissous et un peu fixé à l'hémoglobine.

Valeurs normales dans le sang artériel : **PaO₂ ≈ 80 à 100 mmHg**, **PaCO₂ ≈ 40 mmHg** (35 à 45), **pH 7,38 à 7,42**, **HCO₃⁻ ≈ 24 mmol/L**.
## Ventilation et équilibre acido-basique {ph-acido}
Le CO₂ réagit avec l'eau pour former de l'acide carbonique, qui libère des protons :
!F CO₂ + H₂O ⇌ H₂CO₃ ⇌ HCO₃⁻ + H⁺
Donc **plus il y a de CO₂, plus le sang est acide**.

**Hypoventilation** (respiration insuffisante : sédatifs, maladie pulmonaire, épuisement) : le CO₂ n'est plus assez éliminé, la **PaCO₂ augmente**, le **pH baisse** : c'est une **acidose respiratoire**. Les reins compensent en quelques jours en **retenant des bicarbonates**.

**Hyperventilation** (anxiété, altitude, douleur) : trop de CO₂ est éliminé, la **PaCO₂ baisse**, le **pH monte** : c'est une **alcalose respiratoire**.

Inversement, en cas d'**acidose métabolique** (acidocétose diabétique, insuffisance rénale), les poumons compensent en **hyperventilant** pour éliminer du CO₂.

|Trouble|pH|Anomalie primaire|Compensation|
|Acidose respiratoire|bas|PaCO₂ haute|reins : HCO₃⁻ augmente|
|Alcalose respiratoire|haut|PaCO₂ basse|reins : HCO₃⁻ diminue|
|Acidose métabolique|bas|HCO₃⁻ bas|poumons : hyperventilation|
|Alcalose métabolique|haut|HCO₃⁻ haut|poumons : hypoventilation|
@acido
!R Hypoventilation → CO₂ augmente → acidose respiratoire. Hyperventilation → alcalose respiratoire.

# Le rein {ph-rein}
## Le néphron {ph-nephron}
Chaque rein contient environ **un million de néphrons** : le néphron est l'**unité fonctionnelle** du rein. Il comprend :
- le **glomérule**, un peloton de capillaires entouré de la capsule de Bowman, où le plasma est **filtré** ;
- le **tubule contourné proximal**, qui **réabsorbe** l'essentiel de l'eau, du Na⁺, la totalité du glucose et des acides aminés ;
- l'**anse de Henlé**, qui permet de concentrer l'urine ;
- le **tubule contourné distal** et le **tube collecteur**, où se fait l'ajustement fin, sous le contrôle des hormones (aldostérone pour le Na⁺ et le K⁺, ADH pour l'eau).
@neph
## Les trois mécanismes {ph-filt}
- **Filtration glomérulaire** : environ **120 mL/min**, soit **180 L de filtrat par jour**. Les cellules sanguines et les grosses protéines ne sont pas filtrées.
- **Réabsorption** : plus de 99 % du filtrat retourne dans le sang.
- **Sécrétion** : certaines substances passent activement du sang vers le tubule (H⁺, K⁺, médicaments).

On obtient environ **1,5 L d'urine par jour**.

Rôles du rein : équilibre de l'**eau** et des **électrolytes** (Na⁺, K⁺), équilibre **acido-basique** (élimination des H⁺, réabsorption et production des bicarbonates), élimination des **déchets** (urée, créatinine, acide urique), fonctions **hormonales** (érythropoïétine ou EPO, rénine, activation de la vitamine D).

Le glucose est normalement réabsorbé en totalité. Au-delà d'une glycémie d'environ 1,8 g/L, les transporteurs sont saturés et le glucose apparaît dans les urines (glycosurie), comme dans le diabète.
!R Néphron = unité fonctionnelle du rein. Filtration environ 120 mL/min (180 L/j), urine environ 1,5 L/j.

# La régulation de la glycémie {ph-gly}
## Insuline et glucagon {ph-insu}
La **glycémie** (taux de glucose dans le sang) est maintenue autour de **1 g/L** (environ 5 mmol/L) à jeun. Le cerveau dépend du glucose : la régulation est vitale.

Le **pancréas endocrine** contient les **îlots de Langerhans**, qui sécrètent deux hormones antagonistes.

**L'insuline** (cellules **β**) est la **seule hormone hypoglycémiante**. Sécrétée après un repas, quand la glycémie monte :
- elle fait entrer le glucose dans les **muscles** et le **tissu adipeux** (transporteurs GLUT4) ;
- elle stimule le **stockage** : glycogène dans le foie et les muscles (glycogénogenèse), triglycérides dans le tissu adipeux (lipogenèse) ;
- elle inhibe la production de glucose par le foie.

**Le glucagon** (cellules **α**) est **hyperglycémiant**. Sécrété à jeun, quand la glycémie baisse, il agit surtout sur le **foie** :
- **glycogénolyse** : dégradation du glycogène en glucose ;
- **néoglucogenèse** : fabrication de glucose à partir d'acides aminés, de lactate ou de glycérol.
@gly

D'autres hormones sont hyperglycémiantes : adrénaline, cortisol, hormone de croissance.

**Diabète de type 1** : destruction auto-immune des cellules β, plus d'insuline (traitement : injections d'insuline). **Diabète de type 2** : résistance des tissus à l'insuline, puis épuisement progressif des cellules β, souvent associé au surpoids.
!R Insuline : cellules β, seule hormone hypoglycémiante. Glucagon : cellules α, hyperglycémiant (glycogénolyse, néoglucogenèse).
!P Ne pas inverser α et β : β pour l'insuline (« baisse »), α pour le glucagon.
`;

COURS_SRC.bs=`
# Décrire des données {bs-desc}
## Les types de variables {bs-var}
Une **variable** est une caractéristique mesurée sur des individus.

**Variables qualitatives** : leurs valeurs sont des catégories (modalités).
- **Nominales** : catégories sans ordre (groupe sanguin, sexe, couleur des yeux).
- **Ordinales** : catégories **ordonnées** (stade d'un cancer I à IV, niveau de douleur faible/moyen/fort, mention au bac).

**Variables quantitatives** : leurs valeurs sont des nombres mesurés.
- **Discrètes** : valeurs entières dénombrables (nombre d'enfants, nombre de crises par mois).
- **Continues** : n'importe quelle valeur dans un intervalle (taille, poids, glycémie).

@vars
Le type de variable détermine les outils : on ne calcule pas de moyenne sur une variable qualitative, même ordinale. On décrit une variable qualitative par des **effectifs** et des **pourcentages**.
!R Qualitative nominale (sans ordre), qualitative ordinale (ordonnée), quantitative discrète ou continue.
!P Un stade codé par des chiffres (I, II, III, IV) reste une variable qualitative ordinale : la « moyenne des stades » n'a pas de sens.
## Paramètres de position {bs-pos}
- La **moyenne** est la somme des valeurs divisée par leur nombre. Elle est **sensible aux valeurs extrêmes**.
- La **médiane** est la valeur qui partage la série **ordonnée** en deux moitiés égales. Pour un nombre impair de valeurs, c'est la valeur centrale ; pour un nombre pair, la moyenne des deux valeurs centrales. Elle est **peu sensible** aux valeurs extrêmes.
- Le **mode** est la valeur la plus fréquente.
@pos
!E Série 1 ; 3 ; 7 ; 8 ; 20. Médiane : la 3e valeur sur 5, soit 7. Moyenne : 39 / 5 = 7,8, tirée vers le haut par 20. Série 2 ; 4 ; 6 ; 8 : médiane = (4 + 6) / 2 = 5, moyenne = 5.
!R La médiane est robuste aux valeurs extrêmes ; la moyenne ne l'est pas. Toujours ordonner la série avant de chercher la médiane.
## Paramètres de dispersion {bs-disp}
- L'**étendue** : valeur maximale − valeur minimale.
- La **variance** : moyenne des carrés des écarts à la moyenne.
!F Variance s² = Σ (xi − m)² / n ; écart-type s = √(variance)
- L'**écart-type** s'exprime dans la **même unité** que les données : c'est la mesure de dispersion la plus utilisée.
- Les **quartiles** Q1 et Q3 délimitent les 25 % les plus bas et les 25 % les plus hauts ; l'**écart interquartile** Q3 − Q1 contient la moitié centrale des données.
@quart
On les représente par une **boîte à moustaches** : la boîte va de Q1 à Q3, le trait central est la médiane, et les moustaches vont vers le minimum et le maximum (selon les logiciels, vers des limites calculées avec l'écart interquartile).

Pour estimer la variance d'une population à partir d'un échantillon, on divise par **n − 1** au lieu de n.
!R Écart-type = racine de la variance, même unité que les données.

# Probabilités {bs-proba}
## Règles de base {bs-regles}
Une **probabilité** est un nombre entre **0** (événement impossible) et **1** (événement certain).
- Événement contraire : P(non A) = 1 − P(A).
- Réunion (A **ou** B) : P(A ∪ B) = P(A) + P(B) − P(A ∩ B). Si A et B sont **incompatibles** (ne peuvent pas se produire ensemble), P(A ∪ B) = P(A) + P(B).
- Intersection (A **et** B) pour des événements **indépendants** (l'un n'influence pas l'autre) :
!F P(A ∩ B) = P(A) × P(B)
!E Deux lancers d'un dé équilibré : P(deux 6) = 1/6 × 1/6 = 1/36. P(au moins un 6) = 1 − P(aucun 6) = 1 − (5/6)² = 11/36.
@venn
!R Événements indépendants : P(A et B) = P(A) × P(B). « Au moins un » : passer par l'événement contraire.
## Probabilités conditionnelles {bs-cond}
La probabilité de A **sachant** B (sachant que B est réalisé) est :
!F P(A | B) = P(A ∩ B) / P(B)
A et B sont indépendants si P(A | B) = P(A).
@condv

Le **théorème de Bayes** permet d'inverser le conditionnement : P(A | B) = P(B | A) × P(A) / P(B). C'est exactement ce qu'on fait pour passer de la sensibilité d'un test (P(test + | malade)) à sa valeur prédictive positive (P(malade | test +)).
!R P(A|B) = P(A∩B)/P(B). Attention : P(A|B) est en général différent de P(B|A).

# La loi normale {bs-normale}
## Propriétés de la loi normale {bs-norm}
La **loi normale** (ou de Laplace-Gauss) décrit de nombreuses variables biologiques continues (taille, pression artérielle, erreurs de mesure). Elle est définie par sa **moyenne μ** et son **écart-type σ**.

Sa courbe en **cloche** est **symétrique** autour de μ : moyenne, médiane et mode sont confondus.
@gauss
Proportions à connaître :
- environ **68 %** des valeurs entre μ − σ et μ + σ ;
- environ **95 %** des valeurs entre **μ − 1,96σ et μ + 1,96σ** (on arrondit souvent à 2σ) ;
- environ **99,7 %** entre μ − 3σ et μ + 3σ.

Il reste donc **2,5 %** des valeurs au-dessus de μ + 1,96σ et 2,5 % en dessous de μ − 1,96σ. En biologie médicale, les « valeurs normales » d'un examen correspondent souvent à cet intervalle à 95 % de la population saine.
!R Loi normale : 68 % dans μ ± σ ; 95 % dans μ ± 1,96σ ; 99,7 % dans μ ± 3σ.
## La loi normale centrée réduite {bs-z}
Pour comparer des valeurs, on les **centre** et on les **réduit** :
!F Z = (X − μ) / σ
Z suit la **loi normale centrée réduite** (moyenne 0, écart-type 1). Z indique de combien d'écarts-types une valeur s'éloigne de la moyenne.
@z
!E Taille moyenne 170 cm, écart-type 7 cm. Une personne de 184 cm : Z = (184 − 170) / 7 = 2. Elle fait partie d'environ 2,3 % des personnes les plus grandes (Z = 1,96 correspond à 2,5 %).

# Estimation {bs-estim}
## Échantillon et population {bs-ech}
On ne peut presque jamais mesurer toute une **population**. On étudie un **échantillon**, tiré au **hasard** pour être représentatif, et on en déduit des estimations des paramètres de la population.

La moyenne d'un échantillon m est une estimation de la moyenne de la population μ. Elle varie d'un échantillon à l'autre : c'est la **fluctuation d'échantillonnage**.

L'**erreur standard de la moyenne** (écart-type de la moyenne) mesure cette fluctuation :
!F Erreur standard = σ / √n
Plus l'échantillon est grand, plus la moyenne est précise.
@es
!P Ne pas confondre l'écart-type σ (dispersion des individus) et l'erreur standard σ/√n (précision de la moyenne).
## L'intervalle de confiance {bs-ic}
L'**intervalle de confiance à 95 % (IC 95 %)** d'une moyenne est un intervalle qui contient la vraie moyenne μ avec une confiance de 95 % :
!F IC 95 % = m ± 1,96 × σ / √n
Si σ est inconnu, on le remplace par l'écart-type s de l'échantillon (avec la loi de Student pour les petits échantillons).
Sa **largeur** est proportionnelle à **1/√n**.
!E Pour diviser la largeur de l'IC par 2, il faut multiplier √n par 2, donc **n par 4**. Pour la diviser par 3, il faut multiplier n par 9.
@ic
Pour une **proportion** p observée sur n individus : IC 95 % = p ± 1,96 × √(p(1 − p) / n).
!R IC 95 % = m ± 1,96 σ/√n. Largeur proportionnelle à 1/√n : n × 4 → largeur ÷ 2.

# Tests statistiques {bs-tests}
## Principe d'un test {bs-princ}
Un **test statistique** permet de décider si une différence observée (entre deux traitements, deux groupes) est **réelle** ou peut s'expliquer par le **hasard** (la fluctuation d'échantillonnage).

On pose deux hypothèses :
- **H₀ (hypothèse nulle)** : pas de différence (le traitement n'a pas d'effet) ;
- **H₁ (hypothèse alternative)** : il existe une différence.

On calcule, en supposant H₀ vraie, la probabilité d'observer un résultat au moins aussi extrême que celui obtenu : c'est la **p-value** (ou degré de signification).
- si **p < α** (souvent 5 %), on **rejette H₀** : la différence est dite **statistiquement significative** ;
- si **p ≥ α**, on **ne rejette pas** H₀ : on ne peut pas conclure à une différence (ce qui ne prouve pas qu'il n'y en a pas).
## Les deux risques d'erreur {bs-risques}
|Décision / Réalité|H₀ vraie|H₀ fausse|
|Rejeter H₀|erreur de 1re espèce (α)|bonne décision (puissance)|
|Ne pas rejeter H₀|bonne décision|erreur de 2e espèce (β)|

- Le **risque α** (première espèce) : **rejeter H₀ alors qu'elle est vraie**, c'est-à-dire conclure à tort à une différence (« faux positif » statistique). Il est **fixé à l'avance**, souvent à 5 %.
- Le **risque β** (deuxième espèce) : **ne pas rejeter H₀ alors qu'elle est fausse**, c'est-à-dire passer à côté d'une différence réelle (« faux négatif »).
- La **puissance** = **1 − β** : la probabilité de mettre en évidence une différence qui existe vraiment. On vise souvent 80 % ou 90 %.

@alpha
La puissance **augmente** quand :
- l'**effectif n** augmente (c'est le levier principal, d'où le calcul du nombre de sujets nécessaires avant un essai) ;
- la **différence réelle** (taille de l'effet) est grande ;
- la **variabilité** des mesures est faible ;
- le risque **α** est plus grand.
!R α : rejeter H₀ à tort. β : ne pas rejeter H₀ à tort. Puissance = 1 − β, augmente avec n.
## Bien interpréter la p-value {bs-p}
Avec **p = 0,03** et **α = 5 %** : p < α, on **rejette H₀**. La bonne lecture : si H₀ était vraie, on observerait un résultat au moins aussi extrême dans seulement 3 % des cas.

Les erreurs d'interprétation classiques :
- « Il y a 3 % de chances que H₀ soit vraie. » **Faux** : la p-value se calcule en supposant H₀ vraie, elle ne donne pas la probabilité de H₀.
- « Il y a 97 % de chances que le traitement soit efficace. » **Faux** pour la même raison.
- « L'effet est important. » **Faux** : une p-value très petite peut correspondre à un effet minuscule si l'effectif est énorme. **Significatif statistiquement ne veut pas dire important cliniquement** : il faut regarder la taille de l'effet et son intervalle de confiance.
- « p = 0,20, donc les traitements sont équivalents. » **Faux** : l'étude manque peut-être simplement de puissance.
!R La p-value est la probabilité d'un résultat au moins aussi extrême si H₀ est vraie. Ce n'est ni la probabilité que H₀ soit vraie, ni une mesure de l'importance de l'effet.

# Les tests diagnostiques {bs-diag}
## Le tableau de contingence {bs-tab}
Pour évaluer un test diagnostique, on l'applique à des malades et à des non-malades (le statut réel étant connu par un examen de référence, le « gold standard »).
@t2
- **VP** (vrais positifs) : malades avec un test positif.
- **FN** (faux négatifs) : malades avec un test négatif.
- **FP** (faux positifs) : non-malades avec un test positif.
- **VN** (vrais négatifs) : non-malades avec un test négatif.
## Sensibilité et spécificité {bs-sesp}
**Sensibilité (Se)** : probabilité que le test soit **positif chez un malade**.
!F Se = VP / (VP + FN)
**Spécificité (Sp)** : probabilité que le test soit **négatif chez un non-malade**.
!F Sp = VN / (VN + FP)
!E Avec le tableau : Se = 90 / (90 + 10) = 90 %. Sp = 860 / (860 + 40) ≈ 95,6 %.
@t2se
Sensibilité et spécificité sont des **qualités intrinsèques** du test : elles **ne dépendent pas de la prévalence** de la maladie.
- Un test très **sensible** rate peu de malades (peu de FN) : utile pour **dépister** et pour **éliminer** une maladie quand il est négatif.
- Un test très **spécifique** donne peu de fausses alertes (peu de FP) : utile pour **confirmer** une maladie quand il est positif.
!R Se = VP/(VP+FN), calculée chez les malades. Sp = VN/(VN+FP), calculée chez les non-malades. Elles ne dépendent pas de la prévalence.
!P Sensibilité : on regarde la colonne des malades. Spécificité : la colonne des non-malades. Ne jamais mélanger les colonnes.
## Valeurs prédictives {bs-vp}
Le patient, lui, se pose une autre question : « mon test est positif, quelle est la probabilité que je sois malade ? ». C'est la **valeur prédictive positive** (lecture du tableau en **ligne**).
!F VPP = VP / (VP + FP) ; VPN = VN / (VN + FN)
!E Avec le tableau : VPP = 90 / (90 + 40) = 90 / 130 ≈ 69 %. VPN = 860 / (860 + 10) ≈ 98,9 %.
@t2vp
- **VPP** : probabilité d'être malade quand le test est positif.
- **VPN** : probabilité de ne pas être malade quand le test est négatif.
!R VPP = VP/(VP+FP) : on lit la ligne « test positif ». VPN = VN/(VN+FN).
## Influence de la prévalence {bs-prev}
La **prévalence** est la proportion de malades dans la population testée. Contrairement à Se et Sp, **les valeurs prédictives dépendent de la prévalence**.

Reprenons le même test (Se = 90 %, Sp ≈ 95,6 %), mais dans une population de 10 000 personnes où la prévalence n'est que de **1 %** :
- 100 malades : 90 VP et 10 FN ;
- 9 900 non-malades : environ 440 FP (4,4 %) et 9 460 VN.
!E VPP = 90 / (90 + 440) ≈ 17 %. Dans le tableau de départ (prévalence 10 %), elle était de 69 %.
@prev
Quand la maladie devient **rare**, les faux positifs, issus de l'immense groupe des non-malades, deviennent **nombreux par rapport aux vrais positifs** : la **VPP chute**. À l'inverse, la VPN augmente.

C'est le **grand piège du dépistage** de masse : dans une population où la maladie est rare, la plupart des tests positifs sont des faux positifs, d'où la nécessité d'un **test de confirmation** très spécifique.
!R Prévalence qui baisse : VPP baisse, VPN augmente. Se et Sp ne changent pas.
!P Une VPP élevée dans une étude hospitalière (forte prévalence) ne sera pas retrouvée en dépistage dans la population générale.
`;
/* ---------- analyse du texte des cours ----------
   # Chapitre {id}   ## Section {id}   - puce   |a|b| tableau (1re ligne = en-tête)
   !R à retenir   !P piège   !F formule   !E exemple   @cle schéma   **gras** */
window.parseCours=function(src){
const chs=[];let ch=null,sec=null,list=null,tab=null;
const flush=()=>{list=null;tab=null};
src.split("\n").forEach(raw=>{const l=raw.trim();
if(!l){flush();return}
let m;
if(m=l.match(/^# (.+?) \{(.+)\}$/)){flush();ch={id:m[2],t:m[1],secs:[]};chs.push(ch);sec=null;return}
if(m=l.match(/^## (.+?) \{(.+)\}$/)){flush();sec={id:m[2],t:m[1],b:[]};ch.secs.push(sec);return}
if(!sec)return;
if(l.startsWith("- ")){tab=null;if(!list){list={k:"ul",items:[]};sec.b.push(list)}list.items.push(l.slice(2));return}
if(l.startsWith("|")){list=null;const cells=l.replace(/^\||\|$/g,"").split("|");if(!tab){tab={k:"tab",rows:[]};sec.b.push(tab)}tab.rows.push(cells);return}
flush();
if(m=l.match(/^!([RPFE]) (.+)$/)){sec.b.push({k:m[1],t:m[2]});return}
if(m=l.match(/^@(\w+)$/)){sec.b.push({k:"fig",s:m[1]});return}
sec.b.push({k:"p",t:l})});
return chs};
window.inl=t=>t.replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");
window.BOXL={R:"À retenir",P:"Piège",F:"Formule",E:"Exemple"};
window.renderBlocks=function(b){return b.map(x=>{
if(x.k==="p")return `<p>${inl(x.t)}</p>`;
if(x.k==="ul")return `<ul>${x.items.map(i=>`<li>${inl(i)}</li>`).join("")}</ul>`;
if(x.k==="tab")return `<div class="scroll"><table class="ctab"><thead><tr>${x.rows[0].map(c=>`<th>${inl(c)}</th>`).join("")}</tr></thead><tbody>${x.rows.slice(1).map(r=>`<tr>${r.map(c=>`<td>${inl(c)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
if(x.k==="fig")return `<figure class="cfig">${S[x.s]()}${CAP[x.s]?`<figcaption>${CAP[x.s]}</figcaption>`:""}</figure>`;
return `<div class="box b${x.k}"><span class="bl">${BOXL[x.k]}</span><div>${inl(x.t)}</div></div>`}).join("")};
window.plainBlocks=function(b){const s=t=>t.replace(/\*\*/g,"");return b.map(x=>x.k==="p"?s(x.t):x.k==="ul"?x.items.map(s).join(". "):x.k==="tab"?x.rows.map(r=>r.join(", ")).join(". "):x.k==="fig"?"":BOXL[x.k]+" : "+s(x.t)).filter(Boolean).join(". ")};
window.COURS={};for(const k in COURS_SRC)COURS[k]=parseCours(COURS_SRC[k]);
