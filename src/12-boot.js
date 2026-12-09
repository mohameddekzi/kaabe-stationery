/* ===== events & boot ===== */
document.addEventListener('click',e=>{const el=e.target.closest('[data-act]');if(!el||el.disabled)return;const f=ACT[el.dataset.act];if(!f)return;e.preventDefault();f(el.dataset.arg,el,e)});
document.addEventListener('input',e=>{const el=e.target;const k=el&&el.dataset&&el.dataset.in;if(k&&IN[k])IN[k](el,e)});
document.addEventListener('change',e=>{const el=e.target;const k=el&&el.dataset&&el.dataset.ch;if(k&&CH[k])queueMicrotask(()=>CH[k](el,e))});
document.addEventListener('submit',e=>{const f=e.target;const h=FORM[f.dataset.form];if(h){e.preventDefault();h(f,new FormData(f))}});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
window.addEventListener('hashchange',route);
let lastM=null,rzT;window.addEventListener('resize',()=>{clearTimeout(rzT);rzT=setTimeout(()=>{const m=isM();if(m!==lastM){lastM=m;ST.fitNext=true;render()}},150)});
$$('img[data-logo]').forEach(i=>{if(KLOGO[i.dataset.logo])i.src=KLOGO[i.dataset.logo]});{const l=document.createElement('link');l.rel='icon';l.href=KLOGO.mark;document.head.appendChild(l)}
load();LANG=DB.session.lang||'en';lastM=isM();route();
(async()=>{try{if(window.claude&&typeof window.claude.use==='function')DL=await window.claude.use('downloads')}catch(e){DL=null}})();
(async()=>{KLOGO.wordBlue=await tintLogo(KLOGO.wordNavy,'#3e9be7');KLOGO.full2=await tintLogo(KLOGO.full,'#3e9be7');KAABE_KIT.logo2=KLOGO.full2;$$('img[data-logo=wordBlue]').forEach(i=>i.src=KLOGO.wordBlue);if(['home','shop','promo','templates','corporate','studio'].includes(S.view)&&!document.activeElement.matches('input,textarea,select'))render()})();
