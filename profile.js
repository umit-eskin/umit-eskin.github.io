const printCV=document.getElementById("print-cv");if(printCV){printCV.hidden=false;printCV.addEventListener("click",()=>window.print())}document.querySelectorAll(".ue-portrait img").forEach(im=>{function hide(){im.parentElement.hidden=true}if(im.complete&&!im.naturalWidth)hide();else im.addEventListener("error",hide)})
/* Google Sites'ta kapak sayfa başlığında durur, çerçevede yinelenmez. */
if(window.top!==window.self)document.documentElement.classList.add("cerceve");
/* Google Sites çerçevesinde dış bağlantılar yeni sekmede açılır. */
if(window.top!==window.self)document.querySelectorAll('a[href^="http"]').forEach(a=>{if(a.host!==location.host){a.target="_blank";a.rel=(a.rel+" noopener").trim()}});
