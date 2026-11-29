/* Accès réservé (Doc, Student) : tant qu'un module n'est pas ouvert au public, il demande le code administrateur.
   Même code que le mode Admin de Trade. Simple barrière d'accès : elle empêche de tomber dessus, elle ne protège pas des contenus secrets. */
(function(){
 var H="2a216c7017f0c2f1fa76dad590ad3a163415715eb4edb9ed04a9cf0995fe3efa",K="aros-admin";
 function ok(){try{return localStorage.getItem(K)===H}catch(e){return false}}
 if(ok())return;
 var en=/^en/i.test(navigator.language||""),root=document.documentElement;
 root.classList.add("aros-locked");
 var st=document.createElement("style");
 st.textContent="html.aros-locked,html.aros-locked body{overflow:hidden!important}html.aros-locked body>*:not(#aros-gate){display:none!important}#aros-gate{position:fixed;inset:0;z-index:2147483647;display:flex;align-items:center;justify-content:center;padding:20px;background:#0c1424;color:#eef2fa;font:16px/1.5 system-ui,-apple-system,Segoe UI,Roboto,sans-serif}#aros-gate form{width:100%;max-width:340px;display:flex;flex-direction:column;gap:12px}#aros-gate h1{margin:0;font-size:1.4rem}#aros-gate p{margin:0;color:#aab6cc}#aros-gate input{font:inherit;padding:12px 14px;border-radius:10px;border:1px solid #3a4a68;background:#101b30;color:inherit}#aros-gate button{font:inherit;font-weight:700;padding:12px 14px;border-radius:10px;border:0;background:#f2b705;color:#1a1400;cursor:pointer}#aros-gate .e{color:#ff8a8a;min-height:1.2em}#aros-gate a{color:#9db8ff}";
 document.head.appendChild(st);
 var g=document.createElement("div");g.id="aros-gate";
 g.innerHTML='<form autocomplete="off"><h1>'+(en?"Restricted access":"Accès réservé")+'</h1><p>'+(en?"This module is not open to the public yet.":"Ce module n’est pas encore ouvert au public.")+'</p><input type="password" id="aros-code" placeholder="'+(en?"Admin code":"Code administrateur")+'" autocomplete="off"><div class="e" id="aros-err" role="alert"></div><button type="submit">'+(en?"Enter":"Entrer")+'</button><a href="../">'+(en?"← Back to home":"← Retour à l’accueil")+'</a></form>';
 document.body.insertBefore(g,document.body.firstChild);
 g.querySelector("form").addEventListener("submit",function(ev){
  ev.preventDefault();
  var v=(document.getElementById("aros-code").value||"").trim().toLowerCase();
  crypto.subtle.digest("SHA-256",new TextEncoder().encode(v)).then(function(b){
   var hx=Array.from(new Uint8Array(b)).map(function(x){return x.toString(16).padStart(2,"0")}).join("");
   if(hx===H){try{localStorage.setItem(K,H)}catch(e){}root.classList.remove("aros-locked");g.remove()}
   else{document.getElementById("aros-err").textContent=en?"Wrong code.":"Code incorrect."}
  }).catch(function(){document.getElementById("aros-err").textContent=en?"Not available in this browser.":"Indisponible dans ce navigateur."});
 });
})();
