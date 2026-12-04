/* Site de la thèse : un seul fichier, aucune dépendance. Les données viennent de donnees.js (fabriquer.py). */
(function(){
const R=document.documentElement,app=document.getElementById("app");
const MOIS=["janvier","février","mars","avril","mai","juin","juillet","août","septembre","octobre","novembre","décembre"];
const e=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const AUJ=new Date().toISOString().slice(0,10);
const col=id=>DATA.cols.find(c=>c.id===id);
const docs=DATA.docs,actuels=docs.filter(d=>!d.ancienne);

/* Pictogrammes : version autocollant en sombre, version mauve pour la palette mauve */
function pic(n){return "picto/"+n+(R.dataset.mode==="sombre"?"-auto":"")+(R.dataset.pal==="mauve"?"-mauve":"")+".webp"}
function img(n,cls){return `<img class="pic ${cls||""}" data-p="${n}" src="${pic(n)}" alt="" loading="lazy">`}
function majPics(){document.querySelectorAll("img.pic[data-p]").forEach(i=>i.src=pic(i.dataset.p));document.querySelector("link[rel=icon]").href=pic("papillon-menthe")}

function dateFr(d,court){const [a,m,j]=d.split("-");return `${+j} ${MOIS[+m-1]}${court?"":" "+a}`}
function carte(d){const c=col(d.c);const neuf=(Date.now()-new Date(d.date))/864e5<10;
 return `<button class="doc" data-doc="${d.id}"><div class="vi"><img src="a/${d.id}.webp" alt="" loading="lazy">${d.ancienne?'<span class="badge anc">Version précédente</span>':neuf?'<span class="badge">Nouveau</span>':""}</div><b>${e(d.t)}</b><small>${dateFr(d.date)} · ${d.pages} page${d.pages>1?"s":""}${c?" · "+e(c.t):""}</small></button>`}

const NAV=[["#/","papillon-menthe","Accueil"],["#/tout","document","Documents"],["#/agenda","horloge","Agenda"],["#/projet","miroir","Le projet"]];
document.getElementById("nav").innerHTML=NAV.map(n=>`<a href="${n[0]}">${img(n[1])}<span>${n[2]}</span></a>`).join("");

function accueil(){
 const proch=DATA.agenda.filter(a=>a.date>=AUJ).slice(0,3);
 const n=actuels.length,p=actuels.reduce((s,d)=>s+d.pages,0),fiches=actuels.filter(d=>d.c==="lecture").length;
 return `<div class="heros apparait"><div>
  <span class="etiq">Projet de thèse CIFRE</span>
  <h1>L'IA, miroir<br><span class="l2 surl">de l'incommunication</span></h1>
  <p class="chapo">L'espace de travail de la thèse de Guilhem Mesnier en sciences de l'information et de la communication : les fiches, la bibliographie, le planning et les dossiers partagés avec M. Éric Dacheux.</p>
  <div class="btns"><a class="btn" href="#/tout">Voir les documents</a><a class="btn fant" href="#/projet">Le projet en bref</a></div>
 </div><div class="ill">${img("papillon-menthe","grand")}${img("etincelles","p1")}${img("puce-ia","p2")}${img("question","p3")}</div></div>
 <div class="chiffres">
  <div class="chiffre">${img("document")}<div><b>${n}</b><span>documents à jour</span></div></div>
  <div class="chiffre">${img("loupe")}<div><b>${p}</b><span>pages en tout</span></div></div>
  <div class="chiffre">${img("bulles")}<div><b>${fiches}</b><span>fiches de lecture</span></div></div>
  <div class="chiffre">${img("horloge")}<div><b>${proch[0]?dateFr(proch[0].date,true):"·"}</b><span>prochaine échéance</span></div></div>
 </div>
 <section><div class="titre-rangee"><div><p class="kick">Ce qui vient</p><h2 class="titre">Les prochaines échéances</h2></div><a class="voir" href="#/agenda">Tout l'agenda →</a></div>
  <div class="frise" style="padding-left:34px">${proch.map(evt).join("")||'<p class="sous">Aucune échéance à venir.</p>'}</div></section>
 <section><div class="titre-rangee"><div><p class="kick">Les dernières versions</p><h2 class="titre">Les derniers documents</h2></div><a class="voir" href="#/tout">Tous les documents →</a></div>
  <div class="rangee">${actuels.slice(0,10).map(carte).join("")}</div></section>
 <section><p class="kick">Les dossiers</p><h2 class="titre">Huit dossiers, rangés par nature de travail</h2><p class="sous">Les noms ne changent pas avec le temps : ce qui évolue, ce sont les documents à l'intérieur.</p>
  <div class="dossiers">${DATA.cols.map(c=>`<a class="dossier${c.n?"":" bientot"}" href="#/c/${c.id}">${img(c.p)}<b>${e(c.t)}</b><p>${e(c.d)}</p><span class="n">${c.n?c.n+" document"+(c.n>1?"s":""):"À venir"}</span></a>`).join("")}</div></section>
 <section>${projetBref()}</section>`}

function projetBref(){return `<p class="kick">Le projet en bref</p><h2 class="titre">Une question, trois dimensions</h2><p class="sous">Le projet ne cherche pas à prouver que l'IA est bonne ou mauvaise : il observe ce qui se passe quand une personne formule, croit être comprise, puis délègue et vérifie.</p>
 <div class="question"><span class="etiq">Question centrale</span><p>Que révèle l'intelligence artificielle de ce qui empêche de se comprendre même quand on se parle, et que nous apprennent nos attentes envers elle sur les conditions et les limites de la communication entre humains ?</p></div>
 <div class="abc"><div><i>A</i><b>Formuler</b><span>Dire ce que l'on pense : ce qui se perd entre l'intention et le message.</span></div><div><i>B</i><b>Croire être compris</b><span>L'impression d'être compris ou écouté, avec un humain comme avec une IA.</span></div><div><i>C</i><b>Superviser et déléguer</b><span>Confier une tâche à une IA puis vérifier : un travail de communication.</span></div></div>`}

function projet(){return `<div class="tete-col apparait">${img("miroir")}<div><span class="etiq">Le projet de recherche</span><h1>L'IA, miroir de l'incommunication</h1><p>On croit se comprendre parce qu'on se parle, et c'est souvent faux. Entre ce que l'on veut dire, ce que l'on dit et ce que l'autre comprend, il reste presque toujours un écart. Les sciences de l'information et de la communication appellent cela l'incommunication : ce n'est pas une panne, c'est une condition ordinaire de tout échange.</p></div></div>
 <section>${projetBref()}</section>
 <section><p class="kick">Quatre hypothèses à éprouver</p><h2 class="titre">Les hypothèses</h2>
  <div class="hyp"><div><i>H1</i><p><b>L'écart est structurel</b><span>Entre intention, message et interprétation, il ne vient pas d'un défaut des personnes.</span></p></div><div><i>H2</i><p><b>La fluidité peut tromper</b><span>Une réponse bien formulée donne l'impression d'être compris sans le garantir.</span></p></div><div><i>H3</i><p><b>Déléguer, c'est superviser</b><span>Sans règles de vérification, la délégation à l'IA déplace l'incompréhension.</span></p></div><div><i>H4</i><p><b>Les cas limites éclairent</b><span>Pensée rapide, parole empêchée : des cas contrastés pour voir où les dispositifs échouent.</span></p></div></div>
  <div class="note">${img("bouclier")}<span>Précision : les cas contrastés sont des pistes d'étude, pas des résultats. Aucun résultat n'est annoncé avant le terrain.</span></div></section>
 <section><p class="kick">Un double miroir</p><h2 class="titre">Ce que l'IA montre</h2><div class="deux"><div class="bloc"><h3>L'IA produit sa propre incommunication</h3><p>Une médiation algorithmique que les usagers ne maîtrisent pas toujours : réponses fluides, raisonnements opaques, impression d'écoute sans écoute au sens humain.</p></div><div class="bloc"><h3>L'IA révèle celle des humains</h3><p>Par contraste, elle rend visible ce que se comprendre demande vraiment : formuler, reformuler, interpréter, supporter l'incompréhension.</p></div></div></section>
 <section><p class="kick">La démarche</p><h2 class="titre">Qualitative et éthique</h2><p class="sous">Entretiens compréhensifs, corpus d'échanges anonymisés et un terrain d'organisation, dans un cadre éthique convenu à l'avance.</p><a class="btn" href="#/c/cifre">Lire les dossiers du projet</a></section>`}

function collection(id){const c=col(id);if(!c)return accueil();
 const l=actuels.filter(d=>d.c===id),anc=docs.filter(d=>d.c===id&&d.ancienne);
 return `<div class="tete-col apparait">${img(c.p)}<div><span class="etiq">Dossier</span><h1>${e(c.t)}</h1><p>${e(c.d)}</p></div></div>
 <section>${l.length?`<div class="grille">${l.map(carte).join("")}</div>`:`<div class="vide">${img("etoile-fine")}<div><b>À venir.</b><br>${e(c.bientot||"Ce dossier se remplira bientôt.")}</div></div>`}
 ${anc.length?`<details class="anciennes"><summary>Les versions précédentes (${anc.length})</summary><div class="grille">${anc.map(carte).join("")}</div></details>`:""}</section>`}

function tout(){return `<div class="tete-col apparait">${img("document")}<div><span class="etiq">Tous les documents</span><h1>Les documents de la thèse</h1><p>Toutes les dernières versions, de la plus récente à la plus ancienne. Les versions précédentes restent rangées dans chaque dossier.</p></div></div>
 ${DATA.cols.filter(c=>c.n).map(c=>`<section><div class="titre-rangee"><div><p class="kick">${e(c.t)}</p></div><a class="voir" href="#/c/${c.id}">Ouvrir le dossier →</a></div><div class="rangee">${actuels.filter(d=>d.c===c.id).map(carte).join("")}</div></section>`).join("")}`}

function evt(a){const c=col(a.c),[y,m,j]=a.date.split("-");const passe=a.date<AUJ,proche=!passe&&(new Date(a.date)-Date.now())/864e5<15;
 return `<div class="evt${passe?" passe":""}${proche?" proche":""}"><time><b>${+j}</b><small>${MOIS[+m-1].slice(0,4)}. ${y}</small></time>${img(c?c.p:"horloge")}<span>${e(a.t)}</span></div>`}
function agenda(){let h="",mm="",aujMis=false;
 DATA.agenda.forEach(a=>{const k=a.date.slice(0,7);if(!aujMis&&a.date>=AUJ){h+=`<div class="auj">Aujourd'hui, ${dateFr(AUJ)}</div>`;aujMis=true}
  if(k!==mm){mm=k;h+=`<div class="mois">${MOIS[+k.slice(5)-1]} ${k.slice(0,4)}</div>`}h+=evt(a)});
 return `<div class="tete-col apparait">${img("horloge")}<div><span class="etiq">Agenda</span><h1>Les rendez-vous et les échéances</h1><p>Du premier échange en juin 2026 à l'horizon de l'article en juillet 2027. Les dates futures sont indicatives.</p></div></div><section><div class="frise">${h}</div></section>`}

function recherche(q){const m=q.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");const n=s=>s.toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
 const l=docs.filter(d=>n(d.t+" "+d.texte).includes(m));
 return `<div class="tete-col apparait">${img("loupe")}<div><span class="etiq">Recherche</span><h1>« ${e(q)} »</h1><p>${l.length} document${l.length>1?"s":""} trouvé${l.length>1?"s":""}, dans les titres et dans le texte.</p></div></div><section><div class="grille">${l.map(carte).join("")}</div></section>`}

function mentions(){return `<div class="tete-col apparait">${img("bouclier")}<div><span class="etiq">Mentions légales</span>${DATA.edition==="public"?`<h1>Un espace de travail de recherche</h1><p>Ce site n'a aucun but commercial. C'est l'espace de travail d'un projet de thèse, partagé avec son directeur pressenti.</p>`:`<h1>Un espace de travail privé</h1><p>Ce site n'est ni un site public ni un site commercial. C'est l'espace de travail personnel d'un projet de thèse.</p>`}</div></div>
 <section class="mentions">
 <h2>Qui publie ce site</h2><p>Guilhem Mesnier, à titre personnel, dans le cadre de son projet de thèse CIFRE en sciences de l'information et de la communication (Laboratoire Communication et Sociétés, Université Clermont Auvergne). Hébergement : GitHub Pages (GitHub, Inc., 88 Colin P. Kelly Jr. Street, San Francisco, CA 94107, États-Unis).</p>
 <h2>À quoi il sert</h2><p>À ranger et à relire les documents de travail de la thèse, et à les partager avec le directeur de thèse pressenti. Il n'est pas référencé par les moteurs de recherche, il n'a aucun but commercial, il ne vend rien, ne contient aucune publicité et ne recueille aucune donnée sur ses visiteurs.</p>
 <h2>Les documents</h2><p>Les documents sont des travaux personnels et universitaires en cours. Ils ne sont pas destinés à être diffusés, copiés ou réutilisés. Merci de ne pas les transmettre sans l'accord de leur auteur.</p>
 ${DATA.edition==="public"?`<h2>La typographie</h2><p>Le site utilise une police libre, dérivée de Mona Sans (© 2022 The Mona Sans Project Authors), publiée sous la licence SIL Open Font License 1.1, qui en permet l'usage, y compris commercial, et la redistribution. Conformément à cette licence, la version dérivée porte un autre nom et le texte de la licence est joint au site : <a href="polices/OFL.txt">polices/OFL.txt</a>.</p><h2>Les éléments graphiques</h2><p>Les pictogrammes, les couleurs et la mise en page ont été créés pour ce projet par Guilhem Mesnier.</p>`:`<h2>La typographie et les éléments graphiques</h2><p>La mise en forme du site reprend, à titre pédagogique et pour un usage strictement académique, non commercial et non public, des polices et des éléments graphiques dont les droits appartiennent à leurs titulaires. Aucun de ces éléments n'est proposé au téléchargement ni à la redistribution. Tout titulaire de droits qui souhaite leur retrait peut écrire à l'auteur : ils seront retirés sans délai.</p>
 `}<h2>Contact</h2><p>Pour toute demande, notamment de retrait : par l'intermédiaire du Laboratoire Communication et Sociétés de l'Université Clermont Auvergne, ou directement auprès de Guilhem Mesnier.</p>
 </section>`}
/* Lecteur de documents */
const V=document.getElementById("visio"),vf=document.getElementById("v-f");let liste=[],pos=0;
function ouvrir(id){const d=docs.find(x=>x.id===id);if(!d)return;liste=[...document.querySelectorAll("#app .doc")].map(b=>b.dataset.doc);pos=Math.max(0,liste.indexOf(id));
 const c=col(d.c);document.getElementById("v-t").textContent=d.t;document.getElementById("v-meta").textContent=`${c?c.t+" · ":""}${dateFr(d.date)} · ${d.pages} pages · ${d.mo} Mo`;
 vf.src=`f/${d.id}.pdf#navpanes=0&view=FitH`;const t=document.getElementById("v-tel");t.href=`f/${d.id}.pdf`;t.download=d.t+".pdf";document.getElementById("v-ong").href=`f/${d.id}.pdf`;
 V.hidden=false;document.body.style.overflow="hidden"}
function fermer(){V.hidden=true;vf.src="about:blank";document.body.style.overflow=""}
function aller(p){if(!liste.length)return;pos=(pos+p+liste.length)%liste.length;ouvrir(liste[pos])}
document.getElementById("v-x").onclick=fermer;document.getElementById("v-prec").onclick=()=>aller(-1);document.getElementById("v-suiv").onclick=()=>aller(1);
addEventListener("keydown",ev=>{if(V.hidden)return;if(ev.key==="Escape")fermer();if(ev.key==="ArrowRight")aller(1);if(ev.key==="ArrowLeft")aller(-1)});
app.addEventListener("click",ev=>{const b=ev.target.closest(".doc");if(b)ouvrir(b.dataset.doc)});

/* Routes */
function route(){const h=location.hash||"#/",q=document.getElementById("q");fermer();
 let html;if(h.startsWith("#/c/"))html=collection(h.slice(4));else if(h==="#/tout")html=tout();else if(h==="#/agenda")html=agenda();else if(h==="#/projet")html=projet();else if(h==="#/mentions")html=mentions();else if(h.startsWith("#/q/"))html=recherche(decodeURIComponent(h.slice(4)));else html=accueil();
 app.innerHTML=html;document.querySelectorAll(".nav a").forEach(a=>a.classList.toggle("on",a.getAttribute("href")===h||(h.startsWith("#/c/")&&a.getAttribute("href")==="#/tout")));
 if(!h.startsWith("#/q/"))q.value="";scrollTo({top:0,behavior:"instant"})}
addEventListener("hashchange",route);
let tq;document.getElementById("q").addEventListener("input",ev=>{clearTimeout(tq);const v=ev.target.value.trim();tq=setTimeout(()=>{location.hash=v.length>1?"#/q/"+encodeURIComponent(v):"#/"},280)});

/* Réglages : palette et mode, gardés sur l'appareil */
document.querySelectorAll(".pal button").forEach(b=>b.onclick=()=>{R.dataset.pal=b.dataset.pal;try{localStorage.setItem("th-pal",b.dataset.pal)}catch(x){}majPics()});
document.getElementById("mode").onclick=()=>{R.dataset.mode=R.dataset.mode==="sombre"?"clair":"sombre";try{localStorage.setItem("th-mode",R.dataset.mode)}catch(x){}majPics()};

/* La barre se range en descendant, revient en remontant */
let y0=0;addEventListener("scroll",()=>{const y=scrollY;document.getElementById("barre").classList.toggle("cachee",y>y0&&y>160);y0=y},{passive:true});

document.getElementById("fait").textContent="Mis à jour le "+DATA.fait+".";
majPics();route();
})();
