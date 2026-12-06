document.addEventListener("DOMContentLoaded",()=>{
  const year=document.getElementById("year");
  if(year) year.textContent=new Date().getFullYear();
  const toggle=document.querySelector(".menu-toggle");
  const nav=document.querySelector(".nav");
  if(toggle&&nav){
    toggle.addEventListener("click",()=>{
      const open=nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded",String(open));
      toggle.setAttribute("aria-label",open?"Fermer le menu":"Ouvrir le menu");
      toggle.textContent=open?"×":"☰";
    });
    nav.querySelectorAll("a").forEach(a=>a.addEventListener("click",()=>{
      nav.classList.remove("open");toggle.setAttribute("aria-expanded","false");
      toggle.setAttribute("aria-label","Ouvrir le menu");toggle.textContent="☰";
    }));
  }
  document.querySelectorAll(".faq-list details").forEach(detail=>{
    detail.addEventListener("toggle",()=>{
      if(detail.open) document.querySelectorAll(".faq-list details").forEach(other=>{if(other!==detail)other.open=false;});
    });
  });
  // No analytics or advertising cookies are enabled. Store only the visitor's choice.
  const banner=document.getElementById("cookie-banner");
  if(banner){
    let choice=null;
    try{choice=localStorage.getItem("inkandsnow-cookie-choice");}catch(e){}
    if(!choice) banner.hidden=false;
    const saveChoice=value=>{
      try{localStorage.setItem("inkandsnow-cookie-choice",value);}catch(e){}
      banner.hidden=true;
    };
    const accept=document.getElementById("cookie-accept");
    const reject=document.getElementById("cookie-reject");
    if(accept) accept.addEventListener("click",()=>saveChoice("accepted"));
    if(reject) reject.addEventListener("click",()=>saveChoice("rejected"));
  }
});