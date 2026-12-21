(function(){
  var d=document.documentElement,K={lang:"tl-lang2",theme:"tl-theme",seen:"tl-notice"};
  function get(k){try{return localStorage.getItem(k)}catch(e){return null}}
  function set(k,v){try{localStorage.setItem(k,v)}catch(e){}}
  function setLang(l){
    d.setAttribute("data-lang",l);d.lang=l;set(K.lang,l);
    document.querySelectorAll("[data-setlang]").forEach(function(b){
      b.setAttribute("aria-pressed",String(b.dataset.setlang===l));
    });
  }
  function setTheme(t){
    d.setAttribute("data-theme",t);set(K.theme,t);
    var b=document.getElementById("theme");
    if(b){b.setAttribute("aria-pressed",String(t==="light"));b.textContent=t==="light"?"\u263E":"\u2600";}
  }
  setLang(get(K.lang)||"en");
  setTheme(get(K.theme)||"dark");
  document.querySelectorAll("[data-setlang]").forEach(function(b){
    b.addEventListener("click",function(){setLang(b.dataset.setlang)});
  });
  var t=document.getElementById("theme");
  if(t)t.addEventListener("click",function(){setTheme(d.getAttribute("data-theme")==="light"?"dark":"light")});
  var n=document.getElementById("notice");
  if(n){
    if(get(K.seen))n.hidden=true;
    n.querySelector("button").addEventListener("click",function(){set(K.seen,"1");n.hidden=true});
  }
})();
