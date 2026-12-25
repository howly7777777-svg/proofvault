(function(){
var LANGS=["en","zh-Hant","ja","de","ko","fr","es"];
function norm(l){if(!l)return null;l=String(l).replace(/_/g,"-");var x=l.toLowerCase();
 if(x.indexOf("zh")===0)return "zh-Hant";
 if(x.indexOf("ja")===0)return "ja"; if(x.indexOf("ko")===0)return "ko";
 if(x.indexOf("de")===0)return "de"; if(x.indexOf("fr")===0)return "fr";
 if(x.indexOf("es")===0)return "es"; if(x.indexOf("en")===0)return "en"; return null;}
function pick(){var h=norm(decodeURIComponent((location.hash||"").slice(1)));if(h)return h;
 try{var s=norm(localStorage.getItem("pv-lang"));if(s)return s;}catch(e){}
 var ls=navigator.languages||[navigator.language];for(var i=0;i<ls.length;i++){var n=norm(ls[i]);if(n)return n;}
 return "en";}
function apply(L,save){if(LANGS.indexOf(L)<0)L="en";
 document.documentElement.setAttribute("lang",L);
 var els=document.querySelectorAll("[data-lang]");for(var i=0;i<els.length;i++){els[i].classList.toggle("is-active",els[i].getAttribute("data-lang")===L);}
 var bs=document.querySelectorAll("[data-set-lang]");for(var j=0;j<bs.length;j++){bs[j].setAttribute("aria-pressed",bs[j].getAttribute("data-set-lang")===L?"true":"false");}
 if(save){try{localStorage.setItem("pv-lang",L);}catch(e){}
  var links=document.querySelectorAll("nav a, p.links a, footer a");for(var k=0;k<links.length;k++){var a=links[k];var hr=a.getAttribute("href");if(hr&&hr.indexOf("mailto:")!==0&&hr.indexOf("http")!==0){a.setAttribute("href",hr.split("#")[0]+"#"+L);}}
  if(history.replaceState){history.replaceState(null,"","#"+L);}else{location.hash=L;}}}
document.addEventListener("DOMContentLoaded",function(){apply(pick(),true);
 var bs=document.querySelectorAll("[data-set-lang]");for(var j=0;j<bs.length;j++){(function(b){b.addEventListener("click",function(){apply(b.getAttribute("data-set-lang"),true);});})(bs[j]);}});
window.addEventListener("hashchange",function(){var h=norm(decodeURIComponent((location.hash||"").slice(1)));if(h)apply(h,true);});
})();
