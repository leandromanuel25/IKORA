
const demoData={
 properties:[
 {name:"Vivenda Horizonte",type:"Vivenda",city:"Talatona, Luanda",price:85000,owner:"Proprietário A",status:"Aprovado"},
 {name:"Apartamento Baía",type:"Apartamento",city:"Marginal, Luanda",price:55000,owner:"Proprietário B",status:"Aprovado"},
 {name:"Casa do Mussulo",type:"Casa",city:"Ilha do Mussulo",price:110000,owner:"Proprietário C",status:"Pendente"},
 {name:"Residência Miramar",type:"Apartamento",city:"Miramar, Luanda",price:45000,owner:"Proprietário D",status:"Aprovado"},
 {name:"Refúgio da Costa",type:"Vivenda",city:"Benguela",price:95000,owner:"Proprietário E",status:"Pendente"},
 {name:"Casa Kilamba",type:"Casa",city:"Kilamba, Luanda",price:40000,owner:"Proprietário F",status:"Rejeitado"},
 {name:"Vivenda Sol Nascente",type:"Vivenda",city:"Talatona, Luanda",price:125000,owner:"Proprietário A",status:"Pendente"},
 {name:"Apartamento Central",type:"Apartamento",city:"Maianga, Luanda",price:62000,owner:"Proprietário B",status:"Pendente"},
 {name:"Hotel Vista Mar",type:"Hotel",city:"Luanda",price:105000,owner:"Hotel parceiro",status:"Pendente"}
 ],
 bookings:[
 ["IK-2026-001","Ana Manuel","Vivenda Horizonte","12 Dez 2026","170.000 Kz","Confirmada"],
 ["IK-2026-002","Paulo Domingos","Apartamento Baía","15 Dez 2026","110.000 Kz","Pendente"],
 ["IK-2026-003","Marta Silva","Casa do Mussulo","18 Dez 2026","220.000 Kz","Confirmada"],
 ["IK-2026-004","João Pedro","Residência Miramar","20 Dez 2026","90.000 Kz","Cancelada"],
 ["IK-2026-005","Sara António","Refúgio da Costa","22 Dez 2026","190.000 Kz","Confirmada"]
 ],
 approvals:[
 ["Vivenda Sol Nascente","Proprietário A","Talatona, Luanda","Pendente"],
 ["Apartamento Central","Proprietário B","Maianga, Luanda","Pendente"],
 ["Hotel Vista Mar","Hotel parceiro","Luanda","Pendente"],
 ["Casa do Miradouro","Proprietário C","Miramar, Luanda","Pendente"]
 ]
};
const readState=()=>{try{return JSON.parse(localStorage.getItem("ikoraAdminDemo"))||{}}catch(e){return {}}};
let state=readState();
const save=()=>localStorage.setItem("ikoraAdminDemo",JSON.stringify(state));
const $=s=>document.querySelector(s);
const money=n=>Number(n).toLocaleString("pt-PT")+" Kz";
function toast(msg){const t=$("#toast");if(!t)return;t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2500)}
function statusPill(s){let cls=({Pendente:"pending",Aprovado:"approved",Aprovada:"approved",Confirmada:"confirmed",Rejeitado:"rejected",Rejeitada:"rejected",Cancelada:"cancelled",Activa:"active",Publicado:"approved","Por moderar":"pending",Publicada:"approved",Ocultada:"rejected"})[s]||"";return `<span class="pill ${cls}">${s}</span>`}
function getApprovals(){return state.approvals||demoData.approvals.map(x=>[...x])}
function setApproval(i,s){const a=getApprovals();a[i][3]=s;state.approvals=a;save();toast(`Submissão ${s.toLowerCase()} (demonstração)`);renderApprovals()}
function renderApprovals(target="#approvalRows",filter=""){const rows=getApprovals().map((a,i)=>({...a,i})).filter(a=>!filter||a[3]===filter);const el=$(target);if(!el)return;el.innerHTML=rows.map(a=>`<tr><td><b>${a[0]}</b></td><td>${a[1]}</td><td>${a[2]}</td><td>${statusPill(a[3])}</td><td><div class="row-actions">${a[3]==="Pendente"?`<button class="icon-btn" data-approve="${a.i}">Aprovar</button><button class="icon-btn" data-reject="${a.i}">Rejeitar</button>`:"—"}</div></td></tr>`).join("")||'<tr><td colspan="5" class="empty">Não existem submissões para este filtro.</td></tr>';const count=getApprovals().filter(a=>a[3]==="Pendente").length;const c=$("#pendingCount");if(c)c.textContent=count+" pendentes"}
document.addEventListener("click",e=>{const a=e.target.closest("[data-approve]"),r=e.target.closest("[data-reject]");if(a)setApproval(+a.dataset.approve,"Aprovado");if(r)setApproval(+r.dataset.reject,"Rejeitado")});
const toggle=$("#mobileToggle");if(toggle)toggle.onclick=()=>$("#sidebar").classList.toggle("open");
