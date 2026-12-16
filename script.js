(function(){
  var $=function(i){return document.getElementById(i)};
  var P=$("prog");
  var BG=document.querySelector(".bg"),HE=$("home");
  function pg(){var h=document.documentElement,m=h.scrollHeight-h.clientHeight;P.style.transform="scaleX("+(m>0?h.scrollTop/m:0)+")";BG.style.setProperty("--ov",Math.min(1,Math.max(0,h.scrollTop/(HE.offsetHeight*.75))))}
  addEventListener("scroll",pg,{passive:true});pg();

  var rv=[].slice.call(document.querySelectorAll(".rv"));
  if("IntersectionObserver" in window){
    var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}})},{threshold:.12});
    rv.forEach(function(el){o.observe(el)});
  }else{rv.forEach(function(el){el.classList.add("in")})}

  var links=[].slice.call(document.querySelectorAll("#nav a"));
  var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){links.forEach(function(a){a.classList.toggle("on",a.getAttribute("href")==="#"+e.target.id)})}})},{rootMargin:"-45% 0px -50% 0px"});
  ["home","tentang","gfx","motion","story","connect"].forEach(function(id){io.observe($(id))});

  var dlg=$("dlg"),det=$("det"),rd=$("rdr");
  document.addEventListener("click",function(e){
    var b=e.target.closest(".vd");
    if(b){var f=b.closest(".work"),fi=f.querySelector("img");$("detimg").src=fi.src;$("detimg").alt=fi.alt;$("detbody").innerHTML=f.querySelector(".dtl").innerHTML;det.showModal();return}
    b=e.target.closest(".rd");
    if(b){$("rt").textContent=b.dataset.t;$("rb").innerHTML=$(b.dataset.s).innerHTML;rd.showModal();return}
    b=e.target.closest(".work img");
    if(b){$("dimg").src=b.src;$("dimg").alt=b.alt;dlg.showModal()}
  });
  [dlg,det,rd].forEach(function(d){d.addEventListener("click",function(e){if(e.target===d||e.target.closest(".dx"))d.close()})});

  var ms=$("ms");
  
  
  
  
  ms.addEventListener("play",function(e){[].forEach.call(ms.querySelectorAll("video"),function(v){if(v!==e.target)v.pause()})},true);
})();