/* ws.js — Roadmap Afiliado ML v13. Espaço comum W, sincronização por item, Estudo, Kanban, automações e Quadro. */
/* ==========================================================================
   v10 · FASE 0 — base comum
   Um só lugar para os dados (W), IDs únicos, eventos internos (emit/listen)
   e sincronização com o banco do artefato (celular e PC veem o mesmo).
   ========================================================================== */
(function(){
"use strict";

/* ---------- utilidades ---------- */
const nid=p=>p+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const clone=o=>JSON.parse(JSON.stringify(o));
const fold=s=>String(s||"").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g,"");
const fmtD=d=>{if(!d)return"";const t=new Date(d+"T12:00:00");return t.toLocaleDateString("pt-BR",{day:"2-digit",month:"short"}).replace(".","")};
const addDays=(d,n)=>{const t=new Date(d+"T12:00:00");t.setDate(t.getDate()+n);return iso(t)};
const reduceMotion=()=>matchMedia("(prefers-reduced-motion: reduce)").matches;
const isTouch=()=>matchMedia("(hover:none)").matches;
const hashStr=s=>{let h=2166136261>>>0;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619)>>>0}return h.toString(36)+":"+s.length};

/* ---------- eventos internos ---------- */
const BUS={};
function listen(ev,fn){(BUS[ev]=BUS[ev]||[]).push(fn)}
function emit(ev,p){p=p||{};const fns=(BUS[ev]||[]).concat(BUS["*"]||[]);
  fns.forEach(fn=>{try{fn(p,ev)}catch(e){console.error("[emit "+ev+"]",e)}})}
window.emit=emit;window.listen=listen;

/* ---------- workspace: tarefas, notas, quadro, automações ---------- */
const WKEY="ml-afiliado-ws-v1",UKEY="ml-afiliado-ui-v1";
const COLS0=()=>[{id:"todo",n:"A fazer",c:"#3483fa"},{id:"doing",n:"Fazendo",c:"#ff7733"},{id:"review",n:"Revisão",c:"#7b3fe4"},{id:"done",n:"Feito",c:"#00a650",done:true}];
const freshW=()=>({v:2,cols:COLS0(),tasks:{},notes:{},board:{objs:{}},autos:null,alog:[],mig:{},act:[],dash:{cards:null,f:{ch:"",per:"30"}},results:{rows:{}}});
let W=freshW();
try{const raw=JSON.parse(localStorage.getItem(WKEY)||"null");if(raw)W=Object.assign(freshW(),raw)}catch(e){}
let UI={kv:"board",kg:"status",kf:{},theme:"auto",bview:null,trilha:"cur"};
try{UI=Object.assign(UI,JSON.parse(localStorage.getItem(UKEY)||"{}"))}catch(e){}
const saveUI=()=>{try{localStorage.setItem(UKEY,JSON.stringify(UI))}catch(e){}};
const persistW=()=>{try{localStorage.setItem(WKEY,JSON.stringify(W))}catch(e){}};
/* name: "tasks" | "notes" | "board" | "dash" | "results" — qual documento sincronizado mudou */
function saveW(name,force){persistW();if(window.SYNC)SYNC.dirty(name||"tasks",force)}

/* ---------- sincronização com o artefato ---------- */
function applyCore(o){
  state=Object.assign(fresh(),o);state.NT=state.NT||{};state.RV=state.RV||{};
  try{localStorage.setItem(KEY,JSON.stringify(state))}catch(e){}
  try{niches=state.niches||DEFN.map(r=>[...r]);renderScore();
    SIMK.forEach(id=>{const el=$(id);el.value=(state.sim&&state.sim[id]!=null)?state.sim[id]:el.defaultValue});calc()}catch(e){}
  lastXP=null;
}
const DOCS={
  core:{get:()=>state,set:o=>{if(R){pendingCore=o;return}applyCore(o)},has:()=>!!(state.char&&state.char.done)||Object.keys(state.L||{}).length>0},
  tasks:{get:()=>({v:W.v,cols:W.cols,tasks:W.tasks,autos:W.autos,alog:(W.alog||[]).slice(0,60),mig:W.mig,act:(W.act||[]).slice(0,120)}),set:o=>{W.cols=o.cols||COLS0();W.tasks=o.tasks||{};W.autos=o.autos||null;W.alog=o.alog||[];W.mig=Object.assign(W.mig||{},o.mig||{});if(Array.isArray(o.act))W.act=o.act;if(o.v)W.v=Math.max(W.v||1,o.v);persistW()},has:()=>Object.keys(W.tasks).length>0},
  notes:{get:()=>({notes:W.notes}),set:o=>{W.notes=o.notes||{};persistW()},has:()=>Object.keys(W.notes).length>0},
  board:{get:()=>({objs:W.board.objs}),set:o=>{W.board.objs=o.objs||{};persistW()},has:()=>Object.keys(W.board.objs).length>0},
  /* v12: painel (cartões, filtros) e resultados de mídia */
  dash:{get:()=>({cards:(W.dash||{}).cards||null,f:(W.dash||{}).f||{},tpl:(W.dash||{}).tpl||""}),set:o=>{W.dash={cards:Array.isArray(o.cards)?o.cards:null,f:Object.assign({ch:"",per:"30"},o.f||{}),tpl:o.tpl||""};persistW()},has:()=>!!(W.dash&&Array.isArray(W.dash.cards))},
  results:{get:()=>({rows:(W.results||{}).rows||{}}),set:o=>{W.results={rows:o.rows||{}};persistW()},has:()=>!!(W.results&&Object.keys(W.results.rows||{}).length)}
};
let pendingCore=null;

window.SYNC=(function(){
  const MK="ml-afiliado-sync-v1",CH=60000;
  let meta={dev:"",t:{}};try{meta=Object.assign(meta,JSON.parse(localStorage.getItem(MK)||"{}"))}catch(e){}
  if(!meta.dev)meta.dev=Math.random().toString(36).slice(2,10);meta.t=meta.t||{};
  const saveMeta=()=>{try{localStorage.setItem(MK,JSON.stringify(meta))}catch(e){}};saveMeta();
  let col=null,synced=false,armed=false,st="local",loadT=null;const timers={},busy={},again={},known={};
  /* só conta como edição depois que a pessoa interage: evita que a abertura da página sobrescreva a nuvem */
  ["pointerdown","keydown"].forEach(ev=>addEventListener(ev,()=>{armed=true},{capture:true,passive:true}));
  const LAB={local:"💾 Só neste aparelho",loading:"☁️ Conectando…",saving:"☁️ Salvando…",ok:"☁️ Sincronizado",offline:"⚠️ Sem conexão com a nuvem",err:"⚠️ Erro ao salvar"};
  function setStatus(s){st=s;document.querySelectorAll("[data-sync]").forEach(el=>{el.textContent=LAB[s]||"";el.dataset.st=s})}
  function dirty(n,force){if(!armed&&!force)return;meta.t[n]=Date.now();saveMeta();if(!synced||!col)return;
    clearTimeout(timers[n]);timers[n]=setTimeout(()=>push(n),1100);setStatus("saving")}
  const pending=()=>Object.keys(DOCS).some(n=>busy[n]||timers[n]&&known[n]!==meta.t[n]);
  /* ---------- v13: sync por item ----------
     Cada item (tarefa, nota, objeto do quadro, lançamento) ganha "u" = hora da última mudança local.
     Ao chegar versão de outro aparelho, junta item a item: vence o "u" maior. Exclusões viram
     lápides (_del) por 45 dias, para não ressuscitar o que foi apagado. */
  const MAPK={tasks:{k:"tasks",get:()=>W.tasks,set:v=>{W.tasks=v}},notes:{k:"notes",get:()=>W.notes,set:v=>{W.notes=v}},
    board:{k:"objs",get:()=>W.board.objs,set:v=>{W.board.objs=v}},results:{k:"rows",get:()=>(W.results||(W.results={rows:{}})).rows,set:v=>{W.results.rows=v}}};
  meta.ih=meta.ih||{};meta.del=meta.del||{};
  const ihash=o=>{const c=Object.assign({},o);delete c.u;return hashStr(JSON.stringify(c))};
  function stamp(n){const mk=MAPK[n];if(!mk)return;const m=mk.get()||{},ih=meta.ih[n]||(meta.ih[n]={}),del=meta.del[n]||(meta.del[n]={}),now=Date.now();let ch=false;
    Object.keys(m).forEach(id=>{const o=m[id];if(!o||typeof o!=="object")return;const h=ihash(o);if(ih[id]!==h){
      o.u=(id in ih)?now:Math.max(o.u||0,o.updated||0,o.created||0);ih[id]=h;ch=true}});
    Object.keys(ih).forEach(id=>{if(!m[id]){del[id]=now;delete ih[id];ch=true}});
    Object.keys(del).forEach(id=>{if(now-del[id]>45*864e5){delete del[id];ch=true}});
    if(ch)saveMeta()}
  function getDoc(n){stamp(n);const o=DOCS[n].get();if(MAPK[n])o._del=Object.assign({},meta.del[n]||{});return o}
  /* junta o documento remoto com o local; devolve true se o local tem algo que o remoto não tem */
  function merge(n,o,remoteNewer){stamp(n);const mk=MAPK[n],L=mk.get()||{},Rm=o[mk.k]||{},rdel=o._del||{},ldel=meta.del[n]||{},ih=meta.ih[n]||(meta.ih[n]={});
    const del=Object.assign({},rdel);Object.keys(ldel).forEach(id=>{del[id]=Math.max(del[id]||0,ldel[id])});
    const out={},ids=Object.keys(Rm).concat(Object.keys(L).filter(id=>!(id in Rm)));let localWins=false;
    ids.forEach(id=>{const r=Rm[id],l=L[id];let p;
      if(!l)p=r;else if(!r){p=l;localWins=true}else if((l.u||0)>(r.u||0)){p=l;if(ihash(l)!==ihash(r))localWins=true}else p=r;
      if(del[id]&&del[id]>=(p.u||0)){if(r)localWins=true;delete ih[id];return}
      out[id]=p;ih[id]=ihash(p)});
    if(Object.keys(ldel).some(id=>!rdel[id]))localWins=true;
    meta.del[n]=del;
    if(n==="tasks"){const seen=new Set(),a=(W.act||[]).concat(o.act||[]).filter(e=>{const k=e.t+"|"+e.k+"|"+(e.id||e.x);if(seen.has(k))return false;seen.add(k);return true}).sort((x,y)=>y.t-x.t).slice(0,120);
      if(remoteNewer){o.act=a}else W.act=a}
    if(remoteNewer){o[mk.k]=out;DOCS[n].set(o)}else{mk.set(out);persistW()}
    saveMeta();return localWins}
  async function push(n,retry){
    if(!col)return;if(busy[n]){again[n]=1;return}busy[n]=1;timers[n]=null;
    try{const s=JSON.stringify(getDoc(n)),parts=[];for(let i=0;i<s.length;i+=CH)parts.push(s.slice(i,i+CH));if(!parts.length)parts.push("");
      const t=meta.t[n]||Date.now();meta.t[n]=t;
      for(let i=1;i<parts.length;i++)await col.doc(n+"~"+i).set({s:parts[i]});
      await col.doc(n).set({t,dev:meta.dev,n:parts.length,h:hashStr(s),s:parts[0]});
      known[n]=t;saveMeta();setStatus(pending()?"saving":"ok");
    }catch(e){const c=e&&e.code;
      if((c==="unavailable"||c==="resource_exhausted")&&!retry){setTimeout(()=>{busy[n]=0;push(n,1)},1500+Math.random()*2500);return}
      if(c==="revoked"||c==="not_granted"||c==="capability_disabled"){col=null;setStatus("local")}
      else{setStatus("err");if(c==="quota_exceeded"||c==="invalid_argument")toast("Não deu para salvar na nuvem: dados grandes demais")}
      console.warn("[sync]",n,e)}
    finally{busy[n]=0;if(again[n]){again[n]=0;push(n)}}
  }
  function onSnap(snap){
    const by={};snap.docs.forEach(d=>{by[d.id]=d.data()});let changed=[];
    Object.keys(DOCS).forEach(n=>{const m=by[n],lt=meta.t[n]||0;
      if(!m){if(!snap.metadata.fromCache&&!synced&&DOCS[n].has()){if(!meta.t[n])meta.t[n]=Date.now();push(n)}return}
      if(m.t===known[n])return;
      if(MAPK[n]){let s=m.s||"";for(let i=1;i<(m.n||1);i++){const c=by[n+"~"+i];if(!c)return;s+=c.s}
        if(hashStr(s)!==m.h)return;
        try{const o=JSON.parse(s),newer=m.t>lt||!lt;known[n]=m.t;const lw=merge(n,o,newer);
          if(newer)meta.t[n]=m.t;saveMeta();changed.push(n);
          if(lw||m.t<lt){meta.t[n]=Math.max(Date.now(),m.t+1);saveMeta();if(!busy[n])push(n);else again[n]=1}}catch(e){console.warn(e)}
        return}
      if(m.t>lt||(!lt&&m.t)){let s=m.s||"";for(let i=1;i<(m.n||1);i++){const c=by[n+"~"+i];if(!c)return;s+=c.s}
        if(hashStr(s)!==m.h)return;
        try{const o=JSON.parse(s);known[n]=m.t;meta.t[n]=m.t;saveMeta();DOCS[n].set(o);changed.push(n)}catch(e){console.warn(e)}}
      else if(m.t<lt){if(!busy[n])push(n)}else known[n]=m.t});
    if(!snap.metadata.fromCache){clearTimeout(loadT);if(!synced){synced=true;
        Object.keys(DOCS).forEach(n=>{if(meta.t[n]&&known[n]!==meta.t[n]&&!busy[n])push(n)});emit("sync.ready",{})}
      setStatus(pending()?"saving":"ok")}
    if(changed.length){emit("data.remote",{docs:changed});rerender()}
  }
  async function init(){
    if(!window.claude||typeof claude.use!=="function"){setStatus("local");emit("sync.ready",{local:true});return}
    setStatus("loading");loadT=setTimeout(()=>{setStatus("offline");emit("sync.ready",{local:true})},10000);
    try{const [d,u]=await Promise.all([claude.use("db"),claude.use("user")]);
      const uid=u?await u.id():null;
      if(!d||!uid){clearTimeout(loadT);setStatus("local");emit("sync.ready",{local:true});return}
      col=d.collection("data/users/"+uid);
      col.onSnapshot(onSnap,e=>{clearTimeout(loadT);setStatus(e&&e.code==="revoked"?"local":"offline");if(!synced)emit("sync.ready",{local:true})});
    }catch(e){clearTimeout(loadT);setStatus("local");emit("sync.ready",{local:true})}
  }
  return{dirty,init,status:()=>st,setStatus,_merge:merge,_stamp:stamp,_meta:()=>meta,flushAll:()=>Object.keys(DOCS).forEach(n=>{if(timers[n]){clearTimeout(timers[n]);push(n)}})};
})();
addEventListener("pagehide",()=>{try{SYNC.flushAll()}catch(e){}});
document.addEventListener("visibilitychange",()=>{if(document.hidden)try{SYNC.flushAll()}catch(e){}});

/* re-render seguro: não atrapalha quem está digitando */
let rrT=null;
function rerender(){clearTimeout(rrT);rrT=setTimeout(()=>{const a=document.activeElement;
  if(a&&a.matches&&a.matches("input,textarea,select")&&a.closest(".view.on,.sheet.on")){rrT=setTimeout(rerender,800);return}
  try{render()}catch(e){console.error(e)}},60)}

/* ---------- registro das guias novas ---------- */
const WS=window.WS={W:()=>W,UI,saveUI,saveW,persistW,nid,clone,fold,fmtD,addDays,reduceMotion,isTouch,listen,emit,rerender,views:{},
  doneCol:()=>W.cols.find(c=>c.done)||W.cols[W.cols.length-1],
  col:id=>W.cols.find(c=>c.id===id),
  itemById:id=>ITEMS.find(i=>i.id===id)};

/* ---------- navegação: botão Mais (celular) ---------- */
const MORE=[["missoes","🛠️","Missões"],["habil","⚔️","Habilidades"],["sim","🧮","Simulador"],["perfil","🏆","Perfil"],["kit","🧰","Kit"]];
$("tMore").onclick=()=>{openSheet(`<h3 style="margin-bottom:12px">Mais</h3><div class="moregrid">${MORE.map(m=>`<button class="mg${curView()===m[0]?" on":""}" data-go="${m[0]}"><span>${m[1]}</span>${m[2]}</button>`).join("")}</div>
  <div class="syncpill" data-sync style="margin-top:14px"></div>`);SYNC.setStatus(SYNC.status())};

/* ---------- mesa: só durante lições (desktop) ou como gaveta (celular) ---------- */
$("lNote").onclick=()=>document.body.classList.toggle("deskon");
$("deskX").onclick=()=>document.body.classList.remove("deskon");

/* ---------- tema ---------- */
function applyTheme(){const t=UI.theme;if(t==="light"||t==="dark")document.documentElement.dataset.theme=t;else delete document.documentElement.dataset.theme;emit("theme.changed",{})}
applyTheme();
matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>emit("theme.changed",{}));

/* ---------- ajustes no Kit ---------- */
function renderAj(){const el=$("ajX");if(!el)return;
  el.innerHTML=`<div class="card ajcard">
    <div class="ajrow"><b>Tema</b><div class="chips" role="radiogroup" aria-label="Tema">${[["auto","Automático"],["light","Claro"],["dark","Escuro"]].map(([k,l])=>`<button class="chip${UI.theme===k?" on":""}" role="radio" aria-checked="${UI.theme===k}" data-theme-set="${k}">${l}</button>`).join("")}</div></div>
    <div class="ajrow"><b>Trilha no Kanban</b><div class="chips" role="radiogroup" aria-label="Lições e missões no Kanban">${[["cur","Até o capítulo atual"],["all","Todas"],["off","Desligado"]].map(([k,l])=>`<button class="chip${UI.trilha===k?" on":""}" role="radio" aria-checked="${UI.trilha===k}" data-trilha-set="${k}">${l}</button>`).join("")}</div></div>
    <div class="ajrow"><b>Dados</b><span class="syncpill" data-sync></span></div>
    <div class="mut small">Trilha, tarefas, notas e quadro ficam salvos na sua conta. Abra o artefato no celular ou no PC e continue de onde parou.</div>
  </div>`;SYNC.setStatus(SYNC.status())}
$("ajX").addEventListener("click",e=>{let b;
  if(b=e.target.closest("[data-theme-set]")){UI.theme=b.dataset.themeSet;saveUI();applyTheme();renderAj()}
  if(b=e.target.closest("[data-trilha-set]")){UI.trilha=b.dataset.trilhaSet;saveUI();renderAj();if(WS.syncTrilha)WS.syncTrilha(true);render()}});

/* ---------- render: guias novas ---------- */
const _r10=render;
render=function(){
  if(pendingCore&&!R){const o=pendingCore;pendingCore=null;applyCore(o)}
  _r10.apply(this,arguments);
  const v=curView();
  try{if(WS.syncTrilha)WS.syncTrilha();if(WS.badges)WS.badges()}catch(e){console.error(e)}
  try{const fn=WS.views[v];if(fn)fn();else if(["estudo","kanban","quadro"].includes(v))$("v-"+v).innerHTML=`<div class="card" style="text-align:center;margin-top:20px"><div style="font-size:42px">🚧</div><b>Em construção</b><div class="mut small">Esta guia chega na próxima versão.</div></div>`}catch(e){console.error(e)}
  if(v==="kit")renderAj();
};

WS.afterSync=[];
listen("sync.ready",()=>{WS.ready=true;WS.afterSync.forEach(fn=>{try{fn()}catch(e){console.error(e)}});rerender()});
setTimeout(()=>{SYNC.init();render()},0);
})();

/* ==========================================================================
   v10 · modelo comum: tarefas, notas e cartões do quadro
   Toda guia usa estas funções. Cada mudança dispara um evento.
   ========================================================================== */
(function(){
"use strict";
const WS=window.WS,{nid,emit}=WS;
const W=()=>WS.W();
const PRIO=[["Urgente","#f23d4f","🔴"],["Alta","#ff7733","🟠"],["Normal","#3483fa","🔵"],["Baixa","#999999","⚪"]];
WS.PRIO=PRIO;

/* ---------- tarefas ---------- */
const T={
  all:()=>Object.values(W().tasks),
  get:id=>W().tasks[id],
  forLink:(kind,id)=>Object.values(W().tasks).find(t=>t.link&&t.link.kind===kind&&t.link.id===id),
  isDone:t=>!!t&&t.status===WS.doneCol().id,
  create(o,opt){opt=opt||{};const w=W(),now=Date.now();
    const t=Object.assign({id:o.id||nid("t_"),title:"Nova tarefa",desc:"",status:(w.cols[0]||{}).id,prio:2,due:"",tags:[],subs:[],link:null,ci:null,src:"",ord:now,created:now,updated:now},o);
    t.tags=[...new Set((t.tags||[]).map(x=>String(x).trim()).filter(Boolean))];
    if(!WS.col(t.status))t.status=w.cols[0].id;
    w.tasks[t.id]=t;if(!opt.nosave)WS.saveW("tasks",opt.force);
    if(!opt.silent)emit("task.created",{task:t,src:t.src||opt.src||"user",depth:opt.depth||0});
    return t},
  update(id,patch,opt){opt=opt||{};const t=W().tasks[id];if(!t)return null;
    const from=t.status,subsAll0=t.subs.length>0&&t.subs.every(s=>s.d),due0=t.due;
    Object.assign(t,patch,{updated:Date.now()});
    if(patch.tags)t.tags=[...new Set(patch.tags.map(x=>String(x).trim()).filter(Boolean))];
    if(patch.due!==undefined&&patch.due!==due0){t.dueHit=false;t.lateHit=false}
    if(!opt.nosave)WS.saveW("tasks");
    const d=opt.depth||0;
    if(!opt.silent){emit("task.updated",{task:t,depth:d});
      if(patch.status&&patch.status!==from)emit("task.moved",{task:t,from,to:t.status,depth:d});
      const subsAll=t.subs.length>0&&t.subs.every(s=>s.d);if(subsAll&&!subsAll0)emit("task.subsdone",{task:t,depth:d})}
    return t},
  remove(id){const w=W(),t=w.tasks[id];if(!t)return;delete w.tasks[id];
    if(t.src==="trilha"&&t.link){w.mig.trDel=w.mig.trDel||{};w.mig.trDel[t.link.id]=1}
    WS.saveW("tasks");emit("task.deleted",{task:t})},
  sorted(list){return list.slice().sort((a,b)=>(a.ord||0)-(b.ord||0))}
};
WS.T=T;

/* ---------- notas ---------- */
const N={
  all:()=>Object.values(W().notes).sort((a,b)=>(b.updated||0)-(a.updated||0)),
  get:id=>W().notes[id],
  forKey:k=>Object.values(W().notes).find(n=>n.key===k),
  create(o,opt){opt=opt||{};const now=Date.now();
    const n=Object.assign({id:nid("n_"),title:"",body:"",tags:[],link:null,ci:null,key:"",created:now,updated:now},o);
    if(n.link&&n.ci==null){const it=WS.itemById(n.link.id);if(it)n.ci=it.ci}
    W().notes[n.id]=n;WS.saveW("notes",opt.force);if(!opt.silent)emit("note.created",{note:n});return n},
  update(id,patch){const n=W().notes[id];if(!n)return null;Object.assign(n,patch,{updated:Date.now()});
    if(patch.link!==undefined){const it=n.link&&WS.itemById(n.link.id);n.ci=it?it.ci:null}
    if(patch.tags)n.tags=[...new Set(patch.tags.map(x=>String(x).trim()).filter(Boolean))];
    WS.saveW("notes");emit("note.updated",{note:n});return n},
  remove(id){const n=W().notes[id];if(!n)return;delete W().notes[id];WS.saveW("notes");emit("note.deleted",{note:n})}
};
WS.N=N;

/* ---------- vínculos: rótulo, ícone e ação de abrir ---------- */
function linkInfo(ref){if(!ref)return null;
  if(ref.kind==="l"||ref.kind==="m"){const it=WS.itemById(ref.id);if(!it)return{ic:"❔",label:"(removido)",sub:""};
    return{ic:ref.kind==="l"?"📖":"🛠️",label:plain(it.n),sub:"Cap. "+(it.ci+1)+" · "+(ref.kind==="l"?"Lição":"Missão"),done:done(it),ci:it.ci}}
  if(ref.kind==="note"){const n=N.get(ref.id);return n?{ic:"📝",label:n.title||"Nota sem título",sub:"Nota"}:{ic:"❔",label:"(nota removida)",sub:""}}
  if(ref.kind==="task"){const t=T.get(ref.id);if(!t)return{ic:"❔",label:"(tarefa removida)",sub:""};const c=WS.col(t.status)||{};return{ic:"📋",label:t.title,sub:c.n||"",done:T.isDone(t)}}
  return null}
function openLink(ref){if(!ref)return;
  if(ref.kind==="l"||ref.kind==="m"){const it=WS.itemById(ref.id);if(it){closeSheet();openItem(it)}return}
  if(ref.kind==="note"&&WS.openNote)return WS.openNote(ref.id);
  if(ref.kind==="task"&&WS.openTask)return WS.openTask(ref.id)}
WS.linkInfo=linkInfo;WS.openLink=openLink;

/* ---------- quadro: cartão vinculado (renderizado na guia Quadro) ---------- */
const B={
  objs:()=>W().board.objs,
  findRef:ref=>Object.values(W().board.objs).find(o=>o.type==="link"&&o.ref&&o.ref.kind===ref.kind&&o.ref.id===ref.id),
  maxZ:()=>Object.values(W().board.objs).reduce((m,o)=>Math.max(m,o.z||0),0),
  center(){const v=WS.UI.bview||{ox:0,oy:0,z:1},cw=WS.boardSize?WS.boardSize():[900,600];return[(cw[0]/2-v.ox)/v.z,(cw[1]/2-v.oy)/v.z]},
  addLink(ref){const ex=B.findRef(ref);if(ex)return{obj:ex,dup:true};
    const [cx,cy]=B.center(),o={id:nid("o_"),type:"link",x:Math.round(cx-130+(Math.random()*60-30)),y:Math.round(cy-52+(Math.random()*60-30)),w:260,h:104,ref,z:B.maxZ()+1};
    W().board.objs[o.id]=o;WS.saveW("board");emit("card.created",{obj:o});return{obj:o}}
};
WS.B=B;
WS.toBoard=ref=>{const r=B.addLink(ref);toast(r.dup?"Já está no quadro":"Cartão criado no Quadro 🧩");if(WS.boardFocus)WS.boardFocus(r.obj.id);return r};

/* ---------- trilha → tarefas (entram sozinhas) ---------- */
let trSig="";
WS.syncTrilha=function(force){if(!WS.ready)return;const mode=WS.UI.trilha||"cur";
  const sig=[mode,curCh(),Object.keys(state.L).length,Object.keys(state.M).length,state.char.prog,JSON.stringify(state.MC).length,Object.keys(W().tasks).length].join("|");
  if(sig===trSig&&!force)return;trSig=sig;if(mode==="off")return;
  const w=W(),cc=curCh(),del=(w.mig.trDel||{});let ch=false;
  ITEMS.forEach(it=>{if(mode==="cur"&&it.ci>cc)return;const id="t_tr_"+it.id;let t=w.tasks[id];
    if(!t){if(del[it.id])return;
      t=T.create({id,title:plain(it.n),status:done(it)?WS.doneCol().id:w.cols[0].id,tags:[it.kind==="l"?"lição":"missão","cap "+(it.ci+1)],link:{kind:it.kind,id:it.id},ci:it.ci,src:"trilha",ord:1e12+it.ci*100+it.ii,
        subs:it.kind==="m"?(it.steps||[]).map((s,i)=>({id:"s"+i,t:plain(s).replace(/\s*→$/,""),d:!!(state.MC[it.id]||[])[i]})):[],
        desc:it.kind==="m"?plain(it.why||""):""},{nosave:true,src:"trilha"});ch=true}
    else if(it.kind==="m"&&t.subs.length){const mc=state.MC[it.id]||[];t.subs.forEach((s,i)=>{if(/^s\d+$/.test(s.id)){const v=!!mc[+s.id.slice(1)];if(s.d!==v){s.d=v;ch=true}}})}});
  if(ch)WS.saveW("tasks")};
/* subtarefa marcada no Kanban → passo da missão marcado na trilha */
WS.listen("task.updated",({task})=>{if(!task||task.src!=="trilha"||!task.link||task.link.kind!=="m")return;
  const mc=state.MC[task.link.id]||(state.MC[task.link.id]=[]);let ch=false;
  task.subs.forEach(s=>{if(/^s\d+$/.test(s.id)){const i=+s.id.slice(1);if(!!mc[i]!==!!s.d){mc[i]=!!s.d;ch=true}}});if(ch)save()});

/* ---------- contador no menu ---------- */
WS.badges=function(){const el=$("kCountR");if(!el)return;const dc=WS.doneCol().id,n=T.all().filter(t=>t.status!==dc).length;el.textContent=n||""};
})();

/* ==========================================================================
   v10 · FASE 1 — guia Estudo
   Mesa de estudo (lição atual, busca, links), notas com tags e vínculo,
   “Virar tarefa”, “Mandar pro quadro” e histórico por capítulo.
   ========================================================================== */
(function(){
"use strict";
const WS=window.WS,{N,T,fold,fmtD}=WS;
const W=()=>WS.W();
let SQ={q:"",tag:"",ch:""};

/* ---------- mesa durante lições: anotações viram notas ---------- */
function keyLink(k){const it=WS.itemById(k);return it?{link:{kind:it.kind,id:it.id},ci:it.ci}:{}}
WS.deskGet=k=>{const n=N.forKey(k);return n?n.body:(state.NT[k]||"")};
let dT=null;
WS.deskInput=(k,label,val)=>{let n=N.forKey(k);
  if(!n)n=N.create(Object.assign({key:k,title:label||"Anotação",body:val,tags:["mesa"]},keyLink(k)),{silent:true});
  else{n.body=val;n.updated=Date.now();clearTimeout(dT);dT=setTimeout(()=>WS.saveW("notes"),400)}};

/* migra anotações antigas da mesa (v8–v9) para notas */
WS.afterSync.push(()=>{const w=W();if(w.mig.nt)return;let n=0;
  Object.entries(state.NT||{}).forEach(([k,v])=>{if(!String(v||"").trim()||N.forKey(k))return;const it=WS.itemById(k);
    N.create(Object.assign({key:k,title:it?plain(it.n):(k==="_"?"Anotações gerais":k),body:v,tags:["mesa"]},keyLink(k)),{silent:true,force:true});n++});
  w.mig.nt=1;WS.saveW("tasks",true);if(n)WS.saveW("notes",true)});

/* ---------- editor de nota ---------- */
function linkOptions(sel){const cur=sel?sel.kind+":"+sel.id:"";
  return `<option value="">Sem vínculo</option>`+CH.map((c,ci)=>`<optgroup label="Cap. ${ci+1} · ${esc(c.n)}">${ITEMS.filter(i=>i.ci===ci).map(i=>{const v=i.kind+":"+i.id;return `<option value="${esc(v)}"${v===cur?" selected":""}>${i.kind==="l"?"📖":"🛠️"} ${esc(plain(i.n))}</option>`}).join("")}</optgroup>`).join("")}
WS.linkOptions=linkOptions;
function openNote(id){const n=N.get(id);if(!n)return toast("Nota não encontrada");
  openSheet(`<div class="tagrow"><span class="tg">📝 Nota</span><span class="tg" id="neWhen">${new Date(n.updated).toLocaleString("pt-BR",{dateStyle:"short",timeStyle:"short"})}</span></div>
   <label class="lbl" for="neT">Título</label><input class="inp" id="neT" maxlength="120" value="${esc(n.title)}" placeholder="Sobre o que é esta nota?">
   <label class="lbl" for="neTags">Tags <span class="mut">· separe por vírgula</span></label><input class="inp" id="neTags" value="${esc(n.tags.join(", "))}" placeholder="ex.: comissão, dúvida, ideia">
   <label class="lbl" for="neL">Vínculo</label><select class="inp" id="neL">${linkOptions(n.link)}</select>
   <label class="lbl" for="neB">Anotação</label><textarea class="inp nbody" id="neB" placeholder="Escreva aqui. Fica salvo sozinho.">${esc(n.body)}</textarea>
   <div class="row"><button class="b3 ghost sm2" id="neTask">📋 Virar tarefa</button><button class="b3 ghost sm2" id="neBoard">🧩 Mandar pro quadro</button></div>
   <div class="row"><button class="b3 ghost sm2" id="neDel">🗑 Excluir</button><button class="b3 sm2" id="neOk">Pronto</button></div>
   ${n.link?`<button class="linkbtn" id="neOpen">Abrir ${esc((WS.linkInfo(n.link)||{}).sub||"vínculo")} ↗</button>`:""}`);
  let t=null;const put=p=>{N.update(id,p);clearTimeout(t);t=setTimeout(()=>{if(curView()==="estudo")renderStudy()},300)};
  $("neT").oninput=e=>put({title:e.target.value});
  $("neTags").onchange=e=>put({tags:e.target.value.split(",")});
  $("neL").onchange=e=>{const v=e.target.value;put({link:v?{kind:v.split(":")[0],id:v.split(":").slice(1).join(":")}:null})};
  $("neB").oninput=e=>put({body:e.target.value});
  $("neTask").onclick=()=>noteToTask(id);
  $("neBoard").onclick=()=>WS.toBoard({kind:"note",id});
  $("neOk").onclick=()=>{closeSheet();render()};
  const nd=$("neDel");nd.onclick=()=>{if(!nd.dataset.c){nd.dataset.c=1;nd.textContent="Toque de novo";nd.classList.add("red");return}N.remove(id);closeSheet();toast("Nota excluída");render()};
  const no=$("neOpen");if(no)no.onclick=()=>WS.openLink(N.get(id).link);
  if(!n.title&&!n.body)setTimeout(()=>$("neT").focus(),250)}
WS.openNote=openNote;
function newNote(o){const n=N.create(Object.assign({title:"",body:""},o||{}));openNote(n.id);return n}
WS.newNote=newNote;
function noteToTask(id){const n=N.get(id);if(!n)return;
  const ex=T.forLink("note",id);if(ex){toast("Já existe uma tarefa desta nota");if(WS.openTask)WS.openTask(ex.id);return}
  const first=(n.title||n.body.split("\n")[0]||"Tarefa da nota").slice(0,120);
  T.create({title:first,desc:n.title?n.body:n.body.split("\n").slice(1).join("\n"),tags:n.tags.slice(),link:{kind:"note",id},ci:n.ci});
  toast("Tarefa criada no Kanban 📋");if(curView()==="estudo")renderStudy()}
WS.noteToTask=noteToTask;

/* ---------- guia Estudo ---------- */
function agoraHTML(){const nx=nextItem();
  if(!nx)return `<div class="card stnow"><div class="tagrow"><span class="tg xp">🏆 Trilha completa</span></div><b class="stt">Revise e aprofunde nas habilidades</b><div class="dq"><input id="stQ" value="afiliado Mercado Livre" aria-label="Termo de pesquisa"><a id="stGo" href="${gq("afiliado Mercado Livre")}" target="_blank" rel="noopener" aria-label="Pesquisar em nova aba">🔍</a></div><button class="b3 sm" data-go="habil">Ver habilidades</button></div>`;
  const u=UC[nx.ci],q=qT(nx.n),n=N.forKey(nx.id),tk=T.forLink(nx.kind,nx.id);
  return `<div class="card stnow" style="--uc:${u[0]}">
    <div class="tagrow"><span class="tg" style="background:${u[0]};color:#fff">Cap. ${nx.ci+1} · ${esc(CH[nx.ci].n)}</span><span class="tg">${nx.kind==="m"?"🛠️ Missão":"📖 Lição"}</span></div>
    <b class="stt">${esc(plain(nx.n))}</b>
    <div class="stbtns"><button class="b3 sm" id="stGoIt">${Object.keys(state.L).length?"▶ Continuar":"▶ Começar"}</button><button class="b3 ghost sm" id="stNote">📝 ${n?"Abrir nota":"Nota desta etapa"}</button><button class="b3 ghost sm" id="stTask">📋 ${tk?"Ver tarefa":"Virar tarefa"}</button></div>
    <label class="lbl" for="stQ">Pesquisar</label>
    <div class="dq"><input id="stQ" value="${esc(q)}" aria-label="Termo de pesquisa"><a id="stGo" href="${gq(q)}" target="_blank" rel="noopener" aria-label="Pesquisar em nova aba">🔍</a></div>
    <div class="dlinks"><a href="${gq(q+" exemplos")}" target="_blank" rel="noopener">🔍 exemplos</a><a href="${gq(plain(nx.n)+" site:mercadolivre.com.br")}" target="_blank" rel="noopener">🔍 só no site oficial</a>${(nx.app||[]).map(a=>`<a href="${a[1]}" target="_blank" rel="noopener">↗ ${esc(a[0])}</a>`).join("")}</div>
    ${n&&n.body?`<div class="stprev"><small>Sua nota</small>${esc(n.body.slice(0,220))}${n.body.length>220?"…":""}</div>`:""}
  </div>`}
function reviewHTML(){const ks=Object.keys(state.RV||{});if(!ks.length)return"";
  return `<h2>Para revisar</h2>${ks.map(k=>{const r=state.RV[k];return `<div class="drv card"><b>📚 ${esc(r.t)}</b>${r.q.map(q=>`<a href="${gq(q)}" target="_blank" rel="noopener">🔍 ${esc(q)}</a>`).join("")}<div class="stbtns"><button class="b3 ghost sm" data-rvnote="${esc(k)}">📝 Anotar</button><button class="b3 ghost sm" data-rvx="${esc(k)}">✓ Já revisei</button></div></div>`}).join("")}`}
function notesHTML(){const all=N.all(),tags=[...new Set(all.flatMap(n=>n.tags))].sort((a,b)=>a.localeCompare(b));
  const q=fold(SQ.q),list=all.filter(n=>(!q||fold(n.title+" "+n.body+" "+n.tags.join(" ")).includes(q))&&(!SQ.tag||n.tags.includes(SQ.tag))&&(SQ.ch===""||String(n.ci)===SQ.ch));
  return `<div class="sthead"><h2>Notas <span class="mut small">${all.length}</span></h2><button class="b3 sm" id="stNew" title="Nova nota (N)">+ Nota</button></div>
   <div class="stfil"><input class="inp sm" id="stSearch" type="search" placeholder="Buscar nas notas" value="${esc(SQ.q)}" aria-label="Buscar nas notas">
    <select class="inp sm" id="stCh" aria-label="Filtrar por capítulo"><option value="">Todos os capítulos</option>${CH.map((c,i)=>`<option value="${i}"${SQ.ch===String(i)?" selected":""}>Cap. ${i+1} · ${esc(c.n)}</option>`).join("")}</select></div>
   ${tags.length?`<div class="chips stTags" role="group" aria-label="Filtrar por tag">${tags.map(t=>`<button class="chip${SQ.tag===t?" on":""}" data-tag="${esc(t)}" aria-pressed="${SQ.tag===t}">#${esc(t)}</button>`).join("")}</div>`:""}
   <div class="nlist">${list.map(n=>{const li=WS.linkInfo(n.link),tk=T.forLink("note",n.id);
     return `<button class="ncard" data-note="${n.id}"><b>${esc(n.title||"Sem título")}</b>${n.body?`<span class="ex">${esc(n.body.slice(0,160))}</span>`:""}
      <span class="meta">${li?`<span class="lk">${li.ic} ${esc(li.label)}</span>`:""}${n.tags.map(t=>`<span class="tgx">#${esc(t)}</span>`).join("")}${tk?`<span class="tgx">📋 tarefa</span>`:""}<span class="dt">${fmtD(iso(new Date(n.updated)))}</span></span></button>`}).join("")||
     `<div class="card empty"><div style="font-size:36px">📝</div><b>${all.length?"Nada com esse filtro":"Nenhuma nota ainda"}</b><div class="mut small">${all.length?"Limpe a busca ou a tag.":"Anote o que achar na pesquisa. Notas podem virar tarefa ou post-it."}</div></div>`}</div>`}
function historyHTML(){const cc=curCh();
  return `<h2>Histórico por capítulo</h2><div class="hist">${CH.map((c,ci)=>{const s=chStats(ci),its=ITEMS.filter(i=>i.ci===ci);
    const ev=[];its.forEach(it=>{const d=it.kind==="l"?state.L[it.id]:state.M[it.id];if(d)ev.push({d:d.d,ic:it.kind==="l"?(d.p?"👑":"📖"):"🛠️",t:plain(it.n)})});
    const ns=N.all().filter(n=>n.ci===ci);ns.forEach(n=>ev.push({d:iso(new Date(n.updated)),ic:"📝",t:n.title||"Nota",note:n.id}));
    ev.sort((a,b)=>b.d.localeCompare(a.d));const days=new Set(ev.map(e=>e.d)).size,last=ev[0]&&ev[0].d,u=UC[ci];
    if(ci>cc&&!ev.length)return"";
    return `<details class="hch"${ci===cc?" open":""} style="--uc:${u[0]}"><summary><span class="hic">${c.ic}</span><span class="htx"><b>Cap. ${ci+1} · ${esc(c.n)}</b><small>${s.d}/${s.n} passos · ${ns.length} nota${ns.length===1?"":"s"} · ${days} dia${days===1?"":"s"} de estudo${last?" · último "+fmtD(last):""}</small><span class="hbar"><i style="width:${s.d/s.n*100}%"></i></span></span></summary>
      <div class="hev">${ev.length?ev.map(e=>`<div class="he"${e.note?` data-note="${e.note}" role="button" tabindex="0"`:""}><span class="hd">${fmtD(e.d)}</span><span>${e.ic}</span><span class="ht">${esc(e.t)}</span></div>`).join(""):`<div class="mut small">Nada feito ainda neste capítulo.</div>`}</div></details>`}).join("")}</div>`}
function renderStudy(){const el=$("v-estudo");const a=document.activeElement,keep=a&&a.id==="stSearch"?[a.selectionStart]:null;
  el.innerHTML=`<div class="stgrid"><div class="stcol"><h2 style="margin-top:0">Estudo</h2><p class="sub">Mesa de estudo: lição atual, pesquisa e suas anotações.</p>${agoraHTML()}${reviewHTML()}${historyHTML()}</div><div class="stcol">${notesHTML()}</div></div>`;
  if(keep){const s=$("stSearch");s.focus();try{s.setSelectionRange(keep[0],keep[0])}catch(e){}}}
WS.views.estudo=renderStudy;

const V=$("v-estudo");
V.addEventListener("input",e=>{if(e.target.id==="stQ"){$("stGo").href=gq(e.target.value)}
  if(e.target.id==="stSearch"){SQ.q=e.target.value;renderStudy()}});
V.addEventListener("change",e=>{if(e.target.id==="stCh"){SQ.ch=e.target.value;renderStudy()}});
V.addEventListener("click",e=>{let b;
  if(e.target.closest("#stGoIt")){const nx=nextItem();if(nx)openItem(nx,true);return}
  if(e.target.closest("#stNote")){const nx=nextItem();if(!nx)return;const n=N.forKey(nx.id);if(n)openNote(n.id);else newNote(Object.assign({key:nx.id,title:plain(nx.n)},keyLink(nx.id)));return}
  if(e.target.closest("#stTask")){const nx=nextItem();if(!nx)return;let t=T.forLink(nx.kind,nx.id);
    if(!t){t=T.create({title:plain(nx.n),link:{kind:nx.kind,id:nx.id},ci:nx.ci,tags:[nx.kind==="l"?"lição":"missão","cap "+(nx.ci+1)]});toast("Tarefa criada no Kanban 📋");renderStudy()}
    else if(WS.openTask)WS.openTask(t.id);else toast("Já está no Kanban");return}
  if(e.target.closest("#stNew")){newNote(SQ.tag?{tags:[SQ.tag]}:{});return}
  if(b=e.target.closest("[data-note]")){openNote(b.dataset.note);return}
  if(b=e.target.closest("[data-tag]")){SQ.tag=SQ.tag===b.dataset.tag?"":b.dataset.tag;renderStudy();return}
  if(b=e.target.closest("[data-rvx]")){delete state.RV[b.dataset.rvx];save();renderStudy();return}
  if(b=e.target.closest("[data-rvnote]")){const k=b.dataset.rvnote,r=state.RV[k],n=N.forKey(k);
    if(n)openNote(n.id);else newNote(Object.assign({key:k,title:"Revisar: "+r.t,body:r.q.map(x=>"• "+x).join("\n")+"\n\n",tags:["revisão"]},keyLink(k)));return}});
V.addEventListener("keydown",e=>{const h=e.target.closest(".he[data-note]");if(h&&(e.key==="Enter"||e.key===" ")){e.preventDefault();openNote(h.dataset.note)}});
WS.listen("data.remote",()=>{if(curView()==="estudo")renderStudy()});
})();

/* ==========================================================================
   v10 · FASE 2 — guia Kanban (estilo ClickUp)
   Colunas editáveis, tarefas com prioridade/prazo/etiquetas/subtarefas,
   visões Quadro · Lista · Calendário, filtros, agrupamento e arrastar e soltar.
   ========================================================================== */
(function(){
"use strict";
const WS=window.WS,{T,PRIO,fold,fmtD,addDays,nid}=WS;
const W=()=>WS.W(),UI=WS.UI;UI.kf=UI.kf||{};UI.kv=UI.kv||"board";UI.kg=UI.kg||"status";
const V=$("v-kanban");
const MESES=["janeiro","fevereiro","março","abril","maio","junho","julho","agosto","setembro","outubro","novembro","dezembro"];

/* ---------- filtros ---------- */
function dueState(t){if(!t.due)return"";if(T.isDone(t))return"ok";const d=today();return t.due<d?"late":t.due===d?"today":t.due<=addDays(d,7)?"soon":""}
function pass(t){const f=UI.kf,q=fold(f.q||"");
  if(q&&!fold(t.title+" "+t.desc+" "+t.tags.join(" ")).includes(q))return false;
  if(f.tag&&!t.tags.includes(f.tag))return false;
  if(f.st){const dn=T.isDone(t);if(f.st==="@open"?dn:f.st==="@doing"?(dn||t.status===(W().cols[0]||{}).id):t.status!==f.st)return false}
  if(f.prio!==undefined&&f.prio!==""&&String(t.prio)!==f.prio)return false;
  if(f.ch!==undefined&&f.ch!==""&&(f.ch==="x"?t.ci!=null:String(t.ci)!==f.ch))return false;
  if(f.due){const d=today(),done=T.isDone(t);
    if(f.due==="late"&&!(t.due&&t.due<d&&!done))return false;
    if(f.due==="today"&&t.due!==d)return false;
    if(f.due==="week"&&!(t.due&&t.due>=d&&t.due<=addDays(d,7)))return false;
    if(f.due==="none"&&t.due)return false}
  return true}
const nFil=()=>["q","st","tag","prio","due","ch"].filter(k=>UI.kf[k]!==undefined&&UI.kf[k]!=="").length;
function groups(){if(UI.kg==="prio")return PRIO.map((p,i)=>({key:"p"+i,n:p[0],c:p[1],test:t=>t.prio===i}));
  return W().cols.map(c=>({key:c.id,n:c.n,c:c.c,done:c.done,test:t=>t.status===c.id}))}

/* ---------- cartão ---------- */
function linkIc(t){if(!t.link)return"";const li=WS.linkInfo(t.link);return li?`<span class="km" title="${esc(li.sub+": "+li.label)}">${li.ic}</span>`:""}
function cardHTML(t,mini){const p=PRIO[t.prio]||PRIO[2],ds=dueState(t),sd=t.subs.filter(s=>s.d).length,c=WS.col(t.status)||{},done=T.isDone(t);
  if(mini)return `<div class="kcard mini p${t.prio}${done?" done":""}" data-tid="${t.id}" tabindex="0" role="button" aria-label="${esc(t.title)}"><span class="pf" style="background:${p[1]}"></span>${esc(t.title)}</div>`;
  return `<div class="kcard p${t.prio}${done?" done":""}" data-tid="${t.id}" tabindex="0" role="button" aria-label="${esc(t.title+" · "+p[0]+(t.due?" · prazo "+fmtD(t.due):""))}" style="--pc:${p[1]}">
   ${t.tags.length?`<div class="ktags">${t.tags.slice(0,3).map(x=>`<span>${esc(x)}</span>`).join("")}${t.tags.length>3?`<span>+${t.tags.length-3}</span>`:""}</div>`:""}
   <div class="kt">${esc(t.title)}</div>
   <div class="kmeta"><span class="kp" title="Prioridade ${p[0]}">⚑ ${p[0]}</span>${t.due?`<span class="kd ${ds}">📅 ${ds==="late"?"Atrasada · ":ds==="today"?"Hoje · ":""}${fmtD(t.due)}</span>`:""}${t.subs.length?`<span class="ks${sd===t.subs.length?" all":""}">☑ ${sd}/${t.subs.length}</span>`:""}${t.desc?`<span class="km" title="Tem descrição">≡</span>`:""}${linkIc(t)}${UI.kg==="prio"?`<span class="kst" style="--cc:${c.c||"#999"}">${esc(c.n||"")}</span>`:""}</div>
   <div class="kq" role="group" aria-label="Ações rápidas"><button data-q="done" title="${done?"Reabrir":"Concluir"}" aria-label="${done?"Reabrir":"Concluir"}">${done?"↺":"✓"}</button><button data-q="prio" title="Prioridade" aria-label="Mudar prioridade">⚑</button><button data-q="due" title="Prazo" aria-label="Mudar prazo">📅</button></div>
  </div>`}

/* ---------- visões ---------- */
function boardHTML(list){return `<div class="kcols" id="kCols">${groups().map(g=>{const ts=T.sorted(list.filter(g.test));
  return `<section class="kcol" data-g="${g.key}" style="--cc:${g.c}" aria-label="${esc(g.n)}"><header class="kch"><span class="dot"></span><b>${esc(g.n)}</b><span class="n">${ts.length}</span>${UI.kg==="status"?`<button class="kcm" data-colmenu="${g.key}" aria-label="Editar colunas" title="Editar colunas">⋯</button>`:""}</header>
   <div class="kdrop" data-g="${g.key}">${ts.map(t=>cardHTML(t)).join("")}</div>
   <div class="kadd"><button class="kaddb" data-add="${g.key}">+ Tarefa</button></div></section>`}).join("")}</div>`}
function listHTML(list){return `<div class="klist">${groups().map(g=>{const ts=T.sorted(list.filter(g.test));
  return `<section class="lgrp" style="--cc:${g.c}"><header class="lgh"><span class="dot"></span><b>${esc(g.n)}</b><span class="n">${ts.length}</span><button class="lgadd" data-add="${g.key}" aria-label="Nova tarefa em ${esc(g.n)}">+</button></header>
   <div class="lrows" data-g="${g.key}">${ts.map(t=>{const p=PRIO[t.prio],ds=dueState(t),c=WS.col(t.status)||{},done=T.isDone(t),sd=t.subs.filter(s=>s.d).length;
    return `<div class="lrow${done?" done":""}" data-tid="${t.id}" tabindex="0" role="button" aria-label="${esc(t.title)}"><button class="lck" data-q="done" aria-label="${done?"Reabrir":"Concluir"}">${done?"✓":""}</button>
     <div class="ltt"><b>${esc(t.title)}</b><span class="ltags">${t.tags.slice(0,4).map(x=>`<span>${esc(x)}</span>`).join("")}</span></div>
     <span class="lst" style="--cc:${c.c||"#999"}">${esc(c.n||"")}</span><span class="lpr" style="color:${p[1]}">⚑ ${p[0]}</span><span class="ldu ${ds}">${t.due?fmtD(t.due):"—"}</span><span class="lsb">${t.subs.length?`☑ ${sd}/${t.subs.length}`:""}</span></div>`}).join("")||`<div class="lempty">Sem tarefas</div>`}
   <div class="kadd"><button class="kaddb" data-add="${g.key}">+ Tarefa</button></div></div></section>`}).join("")}</div>`}
function calHTML(list){const m=UI.calM||today().slice(0,7),[y,mo]=m.split("-").map(Number),first=new Date(y,mo-1,1),start=new Date(first);start.setDate(1-first.getDay());
  const days=[];for(let i=0;i<42;i++){const d=new Date(start);d.setDate(start.getDate()+i);days.push(d)}
  const last=days.slice(35).every(d=>d.getMonth()!==mo-1)?days.slice(0,35):days,td=today(),by={};
  list.forEach(t=>{if(t.due)(by[t.due]=by[t.due]||[]).push(t)});const nod=T.sorted(list.filter(t=>!t.due&&!T.isDone(t)));
  return `<div class="kcal"><div class="calh"><button class="b3 ghost sm" data-cal="-1" aria-label="Mês anterior">‹</button><b>${MESES[mo-1]} ${y}</b><button class="b3 ghost sm" data-cal="1" aria-label="Próximo mês">›</button><button class="b3 ghost sm" data-cal="0">Hoje</button></div>
   <div class="calg" role="grid">${["D","S","T","Q","Q","S","S"].map(d=>`<div class="calwd" role="columnheader">${d}</div>`).join("")}
   ${last.map(d=>{const k=iso(d),ts=(by[k]||[]).sort((a,b)=>a.prio-b.prio);return `<div class="calday${d.getMonth()!==mo-1?" oth":""}${k===td?" today":""}" data-day="${k}" role="gridcell" aria-label="${d.getDate()} de ${MESES[d.getMonth()]}, ${ts.length} tarefas"><span class="cdn">${d.getDate()}</span>${ts.slice(0,3).map(t=>cardHTML(t,true)).join("")}${ts.length>3?`<button class="cmore" data-daymore="${k}">+${ts.length-3}</button>`:""}</div>`}).join("")}</div>
   <div class="caltray" data-day=""><b>Sem prazo <span class="mut small">· arraste para um dia</span></b><div class="trayl">${nod.map(t=>cardHTML(t,true)).join("")||`<span class="mut small">Nenhuma</span>`}</div></div></div>`}

/* ---------- render ---------- */
function headHTML(){const all=T.all(),tags=[...new Set(all.flatMap(t=>t.tags))].sort((a,b)=>a.localeCompare(b)),f=UI.kf,nf=nFil();
  const opt=(v,l,cur)=>`<option value="${esc(v)}"${String(cur||"")===v?" selected":""}>${esc(l)}</option>`;
  return `<div class="khead"><h2>Kanban</h2>
   <div class="kviews" role="tablist" aria-label="Visão">${[["board","▦ Quadro"],["list","☰ Lista"],["cal","📅 Calendário"]].map(([k,l])=>`<button role="tab" aria-selected="${UI.kv===k}" class="chip${UI.kv===k?" on":""}" data-kv="${k}">${l}</button>`).join("")}</div>
   <div class="kact"><button class="b3 ghost sm kfbtn${nf?" on":""}" id="kFilBtn" aria-expanded="false">Filtros${nf?" · "+nf:""}</button><button class="b3 ghost sm" id="kColsBtn" title="Editar colunas">⚙ Colunas</button>${WS.openAutos?`<button class="b3 ghost sm" id="kAuto" title="Automações">⚡ Automações</button>`:""}<button class="b3 ghost sm" data-go="painel" title="Abrir o Painel">📊 Painel</button><button class="b3 sm" id="kNew" title="Nova tarefa (N)">+ Tarefa</button></div></div>
   <div class="kbar" id="kBar">
    <input class="inp sm" id="kQ" type="search" placeholder="Buscar tarefas" value="${esc(f.q||"")}" aria-label="Buscar tarefas">
    <select class="inp sm" data-f="st" aria-label="Status">${opt("","Todo status",f.st)}${opt("@open","Abertas",f.st)}${opt("@doing","Em andamento",f.st)}${W().cols.map(c=>opt(c.id,c.n,f.st)).join("")}</select>
    <select class="inp sm" data-f="tag" aria-label="Etiqueta">${opt("","Todas as etiquetas",f.tag)}${tags.map(t=>opt(t,"#"+t,f.tag)).join("")}</select>
    <select class="inp sm" data-f="prio" aria-label="Prioridade">${opt("","Toda prioridade",f.prio)}${PRIO.map((p,i)=>opt(String(i),p[2]+" "+p[0],f.prio)).join("")}</select>
    <select class="inp sm" data-f="due" aria-label="Prazo">${[["","Qualquer prazo"],["late","Atrasadas"],["today","Vencem hoje"],["week","Próximos 7 dias"],["none","Sem prazo"]].map(([v,l])=>opt(v,l,f.due)).join("")}</select>
    <select class="inp sm" data-f="ch" aria-label="Capítulo">${opt("","Todo capítulo",f.ch)}${CH.map((c,i)=>opt(String(i),"Cap. "+(i+1)+" · "+c.n,f.ch)).join("")}${opt("x","Fora da trilha",f.ch)}</select>
    ${UI.kv!=="cal"?`<select class="inp sm" id="kGroup" aria-label="Agrupar por">${opt("status","Agrupar: status",UI.kg)}${opt("prio","Agrupar: prioridade",UI.kg)}</select>`:""}
    ${nf?`<button class="b3 ghost sm" id="kClear">Limpar</button>`:""}</div>`}
function bodyHTML(){const list=T.all().filter(pass);
  if(!T.all().length)return `<div class="card empty" style="margin-top:12px"><div style="font-size:40px">📋</div><b>Nenhuma tarefa ainda</b><div class="mut small">Lições e missões da trilha entram sozinhas. Crie a sua em “+ Tarefa”.</div></div>`;
  return UI.kv==="list"?listHTML(list):UI.kv==="cal"?calHTML(list):boardHTML(list)}
function renderBody(){const b=$("kBody");if(!b)return;const sc=$("kCols")?$("kCols").scrollLeft:0;b.innerHTML=bodyHTML();const c=$("kCols");if(c)c.scrollLeft=sc}
function renderKanban(){if(DD.on)return;const a=document.activeElement;if(a&&V.contains(a)&&a.matches("input,textarea"))return renderBody();
  const sc=$("kCols")?$("kCols").scrollLeft:0;V.innerHTML=headHTML()+`<div id="kBody">${bodyHTML()}</div>`;const c=$("kCols");if(c)c.scrollLeft=sc;if(UI.kfOpen)$("kBar").classList.add("open")}
WS.views.kanban=renderKanban;WS.kRender=()=>{if(curView()==="kanban")renderKanban()};

/* ---------- popover ---------- */
let POP=null;
function pop(anchor,items,fn){closePop();const r=anchor.getBoundingClientRect(),el=document.createElement("div");el.className="kpop";el.setAttribute("role","menu");
  el.innerHTML=items.map((it,i)=>it==="-"?`<hr>`:`<button role="menuitem" data-i="${i}"${it.on?' class="on"':""}>${it.l}</button>`).join("");document.body.appendChild(el);
  const w=el.offsetWidth,h=el.offsetHeight;el.style.left=Math.max(8,Math.min(innerWidth-w-8,r.left))+"px";el.style.top=(r.bottom+h+8>innerHeight?Math.max(8,r.top-h-6):r.bottom+6)+"px";
  el.onclick=e=>{const b=e.target.closest("[data-i]");if(!b)return;const it=items[+b.dataset.i];closePop();fn(it)};POP=el;setTimeout(()=>{const f=el.querySelector("button");if(f)f.focus()},0)}
function closePop(){if(POP){POP.remove();POP=null}}
document.addEventListener("pointerdown",e=>{if(POP&&!POP.contains(e.target))closePop()},true);
document.addEventListener("keydown",e=>{if(e.key==="Escape"&&POP){closePop();e.stopPropagation()}},true);
WS.pop=pop;WS.closePop=closePop;
function quick(tid,kind,anchor){const t=T.get(tid);if(!t)return;
  if(kind==="done"){const dc=WS.doneCol().id;T.update(tid,{status:t.status===dc?W().cols[0].id:dc});if(t.status===dc)toast("Concluída ✓");return render()}
  if(kind==="prio")return pop(anchor,PRIO.map((p,i)=>({l:p[2]+" "+p[0],v:i,on:t.prio===i})),it=>{T.update(tid,{prio:it.v});render()});
  if(kind==="due"){const d=today(),nx=new Date();const toMon=(8-nx.getDay())%7||7;
    return pop(anchor,[{l:"Hoje",v:d},{l:"Amanhã",v:addDays(d,1)},{l:"Próxima segunda",v:addDays(d,toMon)},{l:"Em 1 semana",v:addDays(d,7)},"-",{l:"Sem prazo",v:""},{l:"Escolher data…",v:"pick"}],it=>{if(it.v==="pick")return openTask(tid,"tDue");T.update(tid,{due:it.v});render()})}}

/* ---------- editor de tarefa ---------- */
function noteOptions(cur){const ns=WS.N.all();return ns.length?`<optgroup label="Notas">${ns.map(n=>{const v="note:"+n.id;return `<option value="${v}"${v===cur?" selected":""}>📝 ${esc(n.title||"Sem título")}</option>`}).join("")}</optgroup>`:""}
function openTask(id,focus){const t=T.get(id);if(!t)return toast("Tarefa não encontrada");
  const cur=t.link?t.link.kind+":"+t.link.id:"",li=WS.linkInfo(t.link);
  openSheet(`<div class="tagrow"><span class="tg">📋 Tarefa</span>${t.src==="trilha"?`<span class="tg of">Da trilha</span>`:""}<span class="tg">criada ${fmtD(iso(new Date(t.created)))}</span></div>
   <label class="sr" for="tT">Título</label><textarea class="inp ttl" id="tT" rows="1" maxlength="200">${esc(t.title)}</textarea>
   <div class="tgrid">
    <div><label class="lbl" for="tS">Status</label><select class="inp" id="tS">${W().cols.map(c=>`<option value="${c.id}"${c.id===t.status?" selected":""}>${esc(c.n)}</option>`).join("")}</select></div>
    <div><label class="lbl" for="tP">Prioridade</label><select class="inp" id="tP">${PRIO.map((p,i)=>`<option value="${i}"${i===t.prio?" selected":""}>${p[2]} ${p[0]}</option>`).join("")}</select></div>
    <div><label class="lbl" for="tDue">Prazo</label><input class="inp" type="date" id="tDue" value="${esc(t.due)}"></div>
    <div><label class="lbl" for="tC">Capítulo</label><select class="inp" id="tC"><option value="">Fora da trilha</option>${CH.map((c,i)=>`<option value="${i}"${t.ci===i?" selected":""}>Cap. ${i+1} · ${esc(c.n)}</option>`).join("")}</select></div>
   </div>
   <label class="lbl" for="tTags">Etiquetas <span class="mut">· separe por vírgula</span></label><input class="inp" id="tTags" value="${esc(t.tags.join(", "))}" placeholder="ex.: conteúdo, urgente, nicho">
   <label class="lbl" for="tD">Descrição</label><textarea class="inp" id="tD" placeholder="Detalhes, links, critérios de pronto…">${esc(t.desc)}</textarea>
   <span class="lbl">Subtarefas <span class="mut" id="tSubN">${t.subs.filter(s=>s.d).length}/${t.subs.length}</span></span>
   <div id="tSubs" class="tsubs">${t.subs.map(s=>`<div class="tsub${s.d?" on":""}" data-sid="${s.id}"><button class="ck" data-sck aria-label="${s.d?"Desmarcar":"Marcar"}">${s.d?"✓":""}</button><input value="${esc(s.t)}" aria-label="Subtarefa"><button class="x" data-sx aria-label="Remover subtarefa">✕</button></div>`).join("")}</div>
   <input class="inp sm" id="tSubAdd" placeholder="+ Adicionar subtarefa e Enter">
   <label class="lbl" for="tL">Vínculo</label><select class="inp" id="tL">${WS.linkOptions(t.link&&t.link.kind!=="note"?t.link:null)}${noteOptions(cur)}</select>
   ${li?`<button class="linkbtn" id="tOpen">${li.ic} Abrir ${esc(li.sub||"vínculo")} ↗</button>`:""}
   <div class="row" style="margin-top:14px"><button class="b3 ghost sm2" id="tBoard">🧩 Mandar pro quadro</button><button class="b3 ghost sm2" id="tDel">🗑 Excluir</button></div>
   <button class="b3" id="tOk" style="margin-top:10px">Pronto</button>`);
  const up=(p,opt)=>T.update(id,p,opt),ta=$("tT");const fit=()=>{ta.style.height="auto";ta.style.height=ta.scrollHeight+"px"};fit();
  let tt=null;ta.oninput=()=>{fit();clearTimeout(tt);tt=setTimeout(()=>up({title:ta.value.replace(/\n/g," ").trim()||"Sem título"}),250)};
  ta.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();ta.blur()}};
  $("tS").onchange=e=>{up({status:e.target.value});WS.kRender()};
  $("tP").onchange=e=>{up({prio:+e.target.value});WS.kRender()};
  $("tDue").onchange=e=>{up({due:e.target.value});WS.kRender()};
  $("tC").onchange=e=>up({ci:e.target.value===""?null:+e.target.value});
  $("tTags").onchange=e=>{up({tags:e.target.value.split(",")});WS.kRender()};
  let td=null;$("tD").oninput=e=>{clearTimeout(td);const v=e.target.value;td=setTimeout(()=>up({desc:v}),300)};
  $("tL").onchange=e=>{const v=e.target.value;up({link:v?{kind:v.split(":")[0],id:v.split(":").slice(1).join(":")}:null})};
  const subsEl=$("tSubs"),subN=()=>{const x=T.get(id);$("tSubN").textContent=x.subs.filter(s=>s.d).length+"/"+x.subs.length};
  subsEl.onclick=e=>{const row=e.target.closest("[data-sid]");if(!row)return;const x=T.get(id),sid=row.dataset.sid;
    if(e.target.closest("[data-sck]")){const subs=x.subs.map(s=>s.id===sid?Object.assign({},s,{d:!s.d}):s);up({subs});const s=subs.find(s=>s.id===sid);row.classList.toggle("on",s.d);row.querySelector(".ck").textContent=s.d?"✓":"";subN();WS.kRender()}
    if(e.target.closest("[data-sx]")){up({subs:x.subs.filter(s=>s.id!==sid)});row.remove();subN();WS.kRender()}};
  subsEl.onchange=e=>{const row=e.target.closest("[data-sid]");if(!row)return;const x=T.get(id);up({subs:x.subs.map(s=>s.id===row.dataset.sid?Object.assign({},s,{t:e.target.value}):s)},{silent:true});WS.saveW("tasks")};
  $("tSubAdd").onkeydown=e=>{if(e.key!=="Enter"||!e.target.value.trim())return;e.preventDefault();const x=T.get(id),s={id:nid("s_"),t:e.target.value.trim(),d:false};
    up({subs:x.subs.concat([s])});subsEl.insertAdjacentHTML("beforeend",`<div class="tsub" data-sid="${s.id}"><button class="ck" data-sck aria-label="Marcar">${""}</button><input value="${esc(s.t)}" aria-label="Subtarefa"><button class="x" data-sx aria-label="Remover subtarefa">✕</button></div>`);e.target.value="";subN();WS.kRender()};
  const op=$("tOpen");if(op)op.onclick=()=>WS.openLink(T.get(id).link);
  $("tBoard").onclick=()=>WS.toBoard({kind:"task",id});
  const del=$("tDel");del.onclick=()=>{if(!del.dataset.c){del.dataset.c=1;del.textContent="Toque de novo";del.classList.add("red");return}T.remove(id);closeSheet();toast("Tarefa excluída");render()};
  $("tOk").onclick=()=>{closeSheet();render()};
  if(focus)setTimeout(()=>{const f=$(focus);if(f){f.focus();if(f.showPicker)try{f.showPicker()}catch(e){}}},260)}
WS.openTask=openTask;
function newTask(g,o){const p=Object.assign({},o||{});
  if(g){if(g[0]==="p"&&UI.kg==="prio"&&/^p\d$/.test(g))p.prio=+g.slice(1);else if(WS.col(g))p.status=g}
  if(UI.kf.tag&&!p.tags)p.tags=[UI.kf.tag];if(UI.kf.ch&&UI.kf.ch!=="x"&&p.ci==null)p.ci=+UI.kf.ch;
  return T.create(Object.assign({title:"Nova tarefa"},p))}
WS.newTask=(o)=>{const t=newTask(null,o);render();openTask(t.id,"tT");setTimeout(()=>{const a=$("tT");if(a)a.select()},280)};

/* ---------- colunas ---------- */
function openCols(){const cs=W().cols;
  openSheet(`<h3>Colunas</h3><p>Renomeie, mude a cor e a ordem. A coluna marcada com ✓ é a de tarefas concluídas.</p>
   <div class="colsed">${cs.map((c,i)=>`<div class="ced" data-cid="${c.id}"><input type="color" value="${c.c}" aria-label="Cor de ${esc(c.n)}"><input class="inp sm" value="${esc(c.n)}" aria-label="Nome da coluna"><button data-cm="-1" aria-label="Subir"${i?"":" disabled"}>↑</button><button data-cm="1" aria-label="Descer"${i<cs.length-1?"":" disabled"}>↓</button><button data-cdone class="${c.done?"on":""}" aria-pressed="${!!c.done}" title="Coluna de conclusão">✓</button><button data-cdel aria-label="Excluir coluna"${cs.length>1?"":" disabled"}>🗑</button></div>`).join("")}</div>
   <button class="b3 ghost sm" id="cAdd" style="margin-top:10px">+ Nova coluna</button><button class="b3" id="cOk" style="margin-top:14px">Pronto</button>`);
  const box=$("sheet").querySelector(".colsed"),sv=()=>{WS.saveW("tasks");WS.kRender()};
  box.onchange=e=>{const r=e.target.closest("[data-cid]");if(!r)return;const c=WS.col(r.dataset.cid);
    if(e.target.type==="color")c.c=e.target.value;else c.n=e.target.value.trim()||c.n;sv()};
  box.onclick=e=>{const r=e.target.closest("[data-cid]");if(!r)return;const cs=W().cols,i=cs.findIndex(c=>c.id===r.dataset.cid);let b;
    if(b=e.target.closest("[data-cm]")){const j=i+(+b.dataset.cm);if(j<0||j>=cs.length)return;[cs[i],cs[j]]=[cs[j],cs[i]];sv();return openCols()}
    if(e.target.closest("[data-cdone]")){cs.forEach((c,k)=>{if(k===i)c.done=true;else delete c.done});sv();return openCols()}
    if(b=e.target.closest("[data-cdel]")){if(cs.length<2)return;if(!b.dataset.c){b.dataset.c=1;b.textContent="?";b.title="Toque de novo para excluir";return}
      const gone=cs.splice(i,1)[0],to=cs[0].id;T.all().forEach(t=>{if(t.status===gone.id)t.status=to});if(gone.done&&!cs.some(c=>c.done))cs[cs.length-1].done=true;sv();return openCols()}};
  $("cAdd").onclick=()=>{W().cols.splice(W().cols.length-1,0,{id:nid("c_"),n:"Nova coluna",c:"#009ee3"});sv();openCols()};
  $("cOk").onclick=()=>{closeSheet();render()}}
WS.openCols=openCols;

/* ---------- arrastar e soltar (mouse, caneta e toque) ---------- */
const DD={on:false};let suppressClick=0;
function ddDown(e){const card=e.target.closest(".kcard");if(!card||e.button>0||e.target.closest("button,input,select,textarea"))return;
  Object.assign(DD,{on:false,id:card.dataset.tid,el:card,x0:e.clientX,y0:e.clientY,x:e.clientX,y:e.clientY,pid:e.pointerId,touch:e.pointerType==="touch",armed:true});
  clearTimeout(DD.lp);if(DD.touch)DD.lp=setTimeout(()=>{if(DD.armed)ddBegin()},280)}
function ddBegin(){const r=DD.el.getBoundingClientRect(),g=DD.el.cloneNode(true);g.classList.add("kghost");g.style.width=r.width+"px";g.removeAttribute("id");
  DD.dx=DD.x0-r.left;DD.dy=DD.y0-r.top;document.body.appendChild(g);DD.ghost=g;DD.on=true;DD.el.classList.add("dragging");document.body.classList.add("kdragging");
  ddMoveGhost();if(navigator.vibrate)try{navigator.vibrate(12)}catch(e){};DD.raf=requestAnimationFrame(ddAuto)}
function ddMoveGhost(){DD.ghost.style.transform=`translate(${DD.x-DD.dx}px,${DD.y-DD.dy}px) rotate(2deg)`}
function ddMove(e){if(!DD.armed||e.pointerId!==DD.pid)return;DD.x=e.clientX;DD.y=e.clientY;const dist=Math.hypot(DD.x-DD.x0,DD.y-DD.y0);
  if(!DD.on){if(DD.touch){if(dist>8){clearTimeout(DD.lp);DD.armed=false}}else if(dist>5)ddBegin();return}
  e.preventDefault();ddMoveGhost();ddTarget()}
function ddTarget(){document.querySelectorAll(".kover").forEach(x=>x.classList.remove("kover"));
  const el=document.elementFromPoint(DD.x,DD.y);if(!el)return;let drop=el.closest(".kdrop,.calday,.caltray");if(!drop){const kc=el.closest(".kcol");if(kc)drop=kc.querySelector(".kdrop")}if(!drop)return;
  if(drop.classList.contains("kdrop")){const cards=[...drop.querySelectorAll(".kcard:not(.dragging)")];const nxt=cards.find(c=>{const r=c.getBoundingClientRect();return DD.y<r.top+r.height/2});
    if(nxt)drop.insertBefore(DD.el,nxt);else drop.appendChild(DD.el)}else drop.classList.add("kover");DD.drop=drop}
function ddAuto(){if(!DD.on)return;const cols=$("kCols");
  if(cols){const r=cols.getBoundingClientRect();if(DD.x<r.left+50)cols.scrollLeft-=14;else if(DD.x>r.right-50)cols.scrollLeft+=14}
  if(DD.y<70)scrollBy(0,-12);else if(DD.y>innerHeight-90)scrollBy(0,12);DD.raf=requestAnimationFrame(ddAuto)}
function ddEnd(e,cancel){if(!DD.armed||(e&&e.pointerId!==DD.pid))return;clearTimeout(DD.lp);DD.armed=false;if(!DD.on)return;
  cancelAnimationFrame(DD.raf);DD.on=false;DD.ghost.remove();DD.el.classList.remove("dragging");document.body.classList.remove("kdragging");document.querySelectorAll(".kover").forEach(x=>x.classList.remove("kover"));suppressClick=Date.now();
  const drop=DD.drop;DD.drop=null;if(cancel||!drop)return render();const t=T.get(DD.id);if(!t)return render();
  if(drop.classList.contains("kdrop")){const g=drop.dataset.g,ids=[...drop.querySelectorAll(".kcard")].map(c=>c.dataset.tid),i=ids.indexOf(t.id);
    const pv=T.get(ids[i-1]),nx=T.get(ids[i+1]);const ord=pv&&nx?(pv.ord+nx.ord)/2:pv?pv.ord+1000:nx?nx.ord-1000:Date.now();
    const patch={ord};if(UI.kg==="prio")patch.prio=+g.slice(1);else patch.status=g;T.update(t.id,patch)}
  else T.update(t.id,{due:drop.dataset.day||""});
  render()}
V.addEventListener("pointerdown",ddDown);
document.addEventListener("pointermove",ddMove,{passive:false});
document.addEventListener("pointerup",e=>ddEnd(e));
document.addEventListener("pointercancel",e=>ddEnd(e,true));
document.addEventListener("touchmove",e=>{if(DD.on)e.preventDefault()},{passive:false});
V.addEventListener("contextmenu",e=>{if(e.target.closest(".kcard"))e.preventDefault()});

/* ---------- eventos da guia ---------- */
function inlineAdd(g,btn){const box=btn.parentElement;box.innerHTML=`<input class="inp sm kaddi" placeholder="Nome da tarefa e Enter" aria-label="Nova tarefa">`;const i=box.querySelector("input");i.focus();
  i.onkeydown=e=>{if(e.key==="Escape"){i.blur();return}if(e.key!=="Enter"||!i.value.trim())return;e.preventDefault();newTask(g,{title:i.value.trim()});i.value="";renderBody();
    const ni=V.querySelector(`.kadd [data-add="${g}"]`);if(ni)inlineAdd(g,ni)};
  i.onblur=()=>setTimeout(()=>{if(document.activeElement!==i)renderBody()},120)}
function inlineTitle(card){const t=T.get(card.dataset.tid),kt=card.querySelector(".kt");if(!t||!kt)return;
  kt.innerHTML=`<input class="inp sm" value="${esc(t.title)}" aria-label="Renomear tarefa">`;const i=kt.querySelector("input");i.focus();i.select();
  const done=ok=>{if(ok&&i.value.trim())T.update(t.id,{title:i.value.trim()});renderBody()};
  i.onkeydown=e=>{if(e.key==="Enter"){e.preventDefault();done(true)}if(e.key==="Escape")done(false)};i.onblur=()=>done(true)}
V.addEventListener("click",e=>{if(Date.now()-suppressClick<300)return;let b;
  if(b=e.target.closest("[data-kv]")){UI.kv=b.dataset.kv;WS.saveUI();return renderKanban()}
  if(e.target.closest("#kNew"))return WS.newTask();
  if(e.target.closest("#kColsBtn"))return openCols();
  if(e.target.closest("#kAuto"))return WS.openAutos&&WS.openAutos();
  if(e.target.closest("[data-colmenu]"))return openCols();
  if(e.target.closest("#kFilBtn")){UI.kfOpen=!UI.kfOpen;$("kBar").classList.toggle("open",UI.kfOpen);e.target.closest("#kFilBtn").setAttribute("aria-expanded",UI.kfOpen);return}
  if(e.target.closest("#kClear")){UI.kf={};WS.saveUI();return renderKanban()}
  if(b=e.target.closest("[data-cal]")){const d=+b.dataset.cal;if(!d)UI.calM=today().slice(0,7);else{const [y,m]=(UI.calM||today().slice(0,7)).split("-").map(Number),n=new Date(y,m-1+d,1);UI.calM=iso(n).slice(0,7)}WS.saveUI();return renderBody()}
  if(b=e.target.closest("[data-daymore]")){const k=b.dataset.daymore;const ts=T.all().filter(t=>t.due===k&&pass(t));
    return pop(b,ts.map(t=>({l:esc(t.title),v:t.id})),it=>openTask(it.v))}
  if(b=e.target.closest("[data-add]"))return b.classList.contains("kaddb")?inlineAdd(b.dataset.add,b):(()=>{const t=newTask(b.dataset.add);render();openTask(t.id,"tT")})();
  if(b=e.target.closest("[data-q]")){const c=b.closest("[data-tid]");if(c)quick(c.dataset.tid,b.dataset.q,b);return}
  if(b=e.target.closest("[data-tid]"))return openTask(b.dataset.tid);
  if(b=e.target.closest(".calday")){if(e.target.closest(".kcard"))return;const t=newTask(null,{due:b.dataset.day});render();openTask(t.id,"tT")}});
V.addEventListener("dblclick",e=>{const c=e.target.closest(".kcard:not(.mini)");if(c&&e.target.closest(".kt")){e.preventDefault();inlineTitle(c)}});
V.addEventListener("input",e=>{if(e.target.id==="kQ"){UI.kf.q=e.target.value;WS.saveUI();renderBody()}});
V.addEventListener("change",e=>{const f=e.target.dataset.f;if(f){UI.kf[f]=e.target.value;WS.saveUI();renderKanban();return}
  if(e.target.id==="kGroup"){UI.kg=e.target.value;WS.saveUI();renderKanban()}});
V.addEventListener("keydown",e=>{const c=e.target.closest("[data-tid]");if(!c||e.target.matches("input,textarea,select,button"))return;const t=T.get(c.dataset.tid);if(!t)return;
  if(e.key==="Enter"||e.key===" "){e.preventDefault();return openTask(t.id)}
  if(e.altKey&&(e.key==="ArrowRight"||e.key==="ArrowLeft")&&UI.kv!=="cal"){e.preventDefault();const gs=groups(),gi=gs.findIndex(g=>g.test(t)),ng=gs[gi+(e.key==="ArrowRight"?1:-1)];if(!ng)return;
    T.update(t.id,UI.kg==="prio"?{prio:+ng.key.slice(1)}:{status:ng.key});render();const nc=V.querySelector(`[data-tid="${t.id}"]`);if(nc)nc.focus();toast("Movida para "+ng.n)}
  if(e.key==="Delete"&&e.shiftKey){T.remove(t.id);render()}});
WS.listen("data.remote",()=>WS.kRender());
})();

/* ==========================================================================
   v10 · FASE 3 — automações configuráveis (Quando → Se → Então)
   ========================================================================== */
(function(){
"use strict";
const WS=window.WS,{T,PRIO,nid,clone}=WS;
const W=()=>WS.W();

const TRIG=[["created","Tarefa criada"],["status","Status mudou para…"],["due","Prazo chegou"],["late","Prazo vencido"],["subs","Subtarefas concluídas"],["lesson","Lição concluída"],["mission","Missão concluída"]];
const CONDS=[["tag","Tem a etiqueta"],["prio","Prioridade é"],["ch","Capítulo é"]];
const ACTS=[["status","Mudar status para"],["xp","Dar XP"],["prio","Mudar prioridade para"],["tag","Pôr etiqueta"],["task","Criar tarefa"],["notify","Mostrar aviso"],["complete","Concluir missão vinculada"]];
const TPL=()=>[
  {id:"a_tpl_done",tpl:"done",name:"Tarefa em Feito → missão concluída e XP",on:true,when:{ev:"status",col:"@done"},if:[],then:[{a:"complete"},{a:"xp",v:10}]},
  {id:"a_tpl_subs",tpl:"subs",name:"Todas as subtarefas feitas → Revisão",on:true,when:{ev:"subs"},if:[],then:[{a:"status",v:"review"}]},
  {id:"a_tpl_late",tpl:"late",name:"Prazo vencido → prioridade Urgente",on:true,when:{ev:"late"},if:[],then:[{a:"prio",v:0},{a:"notify",v:"Prazo vencido: {tarefa}"}]},
  {id:"a_tpl_lesson",tpl:"lesson",name:"Lição concluída → cartão vai para Feito",on:true,when:{ev:"lesson"},if:[],then:[{a:"status",v:"@done"}]},
  {id:"a_tpl_mission",tpl:"mission",name:"Missão concluída → cartão vai para Feito",on:true,when:{ev:"mission"},if:[],then:[{a:"status",v:"@done"}]}];
WS.AUTO_TPL=TPL;
function ensure(){const w=W();if(!Array.isArray(w.autos))w.autos=TPL();w.alog=w.alog||[];return w.autos}
ensure();
const colId=v=>v==="@done"?WS.doneCol().id:v;
const colName=v=>v==="@done"?"coluna de conclusão":((WS.col(v)||{}).n||"(coluna removida)");

/* ---------- motor ---------- */
function ctxCi(c){if(c.task&&c.task.ci!=null)return c.task.ci;if(c.item)return c.item.ci;return null}
function test(a,c){return (a.if||[]).every(k=>{
  if(k.f==="tag")return !!c.task&&c.task.tags.includes(String(k.v||"").trim());
  if(k.f==="prio")return !!c.task&&c.task.prio===+k.v;
  if(k.f==="ch")return ctxCi(c)===+k.v;return true})}
function logRun(a,msg){const w=W();w.alog.unshift({t:Date.now(),a:a.name,m:msg});w.alog.length=Math.min(w.alog.length,60);a.runs=(a.runs||0)+1}
function run(a,c){const d=(c.depth||0)+1,out=[],t=c.task;
  (a.then||[]).forEach(x=>{try{
    if(x.a==="status"&&t){const to=colId(x.v);if(WS.col(to)&&t.status!==to){T.update(t.id,{status:to},{depth:d});out.push("→ "+colName(x.v))}}
    else if(x.a==="prio"&&t){if(t.prio!==+x.v){T.update(t.id,{prio:+x.v},{depth:d});out.push("prioridade "+PRIO[+x.v][0])}}
    else if(x.a==="tag"&&t){const g=String(x.v||"").trim();if(g&&!t.tags.includes(g)){T.update(t.id,{tags:t.tags.concat([g])},{depth:d});out.push("#"+g)}}
    else if(x.a==="xp"){const n=Math.max(0,Math.min(500,+x.v||0)),k=a.id+":"+(t?t.id:(c.item?c.item.id:c.ev+Date.now()));
      state.xb=state.xb||[];if(n&&!state.xb.some(b=>b.k===k)){state.xb.push({d:today(),n,k});markDay();save();out.push("+"+n+" XP")}}
    else if(x.a==="task"){const title=fill(x.v||"Nova tarefa",c);T.create({title,ci:ctxCi(c),src:"auto"},{depth:d});out.push("criou “"+title+"”")}
    else if(x.a==="notify"){const m=fill(x.v||a.name,c);toast("⚡ "+m);out.push("aviso")}
    else if(x.a==="complete"&&t&&t.link&&t.link.kind==="m"){const it=WS.itemById(t.link.id);
      if(it&&!done(it)){if(blocked(it)){toast("🔒 "+plain(it.n)+": precisa de aprovação");out.push("bloqueada")}
        else{state.M[it.id]={d:today()};state.MC[it.id]=(it.steps||[]).map(()=>true);if(it.done==="inscrito"&&state.char.prog<1){state.char.prog=1;setDone("prog",true)}markDay();save();out.push("missão concluída");emit("mission.done",{id:it.id,ci:it.ci,depth:d})}}}
  }catch(e){console.error("[auto]",a.name,e)}});
  if(out.length){logRun(a,(t?"“"+t.title+"”: ":"")+out.join(" · "));WS.saveW("tasks")}}
function fill(s,c){return String(s).replace(/\{tarefa\}/g,c.task?c.task.title:"").replace(/\{item\}/g,c.item?plain(c.item.n):"")}
function fire(ev,c){if((c.depth||0)>3)return;c.ev=ev;ensure().forEach(a=>{if(!a.on||!a.when||a.when.ev!==ev)return;
  if(ev==="status"&&a.when.col&&colId(a.when.col)!==c.to)return;if(test(a,c))run(a,c)})}
WS.listen("task.created",p=>fire("created",{task:p.task,depth:p.depth}));
WS.listen("task.moved",p=>fire("status",{task:p.task,to:p.to,depth:p.depth}));
WS.listen("task.subsdone",p=>fire("subs",{task:p.task,depth:p.depth}));
WS.listen("task.due",p=>fire(p.late?"late":"due",{task:p.task,depth:0}));
["lesson","mission"].forEach(k=>WS.listen(k+".done",p=>{if(WS.syncTrilha)WS.syncTrilha(true);
  fire(k,{task:T.forLink(k==="lesson"?"l":"m",p.id),item:WS.itemById(p.id),depth:p.depth||0})}));

/* ---------- prazos ---------- */
WS.checkDue=function(){const d=today();let ch=false;
  T.all().forEach(t=>{if(!t.due||T.isDone(t))return;
    if(t.due<=d&&!t.dueHit){t.dueHit=true;ch=true;emit("task.due",{task:t,late:false})}
    if(t.due<d&&!t.lateHit){t.lateHit=true;ch=true;emit("task.due",{task:t,late:true})}});
  if(ch){WS.saveW("tasks");WS.rerender()}};
WS.afterSync.push(()=>{WS.checkDue();setInterval(WS.checkDue,60000)});

/* ---------- tela de automações ---------- */
function descr(a){const tr=(TRIG.find(x=>x[0]===a.when.ev)||["","?"])[1].replace("…","");
  const w=a.when.ev==="status"?tr+" "+(a.when.col?colName(a.when.col):"qualquer coluna"):tr;
  const s=(a.if||[]).map(k=>k.f==="tag"?"#"+k.v:k.f==="prio"?"prioridade "+(PRIO[+k.v]||["?"])[0]:"cap. "+(+k.v+1)).join(" e ");
  const t=(a.then||[]).map(x=>x.a==="status"?"status → "+colName(x.v):x.a==="xp"?"+"+x.v+" XP":x.a==="prio"?"prioridade → "+(PRIO[+x.v]||["?"])[0]:x.a==="tag"?"#"+x.v:x.a==="task"?"criar “"+x.v+"”":x.a==="notify"?"aviso":"concluir missão").join(", ");
  return `<b>Quando</b> ${esc(w)}${s?` · <b>Se</b> ${esc(s)}`:""} · <b>Então</b> ${esc(t||"—")}`}
function openAutos(){const as=ensure(),lg=W().alog||[],miss=TPL().filter(t=>!as.some(a=>a.tpl===t.tpl));
  openSheet(`<div class="tagrow"><span class="tg">⚡ Automações</span></div><h3>Quando → Se → Então</h3><p>Regras que rodam sozinhas no Kanban e na trilha. Desligue o que não quiser.</p>
   <div class="autol">${as.map(a=>`<div class="arow${a.on?"":" off"}" data-aid="${a.id}"><button class="asw${a.on?" on":""}" role="switch" aria-checked="${a.on}" data-atog aria-label="${a.on?"Desligar":"Ligar"} ${esc(a.name)}"><i></i></button>
     <div class="atx"><b>${esc(a.name)}</b><small>${descr(a)}</small>${a.runs?`<small class="aruns">rodou ${a.runs}×</small>`:""}</div><button class="aed" data-aedit aria-label="Editar ${esc(a.name)}">✎</button></div>`).join("")}</div>
   <button class="b3 sm" id="aNew" style="margin-top:12px">+ Nova automação</button>
   ${miss.length?`<div class="lbl" style="margin-top:16px">Modelos prontos</div><div class="chips">${miss.map(t=>`<button class="chip" data-atpl="${t.tpl}">+ ${esc(t.name)}</button>`).join("")}</div>`:""}
   <div class="lbl" style="margin-top:18px">Registro · o que já rodou</div>
   <div class="alog">${lg.length?lg.slice(0,30).map(l=>`<div class="al"><span>${new Date(l.t).toLocaleString("pt-BR",{day:"2-digit",month:"2-digit",hour:"2-digit",minute:"2-digit"})}</span><b>${esc(l.a)}</b><small>${esc(l.m)}</small></div>`).join(""):`<div class="mut small">Nada rodou ainda.</div>`}</div>
   ${lg.length?`<button class="linkbtn" id="aClr">Limpar registro</button>`:""}
   <button class="b3 ghost" id="aOk" style="margin-top:14px">Fechar</button>`);
  const sh=$("sheet");
  sh.querySelector(".autol").onclick=e=>{const r=e.target.closest("[data-aid]");if(!r)return;const a=ensure().find(x=>x.id===r.dataset.aid);
    if(e.target.closest("[data-atog]")){a.on=!a.on;WS.saveW("tasks");toast(a.on?"Automação ligada":"Automação desligada");openAutos();sh.scrollTop=0}
    if(e.target.closest("[data-aedit]"))editAuto(a.id)};
  sh.querySelectorAll("[data-atpl]").forEach(b=>b.onclick=()=>{ensure().push(TPL().find(t=>t.tpl===b.dataset.atpl));WS.saveW("tasks");openAutos()});
  $("aNew").onclick=()=>{const a={id:nid("a_"),name:"Nova automação",on:true,when:{ev:"status",col:"@done"},if:[],then:[{a:"notify",v:"Feito: {tarefa}"}]};editAuto(a.id,a)};
  const c=$("aClr");if(c)c.onclick=()=>{W().alog=[];WS.saveW("tasks");openAutos()};
  $("aOk").onclick=()=>{closeSheet();WS.kRender&&WS.kRender()}}
WS.openAutos=openAutos;

function colOpts(v,any){return (any?`<option value=""${!v?" selected":""}>qualquer coluna</option>`:"")+`<option value="@done"${v==="@done"?" selected":""}>✓ coluna de conclusão</option>`+W().cols.map(c=>`<option value="${c.id}"${v===c.id?" selected":""}>${esc(c.n)}</option>`).join("")}
function valCtl(kind,v){
  if(kind==="prio")return `<select class="inp sm" data-v>${PRIO.map((p,i)=>`<option value="${i}"${+v===i?" selected":""}>${p[2]} ${p[0]}</option>`).join("")}</select>`;
  if(kind==="ch")return `<select class="inp sm" data-v>${CH.map((c,i)=>`<option value="${i}"${+v===i?" selected":""}>Cap. ${i+1} · ${esc(c.n)}</option>`).join("")}</select>`;
  if(kind==="status")return `<select class="inp sm" data-v>${colOpts(v||"@done")}</select>`;
  if(kind==="xp")return `<input class="inp sm" type="number" min="1" max="500" data-v value="${esc(v||10)}" aria-label="XP">`;
  if(kind==="complete")return `<span class="mut small">só tarefas ligadas a missão</span>`;
  const ph={tag:"etiqueta",task:"título — use {tarefa}",notify:"mensagem — use {tarefa}"}[kind]||"";
  return `<input class="inp sm" data-v value="${esc(v==null?"":v)}" placeholder="${ph}" aria-label="Valor">`}
function editAuto(id,draft){const ex=ensure().find(a=>a.id===id),a=clone(draft||ex);
  const draw=()=>{openSheet(`<div class="tagrow"><span class="tg">⚡ ${ex?"Editar":"Nova"} automação</span></div>
   <label class="lbl" for="aN">Nome</label><input class="inp" id="aN" value="${esc(a.name)}">
   <div class="ablk"><span class="abt">Quando</span><select class="inp sm" id="aW">${TRIG.map(([k,l])=>`<option value="${k}"${a.when.ev===k?" selected":""}>${l}</option>`).join("")}</select>${a.when.ev==="status"?`<select class="inp sm" id="aWc">${colOpts(a.when.col||"",true)}</select>`:""}</div>
   <div class="ablk"><span class="abt">Se <span class="mut">(opcional)</span></span>${a.if.map((k,i)=>`<div class="arw" data-i="${i}" data-l="if"><select class="inp sm" data-k>${CONDS.map(([c,l])=>`<option value="${c}"${k.f===c?" selected":""}>${l}</option>`).join("")}</select>${valCtl(k.f,k.v)}<button class="ax" data-rm aria-label="Remover condição">✕</button></div>`).join("")}<button class="b3 ghost sm" id="aAddIf">+ condição</button></div>
   <div class="ablk"><span class="abt">Então</span>${a.then.map((x,i)=>`<div class="arw" data-i="${i}" data-l="then"><select class="inp sm" data-k>${ACTS.map(([c,l])=>`<option value="${c}"${x.a===c?" selected":""}>${l}</option>`).join("")}</select>${valCtl(x.a,x.v)}<button class="ax" data-rm aria-label="Remover ação">✕</button></div>`).join("")}<button class="b3 ghost sm" id="aAddThen">+ ação</button></div>
   <div class="row" style="margin-top:14px">${ex?`<button class="b3 ghost sm2" id="aDel">🗑 Excluir</button>`:`<button class="b3 ghost sm2" id="aCancel">Cancelar</button>`}<button class="b3 sm2" id="aSave">Salvar</button></div>
   <button class="linkbtn" id="aBack">← Voltar às automações</button>`);
   const sh=$("sheet");
   $("aN").oninput=e=>a.name=e.target.value;
   $("aW").onchange=e=>{a.when={ev:e.target.value};if(a.when.ev==="status")a.when.col="@done";draw()};
   const wc=$("aWc");if(wc)wc.onchange=e=>a.when.col=e.target.value;
   sh.querySelectorAll(".arw").forEach(r=>{const l=r.dataset.l,i=+r.dataset.i,o=a[l][i];
     r.querySelector("[data-k]").onchange=e=>{if(l==="if"){o.f=e.target.value;o.v=o.f==="tag"?"":0}else{o.a=e.target.value;o.v=o.a==="xp"?10:o.a==="status"?"@done":o.a==="prio"?0:""}draw()};
     const v=r.querySelector("[data-v]");if(v)v.oninput=v.onchange=e=>{o.v=(o.f==="prio"||o.f==="ch"||o.a==="prio"||o.a==="xp")?+e.target.value:e.target.value};
     r.querySelector("[data-rm]").onclick=()=>{a[l].splice(i,1);draw()}});
   $("aAddIf").onclick=()=>{a.if.push({f:"tag",v:""});draw()};
   $("aAddThen").onclick=()=>{a.then.push({a:"notify",v:""});draw()};
   $("aSave").onclick=()=>{if(!a.then.length)return toast("Adicione pelo menos uma ação");a.name=(a.name||"").trim()||"Automação";
     const as=ensure(),i=as.findIndex(x=>x.id===a.id);if(i>=0)as[i]=a;else as.push(a);WS.saveW("tasks");toast("Automação salva ⚡");openAutos()};
   const dl=$("aDel");if(dl)dl.onclick=()=>{if(!dl.dataset.c){dl.dataset.c=1;dl.textContent="Toque de novo";dl.classList.add("red");return}W().autos=ensure().filter(x=>x.id!==a.id);WS.saveW("tasks");openAutos()};
   const cc=$("aCancel");if(cc)cc.onclick=openAutos;$("aBack").onclick=openAutos};
  draw()}
WS.editAuto=editAuto;
WS.listen("data.remote",()=>ensure());
})();

/* ==========================================================================
   v10 · FASE 4 — guia Quadro (estilo FigJam / Miro)
   Tela infinita em canvas: zoom, arraste, post-it, texto, formas, seta que
   gruda, caneta, seção; cores, redimensionar, agrupar, alinhar, copiar/colar,
   desfazer/refazer, laço, minimapa, modelos, cartões vinculados e PNG.
   ========================================================================== */
(function(){
"use strict";
const WS=window.WS,{T,N,nid,clone}=WS;
const W=()=>WS.W(),UI=WS.UI,OB=()=>W().board.objs;
const V=$("v-quadro");
const PAL={yellow:["#fff1a8","#c9a400"],orange:["#ffd8b5","#e0701e"],pink:["#ffd1e1","#d63a7a"],green:["#c9f2d4","#14a04a"],blue:["#cfe3ff","#2f6fd6"],purple:["#e2d4ff","#6b3fd0"],gray:["#e9e9ee","#6b6f80"],white:["#ffffff","#555555"]};
const PALK=Object.keys(PAL),INK="#1d1d1f";
const TOOLS=[["select","↖","Selecionar","V"],["hand","✋","Mão","H"],["sticky","🟨","Post-it","S"],["text","T","Texto","T"],["rect","▭","Retângulo","R"],["ellipse","◯","Círculo","O"],["diamond","◇","Losango","D"],["arrow","↗","Seta conectora","A"],["pen","✎","Caneta","P"],["frame","⬚","Seção","F"]];
const DEF={sticky:[180,180],text:[240,40],rect:[170,100],ellipse:[140,140],diamond:[160,120],frame:[640,420]};
const S={tool:"select",sel:new Set(),op:null,space:false,undo:[],redo:[],clip:null,pasteN:0,ed:null,ptrs:new Map(),tap:null,focus:null,built:false,dirty:false,cw:900,ch:600};
let cv,cx,mini,mx,ed,TH={};
const view=()=>UI.bview||(UI.bview={ox:0,oy:0,z:1});
const toW=(sx,sy)=>{const v=view();return[(sx-v.ox)/v.z,(sy-v.oy)/v.z]};
const toS=(wx,wy)=>{const v=view();return[wx*v.z+v.ox,wy*v.z+v.oy]};
WS.boardSize=()=>[S.cw,S.ch];

/* ---------- tema ---------- */
function readTheme(){const cs=getComputedStyle(document.documentElement),g=k=>cs.getPropertyValue(k).trim();
  TH={bg:g("--bg2")||"#ededed",dot:g("--line2")||"#cfcfcf",ink:g("--ink")||"#333",muted:g("--muted")||"#666",card:g("--card")||"#fff",line:g("--line")||"#e6e6e6",blue:g("--blue")||"#3483fa",bgx:g("--bg")||"#fff"};req()}
WS.listen("theme.changed",()=>setTimeout(readTheme,30));

/* ---------- geometria ---------- */
const ordered=()=>Object.values(OB()).sort((a,b)=>(a.type==="frame"?0:a.type==="arrow"?2:1)-(b.type==="frame"?0:b.type==="arrow"?2:1)||(a.z||0)-(b.z||0));
const center=o=>[o.x+o.w/2,o.y+o.h/2];
function edgePt(o,tx,ty){const [cx0,cy0]=center(o),dx=tx-cx0,dy=ty-cy0;if(!dx&&!dy)return[cx0,cy0];
  if(o.type==="ellipse"){const a=o.w/2,b=o.h/2,t=1/Math.sqrt(dx*dx/(a*a)+dy*dy/(b*b));return[cx0+dx*t,cy0+dy*t]}
  if(o.type==="diamond"){const t=1/(Math.abs(dx)/(o.w/2)+Math.abs(dy)/(o.h/2));return[cx0+dx*t,cy0+dy*t]}
  const t=Math.min(Math.abs((o.w/2)/(dx||1e-9)),Math.abs((o.h/2)/(dy||1e-9)));return[cx0+dx*t,cy0+dy*t]}
function ends(a){const os=OB(),A=a.a&&a.a.id?os[a.a.id]:null,B=a.b&&a.b.id?os[a.b.id]:null;
  let pa=A?center(A):[a.a.x,a.a.y],pb=B?center(B):[a.b.x,a.b.y];
  const ea=A?edgePt(A,pb[0],pb[1]):pa,eb=B?edgePt(B,pa[0],pa[1]):pb;return[ea,eb]}
function bbox(o){if(o.type==="arrow"){const [p,q]=ends(o);return{x:Math.min(p[0],q[0]),y:Math.min(p[1],q[1]),w:Math.abs(p[0]-q[0]),h:Math.abs(p[1]-q[1])}}
  if(o.type==="frame")return{x:o.x,y:o.y-26,w:o.w,h:o.h+26};return{x:o.x,y:o.y,w:o.w,h:o.h}}
function boundsOf(list){if(!list.length)return null;let x0=1e9,y0=1e9,x1=-1e9,y1=-1e9;list.forEach(o=>{const b=bbox(o);x0=Math.min(x0,b.x);y0=Math.min(y0,b.y);x1=Math.max(x1,b.x+b.w);y1=Math.max(y1,b.y+b.h)});return{x:x0,y:y0,w:x1-x0,h:y1-y0}}
function segDist(px,py,a,b){const dx=b[0]-a[0],dy=b[1]-a[1],l=dx*dx+dy*dy;let t=l?((px-a[0])*dx+(py-a[1])*dy)/l:0;t=Math.max(0,Math.min(1,t));return Math.hypot(px-a[0]-t*dx,py-a[1]-t*dy)}
function penPts(o){const sx=o.w/(o.pw||o.w||1),sy=o.h/(o.ph||o.h||1);return o.pts.map(p=>[o.x+p[0]*sx,o.y+p[1]*sy])}
function hit(wx,wy){const tol=7/view().z,list=ordered().reverse();
  for(const o of list){
    if(o.type==="arrow"){const [p,q]=ends(o);if(segDist(wx,wy,p,q)<tol)return o;continue}
    if(o.type==="frame"){const onTitle=wx>=o.x&&wx<=o.x+Math.max(120,o.w*0.5)&&wy>=o.y-28&&wy<=o.y;const onEdge=wx>=o.x-tol&&wx<=o.x+o.w+tol&&wy>=o.y-tol&&wy<=o.y+o.h+tol&&(wx<o.x+tol||wx>o.x+o.w-tol||wy<o.y+tol||wy>o.y+o.h-tol);if(onTitle||onEdge)return o;continue}
    if(wx<o.x-tol||wx>o.x+o.w+tol||wy<o.y-tol||wy>o.y+o.h+tol)continue;
    if(o.type==="pen"){const ps=penPts(o);for(let i=1;i<ps.length;i++)if(segDist(wx,wy,ps[i-1],ps[i])<tol+(o.sw||3))return o;continue}
    return o}
  return null}
function inPoly(pt,poly){let c=false;for(let i=0,j=poly.length-1;i<poly.length;j=i++){const a=poly[i],b=poly[j];if((a[1]>pt[1])!==(b[1]>pt[1])&&pt[0]<(b[0]-a[0])*(pt[1]-a[1])/(b[1]-a[1])+a[0])c=!c}return c}

/* ---------- texto ---------- */
const font=(fs,w)=>`${w||700} ${fs}px Nunito, system-ui, sans-serif`;
function wrap(ctx,text,maxW){const out=[];String(text||"").split("\n").forEach(par=>{const ws=par.split(/(\s+)/);let line="";
  ws.forEach(w=>{const t=line+w;if(ctx.measureText(t).width>maxW&&line.trim()){out.push(line.trimEnd());line=w.trimStart();
      while(ctx.measureText(line).width>maxW&&line.length>1){let k=line.length;while(k>1&&ctx.measureText(line.slice(0,k)).width>maxW)k--;out.push(line.slice(0,k));line=line.slice(k)}}else line=t});out.push(line.trimEnd())});return out}
function drawText(ctx,o,x,y,w,h,opts){opts=opts||{};const fs=o.fs||(o.type==="text"?20:o.type==="sticky"?18:16);ctx.font=font(fs);ctx.fillStyle=opts.color||INK;ctx.textBaseline="top";
  const lines=wrap(ctx,o.text||"",Math.max(10,w)),lh=fs*1.25,tot=lines.length*lh;let yy=opts.center?y+(h-tot)/2:y;
  ctx.save();ctx.beginPath();ctx.rect(x-2,y-2,w+4,h+4);ctx.clip();lines.forEach(l=>{const lw=ctx.measureText(l).width;ctx.fillText(l,opts.center?x+(w-lw)/2:x,yy);yy+=lh});ctx.restore();return tot}
function textHeight(o){const fs=o.fs||20;cx.font=font(fs);return Math.max(fs*1.25,wrap(cx,o.text||" ",o.w).length*fs*1.25)}

/* ---------- desenho ---------- */
function rr(ctx,x,y,w,h,r){r=Math.min(r,w/2,h/2);ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath()}
function strokeC(o){return o.c==="ink"||!PAL[o.c]?TH.ink:PAL[o.c][1]}
function linkData(ref){const li=WS.linkInfo(ref)||{ic:"❔",label:"(removido)",sub:""};let bar=TH.blue,meta=[];
  if(ref.kind==="task"){const t=T.get(ref.id);if(t){const c=WS.col(t.status)||{};bar=c.c||bar;meta.push([c.n||"",c.c||TH.muted]);if(t.due){const late=t.due<today()&&!T.isDone(t);meta.push(["📅 "+WS.fmtD(t.due),late?"#f23d4f":TH.muted])}meta.push(["⚑ "+WS.PRIO[t.prio][0],WS.PRIO[t.prio][1]]);if(t.subs.length)meta.push(["☑ "+t.subs.filter(s=>s.d).length+"/"+t.subs.length,TH.muted])}}
  else if(ref.kind==="l"||ref.kind==="m"){bar=ref.kind==="l"?"#3483fa":"#ff7733";meta.push([li.done?"✓ Feita":"Pendente",li.done?"#00a650":TH.muted])}
  else if(ref.kind==="note"){bar="#7b3fe4";const n=N.get(ref.id);if(n&&n.tags.length)meta.push([n.tags.slice(0,3).map(t=>"#"+t).join(" "),TH.muted])}
  return{li,bar,meta}}
function drawObj(ctx,o){ctx.save();
  if(o.type==="sticky"){ctx.shadowColor="rgba(0,0,0,.18)";ctx.shadowBlur=10;ctx.shadowOffsetY=3;rr(ctx,o.x,o.y,o.w,o.h,6);ctx.fillStyle=(PAL[o.c]||PAL.yellow)[0];ctx.fill();ctx.shadowColor="transparent";
    drawText(ctx,o,o.x+14,o.y+14,o.w-28,o.h-28)}
  else if(o.type==="text"){drawText(ctx,o,o.x,o.y,o.w,o.h+40,{color:o.c==="ink"||!PAL[o.c]?TH.ink:PAL[o.c][1]})}
  else if(o.type==="rect"||o.type==="ellipse"||o.type==="diamond"){const p=PAL[o.c]||PAL.blue;ctx.beginPath();
    if(o.type==="rect")rr(ctx,o.x,o.y,o.w,o.h,10);else if(o.type==="ellipse")ctx.ellipse(o.x+o.w/2,o.y+o.h/2,o.w/2,o.h/2,0,0,Math.PI*2);else{ctx.moveTo(o.x+o.w/2,o.y);ctx.lineTo(o.x+o.w,o.y+o.h/2);ctx.lineTo(o.x+o.w/2,o.y+o.h);ctx.lineTo(o.x,o.y+o.h/2);ctx.closePath()}
    ctx.fillStyle=p[0];ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=p[1];ctx.stroke();
    const ins=o.type==="diamond"?0.22:o.type==="ellipse"?0.15:0.06;drawText(ctx,o,o.x+o.w*ins+6,o.y+o.h*ins+4,o.w*(1-2*ins)-12,o.h*(1-2*ins)-8,{center:true})}
  else if(o.type==="frame"){const p=PAL[o.c]||PAL.gray;rr(ctx,o.x,o.y,o.w,o.h,14);ctx.fillStyle=p[0]+"40";ctx.fill();ctx.lineWidth=2;ctx.strokeStyle=p[1];ctx.stroke();
    ctx.font=font(15,900);ctx.fillStyle=TH.ink;ctx.textBaseline="bottom";ctx.fillText(o.title||"Seção",o.x+4,o.y-6)}
  else if(o.type==="pen"){const ps=penPts(o);ctx.lineCap="round";ctx.lineJoin="round";ctx.lineWidth=o.sw||3;ctx.strokeStyle=strokeC(o);ctx.beginPath();ps.forEach((p,i)=>i?ctx.lineTo(p[0],p[1]):ctx.moveTo(p[0],p[1]));ctx.stroke()}
  else if(o.type==="arrow"){const [p,q]=ends(o);ctx.strokeStyle=strokeC(o);ctx.fillStyle=strokeC(o);ctx.lineWidth=o.sw||2.5;ctx.lineCap="round";
    const ang=Math.atan2(q[1]-p[1],q[0]-p[0]),hl=14;ctx.beginPath();ctx.moveTo(p[0],p[1]);ctx.lineTo(q[0]-Math.cos(ang)*hl*0.7,q[1]-Math.sin(ang)*hl*0.7);ctx.stroke();
    ctx.beginPath();ctx.moveTo(q[0],q[1]);ctx.lineTo(q[0]-hl*Math.cos(ang-0.42),q[1]-hl*Math.sin(ang-0.42));ctx.lineTo(q[0]-hl*Math.cos(ang+0.42),q[1]-hl*Math.sin(ang+0.42));ctx.closePath();ctx.fill()}
  else if(o.type==="link"){const d=linkData(o.ref);ctx.shadowColor="rgba(0,0,0,.14)";ctx.shadowBlur=10;ctx.shadowOffsetY=3;rr(ctx,o.x,o.y,o.w,o.h,12);ctx.fillStyle=TH.card;ctx.fill();ctx.shadowColor="transparent";
    ctx.lineWidth=2;ctx.strokeStyle=TH.line;ctx.stroke();ctx.save();rr(ctx,o.x,o.y,o.w,o.h,12);ctx.clip();ctx.fillStyle=d.bar;ctx.fillRect(o.x,o.y,6,o.h);ctx.restore();
    ctx.textBaseline="top";ctx.font=font(11,900);ctx.fillStyle=TH.muted;ctx.fillText((d.li.ic+" "+(d.li.sub||"")).toUpperCase().slice(0,40),o.x+16,o.y+10);
    drawText(ctx,{text:d.li.label,fs:15,type:"x"},o.x+16,o.y+28,o.w-28,40,{color:TH.ink});
    let mx0=o.x+16;ctx.font=font(11,800);d.meta.forEach(m=>{ctx.fillStyle=m[1];ctx.fillText(m[0],mx0,o.y+o.h-22);mx0+=ctx.measureText(m[0]).width+12})}
  ctx.restore()}
function drawSel(ctx){const z=view().z;ctx.save();ctx.strokeStyle=TH.blue;ctx.lineWidth=1.5/z;ctx.setLineDash([5/z,4/z]);
  const sel=[...S.sel].map(id=>OB()[id]).filter(Boolean);
  sel.forEach(o=>{if(o.type==="arrow"){const [p,q]=ends(o);ctx.setLineDash([]);[p,q].forEach(e=>{ctx.beginPath();ctx.arc(e[0],e[1],6/z,0,7);ctx.fillStyle=TH.card;ctx.fill();ctx.stroke()});ctx.setLineDash([5/z,4/z]);return}
    const b=bbox(o);ctx.strokeRect(b.x-4/z,b.y-4/z,b.w+8/z,b.h+8/z)});
  ctx.setLineDash([]);
  const one=sel.length===1&&sel[0].type!=="arrow"?sel[0]:null;
  if(one){handles(one).forEach(h=>{ctx.fillStyle=TH.card;ctx.fillRect(h[0]-5/z,h[1]-5/z,10/z,10/z);ctx.strokeRect(h[0]-5/z,h[1]-5/z,10/z,10/z)})}
  else if(sel.length>1){const b=boundsOf(sel.filter(o=>o.type!=="arrow"));if(b){ctx.lineWidth=1/z;ctx.strokeRect(b.x-10/z,b.y-10/z,b.w+20/z,b.h+20/z)}}
  ctx.restore()}
const handles=o=>[[o.x,o.y,"nw"],[o.x+o.w,o.y,"ne"],[o.x,o.y+o.h,"sw"],[o.x+o.w,o.y+o.h,"se"]];
function draw(){S.dirty=false;if(!cv||!cv.width)return;const v=view(),dpr=devicePixelRatio||1;cx.setTransform(dpr,0,0,dpr,0,0);cx.fillStyle=TH.bg;cx.fillRect(0,0,S.cw,S.ch);
  if(v.z>0.35){const g=24*v.z,sx=((v.ox%g)+g)%g,sy=((v.oy%g)+g)%g;cx.fillStyle=TH.dot;for(let x=sx;x<S.cw;x+=g)for(let y=sy;y<S.ch;y+=g)cx.fillRect(x-0.8,y-0.8,1.6,1.6)}
  cx.setTransform(dpr*v.z,0,0,dpr*v.z,dpr*v.ox,dpr*v.oy);
  ordered().forEach(o=>{if(S.ed===o.id&&o.type!=="frame")return;drawObj(cx,o)});
  const op=S.op;
  if(op&&op.type==="create"){const r=normRect(op);cx.save();cx.globalAlpha=.5;drawObj(cx,Object.assign({type:op.kind,c:op.kind==="sticky"?"yellow":"blue",text:""},r));cx.restore()}
  if(op&&op.type==="arrow"){cx.save();cx.globalAlpha=.7;drawObj(cx,{type:"arrow",a:op.a,b:{x:op.b[0],y:op.b[1]},c:"ink"});cx.restore()}
  if(op&&op.type==="pen"){cx.save();cx.lineCap="round";cx.lineJoin="round";cx.lineWidth=3;cx.strokeStyle=TH.ink;cx.beginPath();op.pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.stroke();cx.restore()}
  if(op&&op.type==="lasso"&&op.pts.length>1){cx.save();cx.strokeStyle=TH.blue;cx.fillStyle=TH.blue+"18";cx.lineWidth=1.5/v.z;cx.setLineDash([6/v.z,4/v.z]);cx.beginPath();op.pts.forEach((p,i)=>i?cx.lineTo(p[0],p[1]):cx.moveTo(p[0],p[1]));cx.closePath();cx.fill();cx.stroke();cx.restore()}
  drawSel(cx);drawMini();$("qZ").textContent=Math.round(v.z*100)+"%"}
function req(){if(S.dirty)return;S.dirty=true;requestAnimationFrame(draw)}
WS.boardDraw=req;

/* ---------- minimapa ---------- */
function miniGeom(){const all=Object.values(OB()),b=boundsOf(all),v=view(),vr={x:-v.ox/v.z,y:-v.oy/v.z,w:S.cw/v.z,h:S.ch/v.z};
  const u=b?{x:Math.min(b.x,vr.x),y:Math.min(b.y,vr.y),w:0,h:0}:vr;if(b){u.w=Math.max(b.x+b.w,vr.x+vr.w)-u.x;u.h=Math.max(b.y+b.h,vr.y+vr.h)-u.y}
  const pad=40,s=Math.min(180/(u.w+pad*2),120/(u.h+pad*2));return{u,vr,s,ox:(180-(u.w)*s)/2-u.x*s,oy:(120-(u.h)*s)/2-u.y*s}}
function drawMini(){if(!mini)return;const g=miniGeom(),d=devicePixelRatio||1;mx.setTransform(d,0,0,d,0,0);mx.fillStyle=TH.card;mx.fillRect(0,0,180,120);
  Object.values(OB()).forEach(o=>{if(o.type==="arrow")return;const b=bbox(o);mx.fillStyle=o.type==="frame"?TH.line:o.type==="link"?TH.blue:(PAL[o.c]||PAL.gray)[o.type==="pen"?1:0];if(o.type==="sticky"||o.type==="frame"||o.type==="link"||PAL[o.c])mx.globalAlpha=o.type==="frame"?.6:1;
    mx.fillRect(b.x*g.s+g.ox,b.y*g.s+g.oy,Math.max(2,b.w*g.s),Math.max(2,b.h*g.s));mx.globalAlpha=1});
  mx.strokeStyle=TH.blue;mx.lineWidth=1.5;mx.strokeRect(g.vr.x*g.s+g.ox,g.vr.y*g.s+g.oy,g.vr.w*g.s,g.vr.h*g.s)}

/* ---------- desfazer / salvar ---------- */
function snap(){S.undo.push(JSON.stringify(OB()));if(S.undo.length>80)S.undo.shift();S.redo=[]}
function commit(){WS.saveW("board");updProps();req();updList()}
function restore(js){W().board.objs=JSON.parse(js);S.sel=new Set([...S.sel].filter(id=>OB()[id]));commit()}
function undo(){if(!S.undo.length)return toast("Nada para desfazer");S.redo.push(JSON.stringify(OB()));restore(S.undo.pop())}
function redo(){if(!S.redo.length)return toast("Nada para refazer");S.undo.push(JSON.stringify(OB()));restore(S.redo.pop())}
const maxZ=()=>Object.values(OB()).reduce((m,o)=>Math.max(m,o.z||0),0);
function add(o){o.id=o.id||nid("o_");o.z=o.z||maxZ()+1;OB()[o.id]=o;return o}

/* ---------- seleção ---------- */
function expand(ids){const out=new Set(ids),os=OB();[...out].forEach(id=>{const o=os[id];if(o&&o.g)Object.values(os).forEach(x=>{if(x.g===o.g)out.add(x.id)})});return out}
function select(ids){S.sel=expand(ids);updProps();req()}
function selObjs(){return [...S.sel].map(id=>OB()[id]).filter(Boolean)}
function lassoSelect(poly){const ids=Object.values(OB()).filter(o=>{const b=bbox(o);return inPoly([b.x+b.w/2,b.y+b.h/2],poly)}).map(o=>o.id);select(ids);return [...S.sel]}

/* ---------- operações ---------- */
function del(){const ids=[...S.sel];if(!ids.length)return;snap();const os=OB();
  ids.forEach(id=>{delete os[id]});Object.values(os).forEach(o=>{if(o.type!=="arrow")return;const [p,q]=[o.a,o.b];
    ["a","b"].forEach(k=>{const e=o[k];if(e&&e.id&&!os[e.id]){const pt=k==="a"?p:q;o[k]={x:pt.x||0,y:pt.y||0}}})});
  Object.values(os).forEach(o=>{if(o.type==="arrow"&&((o.a.id&&!os[o.a.id])||(o.b.id&&!os[o.b.id])))delete os[o.id]});S.sel.clear();commit()}
function copy(){const sel=selObjs();if(!sel.length)return;const ids=new Set(sel.map(o=>o.id));
  const arrows=Object.values(OB()).filter(o=>o.type==="arrow"&&!ids.has(o.id)&&o.a.id&&o.b.id&&ids.has(o.a.id)&&ids.has(o.b.id));S.clip=clone(sel.concat(arrows));S.pasteN=0;toast("Copiado")}
function paste(){if(!S.clip)return;snap();S.pasteN++;const off=24*S.pasteN,map={},gm={};S.clip.forEach(o=>{map[o.id]=nid("o_")});
  const out=S.clip.map(o0=>{const o=clone(o0);o.id=map[o0.id];o.z=0;if(o.g)o.g=gm[o.g]||(gm[o.g]=nid("g_"));
    if(o.type==="arrow"){["a","b"].forEach(k=>{if(o[k].id)o[k]=map[o[k].id]?{id:map[o[k].id]}:{x:0,y:0};else o[k]={x:o[k].x+off,y:o[k].y+off}})}else{o.x+=off;o.y+=off}return add(o)});
  S.sel=new Set(out.map(o=>o.id));commit()}
function dup(){copy();paste()}
function group(){const sel=selObjs().filter(o=>o.type!=="arrow");if(sel.length<2)return toast("Selecione 2 ou mais");snap();const g=nid("g_");sel.forEach(o=>o.g=g);commit();toast("Agrupado")}
function ungroup(){const sel=selObjs().filter(o=>o.g);if(!sel.length)return;snap();sel.forEach(o=>delete o.g);commit();toast("Desagrupado")}
function align(k){const sel=selObjs().filter(o=>o.type!=="arrow");if(sel.length<2)return toast("Selecione 2 ou mais");snap();const b=boundsOf(sel);
  sel.forEach(o=>{if(k==="l")o.x=b.x;if(k==="r")o.x=b.x+b.w-o.w;if(k==="c")o.x=b.x+(b.w-o.w)/2;if(k==="t")o.y=b.y+(o.type==="frame"?26:0);if(k==="b")o.y=b.y+b.h-o.h;if(k==="m")o.y=b.y+(b.h-o.h)/2;o.x=Math.round(o.x);o.y=Math.round(o.y)});commit()}
function order(front){const sel=selObjs();if(!sel.length)return;snap();const zs=Object.values(OB()).map(o=>o.z||0),mn=Math.min(...zs),mxz=Math.max(...zs);sel.forEach((o,i)=>o.z=front?mxz+1+i:mn-1-i);commit()}
function color(c){const sel=selObjs();if(!sel.length)return;snap();sel.forEach(o=>{if(o.type!=="link")o.c=c});commit()}
function fsz(d){const sel=selObjs().filter(o=>"text" in o||o.type==="text");if(!sel.length)return;snap();sel.forEach(o=>{o.fs=Math.max(10,Math.min(72,(o.fs||(o.type==="text"?20:o.type==="sticky"?18:16))+d));if(o.type==="text")o.h=textHeight(o)});commit()}
function stickyToTask(){const sel=selObjs().filter(o=>o.type==="sticky"||o.type==="text"||(o.type!=="link"&&o.text));if(!sel.length)return toast("Selecione um post-it");snap();
  sel.forEach(o=>{const lines=String(o.text||"").trim().split("\n"),title=(lines[0]||"Tarefa do quadro").slice(0,120);
    const t=T.create({title,desc:lines.slice(1).join("\n"),tags:["quadro"]});Object.assign(o,{type:"link",ref:{kind:"task",id:t.id},w:260,h:104});delete o.text;delete o.c;delete o.fs});
  commit();toast(sel.length>1?sel.length+" tarefas criadas no Kanban 📋":"Tarefa criada no Kanban 📋")}
function openObj(id){const o=OB()[id];if(!o)return;if(o.type==="link")return WS.openLink(o.ref);if(o.type==="arrow"||o.type==="pen")return;startEdit(id)}

/* ---------- zoom ---------- */
function zoomAt(sx,sy,f){const v=view(),z=Math.max(0.1,Math.min(4,v.z*f));v.ox=sx-(sx-v.ox)*z/v.z;v.oy=sy-(sy-v.oy)*z/v.z;v.z=z;saveView();req();posEditor()}
let vT=null;const saveView=()=>{clearTimeout(vT);vT=setTimeout(WS.saveUI,400)};
function fitTo(b,maxz){if(!b)return;const v=view(),z=Math.max(0.1,Math.min(maxz||1.5,(S.cw-80)/Math.max(b.w,1),(S.ch-140)/Math.max(b.h,1)));v.z=z;v.ox=S.cw/2-(b.x+b.w/2)*z;v.oy=(S.ch-50)/2-(b.y+b.h/2)*z;saveView();req();posEditor()}
function fit(){const b=boundsOf(Object.values(OB()));if(!b){const v=view();v.z=1;v.ox=S.cw/2;v.oy=S.ch/2;saveView();return req()}fitTo(b)}
function centerOn(o){const v=view(),[a,b]=center(o);v.ox=S.cw/2-a*v.z;v.oy=S.ch/2-b*v.z;saveView();req()}
WS.boardFocus=id=>{S.focus=id;if(S.built&&curView()==="quadro"){const o=OB()[id];if(o){select([id]);centerOn(o)}S.focus=null}};

/* ---------- edição de texto ---------- */
function startEdit(id){const o=OB()[id];if(!o||o.type==="link"||o.type==="arrow"||o.type==="pen")return;endEdit();snap();S.ed=id;select([id]);
  ed.value=o.type==="frame"?(o.title||""):(o.text||"");ed.dataset.kind=o.type;ed.hidden=false;posEditor();req();setTimeout(()=>{ed.focus();ed.select()},0)}
function posEditor(){if(!S.ed)return;const o=OB()[S.ed];if(!o)return endEdit();const v=view(),z=v.z;let x=o.x,y=o.y,w=o.w,h=o.h,fs=o.fs||(o.type==="text"?20:o.type==="sticky"?18:16),pad=0;
  if(o.type==="sticky"){pad=14}else if(o.type==="frame"){y=o.y-30;h=28;fs=15;w=Math.max(220,o.w*0.5)}else if(o.type!=="text"){pad=Math.max(8,Math.min(o.w,o.h)*0.12)}
  const [sx,sy]=toS(x,y);Object.assign(ed.style,{left:sx+"px",top:sy+"px",width:w*z+"px",height:(o.type==="text"?Math.max(h,fs*1.3)+8:h)*z+"px",fontSize:fs*z+"px",padding:pad*z+"px",textAlign:["rect","ellipse","diamond"].includes(o.type)?"center":"left",
    color:o.type==="text"||o.type==="frame"?TH.ink:INK,background:o.type==="sticky"?(PAL[o.c]||PAL.yellow)[0]:"transparent"})}
function endEdit(){if(!S.ed)return;const o=OB()[S.ed],id=S.ed;S.ed=null;ed.hidden=true;if(!o)return req();
  if(o.type==="frame")o.title=ed.value.trim()||"Seção";else{o.text=ed.value;if(o.type==="text"){if(!o.text.trim()){delete OB()[id];S.sel.delete(id)}else o.h=textHeight(o)}}
  if(S.undo.length&&S.undo[S.undo.length-1]===JSON.stringify(OB()))S.undo.pop();commit();cv.focus({preventScroll:true})}

/* ---------- criação ---------- */
function normRect(op){const x=Math.min(op.x0,op.x1),y=Math.min(op.y0,op.y1),w=Math.abs(op.x1-op.x0),h=Math.abs(op.y1-op.y0);
  if(w<8/view().z&&h<8/view().z){const d=DEF[op.kind];return{x:op.x0-d[0]/2,y:op.y0-d[1]/2,w:d[0],h:d[1]}}
  if(op.kind==="sticky"){const s=Math.max(w,h,60);return{x,y,w:s,h:s}}return{x,y,w:Math.max(w,30),h:Math.max(h,op.kind==="text"?30:30)}}
function create(op){const r=normRect(op),k=op.kind;snap();
  const o=add(Object.assign({type:k,text:""},r,{x:Math.round(r.x),y:Math.round(r.y),w:Math.round(r.w),h:Math.round(r.h)},k==="sticky"?{c:S.lastSticky||"yellow"}:k==="text"?{c:"ink",fs:20}:k==="frame"?{c:"gray",title:"Seção"}:{c:"blue"}));
  if(k==="frame")delete o.text;if(k==="text")o.h=Math.round(textHeight(o));setTool("select");select([o.id]);commit();if(k==="sticky"||k==="text")startEdit(o.id)}
function bindAt(wx,wy){const o=hit(wx,wy);return o&&o.type!=="arrow"&&o.type!=="pen"?{id:o.id}:{x:Math.round(wx),y:Math.round(wy)}}
function simplify(pts,eps){if(pts.length<3)return pts;const out=[pts[0]];for(let i=1;i<pts.length;i++){const l=out[out.length-1];if(Math.hypot(pts[i][0]-l[0],pts[i][1]-l[1])>=eps)out.push(pts[i])}if(out[out.length-1]!==pts[pts.length-1])out.push(pts[pts.length-1]);return out}

/* ---------- ponteiro ---------- */
function rel(e){const r=cv.getBoundingClientRect();return[e.clientX-r.left,e.clientY-r.top]}
function onDown(e){cv.focus({preventScroll:true});const [sx,sy]=rel(e);S.ptrs.set(e.pointerId,[sx,sy]);try{cv.setPointerCapture(e.pointerId)}catch(_){}
  if(S.ptrs.size===2){const [a,b]=[...S.ptrs.values()];if(S.op&&S.op.type==="move"&&S.op.moved){S.op=null}else if(S.op&&S.op.snap){S.op=null}
    const v=view();S.op={type:"pinch",d0:Math.hypot(a[0]-b[0],a[1]-b[1]),z0:v.z,m0:[(a[0]+b[0])/2,(a[1]+b[1])/2],ox0:v.ox,oy0:v.oy};return}
  if(S.ptrs.size>2)return;if(S.ed)endEdit();
  const [wx,wy]=toW(sx,sy),touch=e.pointerType==="touch";S.down={sx,sy,t:Date.now()};
  if(S.tool==="hand"||S.space||e.button===1){S.op={type:"pan",sx,sy,ox:view().ox,oy:view().oy};return}
  if(S.tool==="select"){
    const one=S.sel.size===1?OB()[[...S.sel][0]]:null;
    if(one&&one.type!=="arrow"){const hs=handles(one),tol=9/view().z,h=hs.find(h=>Math.abs(h[0]-wx)<tol&&Math.abs(h[1]-wy)<tol);
      if(h){S.op={type:"resize",id:one.id,c:h[2],o:{x:one.x,y:one.y,w:one.w,h:one.h},snapd:false};return}}
    if(one&&one.type==="arrow"){const [p,q]=ends(one),tol=10/view().z;const k=Math.hypot(p[0]-wx,p[1]-wy)<tol?"a":Math.hypot(q[0]-wx,q[1]-wy)<tol?"b":null;if(k){S.op={type:"end",id:one.id,k,snapd:false};return}}
    const o=hit(wx,wy);
    if(o){if(e.shiftKey){const s=expand([o.id]);if(S.sel.has(o.id))s.forEach(id=>S.sel.delete(id));else s.forEach(id=>S.sel.add(id));updProps();req();return}
      if(!S.sel.has(o.id))select([o.id]);
      const ids=new Set(S.sel);selObjs().forEach(f=>{if(f.type!=="frame")return;Object.values(OB()).forEach(x=>{if(x.type==="frame"||x.type==="arrow"||ids.has(x.id))return;const [a,b]=center(x);if(a>f.x&&a<f.x+f.w&&b>f.y&&b<f.y+f.h)ids.add(x.id)})});
      S.op={type:"move",w0:[wx,wy],orig:[...ids].map(id=>{const x=OB()[id];return[id,x.type==="arrow"?clone({a:x.a,b:x.b}):{x:x.x,y:x.y}]}),moved:false,hit:o.id};return}
    if(touch){S.op={type:"pan",sx,sy,ox:view().ox,oy:view().oy,tapClear:true};return}
    if(!e.shiftKey)select([]);S.op={type:"lasso",pts:[[wx,wy]]};return}
  if(S.tool==="pen"){S.op={type:"pen",pts:[[wx,wy]]};return}
  if(S.tool==="arrow"){S.op={type:"arrow",a:bindAt(wx,wy),b:[wx,wy]};return}
  S.op={type:"create",kind:S.tool,x0:wx,y0:wy,x1:wx,y1:wy}}
function onMove(e){const [sx,sy]=rel(e);if(S.ptrs.has(e.pointerId))S.ptrs.set(e.pointerId,[sx,sy]);const op=S.op;
  if(!op){if(e.pointerType==="mouse")hoverCursor(sx,sy);return}
  const v=view(),[wx,wy]=toW(sx,sy);
  if(op.type==="pinch"){const [a,b]=[...S.ptrs.values()];if(!a||!b)return;const d=Math.hypot(a[0]-b[0],a[1]-b[1]),m=[(a[0]+b[0])/2,(a[1]+b[1])/2],z=Math.max(0.1,Math.min(4,op.z0*d/op.d0));
    v.z=z;v.ox=m[0]-(op.m0[0]-op.ox0)*z/op.z0;v.oy=m[1]-(op.m0[1]-op.oy0)*z/op.z0;saveView();req();posEditor();return}
  if(op.type==="pan"){v.ox=op.ox+(sx-op.sx);v.oy=op.oy+(sy-op.sy);if(Math.hypot(sx-op.sx,sy-op.sy)>4)op.panned=true;saveView();req();posEditor();return}
  if(op.type==="move"){const dx=wx-op.w0[0],dy=wy-op.w0[1];if(!op.moved){if(Math.hypot(dx,dy)*v.z<4)return;op.moved=true;snap()}
    op.orig.forEach(([id,o0])=>{const o=OB()[id];if(!o)return;if(o.type==="arrow"){["a","b"].forEach(k=>{if(!o0[k].id)o[k]={x:Math.round(o0[k].x+dx),y:Math.round(o0[k].y+dy)}})}else{o.x=Math.round(o0.x+dx);o.y=Math.round(o0.y+dy)}});req();return}
  if(op.type==="resize"){if(!op.snapd){snap();op.snapd=true}const o=OB()[op.id],r=op.o;let x0=r.x,y0=r.y,x1=r.x+r.w,y1=r.y+r.h;
    if(op.c.includes("w"))x0=Math.min(wx,x1-20);if(op.c.includes("e"))x1=Math.max(wx,x0+20);if(op.c.includes("n"))y0=Math.min(wy,y1-20);if(op.c.includes("s"))y1=Math.max(wy,y0+20);
    if(o.type==="sticky"&&e.shiftKey){const s=Math.max(x1-x0,y1-y0);x1=x0+s;y1=y0+s}
    Object.assign(o,{x:Math.round(x0),y:Math.round(y0),w:Math.round(x1-x0),h:Math.round(y1-y0)});if(o.type==="text")o.h=Math.round(textHeight(o));req();return}
  if(op.type==="end"){if(!op.snapd){snap();op.snapd=true}const o=OB()[op.id];const b=bindAt(wx,wy);o[op.k]=b.id&&b.id!==(o[op.k==="a"?"b":"a"].id)?b:{x:Math.round(wx),y:Math.round(wy)};req();return}
  if(op.type==="lasso"){op.pts.push([wx,wy]);req();return}
  if(op.type==="pen"){op.pts.push([wx,wy]);req();return}
  if(op.type==="arrow"){op.b=[wx,wy];req();return}
  if(op.type==="create"){op.x1=wx;op.y1=wy;req()}}
function onUp(e){const had=S.ptrs.has(e.pointerId);S.ptrs.delete(e.pointerId);if(!had&&!S.op)return;const op=S.op;
  if(op&&op.type==="pinch"){if(S.ptrs.size<2)S.op=null;return}
  S.op=null;if(!op)return;const [sx,sy]=rel(e),[wx,wy]=toW(sx,sy),still=S.down&&Math.hypot(sx-S.down.sx,sy-S.down.sy)<6;
  if(op.type==="pan"){if(op.tapClear&&!op.panned){select([]);dbl(null,sx,sy)}return}
  if(op.type==="move"){if(op.moved)commit();else if(still)dbl(op.hit,sx,sy);return}
  if(op.type==="resize"||op.type==="end"){if(op.snapd)commit();return}
  if(op.type==="lasso"){if(op.pts.length>3)lassoSelect(op.pts);else req();if(still)dbl(null,sx,sy);return}
  if(op.type==="pen"){if(op.pts.length<2)return req();snap();const ps=simplify(op.pts,1.5/view().z),b=ps.reduce((m,p)=>[Math.min(m[0],p[0]),Math.min(m[1],p[1]),Math.max(m[2],p[0]),Math.max(m[3],p[1])],[1e9,1e9,-1e9,-1e9]);
    const w=Math.max(1,b[2]-b[0]),h=Math.max(1,b[3]-b[1]);add({type:"pen",x:Math.round(b[0]),y:Math.round(b[1]),w:Math.round(w),h:Math.round(h),pw:Math.round(w),ph:Math.round(h),pts:ps.map(p=>[Math.round(p[0]-b[0]),Math.round(p[1]-b[1])]),c:S.lastPen||"ink",sw:3});commit();return}
  if(op.type==="arrow"){const bb=bindAt(wx,wy),pa=op.a.id?center(OB()[op.a.id]):[op.a.x,op.a.y];
    if(Math.hypot(wx-pa[0],wy-pa[1])*view().z<12)return req();if(bb.id&&bb.id===op.a.id)return req();snap();const o=add({type:"arrow",a:op.a,b:bb,c:"ink",sw:2.5});setTool("select");select([o.id]);commit();return}
  if(op.type==="create")create(op)}
function dbl(id,sx,sy){const now=Date.now(),t=S.tap;S.tap={t:now,id,sx,sy};if(!t||now-t.t>350||Math.hypot(sx-t.sx,sy-t.sy)>20||t.id!==id)return;S.tap=null;
  if(id)openObj(id);else{const [wx,wy]=toW(sx,sy);create({kind:"sticky",x0:wx,y0:wy,x1:wx,y1:wy})}}
function hoverCursor(sx,sy){const [wx,wy]=toW(sx,sy);let c=S.tool==="hand"||S.space?"grab":S.tool==="select"?"default":"crosshair";
  if(S.tool==="select"){const one=S.sel.size===1?OB()[[...S.sel][0]]:null;if(one&&one.type!=="arrow"){const tol=9/view().z,h=handles(one).find(h=>Math.abs(h[0]-wx)<tol&&Math.abs(h[1]-wy)<tol);if(h)c=h[2]==="nw"||h[2]==="se"?"nwse-resize":"nesw-resize"}
    if(c==="default"&&hit(wx,wy))c="move"}cv.style.cursor=c}
function onWheel(e){e.preventDefault();const [sx,sy]=rel(e);
  if(e.ctrlKey||e.metaKey)return zoomAt(sx,sy,Math.exp(-e.deltaY*0.01));
  if(e.deltaMode!==0||(e.deltaX===0&&Math.abs(e.deltaY)>=50))return zoomAt(sx,sy,e.deltaY<0?1.12:1/1.12);
  const v=view();v.ox-=e.deltaX;v.oy-=e.deltaY;saveView();req();posEditor()}

/* ---------- teclado ---------- */
const KEYT={v:"select",h:"hand",s:"sticky",t:"text",r:"rect",o:"ellipse",d:"diamond",a:"arrow",p:"pen",f:"frame"};
function onKey(e){if(curView()!=="quadro"||$("sheet").classList.contains("on")||$("lesson").classList.contains("on"))return;
  if(e.target.matches&&e.target.matches("input,textarea,select")){if(e.target===ed&&(e.key==="Escape"||(e.key==="Enter"&&(e.metaKey||e.ctrlKey)))){e.preventDefault();endEdit()}return}
  const k=e.key.toLowerCase(),mod=e.ctrlKey||e.metaKey;
  if(e.key===" "&&!S.space){S.space=true;cv.style.cursor="grab";e.preventDefault();return}
  if(mod){if(k==="z"){e.preventDefault();return e.shiftKey?redo():undo()}if(k==="y"){e.preventDefault();return redo()}
    if(k==="c"){e.preventDefault();return copy()}if(k==="v"){e.preventDefault();return paste()}if(k==="x"){e.preventDefault();copy();return del()}if(k==="d"){e.preventDefault();return dup()}
    if(k==="a"){e.preventDefault();return select(Object.keys(OB()))}if(k==="g"){e.preventDefault();return e.shiftKey?ungroup():group()}return}
  if(e.altKey)return;
  if(e.key==="Delete"||e.key==="Backspace"){e.preventDefault();return del()}
  if(e.key==="Escape"){setTool("select");return select([])}
  if(e.key==="Enter"&&S.sel.size===1){e.preventDefault();return openObj([...S.sel][0])}
  if(e.key.startsWith("Arrow")&&S.sel.size){e.preventDefault();const st=e.shiftKey?10:1,dx=e.key==="ArrowLeft"?-st:e.key==="ArrowRight"?st:0,dy=e.key==="ArrowUp"?-st:e.key==="ArrowDown"?st:0;
    if(!S.nudge)snap();clearTimeout(S.nudge);S.nudge=setTimeout(()=>{S.nudge=null;commit()},500);selObjs().forEach(o=>{if(o.type!=="arrow"){o.x+=dx;o.y+=dy}});return req()}
  if(e.key==="+"||e.key==="="){return zoomAt(S.cw/2,S.ch/2,1.2)}if(e.key==="-"){return zoomAt(S.cw/2,S.ch/2,1/1.2)}
  if(e.key==="0"){const v=view();return zoomAt(S.cw/2,S.ch/2,1/v.z)}if(e.key==="!"||(e.shiftKey&&e.code==="Digit1"))return fit();
  if(k==="n"){e.preventDefault();return newAtCenter()}
  if(KEYT[k]){e.preventDefault();setTool(KEYT[k])}}
addEventListener("keydown",onKey);
addEventListener("keyup",e=>{if(e.key===" "){S.space=false;if(cv)cv.style.cursor=""}});
function newAtCenter(){const [x,y]=toW(S.cw/2,S.ch/2);create({kind:"sticky",x0:x,y0:y,x1:x,y1:y})}

/* ---------- modelos ---------- */
function tplObjs(k,cx0,cy0){const o=[],A=(a,b)=>o.push({type:"arrow",a:{id:a.id},b:{id:b.id},c:"ink",sw:2.5}),P=x=>{x.id=nid("o_");o.push(x);return x};
  if(k==="brainstorm"){const F=P({type:"frame",title:"Brainstorm",c:"gray",x:cx0-520,y:cy0-330,w:1040,h:660});const c=P({type:"ellipse",text:"Tema central",c:"blue",x:cx0-120,y:cy0-75,w:240,h:150,fs:20});
    ["Problema que o produto resolve","Quem compra","Ganchos de vídeo","Objeções do comprador","Produtos parecidos","Onde divulgar"].forEach((t,i)=>{const a=i/6*Math.PI*2-Math.PI/2,s=P({type:"sticky",text:t,c:["yellow","pink","green","orange","purple","blue"][i],x:Math.round(cx0+Math.cos(a)*360-80),y:Math.round(cy0+Math.sin(a)*220-80),w:160,h:160,fs:17});A(c,s)});void F}
  if(k==="funil"){P({type:"frame",title:"Funil de afiliado",c:"gray",x:cx0-660,y:cy0-260,w:1320,h:520});let prev=null;
    [["1. Descoberta","vídeo, post, grupo","Visualizações:"],["2. Clique no link","link com etiqueta","CTR (cliques ÷ views):"],["3. Página do produto","preço, frete, avaliações","Conversão:"],["4. Compra em 24h","mesmo carrinho conta","Ticket médio:"],["5. Comissão","cai após a entrega","Comissão por venda:"]].forEach((s,i)=>{
      const r=P({type:i===4?"diamond":"rect",text:s[0]+"\n"+s[1],c:i===4?"green":"blue",x:cx0-630+i*258,y:cy0-200,w:210,h:120,fs:16});if(prev)A(prev,r);prev=r;
      P({type:"sticky",text:s[2]+"\n",c:"yellow",x:cx0-625+i*258,y:cy0-40,w:200,h:150,fs:16})});
    P({type:"text",text:"Meta: R$ 1.000/mês. Ajuste os números no Simulador.",c:"ink",fs:18,x:cx0-630,y:cy0+150,w:900,h:26})}
  if(k==="nichos"){P({type:"frame",title:"Mapa de nichos",c:"gray",x:cx0-470,y:cy0-370,w:940,h:740});
    const Q=[["Comissão alta · demanda alta","green",0,0],["Comissão alta · demanda baixa","yellow",1,0],["Comissão baixa · demanda alta","blue",0,1],["Comissão baixa · demanda baixa","gray",1,1]],qs=[];
    Q.forEach(q=>{qs.push(P({type:"rect",text:"",c:q[1],x:cx0-450+q[2]*455,y:cy0-350+q[3]*355,w:445,h:345}));P({type:"text",text:q[0],c:"ink",fs:16,x:cx0-435+q[2]*455,y:cy0-338+q[3]*355,w:400,h:22})});
    const cnt=[0,0,0,0];(typeof niches!=="undefined"?niches:[]).forEach(n=>{const tot=n.slice(1).reduce((a,b)=>a+(+b||0),0),qi=(+n[1]>=3?0:2)+(+n[3]>=4?0:1),k2=cnt[qi]++,q=Q[qi];
      P({type:"sticky",text:n[0]+"\nΣ "+tot,c:"white",x:cx0-430+q[2]*455+(k2%3)*140,y:cy0-300+q[3]*355+Math.floor(k2/3)*140,w:126,h:126,fs:15})})}
  if(k==="retro"){P({type:"frame",title:"Retrospectiva da semana · "+new Date().toLocaleDateString("pt-BR"),c:"gray",x:cx0-570,y:cy0-320,w:1140,h:640});
    [["✅ Funcionou","green"],["⚠️ Não funcionou","pink"],["🎯 Próximos passos","blue"]].forEach((c,i)=>{const x=cx0-550+i*370;P({type:"rect",text:"",c:c[1],x,y:cy0-300,w:350,h:600});P({type:"text",text:c[0],c:"ink",fs:20,x:x+16,y:cy0-285,w:300,h:26});
      [0,1].forEach(j=>P({type:"sticky",text:"",c:"yellow",x:x+20+j*160,y:cy0-230,w:150,h:150,fs:16}))});
    P({type:"text",text:"Dica: selecione um post-it de “Próximos passos” e use “Post-it → tarefa”.",c:"ink",fs:15,x:cx0-550,y:cy0+330,w:900,h:22})}
  return o}
const TPLS=[["brainstorm","💡 Brainstorm"],["funil","🔻 Funil de afiliado"],["nichos","🗺️ Mapa de nichos"],["retro","🔁 Retrospectiva da semana"]];
function template(k){const [x,y]=toW(S.cw/2,S.ch/2);snap();const os=tplObjs(k,Math.round(x),Math.round(y));let z=maxZ();os.forEach(o=>{o.z=++z;OB()[o.id]=o});commit();fitTo(boundsOf(os),1);select(os.filter(o=>o.type==="frame").map(o=>o.id));return os}

/* ---------- PNG ---------- */
function png(){return new Promise(res=>{const all=Object.values(OB()),b=boundsOf(all);if(!b)return res(null);const pad=40,sc=Math.min(2,8000/Math.max(b.w+pad*2,b.h+pad*2));
  const c=document.createElement("canvas");c.width=Math.ceil((b.w+pad*2)*sc);c.height=Math.ceil((b.h+pad*2)*sc);const g=c.getContext("2d");g.fillStyle=TH.bgx;g.fillRect(0,0,c.width,c.height);
  g.setTransform(sc,0,0,sc,(pad-b.x)*sc,(pad-b.y)*sc);ordered().forEach(o=>drawObj(g,o));c.toBlob(bl=>res(bl),"image/png")})}
async function exportPng(){const bl=await png();if(!bl)return toast("O quadro está vazio");
  let dl=null;try{dl=window.claude&&claude.use?await claude.use("downloads"):null}catch(_){}
  if(dl){try{await dl.save({filename:"quadro-afiliado-ml.png",data:bl});return}catch(err){if(err&&err.code==="declined")return;}}
  const url=URL.createObjectURL(bl);openSheet(`<h3>Imagem do quadro</h3><p>Toque e segure (celular) ou clique com o botão direito (PC) para salvar.</p><img src="${url}" alt="Quadro exportado" style="width:100%;border-radius:12px;border:2px solid var(--line)"><button class="b3" id="pngOk" style="margin-top:12px">Fechar</button>`);$("pngOk").onclick=closeSheet}

/* ---------- interface ---------- */
function setTool(t){S.tool=t;if(t!=="select"&&S.ed)endEdit();V.querySelectorAll("[data-tool]").forEach(b=>{const on=b.dataset.tool===t;b.classList.toggle("on",on);b.setAttribute("aria-pressed",on)});if(cv)cv.style.cursor=t==="hand"?"grab":t==="select"?"default":"crosshair"}
function updProps(){const p=$("qProps");if(!p)return;const sel=selObjs();p.hidden=!sel.length;if(!sel.length)return;
  const hasSticky=sel.some(o=>o.type==="sticky"||(o.text&&o.type!=="link")),colorable=sel.some(o=>o.type!=="link"),multi=sel.filter(o=>o.type!=="arrow").length>1,grouped=sel.some(o=>o.g),single=sel.length===1?sel[0]:null;
  p.innerHTML=`${colorable?`<div class="qcol" role="group" aria-label="Cor">${PALK.map(k=>`<button data-c="${k}" style="--cc:${PAL[k][0]};--cb:${PAL[k][1]}" aria-label="Cor ${k}" title="${k}"></button>`).join("")}<button data-c="ink" class="ink" aria-label="Cor do texto padrão" title="padrão"></button></div>`:""}
    ${sel.some(o=>"text" in o)?`<button data-qa="fs-" title="Texto menor" aria-label="Texto menor">A−</button><button data-qa="fs+" title="Texto maior" aria-label="Texto maior">A+</button>`:""}
    ${multi?`<button data-qa="align" title="Alinhar" aria-label="Alinhar">⇤ Alinhar</button>`:""}
    ${multi&&!grouped?`<button data-qa="group" title="Agrupar (Ctrl+G)">⧉ Agrupar</button>`:""}${grouped?`<button data-qa="ungroup" title="Desagrupar (Ctrl+Shift+G)">⧉ Desagrupar</button>`:""}
    <button data-qa="front" title="Trazer para frente" aria-label="Trazer para frente">⬆</button><button data-qa="back" title="Enviar para trás" aria-label="Enviar para trás">⬇</button>
    ${hasSticky?`<button data-qa="totask" class="hl" title="Criar tarefa no Kanban">📋 Post-it → tarefa</button>`:""}
    ${single&&single.type==="link"?`<button data-qa="open" class="hl">↗ Abrir</button>`:""}
    <button data-qa="dup" title="Duplicar (Ctrl+D)" aria-label="Duplicar">⧉</button><button data-qa="del" title="Apagar (Delete)" aria-label="Apagar">🗑</button>`}
function updList(){const l=$("qList");if(!l)return;l.innerHTML=Object.values(OB()).slice(0,200).map(o=>{const n={sticky:"Post-it",text:"Texto",rect:"Retângulo",ellipse:"Círculo",diamond:"Losango",frame:"Seção",pen:"Desenho",arrow:"Seta",link:"Cartão"}[o.type];
  const t=o.type==="link"?((WS.linkInfo(o.ref)||{}).label||""):o.type==="frame"?o.title:o.text||"";return `<li>${n}${t?": "+esc(t):""}</li>`}).join("")}
function build(){S.built=true;
  V.innerHTML=`<div class="qwrap" id="qWrap">
   <canvas id="qc" tabindex="0" role="application" aria-label="Quadro infinito. Atalhos: V selecionar, H mão, S post-it, T texto, R retângulo, O círculo, D losango, A seta, P caneta, F seção, N novo post-it." aria-describedby="qList"></canvas>
   <textarea id="qEd" class="qed" hidden aria-label="Editar texto"></textarea>
   <div class="qtop"><div class="qgrp"><button data-qa="undo" title="Desfazer (Ctrl+Z)" aria-label="Desfazer">↶</button><button data-qa="redo" title="Refazer (Ctrl+Shift+Z)" aria-label="Refazer">↷</button></div>
    <div class="qgrp"><button data-qa="zout" aria-label="Diminuir zoom" title="Diminuir zoom (−)">−</button><button data-qa="z100" id="qZ" title="Zoom 100% (0)">100%</button><button data-qa="zin" aria-label="Aumentar zoom" title="Aumentar zoom (+)">+</button><button data-qa="fit" title="Ver tudo (Shift+1)" aria-label="Ver tudo">⤢</button></div>
    <div class="qgrp"><button data-qa="tpl" aria-haspopup="menu">Modelos</button><button data-qa="png" title="Exportar imagem PNG">PNG</button><button data-qa="help" title="Atalhos" aria-label="Atalhos do quadro">?</button></div></div>
   <div class="qprops" id="qProps" hidden></div>
   <div class="qtools" role="toolbar" aria-label="Ferramentas">${TOOLS.map(t=>`<button data-tool="${t[0]}" title="${t[2]} (${t[3]})" aria-label="${t[2]}" aria-pressed="false">${t[1]}<small>${t[3]}</small></button>`).join("")}</div>
   <canvas id="qmini" aria-label="Minimapa: toque para navegar"></canvas>
   <ul class="sr" id="qList"></ul></div>`;
  cv=$("qc");cx=cv.getContext("2d");mini=$("qmini");mx=mini.getContext("2d");ed=$("qEd");const d=devicePixelRatio||1;mini.width=180*d;mini.height=120*d;
  cv.addEventListener("pointerdown",onDown);cv.addEventListener("pointermove",onMove);cv.addEventListener("pointerup",onUp);cv.addEventListener("pointercancel",e=>{S.ptrs.delete(e.pointerId);if(S.op&&S.op.type!=="pinch"){const op=S.op;S.op=null;if(op.moved||op.snapd)commit();else req()}else if(S.ptrs.size<2)S.op=null});
  cv.addEventListener("wheel",onWheel,{passive:false});cv.addEventListener("contextmenu",e=>e.preventDefault());
  ed.addEventListener("input",()=>{const o=OB()[S.ed];if(!o)return;if(o.type==="frame")o.title=ed.value;else{o.text=ed.value;if(o.type==="text"){o.h=textHeight(o);posEditor()}}req()});
  ed.addEventListener("blur",()=>setTimeout(()=>{if(document.activeElement!==ed)endEdit()},0));
  const mg=e=>{const r=mini.getBoundingClientRect(),g=miniGeom(),k=180/(r.width||180),wx=((e.clientX-r.left)*k-g.ox)/g.s,wy=((e.clientY-r.top)*k-g.oy)/g.s,v=view();v.ox=S.cw/2-wx*v.z;v.oy=S.ch/2-wy*v.z;saveView();req()};
  mini.addEventListener("pointerdown",e=>{mini.setPointerCapture(e.pointerId);mg(e);mini.onpointermove=mg});mini.addEventListener("pointerup",()=>{mini.onpointermove=null});
  V.querySelector(".qtools").onclick=e=>{const b=e.target.closest("[data-tool]");if(b)setTool(b.dataset.tool)};
  V.addEventListener("click",e=>{const b=e.target.closest("[data-qa],[data-c]");if(!b||!V.contains(b))return;if(b.dataset.c)return color(b.dataset.c);act(b.dataset.qa,b)});
  new ResizeObserver(resize).observe($("qWrap"));readTheme();resize();setTool(S.tool);updList();
  if(!UI.bview){UI.bview={ox:S.cw/2,oy:S.ch/2,z:1};if(Object.keys(OB()).length)fit()}}
function act(k,b){if(k==="undo")undo();else if(k==="redo")redo();else if(k==="zin")zoomAt(S.cw/2,S.ch/2,1.2);else if(k==="zout")zoomAt(S.cw/2,S.ch/2,1/1.2);else if(k==="z100")zoomAt(S.cw/2,S.ch/2,1/view().z);else if(k==="fit")fit();
  else if(k==="tpl")WS.pop(b,TPLS.map(t=>({l:t[1],v:t[0]})),it=>template(it.v));else if(k==="png")exportPng();else if(k==="help")help();
  else if(k==="fs-")fsz(-2);else if(k==="fs+")fsz(2);else if(k==="group")group();else if(k==="ungroup")ungroup();else if(k==="front")order(true);else if(k==="back")order(false);
  else if(k==="totask")stickyToTask();else if(k==="dup")dup();else if(k==="del")del();else if(k==="open"){const o=selObjs()[0];if(o)openObj(o.id)}
  else if(k==="align")WS.pop(b,[["l","⇤ Esquerda"],["c","↔ Centro"],["r","⇥ Direita"],["t","⤒ Topo"],["m","↕ Meio"],["b","⤓ Base"]].map(a=>({l:a[1],v:a[0]})),it=>align(it.v))}
function help(){openSheet(`<h3>Atalhos do quadro</h3><div class="keys">${[["V","Selecionar"],["H ou Espaço","Mão (arrastar a tela)"],["S","Post-it"],["T","Texto"],["R / O / D","Retângulo / círculo / losango"],["A","Seta que gruda"],["P","Caneta"],["F","Seção"],["N","Novo post-it no centro"],["Clique duplo","Editar texto · abrir cartão · criar post-it"],["Shift + clique","Somar à seleção"],["Arrastar no vazio","Laço (seleção múltipla)"],["Ctrl Z / Ctrl Shift Z","Desfazer / refazer"],["Ctrl C / V / D","Copiar / colar / duplicar"],["Ctrl G / Ctrl Shift G","Agrupar / desagrupar"],["Delete","Apagar"],["Setas","Mover 1px (Shift: 10px)"],["Roda do mouse / pinça","Zoom"],["Dois dedos","Arrastar a tela no celular"]].map(k=>`<div><kbd>${k[0]}</kbd><span>${k[1]}</span></div>`).join("")}</div><button class="b3" id="hOk" style="margin-top:14px">Fechar</button>`);$("hOk").onclick=closeSheet}
function resize(){if(!cv)return;{const tb=$("tabbar");if(tb)document.documentElement.style.setProperty("--tabh",tb.offsetHeight+"px")}const r=$("qWrap").getBoundingClientRect(),d=devicePixelRatio||1;if(!r.width)return;S.cw=r.width;S.ch=r.height;cv.width=Math.round(r.width*d);cv.height=Math.round(r.height*d);cv.style.width=r.width+"px";cv.style.height=r.height+"px";S.dirty=false;draw();posEditor()}
function renderBoard(){if(!S.built)build();else{resize()}
  if(S.focus){const o=OB()[S.focus];S.focus=null;if(o){select([o.id]);centerOn(o)}}updProps();req()}
WS.views.quadro=renderBoard;
["task.updated","task.moved","task.deleted","note.updated","note.deleted","data.remote","lesson.done","mission.done"].forEach(ev=>WS.listen(ev,p=>{if(ev==="data.remote"){S.sel=new Set([...S.sel].filter(id=>OB()[id]));updList()}if(S.built)req()}));
WS.board={select:ids=>select(ids),selectAll:()=>select(Object.keys(OB())),align,template,fit,openObj,stickyToTask,lassoSelect,png,newAtCenter,undo,redo,setTool};
})();

/* ==========================================================================
   v10 · FASE 5 — acabamento: atalhos globais, ajuda e acessibilidade
   ========================================================================== */
(function(){
"use strict";
const WS=window.WS;
const busy=()=>$("sheet").classList.contains("on")||$("lesson").classList.contains("on")||!state.char.done;
function help(){const v=curView();
  const G=[["N","Novo item: tarefa (Kanban), nota (Estudo), post-it (Quadro)"],["?","Esta ajuda"],["Esc","Fechar janela"]];
  const K=[["Enter","Abrir tarefa focada"],["Alt ← / →","Mover tarefa de coluna"],["Clique duplo no título","Renomear"],["Segurar e arrastar (celular)","Mover cartão"]];
  const B=[["V / H / S","Selecionar / mão / post-it"],["T R O D","Texto, retângulo, círculo, losango"],["A / P / F","Seta / caneta / seção"],["Ctrl Z · Ctrl Shift Z","Desfazer · refazer"],["Ctrl C · V · D · G","Copiar, colar, duplicar, agrupar"],["Espaço + arrastar","Mover a tela"]];
  const row=k=>`<div><kbd>${k[0]}</kbd><span>${k[1]}</span></div>`;
  openSheet(`<h3>Atalhos de teclado</h3><div class="lbl">Em todo lugar</div><div class="keys">${G.map(row).join("")}</div>
   <div class="lbl">Kanban</div><div class="keys">${K.map(row).join("")}</div><div class="lbl">Quadro</div><div class="keys">${B.map(row).join("")}</div>
   <button class="b3" id="kbOk" style="margin-top:14px">Fechar</button>`);$("kbOk").onclick=closeSheet;
  void v}
WS.help=help;
/* ao fechar a janela, o foco sai dela (senão os atalhos seguintes iam para um campo escondido) */
const _cs=closeSheet;closeSheet=function(){const a=document.activeElement;if(a&&$("sheet").contains(a))a.blur();_cs()};
addEventListener("keydown",e=>{
  if(e.key==="Escape"&&$("sheet").classList.contains("on")&&!e.defaultPrevented){closeSheet();return}
  if(e.ctrlKey||e.metaKey||e.altKey||busy())return;const t=e.target;if(t&&t.matches&&t.matches("input,textarea,select,[contenteditable]"))return;
  const v=curView();
  if(e.key==="?"){e.preventDefault();return help()}
  if(e.key==="n"||e.key==="N"){if(v==="kanban"){e.preventDefault();WS.newTask()}else if(v==="estudo"){e.preventDefault();WS.newNote()}}
});
/* página ativa anunciada para leitor de tela */
const _r=render;render=function(){_r.apply(this,arguments);const v=curView();
  document.querySelectorAll(".tab[data-go],.rnav[data-go]").forEach(b=>{if(b.dataset.go===v)b.setAttribute("aria-current","page");else b.removeAttribute("aria-current")})};
document.querySelectorAll(".tabbar,.rnavs").forEach(n=>n.setAttribute("aria-label","Guias"));
})();


