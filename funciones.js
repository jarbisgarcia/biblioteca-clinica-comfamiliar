const codes = {
  azul:{title:"Código Azul",desc:"Respuesta institucional ante paro cardiorrespiratorio.",protocol:"https://drive.google.com/file/d/1UTXONN-myc24OR5u9230pwPeS56DXSr_/view?usp=drive_link"},
  obstetrico:{title:"Código Obstétrico",desc:"Respuesta institucional ante emergencias obstétricas."},
  ictus:{title:"Código Ictus",desc:"Atención urgente del accidente cerebrovascular."},
  infarto:{title:"Código Infarto",desc:"Atención institucional del síndrome coronario agudo."},
  sepsis:{title:"Código Sepsis",desc:"Identificación y atención oportuna de la sepsis."}
};
const cards=[...document.querySelectorAll(".code-card")], dots=[...document.querySelectorAll(".dot")];
let selected=0;
function selectCode(index){
  selected=(index+cards.length)%cards.length;
  cards.forEach((card,i)=>card.classList.toggle("active",i===selected));
  dots.forEach((dot,i)=>dot.classList.toggle("active",i===selected));
  const key=cards[selected].dataset.code, data=codes[key];
  document.getElementById("detailTitle").textContent=data.title;
  document.getElementById("detailDescription").textContent=data.desc;
  const link=document.getElementById("protocolLink");
  if(data.protocol){link.href=data.protocol;link.style.display="inline-block";link.textContent="Consultar PDF ↗";}
  else{link.removeAttribute("href");link.style.display="none";}
  cards[selected].scrollIntoView({behavior:"smooth",block:"nearest",inline:"center"});
}
cards.forEach((card,i)=>card.addEventListener("click",()=>selectCode(i)));
dots.forEach((dot,i)=>dot.addEventListener("click",()=>selectCode(i)));
document.getElementById("prev").addEventListener("click",()=>selectCode(selected-1));
document.getElementById("next").addEventListener("click",()=>selectCode(selected+1));
selectCode(0);
