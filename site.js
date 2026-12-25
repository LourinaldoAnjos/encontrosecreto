(function(){
"use strict";
const cfg=CONFIGURACAO;
const qs=(s)=>document.querySelectorAll(s);
const set=(s,v)=>qs(s).forEach(e=>e.textContent=v);
set("[data-preco]",cfg.preco);
qs("[data-preco-anterior]").forEach(e=>{e.textContent="De "+cfg.precoAnterior;e.hidden=!String(cfg.precoAnterior||"").trim();});
set("[data-responsavel]",cfg.responsavel||"Responsável a configurar");
set("[data-documento]",String(cfg.documento||"").trim());
set("[data-endereco]",String(cfg.enderecoComercial||"").trim());
qs("[data-documento-linha]").forEach(e=>e.hidden=!String(cfg.documento||"").trim());
qs("[data-endereco-linha]").forEach(e=>e.hidden=!String(cfg.enderecoComercial||"").trim());
const email=String(cfg.contato||"").trim();
const emailValido=/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
qs("[data-email]").forEach(e=>{e.hidden=!emailValido;if(emailValido){e.textContent=email;e.href="mailto:"+email;}});
qs("[data-sem-email]").forEach(e=>e.hidden=emailValido);
let checkout=null;
try{const u=new URL(cfg.checkout);if(u.protocol==="https:"){checkout=u;new URLSearchParams(location.search).forEach((v,k)=>{if(k.toLowerCase()!=="src")checkout.searchParams.set(k,v);});}}catch(e){}
qs(".checkout-link").forEach(a=>{
 if(checkout)a.href=checkout.href;
 else a.addEventListener("click",e=>{e.preventDefault();alert("O checkout do Encontro Secreto ainda está sendo configurado.");});
});
const key="encontro-secreto-cookies-v1";
function leitura(){try{return localStorage.getItem(key);}catch(e){return null;}}
function gravar(v){try{localStorage.setItem(key,v);}catch(e){}}
const painel=document.getElementById("cookie-panel");
const publicado=location.protocol==="https:"&&!["localhost","127.0.0.1"].includes(location.hostname);
const podeRastrear=!!checkout&&publicado&&cfg.ativarRastreamento;
let iniciou=false,preferencia=leitura();
function carregar(){
 if(iniciou||!podeRastrear||preferencia!=="aceito")return;
 iniciou=true;
 if(/^\d+$/.test(String(cfg.metaPixelId||""))){
  if(!window.fbq){const f=window;const n=f.fbq=function(){n.callMethod?n.callMethod.apply(n,arguments):n.queue.push(arguments);};if(!f._fbq)f._fbq=n;n.push=n;n.loaded=true;n.version="2.0";n.queue=[];const s=document.createElement("script");s.async=true;s.src="https://connect.facebook.net/en_US/fbevents.js";document.head.appendChild(s);}
  window.fbq("init",String(cfg.metaPixelId));window.fbq("track","PageView");
 }
 if(cfg.ativarUtmify){const u=document.createElement("script");u.async=true;u.src="https://cdn.utmify.com.br/scripts/utms/latest.js";u.setAttribute("data-utmify-prevent-xcod-sck","");u.setAttribute("data-utmify-prevent-subids","");document.head.appendChild(u);}
}
function escolher(v){preferencia=v;gravar(v);if(painel)painel.hidden=true;set("[data-cookie-status]",v==="aceito"?"Medição opcional permitida.":"Medição opcional recusada.");if(v==="aceito")carregar();else if(iniciou)location.reload();}
qs("[data-cookie-choice]").forEach(b=>b.addEventListener("click",()=>escolher(b.dataset.cookieChoice)));
if(preferencia==="aceito")carregar();
else if(!preferencia&&podeRastrear&&painel)painel.hidden=false;
set("[data-cookie-status]",preferencia==="aceito"?"Medição opcional permitida.":preferencia==="recusado"?"Medição opcional recusada.":"Nenhuma preferência registrada.");
// A versão independente abre as três páginas internas sem arquivos adicionais.
const vendas=document.getElementById("vendas");
if(vendas&&document.getElementById("termos")){
 function rota(){const id=location.hash.slice(1);const pag=["termos","privacidade","contato"].includes(id)?id:null;vendas.hidden=!!pag;["termos","privacidade","contato"].forEach(k=>document.getElementById(k).hidden=k!==pag);if(pag){document.title=document.getElementById(pag).dataset.title+" — Encontro Secreto";window.scrollTo(0,0);}else{document.title="Encontro Secreto — Uma jornada de oração e intimidade com Deus";if(!id)window.scrollTo(0,0);}}
 addEventListener("hashchange",rota);rota();
}
})();