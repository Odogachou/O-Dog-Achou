function esc(t){return String(t==null?"":t).replace(/[&<>"']/g,function(c){return {"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function safe(u){return /^https?:\/\//.test(u)?u:""}
function brl(n){return n.toLocaleString("pt-BR",{style:"currency",currency:"BRL"})}
document.querySelectorAll("[data-grupo]").forEach(function(a){a.href=GRUPO});

var lista=document.getElementById("ofertas-lista"),chips=document.getElementById("chips"),filtro="Todas";
function card(o){
 var pct=o.desc||((o.de>o.por&&o.por>0)?Math.round((1-o.por/o.de)*100):0);
 var pic=safe(o.img)?'<img src="'+esc(safe(o.img))+'" alt="'+esc(o.nome)+'" loading="lazy">':esc(o.emoji||"🛍️");
 return '<article class="card">'+(o.exemplo?'<span class="tag">Exemplo</span>':'')+(pct?'<span class="off">-'+pct+'%</span>':'')+
 '<div class="pic">'+pic+'</div><h3>'+esc(o.nome)+'</h3><span class="loja">'+esc(o.loja)+'</span>'+
 '<span class="old">'+(o.de>0&&o.por>0?brl(o.de):'')+'</span><span class="price">'+(o.por>0?brl(o.por):'Confira no grupo')+'</span>'+
 '<a class="go" href="'+esc(safe(o.link)||GRUPO)+'" target="_blank" rel="noopener">Conferir oferta</a></article>';
}
function desenhar(){
 lista.innerHTML=OFERTAS.filter(function(o){return filtro==="Todas"||o.cat===filtro}).map(card).join("");
 chips.querySelectorAll(".chip").forEach(function(c){c.setAttribute("aria-pressed",c.textContent===filtro)});
}
var cats=["Todas"];OFERTAS.forEach(function(o){if(cats.indexOf(o.cat)<0)cats.push(o.cat)});
chips.innerHTML=cats.length>2?cats.map(function(c){return '<button class="chip" type="button">'+esc(c)+'</button>'}).join(""):"";
chips.addEventListener("click",function(e){if(e.target.classList.contains("chip")){filtro=e.target.textContent;desenhar()}});
desenhar();

document.getElementById("cupons-lista").innerHTML=CUPONS.map(function(c){
 return '<div class="coupon"><b>'+esc(c.titulo)+'</b><span>'+esc(c.regra)+'</span><small>'+esc(c.loja)+(c.exemplo?' · Exemplo':'')+(c.validade?' · '+esc(c.validade):'')+'</small>'+
 '<div class="code"><code>'+esc(c.codigo)+'</code><button class="copy" type="button" data-c="'+esc(c.codigo)+'">Copiar</button></div>'+
 (safe(c.link)?'<a class="go" style="margin-top:10px" href="'+esc(safe(c.link))+'" target="_blank" rel="noopener">Ir para a loja</a>':'')+'</div>';
}).join("");
document.getElementById("cupons-lista").addEventListener("click",function(e){
 var b=e.target.closest(".copy");if(!b)return;
 function ok(){b.textContent="Copiado!";b.classList.add("ok");setTimeout(function(){b.textContent="Copiar";b.classList.remove("ok")},1800)}
 try{navigator.clipboard.writeText(b.getAttribute("data-c")).then(ok,ok)}catch(x){ok()}
});
