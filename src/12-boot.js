/* ===== events & boot ===== */
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el||el.disabled)return;const f=ACT[el.dataset.act];if(!f)return;e.preventDefault();f(el.dataset.arg,el,e)});
document.addEventListener('input',e=>{const el=e.target;const k=el&&el.dataset&&el.dataset.in;if(k&&IN[k])IN[k](el,e)});
document.addEventListener('change',e=>{const el=e.target;const k=el&&el.dataset&&el.dataset.ch;if(k&&CH[k])queueMicrotask(()=>CH[k](el,e))});
document.addEventListener('submit',e=>{const f=e.target;const h=FORM[f.dataset.form];if(h){e.preventDefault();h(f,new FormData(f))}});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
window.addEventListener('hashchange',route);
let lastM=null,rzT;window.addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{const m=isM();if(m!==lastM){lastM=m;ST.fitNext=true;render()}},150)});
load();LANG=DB.session.lang||'en';lastM=isM();route();
(async()=>{try{if(window.claude&&typeof window.claude.use==='function')DL=await window.claude.use('downloads')}catch(e){DL=null}})();
