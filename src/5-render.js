/* ===== branding engine: resolve semantic bindings, render layers ===== */
function rl(L,k){const o={...L};
 if(L.fillBind)o.fill=BIND[L.fillBind]?.(k)||'#8a93a3';
 if(L.inkBind)o.ink=BIND[L.inkBind]?.(k)||'#ffffff';
 if(L.textBind)o.text=BIND[L.textBind]?.(k)||'';
 if(L.fontBind)o.font=BIND[L.fontBind]?.(k)||'Inter';
 if(L.srcBind)o.src=BIND[L.srcBind]?.(k)||'';
 if(L.strokeBind)o.stroke=BIND[L.strokeBind]?.(k)||'#000';
 if(o.type==='logo')o.mono=initials(k.company);
 return o}
function fitSize(o){const txt=String(o.text||'');if(!txt)return o.size;const f=(o.weight>=700?.62:.56)+(o.font==='Oswald'?-.12:0)+(o.font==='Playfair Display'?.02:0);const need=txt.length*o.size*f+txt.length*(o.ls||0);return need>o.w?Math.max(6,o.size*o.w/need):o.size}
const paint=v=>v==='none'?'none':col(v);
function layerSVG(o,opt={}){
 if(o.hidden)return '';
 if(opt.printOnly&&o.print===false)return '';
 const cx=o.x+o.w/2,cy=o.y+o.h/2;
 const tr=o.r?` transform="rotate(${+o.r} ${cx} ${cy})"`:'';
 const op=o.op!=null&&o.op<1?` opacity="${+o.op}"`:'';
 const id=opt.ids?` data-id="${esc(o.id)}"`:'';
 let s='';
 switch(o.type){
 case'rect':s=`<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" rx="${o.rx||0}" fill="${paint(o.fill)}"${o.stroke?` stroke="${col(o.stroke)}" stroke-width="${o.sw||2}"`:''}/>`;break;
 case'ellipse':s=`<ellipse cx="${cx}" cy="${cy}" rx="${o.w/2}" ry="${o.h/2}" fill="${paint(o.fill)}"/>`;break;
 case'poly':s=`<polygon points="${o.pts.map(([a,b])=>`${o.x+a*o.w},${o.y+b*o.h}`).join(' ')}" fill="${paint(o.fill)}"/>`;break;
 case'lines':{const n=o.n||6,g=o.h/n;for(let i=0;i<n;i++){const w=i%4===3?o.w*.55:o.w*(i%2?.94:1);s+=`<rect x="${o.x}" y="${o.y+i*g}" width="${w}" height="${Math.max(2,g*.18)}" rx="2" fill="${col(o.fill)}"/>`}if(opt.edit)s=`<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="transparent"/>`+s;break}
 case'text':{const txt=String(o.text||'');const fs=fitSize(o);const ax=o.anchor==='middle'?cx:o.anchor==='end'?o.x+o.w:o.x;const an=o.anchor||'start';
  if(!txt){s=opt.edit?`<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="none" stroke="#9aa3b2" stroke-dasharray="6 5"/><text x="${ax}" y="${cy}" text-anchor="${an}" dominant-baseline="central" font-family="Inter,sans-serif" font-size="${Math.min(o.size,16)}" fill="#8a93a3">${esc(o.name)} empty — add it in your Brand Kit</text>`:'';break}
  s=(opt.edit?`<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="transparent"/>`:'')+`<text x="${ax}" y="${cy}" text-anchor="${an}" dominant-baseline="central" font-family="'${fontOk(o.font)}',sans-serif" font-size="${fs.toFixed(2)}" font-weight="${o.weight||500}" letter-spacing="${o.ls||0}" fill="${col(o.fill)}">${esc(txt)}</text>`;break}
 case'logo':case'image':{if(o.src){s=`<image href="${esc(o.src)}" x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" preserveAspectRatio="xMidYMid meet"/>`;if(opt.edit)s=`<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="transparent"/>`+s}
  else if(o.type==='logo'){const r=Math.min(o.w,o.h)/2;s=`<rect x="${o.x}" y="${o.y}" width="${o.w}" height="${o.h}" fill="transparent"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="${col(o.fill)}"/><text x="${cx}" y="${cy}" text-anchor="middle" dominant-baseline="central" font-family="Manrope,sans-serif" font-weight="800" font-size="${r*.78}" fill="${col(o.ink)}">${esc(o.mono)}</text>`}
  break}}
 return `<g${id}${tr}${op}>${s}</g>`}
function artInner(d,k,opt){return d.layers.map(L=>layerSVG(rl(L,k),opt)).join('')}
function flatSVG(d,k,opt={}){const tp=TPL[d.tpl];return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${tp.w} ${tp.h}" role="img" aria-label="${esc(tp.name)} artwork">${artInner(d,k,opt)}</svg>`}
function bodyColor(d,k){const b=d.layers.find(l=>l.role==='bg');return b?col(rl(b,k).fill):'#cccccc'}

/* ===== product mockups: base product + print-area mask + artwork + protected shading ===== */
let UC=0;
const SH=(cx,cy,rx)=>`<ellipse cx="${cx}" cy="${cy}" rx="${rx}" ry="${rx*.11}" fill="#0b1d3d" opacity=".12"/>`;
const MK={
card:(a,c,u)=>`${SH(165,206,112)}<g transform="rotate(8 175 132)"><rect x="72" y="80" width="210" height="120" rx="5" fill="${c.p}"/><rect x="72" y="80" width="210" height="120" rx="5" fill="#000" opacity=".12"/></g><g transform="rotate(-6 158 112)"><rect x="54" y="60" width="210" height="120" rx="5" fill="#000" opacity=".1" transform="translate(2 5)"/><svg x="54" y="60" width="210" height="120" viewBox="0 0 1050 600" preserveAspectRatio="none">${a}</svg><rect x="54" y="60" width="210" height="120" fill="none" stroke="#000" stroke-opacity=".1"/></g>`,
sheet:(a,c,u,tp)=>`${SH(162,224,92)}<g transform="rotate(5 172 120)"><rect x="98" y="22" width="141" height="199" fill="#e7eae5"/></g><g transform="rotate(-3 160 118)"><rect x="90" y="19" width="141" height="199" fill="#000" opacity=".08" transform="translate(2 4)"/><svg x="90" y="19" width="141" height="199" viewBox="0 0 ${tp.w} ${tp.h}" preserveAspectRatio="none">${a}</svg></g>`,
note:(a,c,u)=>`${SH(160,214,86)}<g transform="rotate(-8 160 112)"><rect x="103" y="27" width="125" height="177" rx="6" fill="#e4e1d6"/><path d="M221 30v170" stroke="#cfcab9" stroke-width="2"/><svg x="96" y="22" width="125" height="177" viewBox="0 0 600 850" preserveAspectRatio="none">${a}</svg><rect x="96" y="22" width="11" height="177" fill="#000" opacity=".2"/><rect x="200" y="22" width="5" height="177" fill="#000" opacity=".28"/><rect x="96" y="22" width="125" height="177" rx="2" fill="none" stroke="#000" stroke-opacity=".14"/></g>`,
mug:(a,c,u)=>`<defs><clipPath id="mc${u}"><path d="M92 66H220L214 176Q211 196 156 198Q101 196 98 176Z"/></clipPath><linearGradient id="mg${u}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".3"/><stop offset=".2" stop-color="#fff" stop-opacity=".14"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".32"/></linearGradient></defs>${SH(158,205,82)}<path d="M214 82H232C266 84 266 156 230 160H214" fill="none" stroke="${c.body}" stroke-width="16"/><path d="M214 82H232C266 84 266 156 230 160" fill="none" stroke="#000" stroke-opacity=".15" stroke-width="16"/><g clip-path="url(#mc${u})"><rect x="88" y="60" width="140" height="142" fill="${c.body}"/><svg x="92" y="66" width="128" height="132" viewBox="266 0 368 380" preserveAspectRatio="none">${a}</svg><rect x="88" y="60" width="140" height="142" fill="url(#mg${u})"/></g><ellipse cx="156" cy="66" rx="64" ry="13" fill="${c.body}"/><ellipse cx="156" cy="66" rx="64" ry="13" fill="#fff" opacity=".12"/><ellipse cx="156" cy="66" rx="55" ry="8" fill="#17213a" opacity=".6"/>`,
tee:(a,c,u)=>`${SH(160,214,92)}<path d="M114 35L72 53L43 106L81 124L98 98V204H222V98L239 124L277 106L248 53L206 35Q160 65 114 35Z" fill="${c.body}"/><path d="M114 35L72 53L43 106L81 124L98 98V204H222V98L239 124L277 106L248 53L206 35Q160 65 114 35Z" fill="#000" opacity=".06"/><path d="M122 38Q160 68 198 38" stroke="#000" stroke-opacity=".2" stroke-width="4" fill="none"/><svg x="116" y="68" width="88" height="88" viewBox="0 0 400 400">${a}</svg><path d="M98 98V200M222 98V200" stroke="#000" stroke-opacity=".12"/>`,
bag:(a,c,u)=>`${SH(164,212,90)}<path d="M114 76V58Q114 15 160 15Q206 15 206 58V76" fill="none" stroke="${shade(c.body,-.35)}" stroke-width="7"/><path d="M222 66L245 87V200L222 210Z" fill="${c.body}"/><path d="M222 66L245 87V200L222 210Z" fill="#000" opacity=".25"/><svg x="84" y="66" width="138" height="144" viewBox="0 0 575 600" preserveAspectRatio="none">${a}</svg><rect x="84" y="66" width="138" height="10" fill="#000" opacity=".07"/>`,
bottle:(a,c,u)=>`<defs><clipPath id="bc${u}"><path d="M129 51H191L198 65Q206 74 206 86V188Q206 204 190 204H130Q114 204 114 188V86Q114 74 122 65Z"/></clipPath><linearGradient id="bg${u}" x1="0" x2="1"><stop offset="0" stop-color="#000" stop-opacity=".28"/><stop offset=".25" stop-color="#fff" stop-opacity=".18"/><stop offset=".5" stop-color="#fff" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".3"/></linearGradient></defs>${SH(160,210,62)}<rect x="135" y="20" width="50" height="32" rx="7" fill="#1e2a40"/><g clip-path="url(#bc${u})"><rect x="110" y="48" width="100" height="160" fill="${c.body}"/><svg x="114" y="84" width="92" height="115" viewBox="0 0 400 500" preserveAspectRatio="none">${a}</svg><rect x="110" y="48" width="100" height="160" fill="url(#bg${u})"/></g>`,
banner:(a,c,u)=>`${SH(160,214,70)}<rect x="156" y="20" width="8" height="186" fill="#6a7487"/><rect x="118" y="12" width="84" height="4" rx="2" fill="#566176"/><svg x="120" y="14" width="80" height="188" viewBox="0 0 425 1000" preserveAspectRatio="none">${a}</svg><rect x="110" y="199" width="100" height="11" rx="5" fill="#8f98a8"/><path d="M128 210L118 220M192 210L202 220" stroke="#566176" stroke-width="4"/>`,
box:(a,c,u)=>`<g transform="translate(0 6)">${SH(160,206,104)}<path d="M62 84L163 121V200L62 160Z" fill="${c.p}"/><path d="M163 121L258 76V153L163 200Z" fill="${c.p}"/><path d="M163 121L258 76V153L163 200Z" fill="#000" opacity=".22"/><path d="M62 84L163 121V134L62 97Z" fill="#000" opacity=".18"/><path d="M163 121L258 76V89L163 134Z" fill="#000" opacity=".3"/><g transform="matrix(.16 -.07167 .16833 .06167 62 84)"><svg width="600" height="600" viewBox="0 0 600 600">${a}</svg></g><path d="M62 84L158 41L258 76L163 121Z" fill="none" stroke="#fff" stroke-opacity=".3"/></g>`,
social:(a,c,u)=>`<g transform="rotate(-4 160 120)"><rect x="94" y="18" width="136" height="212" rx="11" fill="#000" opacity=".08"/><rect x="92" y="14" width="136" height="212" rx="11" fill="#fff" stroke="#dde4ef"/><circle cx="107" cy="28" r="6.5" fill="${c.p}"/><rect x="118" y="24" width="52" height="4" rx="2" fill="#c6d0df"/><rect x="118" y="31" width="30" height="3" rx="1.5" fill="#dae1ec"/><svg x="92" y="40" width="136" height="136" viewBox="0 0 540 540">${a}</svg><path d="M104 188c0-3 4-4 5-1c1-3 5-2 5 1c0 3-5 6-5 6s-5-3-5-6z" fill="#e0485f"/><circle cx="125" cy="189" r="4" fill="none" stroke="#6e7b92"/><rect x="104" y="202" width="88" height="3.5" rx="1.7" fill="#c9d2e0"/><rect x="104" y="210" width="60" height="3.5" rx="1.7" fill="#dce3ee"/></g>`};
const SIMPLIFIED={mug:1,bottle:1,box:1,tee:1};
function mockSVG(d,k,label){const tp=TPL[d.tpl];const u=++UC;const c={body:bodyColor(d,k),p:col(k.primary),a:col(k.accent)};
 return `<svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(label||tp.name)} mockup">${MK[tp.mock](artInner(d,k,{printOnly:true}),c,u,tp)}</svg>`}
const masterDesign=tplId=>({tpl:tplId,layers:TPL[tplId].layers});
function heroSVG(k){const pick=[['t-note',0,8,300,225],['t-mug',255,20,280,210],['t-card',90,140,300,225],['t-bag',360,120,220,165]];
 return `<svg viewBox="0 0 600 380" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="Branded product collection">${pick.map(([id,x,y,w,h])=>`<svg x="${x}" y="${y}" width="${w}" height="${h}" viewBox="0 0 320 240">${MK[TPL[id].mock](artInner(masterDesign(id),k,{printOnly:true}),{body:bodyColor(masterDesign(id),k),p:col(k.primary),a:col(k.accent)},++UC,TPL[id])}</svg>`).join('')}</svg>`}
