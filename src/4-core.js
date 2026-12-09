/* ===== core utilities ===== */
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const uid=p=>p+'-'+Math.random().toString(36).slice(2,9);
const clone=o=>JSON.parse(JSON.stringify(o));
const col=v=>/^#[0-9a-f]{3,8}$/i.test(String(v||''))?v:'#000000';
const usd=c=>'$'+((c||0)/100).toLocaleString('en-US',{minimumFractionDigits:2,maximumFractionDigits:2});
const fmtD=ts=>{const d=new Date(ts);return d.toLocaleDateString('en-GB',{day:'numeric',month:'short',year:'numeric'})};
const fmtT=ts=>{const d=new Date(ts);return d.toLocaleString('en-GB',{day:'numeric',month:'short',hour:'2-digit',minute:'2-digit'})};
const initials=s=>String(s||'?').trim().split(/\s+/).slice(0,2).map(w=>w[0]||'').join('').toUpperCase()||'?';
const FONTS=['Inter','Manrope','Poppins','Montserrat','Playfair Display','Lora','Oswald'];
const fontOk=f=>FONTS.includes(f)?f:'Inter';
function lum(hex){hex=col(hex).slice(1);if(hex.length===3)hex=hex.split('').map(c=>c+c).join('');const v=[0,2,4].map(i=>{let c=parseInt(hex.substr(i,2),16)/255;return c<=.03928?c/12.92:((c+.055)/1.055)**2.4});return .2126*v[0]+.7152*v[1]+.0722*v[2]}
function contrast(a,b){const x=lum(a),y=lum(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function shade(hex,amt){hex=col(hex).slice(1);if(hex.length===3)hex=hex.split('').map(c=>c+c).join('');const n=[0,2,4].map(i=>Math.max(0,Math.min(255,Math.round(parseInt(hex.substr(i,2),16)*(1+amt)))));return '#'+n.map(v=>v.toString(16).padStart(2,'0')).join('')}

/* ===== localisation (extensible: add a language object) ===== */
const I18N={
en:{'nav.home':'Home','nav.shop':'Shop','nav.promo':'Promotional Products','nav.templates':'Design Templates','nav.studio':'Kaabe Studio','nav.corporate':'Corporate Solutions','nav.printing':'Printing Services','nav.track':'Track Order','nav.account':'My Account','nav.orders':'Orders','nav.profile':'Profile',
'hero.a':'Your brand.','hero.b':'On everything.','hero.p':'Upload your logo once and we will put it on everything — business cards, mugs, uniforms, gift boxes. You approve every design before we print, and you can follow your order all the way to your door.','cta.create':'Create your brand','cta.explore':'Explore collection',
'apply':'Apply My Brand','kit':'Brand Kit','customize':'Customize','details':'Details','addcart':'Add to cart','cart':'Cart','quote':'Request quotation','checkout':'Checkout','signin':'Sign in','signout':'Sign out','register':'Create account','search':'Search products & templates',
'h.cats':'What would you like to <em>brand</em> today?','h.popular':'Things people <em>love</em> to order','h.tpl':'Ready-made, and <em>yours</em> in a click','h.pkg':'Packages for <em>whole teams</em>','h.how':'How we <em>work together</em>','h.quote':'Planning something <em>bigger?</em>','h.support':'Talk to a <em>real person</em>',
'p.cats':'Pick a starting point. Every product already has a neutral design waiting for your logo.','p.popular':'Shown in your own brand when you have a Brand Kit.','p.tpl':'Neutral starting designs. Change anything you like — the original always stays safe.','p.pkg':'One brand, many products. You approve each item before anything is made.',
'selected':'selected','approve':'Approve artwork','approved':'Approved','from':'From','unit':'/ unit','moq':'Min. order','mydesigns':'My designs','save':'Save version','saved':'Saved','preview':'Preview','export':'Export','status':'Status','qty':'Quantity','total':'Total','subtotal':'Subtotal','empty.cart':'Your cart is empty.','track.h':'Track your order','track.ph':'Order number, e.g. KB-2026-0001',
'trust.1':'One-click branding','trust.2':'Editable templates','trust.3':'Design approval','trust.4':'Corporate quotations',
's.1':'Tell us who you are','s.1p':'Upload your logo, pick your colours, add your contacts. Once.','s.2':'Pick what you need','s.2p':'Mugs, cards, banners, gift boxes — or a whole package.','s.3':'We dress it in your brand','s.3p':'Every product fills with your identity automatically.','s.4':'Make it just right','s.4p':'Tweak anything in Kaabe Studio, or leave it to us.','s.5':'You say yes','s.5p':'Nothing is printed until you approve the artwork.','s.6':'We print and deliver','s.6p':'Follow every stage until it reaches your door.',
'ft.about':'Corporate stationery, promotional merchandise and professional printing — with your brand applied automatically.','ft.shop':'Shop','ft.services':'Services','ft.support':'Support','previewing':'Previewing with','nokit':'No Brand Kit yet','neutral':'White-label masters',
'Draft':'Draft','Quotation Requested':'Quotation Requested','Quoted':'Quoted','Awaiting Payment':'Awaiting Payment','Design Approval':'Design Approval','Production':'Production','Quality Check':'Quality Check','Ready for Delivery':'Ready for Delivery','Delivered':'Delivered','Cancelled':'Cancelled','Refunded':'Refunded'},
so:{'nav.home':'Hoyga','nav.shop':'Dukaanka','nav.promo':'Alaabta Xayeysiinta','nav.templates':'Naqshado Diyaarsan','nav.studio':'Kaabe Studio','nav.corporate':'Xalalka Shirkadaha','nav.printing':'Adeegyada Daabacaadda','nav.track':'La soco Dalabka','nav.account':'Akoonkayga','nav.orders':'Dalabaadka','nav.profile':'Akoon',
'hero.a':'Summaddaada.','hero.b':'Alaab kasta.','hero.p':'Hal mar soo geli astaantaada, waxaanu ku dhejin doonnaa wax walba — kaararka ganacsiga, koobabka, dharka shaqada iyo sanduuqyada hadiyadda. Naqshad kasta adiga ayaa ansixinaya ka hor intaanan daabicin, dalabkaagana waad la socon kartaa ilaa albaabkaaga.','cta.create':'Samee summaddaada','cta.explore':'Daalaco alaabta',
'apply':'Ku dabaq Summaddayda','kit':'Xirmada Summadda','customize':'Wax ka beddel','details':'Faahfaahin','addcart':'Ku dar dambiisha','cart':'Dambiisha','quote':'Codso qiimeyn','checkout':'U gudub bixinta','signin':'Gal','signout':'Ka bax','register':'Samee akoon','search':'Raadi alaab iyo naqshado',
'h.cats':'Maxaad maanta <em>summadeyn</em> rabtaa?','h.popular':'Waxyaabaha dadku <em>jecel yihiin</em>','h.tpl':'Diyaar ah, oo <em>adiga kuu gaar</em> ah','h.pkg':'Xirmooyin <em>kooxo dhan</em> loogu talagalay','h.how':'Sida aan <em>u wada shaqeyno</em>','h.quote':'Ma qorsheyneysaa wax <em>ka weyn?</em>','h.support':'La hadal <em>qof dhab ah</em>',
'p.cats':'Dooro meel aad ka bilowdo. Alaab kastaa waxay leedahay naqshad asal ah oo sugaysa astaantaada.','p.popular':'Waxaa lagu muujinayaa summaddaada marka aad leedahay Xirmo Summadeed.','p.tpl':'Naqshado asal ah. Wax kasta beddel — asalku had iyo jeer wuu badbaadsan yahay.','p.pkg':'Hal summad, alaab badan. Shay kasta adiga ayaa ansixinaya ka hor inta aan la samayn.',
'selected':'la doortay','approve':'Ansixi naqshadda','approved':'La ansixiyay','from':'Laga bilaabo','unit':'/ halkii','moq':'Ugu yaraan','mydesigns':'Naqshadahayga','save':'Kaydi nooc','saved':'Waa la kaydiyay','preview':'Eeg','export':'Soo saar','status':'Xaaladda','qty':'Tirada','total':'Wadarta','subtotal':'Wadar-hoosaad','empty.cart':'Dambiishaadu waa madhan tahay.','track.h':'La soco dalabkaaga','track.ph':'Lambarka dalabka, tusaale KB-2026-0001',
'trust.1':'Summadeyn hal guji ah','trust.2':'Naqshado la beddeli karo','trust.3':'Ansixinta naqshadda','trust.4':'Qiimeyn shirkadeed',
's.1':'Noo sheeg cidda aad tahay','s.1p':'Soo geli logo-gaaga, dooro midabbadaada, ku dar xiriirkaaga. Hal mar.','s.2':'Dooro waxaad u baahan tahay','s.2p':'Koobab, kaarar, banners, sanduuqyo hadiyad — ama xirmo dhan.','s.3':'Summaddaada ayaan ku labisnaa','s.3p':'Alaab kastaa waxay si toos ah u qaadataa astaantaada.','s.4':'Si fiican u hagaaji','s.4p':'Wax kasta ku beddel Kaabe Studio, ama annaga noo dhaaf.','s.5':'Adigaa oggolaanaya','s.5p':'Waxba lama daabaco ilaa aad ansixiso naqshadda.','s.6':'Waan daabacnaa oo keennaa','s.6p':'La soco marxalad kasta ilaa ay albaabkaaga gaarto.',
'ft.about':'Qalabka xafiiska, alaabta xayeysiinta iyo daabacaad xirfadeed — summaddaada si toos ah loogu dabaqay.','ft.shop':'Dukaanka','ft.services':'Adeegyada','ft.support':'Taageero','previewing':'Waxaa lagu eegayaa','nokit':'Weli Xirmo Summadeed ma jirto','neutral':'Naqshadaha asalka ah',
'Draft':'Qabyo','Quotation Requested':'Qiimeyn la codsaday','Quoted':'Qiimeyn la diray','Awaiting Payment':'Sugaya lacag bixin','Design Approval':'Ansixinta naqshadda','Production':'Wax soo saar','Quality Check':'Hubinta tayada','Ready for Delivery':'Diyaar u ah gaarsiin','Delivered':'La gaarsiiyay','Cancelled':'La joojiyay','Refunded':'Lacag celin'}};
let LANG='en';
const t=k=>(I18N[LANG]&&I18N[LANG][k])||I18N.en[k]||k;
const STAT=['Draft','Quotation Requested','Quoted','Awaiting Payment','Design Approval','Production','Quality Check','Ready for Delivery','Delivered'];

/* ===== brand bindings: semantic placeholders → Brand Kit values ===== */
const BIND={
'brand.logo.primary':k=>k.logo,'brand.logo.secondary':k=>k.logo2||k.logo,
'brand.color.primary':k=>k.primary,'brand.color.secondary':k=>k.secondary,'brand.color.accent':k=>k.accent,
'brand.companyName':k=>k.company,'brand.slogan':k=>k.slogan,'brand.font.heading':k=>k.heading,'brand.font.body':k=>k.body,
'brand.contact.phone':k=>k.phone,'brand.contact.email':k=>k.email,'brand.website':k=>k.website,
'brand.contact.all':k=>[k.phone,k.email,k.website].filter(Boolean).join('   ·   ')};
const BIND_LABEL={'brand.logo.primary':'Primary logo','brand.logo.secondary':'Secondary (reversed) logo','brand.color.primary':'Primary colour','brand.color.secondary':'Secondary colour','brand.color.accent':'Accent colour','brand.companyName':'Company name','brand.slogan':'Slogan','brand.font.heading':'Heading font','brand.font.body':'Body font','brand.contact.phone':'Phone','brand.contact.email':'Email','brand.website':'Website','brand.contact.all':'Contact line'};
const NEUTRAL={id:'neutral',name:'White-label master',company:'Your Brand',slogan:'Your slogan goes here',primary:'#5f6878',secondary:'#9aa3b2',accent:'#d5dbe5',heading:'Manrope',body:'Inter',phone:'+252 00 000 0000',email:'hello@yourbrand.com',website:'yourbrand.com',logo:'',logo2:''};
const KAABE_KIT={id:'kaabe',name:'Kaabe sample brand',company:'KAABE',slogan:'Your Brand. On Everything.',primary:'#1747b6',secondary:'#64748b',accent:'#7cc4ff',heading:'Manrope',body:'Inter',phone:'+252 61 000 0000',email:'hello@kaabe.demo',website:'kaabe.demo',logo:'',logo2:''};

/* layer constructors */
function Ly(type,id,name,x,y,w,h,o={}){const L={id,name,type,x,y,w,h,r:0,op:1,...o};for(const k of ['fill','ink','text','font','src']){const v=L[k];if(typeof v==='string'&&v.startsWith('brand.')){L[k+'Bind']=v;delete L[k]}}return L}
const Rc=(id,n,x,y,w,h,fill,o)=>Ly('rect',id,n,x,y,w,h,{fill,...o});
const Pg=(id,n,x,y,w,h,pts,fill,o)=>Ly('poly',id,n,x,y,w,h,{pts,fill,...o});
const El=(id,n,x,y,w,h,fill,o)=>Ly('ellipse',id,n,x,y,w,h,{fill,...o});
const Tx=(id,n,x,y,w,size,text,font,fill,o={})=>Ly('text',id,n,x,y,w,Math.round(size*1.3),{size,text,font,fill,weight:o.weight||(font==='brand.font.heading'?800:500),anchor:o.anchor||'start',ls:o.ls||0,...o});
const Lg=(id,n,x,y,w,h,src,fill,ink,o)=>Ly('logo',id,n,x,y,w,h,{src,fill,ink,...o});
const P='brand.color.primary',A='brand.color.accent',S2='brand.color.secondary',HF='brand.font.heading',BF='brand.font.body';

/* ===== immutable master templates (structured JSON scene data) ===== */
const TEMPLATES=[
{id:'t-card',name:'Business card — front',v:'1.0',w:1050,h:600,trim:[3.5,2],unit:'in',mock:'card',process:'Digital offset (CMYK at pre-press)',layers:[
 Rc('bg','Background',0,0,1050,600,P,{role:'bg',locked:true}),
 Pg('band','Accent band',0,420,1050,180,[[0,1],[0,.3],[1,.8],[1,1]],A),
 Lg('logo','Logo',80,80,280,150,'brand.logo.secondary',A,P),
 Tx('name','Company name',80,262,620,58,'brand.companyName',HF,'#ffffff'),
 Tx('slogan','Slogan',80,340,620,28,'brand.slogan',BF,A),
 Tx('phone','Phone',560,92,410,25,'brand.contact.phone',BF,'#ffffff',{anchor:'end'}),
 Tx('email','Email',560,134,410,25,'brand.contact.email',BF,'#ffffff',{anchor:'end'}),
 Tx('web','Website',560,176,410,25,'brand.website',BF,A,{anchor:'end',weight:700})]},
{id:'t-letter',name:'Letterhead A4',v:'1.0',w:595,h:842,trim:[8.27,11.69],unit:'in',mock:'sheet',process:'Digital or offset',layers:[
 Rc('bg','Paper',0,0,595,842,'#ffffff',{role:'bg',locked:true}),
 Rc('head','Header band',0,0,595,112,P),Rc('rule','Accent rule',0,112,595,6,A),
 Lg('logo','Logo',38,22,160,68,'brand.logo.secondary',A,P),
 Tx('name','Company name',255,32,300,21,'brand.companyName',HF,'#ffffff',{anchor:'end'}),
 Tx('slogan','Slogan',255,62,300,12,'brand.slogan',BF,A,{anchor:'end'}),
 Ly('lines','body','Letter body area',40,190,515,250,{n:9,fill:'#e4e9e5',locked:true}),
 Rc('frule','Footer rule',40,782,515,2,A),
 Tx('contact','Contact line',40,792,515,10,'brand.contact.all',BF,P,{anchor:'middle'})]},
{id:'t-note',name:'Notebook cover A5',v:'1.0',w:600,h:850,trim:[5.83,8.27],unit:'in',mock:'note',process:'Digital print + lamination',layers:[
 Rc('bg','Cover colour',0,0,600,850,P,{role:'bg',locked:true}),
 Pg('band','Accent wedge',0,520,600,330,[[0,.55],[1,0],[1,1],[0,1]],A),
 Lg('logo','Logo',150,190,300,180,'brand.logo.secondary',A,P),
 Tx('name','Company name',60,392,480,42,'brand.companyName',HF,'#ffffff',{anchor:'middle'}),
 Tx('slogan','Slogan',60,456,480,19,'brand.slogan',BF,A,{anchor:'middle'})]},
{id:'t-mug',name:'Mug wrap 330 ml',v:'1.0',w:900,h:380,trim:[8.5,3.6],unit:'in',mock:'mug',process:'Sublimation — manual colour review',manual:true,layers:[
 Rc('bg','Mug colour',0,0,900,380,P,{role:'bg',locked:true}),
 Lg('logo','Logo',340,56,220,140,'brand.logo.secondary',A,P),
 Tx('name','Company name',300,214,300,32,'brand.companyName',HF,'#ffffff',{anchor:'middle'}),
 Tx('slogan','Slogan',300,262,300,17,'brand.slogan',BF,A,{anchor:'middle'}),
 Rc('band','Base band',0,336,900,44,A),
 Tx('web','Website (back)',30,170,220,20,'brand.website',BF,A,{anchor:'middle',weight:700})]},
{id:'t-tee',name:'T-shirt front print',v:'1.0',w:400,h:400,trim:[10,10],unit:'in',mock:'tee',process:'DTF / screen print — manual review',manual:true,layers:[
 Rc('bg','Garment colour (not printed)',0,0,400,400,P,{role:'bg',print:false,locked:true}),
 Lg('logo','Logo',110,52,180,150,'brand.logo.secondary',A,P),
 Tx('name','Company name',40,226,320,38,'brand.companyName',HF,A,{anchor:'middle'}),
 Tx('slogan','Slogan',40,290,320,19,'brand.slogan',BF,'#ffffff',{anchor:'middle'})]},
{id:'t-bag',name:'Gift bag front panel',v:'1.0',w:575,h:600,trim:[9.6,10],unit:'in',mock:'bag',process:'Offset on kraft/art paper',layers:[
 Rc('bg','Panel colour',0,0,575,600,A,{role:'bg',locked:true}),
 Rc('base','Base band',0,470,575,130,P),
 Lg('logo','Logo',150,90,275,190,'brand.logo.primary',P,A),
 Tx('name','Company name',40,300,495,40,'brand.companyName',HF,P,{anchor:'middle'}),
 Tx('web','Website',40,515,495,24,'brand.website',BF,A,{anchor:'middle',weight:700})]},
{id:'t-bottle',name:'Bottle wrap 500 ml',v:'1.0',w:400,h:500,trim:[4,5],unit:'in',mock:'bottle',process:'Laser / UV print — manual review',manual:true,layers:[
 Rc('bg','Bottle colour',0,0,400,500,P,{role:'bg',locked:true}),
 Lg('logo','Logo',90,64,220,150,'brand.logo.secondary',A,P),
 Tx('name','Company name',30,236,340,32,'brand.companyName',HF,'#ffffff',{anchor:'middle'}),
 Tx('slogan','Slogan',30,292,340,17,'brand.slogan',BF,A,{anchor:'middle'}),
 Rc('band','Accent band',0,400,400,40,A)]},
{id:'t-flyer',name:'Flyer A5',v:'1.0',w:420,h:595,trim:[5.83,8.27],unit:'in',mock:'sheet',process:'Digital print, 170gsm silk',layers:[
 Rc('bg','Paper',0,0,420,595,'#ffffff',{role:'bg',locked:true}),
 Rc('top','Image panel',0,0,420,300,P),
 El('dot','Accent circle',250,-80,260,260,A,{op:.9}),
 Lg('logo','Logo',28,28,140,60,'brand.logo.secondary',A,P),
 Tx('head','Headline',28,170,360,40,'Grand opening',HF,'#ffffff'),
 Tx('sub','Sub-headline',28,232,360,17,'brand.slogan',BF,A),
 Tx('b1','Body line',28,336,364,15,'Visit our new branch this week.',BF,'#2f3f5c'),
 Tx('b2','Body line 2',28,364,364,15,'Exclusive offers for our first 100 customers.',BF,'#2f3f5c'),
 Rc('cta','Button',28,420,170,46,A,{rx:10}),
 Tx('ctat','Button label',28,432,170,16,'Learn more',HF,P,{anchor:'middle'}),
 Tx('contact','Contact line',20,552,380,10,'brand.contact.all',BF,P,{anchor:'middle'})]},
{id:'t-banner',name:'Roll-up banner 85 × 200',v:'1.0',w:425,h:1000,trim:[33.5,78.7],unit:'in',mock:'banner',process:'Large-format inkjet — manual review',manual:true,layers:[
 Rc('bg','Background',0,0,425,1000,'#ffffff',{role:'bg',locked:true}),
 Rc('top','Top panel',0,0,425,430,P),
 Pg('band','Diagonal band',0,380,425,200,[[0,1],[0,.55],[1,0],[1,.45]],A),
 Lg('logo','Logo',82,70,260,170,'brand.logo.secondary',A,P),
 Tx('name','Company name',30,272,365,38,'brand.companyName',HF,'#ffffff',{anchor:'middle'}),
 Tx('slogan','Slogan',40,640,345,28,'brand.slogan',HF,P,{anchor:'middle',weight:700}),
 Tx('web','Website',40,860,345,24,'brand.website',BF,P,{anchor:'middle',weight:700}),
 Tx('phone','Phone',40,906,345,21,'brand.contact.phone',BF,S2,{anchor:'middle'})]},
{id:'t-box',name:'Gift box lid',v:'1.0',w:600,h:600,trim:[8,8],unit:'in',mock:'box',process:'Rigid box wrap, offset',layers:[
 Rc('bg','Lid colour',0,0,600,600,A,{role:'bg',locked:true}),
 Rc('frame','Frame',30,30,540,540,'none',{stroke:P,sw:6,op:.35}),
 Lg('logo','Logo',150,110,300,200,'brand.logo.primary',P,A),
 Tx('name','Company name',60,338,480,44,'brand.companyName',HF,P,{anchor:'middle'}),
 Tx('slogan','Slogan',60,410,480,21,'brand.slogan',BF,P,{anchor:'middle',op:.8})]},
{id:'t-social',name:'Social post 1080 × 1080',v:'1.0',w:540,h:540,trim:[1080,1080],unit:'px',mock:'social',process:'Digital delivery (PNG)',layers:[
 Rc('bg','Background',0,0,540,540,P,{role:'bg',locked:true}),
 El('dot','Accent circle',300,-140,420,420,A,{op:.92}),
 Lg('logo','Logo',40,40,170,90,'brand.logo.secondary',A,P),
 Tx('head','Headline',40,250,460,44,'Big news is coming',HF,'#ffffff'),
 Tx('sub','Slogan',40,320,460,22,'brand.slogan',BF,A),
 Tx('web','Website',40,470,460,18,'brand.website',BF,'#ffffff',{op:.85})]}];
const TPL=Object.fromEntries(TEMPLATES.map(x=>[x.id,x]));
const deepFreeze=o=>{Object.freeze(o);Object.values(o).forEach(v=>{if(v&&typeof v==='object'&&!Object.isFrozen(v))deepFreeze(v)});return o};
TEMPLATES.forEach(tp=>{const ppu=tp.unit==='px'?tp.w/tp.trim[0]:tp.w/tp.trim[0];tp.ppi=tp.unit==='px'?null:ppu;tp.bleedU=tp.unit==='px'?0:Math.round(.125*ppu*10)/10;tp.safeU=tp.unit==='px'?24:Math.round(.125*ppu*10)/10;deepFreeze(tp)});

/* ===== catalogue seed ===== */
const CATS=[['stationery','Corporate Stationery','Qalabka Xafiiska'],['promo','Promotional Merchandise','Alaabta Xayeysiinta'],['clothing','Corporate Clothing','Dharka Shirkadda'],['packaging','Packaging','Baakadaha'],['marketing','Marketing & Printing','Suuqgeyn & Daabacaad'],['events','Events & Exhibitions','Munaasabado & Bandhigyo'],['gifts','Corporate Gifts','Hadiyadaha Shirkadaha'],['digital','Digital Marketing','Suuqgeyn Dijitaal ah']];
const catName=id=>{const c=CATS.find(c=>c[0]===id);return c?(LANG==='so'?c[2]:c[1]):id};
const PRODUCTS=[
{id:'p-card',sku:'KB-STA-001',name:'Business cards',cat:'stationery',tpl:'t-card',material:'400gsm matte art card',dims:'85 × 55 mm',colors:'Full colour, two-sided',method:'Digital offset',area:'Full front, bleed 3 mm',moq:100,tiers:[[100,18],[500,12],[1000,9]],stock:20000,lead:'3–4 working days',variants:[['Matte',0],['Soft-touch',4]],tag:'Bestseller',desc:'Crisp, heavyweight cards that carry your full brand identity and contact details.'},
{id:'p-letter',sku:'KB-STA-002',name:'Letterhead A4',cat:'stationery',tpl:'t-letter',material:'100gsm bond paper',dims:'210 × 297 mm',colors:'Full colour, one side',method:'Digital or offset',area:'Header and footer',moq:250,tiers:[[250,22],[1000,14],[2500,10]],stock:50000,lead:'3–5 working days',variants:[['100gsm bond',0],['120gsm premium',3]],desc:'Official correspondence paper with branded header and contact footer.'},
{id:'p-note',sku:'KB-STA-003',name:'Premium notebook A5',cat:'stationery',tpl:'t-note',material:'Hardcover, 96 lined sheets',dims:'148 × 210 mm',colors:'Cover in brand colour',method:'Digital print + matte lamination',area:'Front cover',moq:25,tiers:[[25,650],[100,540],[250,460]],stock:1800,lead:'5–7 working days',variants:[['Lined',0],['Dotted',0],['Plain',0]],tag:'Popular',desc:'A hardcover notebook with elastic closure for staff, events and gifts.'},
{id:'p-mug',sku:'KB-PRO-001',name:'Corporate mug',cat:'promo',tpl:'t-mug',material:'Ceramic, dishwasher safe',dims:'330 ml',colors:'Full wrap print',method:'Sublimation',area:'Wrap 216 × 92 mm',moq:24,tiers:[[24,520],[100,430],[250,360]],stock:1200,lead:'5–7 working days',variants:[['Gloss',0],['Matte',40]],tag:'Popular',desc:'Everyday ceramic mug with a full-wrap branded print.'},
{id:'p-bottle',sku:'KB-PRO-002',name:'Executive bottle',cat:'promo',tpl:'t-bottle',material:'Stainless steel, insulated',dims:'500 ml',colors:'Powder-coated in brand colour',method:'Laser engraving or UV print',area:'Front 100 × 125 mm',moq:24,tiers:[[24,980],[100,840],[250,720]],stock:650,lead:'7–10 working days',variants:[['UV print',0],['Laser engraved',60]],desc:'Double-walled bottle that keeps drinks cold for 24 hours.'},
{id:'p-tee',sku:'KB-CLO-001',name:'Essential T-shirt',cat:'clothing',tpl:'t-tee',material:'100% cotton, 180gsm',dims:'S – XXL',colors:'Garment in brand colour',method:'DTF or screen print',area:'Chest 25 × 25 cm',moq:20,tiers:[[20,750],[100,620],[250,510]],stock:900,lead:'7–10 working days',variants:[['T-shirt',0],['Polo shirt',250]],desc:'Soft cotton staff and event wear with a chest print.'},
{id:'p-bag',sku:'KB-PKG-001',name:'Branded gift bag',cat:'packaging',tpl:'t-bag',material:'Art paper with rope handles',dims:'24 × 25 × 10 cm',colors:'Full colour',method:'Offset + lamination',area:'Front panel',moq:100,tiers:[[100,140],[500,105],[1000,85]],stock:4000,lead:'7–10 working days',variants:[['Art paper',0],['Kraft',-10]],desc:'Retail and gift bags that carry your brand out of the door.'},
{id:'p-flyer',sku:'KB-MKT-001',name:'Flyer A5',cat:'marketing',tpl:'t-flyer',material:'170gsm silk',dims:'148 × 210 mm',colors:'Full colour, one side',method:'Digital print',area:'Full page, bleed 3 mm',moq:100,tiers:[[100,25],[500,14],[2000,8]],stock:60000,lead:'2–3 working days',variants:[['Single-sided',0],['Double-sided',6]],desc:'Promotion flyers for launches, offers and events.'},
{id:'p-banner',sku:'KB-EVT-001',name:'Roll-up banner',cat:'events',tpl:'t-banner',material:'Anti-curl PVC with stand and bag',dims:'85 × 200 cm',colors:'Full colour',method:'Large-format inkjet',area:'Full graphic',moq:1,tiers:[[1,9500],[5,8500],[10,7800]],stock:60,lead:'3–5 working days',variants:[['Standard stand',0],['Premium stand',2500]],tag:'Events',desc:'Portable exhibition banner with aluminium stand.'},
{id:'p-box',sku:'KB-GFT-001',name:'Welcome gift box',cat:'gifts',tpl:'t-box',material:'Rigid board with magnetic lid',dims:'20 × 20 × 8 cm',colors:'Lid in brand colours',method:'Offset wrap',area:'Lid top',moq:20,tiers:[[20,1400],[50,1200],[100,1050]],stock:300,lead:'10–14 working days',variants:[['Empty box',0],['With kit insert',600]],desc:'A premium box for welcome kits, VIP gifts and seasonal sets.'},
{id:'p-social',sku:'KB-DIG-001',name:'Social media post',cat:'digital',tpl:'t-social',material:'Digital file (PNG)',dims:'1080 × 1080 px',colors:'RGB',method:'Digital delivery',area:'Full canvas',moq:1,tiers:[[1,1500],[5,1200],[10,1000]],stock:9999,lead:'1–2 working days',variants:[['Single post',0],['With story size',500]],desc:'Ready-to-post branded graphics for Instagram, Facebook and LinkedIn.'}];
const BUNDLES=[
['b-startup','Startup Branding Kit','Everything a new company needs on day one.',[['p-card',500],['p-letter',250],['p-note',25],['p-social',5]]],
['b-office','Office Branding Kit','Stationery for a professional front office.',[['p-letter',1000],['p-card',1000],['p-note',50],['p-mug',48]]],
['b-welcome','Employee Welcome Kit','Make every new hire feel part of the brand.',[['p-box',20],['p-tee',20],['p-mug',24],['p-note',25],['p-bottle',24]]],
['b-gift','Corporate Gift Kit','Thoughtful gifts for clients and partners.',[['p-box',20],['p-bottle',24],['p-note',25],['p-bag',100]]],
['b-event','Conference & Event Kit','Stand out at conferences and exhibitions.',[['p-banner',2],['p-tee',50],['p-bag',200],['p-flyer',500]]],
['b-retail','Retail Branding Kit','Branded packaging and promotion for shops.',[['p-bag',500],['p-flyer',1000],['p-card',500],['p-social',10]]],
['b-exec','Premium Executive Kit','Refined gifts for leadership and VIP guests.',[['p-box',20],['p-note',25],['p-bottle',24],['p-card',250]]]];
