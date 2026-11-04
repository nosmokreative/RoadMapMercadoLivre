/* painel.js — Roadmap Afiliado ML v13. Painel e resultados de mídia (v12). */
/* ==========================================================================
   v12 · F1 — guia Painel (estilo ClickUp Painéis / Monday Painel)
   v12 · F2 — Resultados reais e relatório de mídia (Campanha · Público · Anúncios)
   Cartões configuráveis em grade de 12 colunas, modo de edição, modelos,
   PNG, tela cheia. Gráficos em SVG próprio, sem biblioteca.
   Dados novos: W.dash (doc "dash"), W.results (doc "results"), W.act, task.doneAt.
   ========================================================================== */
(function(){
"use strict";
const WS=window.WS,{T,PRIO,fold,fmtD,addDays,nid,clone}=WS;
const W=()=>WS.W(),UI=WS.UI;
const V=$("v-painel");

/* ---------- utilidades ---------- */
const brl=n=>"R$ "+(Math.round(n||0)).toLocaleString("pt-BR");
const brl2=n=>(n||0).toLocaleString("pt-BR",{style:"currency",currency:"BRL"});
const num2=n=>isFinite(n)?n.toLocaleString("pt-BR",{minimumFractionDigits:2,maximumFractionDigits:2}):"—";
const pnum=s=>{s=String(s==null?"":s).trim().replace(/[R$\s]/g,"");if(!s)return 0;if(s.includes(","))s=s.replace(/\./g,"").replace(",",".");const n=parseFloat(s);return isFinite(n)?n:0};
const META_TAX=0.12;
const SIZES=[["P",3,"P · 1/4"],["M",4,"M · 1/3"],["G",6,"G · 1/2"],["XG",8,"XG · 2/3"],["I",12,"Inteiro"]];
const MES=["jan","fev","mar","abr","mai","jun","jul","ago","set","out","nov","dez"];
const ago=t=>{const s=Math.max(0,(Date.now()-t)/1000);if(s<60)return"agora";if(s<3600)return Math.floor(s/60)+" min";if(s<86400)return Math.floor(s/3600)+" h";const d=Math.floor(s/86400);return d===1?"ontem":d<30?d+" dias":fmtD(iso(new Date(t)))};

/* ---------- modelo de dados (W.v 2) ---------- */
function ensure(){const w=W();
  if(!w.dash||typeof w.dash!=="object")w.dash={cards:null,f:{ch:"",per:"30"}};
  w.dash.f=Object.assign({ch:"",per:"30"},w.dash.f||{});
  if(!w.results||typeof w.results!=="object")w.results={rows:{}};w.results.rows=w.results.rows||{};
  if(!Array.isArray(w.act))w.act=[];
  if((w.v||1)<2){const dc=WS.doneCol().id;Object.values(w.tasks||{}).forEach(t=>{if(t.status===dc&&!t.doneAt)t.doneAt=t.updated||t.created||Date.now()});w.v=2;WS.persistW()}
  return w}
WS.dashEnsure=ensure;

/* ---------- registro de atividade (W.act) ---------- */
function act(k,o){const w=ensure();w.act.unshift(Object.assign({t:Date.now(),k},o||{}));if(w.act.length>120)w.act.length=120}
WS.listen("task.created",({task,src})=>{if(!task||src==="trilha"||task.src==="trilha")return;act("created",{id:task.id,x:task.title})});
WS.listen("task.moved",({task,from,to})=>{if(!task)return;const dc=WS.doneCol().id;
  if(to===dc){task.doneAt=Date.now();act("done",{id:task.id,x:task.title})}
  else{if(from===dc)delete task.doneAt;act("moved",{id:task.id,x:task.title,c:(WS.col(to)||{}).n||""})}
  WS.persistW()});
WS.listen("task.deleted",({task})=>{if(task)act("deleted",{x:task.title});WS.persistW()});
WS.listen("lesson.done",({id})=>{const it=WS.itemById(id);act("lesson",{x:it?plain(it.n):"Lição"});WS.saveW("tasks")});
WS.listen("mission.done",({id})=>{const it=WS.itemById(id);act("mission",{x:it?plain(it.n):"Missão"});WS.saveW("tasks")});
WS.listen("result.added",({row})=>{act("result",{x:[row.camp,row.ad].filter(Boolean).join(" · ")||"Resultado"})});

/* ---------- filtros de tarefa (mesmos nomes da guia Kanban) ---------- */
const doneId=()=>WS.doneCol().id,isDone=t=>t.status===doneId();
const FIL={
  open:["Abertas",t=>!isDone(t),()=>({st:"@open"})],
  doing:["Em andamento",t=>!isDone(t)&&t.status!==(W().cols[0]||{}).id,()=>({st:"@doing"})],
  nodue:["Sem prazo",t=>!isDone(t)&&!t.due,()=>({st:"@open",due:"none"})],
  late:["Atrasadas",t=>!isDone(t)&&t.due&&t.due<today(),()=>({due:"late"})],
  today:["Vencem hoje",t=>!isDone(t)&&t.due===today(),()=>({due:"today",st:"@open"})],
  week:["Próximos 7 dias",t=>!isDone(t)&&t.due&&t.due>=today()&&t.due<=addDays(today(),7),()=>({due:"week",st:"@open"})],
  urgent:["Urgentes",t=>!isDone(t)&&t.prio===0,()=>({prio:"0",st:"@open"})],
  done:["Concluído",t=>isDone(t),()=>({st:doneId()})],
  all:["Todas",()=>true,()=>({})]};
const FILK=Object.keys(FIL);
const dashCh=()=>ensure().dash.f.ch;
const chOk=t=>{const c=dashCh();return c===""?true:c==="x"?t.ci==null:String(t.ci)===c};
const tasks=()=>T.all().filter(chOk);
function openKanban(kf){UI.kf=Object.assign({},kf||{});const c=dashCh();if(c!==""&&UI.kf.ch===undefined)UI.kf.ch=c;UI.kg=UI.kg==="prio"&&kf&&kf.prio!==undefined?"prio":"status";if(UI.kv==="cal")UI.kv="board";UI.kfOpen=true;WS.saveUI();go("kanban")}
WS.openKanban=openKanban;

/* ---------- período (resultados e atividade) ---------- */
const PER=[["7","Últimos 7 dias"],["30","Últimos 30 dias"],["mes","Este mês"],["ant","Mês passado"],["tudo","Tudo"]];
function perRange(){const p=ensure().dash.f.per,d=today();
  if(p==="7")return[addDays(d,-6),d];if(p==="30")return[addDays(d,-29),d];
  if(p==="mes")return[d.slice(0,8)+"01",d];
  if(p==="ant"){const n=new Date();n.setDate(1);n.setMonth(n.getMonth()-1);const a=iso(n);const e=new Date(n.getFullYear(),n.getMonth()+1,0);return[a,iso(e)]}
  return["0000-00-00","9999-99-99"]}
const perLabel=()=>(PER.find(p=>p[0]===ensure().dash.f.per)||PER[1])[1].toLowerCase();

/* ---------- resultados (F2) ---------- */
/* Linha no formato canônico, pronta para importação futura (CSV ou Meta Ads):
   {id,date,camp,pub,ad,spent,gmv,comm,extra,src,ext,created,updated} */
const R={
  all:()=>Object.values(ensure().results.rows).sort((a,b)=>(b.date||"").localeCompare(a.date||"")||(b.created||0)-(a.created||0)),
  inPer(){const [a,b]=perRange();return R.all().filter(r=>r.date>=a&&r.date<=b)},
  inv:r=>(r.spent||0)*(1+META_TAX)+(r.extra||0),
  add(o){const now=Date.now(),r=Object.assign({id:nid("r_"),date:today(),camp:"",pub:"",ad:"",spent:0,gmv:0,comm:0,extra:0,src:"manual",ext:"",created:now,updated:now},o);
    ensure().results.rows[r.id]=r;WS.saveW("results");emit("result.added",{row:r});WS.saveW("tasks");return r},
  update(id,p){const r=ensure().results.rows[id];if(!r)return;Object.assign(r,p,{updated:Date.now()});WS.saveW("results");emit("result.updated",{row:r});return r},
  remove(id){const r=ensure().results.rows[id];if(!r)return;delete ensure().results.rows[id];WS.saveW("results");emit("result.deleted",{row:r})},
  sum(rows){const s={spent:0,gmv:0,comm:0,extra:0,inv:0,n:rows.length};rows.forEach(r=>{s.spent+=r.spent||0;s.gmv+=r.gmv||0;s.comm+=r.comm||0;s.extra+=r.extra||0;s.inv+=R.inv(r)});
    s.roas=s.spent?s.gmv/s.spent:NaN;s.roasC=s.spent?s.comm/s.spent:NaN;s.luc=s.comm-s.inv;return s}
};
WS.R=R;
const CSVH=["data","campanha","publico","anuncio","ad_spent","gmv","comissao","outros_custos","fonte","id_externo"];
function csv(){const q=v=>{v=String(v==null?"":v);return/[;"\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
  return "﻿"+[CSVH.join(";")].concat(R.all().map(r=>[r.date,r.camp,r.pub,r.ad,num2(r.spent),num2(r.gmv),num2(r.comm),num2(r.extra),r.src,r.ext].map(q).join(";"))).join("\n")}
async function saveFile(name,blob){let dl=null;try{dl=window.claude&&claude.use?await claude.use("downloads"):null}catch(_){}
  if(dl){try{await dl.save({filename:name,data:blob});return true}catch(err){if(err&&err.code==="declined")return false}}
  const url=URL.createObjectURL(blob),a=document.createElement("a");a.href=url;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);return true}

function resultForm(id){const r=id?ensure().results.rows[id]:null,all=R.all(),uniq=k=>[...new Set(all.map(x=>x[k]).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
  const dl=(k,arr)=>`<datalist id="dl_${k}">${arr.map(v=>`<option value="${esc(v)}">`).join("")}</datalist>`;
  const v=k=>r?esc(r[k]||""):"",n=k=>r&&r[k]?esc(num2(r[k])):"";
  openSheet(`<h3>${r?"Editar resultado":"Lançar resultado"}</h3><p>Um lançamento por anúncio e dia (ou período). Investimento = Ad Spent + 12% de tributos da Meta + outros custos.</p>
   <div class="tgrid">
    <div><label class="lbl" for="rD">Data</label><input class="inp" type="date" id="rD" value="${r?esc(r.date):today()}"></div>
    <div><label class="lbl" for="rC">Campanha</label><input class="inp" id="rC" list="dl_camp" value="${v("camp")}" placeholder="ex.: Air fryer BF"></div>
    <div><label class="lbl" for="rP">Público</label><input class="inp" id="rP" list="dl_pub" value="${v("pub")}" placeholder="ex.: Cozinha 25–44"></div>
    <div><label class="lbl" for="rA">Anúncio</label><input class="inp" id="rA" list="dl_ad" value="${v("ad")}" placeholder="ex.: Vídeo gancho 1"></div>
    <div><label class="lbl" for="rS">Ad Spent (R$)</label><input class="inp" id="rS" inputmode="decimal" value="${n("spent")}" placeholder="0,00"></div>
    <div><label class="lbl" for="rG">GMV (R$)</label><input class="inp" id="rG" inputmode="decimal" value="${n("gmv")}" placeholder="0,00"></div>
    <div><label class="lbl" for="rM">Comissão (R$)</label><input class="inp" id="rM" inputmode="decimal" value="${n("comm")}" placeholder="do painel do afiliado"></div>
    <div><label class="lbl" for="rX">Outros custos (R$)</label><input class="inp" id="rX" inputmode="decimal" value="${n("extra")}" placeholder="ferramentas, criativo"></div>
   </div>${dl("camp",uniq("camp"))}${dl("pub",uniq("pub"))}${dl("ad",uniq("ad"))}
   <div class="rprev" id="rPrev"></div>
   ${r?`<div class="row" style="margin-top:12px"><button class="b3 ghost sm2" id="rDel">🗑 Excluir</button></div>`:""}
   <button class="b3" id="rOk" style="margin-top:10px">${r?"Salvar":"Lançar"}</button>${r?"":`<button class="b3 ghost" id="rMore" style="margin-top:10px">Lançar e fazer outro</button>`}`);
  const read=()=>({date:$("rD").value||today(),camp:$("rC").value.trim(),pub:$("rP").value.trim(),ad:$("rA").value.trim(),spent:pnum($("rS").value),gmv:pnum($("rG").value),comm:pnum($("rM").value),extra:pnum($("rX").value)});
  const prev=()=>{const o=read(),s=R.sum([o]);$("rPrev").innerHTML=`<span>Investimento <b>${brl2(s.inv)}</b></span><span>ROAS <b>${num2(s.roas)}</b></span><span>Lucro <b class="${s.luc<0?"neg":"pos"}">${brl2(s.luc)}</b></span>`};
  ["rS","rG","rM","rX"].forEach(k=>$(k).addEventListener("input",prev));prev();
  const ok=again=>{const o=read();if(!o.spent&&!o.gmv&&!o.comm){toast("Preencha Ad Spent, GMV ou comissão");return}
    if(r){R.update(r.id,o);toast("Resultado salvo")}else{R.add(o);toast("Resultado lançado 📈")}
    if(again){resultForm();setTimeout(()=>{$("rC").value=o.camp;$("rP").value=o.pub;$("rD").value=o.date;$("rA").focus()},50)}else closeSheet();renderPainel()};
  $("rOk").onclick=()=>ok(false);const m=$("rMore");if(m)m.onclick=()=>ok(true);
  const d=$("rDel");if(d)d.onclick=()=>{if(!d.dataset.c){d.dataset.c=1;d.textContent="Toque de novo";d.classList.add("red");return}R.remove(r.id);closeSheet();toast("Resultado excluído");renderPainel()};
  if(!r)setTimeout(()=>{const c=$("rC");if(c)c.focus()},260)}
WS.resultForm=resultForm;

function resultsList(){const rows=R.all();
  openSheet(`<h3>Lançamentos <span class="mut small">· ${rows.length}</span></h3><p>Toque para editar. CSV no formato que a importação futura vai ler.</p>
   <div class="row" style="margin-bottom:10px"><button class="b3 sm" id="rlNew">+ Lançar</button><button class="b3 ghost sm" id="rlCsv">⬇ CSV</button></div>
   <div class="rlist">${rows.map(r=>`<button class="rli" data-rid="${r.id}"><span class="d">${fmtD(r.date)}</span><span class="n"><b>${esc(r.camp||"Sem campanha")}</b><small>${esc([r.pub,r.ad].filter(Boolean).join(" · ")||"—")}</small></span><span class="v"><b>${brl(r.gmv)}</b><small>${brl(r.spent)} · ROAS ${num2(r.spent?r.gmv/r.spent:NaN)}</small></span></button>`).join("")||`<div class="mut small" style="padding:10px 0">Nenhum lançamento ainda.</div>`}</div>
   <button class="b3" id="rlOk" style="margin-top:12px">Fechar</button>`);
  $("rlNew").onclick=()=>resultForm();$("rlOk").onclick=closeSheet;
  $("rlCsv").onclick=async()=>{if(!rows.length)return toast("Nada para exportar");await saveFile("resultados-afiliado-ml.csv",new Blob([csv()],{type:"text/csv;charset=utf-8"}))};
  $("sheet").querySelector(".rlist").onclick=e=>{const b=e.target.closest("[data-rid]");if(b)resultForm(b.dataset.rid)}}
WS.resultsList=resultsList;

/* ---------- catálogo de cartões ---------- */
const CAT=[
  {t:"count",ic:"🔢",n:"Contador",d:"Número grande de um filtro de tarefas",s:"P",h:1,cfg:{f:"open"}},
  {t:"status",ic:"🍩",n:"Carga por status",d:"Rosca com as cores das colunas",s:"M",h:2},
  {t:"bars",ic:"📊",n:"Por prioridade, etiqueta ou capítulo",d:"Barras horizontais",s:"M",h:2,cfg:{by:"prio"}},
  {t:"doneweek",ic:"✅",n:"Concluídas nesta semana",d:"Barras de seg a dom + total",s:"M",h:2},
  {t:"due",ic:"⏰",n:"Vencem nesta semana ou atrasadas",d:"Lista por prazo, com concluir",s:"M",h:2},
  {t:"feed",ic:"🕘",n:"Última atividade",d:"Criada, movida, concluída, automação, lição",s:"M",h:2},
  {t:"list",ic:"☑️",n:"Lista de tarefas",d:"Qualquer filtro, com check",s:"M",h:2,cfg:{f:"open",tag:"",prio:""}},
  {t:"port",ic:"📁",n:"Portfólio",d:"Progresso por capítulo",s:"G",h:2},
  {t:"note",ic:"📝",n:"Nota",d:"Texto livre com negrito e lista",s:"M",h:1,cfg:{text:""}},
  {t:"trail",ic:"🗺️",n:"Trilha",d:"XP por dia, ofensiva e meta final",s:"M",h:2},
  {t:"kpi",ic:"💰",n:"Resultados · totais",d:"Investimento, Ad Spent, GMV, ROAS, comissão, lucro",s:"I",h:1,grp:"r"},
  {t:"media",ic:"📈",n:"Relatório de mídia",d:"Campanha · Público · Anúncios lado a lado",s:"I",h:2,grp:"r"},
  {t:"rows",ic:"🧾",n:"Lançamentos recentes",d:"Últimos resultados lançados",s:"G",h:2,grp:"r"}];
const catOf=t=>CAT.find(c=>c.t===t)||CAT[0];
const mk=(t,o)=>{const c=catOf(t);return Object.assign({id:nid("d_"),t,s:c.s,h:c.h,cfg:clone(c.cfg||{})},o||{},{cfg:Object.assign(clone(c.cfg||{}),(o&&o.cfg)||{})})};
const TPLS={
  simples:{n:"Painel simples",d:"Contadores, status, semana, prazos e atividade",ic:"🧭",cards:()=>[
    mk("count",{cfg:{f:"nodue"}}),mk("count",{cfg:{f:"doing"}}),mk("count",{cfg:{f:"done"}}),mk("count",{cfg:{f:"late"}}),
    mk("status",{s:"G"}),mk("doneweek",{s:"G"}),mk("due",{s:"G"}),mk("feed",{s:"G"})]},
  result:{n:"Afiliado · resultados",d:"Totais, relatório de mídia em 3 blocos e lançamentos",ic:"📈",cards:()=>[
    mk("kpi"),mk("media",{h:2}),mk("rows",{s:"G"}),mk("trail",{s:"G"})]},
  zero:{n:"Começar do zero",d:"Painel vazio para montar do seu jeito",ic:"⬜",cards:()=>[]}};
const cards=()=>{const d=ensure().dash;if(!Array.isArray(d.cards))d.cards=TPLS.simples.cards();return d.cards};
const saveDash=()=>WS.saveW("dash");

/* ---------- desenho dos cartões ---------- */
function donut(segs,size){const tot=segs.reduce((s,x)=>s+x.v,0),R0=size/2-6,r1=R0*0.62,c=size/2;
  if(!tot)return `<svg viewBox="0 0 ${size} ${size}" class="dnut" aria-hidden="true"><circle cx="${c}" cy="${c}" r="${(R0+r1)/2}" fill="none" stroke="var(--line)" stroke-width="${R0-r1}"/></svg>`;
  let a=-Math.PI/2;const P=(ang,r)=>[c+r*Math.cos(ang),c+r*Math.sin(ang)];
  const path=segs.filter(x=>x.v).map(x=>{const da=x.v/tot*Math.PI*2;
    if(da>=Math.PI*2-1e-6){const out=`<g data-seg="${esc(x.k)}" tabindex="0" role="button" aria-label="${esc(x.n)}: ${x.v}"><circle cx="${c}" cy="${c}" r="${(R0+r1)/2}" fill="none" stroke="${x.c}" stroke-width="${R0-r1}"/></g>`;a+=da;return out}
    const [x1,y1]=P(a,R0),[x2,y2]=P(a+da,R0),[x3,y3]=P(a+da,r1),[x4,y4]=P(a,r1),lg=da>Math.PI?1:0;a+=da;
    return `<path data-seg="${esc(x.k)}" tabindex="0" role="button" aria-label="${esc(x.n)}: ${x.v}" d="M${x1.toFixed(2)} ${y1.toFixed(2)}A${R0} ${R0} 0 ${lg} 1 ${x2.toFixed(2)} ${y2.toFixed(2)}L${x3.toFixed(2)} ${y3.toFixed(2)}A${r1} ${r1} 0 ${lg} 0 ${x4.toFixed(2)} ${y4.toFixed(2)}Z" fill="${x.c}"/>`}).join("");
  return `<svg viewBox="0 0 ${size} ${size}" class="dnut">${path}<text x="${c}" y="${c-2}" text-anchor="middle" class="dnN">${tot}</text><text x="${c}" y="${c+16}" text-anchor="middle" class="dnL">tarefas</text></svg>`}
function hbars(rows,kfOf){const mx=Math.max(1,...rows.map(r=>r.v));
  return `<div class="dhb">${rows.map(r=>`<button class="dhbr" data-kf='${esc(JSON.stringify(kfOf(r)))}'><span class="l">${esc(r.n)}</span><span class="b"><i style="width:${r.v/mx*100}%;background:${r.c||"var(--blue)"}"></i></span><span class="v">${r.v}</span></button>`).join("")||`<div class="mut small">Sem dados</div>`}</div>`}
function trow(t){const p=PRIO[t.prio]||PRIO[2],late=t.due&&t.due<today()&&!isDone(t);
  return `<div class="dtr${isDone(t)?" done":""}"><button class="dck" data-dck="${t.id}" aria-label="${isDone(t)?"Reabrir":"Concluir"} ${esc(t.title)}">${isDone(t)?"✓":""}</button><button class="dtt" data-tid="${t.id}"><span class="pf" style="background:${p[1]}"></span>${esc(t.title)}</button>${t.due?`<span class="ddu${late?" late":t.due===today()?" today":""}">${late?"Atrasada · ":""}${fmtD(t.due)}</span>`:""}</div>`}
function richText(s){const lines=String(s||"").split("\n");let out="",inL=false;
  lines.forEach(l=>{const b=esc(l).replace(/\*\*(.+?)\*\*/g,"<b>$1</b>");if(/^\s*[-•]\s+/.test(l)){if(!inL){out+="<ul>";inL=true}out+=`<li>${b.replace(/^\s*[-•]\s+/,"")}</li>`}else{if(inL){out+="</ul>";inL=false}out+=b?`<p>${b}</p>`:""}});
  if(inL)out+="</ul>";return out||`<p class="mut">Nota vazia. Em ☰ Mais › Editar painel, use ⋯ › Configurar.</p>`}
const weekDays=()=>{const n=new Date(),wd=(n.getDay()+6)%7,a=[];for(let k=0;k<7;k++){const d=new Date(n);d.setDate(n.getDate()-wd+k);a.push(iso(d))}return a};
const FEEDI={created:["➕","criou"],done:["✅","concluiu"],moved:["➡️","moveu"],deleted:["🗑","excluiu"],lesson:["📖","concluiu a lição"],mission:["🛠️","cumpriu a missão"],result:["📈","lançou resultado"],auto:["⚡","automação"]};

const DRAW={
  count(c){const f=FIL[c.cfg.f]||FIL.open,n=tasks().filter(f[1]).length;
    return{title:c.cfg.title||f[0],body:`<button class="dbig" data-kf='${esc(JSON.stringify(f[2]()))}' aria-label="${esc(f[0])}: ${n}. Abrir no Kanban"><b>${n}</b><small>${n===1?"tarefa":"tarefas"}</small></button>`}},
  status(c){const ts=tasks(),segs=W().cols.map(col=>({k:col.id,n:col.n,c:col.c,v:ts.filter(t=>t.status===col.id).length}));
    return{title:c.cfg.title||"Carga de trabalho por status",body:`<div class="dstat">${donut(segs,180)}<div class="dleg">${segs.map(s=>`<button data-seg="${esc(s.k)}"><i style="background:${s.c}"></i>${esc(s.n)}<b>${s.v}</b></button>`).join("")}</div></div>`}},
  bars(c){const ts=tasks().filter(t=>!isDone(t)),by=c.cfg.by||"prio";let rows,kf,tt;
    if(by==="tag"){const m={};ts.forEach(t=>t.tags.forEach(g=>m[g]=(m[g]||0)+1));rows=Object.entries(m).sort((a,b)=>b[1]-a[1]).slice(0,8).map(([n,v])=>({n:"#"+n,k:n,v}));kf=r=>({tag:r.k,st:"@open"});tt="Abertas por etiqueta"}
    else if(by==="ch"){rows=CH.map((ch,i)=>({n:"Cap. "+(i+1),k:String(i),v:ts.filter(t=>t.ci===i).length})).filter(r=>r.v);const fx=ts.filter(t=>t.ci==null).length;if(fx)rows.push({n:"Fora da trilha",k:"x",v:fx});kf=r=>({ch:r.k,st:"@open"});tt="Abertas por capítulo"}
    else{rows=PRIO.map((p,i)=>({n:p[2]+" "+p[0],k:String(i),c:p[1],v:ts.filter(t=>t.prio===i).length}));kf=r=>({prio:r.k,st:"@open"});tt="Abertas por prioridade"}
    return{title:c.cfg.title||tt,body:hbars(rows,kf)}},
  doneweek(c){const ds=weekDays(),L=["S","T","Q","Q","S","S","D"],ts=tasks().filter(t=>t.doneAt),by=ds.map(d=>ts.filter(t=>iso(new Date(t.doneAt))===d).length),mx=Math.max(1,...by),tot=by.reduce((a,b)=>a+b,0),td=today();
    return{title:c.cfg.title||"Concluídas nesta semana",sub:`${tot} no total`,body:`<div class="dwk">${by.map((v,i)=>`<div class="c${ds[i]===td?" td":""}"><span class="v">${v||""}</span><span class="b"><i style="height:${v/mx*100}%"></i></span><small>${L[i]}</small></div>`).join("")}</div>`}},
  due(c){const d7=addDays(today(),7),ts=tasks().filter(t=>!isDone(t)&&t.due&&t.due<=d7).sort((a,b)=>a.due.localeCompare(b.due)||a.prio-b.prio);
    return{title:c.cfg.title||"Vencem nesta semana ou atrasadas",sub:`${ts.length}`,body:ts.length?`<div class="dtl">${ts.slice(0,40).map(trow).join("")}</div>`:`<div class="dempty">🎉 Nada vencendo nos próximos 7 dias.</div>`}},
  feed(c){const [a,b]=perRange(),inP=t=>{const d=iso(new Date(t));return d>=a&&d<=b};
    const items=ensure().act.map(e=>e).concat((W().alog||[]).map(l=>({t:l.t,k:"auto",x:l.a,m:l.m}))).filter(e=>inP(e.t)).sort((x,y)=>y.t-x.t).slice(0,30);
    return{title:c.cfg.title||"Última atividade",sub:perLabel(),body:items.length?`<ul class="dfeed">${items.map(e=>{const fi=FEEDI[e.k]||["•",""];const lk=e.id&&T.get(e.id);return `<li${lk?` data-tid="${e.id}" tabindex="0" role="button"`:""}><span class="i">${fi[0]}</span><span class="tx">${e.k==="auto"?`<b>${esc(e.x)}</b> ${esc(e.m||"")}`:`${fi[1]} <b>${esc(e.x||"")}</b>${e.c?` para ${esc(e.c)}`:""}`}</span><time>${ago(e.t)}</time></li>`}).join("")}</ul>`:`<div class="dempty">Sem atividade ${perLabel()}.</div>`}},
  list(c){const f=FIL[c.cfg.f]||FIL.open;let ts=tasks().filter(f[1]);if(c.cfg.tag)ts=ts.filter(t=>t.tags.includes(c.cfg.tag));if(c.cfg.prio!==""&&c.cfg.prio!=null)ts=ts.filter(t=>String(t.prio)===String(c.cfg.prio));
    ts=ts.sort((a,b)=>(a.due||"9").localeCompare(b.due||"9")||a.prio-b.prio);
    const kf=Object.assign(f[2](),c.cfg.tag?{tag:c.cfg.tag}:{},c.cfg.prio!==""&&c.cfg.prio!=null?{prio:String(c.cfg.prio)}:{});
    return{title:c.cfg.title||f[0]+(c.cfg.tag?" · #"+c.cfg.tag:""),sub:`${ts.length}`,body:ts.length?`<div class="dtl">${ts.slice(0,40).map(trow).join("")}</div>${ts.length>40?`<button class="dmore" data-kf='${esc(JSON.stringify(kf))}'>Ver as ${ts.length} no Kanban</button>`:""}`:`<div class="dempty">Nenhuma tarefa neste filtro.</div>`}},
  port(c){const all=T.all(),rows=CH.map((ch,i)=>{const ts=all.filter(t=>t.ci===i),d=ts.filter(isDone).length,st=chStats(i);return{i,n:ch.n,ts:ts.length,d,tr:st}}).filter(r=>r.ts||r.tr.d);
    return{title:c.cfg.title||"Portfólio · capítulos",body:`<div class="dport">${rows.map(r=>{const p=r.ts?Math.round(r.d/r.ts*100):0,tp=Math.round(r.tr.d/r.tr.n*100);return `<button class="dpr" data-kf='${esc(JSON.stringify({ch:String(r.i)}))}'><span class="n"><b>Cap. ${r.i+1}</b> ${esc(r.n)}</span><span class="pb"><i style="width:${p}%"></i></span><span class="v">${r.d}/${r.ts} tarefas · trilha ${tp}%</span></button>`}).join("")||`<div class="dempty">Sem tarefas por capítulo ainda.</div>`}</div>`}},
  note(c){return{title:c.cfg.title||"Nota",body:`<div class="dnote">${richText(c.cfg.text)}</div>`}},
  trail(c){const ds=[];for(let k=6;k>=0;k--)ds.push(addDays(today(),-k));const xs=ds.map(xpOnDay),mx=Math.max(state.goal||50,...xs);
    return{title:c.cfg.title||"Trilha",sub:`🔥 ${streak()} dias seguidos`,body:`<div class="dwk xp">${xs.map((v,i)=>`<div class="c${i===6?" td":""}"><span class="v">${v||""}</span><span class="b"><i style="height:${v/mx*100}%;${v>=(state.goal||50)?"background:var(--ok)":""}"></i></span><small>${["D","S","T","Q","Q","S","S"][new Date(ds[i]+"T12:00:00").getDay()]}</small></div>`).join("")}</div><div class="dmeta">${metaHTML(true)}</div>`}},
  kpi(c){const s=R.sum(R.inPer());
    const k=(l,v,cl)=>`<div class="dk${cl?" "+cl:""}"><small>${l}</small><b>${v}</b></div>`;
    return{title:c.cfg.title||"Resultados",sub:perLabel(),body:s.n?`<div class="dkpi">${k("Investimento",brl(s.inv))}${k("Ad Spent",brl(s.spent))}${k("GMV",brl(s.gmv))}${k("ROAS",num2(s.roas),s.roas>=1/0.12?"pos":s.spent?"neg":"")}${k("Comissão",brl(s.comm))}${k("ROAS de comissão",num2(s.roasC))}${k("Lucro",brl(s.luc),s.luc<0?"neg":"pos")}</div>`:emptyRes()}},
  media(c){const rows=R.inPer();if(!rows.length)return{title:c.cfg.title||"Relatório de mídia paga",sub:perLabel(),body:emptyRes()};
    const blk=(k,n)=>{const m={};rows.forEach(r=>{const key=r[k]||"(sem "+n.toLowerCase()+")";(m[key]=m[key]||[]).push(r)});
      const ls=Object.entries(m).map(([nm,rs])=>Object.assign({nm},R.sum(rs))).sort((a,b)=>b.inv-a.inv),g=R.sum(rows);
      const td=s=>`<td>${brl(s.inv)}</td><td class="${s.spent&&s.roas<1/0.12?"neg":""}">${num2(s.roas)}</td><td>${brl(s.spent)}</td><td>${brl(s.gmv)}</td>`;
      return `<div class="dmb"><table class="dmt"><thead><tr><th>${n}</th><th>Investimento</th><th>ROAS</th><th>Ad Spent</th><th>GMV</th></tr></thead><tbody>${ls.map(s=>`<tr><th title="${esc(s.nm)}">${esc(s.nm)}</th>${td(s)}</tr>`).join("")}</tbody><tfoot><tr><th>GERAL</th>${td(g)}</tr></tfoot></table></div>`};
    return{title:c.cfg.title||"Relatório de mídia paga",sub:perLabel(),body:`<div class="dmedia">${blk("camp","Campanha")}${blk("pub","Público")}${blk("ad","Anúncios")}</div><div class="mut small dnote2">ROAS = GMV ÷ Ad Spent. Em vermelho: abaixo do mínimo de 8,33 (comissão de 12%). Investimento soma 12% de tributos da Meta.</div>`}},
  rows(c){const rows=R.all().slice(0,20);
    return{title:c.cfg.title||"Lançamentos recentes",sub:`${R.all().length}`,body:rows.length?`<div class="rlist sm">${rows.map(r=>`<button class="rli" data-rid="${r.id}"><span class="d">${fmtD(r.date)}</span><span class="n"><b>${esc(r.camp||"Sem campanha")}</b><small>${esc([r.pub,r.ad].filter(Boolean).join(" · ")||"—")}</small></span><span class="v"><b>${brl(r.gmv)}</b><small>ROAS ${num2(r.spent?r.gmv/r.spent:NaN)}</small></span></button>`).join("")}</div>`:emptyRes()}}
};
function emptyRes(){return `<div class="dempty">Nenhum resultado ${perLabel()}.<button class="b3 sm" data-da="radd" style="margin-top:10px">+ Lançar resultado</button></div>`}

/* ---------- render ---------- */
let EDIT=false;
function cardHTML(c){let o;try{o=(DRAW[c.t]||DRAW.note)(c)}catch(e){console.error(e);o={title:"Erro no cartão",body:`<div class="dempty">Não deu para desenhar este cartão.</div>`}}
  const cat=catOf(c.t);
  return `<section class="dcard s-${c.s} h-${c.h} t-${c.t}" data-cid="${c.id}" aria-label="${esc(o.title)}">
   <header class="dch">${EDIT?`<button class="dgrip" data-grip aria-label="Arrastar para reordenar" title="Arrastar">⠿</button>`:""}<span class="ic">${cat.ic}</span><b>${esc(o.title)}</b>${o.sub?`<span class="dsub">${esc(o.sub)}</span>`:""}
    ${EDIT?`<span class="dsz">${(SIZES.find(s=>s[0]===c.s)||SIZES[1])[0]}</span><button class="dcm" data-cm="${c.id}" aria-label="Opções do cartão" aria-haspopup="menu">⋯</button>`:""}</header>
   <div class="dcb">${o.body}</div></section>`}
function headHTML(){const f=ensure().dash.f,opt=(v,l,cur)=>`<option value="${esc(v)}"${String(cur)===v?" selected":""}>${esc(l)}</option>`;
  return `<div class="dhead">
   <div class="dsw" role="tablist" aria-label="Kanban ou Painel"><button role="tab" aria-selected="false" data-go="kanban">📋 Kanban</button><button role="tab" aria-selected="true" class="on">📊 Painel</button></div>
   <div class="dact">
    ${EDIT?`<button class="b3 ghost sm on" id="dEdit" aria-pressed="true">✓ Concluir edição</button>`:""}
    <button class="b3 ghost sm" id="dMore" aria-haspopup="menu">☰ Mais</button>
   </div></div>
   <div class="dfil">
    <label><span>Capítulo</span><select class="inp sm" data-df="ch">${opt("","Todos",f.ch)}${CH.map((c,i)=>opt(String(i),"Cap. "+(i+1)+" · "+c.n,f.ch)).join("")}${opt("x","Fora da trilha",f.ch)}</select></label>
    <label><span>Período <small>(resultados e atividade)</small></span><select class="inp sm" data-df="per">${PER.map(p=>opt(p[0],p[1],f.per)).join("")}</select></label>
   </div>${EDIT?`<div class="dtip">Modo de edição: arraste ⠿ para reordenar · ⋯ do cartão para configurar, mudar tamanho, duplicar ou remover.</div>`:""}`}
function gridHTML(){const cs=cards();
  if(!cs.length)return `<div class="card dzero"><div style="font-size:40px">📊</div><b>Painel vazio</b><div class="mut small">Comece por um modelo ou adicione cartões.</div><div class="dtpls">${tplBtns()}</div><button class="b3 sm" data-da="add" style="margin-top:10px">+ Adicionar cartão</button></div>`;
  return `<div class="dgrid${EDIT?" edit":""}" id="dGrid">${cs.map(cardHTML).join("")}</div>`}
function tplBtns(){return Object.entries(TPLS).map(([k,t])=>`<button class="dtpl" data-tpl="${k}"><span>${t.ic}</span><b>${t.n}</b><small>${t.d}</small></button>`).join("")}
function renderPainel(){if(DG.on)return;ensure();
  const t0=performance.now();V.innerHTML=headHTML()+gridHTML();WS.lastDashMs=performance.now()-t0}
WS.views.painel=renderPainel;WS.dRender=()=>{if(curView()==="painel")renderPainel()};
["data.remote","result.added","result.updated","result.deleted"].forEach(ev=>WS.listen(ev,()=>WS.dRender()));

/* ---------- galeria, configuração e menu do cartão ---------- */
function gallery(){openSheet(`<h3>Adicionar cartão</h3><p>Escolha um cartão. Depois, no modo de edição, ajuste tamanho e posição.</p>
   <div class="lbl">Tarefas e trilha</div><div class="dgal">${CAT.filter(c=>!c.grp).map(galBtn).join("")}</div>
   <div class="lbl">Resultados de afiliado</div><div class="dgal">${CAT.filter(c=>c.grp==="r").map(galBtn).join("")}</div>
   <div class="lbl">Em breve</div><div class="dgal"><div class="dgi off"><span>🤖</span><b>Resumo executivo IA</b><small>Chega com a fase de IA.</small></div></div>
   <button class="b3 ghost" id="gOk" style="margin-top:12px">Fechar</button>`);
  $("gOk").onclick=closeSheet;
  $("sheet").querySelectorAll("[data-gal]").forEach(b=>b.onclick=()=>{const c=mk(b.dataset.gal);cards().push(c);saveDash();closeSheet();EDIT=true;renderPainel();
    toast("Cartão adicionado");setTimeout(()=>{const el=V.querySelector(`[data-cid="${c.id}"]`);if(el){el.scrollIntoView({block:"center",behavior:reduceMotion()?"auto":"smooth"});el.classList.add("flash")}if(["count","bars","list","note"].includes(c.t))configure(c.id)},80)})}
const reduceMotion=()=>WS.reduceMotion();
const galBtn=c=>`<button class="dgi" data-gal="${c.t}"><span>${c.ic}</span><b>${c.n}</b><small>${c.d}</small></button>`;
function configure(id){const c=cards().find(x=>x.id===id);if(!c)return;const cat=catOf(c.t),cf=c.cfg,opt=(v,l,cur)=>`<option value="${esc(v)}"${String(cur==null?"":cur)===v?" selected":""}>${esc(l)}</option>`;
  const tags=[...new Set(T.all().flatMap(t=>t.tags))].sort((a,b)=>a.localeCompare(b));let extra="";
  if(c.t==="count"||c.t==="list")extra+=`<label class="lbl" for="cfF">Filtro</label><select class="inp" id="cfF">${FILK.map(k=>opt(k,FIL[k][0],cf.f)).join("")}</select>`;
  if(c.t==="list")extra+=`<div class="tgrid"><div><label class="lbl" for="cfT">Etiqueta</label><select class="inp" id="cfT">${opt("","Qualquer",cf.tag)}${tags.map(t=>opt(t,"#"+t,cf.tag)).join("")}</select></div><div><label class="lbl" for="cfP">Prioridade</label><select class="inp" id="cfP">${opt("","Qualquer",cf.prio)}${PRIO.map((p,i)=>opt(String(i),p[2]+" "+p[0],cf.prio)).join("")}</select></div></div>`;
  if(c.t==="bars")extra+=`<label class="lbl" for="cfB">Agrupar por</label><select class="inp" id="cfB">${opt("prio","Prioridade",cf.by)}${opt("tag","Etiqueta",cf.by)}${opt("ch","Capítulo",cf.by)}</select>`;
  if(c.t==="note")extra+=`<label class="lbl" for="cfN">Texto <span class="mut">· **negrito** e “- ” para lista</span></label><textarea class="inp" id="cfN" rows="6">${esc(cf.text||"")}</textarea>`;
  openSheet(`<h3>${cat.ic} ${esc(cat.n)}</h3>
   <label class="lbl" for="cfTi">Título <span class="mut">· vazio usa o padrão</span></label><input class="inp" id="cfTi" value="${esc(cf.title||"")}" maxlength="60">
   ${extra}
   <div class="tgrid"><div><label class="lbl" for="cfS">Tamanho</label><select class="inp" id="cfS">${SIZES.map(s=>opt(s[0],s[2],c.s)).join("")}</select></div>
    <div><label class="lbl" for="cfH">Altura</label><select class="inp" id="cfH">${[1,2,3].map(h=>opt(String(h),h+(h===1?" linha":" linhas"),String(c.h))).join("")}</select></div></div>
   <button class="b3" id="cfOk" style="margin-top:14px">Salvar</button>`);
  $("cfOk").onclick=()=>{cf.title=$("cfTi").value.trim();const g=k=>{const e=$(k);return e?e.value:undefined};
    if(g("cfF")!==undefined)cf.f=g("cfF");if(g("cfT")!==undefined)cf.tag=g("cfT");if(g("cfP")!==undefined)cf.prio=g("cfP");if(g("cfB")!==undefined)cf.by=g("cfB");if(g("cfN")!==undefined)cf.text=g("cfN");
    c.s=g("cfS");c.h=+g("cfH");saveDash();closeSheet();renderPainel()}}
function cardMenu(id,anchor){const cs=cards(),i=cs.findIndex(x=>x.id===id),c=cs[i];if(!c)return;
  WS.pop(anchor,[{l:"⚙️ Configurar",v:"cfg"},"-",...SIZES.map(s=>({l:(c.s===s[0]?"● ":"○ ")+"Tamanho "+s[2],v:"s:"+s[0],on:c.s===s[0]})),"-",...[1,2,3].map(h=>({l:(c.h===h?"● ":"○ ")+"Altura "+h,v:"h:"+h,on:c.h===h})),"-",
    {l:"← Mover para trás",v:"mv:-1"},{l:"→ Mover para frente",v:"mv:1"},{l:"⧉ Duplicar",v:"dup"},{l:"🗑 Remover",v:"del"}],it=>{const v=it.v;
    if(v==="cfg")return configure(id);
    if(v.startsWith("s:"))c.s=v.slice(2);else if(v.startsWith("h:"))c.h=+v.slice(2);
    else if(v.startsWith("mv:")){const j=i+(+v.slice(3));if(j<0||j>=cs.length)return;[cs[i],cs[j]]=[cs[j],cs[i]]}
    else if(v==="dup")cs.splice(i+1,0,Object.assign(clone(c),{id:nid("d_")}));
    else if(v==="del"){cs.splice(i,1);toast("Cartão removido")}
    saveDash();renderPainel();const el=V.querySelector(`[data-cid="${id}"] .dcm`);if(el)el.focus()})}
function applyTpl(k,ask){const t=TPLS[k];if(!t)return;const go2=()=>{ensure().dash.cards=t.cards();ensure().dash.tpl=k;saveDash();EDIT=false;closeSheet();renderPainel();toast("Modelo aplicado: "+t.n)};
  if(ask&&cards().length){openSheet(`<h3>Trocar pelo modelo “${esc(t.n)}”?</h3><p>Os cartões atuais saem do painel. Tarefas e resultados não mudam.</p><button class="b3" id="tpY">Trocar</button><button class="b3 ghost" id="tpN" style="margin-top:10px">Cancelar</button>`);$("tpY").onclick=go2;$("tpN").onclick=closeSheet;return}go2()}
function tplSheet(){openSheet(`<h3>Modelos de painel</h3><p>Troca os cartões do painel. Tarefas e resultados ficam como estão.</p><div class="dtpls">${tplBtns()}</div><button class="b3 ghost" id="tpOk" style="margin-top:12px">Fechar</button>`);
  $("tpOk").onclick=closeSheet;$("sheet").querySelectorAll("[data-tpl]").forEach(b=>b.onclick=()=>applyTpl(b.dataset.tpl,true))}

/* ---------- PNG e tela cheia ---------- */
async function dashPng(){const g=$("dGrid");if(!g)return toast("O painel está vazio");toast("Gerando imagem…");
  try{const css=[...document.querySelectorAll("style")].map(s=>s.textContent).join("\n"),cs=getComputedStyle(document.documentElement);
    const vars=[...new Set(css.match(/--[a-zA-Z0-9]+(?=\s*:)/g)||[])].map(v=>v+":"+cs.getPropertyValue(v).trim()).join(";");
    const w=Math.ceil(g.getBoundingClientRect().width)+32,h=Math.ceil(g.scrollHeight)+80,cl=g.cloneNode(true);cl.classList.remove("edit");
    cl.querySelectorAll("[data-grip],.dcm,.dsz").forEach(x=>x.remove());cl.querySelectorAll(".dcb").forEach(x=>{x.style.maxHeight="none";x.style.overflow="visible"});
    const bg=cs.getPropertyValue("--bg").trim()||"#fff",ttl=`<div style="font:900 20px Nunito,system-ui,sans-serif;margin:0 0 12px">📊 Painel · Afiliado ML <span style="font-size:13px;color:var(--muted)">${fmtD(today())} · ${perLabel()}</span></div>`;
    const html=`<div xmlns="http://www.w3.org/1999/xhtml" class="dpngw" style="${vars};background:${bg};color:var(--ink);padding:16px;width:${w}px;font:700 15px/1.45 Nunito,system-ui,sans-serif"><style>${css.replace(/<\/style/gi,"")}</style>${ttl}${new XMLSerializer().serializeToString(cl)}</div>`;
    const svg=`<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}"><foreignObject width="100%" height="100%">${html}</foreignObject></svg>`;
    const img=new Image();img.decoding="sync";await new Promise((res,rej)=>{img.onload=res;img.onerror=rej;img.src="data:image/svg+xml;charset=utf-8,"+encodeURIComponent(svg)});
    const sc=Math.min(2,devicePixelRatio||1),c=document.createElement("canvas");c.width=w*sc;c.height=h*sc;const x=c.getContext("2d");x.scale(sc,sc);x.fillStyle=bg;x.fillRect(0,0,w,h);x.drawImage(img,0,0);
    const bl=await new Promise(r=>c.toBlob(r,"image/png"));if(!bl)throw new Error("blob");await saveFile("painel-afiliado-ml.png",bl)}
  catch(e){console.warn(e);toast("Este navegador não gerou a imagem. Use a captura de tela.")}}
function fullscreen(){document.body.classList.toggle("dfull");const on=document.body.classList.contains("dfull");toast(on?"Tela cheia · Esc para sair":"Tela normal")}
addEventListener("keydown",e=>{if(e.key==="Escape"&&document.body.classList.contains("dfull")&&!$("sheet").classList.contains("on")){document.body.classList.remove("dfull")}});

/* ---------- arrastar para reordenar (modo de edição) ---------- */
const DG={on:false};
V.addEventListener("pointerdown",e=>{const gp=e.target.closest("[data-grip]");if(!gp||!EDIT)return;const card=gp.closest(".dcard");e.preventDefault();
  const r=card.getBoundingClientRect(),gh=card.cloneNode(true);gh.classList.add("dghost");gh.style.width=r.width+"px";gh.style.height=Math.min(r.height,240)+"px";document.body.appendChild(gh);
  Object.assign(DG,{on:true,el:card,gh,pid:e.pointerId,dx:e.clientX-r.left,dy:e.clientY-r.top});card.classList.add("dragging");mvGhost(e.clientX,e.clientY);
  try{gp.setPointerCapture(e.pointerId)}catch(_){} });
function mvGhost(x,y){DG.gh.style.transform=`translate(${x-DG.dx}px,${y-DG.dy}px) rotate(1.5deg)`}
document.addEventListener("pointermove",e=>{if(!DG.on||e.pointerId!==DG.pid)return;e.preventDefault();mvGhost(e.clientX,e.clientY);
  const grid=$("dGrid");if(!grid)return;DG.gh.style.visibility="hidden";const el=document.elementFromPoint(e.clientX,e.clientY);DG.gh.style.visibility="";
  const tg=el&&el.closest(".dcard");if(tg&&tg!==DG.el&&grid.contains(tg)){const r=tg.getBoundingClientRect(),after=(e.clientY>r.bottom-r.height/3)||(e.clientX>r.left+r.width/2&&e.clientY>r.top+r.height/3);grid.insertBefore(DG.el,after?tg.nextSibling:tg)}
  if(e.clientY<70)scrollBy(0,-12);else if(e.clientY>innerHeight-90)scrollBy(0,12)},{passive:false});
function dgEnd(e){if(!DG.on||(e&&e.pointerId!==DG.pid))return;DG.on=false;DG.gh.remove();DG.el.classList.remove("dragging");
  const ids=[...document.querySelectorAll("#dGrid .dcard")].map(x=>x.dataset.cid),cs=cards(),by={};cs.forEach(c=>by[c.id]=c);
  const nw=ids.map(id=>by[id]).filter(Boolean);if(nw.length===cs.length&&nw.some((c,i)=>c!==cs[i])){ensure().dash.cards=nw;saveDash()}renderPainel()}
document.addEventListener("pointerup",dgEnd);document.addEventListener("pointercancel",dgEnd);

/* ---------- eventos da guia ---------- */
V.addEventListener("click",e=>{let b;
  if(e.target.closest("#dEdit")){EDIT=!EDIT;return renderPainel()}
  if(e.target.closest("#dAdd")||e.target.closest('[data-da="add"]'))return gallery();
  if(e.target.closest("#dRes")||e.target.closest('[data-da="radd"]'))return resultForm();
  if(b=e.target.closest("#dMore"))return WS.pop(b,[{l:"📈 Lançar resultado",v:"res"},{l:"+ Adicionar cartão",v:"add"},{l:EDIT?"✓ Concluir edição":"✏️ Editar painel",v:"edit"},"-",{l:"🧭 Modelos de painel",v:"tpl"},{l:"🧾 Ver lançamentos",v:"rows"},{l:"⬇ Baixar PNG",v:"png"},{l:document.body.classList.contains("dfull")?"⤡ Sair da tela cheia":"⛶ Tela cheia",v:"full"}],it=>{
    if(it.v==="res")resultForm();if(it.v==="add")gallery();if(it.v==="edit"){EDIT=!EDIT;renderPainel()}
    if(it.v==="tpl")tplSheet();if(it.v==="rows")resultsList();if(it.v==="png")dashPng();if(it.v==="full")fullscreen()});
  if(b=e.target.closest("[data-tpl]"))return applyTpl(b.dataset.tpl,false);
  if(b=e.target.closest("[data-cm]"))return cardMenu(b.dataset.cm,b);
  if(EDIT&&e.target.closest(".dcb"))return;
  if(b=e.target.closest("[data-dck]")){const t=T.get(b.dataset.dck);if(!t)return;const dc=doneId();T.update(t.id,{status:t.status===dc?W().cols[0].id:dc});if(t.status===dc)toast("Concluída ✓");return render()}
  if(b=e.target.closest("[data-tid]"))return WS.openTask(b.dataset.tid);
  if(b=e.target.closest("[data-rid]"))return resultForm(b.dataset.rid);
  if(b=e.target.closest("[data-seg]")){const k=b.dataset.seg||b.getAttribute("data-seg");return openKanban({st:k})}
  if(b=e.target.closest("[data-kf]")){try{return openKanban(JSON.parse(b.dataset.kf))}catch(_){}}
  if(e.target.closest(".t-trail .dcb"))return go("treino")});
V.addEventListener("keydown",e=>{const s=e.target.closest&&e.target.closest("path[data-seg],g[data-seg]");if(s&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openKanban({st:s.getAttribute("data-seg")})}});
V.addEventListener("change",e=>{const k=e.target.dataset.df;if(!k)return;ensure().dash.f[k]=e.target.value;saveDash();renderPainel()});

/* abre o Painel com o filtro de capítulo da trilha atual vazio, e grava dash/results ao primeiro uso */
WS.afterSync.push(()=>{ensure()});
})();
