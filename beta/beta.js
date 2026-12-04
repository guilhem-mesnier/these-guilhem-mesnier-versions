/* Site bêta : un panneau pour allumer ou éteindre les essais, gardés sur l'appareil */
(function(){
  const ESSAIS=[["fine","Barre fine","La barre collée en haut, sans arrondi."],["grandes","Grandes affiches","Des affiches de documents plus grandes."],["lecture","Lecture confortable","Un texte plus grand et plus aéré."],["surligneur","Surligneur","Les étiquettes sur bandeau citron penché."]];
  const R=document.documentElement;let on={};try{on=JSON.parse(localStorage.getItem("th-beta")||"{}")}catch(e){}
  function appliquer(){ESSAIS.forEach(([k])=>R.classList.toggle("essai-"+k,!!on[k]))}
  const b=document.createElement("div");b.className="beta-bandeau";b.innerHTML='<b>Bêta</b><span>Site d\'essai des prochaines fonctionnalités</span><button type="button">Les essais</button>';
  const p=document.createElement("div");p.className="beta-panneau";p.hidden=true;
  p.innerHTML='<h4>Les essais en cours</h4><p>Allumez un essai pour le voir sur tout le site. Rien n\'est envoyé : le choix reste sur cet appareil.</p>'+ESSAIS.map(([k,t,d])=>`<label><input type="checkbox" data-k="${k}" ${on[k]?"checked":""}><span>${t}<small>${d}</small></span></label>`).join("")+'<p style="margin:12px 0 0"><a href="../">← Toutes les versions</a> · <a href="../barres.html">Les barres</a></p>';
  document.body.append(b,p);b.querySelector("button").onclick=()=>p.hidden=!p.hidden;
  p.querySelectorAll("input").forEach(i=>i.onchange=()=>{on[i.dataset.k]=i.checked;try{localStorage.setItem("th-beta",JSON.stringify(on))}catch(e){}appliquer()});
  appliquer();
})();
