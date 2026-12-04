/* Site de la thèse, interface 3 (4 décembre 2026 au soir), construite sur le modèle du portfolio version 18 :
   carrousel à cartes voisines, rangée de six tuiles, collections et playlists, visionneuse page par page.
   Un seul gabarit pour l'édition publique et l'édition privée. Les données viennent de donnees.js (fabriquer.py). */
(function(){
const R=document.documentElement,app=document.getElementById("app");
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const e=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const AUJ=new Date().toISOString().slice(0,10);
const col=id=>DATA.cols.find(c=>c.id===id);
const docs=DATA.docs,actuels=docs.filter(d=>!d.ancienne),parId=Object.fromEntries(docs.map(d=>[d.id,d]));
const pleines=DATA.cols.filter(c=>c.n);
const PL=DATA.playlists||[];
const nb=(n,mot)=>`${n} ${mot}${n>1?"s":""}`;
const ord=n=>String(n).padStart(2,"0");
const dernier=id=>actuels.find(d=>d.c===id);

/* Les images du kit : quatre versions (menthe ou mauve, clair ou sombre). Les dessins sont les plus travaillés : ils servent aux grandes illustrations. */
const COLK={pilotage:["calendrier","calendrier"],lecture:["fiche-de-lecture","livre-et-note"],biblio:["bibliographie","livres-relies"],
 cifre:["toque","toque"],personnes:["groupe","groupe"],guides:["dossier","dossier"],article:["citation","guillemets"],enquete:["entretien","micro"],
 appels:["deux-bulles-qui-se-comprennent-mal","bulles-brisees"],piste:["organisation","universite"]};
const AFF=new Set(["pilotage","lecture","biblio","cifre","personnes","guides","article","enquete"]);
const ck=id=>COLK[id]||["dossier","dossier"];
const v=()=>(R.dataset.pal==="mauve"?"mauve":"menthe")+"-"+(R.dataset.mode==="sombre"?"sombre":"clair");
const src=k=>`kit/${k}-${v()}.webp`;
const kit=(k,cls,alt)=>`<img class="kit ${cls||""}" data-k="${k}" src="${src(k)}" alt="${e(alt||"")}" decoding="async" draggable="false">`;
const pic=(n,cls)=>kit("pictos/"+n,cls);
const des=(n,cls)=>kit("dessins/"+n,cls);
function majImages(){
 $$("img.kit[data-k]").forEach(i=>i.src=src(i.dataset.k));
 const logo="picto/papillon-menthe"+(R.dataset.pal==="mauve"?"-mauve":"")+".webp";
 $$("img[data-logo]").forEach(i=>i.src=logo);$("link[rel=icon]").href=logo;
 const m=$("meta[name=theme-color]");if(m)m.content=getComputedStyle(R).getPropertyValue("--fond").trim()||"#F3FBF6";
 $("#mode").setAttribute("aria-label",R.dataset.mode==="sombre"?"Passer en mode clair":"Passer en mode sombre");
 $$(".pal button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.pal===(R.dataset.pal||"menthe")))}
function dateFr(d,court){const [a,m,j]=d.split("-");return `${+j} ${MOIS[+m-1]}${court?"":" "+a}`}
const page1=d=>`p/${d.id}/1.webp`;

/* Navigation : barre du haut (ordinateur) et onglets du bas (téléphone) */
const NAV=[["#/","miroir","Accueil"],["#/collections","dossier","Collections et playlists"],["#/tout","fiche-de-lecture","Documents"],["#/agenda","calendrier","Agenda"],["#/projet","puce-ia","Le projet"]];
$("#nav").innerHTML=NAV.map(n=>`<a href="${n[0]}">${pic(n[1])}<span>${n[2]}</span></a>`).join("");
$("#onglets").innerHTML=NAV.map(n=>`<a href="${n[0]}">${pic(n[1])}<span>${n[2].replace(" et playlists","")}</span></a>`).join("");

/* ---------- Les briques ---------- */
function affiche(c){ // l'affiche d'une collection : celle du kit, ou une affiche composée avec la première page
 if(AFF.has(c.id))return kit("affiches/"+c.id,"aff-img",c.t);
 const d=dernier(c.id);return `<span class="aff-gen">${d?`<img src="${page1(d)}" alt="" loading="lazy">`:""}${des(ck(c.id)[1],"ag-des")}<b>${e(c.t)}</b><small>Thèse CIFRE</small></span>`}
function carte(d){const c=col(d.c);const neuf=(Date.now()-new Date(d.date))/864e5<10;
 return `<button class="doc" data-doc="${d.id}"><span class="vi"><img src="a/${d.id}.webp" alt="" loading="lazy" decoding="async">${d.ancienne?'<span class="badge anc">Version précédente</span>':neuf?'<span class="badge">Nouveau</span>':""}<span class="etq">Ouvrir</span></span><b>${e(d.t)}</b><small>${dateFr(d.date)} · ${nb(d.pages,"page")}${c?" · "+e(c.t):""}</small></button>`}
function posterCol(c){return `<a class="poster${c.n?"":" bientot"}" href="#/c/${c.id}"><span class="aff">${affiche(c)}</span><span class="poster-pied"><b>${e(c.t)}</b><small>${c.n?nb(c.n,"document"):"À venir"}</small></span></a>`}
function posterPL(p){const ims=p.ids.slice(0,3).map(i=>parId[i]).filter(Boolean);
 return `<a class="poster pl" href="#/p/${p.id}"><span class="aff pl-aff"><span class="pile">${ims.map((d,k)=>`<img class="k${k}" src="a/${d.id}.webp" alt="">`).join("")}</span><span class="pl-txt"><small>Playlist</small><b>${e(p.t)}</b></span></span><span class="poster-pied"><b>${e(p.t)}</b><small>${nb(p.ids.length,"document")}</small></span></a>`}
const FL=`<button class="fleche g" aria-label="Précédent"><svg viewBox="0 0 24 24"><path d="m15 5-7 7 7 7"/></svg></button><button class="fleche d" aria-label="Suivant"><svg viewBox="0 0 24 24"><path d="m9 5 7 7-7 7"/></svg></button>`;
function rangee(titre,html,o={}){return `<section class="rang apparait"><div class="titre-rangee"><div>${o.kick?`<p class="kick">${o.kick}</p>`:""}<h2 class="titre">${titre}</h2>${o.chapeau?`<p class="chapeau">${o.chapeau}</p>`:""}</div>${o.lien?`<a class="voir" href="${o.lien[0]}">${o.lien[1]}</a>`:""}</div>
 <div class="rail">${FL}<div class="piste ${o.cls||""}">${html}</div></div></section>`}

/* ---------- Le carrousel, comme dans le portfolio ----------
   La carte du milieu, les deux voisines qui dépassent, un passage automatique, glisser au doigt ou à la souris. */
function heros(){
 const liste=[...pleines,...DATA.cols.filter(c=>!c.n)];
 return `<div id="heros" aria-roledescription="carrousel" aria-label="Les collections de la thèse"><div class="heros-cadre"><div class="piste-heros">${liste.map((c,i)=>{const d=dernier(c.id),l=actuels.filter(x=>x.c===c.id);
  return `<article class="diap${i?"":" on"}" aria-label="${e(c.t)}"><span class="art"${d?` style="background-image:url('${page1(d)}')"`:""}></span><span class="voile-d"></span>${des(ck(c.id)[1],"d-des")}
   <a class="tout" href="#/c/${c.id}" tabindex="-1" aria-hidden="true"></a>
   <div class="contenu"><span class="etiq">Collection ${ord(DATA.cols.indexOf(c)+1)} sur ${ord(DATA.cols.length)}</span><h2>${e(c.t)}</h2><p>${e(c.d)}</p>
    <div class="meta">${c.n?`${nb(c.n,"document")} · mis à jour le ${dateFr(d.date)}`:"À venir"}</div>
    <div class="etiquettes">${l.slice(0,3).map(x=>`<span>${e(x.t.length>34?x.t.slice(0,32)+"…":x.t)}</span>`).join("")||`<span>${e(c.bientot||"Bientôt")}</span>`}</div>
    <div class="bas-heros"><a class="btn glace" href="#/c/${c.id}" draggable="false"><svg viewBox="0 0 24 24"><path d="M4 5.5c3-1.2 5.7-1 8 .8 2.3-1.8 5-2 8-.8v13c-3-1.2-5.7-1-8 .8-2.3-1.8-5-2-8-.8zM12 6.3v13"/></svg> Découvrir</a></div></div>
   <a class="u-carte" href="#/c/${c.id}" tabindex="-1">${affiche(c)}</a></article>`}).join("")}</div>${FL}</div>
  <div class="points">${liste.map((c,i)=>`<button aria-label="${e(c.t)}" class="${i?"":"on"}"></button>`).join("")}</div></div>`}
let arretHeros=null;
function animerHeros(){
 const zone=$("#heros"),piste=zone&&$(".piste-heros",zone);if(!piste)return;
 const vrais=$$(".diap",piste),n=vrais.length,pts=$$(".points button",zone);
 const copie=el=>{const c=el.cloneNode(true);c.classList.remove("on");c.setAttribute("aria-hidden","true");c.inert=true;return c};
 piste.prepend(...vrais.slice(-2).map(copie));piste.append(...vrais.slice(0,2).map(copie));
 const tout=$$(".diap",piste),DUREE=5000;let i=0,minut=0,dehors=true,ecoule=0;
 const cadre=$(".heros-cadre",zone),base=()=>{const c=tout[i+2]||tout[0];const dz=cadre.getBoundingClientRect().left-zone.getBoundingClientRect().left;return (zone.clientWidth-c.offsetWidth)/2-c.offsetLeft-dz};
 const poser=(dx=0)=>{piste.style.transform=`translate3d(${base()+dx}px,0,0)`;tout.forEach((d,k)=>{d.classList.toggle("on",k===i+2);d.classList.toggle("loin",Math.abs(k-i-2)>2)});pts.forEach((b,k)=>b.classList.toggle("on",k===(i+n)%n));ecoule=0};
 const caler=()=>{if(i>=0&&i<n)return;i=(i+n)%n;piste.classList.add("sans");poser();void piste.offsetWidth;piste.classList.remove("sans")};
 const aller=d=>{caler();i+=d;poser()};
 const lancer=()=>{clearInterval(minut);if(matchMedia("(prefers-reduced-motion: reduce)").matches)return;minut=setInterval(()=>{if(!dehors||document.hidden)return;ecoule+=50;if(ecoule>=DUREE)aller(1)},50)};
 piste.addEventListener("transitionend",ev=>{if(ev.target===piste)caler()});
 zone.addEventListener("mouseenter",()=>dehors=false);zone.addEventListener("mouseleave",()=>dehors=true);
 pts.forEach((b,k)=>b.onclick=()=>{caler();i=k;poser();lancer()});
 $(".fleche.g",zone).onclick=()=>{aller(-1);lancer()};$(".fleche.d",zone).onclick=()=>{aller(1);lancer()};
 let x0=0,dx=0,actif=false,tire=false;
 piste.addEventListener("pointerdown",ev=>{if(ev.button)return;actif=true;tire=false;x0=ev.clientX;dx=0});
 piste.addEventListener("pointermove",ev=>{if(!actif)return;dx=ev.clientX-x0;if(!tire&&Math.abs(dx)>8){tire=true;caler();piste.classList.add("sans")}if(tire)poser(dx)});
 const fin=()=>{if(!actif)return;actif=false;if(!tire)return;piste.classList.remove("sans");if(Math.abs(dx)>60)aller(dx<0?1:-1);else poser();lancer()};
 piste.addEventListener("pointerup",fin);piste.addEventListener("pointercancel",fin);piste.addEventListener("pointerleave",fin);
 piste.addEventListener("click",ev=>{if(tire){ev.preventDefault();ev.stopPropagation();tire=false;return}
  const d=ev.target.closest(".diap");if(d&&!d.classList.contains("on")){ev.preventDefault();ev.stopPropagation();aller(tout.indexOf(d)-2-i);lancer()}},true);
 const poser0=()=>{piste.classList.add("sans");poser();void piste.offsetWidth;piste.classList.remove("sans")};
 addEventListener("resize",poser0);poser0();lancer();
 document.fonts&&document.fonts.ready.then(poser0);requestAnimationFrame(()=>requestAnimationFrame(poser0));setTimeout(poser0,400);
 const ro=typeof ResizeObserver!=="undefined"?new ResizeObserver(poser0):null;if(ro){ro.observe(zone)}
 arretHeros=()=>{clearInterval(minut);ro&&ro.disconnect();removeEventListener("resize",poser0)}}

/* Les rails : flèches à gauche et à droite au survol, glisser au doigt */
function armerRails(){$$(".rail").forEach(f=>{const r=$(".piste",f);if(!r)return;
 const pas=()=>Math.max(260,r.clientWidth*.85);$(".fleche.g",f).onclick=()=>r.scrollBy({left:-pas(),behavior:"smooth"});$(".fleche.d",f).onclick=()=>r.scrollBy({left:pas(),behavior:"smooth"});
 const etat=()=>{f.classList.toggle("debut",r.scrollLeft<8);f.classList.toggle("fin",r.scrollLeft+r.clientWidth>r.scrollWidth-8)};r.addEventListener("scroll",etat,{passive:true});etat()})}

/* ---------- Les six tuiles, juste sous le carrousel ---------- */
const TUILES=[["#/projet","Le projet de thèse","miroir","cifre"],["#/c/lecture","Fiches de lecture","livre-et-note","lecture"],["#/c/biblio","Bibliographie","livres-relies","biblio"],
 ["#/c/article","L'article","guillemets","article"],["#/c/enquete","L'enquête","micro","enquete"],["#/agenda","L'agenda","calendrier","pilotage"]];
function tuiles(){return `<section class="tuiles apparait" aria-label="Les grandes parties">${TUILES.map(([h,t,d,c])=>{const x=dernier(c);
 return `<a class="tl" href="${h}"><span class="bg"${x?` style="background-image:url('${page1(x)}')"`:""}></span>${des(d,"tl-des")}<b>${t}</b></a>`}).join("")}</section>`}

/* ---------- Les pages ---------- */
function accueil(){
 const proch=DATA.agenda.filter(a=>a.date>=AUJ).slice(0,4);
 const n=actuels.length,p=actuels.reduce((s,d)=>s+d.pages,0),fiches=actuels.filter(d=>d.c==="lecture").length;
 return `<h1 class="cache">L'IA, miroir de l'incommunication · Thèse CIFRE de Guilhem Mesnier</h1>
 ${heros()}${tuiles()}
 <div class="chiffres apparait">
  <div class="chiffre">${des("livre-ouvert-grand")}<div><b>${n}</b><span>documents à jour</span></div></div>
  <div class="chiffre">${des("pile-de-livres")}<div><b>${p}</b><span>pages en tout</span></div></div>
  <div class="chiffre">${des("livre-et-note")}<div><b>${fiches}</b><span>${fiches>1?"fiches":"fiche"} de lecture</span></div></div>
  <div class="chiffre">${des("horloge")}<div><b>${proch[0]?dateFr(proch[0].date,true):"·"}</b><span>prochaine échéance</span></div></div></div>
 ${rangee("Les derniers documents",actuels.slice(0,14).map(carte).join(""),{kick:"Les dernières versions",lien:["#/tout","Tout voir"]})}
 ${rangee("Les playlists",PL.map(posterPL).join(""),{kick:"Des parcours tout prêts",chapeau:"Une sélection de documents pour une question précise.",lien:["#/collections?playlists","Tout voir"],cls:"posters"})}
 ${rangee("Les collections",DATA.cols.map(posterCol).join(""),{kick:nb(DATA.cols.length,"collection"),chapeau:"Une collection par nature de travail. Les noms restent, les documents évoluent.",lien:["#/collections","Tout voir"],cls:"posters"})}
 ${pleines.filter(c=>c.n>1).map(c=>rangee(e(c.t),actuels.filter(d=>d.c===c.id).map(carte).join(""),{kick:"Collection",lien:["#/c/"+c.id,"Tout voir"]})).join("")}
 <section class="rang apparait"><div class="titre-rangee"><div><p class="kick">Ce qui vient</p><h2 class="titre">Les prochaines échéances</h2></div><a class="voir" href="#/agenda">Tout l'agenda</a></div>
  <div class="echeances">${proch.map(echeance).join("")||'<p class="sous">Aucune échéance à venir.</p>'}</div></section>
 <section class="rang apparait">${projetBref()}<a class="btn" href="#/projet">Lire le projet en entier</a></section>`}

function echeance(a){const c=col(a.c),[y,m,j]=a.date.split("-");return `<div class="ech"><time><b>${+j}</b><small>${MOIS[+m-1]}</small></time>${des(c?ck(c.id)[1]:"horloge")}<p>${e(a.t)}${c?`<small>${e(c.t)}</small>`:""}</p></div>`}

function projetBref(){return `<p class="kick">Le projet en bref</p><h2 class="titre">Une question, trois dimensions</h2><p class="sous">Le projet ne cherche pas à prouver que l'IA est bonne ou mauvaise : il observe ce qui se passe quand une personne formule, croit être comprise, puis délègue et vérifie.</p>
 <div class="question">${des("etiquette-question","q-des")}<div><span class="etiq">Question centrale</span><p>Que révèle l'intelligence artificielle de ce qui empêche de se comprendre même quand on se parle, et que nous apprennent nos attentes envers elle sur les conditions et les limites de la communication entre humains ?</p></div></div>
 <div class="abc"><div>${des("guillemets")}<i>A</i><b>Formuler</b><span>Dire ce que l'on pense : ce qui se perd entre l'intention et le message.</span></div><div>${des("bulles-brisees")}<i>B</i><b>Croire être compris</b><span>L'impression d'être compris ou écouté, avec un humain comme avec une IA.</span></div><div>${des("puce-ia")}<i>C</i><b>Superviser et déléguer</b><span>Confier une tâche à une IA puis vérifier : un travail de communication.</span></div></div>`}

/* La page du projet, longue : le sujet, le cadre, les chantiers, la méthode, le calendrier, les lectures */
const sec=(k,t,html,id)=>`<section class="rang apparait p-sec"${id?` id="${id}"`:""}><p class="kick">${k}</p><h2 class="titre">${t}</h2>${html}</section>`;
function projet(){
 const som=[["p-idee","L'idée"],["p-question","La question"],["p-hyp","Les hypothèses"],["p-miroir","Le double miroir"],["p-cadre","Le cadre théorique"],["p-axes","Quatre portes d'entrée"],["p-chantiers","Les trois chantiers"],["p-position","La position du chercheur"],["p-methode","La méthode"],["p-ethique","L'éthique"],["p-cifre","La voie CIFRE"],["p-article","L'article d'abord"],["p-calendrier","Le calendrier"],["p-lectures","Les lectures"],["p-ouvert","Ce qui reste ouvert"]];
 return `<div class="tete apparait">${des("miroir","tete-des")}<div><span class="etiq">Le projet de recherche</span><h1>L'IA, miroir de l'incommunication</h1><p>On croit se comprendre parce qu'on se parle, et c'est souvent faux. Entre ce que l'on veut dire, ce que l'on dit et ce que l'autre comprend, il reste presque toujours un écart. Les sciences de l'information et de la communication appellent cela l'incommunication : ce n'est pas une panne, c'est une condition ordinaire de tout échange. L'intelligence artificielle conversationnelle rend cet écart visible d'une façon nouvelle.</p></div></div>
 <nav class="sommaire apparait" aria-label="Sommaire du projet">${som.map(([id,t],k)=>`<a href="#/projet" data-ancre="${id}"><i>${ord(k+1)}</i>${t}</a>`).join("")}</nav>
 ${sec("01 · L'idée","Pourquoi l'IA, pourquoi l'incommunication",`<div class="texte"><p>Au travail comme ailleurs, on passe une grande partie de son temps à essayer de se faire comprendre : par un collègue, par un client, par une institution, et maintenant par une machine. Chaque fois, il faut formuler, reformuler, vérifier que le message est passé. Les outils d'IA générative ajoutent une étape à ce travail invisible : il faut leur écrire une demande, juger leur réponse, corriger, recommencer.</p><p>L'idée du projet est simple : regarder ce moment de près. Quand une personne s'adresse à une IA, elle met en mots ce qu'elle attend, elle découvre ce qui n'est pas passé, elle se sent parfois comprise alors qu'elle ne l'est pas. Ce moment dit quelque chose de la machine, mais surtout de nous : de ce que se comprendre demande vraiment.</p><p>Le projet s'inscrit dans le prolongement des travaux d'Éric Dacheux sur l'incommunication, la démocratie et la communication solidaire, et dans le sillage de la revue Hermès, qui a consacré plusieurs numéros à l'incommunication.</p></div>`,"p-idee")}
 ${sec("02 · La question","La question centrale",`<div class="question">${des("etiquette-question","q-des")}<div><span class="etiq">Question centrale</span><p>Que révèle l'intelligence artificielle de ce qui empêche de se comprendre même quand on se parle, et que nous apprennent nos attentes envers elle sur les conditions et les limites de la communication entre humains ?</p></div></div>
  <div class="abc"><div>${des("guillemets")}<i>A</i><b>Formuler</b><span>Dire ce que l'on pense : ce qui se perd entre l'intention et le message, et ce que la demande écrite à une IA oblige à expliciter.</span></div><div>${des("bulles-brisees")}<i>B</i><b>Croire être compris</b><span>L'impression d'être compris ou écouté, avec un humain comme avec une IA, et ce qui la fabrique : la fluidité, la politesse, la rapidité.</span></div><div>${des("puce-ia")}<i>C</i><b>Superviser et déléguer</b><span>Confier une tâche à une IA puis vérifier : un travail de communication à part entière, souvent invisible dans les organisations.</span></div></div>`,"p-question")}
 ${sec("03 · Quatre hypothèses à éprouver","Les hypothèses",`<div class="hyp"><div><i>H1</i><p><b>L'écart est structurel</b><span>Entre intention, message et interprétation, l'écart ne vient pas d'un défaut des personnes : il fait partie de toute communication.</span></p></div><div><i>H2</i><p><b>La fluidité peut tromper</b><span>Une réponse bien formulée donne l'impression d'être compris sans le garantir : la forme masque parfois le malentendu.</span></p></div><div><i>H3</i><p><b>Déléguer, c'est superviser</b><span>Sans règles de vérification, la délégation à l'IA ne supprime pas l'incompréhension : elle la déplace vers celui qui vérifie.</span></p></div><div><i>H4</i><p><b>Les cas limites éclairent</b><span>Pensée rapide ou associative, parole empêchée : des profils contrastés pour voir où les dispositifs échouent et pourquoi.</span></p></div></div>
  <div class="note">${des("bouclier")}<span>Les hypothèses sont des pistes de travail, pas des résultats. Aucun résultat n'est annoncé avant le terrain.</span></div>`,"p-hyp")}
 ${sec("04 · Un double miroir","Ce que l'IA montre",`<div class="deux"><div class="bloc">${des("puce-ia")}<h3>L'IA produit sa propre incommunication</h3><p>Une médiation algorithmique que les usagers ne maîtrisent pas toujours : réponses fluides, raisonnements opaques, impression d'écoute sans écoute au sens humain. Depuis ELIZA, on sait que des personnes prêtent de la compréhension à une machine qui n'en a pas.</p></div><div class="bloc">${des("groupe")}<h3>L'IA révèle celle des humains</h3><p>Par contraste, elle rend visible ce que se comprendre demande vraiment : formuler, reformuler, interpréter, accepter de ne pas être compris du premier coup, et supporter l'incompréhension sans rompre l'échange.</p></div></div>`,"p-miroir")}
 ${sec("05 · D'où part le projet","Le cadre théorique",`<div class="cartes3"><div>${des("universite")}<b>L'incommunication</b><span>Dominique Wolton, Éric Dacheux, Stéphane Lepastier : l'échec de la communication n'est pas une exception mais la règle, et c'est ce qui rend la négociation du sens nécessaire.</span></div><div>${des("organisation")}<b>L'espace public</b><span>Habermas, Dewey, puis Dacheux (2024) : la délibération et la démocratie supposent des personnes capables de se comprendre malgré leurs désaccords.</span></div><div>${des("puce-ia")}<b>Humains et machines</b><span>Weizenbaum, Reeves et Nass, Turkle, Cardon : ce que les gens prêtent aux machines, et ce que les algorithmes font à nos façons de parler.</span></div></div>`,"p-cadre")}
 ${sec("06 · Un sujet-cadre","Quatre portes d'entrée",`<p class="sous">Le dossier d'octobre propose un seul grand sujet, « se faire comprendre à l'ère de l'IA », et quatre axes qui relient chacun une question scientifique à un terrain où une organisation a un vrai problème à résoudre.</p><div class="hyp quatre"><div><i>A</i><p><b>Formuler</b><span>Comment on met en mots une demande, et ce que l'écriture d'une consigne à une IA révèle de nos implicites.</span></p></div><div><i>B</i><p><b>Superviser</b><span>Déléguer une tâche, contrôler le résultat : le travail de vérification dans les organisations.</span></p></div><div><i>C</i><p><b>Écouter</b><span>L'impression d'être écouté, par un humain ou une machine, et ce qu'elle produit dans la relation.</span></p></div><div><i>D</i><p><b>Inclure</b><span>Les personnes dont la parole est empêchée ou différente : ce que l'IA ouvre et ce qu'elle referme.</span></p></div></div>`,"p-axes")}
 ${sec("07 · Après l'appel du 18 novembre","Les trois chantiers",`<div class="cartes3"><div>${des("miroir")}<b>La position du chercheur</b><span>Dire d'où l'on parle : son rapport à l'objet, ce que l'expérience permet de voir et ce qu'elle cache.</span></div><div>${des("livre-et-note")}<b>Les fiches de lecture</b><span>Référence complète, résumé, apport pour l'article, citations avec la page exacte, limites, lien avec la question.</span></div><div>${des("micro")}<b>Le document de méthode</b><span>L'enquête exploratoire : qui interroger, comment les contacter, quel dispositif, et pourquoi ce choix.</span></div></div>`,"p-chantiers")}
 ${sec("08 · Dire d'où l'on parle","La position du chercheur",`<div class="texte"><p>La neutralité axiologique n'est pas possible : on ne regarde jamais le monde de nulle part. Le travail consiste donc à rendre explicites ses présupposés, idéologiques, normatifs et théoriques, pour que le lecteur sache d'où l'on parle. C'est cette clarté qui permet la meilleure critique par les pairs, et donc une objectivité plus forte, au sens de Sandra Harding.</p><p>Les lectures de départ : Sandra Harding (l'objectivité forte), Donna Haraway (les savoirs situés), Norbert Elias (engagement et distanciation), et la partie sur le positionnement épistémologique de thèses soutenues au laboratoire.</p></div>
  <div class="liste-q"><p>Quel est mon rapport à l'objet, et depuis quand ?</p><p>Qu'est-ce que mon expérience me permet de comprendre, et qu'est-ce qu'elle me cache ?</p><p>Quelle distance entre engagement et distanciation ?</p><p>Comment dire d'où je parle sans que la recherche soit centrée sur moi ?</p><p>Quels garde-fous : journal de bord, relecture critique, comparaison avec d'autres récits ?</p></div>`,"p-position")}
 ${sec("09 · Une enquête exploratoire","La méthode",`<p class="sous">Une démarche qualitative. Piste de départ : des entretiens compréhensifs individuels, avec un focus group envisageable dans un second temps. Le choix reste à justifier dans le document de méthode.</p>
  <div class="tableau"><div class="tr th"><span></span><span>Entretien compréhensif</span><span>Entretien semi-directif</span><span>Focus group</span></div>
  <div class="tr"><span>Principe</span><span>Conversation souple, guidée par quelques thèmes ; le chercheur s'engage et rebondit.</span><span>Grille de questions préparées, posées dans un ordre assez stable.</span><span>Un groupe discute d'un thème, animé par le chercheur.</span></div>
  <div class="tr"><span>Atouts</span><span>Fait émerger les mots et les logiques de la personne.</span><span>Réponses comparables, analyse plus simple.</span><span>On observe accords et désaccords en direct.</span></div>
  <div class="tr"><span>Limites</span><span>Analyse longue, comparaison plus difficile.</span><span>Cadre plus rigide, peut enfermer la parole.</span><span>Parole inégale, confidentialité plus délicate.</span></div></div>
  <div class="cartes3"><div>${des("groupe")}<b>Qui interroger</b><span>Un panel contrasté d'environ dix personnes en phase exploratoire, avec un critère clair et justifié.</span></div><div>${des("bulle")}<b>Comment les contacter</b><span>Un message d'invitation en cinq éléments : qui je suis, l'objet, la durée, la confidentialité, le droit de se retirer.</span></div><div>${des("guillemets")}<b>Comment les faire parler</b><span>Raconter une situation où l'on a eu du mal à se faire comprendre, par un humain ou par une IA, et comment on a vérifié.</span></div></div>`,"p-methode")}
 ${sec("10 · Un cadre posé à l'avance","L'éthique",`<div class="cartes3"><div>${des("bouclier")}<b>Le consentement</b><span>Consentement écrit, droit de retrait à tout moment, information claire sur l'usage des propos.</span></div><div>${des("sceau-hypothese")}<b>Les données</b><span>Anonymisation, respect du RGPD, plan de gestion des données, collecte limitée à ce qui est utile.</span></div><div>${des("etiquette-question")}<b>La représentativité</b><span>L'échantillon ne sera pas représentatif : ses limites seront discutées honnêtement dans la thèse.</span></div></div>`,"p-ethique")}
 ${sec("11 · Le financement","La voie CIFRE",`<div class="texte"><p>Une convention industrielle de formation par la recherche associe un doctorant, un laboratoire et une organisation (entreprise, collectivité, association) qui l'emploie pendant trois ans. L'organisation reçoit une subvention de l'État et un appui à la recherche sur un problème réel ; le doctorant est salarié et mène sa thèse sur ce terrain.</p><p>Les dossiers de présentation CIFRE de la thèse présentent le projet aux organisations : ce qu'elles y gagnent, comment la recherche se déroule et comment les données sont protégées.</p></div><a class="btn" href="#/c/cifre">Lire les dossiers CIFRE</a>`,"p-cifre")}
 ${sec("12 · Une période de test","L'article d'abord",`<div class="texte"><p>Le 16 octobre, la proposition a été claire : écrire d'abord un article à trois, avec M. Dacheux et un second chercheur qui travaille sur l'intelligence artificielle, puis, si le travail commun convient, chercher une thèse. L'article sert de période de test pour tout le monde. L'horizon est juillet 2027.</p><p>Les fiches de lecture ne demandent donc plus « à quoi ça servira dans le mémoire », mais « à quoi ça servira dans l'article ». Répondre « à rien », avec la raison, est permis.</p></div>`,"p-article")}
 ${sec("13 · Les étapes","Le calendrier",`<div class="etapes">${[["Juin 2026","Premier contact, premier appel, plusieurs sujets possibles."],["Octobre 2026","Entretien au bureau, deux dossiers, le sujet-cadre et ses quatre axes."],["Novembre 2026","Appel du 18 novembre : trois chantiers lancés."],["3 décembre 2026","Réunion du laboratoire, calendrier du semestre."],["15 décembre 2026","Premières fiches de lecture et premières remarques."],["Janvier à mars 2027","Guide d'entretien, premiers entretiens, corpus."],["Juillet 2027","L'article à trois."],["Ensuite","La thèse CIFRE, sur trois ans."]].map(([d,t],k)=>`<div><i>${ord(k+1)}</i><b>${d}</b><span>${t}</span></div>`).join("")}</div><a class="btn" href="#/agenda">Voir tout l'agenda</a>`,"p-calendrier")}
 ${sec("14 · Le socle","Les lectures",`<div class="cartes3"><div>${des("livres-relies")}<b>Les travaux de M. Dacheux</b><span>L'espace public éclaté (2024), Comprendre pourquoi on ne se comprend pas (2023), L'incommunication, une nouvelle vision de la délibération (2023).</span></div><div>${des("pile-de-livres")}<b>Les classiques de la discipline</b><span>Habermas, Dewey, Watzlawick, Mattelart, Miège, Wolton, Lepastier, la revue Hermès (numéros 84 et 96).</span></div><div>${des("loupe")}<b>Épistémologie et méthode</b><span>Harding, Haraway, Elias, Morin, Chalmers ; Kaufmann pour l'entretien compréhensif.</span></div></div><a class="btn" href="#/c/biblio">Ouvrir la bibliographie</a> <a class="btn fant" href="#/c/lecture">Les fiches de lecture</a>`,"p-lectures")}
 ${sec("15 · À trancher ensemble","Ce qui reste ouvert",`<div class="liste-q"><p>Quelle piste précise pour l'article : formuler, se sentir écouté, pensée rapide, superviser ?</p><p>Combien de fiches pour le premier envoi, et à quel rythme ensuite ?</p><p>Quel critère pour le panel : un test passé, l'auto-identification ou la description d'une façon de penser ?</p><p>Quelle forme pour le document de méthode ?</p><p>Quelle revue, et quel calendrier de dépôt ?</p></div>
  <div class="note">${des("bouclier")}<span>Les rôles, la revue et le découpage du travail restent à fixer avec les deux chercheurs. Rien n'est figé à ce stade.</span></div>`,"p-ouvert")}`}

function collectionsEtPlaylists(onglet){const pl=onglet==="playlists";
 return `<div class="tete apparait">${des(pl?"pile-de-livres":"dossier","tete-des")}<div><span class="etiq">Collections et playlists</span><h1>${pl?"Des parcours tout prêts":"Les collections, rangées par nature de travail"}</h1><p>${pl?"Une playlist rassemble des documents de collections différentes autour d'une question : par où commencer, quoi envoyer, comment présenter le projet.":"Les noms ne changent pas avec le temps : ce qui évolue, ce sont les documents à l'intérieur. Les collections encore vides s'ouvriront au fil de la thèse."}</p></div></div>
 <div class="bascule-cp apparait"><a href="#/collections" class="${pl?"":"on"}">${pic("dossier")}Collections <i>${DATA.cols.length}</i></a><a href="#/collections?playlists" class="${pl?"on":""}">${pic("pile-de-livres")}Playlists <i>${PL.length}</i></a></div>
 <section class="rang"><div class="grille-posters">${pl?PL.map(posterPL).join(""):DATA.cols.map(posterCol).join("")}</div></section>
 ${rangee(pl?"Les collections":"Les playlists",pl?DATA.cols.map(posterCol).join(""):PL.map(posterPL).join(""),{kick:"Voir aussi",cls:"posters"})}`}

function enTete(aff,etiq,titre,texte,chiffres,dessin){return `<div class="tete-col apparait"><div class="tc-affiche">${aff}</div><div class="tc-texte"><span class="etiq">${etiq}</span><h1>${titre}</h1><p>${texte}</p><div class="tc-chiffres">${chiffres}</div></div>${dessin?des(dessin,"tc-des"):""}</div>`}
function collection(id){const c=col(id);if(!c)return accueil();
 const l=actuels.filter(d=>d.c===id),anc=docs.filter(d=>d.c===id&&d.ancienne),i=DATA.cols.indexOf(c),pages=l.reduce((s,d)=>s+d.pages,0);
 return `${enTete(affiche(c),`Collection ${ord(i+1)} sur ${ord(DATA.cols.length)}`,e(c.t),e(c.d),`<span>${l.length?nb(l.length,"document"):"À venir"}</span>${pages?`<span>${nb(pages,"page")}</span>`:""}${anc.length?`<span>${nb(anc.length,"version")} précédente${anc.length>1?"s":""}</span>`:""}${l[0]?`<span>mis à jour le ${dateFr(l[0].date)}</span>`:""}`,ck(c.id)[1])}
 <section class="rang">${l.length?`<div class="grille">${l.map(carte).join("")}</div>`:`<div class="vide">${des(ck(c.id)[1])}<div><b>À venir.</b><br>${e(c.bientot||"Cette collection se remplira bientôt.")}</div></div>`}
 ${anc.length?`<details class="anciennes"><summary>Les versions précédentes (${anc.length})</summary><div class="grille">${anc.map(carte).join("")}</div></details>`:""}</section>
 ${rangee("Les autres collections",DATA.cols.filter(x=>x.id!==id).map(posterCol).join(""),{kick:"Continuer",cls:"posters",lien:["#/collections","Tout voir"]})}`}
function playlist(id){const p=PL.find(x=>x.id===id);if(!p)return collectionsEtPlaylists("playlists");
 const l=p.ids.map(i=>parId[i]).filter(Boolean),ims=l.slice(0,3);
 return `${enTete(`<span class="aff pl-aff"><span class="pile">${ims.map((d,k)=>`<img class="k${k}" src="a/${d.id}.webp" alt="">`).join("")}</span><span class="pl-txt"><small>Playlist</small><b>${e(p.t)}</b></span></span>`,"Playlist",e(p.t),e(p.d),`<span>${nb(l.length,"document")}</span><span>${nb(l.reduce((s,d)=>s+d.pages,0),"page")}</span>`,"pile-de-livres")}
 <section class="rang"><div class="grille">${l.map(carte).join("")}</div></section>
 ${rangee("Les autres playlists",PL.filter(x=>x.id!==id).map(posterPL).join(""),{kick:"Continuer",cls:"posters",lien:["#/collections?playlists","Tout voir"]})}`}

function tout(){return `<div class="tete apparait">${des("pile-de-livres","tete-des")}<div><span class="etiq">Tous les documents</span><h1>Les documents de la thèse</h1><p>${nb(actuels.length,"document")} à jour, rangés par collection. Les versions précédentes restent dans chaque collection.</p></div></div>
 ${pleines.map(c=>rangee(e(c.t),actuels.filter(d=>d.c===c.id).map(carte).join(""),{kick:nb(c.n,"document"),lien:["#/c/"+c.id,"Tout voir"]})).join("")}`}

function evt(a){const c=col(a.c),[y,m,j]=a.date.split("-");const passe=a.date<AUJ,proche=!passe&&(new Date(a.date)-Date.now())/864e5<15;
 return `<div class="evt${passe?" passe":""}${proche?" proche":""}"><time><b>${+j}</b><small>${MOIS[+m-1].slice(0,4)}. ${y}</small></time>${des(c?ck(c.id)[1]:"horloge")}<span>${e(a.t)}</span></div>`}
function agenda(){let h="",mm="",aujMis=false;
 DATA.agenda.forEach(a=>{const k=a.date.slice(0,7);if(!aujMis&&a.date>=AUJ){h+=`<div class="auj">Aujourd'hui, ${dateFr(AUJ)}</div>`;aujMis=true}
  if(k!==mm){mm=k;h+=`<div class="mois">${MOIS[+k.slice(5)-1]} ${k.slice(0,4)}</div>`}h+=evt(a)});
 return `<div class="tete apparait">${des("calendrier","tete-des")}<div><span class="etiq">Agenda</span><h1>Les rendez-vous et les échéances</h1><p>Du premier échange en juin 2026 au calendrier du laboratoire jusqu'en juillet 2027. Les dates futures sont celles annoncées ; elles peuvent bouger.</p></div></div><section class="rang"><div class="frise">${h}</div></section>`}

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

/* ---------- La visionneuse, comme dans le portfolio ----------
   Les pages en images, les miniatures à gauche, ajuster à la largeur ou à la hauteur, le zoom, le plein écran, les flèches. */
const VI=$("#visio"),fen=$("#visio .fenetre"),sc=$("#visio .scene"),im=$("#visio .scene img");
const V={ims:[],i:0,z:1,ajust:"",d:null};
const PALIERS=[1,1.1,1.25,1.5,1.75,2,2.5,3,4,5];
const palier=s=>s>0?(PALIERS.find(p=>p>V.z+.001)||5):([...PALIERS].reverse().find(p=>p<V.z-.001)||1);
function zoomer(z,garder=true){
 const cx=(sc.scrollLeft+sc.clientWidth/2)/Math.max(1,sc.scrollWidth),cy=(sc.scrollTop+sc.clientHeight/2)/Math.max(1,sc.scrollHeight);
 V.z=Math.max(1,Math.min(5,Math.round(z*100)/100));
 const r=(im.naturalWidth||3)/(im.naturalHeight||4),pe=innerWidth<=820,sw=sc.clientWidth-(pe?20:36),sh=sc.clientHeight-(pe?20:36);
 const base=V.ajust==="largeur"?sw:Math.min(sw,sh*r);const libre=!!V.ajust||V.z>1;
 sc.classList.toggle("zoome",libre);sc.style.setProperty("--w",Math.round(base*V.z)+"px");
 $("#visio .zv").textContent=Math.round(V.z*100)+" %";
 $("#visio [data-fit=largeur]").classList.toggle("on",V.ajust==="largeur"&&V.z===1);$("#visio [data-fit=hauteur]").classList.toggle("on",!V.ajust&&V.z===1);
 if(libre&&garder){sc.scrollLeft=cx*sc.scrollWidth-sc.clientWidth/2;sc.scrollTop=cy*sc.scrollHeight-sc.clientHeight/2}}
const filmActif=()=>sc.classList.contains("film-on");
function filmMaj(){const f=$("#visio .film"),r=(im.naturalWidth||3)/(im.naturalHeight||4),on=V.ajust==="largeur"&&V.ims.length>1&&r<1.05;
 sc.classList.toggle("film-on",on);
 if(on&&!f.childElementCount)f.innerHTML=V.ims.map((x,j)=>`<img src="${x}" alt="Page ${j+1}" loading="${Math.abs(j-V.i)<3?"eager":"lazy"}" draggable="false" style="aspect-ratio:${r}">`).join("");return on}
function filmPage(n,doux){const p=$("#visio .film").children[n];if(p)sc.scrollTo({top:p.offsetTop-14,behavior:doux?"smooth":"auto"})}
function etatPage(){$("#v-meta").textContent=`${V.i+1} sur ${V.ims.length}${V.d?" · "+V.d:""}`;
 $("#visio .fl.g").disabled=V.i===0;$("#visio .fl.d").disabled=V.i===V.ims.length-1;
 $$("#visio .miniatures button").forEach((b,j)=>b.classList.toggle("on",j===V.i));
 $(`#visio .miniatures button[data-m="${V.i}"]`)?.scrollIntoView({block:"nearest",inline:"nearest",behavior:"smooth"})}
function montrer(n){V.i=Math.max(0,Math.min(V.ims.length-1,n));
 if(filmActif()){filmPage(V.i,true);etatPage();return}
 zoomer(1,false);im.style.opacity=0;im.onload=()=>{im.style.opacity=1;zoomer(V.z,false)};im.src=V.ims[V.i];im.alt=`Page ${V.i+1}`;if(im.complete)im.style.opacity=1;
 sc.scrollTop=0;sc.scrollLeft=0;etatPage();if(V.ims[V.i+1])new Image().src=V.ims[V.i+1]}
function ouvrir(id){const d=parId[id];if(!d)return;const c=col(d.c);
 V.ims=Array.from({length:d.pages},(_,k)=>`p/${d.id}/${k+1}.webp`);V.i=0;V.z=1;V.ajust="";V.d=`${c?c.t+" · ":""}${dateFr(d.date)}`;
 $("#visio .film").innerHTML="";sc.classList.remove("film-on");
 VI.classList.toggle("paysage",!!d.paysage);VI.classList.toggle("seul",d.pages<2);
 $("#v-t").textContent=d.t;const t=$("#v-tel");t.href=`f/${d.id}.pdf`;t.download=d.t+".pdf";
 $("#visio .miniatures").innerHTML=d.pages>1?V.ims.map((s,j)=>`<button aria-label="Page ${j+1}" data-m="${j}"><img src="p/${d.id}/m${j+1}.webp" alt="" loading="lazy"></button>`).join(""):"";
 VI.hidden=false;requestAnimationFrame(()=>VI.classList.add("on"));R.classList.add("fige");montrer(0)}
function fermer(){if(VI.hidden)return;if(document.fullscreenElement)document.exitFullscreen?.();VI.classList.remove("on");VI.hidden=true;R.classList.remove("fige");im.removeAttribute("src")}
$("#v-x").onclick=fermer;$("#visio .voile").onclick=fermer;
$("#visio .fl.g").onclick=()=>montrer(V.i-1);$("#visio .fl.d").onclick=()=>montrer(V.i+1);
$("#visio .miniatures").onclick=ev=>{const b=ev.target.closest("[data-m]");if(b)montrer(+b.dataset.m)};
$("#visio .zoom").onclick=ev=>{const f=ev.target.closest("[data-fit]");if(f){const avant=filmActif();V.ajust=f.dataset.fit==="largeur"?"largeur":"";const on=filmMaj();zoomer(1,false);sc.scrollTop=0;sc.scrollLeft=0;if(on)filmPage(V.i);else if(avant)montrer(V.i);return}
 const b=ev.target.closest("[data-z]");if(b)zoomer(palier(+b.dataset.z))};
$("#visio .plein-ecran").onclick=()=>{if(document.fullscreenElement||document.webkitFullscreenElement)return (document.exitFullscreen||document.webkitExitFullscreen).call(document);(fen.requestFullscreen||fen.webkitRequestFullscreen)?.call(fen)};
addEventListener("resize",()=>{if(!VI.hidden)zoomer(V.z,false)});
{let pan=null;sc.addEventListener("pointerdown",ev=>{if(ev.pointerType!=="mouse"||!sc.classList.contains("zoome")||filmActif())return;pan={x:ev.clientX,y:ev.clientY,l:sc.scrollLeft,t:sc.scrollTop};sc.classList.add("tire")});
 addEventListener("pointermove",ev=>{if(pan){sc.scrollLeft=pan.l-ev.clientX+pan.x;sc.scrollTop=pan.t-ev.clientY+pan.y}});addEventListener("pointerup",()=>{pan=null;sc.classList.remove("tire")})}
sc.ondblclick=ev=>{if(ev.target===im)zoomer(V.z>1?1:2)};
sc.addEventListener("wheel",ev=>{if(ev.ctrlKey||ev.metaKey){ev.preventDefault();zoomer(V.z*(1-ev.deltaY*.01))}},{passive:false});
{let att=0;sc.addEventListener("scroll",()=>{if(att||!filmActif())return;att=requestAnimationFrame(()=>{att=0;const m=sc.scrollTop+sc.clientHeight/2,ps=[...$("#visio .film").children];let k=ps.findIndex(p=>p.offsetTop+p.offsetHeight>m);if(k<0)k=ps.length-1;if(k!==V.i){V.i=k;etatPage()}})},{passive:true})}
document.addEventListener("click",ev=>{const b=ev.target.closest("[data-doc]");if(b){fermerCherche();ouvrir(b.dataset.doc)}
 const a=ev.target.closest("[data-ancre]");if(a){ev.preventDefault();document.getElementById(a.dataset.ancre)?.scrollIntoView({behavior:"smooth",block:"start"})}});

/* ---------- La recherche : un bouton rond, une fenêtre, des résultats en direct ---------- */
const CH=$("#cherche"),Q=$("#q"),RES=$("#ch-res");
function ouvrirCherche(){CH.hidden=false;R.classList.add("fige");Q.focus();requestAnimationFrame(()=>CH.classList.add("ouvert"));resultats()}
function fermerCherche(){if(CH.hidden)return;CH.classList.remove("ouvert");R.classList.remove("fige");setTimeout(()=>CH.hidden=true,180)}
const lienCol=c=>`<a href="#/c/${c.id}">${pic(ck(c.id)[0])}<span>${e(c.t)}</span></a>`;
function resultats(){const q=Q.value.trim();
 if(q.length<2){RES.innerHTML=`<p class="ch-titre">Les collections</p><div class="ch-cols">${DATA.cols.map(lienCol).join("")}</div><p class="ch-titre">Les playlists</p><div class="ch-cols">${PL.map(p=>`<a href="#/p/${p.id}">${pic("pile-de-livres")}<span>${e(p.t)}</span></a>`).join("")}</div>`;return}
 const l=trouver(q),cs=DATA.cols.filter(c=>norm(c.t+" "+c.d).includes(norm(q)));
 RES.innerHTML=(cs.length?`<p class="ch-titre">Collections</p><div class="ch-cols">${cs.map(lienCol).join("")}</div>`:"")+
  `<p class="ch-titre">${nb(l.length,"document")}</p><div class="ch-docs">${l.slice(0,8).map(d=>`<button data-doc="${d.id}"><img src="a/${d.id}.webp" alt=""><span><b>${e(d.t)}</b><small>${e((col(d.c)||{}).t||"")} · ${dateFr(d.date)}</small></span></button>`).join("")}</div>`+
  (l.length>8?`<a class="btn ch-tout" href="#/q/${encodeURIComponent(q)}">Voir les ${l.length} résultats</a>`:"")}
$("#ouvrir-cherche").onclick=ouvrirCherche;$("#fermer-cherche").onclick=fermerCherche;
CH.addEventListener("click",ev=>{if(ev.target===CH||ev.target.closest("a"))fermerCherche()});
let tq;Q.addEventListener("input",()=>{clearTimeout(tq);tq=setTimeout(resultats,150)});
Q.addEventListener("keydown",ev=>{if(ev.key==="Enter"&&Q.value.trim().length>1){location.hash="#/q/"+encodeURIComponent(Q.value.trim());fermerCherche()}});
addEventListener("keydown",ev=>{if(ev.key==="Escape"){fermer();fermerCherche()}
 if(!VI.hidden){if(ev.key==="ArrowRight")montrer(V.i+1);if(ev.key==="ArrowLeft")montrer(V.i-1);
  if(ev.metaKey||ev.ctrlKey){if(ev.key==="+"||ev.key==="="){ev.preventDefault();zoomer(palier(1))}else if(ev.key==="-"){ev.preventDefault();zoomer(palier(-1))}else if(ev.key==="0"){ev.preventDefault();zoomer(1)}}}
 if((ev.key==="/"||(ev.key==="k"&&(ev.metaKey||ev.ctrlKey)))&&CH.hidden&&VI.hidden&&!/input|textarea/i.test(document.activeElement.tagName)){ev.preventDefault();ouvrirCherche()}});

/* ---------- Apparition au défilement ---------- */
let guet=null;function apparition(){const el=$$(".apparait",app);if(!("IntersectionObserver" in window)){el.forEach(x=>x.classList.add("vu"));return}
 guet?.disconnect();guet=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting){x.target.classList.add("vu");guet.unobserve(x.target)}}),{rootMargin:"0px 0px -6% 0px",threshold:.02});el.forEach(x=>guet.observe(x))}

/* ---------- Les routes ---------- */
function route(){const h=location.hash||"#/";fermer();if(arretHeros){arretHeros();arretHeros=null}
 let html;if(h.startsWith("#/c/"))html=collection(h.slice(4));else if(h.startsWith("#/p/"))html=playlist(h.slice(4));else if(h.startsWith("#/collections"))html=collectionsEtPlaylists(h.includes("playlists")?"playlists":"");else if(h==="#/tout")html=tout();else if(h==="#/agenda")html=agenda();else if(h==="#/projet")html=projet();else if(h==="#/mentions")html=mentions();else if(h.startsWith("#/q/"))html=recherche(decodeURIComponent(h.slice(4)));else html=accueil();
 app.innerHTML=html;const actif=h.startsWith("#/c/")||h.startsWith("#/p/")||h.startsWith("#/collections")?"#/collections":h.startsWith("#/q/")?"":h;
 $$(".nav a,.onglets a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")===actif));
 R.classList.toggle("page-accueil",h==="#/"||h==="");
 animerHeros();armerRails();apparition();scrollTo({top:0,behavior:"instant"});$("#barre").classList.remove("cachee")}
addEventListener("hashchange",route);

/* ---------- Réglages : palette et mode, gardés sur l'appareil ---------- */
$$(".pal button").forEach(b=>b.onclick=()=>{R.dataset.pal=b.dataset.pal;try{localStorage.setItem("th-pal",b.dataset.pal)}catch(x){}majImages()});
$("#mode").onclick=()=>{R.classList.add("bascule");R.dataset.mode=R.dataset.mode==="sombre"?"clair":"sombre";try{localStorage.setItem("th-mode",R.dataset.mode)}catch(x){}majImages();setTimeout(()=>R.classList.remove("bascule"),450)};
matchMedia("(prefers-color-scheme: dark)").addEventListener("change",m=>{try{if(localStorage.getItem("th-mode"))return}catch(x){}R.dataset.mode=m.matches?"sombre":"clair";majImages()});

/* ---------- La barre flottante disparaît quand on descend, revient quand on remonte ---------- */
let y0=0;addEventListener("scroll",()=>{const y=scrollY,b=$("#barre");if(y>y0+3&&y>90)b.classList.add("cachee");else if(y<y0-3||y<60)b.classList.remove("cachee");b.classList.toggle("defile",y>12);y0=y},{passive:true});

$("#fait").textContent="Mis à jour le "+DATA.fait+".";
majImages();route();
})();
