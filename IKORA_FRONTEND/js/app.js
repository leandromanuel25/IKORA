const properties=[
 {name:"Vivenda Horizonte",type:"Vivenda",city:"Talatona, Luanda",capacity:6,price:85000,photo:"photo-1600607687920-4e2a09cf159d",kind:"Casa turística"},
 {name:"Apartamento Baía",type:"Apartamento",city:"Marginal, Luanda",capacity:4,price:55000,photo:"photo-1600210492486-724fe5c67fb0",kind:"Casa turística"},
 {name:"Casa do Mussulo",type:"Casa",city:"Ilha do Mussulo",capacity:8,price:110000,photo:"photo-1600607687939-ce8a6c25118c",kind:"Casa turística"},
 {name:"Residência Miramar",type:"Apartamento",city:"Miramar, Luanda",capacity:2,price:45000,photo:"photo-1600566753086-00f18fb6b3ea",kind:"Casa turística"},
 {name:"Refúgio da Costa",type:"Vivenda",city:"Benguela",capacity:6,price:95000,photo:"photo-1600607687644-c7171b42498f",kind:"Casa turística"},
 {name:"Casa Kilamba",type:"Casa",city:"Kilamba, Luanda",capacity:4,price:40000,photo:"photo-1600585154340-be6161a56a0c",kind:"Casa turística"}
];
const hotels=[
 {name:"Hotel Atlântico ÍKORA",city:"Ingombota, Luanda",price:72000,capacity:2,photo:"photo-1566073771259-6a8506099945",kind:"Hotel parceiro"},
 {name:"Hotel Miradouro",city:"Talatona, Luanda",price:98000,capacity:2,photo:"photo-1542314831-068cd1dbfeeb",kind:"Hotel parceiro"},
 {name:"Pousada da Baía",city:"Benguela",price:62000,capacity:2,photo:"photo-1571896349842-33c89424de2d",kind:"Hotel parceiro"}
];
const $=s=>document.querySelector(s);
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
function page(id){document.querySelectorAll(".page").forEach(p=>p.classList.toggle("active",p.id===id));document.querySelectorAll(".main-nav button").forEach(b=>b.classList.toggle("selected",b.dataset.page===id));window.scrollTo({top:0,behavior:"smooth"});$(".main-nav").classList.remove("open")}
document.addEventListener("click",e=>{const b=e.target.closest("[data-page]");if(b){e.preventDefault();page(b.dataset.page)}});
function card(p){return `<article class="listing-card"><div class="listing-photo" style="background-image:url('https://images.unsplash.com/${p.photo}?auto=format&fit=crop&w=900&q=80')"><span>${p.kind}</span></div><div class="listing-body"><h3>${p.name}</h3><p>${p.city} · ${p.capacity} hóspedes</p><div class="listing-meta"><span class="price">${p.price.toLocaleString("pt-PT")} Kz <small>/ noite</small></span><button class="text-link detail" data-name="${p.name}">Ver detalhes </button></div></div></article>`}
function render(){ $("#featuredListings").innerHTML=properties.slice(0,3).map(card).join("");$("#allListings").innerHTML=properties.map(card).join("");$("#hotelListings").innerHTML=hotels.map(card).join("");}
render();
function modal(title,body){$("#modalContent").innerHTML=`<span class="eyebrow">ÍKORA · DEMONSTRAÇÃO</span><h2>${title}</h2>${body}`;$("#modal").classList.add("show")}
$("#closeModal").onclick=()=>$("#modal").classList.remove("show");
$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")$("#modal").classList.remove("show")});
document.addEventListener("click",e=>{
 const detail=e.target.closest(".detail");if(detail){const p=[...properties,...hotels].find(x=>x.name===detail.dataset.name);modal(p.name,`<p>${p.city} · Capacidade para ${p.capacity} hóspedes.</p><p><b>${p.price.toLocaleString("pt-PT")} Kz / noite</b></p><p>Este alojamento é fictício e serve apenas para demonstrar a experiência de consulta. A disponibilidade e a reserva ainda não estão ligadas ao sistema.</p><button class="btn-primary" onclick="toast('Fluxo de reserva demonstrativo')">Consultar disponibilidade</button>`)}
 const req=e.target.closest(".request-service");if(req)modal("Solicitar "+req.dataset.service,`<p>Indique as informações para o pedido de serviço.</p><label>Data<input type="date" style="display:block;padding:10px;margin:8px 0;border:1px solid #ddd;width:100%"></label><label>Local<input placeholder="Local de recolha ou serviço" style="display:block;padding:10px;margin:8px 0;border:1px solid #ddd;width:100%"></label><button class="btn-primary" onclick="toast('Pedido de demonstração registado');document.querySelector('#modal').classList.remove('show')">Enviar pedido (teste)</button>`);
});
$("#homeSearch").onclick=()=>{$("#filterDestination").value=$("#homeDestination").value;page("homes");applyFilters()};
document.querySelectorAll(".destination").forEach(b=>b.onclick=()=>{$("#filterDestination").value=b.dataset.destination;page("homes");applyFilters()});
function applyFilters(){const d=$("#filterDestination").value.toLowerCase(),type=$("#filterType").value,cap=+$("#filterCapacity").value,price=+$("#filterPrice").value;const filtered=properties.filter(p=>(!d||p.city.toLowerCase().includes(d))&&(!type||p.type===type)&&p.capacity>=cap&&p.price<=price);$("#allListings").innerHTML=filtered.map(card).join("")||"<p>Não encontrámos alojamentos com estes filtros. Experimente alterar a pesquisa.</p>";$("#resultCount").textContent=`${filtered.length} alojamento(s) encontrado(s)`;}
$("#applyFilters").onclick=applyFilters;
$("#hotelSearch").onclick=()=>{const d=$("#hotelDestination").value.toLowerCase();const f=hotels.filter(h=>!d||h.city.toLowerCase().includes(d));$("#hotelListings").innerHTML=f.map(card).join("")||"<p>Não encontrámos hotéis para este destino.</p>"};
$("#loginForm").onsubmit=e=>{e.preventDefault();toast("Autenticação ainda não está activa neste protótipo")};
$("#registerDemo").onclick=()=>modal("Criar conta ÍKORA","<p>O registo será implementado na fase de desenvolvimento funcional.</p><button class='btn-primary' onclick=\"document.querySelector('#modal').classList.remove('show')\">Compreendi</button>");
$("#submitListing").onclick=()=>modal("Submeter alojamento","<p>O formulário completo de submissão será desenhado na próxima iteração do protótipo. Todas as submissões ficarão em estado de análise até aprovação da ÍKORA.</p>");
const approvals=[["Vivenda Sol Nascente","Proprietário A","Talatona"],["Apartamento Central","Proprietário B","Maianga"],["Hotel Vista Mar","Hotel parceiro","Luanda"],["Casa do Miradouro","Proprietário C","Miramar"]];
$("#approvalRows").innerHTML=approvals.map((a,i)=>`<tr><td>${a[0]}</td><td>${a[1]}</td><td>${a[2]}</td><td><span class="demo-tag">Pendente</span></td><td><button class="approve" data-approve="${i}">Aprovar</button><button class="reject" data-reject="${i}">Rejeitar</button></td></tr>`).join("");
document.addEventListener("click",e=>{if(e.target.dataset.approve!==undefined){e.target.closest("tr").children[3].innerHTML='<span style="color:#1e7041;font-weight:700">Aprovado (teste)</span>';e.target.disabled=true;toast("Aprovação demonstrativa. Nenhum anúncio real foi publicado.")}if(e.target.dataset.reject!==undefined){e.target.closest("tr").children[3].innerHTML='<span style="color:#94172b;font-weight:700">Rejeitado (teste)</span>';toast("Rejeição demonstrativa.")}});
$("#mobileMenu").onclick=()=>$(".main-nav").classList.toggle("open");
