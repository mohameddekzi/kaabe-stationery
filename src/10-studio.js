<style>
.studio{position:relative;display:grid;grid-template-columns:290px minmax(0,1fr) 300px;grid-template-rows:auto minmax(0,1fr);height:calc(100vh - 150px);min-height:580px;background:#e8eef8}
.stb{grid-column:1/-1;display:flex;align-items:center;gap:6px;padding:8px 12px;background:#fff;border-bottom:1px solid var(--line);flex-wrap:wrap}
.stb .nm{max-width:210px;min-height:36px;font-weight:700}
.tb{min-width:36px;height:36px;border-radius:8px;border:1px solid var(--line);background:#fff;font-weight:700;color:var(--g);padding:0 9px;font-size:13px;display:inline-grid;place-items:center}
.tb.on{background:#e6efff;border-color:#9cc3f5}.tb[disabled]{opacity:.35;cursor:not-allowed}
.grp{display:inline-flex;gap:4px;align-items:center}.zv{font-size:12.5px;min-width:46px;text-align:center;font-variant-numeric:tabular-nums}
.sv{font-size:12px;color:var(--mut);white-space:nowrap}
.sl,.sr{background:#fff;overflow:auto}.sl{border-right:1px solid var(--line)}.sr{border-left:1px solid var(--line)}
.tabs{display:flex;border-bottom:1px solid var(--line);position:sticky;top:0;background:#fff;z-index:1}
.tabs button{flex:1;padding:10px 2px;font-size:12.5px;font-weight:700;color:var(--mut);border-bottom:2px solid transparent;min-height:44px}
.tabs button.on{color:var(--g);border-bottom-color:var(--g)}
.pp{padding:12px 14px 20px}.pp h4{font-size:14px;margin:14px 0 6px}.pp h4:first-child{margin-top:0}
.pp .lbl{margin-top:10px}.pp .input,.pp .select{min-height:38px;font-size:14px}
.stage{position:relative;overflow:auto;display:grid;place-items:center;padding:24px;touch-action:none;user-select:none;-webkit-user-select:none}
#cw svg{display:block;filter:drop-shadow(0 8px 22px #0b2a6b26)}
.cmpbox{position:absolute;top:12px;right:12px;width:min(200px,40%);background:#fff;border:1px solid var(--line);border-radius:10px;padding:8px;box-shadow:0 6px 20px #0002;font-size:12px}
.cmpbox svg{width:100%;height:auto;display:block;margin-top:6px}
.lrow{display:flex;align-items:center;gap:2px;border-radius:8px;padding-right:2px}.lrow.on{background:#e6efff}
.lsel{flex:1;text-align:left;padding:7px 8px;font-size:13.5px;display:flex;gap:8px;align-items:center;min-height:38px;overflow:hidden;white-space:nowrap;text-overflow:ellipsis}
.lsel .lt{width:22px;height:22px;border-radius:5px;background:#eef3fb;display:grid;place-items:center;font-size:11px;font-weight:800;color:var(--g);flex:none}
.lrow>button:not(.lsel){width:32px;height:32px;display:grid;place-items:center;color:#56657e;border-radius:6px}.lrow>button:not(.lsel):hover{background:#fff}
.ico{width:16px;height:16px}
.addg{display:grid;grid-template-columns:1fr 1fr;gap:8px}
.addg button{border:1px solid var(--line);border-radius:10px;padding:9px 10px;text-align:left;background:#f7f9fd;min-height:52px;font-size:13px;font-weight:600}
.addg button small{display:block;font-weight:500;color:var(--mut);font-size:11.5px}.addg button:hover{border-color:#9cc3f5}
.bchip{display:inline-flex;align-items:center;gap:5px;font-size:12px;font-weight:700;padding:4px 8px;border-radius:7px;background:#e6edfc;color:#1d4ed8;margin:2px 4px 2px 0}
.bchip.off{background:#fbf0dc;color:var(--warn)}
.swr{display:flex;gap:6px;flex-wrap:wrap;margin-top:6px}.swr button{width:30px;height:30px;border-radius:8px;border:2px solid #fff;box-shadow:0 0 0 1px #c9d4e4}
.swr button.on{box-shadow:0 0 0 2px var(--blue)}
.g2{display:grid;grid-template-columns:1fr 1fr;gap:0 8px}
.pf{list-style:none;padding:0;margin:0;font-size:13px}.pf li{display:grid;grid-template-columns:12px 1fr;gap:8px;padding:7px 0;border-bottom:1px solid var(--line);align-items:start}
.pf i{width:10px;height:10px;border-radius:50%;margin-top:5px;background:#94a0b3}.pf .e i{background:var(--err)}.pf .w i{background:#d08a1c}.pf .ok i{background:var(--ok)}
.mbar{display:none}
.sheet{position:absolute;left:0;right:0;bottom:58px;max-height:64%;overflow:auto;background:#fff;border-radius:16px 16px 0 0;box-shadow:0 -10px 30px #0b2a6b33;z-index:6}
.sheet .sh-h{display:flex;justify-content:space-between;align-items:center;padding:8px 10px 0 14px;position:sticky;top:0;background:#fff;z-index:2}
.m .studio{grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr) auto;height:calc(100dvh - 260px);min-height:430px}
.frame .studio{height:640px}
.m .sl,.m .sr,.m .hide-m{display:none}
.m .mbar{display:flex;overflow-x:auto;gap:2px;padding:4px;background:#fff;border-top:1px solid var(--line)}
.mbar button{flex:none;display:flex;flex-direction:column;align-items:center;gap:2px;font-size:11px;font-weight:700;color:var(--g);padding:5px 8px;min-width:58px;min-height:48px;border-radius:8px}
.mbar button.on{background:#e6efff}
.m .stage{padding:12px}
.m .stb{padding:6px 8px}.m .stb .nm{max-width:130px}
</style>
/*SCRIPT*/
/* ===== Kaabe Studio — layered SVG editor ===== */
const ST={d:null,sel:null,zoom:1,fitZ:1,guides:true,hist:[],fut:[],base:'',left:'tpl',right:'props',cmp:false,sheet:null,drag:null,snap:null,pinch:null,fitNext:true};
const IC={eye:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/></svg>',eyeoff:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 3l18 18M10.6 5.1A10 10 0 0112 5c6 0 10 7 10 7a17 17 0 01-3.2 3.9M6.6 6.6C3.7 8.4 2 12 2 12s4 7 10 7c1.6 0 3-.4 4.3-1"/></svg>',lock:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 018 0v4"/></svg>',unlock:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 017.5-2"/></svg>',link:'<svg class="ico" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 14a5 5 0 007 0l3-3a5 5 0 00-7-7l-1 1M14 10a5 5 0 00-7 0l-3 3a5 5 0 007 7l1-1"/></svg>'};
const TYPEL={rect:'▭',ellipse:'◯',poly:'◢',text:'T',logo:'L',image:'▣',lines:'≡'};
function openStudio(id){const d=design(id);if(!d)return;ST.d=d;ST.sel=null;ST.hist=[];ST.fut=[];ST.base=JSON.stringify(d.layers);ST.cmp=false;ST.sheet=null;ST.fitNext=true;go('studio')}
const selL=()=>ST.sel?ST.d.layers.find(l=>l.id===ST.sel)||null:null;
const lyr=id=>ST.d.layers.find(l=>l.id===id);
const masterL=id=>TPL[ST.d.tpl].layers.find(l=>l.id===id);
const r1=v=>Math.round(v*10)/10;
ROUTES.studio=()=>{const u=me();if(ST.d&&(!u||ST.d.uid!==u.id||!design(ST.d.id)))ST.d=null;
 if(!ST.d){const k=viewKit();return `<section class="band"><div class="sh"><div><h2>${t('nav.studio')}</h2><p>Pick a product to open its master template. Your Brand Kit is applied automatically; the master is never modified.</p></div>${u?'':`<button class="btn p" data-act="go" data-arg="signin">${t('signin')}</button>`}</div>
 <div class="grid" style="grid-template-columns:repeat(auto-fill,minmax(200px,1fr))">${DB.products.filter(p=>p.published).map(p=>`<button class="tf" data-act="customize" data-arg="${p.id}"><div class="flat">${flatSVG(masterDesign(p.tpl),k,{printOnly:true})}</div><b>${esc(p.name)}</b><span class="tiny muted">${esc(TPL[p.tpl].name)} · v${TPL[p.tpl].v}</span></button>`).join('')}</div>
 ${u?`<h3 style="margin:24px 0 10px">${t('mydesigns')}</h3>${designGrid(myDesigns())}`:''}</section>`}
 const d=ST.d,tp=TPL[d.tpl];
 return `<div class="studio" id="studio"><div class="stb"><button class="tb" data-act="stBack" aria-label="All designs">←</button><input class="input nm" value="${esc(d.name)}" data-in="stName" aria-label="Design name">
 <span class="grp"><button class="tb" id="bUndo" data-act="undo" title="Undo (Ctrl+Z)" aria-label="Undo">↶</button><button class="tb" id="bRedo" data-act="redo" title="Redo (Ctrl+Shift+Z)" aria-label="Redo">↷</button></span>
 <span class="grp"><button class="tb" data-act="zoom" data-arg="-1" aria-label="Zoom out">−</button><span class="zv" id="zv">100%</span><button class="tb" data-act="zoom" data-arg="1" aria-label="Zoom in">+</button><button class="tb hide-m" data-act="fit">Fit</button></span>
 <button class="tb hide-m ${ST.guides?'on':''}" data-act="guides" title="Bleed, trim and safe-area guides">Guides</button><button class="tb hide-m ${ST.cmp?'on':''}" data-act="cmp" title="Show the locked master template">Master</button>
 <span class="sv hide-m" id="sv">Auto-saved ${fmtT(d.updated)}</span>
 <span class="grp" style="margin-left:auto"><button class="btn o sm" data-act="stPreview">${t('preview')}</button><button class="btn o sm hide-m" data-act="saveVer">${t('save')}</button><button class="btn o sm hide-m" data-act="exportM">${t('export')}</button><button class="btn p sm" data-act="stCart">${t('addcart')}</button></span></div>
 <aside class="sl"><div class="tabs">${[['tpl','Products'],['brand','Brand'],['text','Text'],['el','Shapes'],['up','Uploads']].map(([k,l])=>`<button class="${ST.left===k?'on':''}" data-act="lt" data-arg="${k}">${l}</button>`).join('')}</div><div id="slBody">${leftPanel(ST.left)}</div></aside>
 <section class="stage" id="stage" aria-label="Design canvas"><div id="cw"></div>${ST.cmp?`<div class="cmpbox"><b>Master ${esc(tp.name)} v${tp.v}</b> · locked${flatSVG(masterDesign(d.tpl),NEUTRAL,{printOnly:true})}</div>`:''}</section>
 <aside class="sr"><div class="tabs">${[['props','Properties'],['layers','Layers'],['print','Print']].map(([k,l])=>`<button class="${ST.right===k?'on':''}" data-act="rt" data-arg="${k}">${l}</button>`).join('')}</div><div id="srBody">${rightPanel(ST.right)}</div></aside>
 <nav class="mbar" aria-label="Studio tools">${[['l:tpl','▦','Products'],['l:brand','✦','Brand'],['l:text','T','Text'],['l:el','◢','Shapes'],['l:up','↑','Upload'],['r:props','✎','Edit'],['r:layers','≡','Layers'],['r:print','⎙','Print']].map(([k,i,l])=>`<button class="${ST.sheet===k?'on':''}" data-act="sheet" data-arg="${k}"><b style="font-size:17px">${i}</b>${l}</button>`).join('')}</nav>
 <div class="sheet" id="sheet" ${ST.sheet?'':'hidden'}>${sheetHTML()}</div></div>`};
function sheetHTML(){if(!ST.sheet)return '';const [s,k]=ST.sheet.split(':');return `<div class="sh-h"><b>${{tpl:'Products',brand:'Brand',text:'Text',el:'Shapes',up:'Uploads',props:'Edit',layers:'Layers',print:'Print & export'}[k]}</b><button class="x" data-act="sheet" data-arg="" aria-label="Close panel">×</button></div>${s==='l'?leftPanel(k):rightPanel(k)}`}
MOUNT.studio=()=>{if(!ST.d)return;if(ST.fitNext){fitZoom();ST.fitNext=false}drawCanvas();bindStage();updUndo()};
function refreshPanels(){if(!ST.d||!$('#studio'))return;const a=$('#slBody'),b=$('#srBody'),s=$('#sheet');if(a)a.innerHTML=leftPanel(ST.left);if(b)b.innerHTML=rightPanel(ST.right);if(s){s.hidden=!ST.sheet;s.innerHTML=sheetHTML()}updUndo()}
function updUndo(){const u=$('#bUndo'),r=$('#bRedo');if(u)u.disabled=!ST.hist.length;if(r)r.disabled=!ST.fut.length}
ACT.lt=k=>{ST.left=k;render()};ACT.rt=k=>{ST.right=k;render()};
ACT.sheet=k=>{ST.sheet=k&&ST.sheet!==k?k:null;$$('.mbar button').forEach(b=>b.classList.toggle('on',b.dataset.arg===ST.sheet));const s=$('#sheet');s.hidden=!ST.sheet;s.innerHTML=sheetHTML()};
ACT.stBack=()=>{ST.d=null;render()};
IN.stName=el=>{ST.d.name=el.value.slice(0,80);ST.d.updated=now();persist()};

/* canvas */
function fitZoom(){const st=$('#stage');if(!st||!ST.d)return;const tp=TPL[ST.d.tpl],pad=(tp.bleedU||0)+8;const W=st.clientWidth-40,H=st.clientHeight-40;ST.fitZ=Math.max(.05,Math.min(W/(tp.w+2*pad),H/(tp.h+2*pad)));ST.zoom=ST.fitZ}
function setZoom(z){ST.zoom=Math.max(ST.fitZ*.25,Math.min(ST.fitZ*6,z));drawCanvas()}
ACT.zoom=v=>setZoom(ST.zoom*(+v>0?1.2:1/1.2));ACT.fit=()=>{fitZoom();drawCanvas()};
ACT.guides=()=>{ST.guides=!ST.guides;render()};ACT.cmp=()=>{ST.cmp=!ST.cmp;render()};
function drawCanvas(){const cw=$('#cw');if(!cw||!ST.d)return;const d=ST.d,tp=TPL[d.tpl],k=kitOf(d),b=tp.bleedU||0,pad=b+8,z=ST.zoom;
 const bg=d.layers.find(l=>l.role==='bg');const bgc=bg&&!bg.hidden?paint(rl(bg,k).fill):'#ffffff';
 let g='';const sw=1.2/z;
 if(ST.guides){g+=`<rect x="${-b}" y="${-b}" width="${tp.w+2*b}" height="${tp.h+2*b}" fill="none" stroke="#e5484d" stroke-width="${sw}" stroke-dasharray="${5/z} ${4/z}" pointer-events="none"/><rect x="0" y="0" width="${tp.w}" height="${tp.h}" fill="none" stroke="#17213a" stroke-opacity=".5" stroke-width="${sw}" pointer-events="none"/><rect x="${tp.safeU}" y="${tp.safeU}" width="${tp.w-2*tp.safeU}" height="${tp.h-2*tp.safeU}" fill="none" stroke="#2f9e64" stroke-width="${sw}" stroke-dasharray="${3/z} ${3/z}" pointer-events="none"/>`}
 if(ST.snap)ST.snap.forEach(([o,v])=>{g+=o==='v'?`<line x1="${v}" y1="${-pad}" x2="${v}" y2="${tp.h+pad}" stroke="#d6336c" stroke-width="${sw}" pointer-events="none"/>`:`<line x1="${-pad}" y1="${v}" x2="${tp.w+pad}" y2="${v}" stroke="#d6336c" stroke-width="${sw}" pointer-events="none"/>`});
 const L=selL();if(L&&!L.hidden){const cx=L.x+L.w/2,cy=L.y+L.h/2,hs=12/z,rt=`rotate(${L.r||0} ${cx} ${cy})`;
  g+=`<g transform="${rt}"><rect x="${L.x}" y="${L.y}" width="${L.w}" height="${L.h}" fill="none" stroke="#2563eb" stroke-width="${sw*1.4}" pointer-events="none"/>`;
  if(!L.locked)g+=`<line x1="${cx}" y1="${L.y}" x2="${cx}" y2="${L.y-26/z}" stroke="#2563eb" stroke-width="${sw}" pointer-events="none"/><circle data-h="rot" cx="${cx}" cy="${L.y-26/z}" r="${hs/1.7}" fill="#fff" stroke="#2563eb" stroke-width="${sw*1.4}" style="cursor:grab"/><rect data-h="se" x="${L.x+L.w-hs/2}" y="${L.y+L.h-hs/2}" width="${hs}" height="${hs}" rx="${2/z}" fill="#fff" stroke="#2563eb" stroke-width="${sw*1.4}" style="cursor:nwse-resize"/>`;
  else g+=`<rect x="${L.x}" y="${L.y-20/z}" width="${58/z}" height="${18/z}" rx="${3/z}" fill="#2563eb" pointer-events="none"/><text x="${L.x+6/z}" y="${L.y-11/z}" dominant-baseline="central" font-size="${11/z}" font-family="Inter,sans-serif" font-weight="700" fill="#fff" pointer-events="none">Locked</text>`;
  g+='</g>'}
 cw.innerHTML=`<svg id="cv" xmlns="http://www.w3.org/2000/svg" width="${(tp.w+2*pad)*z}" height="${(tp.h+2*pad)*z}" viewBox="${-pad} ${-pad} ${tp.w+2*pad} ${tp.h+2*pad}"><rect x="${-b}" y="${-b}" width="${tp.w+2*b}" height="${tp.h+2*b}" fill="${bgc==='none'?'#fff':bgc}" opacity="${b?.55:1}"/><rect x="0" y="0" width="${tp.w}" height="${tp.h}" fill="#fff"/>${artInner(d,k,{ids:true,edit:true})}${g}</svg>`;
 const zv=$('#zv');if(zv)zv.textContent=Math.round(z/ST.fitZ*100)+'%'}
const PTRS=new Map();
function svgPt(e){const s=$('#cv');const p=new DOMPoint(e.clientX,e.clientY).matrixTransform(s.getScreenCTM().inverse());return {x:p.x,y:p.y}}
function bindStage(){const st=$('#stage');if(!st)return;st.addEventListener('pointerdown',onDown);st.addEventListener('pointermove',onMove);st.addEventListener('pointerup',onUp);st.addEventListener('pointercancel',onUp);st.addEventListener('wheel',e=>{if(e.ctrlKey||e.metaKey){e.preventDefault();setZoom(ST.zoom*(e.deltaY<0?1.1:1/1.1))}},{passive:false})}
function onDown(e){if(!$('#cv')||e.target.closest('.cmpbox'))return;PTRS.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(PTRS.size===2){ST.drag=null;const [a,b]=[...PTRS.values()];ST.pinch={d:Math.hypot(a.x-b.x,a.y-b.y)||1,z:ST.zoom};return}
 const h=e.target.closest('[data-h]'),g=e.target.closest('[data-id]'),pt=svgPt(e);
 if(h&&selL()){const L=selL();ST.drag={mode:h.dataset.h,id:L.id,p0:pt,o:{x:L.x,y:L.y,w:L.w,h:L.h,size:L.size,r:L.r||0},moved:false}}
 else if(g){const id=g.dataset.id,L=lyr(id);if(ST.sel!==id){ST.sel=id;refreshPanels()}if(!L.locked)ST.drag={mode:'move',id,p0:pt,o:{x:L.x,y:L.y},moved:false};drawCanvas()}
 else{if(ST.sel){ST.sel=null;refreshPanels();drawCanvas()}return}
 try{$('#stage').setPointerCapture(e.pointerId)}catch(_){}e.preventDefault()}
function onMove(e){if(PTRS.has(e.pointerId))PTRS.set(e.pointerId,{x:e.clientX,y:e.clientY});
 if(ST.pinch&&PTRS.size===2){const [a,b]=[...PTRS.values()];setZoom(ST.pinch.z*Math.hypot(a.x-b.x,a.y-b.y)/ST.pinch.d);return}
 const D=ST.drag;if(!D)return;const pt=svgPt(e),dx=pt.x-D.p0.x,dy=pt.y-D.p0.y;if(!D.moved&&Math.hypot(dx,dy)<3/ST.zoom)return;D.moved=true;const L=lyr(D.id),tp=TPL[ST.d.tpl];
 if(D.mode==='move'){let nx=D.o.x+dx,ny=D.o.y+dy;const th=7/ST.zoom,s=tp.safeU;ST.snap=[];
  const tryX=(edge,target)=>{if(Math.abs(edge-target)<th){nx+=target-edge;ST.snap.push(['v',target]);return true}};const tryY=(edge,target)=>{if(Math.abs(edge-target)<th){ny+=target-edge;ST.snap.push(['h',target]);return true}};
  tryX(nx+L.w/2,tp.w/2)||tryX(nx,s)||tryX(nx+L.w,tp.w-s);tryY(ny+L.h/2,tp.h/2)||tryY(ny,s)||tryY(ny+L.h,tp.h-s);
  L.x=r1(nx);L.y=r1(ny)}
 else if(D.mode==='se'){if(['logo','image','text'].includes(L.type)){const f=Math.max(.05,Math.max((D.o.w+dx)/D.o.w,(D.o.h+dy)/D.o.h));L.w=r1(D.o.w*f);L.h=r1(D.o.h*f);if(L.type==='text')L.size=r1(Math.max(4,D.o.size*f))}else{L.w=r1(Math.max(4,D.o.w+dx));L.h=r1(Math.max(4,D.o.h+dy))}}
 else if(D.mode==='rot'){const cx=L.x+L.w/2,cy=L.y+L.h/2;let a=Math.atan2(pt.y-cy,pt.x-cx)*180/Math.PI+90;a=e.shiftKey?Math.round(a/15)*15:(Math.abs(a-Math.round(a/90)*90)<4?Math.round(a/90)*90:a);a=((a%360)+540)%360-180;L.r=Math.round(a)}
 drawCanvas()}
function onUp(e){PTRS.delete(e.pointerId);if(PTRS.size<2)ST.pinch=null;const D=ST.drag;ST.drag=null;ST.snap=null;if(D&&D.moved){commit();refreshPanels()}if(D)drawCanvas()}
function commit(){const s=JSON.stringify(ST.d.layers);if(s===ST.base)return;ST.hist.push(ST.base);if(ST.hist.length>100)ST.hist.shift();ST.fut=[];ST.base=s;touchD()}
function touchD(){ST.d.updated=now();persist();const sv=$('#sv');if(sv)sv.textContent='Auto-saved '+new Date().toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit'});updUndo()}
ACT.undo=()=>{if(!ST.hist.length)return;ST.fut.push(ST.base);ST.base=ST.hist.pop();ST.d.layers=JSON.parse(ST.base);if(ST.sel&&!lyr(ST.sel))ST.sel=null;touchD();drawCanvas();refreshPanels()};
ACT.redo=()=>{if(!ST.fut.length)return;ST.hist.push(ST.base);ST.base=ST.fut.pop();ST.d.layers=JSON.parse(ST.base);if(ST.sel&&!lyr(ST.sel))ST.sel=null;touchD();drawCanvas();refreshPanels()};
const apply=(fn,panels=true)=>{const L=selL();if(!L)return;fn(L);commit();drawCanvas();if(panels)refreshPanels()};

/* left panels */
function leftPanel(k){const d=ST.d,kit=kitOf(d),tp=TPL[d.tpl];
 if(k==='tpl')return `<div class="pp"><p class="tiny muted" style="margin-top:0">Open another product. Each opens as its own design.</p><div class="addg">${DB.products.filter(p=>p.published).map(p=>`<button data-act="customize" data-arg="${p.id}" style="${p.id===d.pid?'border-color:var(--g);background:#e6efff':''}"><span class="mock" style="display:block;margin-bottom:6px">${mockFor(p,kit)}</span>${esc(p.name)}</button>`).join('')}</div></div>`;
 if(k==='brand'){const ks=myKits();return `<div class="pp"><h4>Brand Kit for this design</h4>${ks.length?ks.map(x=>`<label class="ki${x.id===d.kit?' on':''}" style="cursor:pointer;margin-bottom:6px"><input type="radio" name="stk" value="${x.id}" data-ch="stKit" ${x.id===d.kit?'checked':''} style="accent-color:var(--g)"><span class="bars"><i style="background:${col(x.primary)}"></i><i style="background:${col(x.secondary)}"></i><i style="background:${col(x.accent)}"></i></span><span style="min-width:0"><b>${esc(x.name)}</b></span></label>`).join(''):'<p class="small">No Brand Kit yet.</p>'}
 <button class="btn p sm full" data-act="stRelink">✦ ${t('apply')} — reset overrides</button><p class="tiny muted">Switching kits keeps your manual edits. “Reset overrides” re-links every layer to the brand placeholders of the master.</p>
 <h4>Brand colours</h4><div class="swr">${['primary','secondary','accent'].map(f=>`<button style="background:${col(kit[f])}" data-act="addBrandRect" data-arg="${f}" title="Add a ${f} colour block"></button>`).join('')}</div>
 <h4>Logos</h4><div class="addg"><button data-act="addLogo" data-arg="brand.logo.primary">Primary logo<small>${kit.logo?'From Brand Kit':'Monogram fallback'}</small></button><button data-act="addLogo" data-arg="brand.logo.secondary">Secondary logo<small>Reversed</small></button></div>
 <p style="margin-top:12px"><a href="#brand">Edit Brand Kit →</a></p></div>`}
 if(k==='text')return `<div class="pp"><h4>Text styles</h4><div class="addg"><button data-act="addText" data-arg="h"><span style="font:800 17px Manrope">Heading</span></button><button data-act="addText" data-arg="s"><span style="font:700 14px Manrope">Subheading</span></button><button data-act="addText" data-arg="b" style="grid-column:1/-1">Body text<small>Uses the Brand Kit body font</small></button></div><h4>Brand fields</h4><p class="tiny muted" style="margin-top:0">Linked to the Brand Kit — they update whenever it changes.</p><div class="addg">${[['brand.companyName','Company name'],['brand.slogan','Slogan'],['brand.website','Website'],['brand.contact.phone','Phone'],['brand.contact.email','Email'],['brand.contact.all','Contact line']].map(([b,l])=>`<button data-act="addText" data-arg="${b}">${l}<small>${esc(BIND[b](kit)||'empty')}</small></button>`).join('')}</div></div>`;
 if(k==='el')return `<div class="pp"><h4>Shapes</h4><div class="addg"><button data-act="addShape" data-arg="rect">Rectangle</button><button data-act="addShape" data-arg="round">Rounded panel</button><button data-act="addShape" data-arg="ellipse">Circle</button><button data-act="addShape" data-arg="line">Line</button><button data-act="addShape" data-arg="stripe">Brand stripe</button><button data-act="addShape" data-arg="frame">Frame</button></div><p class="tiny muted">New shapes use your brand colours and stay linked to the Brand Kit.</p></div>`;
 if(k==='up'){const ups=(DB.uploads[me().id]||[]);return `<div class="pp"><h4>Upload an image</h4><div class="drop"><span class="small"><b>Add photo or graphic</b><span class="tiny muted" style="display:block">PNG, JPG or WebP · max 5 MB</span></span><input type="file" accept="image/png,image/jpeg,image/webp" data-ch="upImg" aria-label="Upload image"></div>${ups.length?`<h4>Your uploads</h4><div class="addg">${ups.map((u,i)=>`<button data-act="useUp" data-arg="${i}" style="padding:6px"><img src="${esc(u.url)}" alt="Upload ${i+1}" style="width:100%;height:70px;object-fit:contain"></button>`).join('')}</div>`:''}<p class="tiny muted">Uploads stay in your account library (latest 8).</p></div>`}
 return ''}
function addLayer(L){const tp=TPL[ST.d.tpl];if(L.x==null)L.x=r1((tp.w-L.w)/2);if(L.y==null)L.y=r1((tp.h-L.h)/2);ST.d.layers.push(L);ST.sel=L.id;commit();drawCanvas();refreshPanels();if(isM())ACT.sheet('r:props')}
const base=()=>Math.min(TPL[ST.d.tpl].w,TPL[ST.d.tpl].h);
ACT.addText=v=>{const tp=TPL[ST.d.tpl],b=base();const n=ST.d.layers.length;
 if(v.startsWith('brand.')){const isH=v==='brand.companyName';addLayer(Tx(uid('t'),BIND_LABEL[v],0,0,tp.w*.7,b*(isH?.08:.05),v,isH?HF:BF,P,{anchor:'middle'}));return}
 const cfg={h:['Heading',.1,'Your headline',HF,800],s:['Subheading',.065,'Supporting line',HF,700],b:['Body text',.045,'Add your message here',BF,400]}[v];
 addLayer(Tx(uid('t'),cfg[0]+' '+(n+1),0,0,tp.w*.7,b*cfg[1],cfg[2],cfg[3],P,{anchor:'middle',weight:cfg[4]}))};
ACT.addShape=v=>{const b=base(),id=uid('s');const L={rect:()=>Rc(id,'Rectangle',null,null,b*.4,b*.25,A),round:()=>Rc(id,'Rounded panel',null,null,b*.5,b*.2,P,{rx:b*.04}),ellipse:()=>El(id,'Circle',null,null,b*.3,b*.3,A),line:()=>Rc(id,'Line',null,null,b*.6,Math.max(2,b*.008),A),stripe:()=>Pg(id,'Brand stripe',null,null,TPL[ST.d.tpl].w,b*.2,[[0,1],[0,.4],[1,0],[1,.6]],A),frame:()=>Rc(id,'Frame',null,null,b*.6,b*.6,'none',{strokeBind:P,stroke:'#1747b6',sw:Math.max(2,b*.012)})}[v]();if(v==='stripe')L.x=0;addLayer(L)};
ACT.addBrandRect=f=>{const b=base();addLayer(Rc(uid('s'),f[0].toUpperCase()+f.slice(1)+' block',null,null,b*.35,b*.2,'brand.color.'+f))};
ACT.addLogo=src=>{const b=base();addLayer(Lg(uid('l'),src.endsWith('secondary')?'Secondary logo':'Logo',null,null,b*.4,b*.24,src,A,P))};
CH.stKit=el=>{ST.d.kit=el.value;touchD();log('Brand Kit applied to design',kitById(el.value).name);drawCanvas();refreshPanels()};
ACT.stRelink=()=>{const tpL=TPL[ST.d.tpl].layers;ST.d.layers.forEach(L=>{const m=tpL.find(x=>x.id===L.id);if(!m)return;for(const p of ['fill','ink','text','font','src','stroke'])if(m[p+'Bind'])L[p+'Bind']=m[p+'Bind']});commit();drawCanvas();refreshPanels();toast('Every layer re-linked to the Brand Kit. Undo is available.')};
CH.upImg=async el=>{try{const r=await readImage(el.files[0],1600);const u=me();const ups=DB.uploads[u.id]||(DB.uploads[u.id]=[]);ups.unshift({url:r.url,w:r.w,h:r.h});if(ups.length>8)ups.length=8;placeImg(r);persist()}catch(e){if(e)toast(e);el.value=''}};
ACT.useUp=i=>placeImg(DB.uploads[me().id][+i]);
function placeImg(r){const b=base()*.5,ar=r.w/r.h;const w=ar>=1?b:b*ar,h=ar>=1?b/ar:b;addLayer(Ly('image',uid('i'),'Image',null,null,r1(w),r1(h),{src:r.url,px:r.w}))}

/* right panels */
function bindInfo(L,prop,label){const m=masterL(L.id);if(L[prop+'Bind'])return `<span class="bchip">${IC.link} ${esc(BIND_LABEL[L[prop+'Bind']]||L[prop+'Bind'])}</span>`;if(m&&m[prop+'Bind'])return `<span class="bchip off">Custom ${label}</span><button class="btn gh sm" style="min-height:28px;padding:2px 6px" data-act="relink" data-arg="${prop}">Re-link</button>`;return ''}
function rightPanel(k){const d=ST.d,kit=kitOf(d),tp=TPL[d.tpl];
 if(k==='layers')return `<div class="pp"><p class="tiny muted" style="margin-top:0">Top of the list is in front. ${IC.link} marks layers linked to the Brand Kit.</p>${d.layers.map((L,i)=>({L,i})).reverse().map(({L,i})=>{const linked=['fill','text','font','src'].some(p=>L[p+'Bind']);return `<div class="lrow${ST.sel===L.id?' on':''}"><button class="lsel" data-act="selL" data-arg="${L.id}"><span class="lt">${TYPEL[L.type]||'?'}</span><span style="overflow:hidden;text-overflow:ellipsis">${esc(L.name)}</span>${linked?`<span style="color:#1d4ed8;flex:none">${IC.link}</span>`:''}</button><button data-act="layerOp" data-arg="up|${L.id}" aria-label="Bring forward" ${i===d.layers.length-1?'disabled':''}>▲</button><button data-act="layerOp" data-arg="hide|${L.id}" aria-label="${L.hidden?'Show':'Hide'} layer">${L.hidden?IC.eyeoff:IC.eye}</button><button data-act="layerOp" data-arg="lock|${L.id}" aria-label="${L.locked?'Unlock':'Lock'} layer">${L.locked?IC.lock:IC.unlock}</button></div>`}).join('')}</div>`;
 if(k==='print'){const pf=preflight(d);return `<div class="pp"><h4>Print settings</h4><table class="spec"><tr><td>Template</td><td>${esc(tp.name)} · master v${tp.v}</td></tr><tr><td>Trim size</td><td>${tp.trim[0]} × ${tp.trim[1]} ${tp.unit}</td></tr><tr><td>Bleed / safe</td><td>${tp.unit==='in'?'0.125 in / 0.125 in':'— / 24 px'}</td></tr><tr><td>Resolution</td><td>${tp.unit==='in'?'300 DPI':'1080 × 1080 px'}</td></tr><tr><td>Process</td><td>${esc(tp.process)}</td></tr></table>
 <div class="row" style="gap:6px"><button class="tb ${ST.guides?'on':''}" data-act="guides">Guides</button><button class="tb ${ST.cmp?'on':''}" data-act="cmp">Show master</button></div>
 <h4>Preflight</h4>${pfHTML(pf)}<h4>${t('export')}</h4><div class="addg"><button data-act="exp" data-arg="png">PNG<small>${tp.unit==='in'?'300 DPI with bleed':'1080 px'}</small></button><button data-act="exp" data-arg="svg">SVG<small>Vector artwork</small></button>${tp.unit==='in'?`<button data-act="exp" data-arg="pdf">PDF proof<small>RGB · not PDF/X</small></button>`:''}<button data-act="exp" data-arg="copy">Copy SVG<small>To clipboard</small></button></div>
 <h4>Versions</h4><button class="btn o sm full" data-act="saveVer">${t('save')}</button>${d.versions.length?d.versions.map((v,i)=>`<div class="row" style="padding:6px 0;border-bottom:1px solid var(--line)"><span class="small">${fmtT(v.at)}</span><button class="btn gh sm" style="flex:none" data-act="restoreVer" data-arg="${i}">Restore</button></div>`).join(''):'<p class="tiny muted">No saved versions yet. Auto-save keeps the latest state.</p>'}</div>`}
 const L=selL();
 if(!L)return `<div class="pp"><h4>Design</h4><p class="small" style="margin-top:0">${esc(prod(d.pid).name)} — a separate copy of <b>${esc(tp.name)} v${tp.v}</b>. Edits here never change the master template.</p><label class="lbl" for="pk">Brand Kit</label><select class="select" id="pk" data-ch="stKitSel">${myKits().map(x=>`<option value="${x.id}"${x.id===d.kit?' selected':''}>${esc(x.name)}</option>`).join('')}</select><button class="btn p sm full" style="margin-top:10px" data-act="stRelink">✦ ${t('apply')}</button><h4>Brand colours</h4><div class="swr">${['primary','secondary','accent'].map(f=>`<span class="sw" style="width:30px;height:30px;background:${col(kit[f])}" title="${f}"></span>`).join('')}</div><p class="tiny muted">Select a layer on the canvas or in Layers to edit it. Shortcuts: Delete, arrows, Ctrl+Z / Ctrl+Shift+Z, Ctrl+D, Ctrl+S.</p></div>`;
 const o=rl(L,kit);const num=(f,l,step=1)=>`<div><label class="lbl" for="lp-${f}">${l}</label><input class="input" id="lp-${f}" type="number" step="${step}" value="${r1(+L[f]||0)}" data-ch="lpn" data-f="${f}"></div>`;
 const colorRow=(prop,label)=>`<div class="lbl">${label} ${bindInfo(L,prop,'colour')}</div><div class="row" style="gap:6px;flex-wrap:nowrap"><input type="color" value="${col(o[prop])}" data-in="lpc" data-ch="lpc" data-f="${prop}" aria-label="${label}" style="width:42px;height:38px;border:1px solid #d6dfec;border-radius:8px;padding:2px;flex:none"><div class="swr" style="margin:0">${['primary','secondary','accent'].map(f=>`<button style="background:${col(kit[f])}" class="${L[prop+'Bind']==='brand.color.'+f?'on':''}" data-act="lpBind" data-arg="${prop}|brand.color.${f}" title="Link to brand ${f}" aria-label="Brand ${f}"></button>`).join('')}<button style="background:#fff" data-act="lpLit" data-arg="${prop}|#ffffff" aria-label="White"></button><button style="background:#0f1b33" data-act="lpLit" data-arg="${prop}|#0f1b33" aria-label="Charcoal"></button></div></div>`;
 let h=`<div class="pp"><label class="lbl" for="lp-name" style="margin-top:0">Layer name</label><input class="input" id="lp-name" value="${esc(L.name)}" data-in="lpname" data-ch="lpname">`;
 if(L.type==='text'){h+=`<div class="lbl">Text ${bindInfo(L,'text','text')}</div><textarea class="input" style="min-height:60px" data-in="lp" data-ch="lp" data-f="text" aria-label="Text content">${esc(o.text)}</textarea><div class="lbl">Font ${bindInfo(L,'font','font')}</div><select class="select" data-ch="lp" data-f="font" aria-label="Font">${FONTS.map(f=>`<option${f===o.font?' selected':''}>${f}</option>`).join('')}</select><div class="g2">${num('size','Size',1)}<div><label class="lbl" for="lp-weight">Weight</label><select class="select" id="lp-weight" data-ch="lpn" data-f="weight">${[[400,'Regular'],[500,'Medium'],[700,'Bold'],[800,'Extra bold']].map(([v,l])=>`<option value="${v}"${+L.weight===v?' selected':''}>${l}</option>`).join('')}</select></div></div><div class="lbl">Alignment</div><span class="seg">${[['start','Left'],['middle','Centre'],['end','Right']].map(([v,l])=>`<button class="${(L.anchor||'start')===v?'on':''}" data-act="lpSet" data-arg="anchor|${v}">${l}</button>`).join('')}</span>${num('ls','Letter spacing',.5)}${colorRow('fill','Colour')}`}
 if(L.type==='logo'){h+=`<label class="lbl" for="lp-src">Logo source</label><select class="select" id="lp-src" data-ch="lsrc"><option value="brand.logo.primary"${L.srcBind==='brand.logo.primary'?' selected':''}>Primary logo</option><option value="brand.logo.secondary"${L.srcBind==='brand.logo.secondary'?' selected':''}>Secondary (reversed) logo</option></select>${o.src?'':`<p class="tiny muted">No logo in this Brand Kit — showing a monogram. <a href="#brand">Upload a logo</a>.</p>${colorRow('fill','Monogram colour')}`}`}
 if(L.type==='image')h+=`<div class="lbl">Replace image</div><div class="drop" style="min-height:52px"><span class="small">Choose file</span><input type="file" accept="image/png,image/jpeg,image/webp" data-ch="imgRep" aria-label="Replace image"></div>`;
 if(['rect','ellipse','poly','lines'].includes(L.type)&&L.fill!=='none')h+=colorRow('fill','Fill');
 if(L.type==='rect'&&(L.stroke||L.strokeBind))h+=colorRow('stroke','Stroke');
 if(L.type==='rect')h+=num('rx','Corner radius',1);
 h+=`<h4>Position &amp; size</h4><div class="g2">${num('x','X')}${num('y','Y')}${num('w','Width')}${num('h','Height')}</div><label class="lbl" for="lp-r">Rotation ${L.r||0}°</label><input id="lp-r" type="range" min="-180" max="180" value="${L.r||0}" data-in="lpr" data-ch="lpr" data-f="r" style="width:100%;accent-color:var(--g)"><label class="lbl" for="lp-op">Opacity ${Math.round((L.op??1)*100)}%</label><input id="lp-op" type="range" min="0.05" max="1" step="0.05" value="${L.op??1}" data-in="lpr" data-ch="lpr" data-f="op" style="width:100%;accent-color:var(--g)">
 <div class="lbl">Align to canvas</div><div class="row" style="gap:4px;flex-wrap:wrap">${[['l','⇤ Left'],['c','↔ Centre'],['r','Right ⇥'],['t','⤒ Top'],['m','↕ Middle'],['b','Bottom ⤓']].map(([v,l])=>`<button class="tb" style="flex:1 1 30%" data-act="align" data-arg="${v}">${l}</button>`).join('')}</div>
 <div style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;margin-top:14px"><button class="btn o sm" data-act="layerOp" data-arg="lock|${L.id}">${L.locked?'Unlock':'Lock'}</button><button class="btn o sm" data-act="layerOp" data-arg="dup|${L.id}">Duplicate</button><button class="btn o sm" data-act="layerOp" data-arg="up|${L.id}">Forward</button><button class="btn o sm" data-act="layerOp" data-arg="down|${L.id}">Backward</button><button class="btn danger sm" data-act="layerOp" data-arg="del|${L.id}" ${L.role==='bg'?'disabled':''}>Delete</button></div></div>`;
 return h}
ACT.selL=id=>{ST.sel=id;drawCanvas();refreshPanels()};
function setProp(L,f,v){if(['text','font','fill','stroke','src'].includes(f))delete L[f+'Bind'];L[f]=v}
IN.lpname=el=>{const L=selL();if(L)L.name=el.value.slice(0,60)};CH.lpname=()=>{commit();refreshPanels()};
IN.lp=el=>{const L=selL();if(!L)return;setProp(L,el.dataset.f,el.value);drawCanvas()};
CH.lp=el=>{const L=selL();if(!L)return;setProp(L,el.dataset.f,el.dataset.f==='font'?fontOk(el.value):el.value);commit();drawCanvas();refreshPanels()};
IN.lpc=el=>{const L=selL();if(!L)return;setProp(L,el.dataset.f,el.value);drawCanvas()};
CH.lpc=el=>{commit();refreshPanels()};
CH.lpn=el=>{const f=el.dataset.f;let v=parseFloat(el.value);if(!isFinite(v))return;apply(L=>{if(['w','h','size'].includes(f))v=Math.max(1,v);if(L.type==='text'&&f==='size')L.h=r1(v*1.3);L[f]=v})};
IN.lpr=el=>{const L=selL();if(!L)return;L[el.dataset.f]=+el.value;drawCanvas();const lb=el.previousElementSibling;if(lb)lb.textContent=el.dataset.f==='r'?`Rotation ${el.value}°`:`Opacity ${Math.round(el.value*100)}%`};
CH.lpr=()=>{commit()};
ACT.lpBind=arg=>{const [p,b]=arg.split('|');apply(L=>{L[p+'Bind']=b})};
ACT.lpLit=arg=>{const [p,v]=arg.split('|');apply(L=>setProp(L,p,v))};
ACT.lpSet=arg=>{const [p,v]=arg.split('|');apply(L=>{L[p]=v})};
ACT.relink=p=>{const L=selL(),m=masterL(L.id);if(!m)return;apply(X=>{X[p+'Bind']=m[p+'Bind']});toast('Linked to the Brand Kit again.')};
CH.lsrc=el=>apply(L=>{L.srcBind=el.value});
CH.stKitSel=el=>CH.stKit(el);
CH.imgRep=async el=>{try{const r=await readImage(el.files[0],1600);apply(L=>{L.src=r.url;L.px=r.w;const ar=r.w/r.h;L.h=r1(L.w/ar)})}catch(e){if(e)toast(e)}};
ACT.align=v=>{const tp=TPL[ST.d.tpl];apply(L=>{if(v==='l')L.x=0;if(v==='c')L.x=r1((tp.w-L.w)/2);if(v==='r')L.x=r1(tp.w-L.w);if(v==='t')L.y=0;if(v==='m')L.y=r1((tp.h-L.h)/2);if(v==='b')L.y=r1(tp.h-L.h)})};
ACT.layerOp=arg=>{const [op,id]=arg.split('|');const ls=ST.d.layers,i=ls.findIndex(l=>l.id===id);if(i<0)return;const L=ls[i];
 if(op==='lock')L.locked=!L.locked;if(op==='hide')L.hidden=!L.hidden;
 if(op==='up'&&i<ls.length-1)[ls[i],ls[i+1]]=[ls[i+1],ls[i]];if(op==='down'&&i>0)[ls[i],ls[i-1]]=[ls[i-1],ls[i]];
 if(op==='dup'){const n={...clone(L),id:uid('c'),name:L.name+' copy',x:L.x+12,y:L.y+12,locked:false,role:undefined};delete n.role;ls.splice(i+1,0,n);ST.sel=n.id}
 if(op==='del'){if(L.role==='bg'){toast('The background layer can be hidden but not deleted.');return}ls.splice(i,1);ST.sel=null}
 commit();drawCanvas();refreshPanels()};
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#modal').hidden){closeModal();return}
 if(S.view!=='studio'||!ST.d||!$('#modal').hidden)return;const tg=e.target.tagName;if(['INPUT','TEXTAREA','SELECT'].includes(tg))return;const mod=e.ctrlKey||e.metaKey;
 if(mod&&e.key.toLowerCase()==='z'){e.preventDefault();e.shiftKey?ACT.redo():ACT.undo();return}
 if(mod&&e.key.toLowerCase()==='y'){e.preventDefault();ACT.redo();return}
 if(mod&&e.key.toLowerCase()==='s'){e.preventDefault();ACT.saveVer();return}
 const L=selL();if(!L)return;
 if(mod&&e.key.toLowerCase()==='d'){e.preventDefault();ACT.layerOp('dup|'+L.id);return}
 if(e.key==='Delete'||e.key==='Backspace'){e.preventDefault();if(!L.locked)ACT.layerOp('del|'+L.id);return}
 if(e.key==='Escape'){ST.sel=null;drawCanvas();refreshPanels();return}
 const st=e.shiftKey?10:1,mv={ArrowLeft:[-st,0],ArrowRight:[st,0],ArrowUp:[0,-st],ArrowDown:[0,st]}[e.key];if(mv&&!L.locked){e.preventDefault();L.x=r1(L.x+mv[0]);L.y=r1(L.y+mv[1]);commit();drawCanvas()}});
ACT.saveVer=()=>{const d=ST.d;d.versions.unshift({at:now(),layers:clone(d.layers),kit:d.kit});if(d.versions.length>20)d.versions.length=20;touchD();log('Design version saved',d.name);refreshPanels();toast('Version saved.')};
ACT.restoreVer=i=>{const v=ST.d.versions[+i];ST.d.layers=clone(v.layers);ST.sel=null;commit();drawCanvas();refreshPanels();toast('Version restored. Undo is available.')};
ACT.stPreview=()=>{const d=ST.d,k=kitOf(d),tp=TPL[d.tpl];openModal(`${mh(t('preview')+' — '+esc(d.name),'Personalised product next to the white-label master')}<div class="dlg-b"><div class="sbs"><figure><div class="mock">${mockSVG(masterDesign(d.tpl),NEUTRAL)}</div><figcaption>Master v${tp.v} (unchanged)</figcaption></figure><figure><div class="mock">${mockSVG(d,k)}</div><figcaption>Your design · ${esc(k.name)}</figcaption></figure></div>${SIMPLIFIED[tp.mock]?'<p class="tiny muted">Simplified 2D preview. Curved-surface placement is confirmed by pre-press.</p>':''}<div class="tf" style="border:0;padding:0;margin-top:12px"><div class="flat" style="height:240px">${flatSVG(d,k,{printOnly:true})}</div><div class="tiny muted" style="margin-top:6px">Flat print artwork</div></div></div>`)};
ACT.stCart=()=>{const d=ST.d,p=prod(d.pid);addLine(p.id,p.moq,0,false,d.id);persist();chrome()};
ACT.exportM=()=>{ST.right='print';if(isM()){ST.sheet='r:print'}render()};

/* preflight */
function pip([x,y],pts){let c=false;for(let i=0,j=pts.length-1;i<pts.length;j=i++){const [xi,yi]=pts[i],[xj,yj]=pts[j];if(((yi>y)!==(yj>y))&&(x<(xj-xi)*(y-yi)/(yj-yi)+xi))c=!c}return c}
function bgUnder(d,k,L){const cx=L.x+L.w/2,cy=L.y+L.h/2;for(let j=d.layers.indexOf(L)-1;j>=0;j--){const B=d.layers[j];if(B.hidden||!['rect','poly','ellipse'].includes(B.type))continue;const o=rl(B,k);if(o.fill==='none'||(o.op??1)<.5)continue;if(cx<o.x||cx>o.x+o.w||cy<o.y||cy>o.y+o.h)continue;if(B.type==='poly'&&!pip([(cx-o.x)/o.w,(cy-o.y)/o.h],o.pts))continue;if(B.type==='ellipse'&&((cx-o.x-o.w/2)/(o.w/2))**2+((cy-o.y-o.h/2)/(o.h/2))**2>1)continue;return col(o.fill)}return '#ffffff'}
function preflight(d){const tp=TPL[d.tpl],k=kitOf(d),out=[],s=tp.safeU,inch=tp.unit==='in';
 d.layers.forEach(L=>{if(L.hidden||L.print===false||L.role==='bg')return;const o=rl(L,k);
  if(['text','logo','image'].includes(o.type)&&!(o.type==='text'&&!o.text)){const off=o.x<-1||o.y<-1||o.x+o.w>tp.w+1||o.y+o.h>tp.h+1;if(off)out.push(['e',`“${L.name}” extends past the trim edge and would be cut off.`]);else if(o.x<s-.5||o.y<s-.5||o.x+o.w>tp.w-s+.5||o.y+o.h>tp.h-s+.5)out.push(['w',`“${L.name}” is outside the safe area.`])}
  if(o.type==='text'&&!o.text&&L.textBind)out.push(['i',`“${L.name}” is empty in the Brand Kit, so it is hidden.`]);
  if(o.type==='text'&&o.text){const cr=contrast(o.fill,bgUnder(d,k,L));if(cr<3)out.push(['w',`Low contrast on “${L.name}” (${cr.toFixed(1)}:1). Aim for 3:1 or more.`]);if(inch){const pt=fitSize(o)/tp.ppi*72;if(pt<6)out.push(['w',`“${L.name}” prints at ${pt.toFixed(1)} pt — below the 6 pt minimum.`])}}
  if(o.type==='logo'){if(!o.src)out.push(['w','No logo in the Brand Kit — a monogram is used.']);else{const f=L.srcBind==='brand.logo.secondary'&&k.logo2?'logo2':'logo';const px=k.logoPx&&k.logoPx[f];
   if(String(o.src).startsWith('data:image/svg'))out.push(['ok','Logo is vector artwork — sharp at any size.']);else if(px&&inch){const dpi=px/(o.w/tp.ppi);if(dpi<DB.settings.dpiMin)out.push(['e',`Logo is only ${Math.round(dpi)} DPI at print size. Upload a larger file.`]);else if(dpi<300)out.push(['w',`Logo is ${Math.round(dpi)} DPI at print size (300 recommended).`])}
   if(L.srcBind==='brand.logo.secondary'&&!k.logo2)out.push(['w','No reversed logo in the Brand Kit — the primary logo is placed on a dark area. Check visibility.'])}}
  if(o.type==='image'&&L.px&&inch){const dpi=L.px/(o.w/tp.ppi);if(dpi<DB.settings.dpiMin)out.push(['e',`“${L.name}” is ${Math.round(dpi)} DPI at print size.`]);else if(dpi<300)out.push(['w',`“${L.name}” is ${Math.round(dpi)} DPI (300 recommended).`])}});
 if(!out.some(x=>x[0]==='e'||x[0]==='w'))out.unshift(['ok','No layout problems found.']);
 if(tp.manual)out.push(['i',`${tp.process.split('—')[0].trim()}: manual production review required.`]);
 if(inch)out.push(['i','Screen colours are RGB. CMYK conversion happens at pre-press.']);
 return out}
const pfHTML=pf=>`<ul class="pf">${pf.map(([l,m])=>`<li class="${l}"><i></i><span>${esc(m)}</span></li>`).join('')}</ul>`;

/* exports: raster (canvas), vector (SVG), RGB proof PDF */
const loadImg=src=>new Promise((res,rej)=>{const i=new Image();i.onload=()=>res(i);i.onerror=rej;i.src=src});
async function rasterize(d,maxSide=7000){const tp=TPL[d.tpl],k=kitOf(d),b=tp.bleedU||0;let ppu=tp.unit==='px'?tp.trim[0]/tp.w:300/tp.ppi;let W=(tp.w+2*b)*ppu,H=(tp.h+2*b)*ppu;if(Math.max(W,H)>maxSide){const s=maxSide/Math.max(W,H);ppu*=s;W*=s;H*=s}
 const cv=document.createElement('canvas');cv.width=Math.round(W);cv.height=Math.round(H);const x=cv.getContext('2d');if(tp.unit==='in'||d.layers.some(l=>l.role==='bg'&&l.print!==false)){}x.scale(ppu,ppu);x.translate(b,b);
 const fonts=new Set(d.layers.filter(l=>l.type==='text').map(l=>fontOk(rl(l,k).font)));await Promise.all([...fonts].flatMap(f=>[400,500,700,800].map(w=>document.fonts.load(`${w} 24px "${f}"`).catch(()=>0))));
 const rr=(X,Y,w,h,r)=>{x.beginPath();if(r&&x.roundRect)x.roundRect(X,Y,w,h,r);else x.rect(X,Y,w,h)};
 for(const L of d.layers){const o=rl(L,k);if(o.hidden||o.print===false)continue;x.save();x.globalAlpha=o.op??1;const cx=o.x+o.w/2,cy=o.y+o.h/2;if(o.r){x.translate(cx,cy);x.rotate(o.r*Math.PI/180);x.translate(-cx,-cy)}
  if(o.type==='rect'){let X=o.x,Y=o.y,w=o.w,h=o.h;if(b&&!o.r){if(X<=0){w+=X+b;X=-b}if(Y<=0){h+=Y+b;Y=-b}if(X+w>=tp.w)w=tp.w+b-X;if(Y+h>=tp.h)h=tp.h+b-Y}if(o.fill&&o.fill!=='none'){x.fillStyle=col(o.fill);rr(X,Y,w,h,o.rx||0);x.fill()}if(o.stroke){x.strokeStyle=col(o.stroke);x.lineWidth=o.sw||2;rr(o.x,o.y,o.w,o.h,o.rx||0);x.stroke()}}
  else if(o.type==='ellipse'){x.fillStyle=paint(o.fill);x.beginPath();x.ellipse(cx,cy,o.w/2,o.h/2,0,0,Math.PI*2);x.fill()}
  else if(o.type==='poly'){x.fillStyle=paint(o.fill);x.beginPath();o.pts.forEach(([a,c],i)=>{let px=o.x+a*o.w,py=o.y+c*o.h;if(b){if(px<=0)px=-b;if(px>=tp.w)px=tp.w+b;if(py>=tp.h)py=tp.h+b}i?x.lineTo(px,py):x.moveTo(px,py)});x.closePath();x.fill()}
  else if(o.type==='lines'){const n=o.n||6,g=o.h/n;x.fillStyle=col(o.fill);for(let i=0;i<n;i++){const w=i%4===3?o.w*.55:o.w*(i%2?.94:1);x.fillRect(o.x,o.y+i*g,w,Math.max(2,g*.18))}}
  else if(o.type==='text'&&o.text){const fs=fitSize(o);x.font=`${o.weight||500} ${fs}px "${fontOk(o.font)}", sans-serif`;x.fillStyle=col(o.fill);x.textAlign={start:'left',middle:'center',end:'right'}[o.anchor||'start'];x.textBaseline='middle';if('letterSpacing' in x)x.letterSpacing=(o.ls||0)+'px';x.fillText(o.text,o.anchor==='middle'?cx:o.anchor==='end'?o.x+o.w:o.x,cy)}
  else if((o.type==='logo'||o.type==='image')&&o.src){try{const im=await loadImg(o.src);const s=Math.min(o.w/im.width,o.h/im.height),w=im.width*s,h=im.height*s;x.drawImage(im,cx-w/2,cy-h/2,w,h)}catch(_){}}
  else if(o.type==='logo'){const r=Math.min(o.w,o.h)/2;x.fillStyle=col(o.fill);x.beginPath();x.arc(cx,cy,r,0,Math.PI*2);x.fill();x.fillStyle=col(o.ink);x.font=`800 ${r*.78}px Manrope, sans-serif`;x.textAlign='center';x.textBaseline='middle';x.fillText(o.mono,cx,cy)}
  x.restore()}
 return {cv,ppu,dpi:tp.unit==='in'?Math.round(ppu*tp.ppi):null}}
function svgExport(d){const tp=TPL[d.tpl],k=kitOf(d);const fam=[...new Set(d.layers.filter(l=>l.type==='text').map(l=>fontOk(rl(l,k).font)))].map(f=>'family='+f.replace(/ /g,'+')+':wght@400;500;700;800').join('&');
 return `<?xml version="1.0" encoding="UTF-8"?>\n<svg xmlns="http://www.w3.org/2000/svg" width="${tp.trim[0]}${tp.unit}" height="${tp.trim[1]}${tp.unit}" viewBox="0 0 ${tp.w} ${tp.h}">\n<!-- Kaabe Studio export · ${tp.name} · master v${tp.v} · trim size, no bleed · RGB -->\n${fam?`<style>@import url('https://fonts.googleapis.com/css2?${fam}&amp;display=swap');</style>\n`:''}${artInner(d,k,{printOnly:true})}\n</svg>`}
function pdfFromJpeg(bytes,wpx,hpx,wpt,hpt){const enc=new TextEncoder();const parts=[];let len=0;const offs=[];const push=x=>{const b=typeof x==='string'?enc.encode(x):x;parts.push(b);len+=b.length};
 push('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');const obj=(n,s)=>{offs[n]=len;push(`${n} 0 obj\n${s}\nendobj\n`)};
 obj(1,'<< /Type /Catalog /Pages 2 0 R >>');obj(2,'<< /Type /Pages /Kids [3 0 R] /Count 1 >>');obj(3,`<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ${wpt.toFixed(2)} ${hpt.toFixed(2)}] /Resources << /XObject << /Im0 4 0 R >> >> /Contents 5 0 R >>`);
 offs[4]=len;push(`4 0 obj\n<< /Type /XObject /Subtype /Image /Width ${wpx} /Height ${hpx} /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ${bytes.length} >>\nstream\n`);push(bytes);push('\nendstream\nendobj\n');
 const c=`q ${wpt.toFixed(2)} 0 0 ${hpt.toFixed(2)} 0 0 cm /Im0 Do Q`;obj(5,`<< /Length ${c.length} >>\nstream\n${c}\nendstream`);
 const xr=len;push(`xref\n0 6\n0000000000 65535 f \n${[1,2,3,4,5].map(n=>String(offs[n]).padStart(10,'0')+' 00000 n \n').join('')}trailer\n<< /Size 6 /Root 1 0 R >>\nstartxref\n${xr}\n%%EOF`);
 const out=new Uint8Array(len);let p=0;parts.forEach(b=>{out.set(b,p);p+=b.length});return out}
let DL=null;
async function deliver(filename,blob,previewURL){try{if(DL){await DL.save({filename,data:blob});toast(filename+' ready.');return}}catch(e){if(e&&/declin|cancel|abort/i.test(String(e.message||e))){toast('Download cancelled.');return}}
 openModal(`${mh(esc(filename),'Downloads are not available in this view')}<div class="dlg-b">${previewURL?`<img src="${previewURL}" alt="Export preview" style="max-width:100%;max-height:60vh;display:block;margin:auto;border:1px solid var(--line)"><p class="small muted">Right-click (or long-press) the image to save it.</p>`:'<p>Use “Copy SVG” to copy the vector artwork instead.</p>'}</div>`)}
ACT.exp=async v=>{const d=ST.d,tp=TPL[d.tpl],base=(d.name||'design').replace(/[^\w\- ]+/g,'').trim().replace(/\s+/g,' ')||'design';
 if(v==='copy'){navigator.clipboard.writeText(svgExport(d)).then(()=>toast('SVG copied to clipboard.'),()=>toast('Copy was blocked by the browser.'));return}
 if(v==='svg'){const s=svgExport(d);await deliver(base+'.svg',new Blob([s],{type:'image/svg+xml'}),'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s));log('Exported SVG',d.name);return}
 toast('Rendering print file…');const {cv,dpi}=await rasterize(d);
 if(v==='png'){const blob=await new Promise(r=>cv.toBlob(r,'image/png'));await deliver(`${base} ${cv.width}x${cv.height}${dpi?' '+dpi+'dpi':''}.png`,blob,cv.toDataURL('image/png'));log('Exported PNG',d.name);return}
 if(v==='pdf'){const url=cv.toDataURL('image/jpeg',.92);const bin=atob(url.split(',')[1]);const bytes=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)bytes[i]=bin.charCodeAt(i);const b=tp.bleedU?.125:0;const pdf=pdfFromJpeg(bytes,cv.width,cv.height,(tp.trim[0]+2*b)*72,(tp.trim[1]+2*b)*72);await deliver(base+' proof.pdf',new Blob([pdf],{type:'application/pdf'}),url);log('Exported PDF proof',d.name)}};
