/* ===== original sample logo assets ===== */
const svgURI=s=>'data:image/svg+xml;charset=utf-8,'+encodeURIComponent(s);
const LOGOS={
hodan:svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 90"><rect x="4" y="13" width="64" height="64" rx="16" fill="#0f4c5c"/><path d="M19 58l18-26 10 14 8-10 11 22" fill="none" stroke="#f28c28" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><text x="82" y="48" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="31" fill="#0f4c5c">HODAN</text><text x="83" y="71" font-family="Arial,Helvetica,sans-serif" font-size="14" letter-spacing="4.6" fill="#0f4c5c">LOGISTICS</text></svg>'),
hodan2:svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 90"><rect x="4" y="13" width="64" height="64" rx="16" fill="#f28c28"/><path d="M19 58l18-26 10 14 8-10 11 22" fill="none" stroke="#ffffff" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/><text x="82" y="48" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="31" fill="#ffffff">HODAN</text><text x="83" y="71" font-family="Arial,Helvetica,sans-serif" font-size="14" letter-spacing="4.6" fill="#ffffff">LOGISTICS</text></svg>'),
bilan:svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 90"><circle cx="45" cy="45" r="33" fill="#3b2a20"/><path d="M45 19c-13 12-13 40 0 52M45 19c13 12 13 40 0 52" stroke="#d9a05b" stroke-width="5" fill="none"/><text x="90" y="50" font-family="Georgia,serif" font-weight="700" font-size="34" fill="#3b2a20">Bilan</text><text x="92" y="73" font-family="Georgia,serif" font-size="14" letter-spacing="5" fill="#8c6e5a">COFFEE</text></svg>'),
bilan2:svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 260 90"><circle cx="45" cy="45" r="33" fill="#d9a05b"/><path d="M45 19c-13 12-13 40 0 52M45 19c13 12 13 40 0 52" stroke="#3b2a20" stroke-width="5" fill="none"/><text x="90" y="50" font-family="Georgia,serif" font-weight="700" font-size="34" fill="#f5e6d3">Bilan</text><text x="92" y="73" font-family="Georgia,serif" font-size="14" letter-spacing="5" fill="#d9a05b">COFFEE</text></svg>')};

KAABE_KIT.logo=svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 80"><rect x="4" y="8" width="64" height="64" rx="15" fill="#1747b6"/><text x="36" y="53" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="40" fill="#7cc4ff">K</text><text x="82" y="55" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="38" letter-spacing="5" fill="#1747b6">KAABE</text></svg>');
KAABE_KIT.logo2=svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 250 80"><rect x="4" y="8" width="64" height="64" rx="15" fill="#7cc4ff"/><text x="36" y="53" text-anchor="middle" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="40" fill="#1747b6">K</text><text x="82" y="55" font-family="Arial,Helvetica,sans-serif" font-weight="700" font-size="38" letter-spacing="5" fill="#f7faff">KAABE</text></svg>');
/* ===== persistent store (localStorage; production = Supabase Postgres) ===== */
const KEY='kaabe.platform.v1';
let DB=null;
const now=()=>Date.now(),DAY=864e5;
function newDesign(uidv,pid,kit){const p=PRODUCTS.find(x=>x.id===pid)||DB.products.find(x=>x.id===pid);const tp=TPL[p.tpl];return {id:uid('d'),uid:uidv,pid,tpl:tp.id,tplV:tp.v,kit,name:p.name,layers:clone(tp.layers),created:now(),updated:now(),versions:[]}}
function priceOf(p,qty,vi=0){let unit=p.tiers[0][1];for(const [m,c] of p.tiers)if(qty>=m)unit=c;return unit+((p.variants[vi]||[0,0])[1]||0)}
function seed(){
 const T=now();
 DB={v:1,seq:3,inv:1,session:{uid:null,lang:'en'},
 products:clone(PRODUCTS).map(p=>({...p,published:true})),
 orgs:[{id:'o-kaabe',name:'Kaabe Stationery',type:'internal'},{id:'o-hodan',name:'Hodan Logistics',type:'customer',city:'Mogadishu'},{id:'o-bilan',name:'Bilan Coffee',type:'customer',city:'Hargeisa'}],
 users:[
  {id:'u-amina',name:'Amina Warsame',email:'amina@hodan-logistics.demo',pass:'kaabe123',role:'customer',org:'o-hodan',kit:'k-hodan',created:T-40*DAY},
  {id:'u-bilan',name:'Bilan Abdi',email:'bilan@bilan-coffee.demo',pass:'kaabe123',role:'customer',org:'o-bilan',kit:'k-bilan',created:T-60*DAY},
  {id:'u-admin',name:'Kaabe Admin',email:'admin@kaabe.demo',pass:'kaabe123',role:'admin',org:'o-kaabe'},
  {id:'u-design',name:'Sahra Ali',email:'design@kaabe.demo',pass:'kaabe123',role:'designer',org:'o-kaabe'},
  {id:'u-prod',name:'Abdirahman Nur',email:'production@kaabe.demo',pass:'kaabe123',role:'production',org:'o-kaabe'},
  {id:'u-sales',name:'Farhan Yusuf',email:'sales@kaabe.demo',pass:'kaabe123',role:'sales',org:'o-kaabe'}],
 kits:[
  {id:'k-hodan',org:'o-hodan',name:'Hodan Logistics — master',company:'Hodan Logistics',slogan:'Moving Somalia forward',primary:'#0f4c5c',secondary:'#5c7a82',accent:'#f28c28',heading:'Poppins',body:'Inter',phone:'+252 61 555 0142',email:'info@hodan-logistics.demo',website:'hodan-logistics.demo',social:'@hodanlogistics',guidelines:'Keep clear space equal to the mark height. Orange is for highlights only.',logo:LOGOS.hodan,logo2:LOGOS.hodan2,logoPx:null,updated:T-5*DAY},
  {id:'k-hodan-x',org:'o-hodan',name:'Hodan Express — sub-brand',company:'Hodan Express',slogan:'Same-day delivery in Mogadishu',primary:'#7a1f2b',secondary:'#a8646c',accent:'#f2c14e',heading:'Montserrat',body:'Inter',phone:'+252 61 555 0199',email:'express@hodan-logistics.demo',website:'express.hodan-logistics.demo',social:'',guidelines:'',logo:'',logo2:'',logoPx:null,updated:T-3*DAY},
  {id:'k-bilan',org:'o-bilan',name:'Bilan Coffee',company:'Bilan Coffee',slogan:'Roasted with care since 2019',primary:'#3b2a20',secondary:'#8c6e5a',accent:'#d9a05b',heading:'Playfair Display',body:'Lora',phone:'+252 63 400 2210',email:'hello@bilan-coffee.demo',website:'bilan-coffee.demo',social:'@bilancoffee',guidelines:'',logo:LOGOS.bilan,logo2:LOGOS.bilan2,logoPx:null,updated:T-20*DAY}],
 designs:[],carts:{},orders:[],notes:[],audit:[],leads:[],uploads:{},
 discounts:[{id:'dc1',code:'KAABE10',pct:10,active:true,note:'Welcome offer'},{id:'dc2',code:'EVENT15',pct:15,active:false,note:'Conference season'}],
 settings:{showLocal:true,rate:571,dpiMin:150,heroA:'',heroB:'',heroP:'',appBanner:'Brand a whole welcome kit in one tap.',providers:[['Development mode','active'],['ZAAD (Telesom)','awaiting merchant credentials'],['eDahab (Dahabshiil)','awaiting merchant credentials'],['Card / bank transfer','not configured']]}};
 const d1=newDesign('u-bilan','p-mug','k-bilan'),d2=newDesign('u-bilan','p-bag','k-bilan'),d3=newDesign('u-bilan','p-social','k-bilan'),d4=newDesign('u-amina','p-card','k-hodan'),d5=newDesign('u-amina','p-note','k-hodan');
 d3.layers.find(l=>l.id==='head').text='New single-origin roast';
 [d1,d2,d3,d4,d5].forEach(d=>{d.created=T-14*DAY;d.updated=T-10*DAY});
 DB.designs.push(d1,d2,d3,d4,d5);
 const it=(d,q)=>{const p=PRODUCTS.find(x=>x.id===d.pid);return {pid:d.pid,design:d.id,qty:q,vi:0,unit:priceOf(p,q),appr:T-9*DAY}};
 const o1={id:'o1',no:'KB-2026-0001',uid:'u-bilan',org:'o-bilan',status:'Production',items:[it(d1,100),it(d2,500)],disc:0,ship:2500,delivery:'Courier — Hargeisa',created:T-12*DAY,notes:'Grand re-opening, need by month end.',payment:{provider:'Development mode',status:'recorded (dev)',at:T-8*DAY},invoice:'INV-2026-0001',history:[['Quotation Requested',T-12*DAY,'Bilan Abdi'],['Quoted',T-11*DAY,'Farhan Yusuf'],['Awaiting Payment',T-10*DAY,'Bilan Abdi'],['Design Approval',T-8*DAY,'Kaabe Admin'],['Production',T-6*DAY,'Sahra Ali']],prodOk:{}};
 const o2={id:'o2',no:'KB-2026-0002',uid:'u-bilan',org:'o-bilan',status:'Quoted',items:[it(d3,5)],disc:0,ship:0,delivery:'Digital delivery',created:T-3*DAY,notes:'Five posts for the new roast launch.',payment:null,history:[['Quotation Requested',T-3*DAY,'Bilan Abdi'],['Quoted',T-2*DAY,'Farhan Yusuf']],prodOk:{}};
 const o3={id:'o3',no:'KB-2026-0003',uid:'u-amina',org:'o-hodan',status:'Quotation Requested',items:[it(d4,500),it(d5,50)],disc:0,ship:0,delivery:'Pickup — Mogadishu',created:T-1*DAY,notes:'Cards for 10 staff, notebooks for the board meeting.',payment:null,history:[['Quotation Requested',T-1*DAY,'Amina Warsame']],prodOk:{}};
 DB.orders.push(o1,o2,o3);
 DB.audit.push({at:T-12*DAY,who:'Bilan Abdi',what:'Quotation requested',ref:'KB-2026-0001'},{at:T-11*DAY,who:'Farhan Yusuf',what:'Quotation sent',ref:'KB-2026-0001'},{at:T-8*DAY,who:'Kaabe Admin',what:'Payment recorded (development mode)',ref:'KB-2026-0001'},{at:T-1*DAY,who:'Amina Warsame',what:'Quotation requested',ref:'KB-2026-0003'});
 DB.notes.push({id:uid('n'),uid:'u-bilan',at:T-2*DAY,text:'Your quotation KB-2026-0002 is ready to review.',read:false});
 return DB}
function load(){try{const s=localStorage.getItem(KEY);if(s){const x=JSON.parse(s);if(x&&x.v===1){DB=x;return}}}catch(e){}seed()}
let saveT;function persist(){clearTimeout(saveT);saveT=setTimeout(()=>{try{localStorage.setItem(KEY,JSON.stringify(DB))}catch(e){toast('Browser storage is full — remove large uploads to keep saving.')}},200)}

/* ===== accessors & business rules ===== */
const me=()=>DB.users.find(u=>u.id===DB.session.uid)||null;
const staff=u=>u&&u.role!=='customer';
const prod=id=>DB.products.find(p=>p.id===id);
const kitById=id=>DB.kits.find(k=>k.id===id)||null;
const myKits=()=>{const u=me();return u?DB.kits.filter(k=>k.org===u.org):[]};
const activeKit=()=>{const u=me();if(!u)return null;return kitById(u.kit)||myKits()[0]||null};
const viewKit=()=>activeKit()||KAABE_KIT;
const kitOf=d=>kitById(d.kit)||activeKit()||NEUTRAL;
const design=id=>DB.designs.find(d=>d.id===id);
const myDesigns=()=>{const u=me();return u?DB.designs.filter(d=>d.uid===u.id).sort((a,b)=>b.updated-a.updated):[]};
const designFor=pid=>myDesigns().find(d=>d.pid===pid);
const cart=()=>{const u=me();if(!u)return [];return DB.carts[u.id]||(DB.carts[u.id]=[])};
const local=c=>DB.settings.showLocal?`≈ SOS ${Math.round(c/100*DB.settings.rate).toLocaleString('en-US')}`:'';
function log(what,ref=''){const u=me();DB.audit.unshift({at:now(),who:u?u.name:'Guest',what,ref});if(DB.audit.length>300)DB.audit.length=300}
function notify(uidv,text){DB.notes.unshift({id:uid('n'),uid:uidv,at:now(),text,read:false})}
function notifyStaff(roles,text){DB.users.filter(u=>roles.includes(u.role)).forEach(u=>notify(u.id,text))}
function ensureDesign(pid){const u=me();let d=designFor(pid);if(!d){d=newDesign(u.id,pid,(activeKit()||{}).id||null);DB.designs.push(d);log('Design created from master',TPL[d.tpl].name+' v'+d.tplV)}return d}
function orderTotals(o){const sub=o.items.reduce((s,i)=>s+i.unit*i.qty,0);const disc=Math.round(sub*(o.disc||0)/100);return {sub,disc,ship:o.ship||0,total:sub-disc+(o.ship||0)}}
function nextNo(){DB.seq++;return 'KB-'+new Date().getFullYear()+'-'+String(DB.seq).padStart(4,'0')}
function setStatus(o,s,note){o.status=s;o.history.push([s,now(),(me()||{}).name||'System',note||'']);notify(o.uid,`Order ${o.no}: ${s}${note?' — '+note:''}`);log('Status → '+s,o.no)}
const approvedOk=(line)=>{const d=design(line.design);return !!(line.appr&&d&&line.appr>=d.updated)};
