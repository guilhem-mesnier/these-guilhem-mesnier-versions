/* Site de la thèse, interface 2 (4 décembre 2026). Un seul fichier, aucune dépendance.
   Les données viennent de donnees.js (fabriquer.py). Même gabarit pour l'édition publique et l'édition privée :
   seule la police change d'une édition à l'autre. */
(function(){
const R=document.documentElement,app=document.getElementById("app");
const MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const e=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const AUJ=new Date().toISOString().slice(0,10);
const col=id=>DATA.cols.find(c=>c.id===id);
const docs=DATA.docs,actuels=docs.filter(d=>!d.ancienne);
const pleines=DATA.cols.filter(c=>c.n);
const nb=(n,mot)=>`${n} ${mot}${n>1?"s":""}`;

/* Les images du kit : quatre versions (palette menthe ou mauve, mode clair ou sombre) */
const COLK={pilotage:["calendrier","calendrier"],lecture:["fiche-de-lecture","livre-et-note"],biblio:["pile-de-livres","pile-de-livres"],
 cifre:["toque","toque"],personnes:["groupe","groupe"],guides:["dossier","dossier"],article:["citation","guillemets"],enquete:["entretien","micro"]};
const v=()=>(R.dataset.pal==="mauve"?"mauve":"menthe")+"-"+(R.dataset.mode==="sombre"?"sombre":"clair");
const src=k=>`kit/${k}-${v()}.webp`;
const kit=(k,cls,alt)=>`<img class="kit ${cls||""}" data-k="${k}" src="${src(k)}" alt="${e(alt||"")}" loading="lazy" decoding="async">`;
const pic=(n,cls)=>kit("pictos/"+n,cls);
const des=(n,cls)=>kit("dessins/"+n,cls);
const affiche=(id,cls)=>kit("affiches/"+id,cls,(col(id)||{}).t);
function majImages(){
 document.querySelectorAll("img.kit[data-k]").forEach(i=>i.src=src(i.dataset.k));
 const logo="picto/papillon-menthe"+(R.dataset.pal==="mauve"?"-mauve":"")+".webp";
 document.querySelectorAll("img[data-logo]").forEach(i=>i.src=logo);document.querySelector("link[rel=icon]").href=logo;
 const m=document.querySelector("meta[name=theme-color]");if(m)m.content=getComputedStyle(R).getPropertyValue("--fond").trim()||"#F3FBF6";
 document.getElementById("mode").setAttribute("aria-label",R.dataset.mode==="sombre"?"Passer en mode clair":"Passer en mode sombre");
 document.querySelectorAll(".pal button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.pal===(R.dataset.pal||"menthe")))}

function dateFr(d,court){const [a,m,j]=d.split("-");return `${+j} ${MOIS[+m-1]}${court?"":" "+a}`}

/* Navigation : barre du haut (ordinateur) et onglets du bas (téléphone) */
const NAV=[["#/","miroir","Accueil"],["#/collections","dossier","Collections"],["#/tout","fiche-de-lecture","Documents"],["#/agenda","calendrier","Agenda"],["#/projet","puce-ia","Le projet"]];
document.getElementById("nav").innerHTML=NAV.map(n=>`<a href="${n[0]}">${pic(n[1])}<span>${n[2]}</span></a>`).join("");
document.getElementById("onglets").innerHTML=NAV.map(n=>`<a href="${n[0]}">${pic(n[1])}<span>${n[2]}</span></a>`).join("");

/* Briques */
function carte(d){const c=col(d.c);const neuf=(Date.now()-new Date(d.date))/864e5<10;
 return `<button class="doc" data-doc="${d.id}"><span class="vi"><img src="a/${d.id}.webp" alt="" loading="lazy" decoding="async">${d.ancienne?'<span class="badge anc">Version précédente</span>':neuf?'<span class="badge">Nouveau</span>':""}</span><b>${e(d.t)}</b><small>${dateFr(d.date)} · ${nb(d.pages,"page")}${c?" · "+e(c.t):""}</small></button>`}
function tuileCol(c){return `<a class="poster${c.n?"":" bientot"}" href="#/c/${c.id}">${affiche(c.id)}<span class="poster-pied"><b>${e(c.t)}</b><small>${c.n?nb(c.n,"document"):"À venir"}</small></span></a>`}
function rangee(kick,titre,lien,html,cls){return `<section class="rang"><div class="titre-rangee"><div><p class="kick">${kick}</p><h2 class="titre">${titre}</h2></div>${lien?`<a class="voir" href="${lien[0]}">${lien[1]} <span>→</span></a>`:""}</div>
 <div class="rail-cadre"><button class="fl g" aria-label="Précédent">‹</button><div class="rail ${cls||""}">${html}</div><button class="fl d" aria-label="Suivant">›</button></div></section>`}

/* Le carrousel de l'accueil */
function carrousel(){
 const slides=[...pleines,...DATA.cols.filter(c=>!c.n)].slice(0,8);
 return `<section class="caro" id="caro"><div class="caro-piste">${slides.map((c,i)=>`<article class="slide" data-i="${i}">
  <div class="sl-texte"><span class="etiq">Collection ${String(DATA.cols.indexOf(c)+1).padStart(2,"0")} sur ${DATA.cols.length}</span>
   <h2>${e(c.t)}</h2><p>${e(c.d)}</p>
   <div class="sl-pied"><a class="btn" href="#/c/${c.id}">${c.n?"Ouvrir la collection":"Voir ce qui vient"}</a><span>${c.n?nb(c.n,"document"):"À venir"}</span></div></div>
  <a class="sl-affiche" href="#/c/${c.id}" tabindex="-1">${affiche(c.id)}</a>${des(COLK[c.id][1],"sl-des")}</article>`).join("")}</div>
  <div class="caro-nav"><button class="fl g" aria-label="Précédent">‹</button><div class="points">${slides.map((c,i)=>`<button aria-label="${e(c.t)}" data-i="${i}"></button>`).join("")}</div><button class="fl d" aria-label="Suivant">›</button></div></section>`}
function armerCarrousel(){
 const cs=document.getElementById("caro");if(!cs)return;const piste=cs.querySelector(".caro-piste"),sl=[...cs.querySelectorAll(".slide")],pts=[...cs.querySelectorAll(".points button")];
 let i=0,minut;
 const aller=k=>{i=(k+sl.length)%sl.length;piste.scrollTo({left:sl[i].offsetLeft-(piste.clientWidth-sl[i].clientWidth)/2,behavior:"smooth"})};
 const maj=()=>{const c=piste.scrollLeft+piste.clientWidth/2;let b=0,bd=1e9;sl.forEach((s,k)=>{const d=Math.abs(s.offsetLeft+s.clientWidth/2-c);if(d<bd){bd=d;b=k}});i=b;
  sl.forEach((s,k)=>s.classList.toggle("on",k===b));pts.forEach((p,k)=>p.classList.toggle("on",k===b))};
 piste.addEventListener("scroll",()=>requestAnimationFrame(maj),{passive:true});
 cs.querySelector(".caro-nav .g").onclick=()=>{aller(i-1);rel()};cs.querySelector(".caro-nav .d").onclick=()=>{aller(i+1);rel()};
 pts.forEach(p=>p.onclick=()=>{aller(+p.dataset.i);rel()});
 const lancer=()=>{clearInterval(minut);if(!matchMedia("(prefers-reduced-motion: reduce)").matches)minut=setInterval(()=>aller(i+1),6500)};
 const rel=()=>lancer();
 cs.addEventListener("pointerenter",()=>clearInterval(minut));cs.addEventListener("pointerleave",lancer);piste.addEventListener("touchstart",()=>clearInterval(minut),{passive:true});
 maj();lancer();window.__caro=()=>clearInterval(minut)}

/* Les rails : flèches au survol, glisser au doigt */
function armerRails(){document.querySelectorAll(".rail-cadre").forEach(f=>{const r=f.querySelector(".rail");
 const pas=()=>Math.max(260,r.clientWidth*.82);f.querySelector(".g").onclick=()=>r.scrollBy({left:-pas(),behavior:"smooth"});f.querySelector(".d").onclick=()=>r.scrollBy({left:pas(),behavior:"smooth"});
 const etat=()=>{f.classList.toggle("debut",r.scrollLeft<8);f.classList.toggle("fin",r.scrollLeft+r.clientWidth>r.scrollWidth-8)};r.addEventListener("scroll",etat,{passive:true});etat()})}

/* Les pages */
function accueil(){
 const proch=DATA.agenda.filter(a=>a.date>=AUJ).slice(0,4);
 const n=actuels.length,p=actuels.reduce((s,d)=>s+d.pages,0),fiches=actuels.filter(d=>d.c==="lecture").length;
 const presentation=actuels.filter(d=>/dossier|présentation|presentation/i.test(d.t));
 return `<div class="ouverture apparait"><div class="ouv-texte"><span class="etiq">Projet de thèse CIFRE · Sciences de l'information et de la communication</span>
  <h1>L'IA, miroir<br><span class="surl">de l'incommunication</span></h1>
  <p class="chapo">L'espace de travail de la thèse de Guilhem Mesnier : les fiches de lecture, la bibliographie, le planning et les dossiers partagés avec M. Éric Dacheux.</p></div>
  <div class="ouv-ill">${des("miroir","o1")}${des("bulles-brisees","o2")}${des("puce-ia","o3")}${kit("deco/etincelle","o4")}${kit("deco/constellation","o5")}</div></div>
 ${carrousel()}
 <div class="chiffres">
  <div class="chiffre">${des("livre-ouvert-grand")}<div><b>${n}</b><span>documents à jour</span></div></div>
  <div class="chiffre">${des("pile-de-livres")}<div><b>${p}</b><span>pages en tout</span></div></div>
  <div class="chiffre">${des("livre-et-note")}<div><b>${fiches}</b><span>${fiches>1?"fiches":"fiche"} de lecture</span></div></div>
  <div class="chiffre">${des("horloge")}<div><b>${proch[0]?dateFr(proch[0].date,true):"·"}</b><span>prochaine échéance</span></div></div></div>
 ${rangee("Huit collections","Les collections de la thèse",["#/collections","Toutes les collections"],DATA.cols.map(tuileCol).join(""),"posters")}
 ${rangee("Les dernières versions","Les derniers documents",["#/tout","Tous les documents"],actuels.slice(0,12).map(carte).join(""))}
 ${presentation.length?rangee("Playlist","Les dossiers de présentation",null,presentation.map(carte).join("")):""}
 ${pleines.filter(c=>c.n>1).map(c=>rangee(nb(c.n,"document"),e(c.t),["#/c/"+c.id,"Ouvrir la collection"],actuels.filter(d=>d.c===c.id).map(carte).join(""))).join("")}
 <section class="rang"><div class="titre-rangee"><div><p class="kick">Ce qui vient</p><h2 class="titre">Les prochaines échéances</h2></div><a class="voir" href="#/agenda">Tout l'agenda <span>→</span></a></div>
  <div class="echeances">${proch.map(echeance).join("")||'<p class="sous">Aucune échéance à venir.</p>'}</div></section>
 <section class="rang">${projetBref()}</section>`}

function echeance(a){const c=col(a.c),[y,m,j]=a.date.split("-");return `<div class="ech"><time><b>${+j}</b><small>${MOIS[+m-1]}</small></time>${des(c?COLK[c.id][1]:"horloge")}<p>${e(a.t)}${c?`<small>${e(c.t)}</small>`:""}</p></div>`}

function projetBref(){return `<p class="kick">Le projet en bref</p><h2 class="titre">Une question, trois dimensions</h2><p class="sous">Le projet ne cherche pas à prouver que l'IA est bonne ou mauvaise : il observe ce qui se passe quand une personne formule, croit être comprise, puis délègue et vérifie.</p>
 <div class="question">${des("etiquette-question","q-des")}<div><span class="etiq">Question centrale</span><p>Que révèle l'intelligence artificielle de ce qui empêche de se comprendre même quand on se parle, et que nous apprennent nos attentes envers elle sur les conditions et les limites de la communication entre humains ?</p></div></div>
 <div class="abc"><div>${des("guillemets")}<i>A</i><b>Formuler</b><span>Dire ce que l'on pense : ce qui se perd entre l'intention et le message.</span></div><div>${des("bulles-brisees")}<i>B</i><b>Croire être compris</b><span>L'impression d'être compris ou écouté, avec un humain comme avec une IA.</span></div><div>${des("puce-ia")}<i>C</i><b>Superviser et déléguer</b><span>Confier une tâche à une IA puis vérifier : un travail de communication.</span></div></div>`}

function projet(){return `<div class="tete apparait">${des("miroir","tete-des")}<div><span class="etiq">Le projet de recherche</span><h1>L'IA, miroir de l'incommunication</h1><p>On croit se comprendre parce qu'on se parle, et c'est souvent faux. Entre ce que l'on veut dire, ce que l'on dit et ce que l'autre comprend, il reste presque toujours un écart. Les sciences de l'information et de la communication appellent cela l'incommunication : ce n'est pas une panne, c'est une condition ordinaire de tout échange.</p></div></div>
 <section class="rang">${projetBref()}</section>
 <section class="rang"><p class="kick">Quatre hypothèses à éprouver</p><h2 class="titre">Les hypothèses</h2>
  <div class="hyp"><div><i>H1</i><p><b>L'écart est structurel</b><span>Entre intention, message et interprétation, il ne vient pas d'un défaut des personnes.</span></p></div><div><i>H2</i><p><b>La fluidité peut tromper</b><span>Une réponse bien formulée donne l'impression d'être compris sans le garantir.</span></p></div><div><i>H3</i><p><b>Déléguer, c'est superviser</b><span>Sans règles de vérification, la délégation à l'IA déplace l'incompréhension.</span></p></div><div><i>H4</i><p><b>Les cas limites éclairent</b><span>Pensée rapide, parole empêchée : des cas contrastés pour voir où les dispositifs échouent.</span></p></div></div>
  <div class="note">${des("bouclier")}<span>Précision : les cas contrastés sont des pistes d'étude, pas des résultats. Aucun résultat n'est annoncé avant le terrain.</span></div></section>
 <section class="rang"><p class="kick">Un double miroir</p><h2 class="titre">Ce que l'IA montre</h2><div class="deux"><div class="bloc">${des("puce-ia")}<h3>L'IA produit sa propre incommunication</h3><p>Une médiation algorithmique que les usagers ne maîtrisent pas toujours : réponses fluides, raisonnements opaques, impression d'écoute sans écoute au sens humain.</p></div><div class="bloc">${des("groupe")}<h3>L'IA révèle celle des humains</h3><p>Par contraste, elle rend visible ce que se comprendre demande vraiment : formuler, reformuler, interpréter, supporter l'incompréhension.</p></div></div></section>
 <section class="rang"><p class="kick">La démarche</p><h2 class="titre">Qualitative et éthique</h2><p class="sous">Entretiens compréhensifs, corpus d'échanges anonymisés et un terrain d'organisation, dans un cadre éthique convenu à l'avance.</p><a class="btn" href="#/c/cifre">Lire les dossiers du projet</a></section>`}

function collections(){return `<div class="tete apparait">${des("dossier","tete-des")}<div><span class="etiq">Les collections</span><h1>Huit collections, rangées par nature de travail</h1><p>Les noms ne changent pas avec le temps : ce qui évolue, ce sont les documents à l'intérieur. Les collections encore vides s'ouvriront au fil de la thèse.</p></div></div>
 <section class="rang"><div class="grille-posters">${DATA.cols.map(tuileCol).join("")}</div></section>`}

function collection(id){const c=col(id);if(!c)return accueil();
 const l=actuels.filter(d=>d.c===id),anc=docs.filter(d=>d.c===id&&d.ancienne),i=DATA.cols.indexOf(c);
 return `<div class="tete-col apparait"><div class="tc-affiche">${affiche(c.id)}</div><div class="tc-texte"><span class="etiq">Collection ${String(i+1).padStart(2,"0")} sur ${DATA.cols.length}</span><h1>${e(c.t)}</h1><p>${e(c.d)}</p>
  <div class="tc-chiffres"><span>${l.length?nb(l.length,"document"):"À venir"}</span>${anc.length?`<span>${nb(anc.length,"version")} précédente${anc.length>1?"s":""}</span>`:""}</div>${des(COLK[c.id][1],"tc-des")}</div></div>
 <section class="rang">${l.length?`<div class="grille">${l.map(carte).join("")}</div>`:`<div class="vide">${des(COLK[c.id][1])}<div><b>À venir.</b><br>${e(c.bientot||"Cette collection se remplira bientôt.")}</div></div>`}
 ${anc.length?`<details class="anciennes"><summary>Les versions précédentes (${anc.length})</summary><div class="grille">${anc.map(carte).join("")}</div></details>`:""}</section>
 ${rangee("Les autres collections","Continuer",null,DATA.cols.filter(x=>x.id!==id).map(tuileCol).join(""),"posters")}`}

function tout(){return `<div class="tete apparait">${des("pile-de-livres","tete-des")}<div><span class="etiq">Tous les documents</span><h1>Les documents de la thèse</h1><p>${nb(actuels.length,"document")} à jour, rangés par collection. Les versions précédentes restent dans chaque collection.</p></div></div>
 ${pleines.map(c=>rangee(nb(c.n,"document"),e(c.t),["#/c/"+c.id,"Ouvrir la collection"],actuels.filter(d=>d.c===c.id).map(carte).join(""))).join("")}`}

function evt(a){const c=col(a.c),[y,m,j]=a.date.split("-");const passe=a.date<AUJ,proche=!passe&&(new Date(a.date)-Date.now())/864e5<15;
 return `<div class="evt${passe?" passe":""}${proche?" proche":""}"><time><b>${+j}</b><small>${MOIS[+m-1].slice(0,4)}. ${y}</small></time>${des(c?COLK[c.id][1]:"horloge")}<span>${e(a.t)}</span></div>`}
function agenda(){let h="",mm="",aujMis=false;
 DATA.agenda.forEach(a=>{const k=a.date.slice(0,7);if(!aujMis&&a.date>=AUJ){h+=`<div class="auj">Aujourd'hui, ${dateFr(AUJ)}</div>`;aujMis=true}
  if(k!==mm){mm=k;h+=`<div class="mois">${MOIS[+k.slice(5)-1]} ${k.slice(0,4)}</div>`}h+=evt(a)});
 return `<div class="tete apparait">${des("calendrier","tete-des")}<div><span class="etiq">Agenda</span><h1>Les rendez-vous et les échéances</h1><p>Du premier échange en juin 2026 à l'horizon de l'article en juillet 2027. Les dates futures sont indicatives.</p></div></div><section class="rang"><div class="frise">${h}</div></section>`}

const norm=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
function trouver(q){const m=norm(q);return docs.filter(d=>norm(d.t+" "+d.texte).includes(m))}
function recherche(q){const l=trouver(q);
 return `<div class="tete apparait">${des("loupe","tete-des")}<div><span class="etiq">Recherche</span><h1>« ${e(q)} »</h1><p>${nb(l.length,"document")} trouvé${l.length>1?"s":""}, dans les titres et dans le texte.</p></div></div><section class="rang"><div class="grille">${l.map(carte).join("")}</div></section>`}

function mentions(){return `<div class="tete apparait">${des("bouclier","tete-des")}<div><span class="etiq">Mentions légales</span>${DATA.edition==="public"?`<h1>Un espace de travail de recherche</h1><p>Ce site n'a aucun but commercial. C'est l'espace de travail d'un projet de thèse, partagé avec son directeur pressenti.</p>`:`<h1>Un espace de travail privé</h1><p>Ce site n'est ni un site public ni un site commercial. C'est l'espace de travail personnel d'un projet de thèse.</p>`}</div></div>
 <section class="rang mentions">
 <h2>Qui publie ce site</h2><p>Guilhem Mesnier, à titre personnel, dans le cadre de son projet de thèse CIFRE en sciences de l'information et de la communication (Laboratoire Communication et Sociétés, Université Clermont Auvergne). Hébergement : GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis).</p>
 <h2>À quoi il sert</h2><p>À ranger et à relire les documents de travail de la thèse, et à les partager avec le directeur de thèse pressenti. Il n'est pas référencé par les moteurs de recherche, il n'a aucun but commercial, il ne vend rien, ne contient aucune publicité et ne recueille aucune donnée sur ses visiteurs. Les seuls réglages gardés sur votre appareil sont la palette et le mode clair ou sombre.</p>
 <h2>Les documents</h2><p>Les documents sont des travaux personnels et universitaires en cours. Ils ne sont pas destinés à être diffusés, copiés ou réutilisés. Merci de ne pas les transmettre sans l'accord de leur auteur.</p>
 ${DATA.edition==="public"?`<h2>La typographie</h2><p>Le site utilise une police libre, dérivée de Mona Sans (© 2022 The Mona Sans Project Authors), publiée sous la licence SIL Open Font License 1.1, qui en permet l'usage, y compris commercial, et la redistribution. Conformément à cette licence, la version dérivée porte un autre nom et le texte de la licence est joint au site : <a href="polices/OFL.txt">polices/OFL.txt</a>.</p><h2>Les éléments graphiques</h2><p>Les pictogrammes, les illustrations, les couleurs et la mise en page ont été créés pour ce projet par Guilhem Mesnier.</p>`:`<h2>La typographie et les éléments graphiques</h2><p>La mise en forme du site reprend, à titre pédagogique et pour un usage strictement académique, non commercial et non public, des polices et des éléments graphiques dont les droits appartiennent à leurs titulaires. Aucun de ces éléments n'est proposé au téléchargement ni à la redistribution. Tout titulaire de droits qui souhaite leur retrait peut écrire à l'auteur : ils seront retirés sans délai.</p>`}
 <h2>Contact</h2><p>Pour toute demande, notamment de retrait : par l'intermédiaire du Laboratoire Communication et Sociétés de l'Université Clermont Auvergne, ou directement auprès de Guilhem Mesnier.</p>
 </section>`}

/* Lecteur de documents */
const V=document.getElementById("visio"),vf=document.getElementById("v-f");let liste=[],pos=0;
function ouvrir(id,depuis){const d=docs.find(x=>x.id===id);if(!d)return;
 const voisins=depuis?[...depuis.closest(".rail,.grille,.ch-res")?.querySelectorAll("[data-doc]")||[]].map(b=>b.dataset.doc):[];liste=voisins.length?voisins:actuels.map(x=>x.id);pos=Math.max(0,liste.indexOf(id));
 const c=col(d.c);document.getElementById("v-t").textContent=d.t;document.getElementById("v-meta").textContent=`${c?c.t+" · ":""}${dateFr(d.date)} · ${nb(d.pages,"page")} · ${d.mo} Mo`;
 vf.src=`f/${d.id}.pdf#navpanes=0&view=FitH`;const t=document.getElementById("v-tel");t.href=`f/${d.id}.pdf`;t.download=d.t+".pdf";document.getElementById("v-ong").href=`f/${d.id}.pdf`;
 V.hidden=false;document.body.classList.add("fige")}
function fermer(){if(V.hidden)return;V.hidden=true;vf.src="about:blank";document.body.classList.remove("fige")}
function aller(p){if(!liste.length)return;pos=(pos+p+liste.length)%liste.length;ouvrir(liste[pos])}
document.getElementById("v-x").onclick=fermer;document.getElementById("v-prec").onclick=()=>aller(-1);document.getElementById("v-suiv").onclick=()=>aller(1);
document.addEventListener("click",ev=>{const b=ev.target.closest("[data-doc]");if(b){fermerCherche();ouvrir(b.dataset.doc,b)}});

/* La recherche : un bouton rond, une fenêtre, des résultats en direct */
const CH=document.getElementById("cherche"),Q=document.getElementById("q"),RES=document.getElementById("ch-res");
function ouvrirCherche(){CH.hidden=false;document.body.classList.add("fige");requestAnimationFrame(()=>{CH.classList.add("ouvert");Q.focus()});resultats()}
function fermerCherche(){if(CH.hidden)return;CH.classList.remove("ouvert");document.body.classList.remove("fige");setTimeout(()=>CH.hidden=true,180)}
function resultats(){const q=Q.value.trim();
 if(q.length<2){RES.innerHTML=`<p class="ch-titre">Les collections</p><div class="ch-cols">${DATA.cols.map(c=>`<a href="#/c/${c.id}">${pic(COLK[c.id][0])}<span>${e(c.t)}</span></a>`).join("")}</div>`;return}
 const l=trouver(q),cs=DATA.cols.filter(c=>norm(c.t+" "+c.d).includes(norm(q)));
 RES.innerHTML=(cs.length?`<p class="ch-titre">Collections</p><div class="ch-cols">${cs.map(c=>`<a href="#/c/${c.id}">${pic(COLK[c.id][0])}<span>${e(c.t)}</span></a>`).join("")}</div>`:"")+
  `<p class="ch-titre">${nb(l.length,"document")}</p><div class="ch-docs">${l.slice(0,8).map(d=>`<button data-doc="${d.id}"><img src="a/${d.id}.webp" alt=""><span><b>${e(d.t)}</b><small>${e((col(d.c)||{}).t||"")} · ${dateFr(d.date)}</small></span></button>`).join("")}</div>`+
  (l.length>8?`<a class="btn ch-tout" href="#/q/${encodeURIComponent(q)}">Voir les ${l.length} résultats</a>`:"")}
document.getElementById("ouvrir-cherche").onclick=ouvrirCherche;document.getElementById("fermer-cherche").onclick=fermerCherche;
CH.addEventListener("click",ev=>{if(ev.target===CH||ev.target.closest("a"))fermerCherche()});
let tq;Q.addEventListener("input",()=>{clearTimeout(tq);tq=setTimeout(resultats,150)});
Q.addEventListener("keydown",ev=>{if(ev.key==="Enter"&&Q.value.trim().length>1){location.hash="#/q/"+encodeURIComponent(Q.value.trim());fermerCherche()}});
addEventListener("keydown",ev=>{if(ev.key==="Escape"){fermer();fermerCherche()}
 if(!V.hidden){if(ev.key==="ArrowRight")aller(1);if(ev.key==="ArrowLeft")aller(-1)}
 if((ev.key==="/"||(ev.key==="k"&&(ev.metaKey||ev.ctrlKey)))&&CH.hidden&&!/input|textarea/i.test(document.activeElement.tagName)){ev.preventDefault();ouvrirCherche()}});

/* Routes */
function route(){const h=location.hash||"#/";fermer();if(window.__caro)window.__caro();
 let html;if(h.startsWith("#/c/"))html=collection(h.slice(4));else if(h==="#/collections")html=collections();else if(h==="#/tout")html=tout();else if(h==="#/agenda")html=agenda();else if(h==="#/projet")html=projet();else if(h==="#/mentions")html=mentions();else if(h.startsWith("#/q/"))html=recherche(decodeURIComponent(h.slice(4)));else html=accueil();
 app.innerHTML=html;const actif=h.startsWith("#/c/")?"#/collections":h.startsWith("#/q/")?"":h;
 document.querySelectorAll(".nav a,.onglets a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")===actif));
 armerCarrousel();armerRails();scrollTo({top:0,behavior:"instant"});document.getElementById("barre").classList.remove("cachee")}
addEventListener("hashchange",route);

/* Réglages : palette et mode, gardés sur l'appareil */
document.querySelectorAll(".pal button").forEach(b=>b.onclick=()=>{R.dataset.pal=b.dataset.pal;try{localStorage.setItem("th-pal",b.dataset.pal)}catch(x){}majImages()});
document.getElementById("mode").onclick=()=>{R.classList.add("bascule");R.dataset.mode=R.dataset.mode==="sombre"?"clair":"sombre";try{localStorage.setItem("th-mode",R.dataset.mode)}catch(x){}majImages();setTimeout(()=>R.classList.remove("bascule"),450)};
matchMedia("(prefers-color-scheme: dark)").addEventListener("change",m=>{try{if(localStorage.getItem("th-mode"))return}catch(x){}R.dataset.mode=m.matches?"sombre":"clair";majImages()});

/* La barre se range en descendant et revient en remontant ; elle s'opacifie quand on défile */
let y0=0;addEventListener("scroll",()=>{const y=scrollY,b=document.getElementById("barre");b.classList.toggle("cachee",y>y0+4&&y>220);if(y<y0-4)b.classList.remove("cachee");b.classList.toggle("defile",y>12);y0=y},{passive:true});

document.getElementById("fait").textContent="Mis à jour le "+DATA.fait+".";
majImages();route();
})();
