const ASSET=document.documentElement.dataset.asset||'';
new MutationObserver(()=>{for(const c of document.querySelectorAll('.stack td:not([data-l])')){let i=0,p=c;while(p=p.previousElementSibling)i+=p.colSpan;c.dataset.l=c.closest('table').rows[0].cells[i]?.textContent||''}}).observe(document,{childList:true,subtree:true});

{
const $=s=>document.querySelector(s);
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const r2=n=>{n=+n||0;return Math.sign(n)*Math.round(Math.abs(n)*100+1e-6)/100};
const meas=v=>{const s=String(v??'').trim().replace(/["”″]/g,'').trim();if(!s)return null;let m=s.match(/^(\d+(?:\.\d+)?)(?:[\s-]+(\d+)\/(\d+))?$/);if(m)return +m[1]+(m[2]&&+m[3]?m[2]/m[3]:0);m=s.match(/^(\d+)\/(\d+)$/);return m&&+m[2]?m[1]/m[2]:null};
const num=v=>{const n=parseFloat(String(v??'').replace(/[$,\s]/g,''));return isNaN(n)?null:n};
const money=n=>n==null||isNaN(n)?'—':(n<0?'-':'')+'$'+Math.abs(n).toLocaleString('en-CA',{minimumFractionDigits:2,maximumFractionDigits:2});
const usd=n=>n==null||isNaN(n)?'—':'US$'+(+n).toFixed(2);
const toUsd=c=>Math.round(c/fx()*1e4)/1e4,sgn=v=>(v<0?'-':'+')+money(Math.abs(v));
const uid=p=>p+'_'+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
const today=()=>{const d=new Date();return new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10)};
const addDays=(iso,n)=>{const d=new Date(iso+'T12:00:00');d.setDate(d.getDate()+n);return d.toISOString().slice(0,10)};
const fd=iso=>iso?new Date(iso+'T12:00:00').toLocaleDateString('en-CA',{month:'short',day:'numeric',year:'numeric'}):'—';
const clone=o=>JSON.parse(JSON.stringify(o));
const plural=(n,w,es)=>n+' '+w+(n===1?'':(es||'s'));
const inch=mm=>{if(!mm)return '';let t=mm/25.4,w=Math.floor(t),f=Math.round((t-w)*16);if(f===16){w++;f=0}let n=f,d=16;while(n&&n%2===0){n/=2;d/=2}return w+(f?' '+n+'/'+d:'')+'"'};

const DEF={company:'Vision Printed Blinds',tagline:'Print. Cover. Transform.',city:'Edmonton, Alberta',phone:'+1 438-866-6867',email:'info@visionprintedblinds.com',web:'visionprintedblinds.ca',signer:'Vinay Rao, Operations Manager',gstNo:'',supplier:'Hande',fx:1.40,gst:5,validDays:30,insideDeduct:5,minArea:1,expRate:75,seaRate:25,expOver:240,seaOver:180,expFx:6.7,seaFx:6.8,overLen:120,volDiv:5000,defDiscount:30,defMode:'markup',defProfit:300,defMarkup:100,nextQuote:724,nextInvoice:4826155,
terms:'5-year warranty on parts and fabric for all blinds.\nAll prices in CAD.',
invTerms:'Balance due on completion of installation.\n5-year warranty on parts and fabric for all blinds.\nThank you for choosing Vision Printed Blinds.'};
const OST=['Confirmed','Ordered from supplier','In production','Shipped','Arrived','Install booked','Installed','Closed'];
const QST=['Draft','Sent','Accepted','Declined'];
const TYPES=['Roller','Zebra','Honeycomb / cellular','Sheer','Roman','Butterfly','Vertical drapery','Vertical blinds','Outdoor zip screen','Curtains & drapery','Other'];
const UNITS={in:25.4,ft:304.8,cm:10,mm:1};
const PAYM=['e-Transfer','Cash','Card','Cheque','Other'];
const COLS={cat:'catalog',opt:'options',cus:'customers',quo:'quotes',ord:'orders',vis:'visits'};
const S={st:{...DEF},cat:[],opt:[],cus:[],quo:[],ord:[],vis:[],exp:[]};
const U={mP:'tm',mF:'All',mQ:'',mN:100,catN:150,catQ:'',catT:'All',qF:'Open',qQ:'',oF:'Active',cQ:''};
let M={kind:null},view='home';

const I=p=>`<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${p}</svg>`;
const VIEWS=[['home','Home','Home',I('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>')],
['measure','Site visits','Measure',I('<path d="M3 17 17 3l4 4L7 21z"/><path d="m7.5 12.5 2 2M10.5 9.5l2 2M13.5 6.5l2 2"/>')],
['catalog','Catalog','Catalog',I('<rect x="4" y="3" width="16" height="18" rx="1.5"/><path d="M4 8h16M4 13h16M4 18h16"/>')],
['quotes','Quotes','Quotes',I('<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h7M9 17h5"/>')],
['orders','Orders','Orders',I('<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="m3 7.5 9 4.5 9-4.5M12 12v9"/>')],
['customers','Customers','People',I('<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.8-3.6 3.4-5.5 6.5-5.5s5.7 1.9 6.5 5.5M16 4.5a3.5 3.5 0 0 1 0 7M18 14.8c1.8.7 3 2.4 3.5 5.2"/>')],
['money','Money','Money',I('<rect x="2.5" y="6" width="19" height="13" rx="2"/><path d="M2.5 10h19M6 15h4"/><path d="M6 6V4.5h12V6"/>')],
['setup','Setup','Setup',I('<path d="M4 6h9M17 6h3M4 12h3M11 12h9M4 18h11M19 18h1"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>')]];

/* ---------- lookups & maths ---------- */
const ITEM=id=>S.cat.find(c=>c.id===id);
const CUS=id=>S.cus.find(c=>c.id===id);
const cname=id=>(CUS(id)||{}).name||(id?'Deleted customer':'No customer');
const hasPrice=i=>i&&i.price!==''&&i.price!=null&&!isNaN(+i.price);
const itemLabel=(i,sep=' · ')=>i?[i.type,i.collection,i.colour,i.opacity].filter(Boolean).join(sep)+(i.code?' ('+i.code+')':''):'';
const byName=(a,b)=>(a.name||'').localeCompare(b.name||'');
let QFX=0;const fx=()=>QFX||+S.st.fx||1.4;
function initials(c){const s=((c&&(c.company||c.name))||'XX').replace(/[^A-Za-z ]/g,' ').trim().split(/\s+/);return(s.length>1?s[0][0]+s[1][0]:(s[0]||'XX').slice(0,2)).toUpperCase()}
function calcLine(l){
  const st=S.st,f=UNITS[l.unit]||25.4;let w=(meas(l.w)||0)*f,h=(meas(l.h)||0)*f;
  if(w&&l.mount==='Inside')w-=(+st.insideDeduct||0);
  if(w&&h&&l.mount==='Outside+100'){w+=100;h+=100}
  w=Math.max(0,Math.round(w));h=Math.round(h);
  const it=ITEM(l.itemId),ty=it?it.type:(l.type||''),raw=w*h/1e6,area=raw?Math.max(raw,typeMin(ty)):0;
  const base=num(l.rateCad)!=null?num(l.rateCad)/fx():num(l.rate)!=null?num(l.rate):(hasPrice(it)?+it.price:null);
  let adj=0,perPc=0;(l.opts||[]).forEach(o=>{const x=S.opt.find(p=>p.id===o);if(!x)return;const a=+x.adj||0;if(x.unit==='pc')perPc+=a;else if(x.unit==='mH')perPc+=a*h/1000;else adj+=a});
  const rate=base==null?null:base+adj,qty=Math.max(1,parseInt(l.qty)||1);
  return{w,h,raw,area,rate,perPc,qty,usd:rate==null||!area?null:(area*rate+perPc)*qty,label:it?itemLabel(it):[l.type,l.custom||'Custom item'].filter(Boolean).join(' · '),pdfLabel:it?itemLabel(it,' - '):[l.type,l.custom||'Custom item'].filter(Boolean).join(' - '),type:it?it.type:(l.type||''),it};
}
function share(total,weights){
  if(!weights||!weights.length||weights.some(w=>w==null))return null;const sum=weights.reduce((s,w)=>s+w,0),n=weights.length;
  let acc=0;return weights.map((w,i)=>{if(i===n-1)return r2(total-acc);const v=r2(sum>0?total*w/sum:total/n);acc=r2(acc+v);return v});
}
function totals(q){const p=QFX;QFX=+q.fx||0;try{return totals0(q)}finally{QFX=p}}
function totals0(q){
  const st=S.st,L=q.lines.map(l=>({...l,...calcLine(l)}));
  const missing=L.some(l=>l.usd==null),costUsd=L.reduce((s,l)=>s+(l.usd||0),0),x=fx(),ship=shipOf(q),fe=ship!=='manual'?freightEst(L):null,fr=fe?(fe.n?fe[ship]:0):num(q.freightCad)!=null?num(q.freightCad)/x:(num(q.freightUsd)||0);
  const blindsCad=r2(costUsd*x),freightCad=r2(fr*x),costCad=r2(blindsCad+freightCad),byLine=q.mode==='lines';let sub,amts;
  if(byLine){amts=L.map(l=>num(l.price)!=null?r2(num(l.price)*l.qty):null);sub=r2(amts.reduce((s,a)=>s+(a||0),0))}
  else{if(q.mode==='fixed')sub=r2(num(q.fixed)||0);else if(q.mode==='cost')sub=costCad;else if(q.mode==='markup')sub=r2(costCad*(1+(num(q.markup)||0)/100));else sub=r2(costCad+(num(q.profit)||0));amts=share(sub,L.map(l=>l.usd))}
  const dp=Math.min(95,Math.max(0,num(q.discount)||0));
  const install=q.install||'included',installAmt=install==='extra'?r2(num(q.installAmt)||0):0,gstPct=+st.gst||0;
  const T=num(q.totalIncl),target=T!=null&&T>0?r2(T/(1+gstPct/100)-installAmt):null,totalSet=target!=null&&target>0;
  if(totalSet){amts=share(target,amts&&amts.every(a=>a!=null)&&amts.some(a=>a>0)?amts:L.map(l=>l.usd));sub=target}
  const regular=dp?r2(sub/(1-dp/100)):sub,discAmt=r2(regular-sub);
  const subtotal=r2(sub+installAmt);let gst=r2(subtotal*gstPct/100),total=r2(subtotal+gst);if(totalSet){total=r2(T);gst=r2(total-subtotal)}
  const regs=amts&&amts.every(a=>a!=null)?share(regular,amts):null;
  L.forEach((l,i)=>{l.amt=amts?amts[i]:null;l.reg=regs?regs[i]:null});
  return{L,missing,costUsd:r2(costUsd),freightUsd:fr,fx:x,ship,fe,blindsCad,freightCad,costCad,sub,dp,regular,discAmt,install,installAmt,subtotal,gstPct,gst,total,profit:r2(sub-costCad),totalSet,byLine};
}
function linePrices(lines,regular){
  if(!lines.length||lines.some(l=>l.usd==null))return null;const tot=lines.reduce((s,l)=>s+l.usd,0);if(!tot)return null;
  let acc=0;return lines.map((l,i)=>{if(i===lines.length-1)return r2(regular-acc);const p=r2(regular*l.usd/tot);acc=r2(acc+p);return p});
}
const linkedOrder=q=>q&&(S.ord.find(o=>q.orderId&&o.id===q.orderId)||S.ord.find(o=>q.id&&o.quoteId===q.id));
const hasOrder=q=>!!linkedOrder(q);
const qStatus=q=>hasOrder(q)?'Accepted':q.status==='Accepted'?'Sent':((q.status==='Draft'||q.status==='Sent')&&q.valid&&q.valid<today()?'Expired':q.status);
const paidOf=o=>r2((o.payments||[]).reduce((s,p)=>s+(+p.amount||0),0));
const bal=o=>!o.t||o.status==='Cancelled'?0:r2(o.t.total-paidOf(o));
function supCad(o){const s=o.sup||{},x=(o.t&&o.t.fx)||fx(),g=(c,u)=>num(s[c])!=null?num(s[c]):num(s[u])!=null?r2(num(s[u])*x):null;return{c:g('costCad','costUsd'),f:g('freightCad','freightUsd')}}
function profitOf(o){if(!o.t)return{v:0,actual:false};const{c,f}=supCad(o),x=S.exp?jobX(o):0;if(c!=null)return{v:r2(o.t.sub-c-(f||0)-x),actual:true,noFr:f==null,x};return{v:r2(o.t.profit-x),actual:false,x}}
const pill=s=>`<span class="pill ${s==='Accepted'||s==='Closed'||s==='Quoted'?'ok':s==='Declined'||s==='Expired'||s==='Cancelled'?'bad':s==='Draft'?'':'out'}">${esc(s)}</span>`;

/* ---------- data layer ---------- */
const note=t=>{const n=$('#note');n.textContent=t;n.hidden=!t};
let tm;const toast=t=>{const e=$('#toast');e.textContent=t;e.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>e.classList.remove('on'),2600)};
const strip=o=>{const c=clone(o);delete c.id;delete c.isNew;return c};
function upsert(k,o){const a=S[k],i=a.findIndex(x=>x.id===o.id);if(i<0)a.push(clone(o));else a[i]=clone(o)}
const SB_URL='https://ztmnreynxiglsnzfrsbc.supabase.co',SB_KEY='sb_publishable_TcgvfT37R1Ut607g5UeIWg_00_Z9tzm';
const ENV=document.documentElement.dataset.env==='dev'?'dev':'live',DB=n=>(ENV==='dev'?'dev_':'')+n;
if(ENV==='dev'){document.body.classList.add('env-dev');if(!/^DEV/.test(document.title))document.title='DEV · '+document.title}
const TB={cat:DB('ops_catalog'),opt:DB('ops_options'),cus:DB('ops_customers'),quo:DB('ops_quotes'),ord:DB('ops_orders'),vis:DB('ops_visits'),exp:DB('ops_expenses')},KB=Object.fromEntries(Object.entries(TB).map(([k,v])=>[v,k]));
let sb=null,ME=null,live=null;S.cnt={quote:DEF.nextQuote,invoice:DEF.nextInvoice};
const isAdmin=()=>ME&&ME.role==='admin';
const dbErr=e=>toast(e&&(e.code==='42501'||/row-level security|permission/i.test(e.message||''))?'Your account is not allowed to change this.':'Could not save: '+((e&&e.message)||'check your connection'));
async function resync(){try{await loadAll();render()}catch(e){}}
async function put(k,o,quiet){upsert(k,o);if(!quiet)render();const{error}=await sb.from(TB[k]).upsert({id:o.id,data:strip(o)});if(error){dbErr(error);await resync();return false}return true}
async function del(k,id){S[k]=S[k].filter(x=>x.id!==id);render();const{error}=await sb.from(TB[k]).delete().eq('id',id);if(error){dbErr(error);await resync();return false}return true}
async function putSettings(p){S.st={...S.st,...p};render();const{error}=await sb.from(DB('ops_settings')).upsert({id:'main',data:clone(S.st)});if(error){dbErr(error);resync()}}
async function nextNo(kind){const{data,error}=await sb.rpc(DB('ops_next_number'),{p_kind:kind});if(error){dbErr(error);return null}return +data}
async function fetchAll(t){let all=[],from=0;for(;;){const{data,error}=await sb.from(t).select('id,data').range(from,from+999);if(error)throw error;all=all.concat(data);if(data.length<1000)break;from+=1000}return all}
async function loadAll(){
  if(!isAdmin()){
    const[st,cat,opt,ord,cus,vis]=await Promise.all([sb.rpc(DB('ops_settings_safe')),sb.rpc(DB('ops_catalog_safe')),sb.rpc(DB('ops_options_safe')),sb.rpc(DB('ops_orders_safe')),fetchAll(DB('ops_customers')),fetchAll(DB('ops_visits'))]);
    for(const x of[st,cat,opt,ord])if(x.error)throw x.error;
    const m=a=>(a||[]).map(x=>({...x.data,id:x.id}));S.st={...DEF,...(st.data||{})};S.cat=m(cat.data);S.opt=m(opt.data);S.ord=m(ord.data);S.cus=m(cus);S.vis=m(vis);S.quo=[];return}
  const[st,cn,...rest]=await Promise.all([sb.from(DB('ops_settings')).select('id,data'),sb.from(DB('ops_counters')).select('kind,value'),...Object.values(TB).map(fetchAll)]);
  if(st.error)throw st.error;S.st={...DEF,...((st.data.find(x=>x.id==='main')||{}).data||{})};
  (cn.data||[]).forEach(c=>S.cnt[c.kind]=+c.value);
  Object.keys(TB).forEach((k,i)=>{S[k]=rest[i].map(r=>({...r.data,id:r.id}))});
}
function subscribe(){
  if(live)sb.removeChannel(live);
  live=sb.channel('ops').on('postgres_changes',{event:'*',schema:'public'},p=>{
    const t=p.table,n=p.new||{},o=p.old||{};
    if(t===DB('ops_settings')){if(n.data)S.st={...DEF,...n.data}}
    else if(t===DB('ops_counters')){if(n.kind)S.cnt[n.kind]=+n.value}
    else if(KB[t]){const k=KB[t];if(p.eventType==='DELETE')S[k]=S[k].filter(x=>x.id!==o.id);else if(n.id)upsert(k,{...n.data,id:n.id})}
    render();
  }).subscribe();
}
async function start(session){
  const{data:pr,error}=await sb.from('ops_members').select('role,name,username').eq('user_id',session.user.id).maybeSingle();
  if(error||!pr){showLogin('This account has no access to the business app. Ask the admin.');await sb.auth.signOut();return}
  ME={id:session.user.id,email:session.user.email,role:pr.role,name:pr.name,username:pr.username||session.user.email};
  document.body.classList.remove('out');$('#login').hidden=true;
  try{await loadAll()}catch(e){note('Could not load your data: '+(e.message||e)+'. Refresh to try again.')}
  subscribe();route();
}
setInterval(()=>{if(ME&&!isAdmin()&&!document.hidden)loadAll().then(()=>{if(M.kind!=='order')render()}).catch(()=>{})},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&ME&&!isAdmin())loadAll().then(()=>{if(M.kind!=='order')render()}).catch(()=>{})});
function showLogin(msg,mode){
  document.body.classList.add('out');hideModal();const l=$('#login');l.hidden=false;
  const rec=mode==='recover';
  l.innerHTML=`<form class="lg" id="lgf"><span class="logo"><img src="${ASSET}logo.png" alt="Vision Printed Blinds" width="190" height="64"></span><div class="bar"></div><h1>${rec?'Set a new password':'Sign in'}</h1>
  ${rec?'':'<label>Username<input id="lg-e" type="text" autocomplete="username" autocapitalize="none" autocorrect="off" spellcheck="false" required></label>'}<label>${rec?'New password (8+ characters)':'Password'}<input id="lg-p" type="password" autocomplete="${rec?'new-password':'current-password'}" required minlength="${rec?8:1}"></label>
  <p class="err" id="lg-x">${esc(msg||'')}</p><button class="btn pri" type="submit">${rec?'Save password':'Sign in'}</button>${rec?'':'<button class="btn ghost" type="button" id="lg-f">Forgot password?</button>'}</form>`;
  $('#lgf').onsubmit=async e=>{e.preventDefault();const x=$('#lg-x');x.textContent='';
    if(rec){const{error}=await sb.auth.updateUser({password:$('#lg-p').value});if(error){x.textContent=error.message;return}toast('Password saved');const{data}=await sb.auth.getSession();if(data.session)start(data.session);return}
    const em=await loginEmail($('#lg-e').value);if(!em){x.textContent='Wrong username or password.';return}
    const{data,error}=await sb.auth.signInWithPassword({email:em,password:$('#lg-p').value});if(error){x.textContent=error.message==='Invalid login credentials'?'Wrong username or password.':error.message;return}start(data.session)};
  const f=$('#lg-f');if(f)f.onclick=async()=>{const u=$('#lg-e').value.trim(),x=$('#lg-x');if(!u){x.textContent='Type your username first, then tap Forgot password.';return}
    const em=await loginEmail(u);const done='If that username exists, a reset link is on its way to info@visionprintedblinds.ca. Open it on this device to set a new password.';if(!em){x.textContent=done;return}
    const{error}=await sb.auth.resetPasswordForEmail(em,{redirectTo:location.origin+location.pathname});x.textContent=error?(/not authori[sz]ed|smtp|sending/i.test(error.message)?'Password emails aren’t switched on yet. Ask the admin to set a new password for you in Setup.':error.message):done};
  const first=$('#login input');first&&first.focus();
}
async function loginEmail(v){v=String(v||'').trim();if(!v)return null;if(v.includes('@'))return v;try{const{data,error}=await sb.rpc('ops_login_email',{p_username:v});return error?null:data}catch(e){return null}}
async function boot(){
  if(!window.supabase){note('Could not load. Check your internet connection and refresh.');return}
  sb=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true}});
  sb.auth.onAuthStateChange((ev,s)=>{if(ev==='PASSWORD_RECOVERY')showLogin('','recover');else if(ev==='SIGNED_OUT'){ME=null;showLogin()}});
  const{data}=await sb.auth.getSession();if(data.session&&!/type=recovery/.test(location.hash))start(data.session);else if(!/type=recovery/.test(location.hash))showLogin();
}
async function saveFile(name,data){
  try{const b=data instanceof Blob?data:new Blob([data],{type:/\.csv$/.test(name)?'text/csv':/\.json$/.test(name)?'application/json':'text/plain'});const u=URL.createObjectURL(b),a=document.createElement('a');a.href=u;a.download=name;document.body.appendChild(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(u),4000)}catch(e){toast('Could not download the file')}
}
function ask(msg,yes='Yes'){return new Promise(res=>{const a=$('#ask');a.innerHTML=`<div class="askb" role="alertdialog" aria-modal="true"><p>${esc(msg)}</p><div class="acts"><button class="btn" id="askN">Cancel</button><button class="btn pri" id="askY">${esc(yes)}</button></div></div>`;a.hidden=false;const done=v=>{a.hidden=true;res(v)};$('#askY').onclick=()=>done(true);$('#askN').onclick=()=>done(false);$('#askY').focus()})}
async function copyText(t){try{await navigator.clipboard.writeText(t);toast('Copied. Paste it into your email.')}catch(e){const a=$('#ask');a.innerHTML=`<div class="askb"><p>Select all and copy:</p><textarea id="cpy">${esc(t)}</textarea><div class="acts"><button class="btn pri" id="cpyX">Done</button></div></div>`;a.hidden=false;$('#cpy').select();$('#cpyX').onclick=()=>{a.hidden=true}}}

/* ---------- views ---------- */
function render(){
  const VV=VIEWS.filter(v=>isAdmin()||!['quotes','money'].includes(v[0])),BV=VV.filter(v=>v[0]!=='setup');$('#bnav').style.gridTemplateColumns=`repeat(${BV.length},minmax(0,1fr))`;
  const nav=VV.map(([k,l,s,i])=>`<a href="#${k}" class="${view===k?'on':''}" ${view===k?'aria-current="page"':''}>${i}<span class="l">${l}</span><span class="s">${s}</span></a>`).join('');
  $('#nav').innerHTML=nav;$('#bnav').innerHTML=BV.map(([k,l,s,i])=>`<a href="#${k}" class="${view===k?'on':''}" ${view===k?'aria-current="page"':''}>${i}<span class="s">${s}</span></a>`).join('');$('#gear').innerHTML=VIEWS[VIEWS.length-1][3];
  $('#main').innerHTML=({home:vHome,measure:vMeasure,catalog:vCatalog,quotes:vQuotes,orders:vOrders,customers:vCustomers,money:vMoney,setup:vSetup})[view]();$('#bnav').classList.toggle('n7',BV.length>6);
  if(view==='setup'&&isAdmin())loadTeam();
}
function route(){const h=location.hash.slice(1);view=VIEWS.some(v=>v[0]===h)&&(isAdmin()||!['quotes','money'].includes(h))?h:'home';render();scrollTo(0,0)}

function vHomeOp(){
  const t=today(),act=S.ord.filter(o=>!['Closed','Cancelled'].includes(o.status)),meas=measured();
  const blinds=o=>(o.lines||[]).reduce((n,l)=>n+(+l.qty||1),0),grp=(name,n,rows,p)=>`<div class="ogrp"><h3><span class="dot" style="--p:${p}${p<0?';background:var(--mut)':''}"></span>${esc(name)}<span class="muted">${n}</span></h3>${rows}</div>`;
  const pre=meas.length?grp('Measured',meas.length,meas.map(v=>`<button class="orow" data-act="v-open" data-id="${esc(v.id)}"><span class="l"><b>${esc(cname(v.cusId)||'No customer yet')}</b><small>Visited ${fd(v.date)} · ${plural((v.windows||[]).length,'window')} · waiting for a quote</small></span></button>`).join(''),-1):'';
  const groups=OST.slice(0,7).map((st,i)=>{const os=act.filter(o=>o.status===st);return os.length?grp(st,os.length,os.map(o=>{const eta=(o.sup||{}).eta;return`<button class="orow" data-act="o-open" data-id="${esc(o.id)}"><span class="l"><b>${esc(cname(o.cusId))}</b><small>${esc(o.no)} · ${plural(blinds(o),'blind')}${eta?' · ETA '+fd(eta):''}</small><span class="mini" aria-hidden="true">${OST.slice(0,7).map((x,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</span></span></button>`}).join(''),i/6):''}).join('');
  const fig=(v,l)=>`<div><b>${v}</b><span>${l}</span></div>`;
  return`<section class="band hero"><div class="wrap"><p class="sub">${fd(t)} · ${esc(ME?ME.username:'')}</p><h1>${meas.length?plural(meas.length,'site visit')+' waiting for a quote':act.length?plural(act.length,'order')+' in progress':'Ready to measure'}</h1>
  <div class="figs">${fig(meas.length,'Measured, not quoted')}${fig(act.length,'Orders in progress')}${fig(S.cus.length,'Customers')}${fig(S.cat.length,'Catalog items')}</div></div></section>
  <section class="band"><div class="wrap"><div class="vh"><div><h2>Current jobs</h2><p class="sub">${meas.length||act.length?'Every job from measurement to installation, grouped by where it is now. Tap one to open it.':'Nothing in progress. Start with a site visit.'}</p></div><div class="acts"><button class="btn" data-act="c-new">New customer</button><button class="btn pri" data-act="v-new">New site visit</button></div></div>
  ${pre}${groups}</div></section>`;
}
function vHome(){
  if(!isAdmin())return vHomeOp();
  const t=today(),mon=t.slice(0,7),live=S.ord.filter(o=>o.status!=='Cancelled');
  const owed=live.filter(o=>bal(o)>0.004),owedSum=owed.reduce((s,o)=>s+bal(o),0);
  const openQ=inQuote(),openVal=openQ.reduce((s,q)=>s+totals(q).total,0),expd=openQ.filter(q=>qStatus(q)==='Expired').length,soon=openQ.filter(q=>qStatus(q)!=='Expired'&&q.valid&&q.valid<=addDays(t,7)).length;
  const act=live.filter(o=>o.status!=='Closed'),monO=live.filter(o=>(o.created||'').slice(0,7)===mon);
  const monSales=monO.reduce((s,o)=>s+o.t.total,0),monNet=monO.reduce((s,o)=>s+(o.t.sub||0),0),monPr=monO.map(profitOf),monP=monPr.reduce((s,p)=>s+p.v,0),noFr=monPr.filter(p=>p.noFr||!p.actual).length;
  const pays=[...live.flatMap(o=>o.payments||[]),...S.quo.flatMap(q=>(q.carry||{}).payments||[])].filter(p=>(p.date||'').slice(0,7)===mon),coll=pays.reduce((s,p)=>s+(+p.amount||0),0);
  const won=S.quo.filter(q=>qStatus(q)==='Accepted').length,lost=S.quo.filter(q=>['Declined','Expired'].includes(qStatus(q))).length;
  const avg=live.length?live.reduce((s,o)=>s+o.t.total,0)/live.length:0,yr=live.filter(o=>(o.created||'').slice(0,4)===t.slice(0,4)).reduce((s,o)=>s+o.t.total,0);
  const pct=v=>Math.round(v)+'%',mName=new Date(t+'T12:00').toLocaleDateString('en-CA',{month:'long'});
  const title=owedSum>0?`${money(owedSum)} to collect`:act.length?`${plural(act.length,'order')} in progress`:'Ready for your next order';
  const att=[];
  S.quo.forEach(q=>{const s=qStatus(q);if(s==='Expired')att.push([`${q.no} for ${cname(q.cusId)} expired ${fd(q.valid)}`,'Follow up','q-open',q.id]);else if(s==='Sent'&&q.valid<=addDays(t,7))att.push([`${q.no} for ${cname(q.cusId)} expires ${fd(q.valid)}`,'Follow up','q-open',q.id])});
  live.forEach(o=>{const b=bal(o),pr=profitOf(o);if(['Installed','Closed'].includes(o.status)&&b>0)att.push([`Collect ${money(b)} from ${cname(o.cusId)}`,o.no,'o-open',o.id]);if(['Installed','Closed'].includes(o.status)&&!o.invoiceNo)att.push([`No invoice yet for ${o.no}`,'Create','o-open',o.id]);if(OST.indexOf(o.status)>=1&&OST.indexOf(o.status)<4&&!(o.sup||{}).ref)att.push([`Add supplier PI for ${o.no}`,'Supplier','o-open',o.id]);if(OST.indexOf(o.status)>=1&&o.status!=='Closed'&&(pr.noFr||!pr.actual))att.push([`Add Hande ${pr.actual?'freight':'cost and freight'} for ${o.no} so profit is right`,'Supplier','o-open',o.id])});
  const np=S.cat.filter(c=>!hasPrice(c)).length;if(np)att.push([`${plural(np,'catalog item')} with no sheet price`,'Add prices','go','catalog']);
  const since=o=>{const h=(o.history||[]).filter(x=>x.s===o.status).pop(),d=h?h.d:o.created;if(!d)return'';const n=Math.round((new Date(t+'T12:00')-new Date(d+'T12:00'))/864e5);return n<=0?'since today':n===1?'since yesterday':`${n} days`};
  const blinds=o=>(o.lines||[]).reduce((s,l)=>s+(+l.qty||1),0);
  const groups=OST.slice(0,7).map((st,i)=>{const os=act.filter(o=>o.status===st);if(!os.length)return'';return`<div class="ogrp"><h3><span class="dot" style="--p:${i/6}"></span>${esc(st)}<span class="muted">${os.length}</span></h3>${os.map(o=>{const b=bal(o),eta=(o.sup||{}).eta;return`<button class="orow" data-act="o-open" data-id="${esc(o.id)}"><span class="l"><b>${esc(cname(o.cusId))}</b><small>${esc(o.no)} · ${plural(blinds(o),'blind')} · ${since(o)}${eta?' · ETA '+fd(eta):''}</small><span class="mini" aria-hidden="true">${OST.slice(0,7).map((x,j)=>`<i class="${j<=i?'on':''}"></i>`).join('')}</span></span><span class="r"><b>${money(o.t.total)}</b><small class="${b>0.004?'warn':''}">${b>0.004?'owes '+money(b):'paid'}</small></span></button>`}).join('')}</div>`}).join('');
  const meas=measured(),inq=inQuote(),grp=(name,n,rows)=>`<div class="ogrp"><h3><span class="dot" style="--p:0;background:var(--mut)"></span>${esc(name)}<span class="muted">${n}</span></h3>${rows}</div>`;
  const pre=(meas.length?grp('Measured',meas.length,meas.map(v=>`<button class="orow" data-act="v-open" data-id="${esc(v.id)}"><span class="l"><b>${esc(cname(v.cusId)||'No customer yet')}</b><small>Visited ${fd(v.date)} · ${plural((v.windows||[]).length,'window')} · not quoted yet</small></span><span class="r"><small class="link">Make quote →</small></span></button>`).join('')):'')+(inq.length?grp('In quote',inq.length,inq.map(q=>`<button class="orow" data-act="q-open" data-id="${esc(q.id)}"><span class="l"><b>${esc(cname(q.cusId))}</b><small>${esc(q.no)} · ${plural(blindsQ(q),'blind')} · ${esc(qStatus(q))} · valid until ${fd(q.valid)}${q.carry?' · back from order'+(paidQ(q)?', '+money(paidQ(q))+' paid':''):''}</small></span><span class="r"><b>${money(totals(q).total)}</b><small class="link">Open to accept</small></span></button>`).join('')):'');
  const closed=live.filter(o=>o.status==='Closed').length;
  const fig=(v,l,sub,cls='')=>`<div><b class="${cls}">${v}</b><span>${l}</span>${sub?`<small>${sub}</small>`:''}</div>`;
  return`<section class="band hero"><div class="wrap"><p class="sub">${fd(t)}</p><h1>${title}</h1>
  <div class="figs">
  ${fig(money(owedSum),'Owed by customers',owed.length?plural(owed.length,'order'):'Nothing owed')}
  ${fig(money(coll),'Collected in '+mName,plural(pays.length,'payment'))}
  ${fig(money(monSales),'Sold in '+mName,plural(monO.length,'order')+' · incl. GST')}
  ${fig(money(monP),'Profit in '+mName,monNet?pct(monP/monNet*100)+' margin'+(noFr?' · '+plural(noFr,'order')+' without freight':''):'—')}
  ${fig(money(openVal),'Open quotes',plural(openQ.length,'quote')+(expd?' · '+expd+' expired':'')+(soon?' · '+soon+' expiring this week':''))}
  ${fig(won+lost?pct(won/(won+lost)*100):'—','Quotes won',won+lost?`${won} of ${won+lost} decided`:'None decided yet')}
  ${fig(String(act.length),'Orders in progress',closed?plural(closed,'order')+' closed':'None closed yet')}
  ${fig(money(avg),'Average order',money(yr)+' sold in '+t.slice(0,4))}
  </div></div></section>
  <section class="band"><div class="wrap"><div class="vh"><div><h2>Current jobs</h2><p class="sub">${act.length||meas.length||inq.length?'Every job from measurement to installation, grouped by where it is now. Tap one to open it.':'Nothing in progress. Start with a site visit.'}</p></div><div class="acts"><button class="btn" data-act="v-new">New site visit</button><button class="btn pri" data-act="q-new">New quote</button></div></div>
  ${pre}${groups}${closed?`<p style="margin-top:8px"><button class="btn sm ghost" data-act="go" data-id="orders">See ${plural(closed,'closed order')} →</button></p>`:''}
  <h3 style="margin-top:28px">Needs attention</h3>${att.length?`<ul class="att">${att.map(a=>`<li><button data-act="${a[2]}" data-id="${esc(a[3])}"><span>${esc(a[0])}</span><span class="muted nw">${esc(a[1])} →</span></button></li>`).join('')}</ul>`:'<p class="muted">All clear.</p>'}</div></section>`;
}

function catRows(){
  const q=U.catQ.toLowerCase(),x=fx();
  const L=S.cat.filter(c=>(U.catT==='All'||c.type===U.catT)&&(!q||[c.code,c.collection,c.colour,c.type,c.style,c.opacity,c.size,c.supplier].join(' ').toLowerCase().includes(q))).sort((a,b)=>(a.type||'').localeCompare(b.type||'')||(a.collection||'').localeCompare(b.collection||''));
  if(!L.length)return`<div class="empty">${S.cat.length?'No items match.':'No supplier items yet. Add one, or import your supplier price sheet.'}</div>`;
  const total=L.length;L.splice(U.catN||150);
  return`<table class="stack"><thead><tr><th>Product</th><th>Code</th><th>Colour</th><th>Light</th>${isAdmin()?'<th class="num">CAD/m²</th><th class="num">CAD/sq ft</th>':''}<th>Supplier</th></tr></thead><tbody>${L.map(c=>`<tr ${isAdmin()?`data-act="cat-edit" data-id="${esc(c.id)}" tabindex="0"`:''}><td><b>${esc(c.collection||'—')}</b><br><span class="muted">${esc([c.type,c.style,c.size].filter(Boolean).join(' · '))}</span></td><td class="nw">${esc(c.code)}</td><td>${esc(c.colour)}</td><td>${esc(c.opacity)}</td>${isAdmin()?`<td class="num">${hasPrice(c)?money(c.price*x):'<span class="warn">Needs price</span>'}</td><td class="num">${hasPrice(c)?money(c.price*x/10.7639):''}</td>`:''}<td>${esc(c.supplier)}</td></tr>`).join('')}</tbody></table>${total>L.length?`<p class="muted" style="margin-top:12px">Showing ${L.length} of ${total}. Search or pick a type to narrow it down, or <button class="btn sm" data-act="cat-more">show more</button></p>`:''}`;
}
function vCatalog(){
  const types=['All',...new Set(S.cat.map(c=>c.type).filter(Boolean))];
  return`<section class="band"><div class="wrap"><div class="vh"><div><h1>Supplier catalog</h1><p class="sub">${plural(S.cat.length,'item')} you can order.${isAdmin()?` All prices are in CAD, converted from the supplier's US$ at ${fx().toFixed(2)} (change the rate in Setup).`:''}</p></div><div class="acts">${isAdmin()?'<button class="btn" data-act="cat-import">Import price sheet</button>':''}${isAdmin()?'<button class="btn" data-act="cat-export">Export CSV</button>':''}${isAdmin()?'<button class="btn pri" data-act="cat-new">Add item</button>':''}</div></div>
  <div class="tools"><input id="catQ" type="search" placeholder="Search code, collection, colour" value="${esc(U.catQ)}" aria-label="Search catalog"><div class="chips">${types.map(t=>`<button class="chip ${U.catT===t?'on':''}" data-act="f-type" data-id="${esc(t)}">${esc(t)}</button>`).join('')}</div></div>
  <div id="catList">${catRows()}</div>
  <div class="vh" style="margin-top:36px"><div><h2>Options and add-ons</h2><p class="sub">Headrails, bottom rails and chains are offered as choices on each window. Add-ons show as tick boxes.${isAdmin()?' Amounts are in CAD. A per-m² amount is added to the fabric rate.':''}</p></div>${isAdmin()?'<button class="btn" data-act="opt-new">Add option</button>':''}</div>
  ${S.opt.length?`<table class="stack" style="margin-top:12px"><thead><tr><th>Option</th><th>Choice</th><th>Applies to</th>${isAdmin()?'<th class="num">CAD</th><th>Notes</th>':''}</tr></thead><tbody>${S.opt.slice().sort((a,b)=>gIdx(a)-gIdx(b)||(a.applies||'').localeCompare(b.applies||'')||(a.name||'').localeCompare(b.name||'')).map(o=>`<tr ${isAdmin()?`data-act="opt-edit" data-id="${esc(o.id)}" tabindex="0"`:''}><td><b>${esc(o.name)}</b></td><td>${esc(GL[o.group]||'Add-on')}</td><td>${esc(String(o.applies||'All').split(',').map(x=>x.trim()).filter(Boolean).join(', '))}</td>${isAdmin()?`<td class="num">${sgn((+o.adj||0)*fx())}${UNIT[o.unit||'sqm']}</td><td class="muted">${esc(o.notes)}</td>`:''}</tr>`).join('')}</tbody></table>`:'<div class="empty" style="margin-top:12px">No options yet.</div>'}
  </div></section>`;
}

function qRows(){
  const s=U.qQ.toLowerCase();
  const L=S.quo.filter(q=>{const st=qStatus(q);return(U.qF==='All'||(U.qF==='Open'?['Draft','Sent'].includes(st):U.qF==='Closed'?['Declined','Expired'].includes(st):st===U.qF))&&(!s||(q.no+' '+cname(q.cusId)).toLowerCase().includes(s))}).sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.no||'').localeCompare(a.no||''));
  if(!L.length)return'<div class="empty">No quotes here.</div>';
  return`<table class="stack"><thead><tr><th>Quote</th><th>Customer</th><th>Date</th><th>Valid until</th><th>Status</th><th class="num">Total</th><th class="num">Profit</th></tr></thead><tbody>${L.map(q=>{const t=totals(q);return`<tr data-act="q-open" data-id="${esc(q.id)}" tabindex="0"><td class="nw"><b>${esc(q.no)}</b></td><td>${esc(cname(q.cusId))}</td><td class="nw">${fd(q.date)}</td><td class="nw">${fd(q.valid)}</td><td>${pill(qStatus(q))}</td><td class="num">${money(t.total)}</td><td class="num ${t.profit<0?'warn':''}">${t.missing&&q.mode!=='fixed'?'—':money(t.profit)}</td></tr>`}).join('')}</tbody></table>`;
}
function vQuotes(){
  return`<section class="band"><div class="wrap"><div class="vh"><div><h1>Quotes</h1><p class="sub">Build room-by-room quotes from the supplier sheet, send the PDF, and turn accepted quotes into orders.</p></div><button class="btn pri" data-act="q-new">New quote</button></div>
  <div class="tools"><input id="qQ" type="search" placeholder="Search number or customer" value="${esc(U.qQ)}" aria-label="Search quotes"><div class="chips">${['Open','Accepted','Closed','All'].map(f=>`<button class="chip ${U.qF===f?'on':''}" data-act="f-q" data-id="${f}">${f==='Closed'?'Declined / expired':f}</button>`).join('')}</div></div><div id="qList">${qRows()}</div></div></section>`;
}

function oCard(o){const i=OST.indexOf(o.status),b=bal(o);return`<button class="ocard" data-act="o-open" data-id="${esc(o.id)}"><span class="vh" style="align-items:center"><b>${esc(cname(o.cusId))}</b>${pill(o.status)}</span><small>${esc(o.no)} · ${plural(o.lines.reduce((s,l)=>s+(+l.qty||1),0),'blind')} · since ${fd(o.created)}</small><div class="prog">${OST.map((s,j)=>`<i class="${j<=i?'f':''}"></i>`).join('')}</div>${o.t?`<span class="vh"><span>${money(o.t.total)}</span><span class="${b>0?'warn':'muted'}">${b>0?'Owes '+money(b):'Paid'}</span></span>`:`<small>${(o.sup||{}).eta?'ETA '+fd(o.sup.eta):''}</small>`}</button>`}
const paidQ=q=>r2(((q.carry||{}).payments||[]).reduce((s,p)=>s+(+p.amount||0),0));
const blindsQ=q=>(q.lines||[]).reduce((s,l)=>s+(parseInt(l.qty)||1),0);
const visQuote=v=>S.quo.find(q=>q.id===v.quoteId)||S.quo.find(q=>q.visitId===v.id);
const visStatus=v=>v.status==='Quoted'&&(!isAdmin()||visQuote(v))?'Quoted':'Measured';
const measured=()=>S.vis.filter(v=>visStatus(v)==='Measured').sort((a,b)=>(b.date||'').localeCompare(a.date||''));
const inQuote=()=>isAdmin()?S.quo.filter(q=>['Draft','Sent','Expired'].includes(qStatus(q))).sort((a,b)=>(b.date||'').localeCompare(a.date||'')):[];
function vCard(v){return`<button class="ocard" data-act="v-open" data-id="${esc(v.id)}"><span class="vh" style="align-items:center"><b>${esc(cname(v.cusId)||'No customer yet')}</b><span class="pill">Measured</span></span><small>Visited ${fd(v.date)} · ${plural((v.windows||[]).length,'window')}${v.address?' · '+esc(v.address):''}</small><span class="vh"><span class="muted">Not quoted yet</span>${isAdmin()?'<span class="link">Make quote →</span>':''}</span></button>`}
function qCard(q){const t=totals(q);return`<button class="ocard" data-act="q-open" data-id="${esc(q.id)}"><span class="vh" style="align-items:center"><b>${esc(cname(q.cusId))}</b>${pill(qStatus(q))}</span><small>${esc(q.no)} · ${plural(blindsQ(q),'blind')} · valid until ${fd(q.valid)}${q.carry?' · back from order'+(paidQ(q)?', '+money(paidQ(q))+' paid':''):''}</small><span class="vh"><span>${money(t.total)}</span><span class="link">Open to accept →</span></span></button>`}
function vOrders(){
  const f=U.oF,adm=isAdmin(),meas=measured(),inq=inQuote();
  const ords=st=>S.ord.filter(o=>o.status===st).sort((a,b)=>(b.created||'').localeCompare(a.created||''));
  const PRE=['Measured',...(adm?['In quote']:[])],cnt=st=>st==='Measured'?meas.length:st==='In quote'?inq.length:ords(st).length;
  const cards=st=>st==='Measured'?meas.map(vCard).join(''):st==='In quote'?inq.map(qCard).join(''):ords(st).map(oCard).join('');
  let body;
  if(f==='Active'){const live=[...PRE,...OST.filter(x=>x!=='Closed')].filter(cnt);body=live.length?live.map(st=>`<h3 class="stg">${esc(st)}<span class="muted">${cnt(st)}</span></h3><div class="cards">${cards(st)}</div>`).join(''):'<div class="empty">Nothing in progress. Start with a site visit.</div>'}
  else if(f==='All'){const L=S.ord.slice().sort((a,b)=>(b.created||'').localeCompare(a.created||''));body=L.length?`<div class="cards">${L.map(oCard).join('')}</div>`:'<div class="empty">No orders yet. Accept a quote to start one.</div>'}
  else body=cnt(f)?`<div class="cards">${cards(f)}</div>`:'<div class="empty">Nothing here.</div>';
  return`<section class="band"><div class="wrap"><div class="vh"><div><h1>Orders</h1><p class="sub">Every job, from measurement and quote to installation and final payment. Tap a card to open it.</p></div>${adm?'<div class="acts"><button class="btn" data-act="v-new">New site visit</button><button class="btn pri" data-act="q-new">New quote</button></div>':''}</div>
  <div class="tools"><div class="chips">${['Active',...PRE,...OST,'Cancelled','All'].filter(x=>['Active','All'].includes(x)||cnt(x)).map(x=>`<button class="chip ${f===x?'on':''}" data-act="f-o" data-id="${esc(x)}">${esc(x)}${!['Active','All'].includes(x)?' '+cnt(x):''}</button>`).join('')}</div></div>
  ${body}</div></section>`;
}

function cRows(){
  const s=U.cQ.toLowerCase(),L=S.cus.filter(c=>!s||[c.name,c.company,c.phone,c.email,c.address].join(' ').toLowerCase().includes(s)).sort(byName);
  if(!L.length)return`<div class="empty">${S.cus.length?'No customers match.':'No customers yet.'}</div>`;
  return`<table class="stack"><thead><tr><th>Name</th><th>Phone</th><th>Email</th>${isAdmin()?'<th class="num">Quotes</th>':''}<th class="num">Orders</th>${isAdmin()?'<th class="num">Owes</th>':''}</tr></thead><tbody>${L.map(c=>{const os=S.ord.filter(o=>o.cusId===c.id),b=os.reduce((s,o)=>s+bal(o),0);return`<tr data-act="c-open" data-id="${esc(c.id)}" tabindex="0"><td><b>${esc(c.name)}</b>${c.company?`<br><span class="muted">${esc(c.company)}</span>`:''}</td><td class="nw">${esc(c.phone)}</td><td>${esc(c.email)}</td>${isAdmin()?`<td class="num">${S.quo.filter(q=>q.cusId===c.id).length}</td>`:''}<td class="num">${os.length}</td>${isAdmin()?`<td class="num ${b>0?'warn':''}">${b>0?money(b):''}</td>`:''}</tr>`}).join('')}</tbody></table>`;
}
function vCustomers(){return`<section class="band"><div class="wrap"><div class="vh"><div><h1>Customers</h1><p class="sub">Contacts, their quotes and what they still owe.</p></div><button class="btn pri" data-act="c-new">Add customer</button></div><div class="tools"><input id="cQ" type="search" placeholder="Search name, phone, address" value="${esc(U.cQ)}" aria-label="Search customers"></div><div id="cList">${cRows()}</div></div></section>`}

const SF=[['Business details',[['company','Business name'],['tagline','Tagline'],['city','City / region'],['phone','Phone'],['email','Email'],['web','Website'],['signer','Signature line'],['gstNo','GST number (optional)']]],
['Shipping estimate (from Hande)',[['expRate','Express rate (CNY per kg)','n'],['expOver','Express oversize fee (CNY per box)','n'],['expFx','Express CNY per US$','n'],['seaRate','Sea rate (CNY per kg)','n'],['seaOver','Sea oversize fee (CNY per box)','n'],['seaFx','Sea CNY per US$','n'],['overLen','Oversize box length over (cm)','n'],['volDiv','Volume weight divisor','n']]],
['Pricing',[['supplier','Main supplier'],['fx','US$ to CAD rate (converts supplier prices)','n'],['gst','GST %','n'],['validDays','Quote valid for (days)','n'],['insideDeduct','Inside-mount width deduction (mm)','n'],['minArea','Minimum billed area per blind (m²; zip screens 3)','n'],['defMode','Default pricing','mode'],['defMarkup','Default markup on cost (%)','n'],['defProfit','Default target profit ($)','n'],['defDiscount','Default discount shown (%)','n']]],
];
const modeSel=(v,attr,lines)=>`<select ${attr}>${[['cost','Supplier cost only (add profit later)'],['markup','Markup on cost (%)'],['profit','Target profit ($)'],['fixed','Fixed price before GST'],...(lines?[['lines','Set per window']]:[])].map(([k,l])=>`<option value="${k}" ${v===k?'selected':''}>${l}</option>`).join('')}</select>`;
async function loadTeam(){const b=$('#team');if(!b)return;const{data,error}=await sb.from('ops_members').select('username,role,name').order('role');if(error){b.innerHTML='<p class="err">Could not load the team.</p>';return}
  b.innerHTML=`<p class="muted" style="margin-top:0">Sign in with these usernames. “Forgot password” sends the reset link to info@visionprintedblinds.ca, or set a new password here.</p>`+data.map(m=>`<div class="tm"><div><b>${esc(m.username||'')}</b> · ${m.role==='admin'?'Admin':'Operator'}</div><div class="grid g4"><label>Username<input data-tm-user="${esc(m.username)}" value="${esc(m.username)}" autocapitalize="none" spellcheck="false"></label><label>New password (8+)<input type="password" autocomplete="new-password" data-tm-pw="${esc(m.username)}"></label><button class="btn" style="align-self:end" data-act="tm-save" data-id="${esc(m.username)}">Save</button></div></div>`).join('')}
async function tmSave(u){const nu=($(`[data-tm-user="${CSS.escape(u)}"]`)||{}).value||'',pw=($(`[data-tm-pw="${CSS.escape(u)}"]`)||{}).value||'';let did=[];
  if(nu.trim()&&nu.trim()!==u){const{error}=await sb.rpc('ops_set_username',{p_old:u,p_new:nu.trim()});if(error){toast(error.message);return}did.push('username');if(ME&&ME.username===u)ME.username=nu.trim()}
  if(pw){const{error}=await sb.rpc('ops_set_password',{p_username:nu.trim()||u,p_password:pw});if(error){toast(error.message);return}did.push('password')}
  if(!did.length){toast('Nothing to change');return}toast('Saved '+did.join(' and ')+' for '+(nu.trim()||u));loadTeam()}
function fxSetup(){const st=S.st,a=!!st.fxAuto;
  return`<div class="fxbox span4"><div class="grid g4"><label>US$ to CAD rate${a?' (automatic)':''}<input data-st="fx" inputmode="decimal" value="${esc(st.fx)}" ${a?'readonly':''}></label><label class="ck" style="align-self:end"><input type="checkbox" data-st="fxAuto" ${a?'checked':''}> Update every day from the Bank of Canada</label><label>Add to bank rate (%)<input data-st="fxMargin" inputmode="decimal" value="${esc(st.fxMargin??0)}" placeholder="0"></label><button class="btn" style="align-self:end" data-act="fx-now">Update now</button></div>
  <p class="muted" style="font-size:13px;margin:8px 0 0">${st.fxBank?`Bank of Canada: <b>${(+st.fxBank).toFixed(4)}</b> on ${fd(st.fxDate)}${a&&+st.fxMargin?` + ${st.fxMargin}% = ${(+st.fx).toFixed(4)}`:''}. `:''}Checked every weekday after the bank publishes (about 2:30 pm Edmonton time). Draft quotes use today’s rate; a quote keeps its rate from the moment it is sent, and orders keep their quote’s rate.</p></div>`}
async function fxNow(){toast('Checking the Bank of Canada…');const{data,error}=await sb.rpc('ops_fx_refresh',{p_env:document.documentElement.dataset.env==='dev'?'dev':'live'});if(error){toast('Could not get the rate: '+error.message);return}
  const{data:d}=await sb.from(DB('ops_settings')).select('data').eq('id','main').maybeSingle();if(d&&d.data)S.st={...DEF,...d.data};render();
  toast(`Bank of Canada ${(+data.bank).toFixed(4)} on ${fd(data.date)}${data.auto?' · now using '+(+data.fx).toFixed(4):' · automatic updates are off, so the rate wasn’t changed'}`)}
function vSetup(){
  const st=S.st,acct=`<h3>Your account</h3><div class="box"><p>Username <b>${esc(ME?ME.username:'')}</b> · ${ME&&ME.role==='admin'?'Admin':'Operator'}</p><div class="grid g4" style="margin-top:12px"><label class="span2">New password (8+ characters)<input id="pw1" type="password" autocomplete="new-password"></label><button class="btn" style="align-self:end" data-act="pw-save">Change password</button><button class="btn ghost" style="align-self:end" data-act="sign-out">Sign out</button></div></div>`;
  if(!isAdmin())return`<section class="band"><div class="wrap"><h1>Setup</h1><p class="sub">Business details, prices and numbering are managed by the admin.</p>${acct}</div></section>`;
  return`<section class="band"><div class="wrap"><div class="vh"><div><h1>Setup</h1><p class="sub">Your details on quotes and invoices, pricing defaults and numbering.</p></div><button class="btn pri" data-act="st-save">Save setup</button></div>${acct}<h3>Team</h3><div class="box" id="team"><p class="muted">Loading…</p></div>
  ${SF.map(([h,fs])=>`<h3>${h}</h3><div class="grid g4">${fs.map(([k,l,t])=>k==='fx'?fxSetup():`<label>${l}${t==='mode'?modeSel(st[k],`data-st="${k}"`):`<input data-st="${k}" ${t==='n'?'inputmode="decimal"':''} value="${esc(st[k])}">`}</label>`).join('')}</div>`).join('')}
  <h3>Numbering</h3><div class="grid g4"><label>Next quote number<input id="cn-quote" inputmode="numeric" value="${esc(S.cnt.quote)}"></label><label>Next invoice number<input id="cn-invoice" inputmode="numeric" value="${esc(S.cnt.invoice)}"></label></div>
  <h3>Printed terms</h3><div class="grid g4"><label class="span2">On quotes<textarea rows="4" data-st="terms">${esc(st.terms)}</textarea></label><label class="span2">On invoices<textarea rows="4" data-st="invTerms">${esc(st.invTerms)}</textarea></label></div>
  <h3>Backup</h3><p class="muted" style="margin-bottom:10px">Download everything (catalog, customers, quotes, orders) as one file.</p><button class="btn" data-act="st-backup">Download backup</button>
  </div></section>`;
}

/* ---------- modal plumbing ---------- */
function showModal(h){$('#sheet').innerHTML=h;$('#modal').hidden=false;document.body.classList.add('lock');const f=$('#sheet .x');f&&f.focus()}
function hideModal(){QFX=0;$('#modal').hidden=true;document.body.classList.remove('lock');M={kind:null}}
async function closeModal(){if(M.kind==='visit'){const v=M.v;if(M.dirty&&(v.cusId||visHas(v)))await saveVisit(true);hideModal();return}if(M.dirty&&!(await ask('Close without saving your changes?','Close without saving')))return;hideModal()}
const head=(eb,t,sub)=>`<div class="mh"><div><p>${esc(eb)}</p><h2>${esc(t)}</h2>${sub?`<p>${esc(sub)}</p>`:''}</div><button class="x" data-act="close" aria-label="Close">×</button></div>`;
const val=id=>{const e=document.getElementById(id);return e?e.value.trim():''};

/* ---------- catalog ---------- */
function openCat(id){
  const c=id?S.cat.find(x=>x.id===id):{supplier:S.st.supplier,type:'Roller'};M={kind:'cat',id:id||null};
  const f=(k,l,a='')=>`<label>${l}<input id="ci-${k}" value="${esc(c[k])}" ${a}></label>`;
  showModal(head('Supplier catalog',id?(c.collection||c.code||'Item'):'New item')+`<div class="mb"><div class="grid g3">
  ${f('supplier','Supplier')}<label>Product type<select id="ci-type">${[...new Set([...TYPES,c.type].filter(Boolean))].map(t=>`<option ${t===c.type?'selected':''}>${esc(t)}</option>`).join('')}</select></label>${f('collection','Collection / fabric')}
  ${f('style','Style (Bottom up, TDBU…)')}${f('code','Item code')}${f('colour','Colour')}${f('opacity','Light control (blackout, 3%…)')}${f('size','Size (vane / cell)')}
  <label>Price (CAD per m²)<input id="ci-pcad" inputmode="decimal" value="${hasPrice(c)?r2(c.price*fx()):''}" data-o="${hasPrice(c)?r2(c.price*fx()):''}"></label>${f('minW','Min width (mm)','inputmode="numeric"')}${f('maxW','Max width (mm)','inputmode="numeric"')}${f('minH','Min height (mm)','inputmode="numeric"')}${f('maxH','Max height (mm)','inputmode="numeric"')}${f('maxArea','Max area (m²)','inputmode="decimal"')}
  <label class="full">Notes<textarea id="ci-notes" rows="2">${esc(c.notes)}</textarea></label></div><p class="calc" id="ciCad"></p></div>
  <div class="mf"><span>${id?`<button class="btn danger ghost" data-act="cat-del">Delete item</button>`:''}</span><div class="acts"><button class="btn" data-act="close">Cancel</button><button class="btn pri" data-act="cat-save">Save item</button></div></div>`);
  ciCad();
}
function ciCad(){const p=num(val('ci-pcad')),e=$('#ciCad');if(e)e.textContent=p==null?'No price yet: quotes using this item will not show a cost.':`${money(p/10.7639)} CAD per sq ft · supplier sheet US$${(p/fx()).toFixed(2)} per m² at ${fx().toFixed(2)}`}
async function saveCat(){
  const o={id:M.id||uid('i')};Object.assign(o,clone(M.id?ITEM(M.id)||{}:{}),{id:o.id});for(const k of['supplier','type','style','collection','code','colour','opacity','size','notes'])o[k]=val('ci-'+k);
  const pe=$('#ci-pcad'),pc=num(pe.value);if(pe.value.trim()!==pe.dataset.o)o.price=pc==null?'':toUsd(pc);for(const k of['minW','maxW','minH','maxH','maxArea'])o[k]=num(val('ci-'+k))||'';
  if(!o.code&&!o.collection){toast('Add a code or collection');return}
  hideModal();if(await put('cat',o))toast('Item saved');
}
async function delCat(){const used=S.quo.some(q=>q.lines.some(l=>l.itemId===M.id));if(!(await ask(used?'This item is on some quotes. Those lines will lose their price. Delete anyway?':'Delete this item?','Delete')))return;const id=M.id;hideModal();del('cat',id)}
function openOpt(id){
  const o=id?S.opt.find(x=>x.id===id):{applies:'All',adj:0,group:'Other'};M={kind:'opt',id:id||null};
  showModal(head('Option',id?o.name:'New option')+`<div class="mb"><div class="grid g4"><label>Name<input id="op-name" value="${esc(o.name)}" placeholder="Steel chain"></label><label>Price change (CAD, minus to reduce)<input id="op-adj" inputmode="decimal" value="${+o.adj?r2(o.adj*fx()):0}" data-o="${+o.adj?r2(o.adj*fx()):0}"></label><label>Charged<select id="op-unit">${[['sqm','per m²'],['pc','per blind'],['mH','per metre of height']].map(([k,l])=>`<option value="${k}" ${k===(o.unit||'sqm')?'selected':''}>${l}</option>`).join('')}</select></label><label>Choice list<select id="op-group">${[...GROUPS,'Other'].map(g=>`<option value="${g}" ${g===(o.group||'Other')?'selected':''}>${esc(GL[g]||'Add-on (tick box)')}</option>`).join('')}</select></label><label class="span2">Applies to (blind types, comma-separated, or All)<input id="op-applies" value="${esc(o.applies||'All')}" list="typesL"><datalist id="typesL">${['All',...new Set(S.cat.map(c=>c.type))].map(t=>`<option value="${esc(t)}">`).join('')}</datalist></label><label>Only for style (optional)<input id="op-style" value="${esc(o.style)}" placeholder="e.g. TDBU"></label><label class="full">Notes<input id="op-notes" value="${esc(o.notes)}"></label></div></div>
  <div class="mf"><span>${id?'<button class="btn danger ghost" data-act="opt-del">Delete</button>':''}</span><div class="acts"><button class="btn" data-act="close">Cancel</button><button class="btn pri" data-act="opt-save">Save option</button></div></div>`);
}
async function saveOpt(){const ae=$('#op-adj'),old=M.id&&S.opt.find(x=>x.id===M.id);const o={id:M.id||uid('op'),name:val('op-name'),adj:old&&ae.value.trim()===ae.dataset.o?(+old.adj||0):toUsd(num(ae.value)||0),applies:val('op-applies')||'All',group:val('op-group'),unit:val('op-unit')||'sqm',style:val('op-style'),notes:val('op-notes')};if(!o.name){toast('Name the option');return}hideModal();if(await put('opt',o))toast('Option saved')}
async function delOpt(){if(!(await ask('Delete this option?','Delete')))return;const id=M.id;hideModal();del('opt',id)}

const csvCell=v=>{v=String(v??'');return/[",\n]/.test(v)?'"'+v.replace(/"/g,'""')+'"':v};
const toCsv=rows=>rows.map(r=>r.map(csvCell).join(',')).join('\r\n');
function parseCsv(t){const rows=[];let r=[],c='',q=false;for(let i=0;i<t.length;i++){const ch=t[i];if(q){if(ch==='"'){if(t[i+1]==='"'){c+='"';i++}else q=false}else c+=ch}else if(ch==='"')q=true;else if(ch===','||ch==='\t'){r.push(c);c=''}else if(ch==='\n'){r.push(c);rows.push(r);r=[];c=''}else if(ch!=='\r')c+=ch}r.push(c);rows.push(r);return rows.filter(x=>x.some(y=>y.trim()))}
const MAP=[['code',/^(code|sku|item ?code|item|fabric ?code|model|item no)$/],['collection',/^(collection|series|fabric|range|name)$/],['type',/^(type|product|product ?type|category)$/],['colour',/^(colou?r|colou?r ?name)$/],['opacity',/^(opacity|openness|light|light ?control)$/],['style',/^(style|operation)$/],['size',/^(size|zise|vane|cell)$/],['maxW',/max.?w/],['maxH',/max.?h/],['price',/(price|usd|cost|rate|sqm|m2)/],['supplier',/^supplier$/],['notes',/^notes?$/]];
function parseImport(t){
  const rows=parseCsv(t);if(rows.length<2)return null;const hd=rows[0].map(h=>h.trim().toLowerCase()),idx={};
  hd.forEach((h,i)=>{for(const[k,re]of MAP)if(idx[k]==null&&re.test(h)){idx[k]=i;break}});
  if(idx.code==null&&idx.collection==null)return{err:'Need a column called code or collection in the first row.'};
  const items=rows.slice(1).map(r=>{const g=k=>idx[k]==null?'':(r[idx[k]]||'').trim(),p=num(g('price'));return{supplier:g('supplier')||S.st.supplier,type:g('type')||'Other',style:g('style'),size:g('size'),collection:g('collection'),code:g('code'),colour:g('colour'),opacity:g('opacity'),price:p==null?'':p,maxW:num(g('maxW'))||'',maxH:num(g('maxH'))||'',notes:g('notes')}}).filter(i=>i.code||i.collection);
  const same=(c,i)=>(c.code||'').toLowerCase()===i.code.toLowerCase()&&(!i.type||i.type==='Other'||c.type===i.type)&&(!i.style||c.style===i.style);const upd=items.filter(i=>i.code&&S.cat.some(c=>same(c,i))).length;
  return{items,upd,cols:Object.keys(idx)};
}
function openImport(){M={kind:'imp'};showModal(head('Supplier catalog','Import price sheet')+`<div class="mb"><p class="muted" style="margin-bottom:12px">Copy the rows from your supplier sheet (Excel or Google Sheets) and paste them here, header row first. Columns it understands: <b>type, collection, code, colour, opacity, price</b> (the supplier's US$ per m², as on their sheet; the app shows it in CAD), max width, max height, supplier, notes. Items with a code you already have are updated.</p><textarea id="imp" rows="10" placeholder="type	collection	code	colour	opacity	price"></textarea><p class="calc" id="impP">Nothing pasted yet.</p></div><div class="mf"><span></span><div class="acts"><button class="btn" data-act="close">Cancel</button><button class="btn pri" data-act="cat-doimport">Import</button></div></div>`)}
function impPreview(){const r=parseImport(val('imp')),e=$('#impP');e.textContent=!r?'Paste a header row and at least one item.':r.err?r.err:`Found ${plural(r.items.length,'item')}: ${r.items.length-r.upd} new, ${r.upd} updates. Columns matched: ${r.cols.join(', ')}.`}
async function doImport(){
  const r=parseImport(val('imp'));if(!r||r.err||!r.items.length){toast('Nothing to import yet');return}hideModal();
  for(const it of r.items){const ex=it.code&&S.cat.find(c=>(c.code||'').toLowerCase()===it.code.toLowerCase()&&(!it.type||it.type==='Other'||c.type===it.type)&&(!it.style||c.style===it.style));await put('cat',{...(ex||{}),...it,id:ex?ex.id:uid('i')},true)}
  render();toast(`Imported ${plural(r.items.length,'item')}`);
}
function exportCat(){saveFile('Supplier catalog.csv',toCsv([['supplier','type','style','collection','code','colour','opacity','size','usd_per_sqm','cad_per_sqm','max_w_mm','max_h_mm','notes'],...S.cat.map(c=>[c.supplier,c.type,c.style,c.collection,c.code,c.colour,c.opacity,c.size,c.price,hasPrice(c)?r2(c.price*fx()):'',c.maxW,c.maxH,c.notes])]))}

/* ---------- customers ---------- */
function openCus(id){
  const c=id?CUS(id):{};M={kind:'cus',id:id||null};
  const vs=id?S.vis.filter(v=>v.cusId===id):[],qs=id?S.quo.filter(q=>q.cusId===id):[],os=id?S.ord.filter(o=>o.cusId===id):[];
  const f=(k,l,cl='')=>`<label class="${cl}">${l}<input id="cu-${k}" value="${esc(c[k])}"></label>`;
  showModal(head('Customer',id?c.name:'New customer')+`<div class="mb"><div class="grid g3">${f('name','Name on quotes')}${f('company','Company (optional)')}${f('phone','Phone')}${f('email','Email')}<label class="span2">Address<textarea id="cu-address" rows="2">${esc(c.address)}</textarea></label><label class="full">Notes<textarea id="cu-notes" rows="2">${esc(c.notes)}</textarea></label></div>
  ${id?`${isAdmin()?`<h3>Quotes</h3>`:''}${!isAdmin()?'':qs.length?`<ul class="att">${qs.map(q=>`<li><button data-act="q-open" data-id="${esc(q.id)}"><span>${esc(q.no)} · ${fd(q.date)} · ${money(totals(q).total)}</span>${pill(qStatus(q))}</button></li>`).join('')}</ul>`:'<p class="muted">None yet.</p>'}
  <h3>Site visits</h3>${vs.length?`<ul class="att">${vs.map(v=>`<li><button data-act="v-open" data-id="${esc(v.id)}"><span>${fd(v.date)} · ${plural(v.windows.length,'window')}</span>${pill(visStatus(v))}</button></li>`).join('')}</ul>`:'<p class="muted">None yet.</p>'}
  <h3>Orders</h3>${os.length?`<ul class="att">${os.map(o=>`<li><button data-act="o-open" data-id="${esc(o.id)}"><span>${esc(o.no)}${o.t?' · '+money(o.t.total):''}${bal(o)>0?' · owes '+money(bal(o)):''}</span>${pill(o.status)}</button></li>`).join('')}</ul>`:'<p class="muted">None yet.</p>'}`:''}</div>
  <div class="mf"><span>${id&&isAdmin()?'<button class="btn danger ghost" data-act="c-del">Delete</button>':''}</span><div class="acts">${id?`<button class="btn" data-act="v-new" data-id="${esc(id)}">Site visit</button>${isAdmin()?`<button class="btn" data-act="q-new" data-id="${esc(id)}">New quote</button>`:''}`:''}<button class="btn pri" data-act="c-save">Save customer</button></div></div>`);
}
async function saveCus(){const o={...(M.id?CUS(M.id):{}),id:M.id||uid('c')};for(const k of['name','company','phone','email','address','notes'])o[k]=val('cu-'+k);if(!o.name){toast('Add a name');return}hideModal();if(await put('cus',o))toast('Customer saved')}
async function delCus(){const id=M.id,c=CUS(id)||{},os=S.ord.filter(o=>o.cusId===id),qs=S.quo.filter(q=>q.cusId===id),vs=S.vis.filter(v=>v.cusId===id),pq=qs.filter(q=>paidQ(q)>0);
  if(pq.length){await ask(`${c.name||'This customer'} has payments recorded on ${pq.map(q=>q.no).join(', ')} (moved back from an order). Delete ${pq.length>1?'those quotes':'that quote'} first, then the customer.`,'OK');return}
  if(os.length){await ask(`${c.name||'This customer'} has ${plural(os.length,'order')} (${os.map(o=>o.no+', '+o.status).join('; ')}). Cancel and delete ${os.length>1?'those orders':'that order'} first, then delete the customer.`,'OK');return}
  const more=[vs.length?plural(vs.length,'site visit'):'',qs.length?plural(qs.length,'quote'):''].filter(Boolean).join(' and ');
  if(!(await ask(more?`Delete ${c.name||'this customer'} and their ${more}? This can't be undone.`:`Delete ${c.name||'this customer'}?`,'Delete')))return;
  hideModal();for(const q of qs)if(!(await del('quo',q.id)))return;for(const v of vs)if(!(await del('vis',v.id)))return;if(await del('cus',id))toast('Customer deleted')}

/* ---------- product picker (windows and quote lines) ---------- */
const GROUPS=['Headrail','Bottom rail','Chain','Side track'],GL={Headrail:'Headrail','Bottom rail':'Bottom rail',Chain:'Chain / motor','Side track':'Side track'};
const gIdx=o=>{const i=GROUPS.indexOf(o.group);return i<0?9:i};
const appliesTo=(x,t)=>!x.applies||x.applies==='All'||String(x.applies).split(',').map(s=>s.trim()).includes(t);
const optFor=(t,s)=>S.opt.filter(x=>appliesTo(x,t)&&(!x.style||!s||x.style===s));
const UNIT={sqm:'/m²',pc:'/blind',mH:'/m height'};
const adjTxt=x=>+x.adj?` (${sgn(x.adj*fx())}${UNIT[x.unit||'sqm']})`:'';
const MOUNTS=[['Inside','Inside (−5 mm width)'],['Outside','Outside, exact size'],['Outside+100','Outside, add 100 mm'],['','Not set']];
const mountLabel=m=>(MOUNTS.find(x=>x[0]===m)||[0,m||''])[1];
const typeMin=t=>t==='Outdoor zip'?3:(+S.st.minArea||0);
const optNames=l=>(l.opts||[]).map(x=>(S.opt.find(o=>o.id===x)||{}).name||x).filter(n=>!/^op_/.test(n));
const pType=o=>o.type||(ITEM(o.itemId)||{}).type||'';
const pStyle=o=>o.style||(ITEM(o.itemId)||{}).style||'';
const pColl=o=>o.coll||(ITEM(o.itemId)||{}).collection||'';
function prodText(o){const it=ITEM(o.itemId),c=pColl(o);return[pType(o),it?[it.collection,it.colour].filter(Boolean).join(' '):c==='__other'?o.custom:c,...optNames(o)].filter(Boolean).join(', ')}
function picker(o){
  const t=pType(o),c=pColl(o),types=[...new Set([...S.cat.map(x=>x.type),...TYPES].filter(Boolean))];
  const styles=[...new Set(S.cat.filter(x=>x.type===t).map(x=>x.style).filter(Boolean))],st=pStyle(o)||(styles.length===1?styles[0]:'');
  const inS=x=>x.type===t&&(!styles.length||!st||x.style===st);
  const colls=[...new Set(S.cat.filter(inS).map(x=>x.collection).filter(Boolean))].sort(),items=S.cat.filter(x=>inS(x)&&x.collection===c),ops=optFor(t,st);
  const so=(arr,cur)=>arr.map(([v,l])=>`<option value="${esc(v)}" ${v===cur?'selected':''}>${esc(l)}</option>`).join('');
  const adj=adjTxt;
  let h=`<label><span>Blind type<span class="rq" aria-hidden="true">*</span></span><select data-p="type">${so([['','Choose…'],...types.map(x=>[x,x])],t)}</select></label>`;
  if(styles.length>1)h+=`<label>Style<select data-p="style">${so([['','Choose…'],...styles.map(x=>[x,x])],st)}</select></label>`;
  h+=`<label><span>Fabric / collection<span class="rq" aria-hidden="true">*</span></span><select data-p="coll" ${t?'':'disabled'}>${so([['','Choose…'],...colls.map(x=>[x,x]),['__other','Not in catalog']],c)}</select></label>`;
  h+=c==='__other'?`<label><span>Fabric and colour<span class="rq" aria-hidden="true">*</span></span><input data-p="custom" value="${esc(o.custom)}" placeholder="e.g. Linen blackout, grey"></label>`:`<label><span>Colour<span class="rq" aria-hidden="true">*</span></span><select data-p="itemId" ${c?'':'disabled'}>${so([['','Choose…'],...items.map(x=>[x.id,[x.colour,x.code,x.size].filter(Boolean).join(' · ')+(hasPrice(x)||!isAdmin()?'':' (no price)')])],o.itemId||'')}</select></label>`;
  for(const g of GROUPS){const L=ops.filter(x=>x.group===g);if(!L.length)continue;const cur=(o.opts||[]).find(id=>L.some(x=>x.id===id))||'';h+=`<label>${GL[g]}<select data-pg="${g}">${so([['','Not chosen'],...L.map(x=>[x.id,x.name+adj(x)])],cur)}</select></label>`}
  const oth=ops.filter(x=>!GROUPS.includes(x.group));
  return`<div class="grid g3">${h}</div>${oth.length?`<div class="opts">${oth.map(x=>`<label class="ck"><input type="checkbox" data-po value="${esc(x.id)}" ${(o.opts||[]).includes(x.id)?'checked':''}>${esc(x.name)}<span class="muted">${adj(x)}</span></label>`).join('')}</div>`:''}`;
}
function pickInput(o,el){
  const d=el.dataset;
  if(d.p){const k=d.p,v=el.value;
    const prune=()=>{const ok=optFor(o.type,o.style).map(x=>x.id);o.opts=(o.opts||[]).filter(id=>ok.includes(id))};
    if(k==='type'){o.type=v;o.style='';o.coll='';o.itemId='';o.custom='';prune();return true}
    if(k==='style'){o.type=pType(o);o.style=v;o.coll='';o.itemId='';prune();return true}
    if(k==='coll'){o.type=pType(o);o.style=pStyle(o);o.coll=v;o.itemId='';if(v!=='__other'){const L=S.cat.filter(x=>x.type===o.type&&(!o.style||x.style===o.style)&&x.collection===v);if(L.length===1)o.itemId=L[0].id}return true}
    if(k==='itemId'){const it=ITEM(v);o.itemId=v;if(it){o.type=it.type;o.style=it.style||'';o.coll=it.collection}return false}
    o[k]=v;return false}
  if(d.pg){const ids=S.opt.filter(x=>x.group===d.pg).map(x=>x.id);o.opts=[...(o.opts||[]).filter(id=>!ids.includes(id)),...(el.value?[el.value]:[])];return false}
  if(d.po!=null){o.opts=el.checked?[...new Set([...(o.opts||[]),el.value])]:(o.opts||[]).filter(x=>x!==el.value);return false}
  return null;
}

/* ---------- quote editor ---------- */
const newLine=p=>({lid:uid('l'),room:'',type:p?p.type||'':'',coll:p?p.coll||'':'',itemId:p?p.itemId:'',w:'',h:'',unit:p?p.unit:'in',qty:1,mount:p?p.mount:'Inside',side:p?p.side:'R',opts:p?[...(p.opts||[])]:[],spec:p?p.spec:'',rate:'',custom:p?p.custom||'':''});
function openQuote(id,cusId){
  const st=S.st;let q=id?S.quo.find(x=>x.id===id):null;
  q=q?clone(q):{id:uid('q'),no:'',cusId:cusId||'',date:today(),valid:addDays(today(),+st.validDays||30),status:'Draft',lines:[newLine()],freightUsd:'',ship:'sea',mode:st.defMode,profit:st.defProfit,markup:st.defMarkup,fixed:'',discount:st.defDiscount,install:'included',installAmt:'',notes:'',internal:'',isNew:true};
  M={kind:'quote',q,dirty:false};QFX=+q.fx||0;showModal(quoteHtml());updLinePrices();
}
const prodOpts=sel=>[...new Set(S.cat.map(c=>c.type))].sort().map(t=>`<optgroup label="${esc(t)}">${S.cat.filter(c=>c.type===t).map(c=>`<option value="${esc(c.id)}" ${c.id===sel?'selected':''}>${esc([c.collection,c.colour,c.code].filter(Boolean).join(' · '))}${hasPrice(c)?'':' (no price)'}</option>`).join('')}</optgroup>`).join('');
function lineHtml(l,i){
  const it=ITEM(l.itemId),byLine=M.q&&M.q.mode==='lines';
  const sel=(k,arr)=>`<select data-l="${k}">${arr.map(([v,t])=>`<option value="${esc(v)}" ${String(l[k])===v?'selected':''}>${esc(t)}</option>`).join('')}</select>`;
  return`<div class="line" data-i="${i}"><div class="lh"><b>${i+1}</b><input class="room" data-l="room" value="${esc(l.room)}" placeholder="Room / window name *" aria-label="Room name (required)" aria-required="true"><span class="acts"><button class="btn sm" data-act="l-dup" data-id="${i}">Duplicate</button><button class="btn sm ghost" data-act="l-del" data-id="${i}">Remove</button></span></div>
  ${picker(l)}
  <div class="grid g6" style="margin-top:12px"><label><span>Width<span class="rq" aria-hidden="true">*</span></span><input data-l="w" inputmode="decimal" value="${esc(l.w)}"></label><label><span>Height<span class="rq" aria-hidden="true">*</span></span><input data-l="h" inputmode="decimal" value="${esc(l.h)}"></label><label>Unit${sel('unit',[['in','inches'],['ft','feet'],['cm','cm'],['mm','mm']])}</label>
  <label>Qty<input data-l="qty" inputmode="numeric" value="${esc(l.qty)}"></label><label><span>Mount<span class="rq" aria-hidden="true">*</span></span>${sel('mount',MOUNTS)}</label><label>Control${sel('side',[['R','Chain right'],['L','Chain left'],['Motor','Motorized']])}</label>
  <label class="span3">Other specs (optional)<input data-l="spec" value="${esc(l.spec)}"></label><label>${it?'Cost override, CAD/m²':'Cost, CAD/m²'}<input data-l="rateCad" inputmode="decimal" value="${esc(num(l.rateCad)!=null?l.rateCad:num(l.rate)!=null?r2(l.rate*fx()):'')}" placeholder="${it&&hasPrice(it)?r2(it.price*fx()):''}"></label></div>
  <p class="calc" id="lc${i}">${lineCalcText(l)}</p>
</div>`;
}
function lineCalcText(l){
  const c=calcLine(l);if(!c.w||!c.h)return'Enter width and height.';
  const it=c.it,lim=it?[+it.maxW&&c.w>+it.maxW?'over max width '+it.maxW+' mm':'',+it.maxH&&c.h>+it.maxH?'over max height '+it.maxH+' mm':'',+it.minW&&c.w<+it.minW?'under min width '+it.minW+' mm':'',+it.minH&&c.h<+it.minH?'under min height '+it.minH+' mm':'',+it.maxArea&&c.raw>+it.maxArea?'over max area '+it.maxArea+' m²':''].filter(Boolean):[];
  const billed=c.area>c.raw+1e-9?` (billed as ${c.area.toFixed(2)} m² minimum)`:'';
  return`Production ${c.w} × ${c.h} mm (${inch(c.w)} × ${inch(c.h)}) · ${c.raw.toFixed(2)} m²${billed}${c.qty>1?' × '+c.qty:''} · ${c.rate==null?'<span class="warn">No sheet price: add it in the catalog or type a CAD/m² rate</span>':`${money(c.rate*fx())}/m²${c.perPc?' + '+money(c.perPc*fx())+'/blind':''} = cost ${money(c.usd*fx())} CAD`}${lim.length?` · <span class="warn">Supplier limit: ${lim.join(', ')}. Not covered by warranty.</span>`:''}`;
}
const linesHtml=()=>M.q.lines.map(lineHtml).join('');
const modeVal=q=>q.mode==='cost'?`<label id="modeVal"><span>Your profit</span><input disabled value="None yet: price = supplier total"></label>`:q.mode==='lines'?`<label id="modeVal"><span>Window prices</span><input disabled value="Set on each window"></label>`:`<label id="modeVal"><span>${q.mode==='fixed'?'Price before GST ($)':q.mode==='profit'?'Target profit ($)':'Markup (%)'}<span class="rq" aria-hidden="true">*</span></span><input data-q="${q.mode}" inputmode="decimal" value="${esc(q[q.mode])}"></label>`;
function qSum(){
  const t=totals(M.q);
  return`<p class="sumh">From the supplier</p><dl class="sum sup"><div><dt>Blinds from supplier <small>US$${t.costUsd.toFixed(2)} × ${t.fx.toFixed(4)}</small></dt><dd>${money(t.blindsCad)}${t.missing?' <small class="warn">incomplete</small>':''}</dd></div><div><dt>Freight · ${esc(shipName(t.ship))}</dt><dd>${money(t.freightCad)}</dd></div><div class="stot"><dt>Supplier total (blinds + freight)</dt><dd>${money(t.costCad)}</dd></div></dl><p class="sumh">For the customer</p><dl class="sum"><div><dt>Your profit</dt><dd class="${t.profit<0?'warn':''}">${money(t.profit)}</dd></div><div><dt>Regular price</dt><dd>${money(t.regular)}</dd></div><div><dt>Discount ${t.dp}%</dt><dd>-${money(t.discAmt)}</dd></div><div><dt>Installation</dt><dd>${t.install==='extra'?money(t.installAmt):t.install==='included'?'Included':'Separate'}</dd></div><div><dt>Subtotal</dt><dd>${money(t.subtotal)}</dd></div><div><dt>GST ${t.gstPct}%</dt><dd>${money(t.gst)}</dd></div><div class="tot"><dt><label for="q-final">Customer pays${t.totalSet?' (set by you)':''}</label></dt><dd><input id="q-final" data-q="totalIncl" inputmode="decimal" value="${esc(M.q.totalIncl||'')}" placeholder="${money(t.total)}" aria-describedby="q-final-hint"></dd><small id="q-final-hint">${t.totalSet?'Clear it to go back to the calculated price':'Tap to type the final price, incl. GST'}</small></div></dl>${fxLine()}`;
}
function fxLine(){const q=M.q,st=S.st,now=+st.fx||1.4,src=st.fxAuto&&st.fxDate?` (Bank of Canada, ${fd(st.fxDate)}${+st.fxMargin?' + '+st.fxMargin+'%':''})`:'';
  if(+q.fx){const diff=Math.abs(+q.fx-now)>0.00005;return`<p class="fxl">US$ rate locked at <b>${(+q.fx).toFixed(4)}</b>${q.fxDate?' on '+fd(q.fxDate):''}, when the quote was sent.${diff?` Today’s rate is ${now.toFixed(4)}. <button class="btn sm" data-act="q-fxnow">Use today’s rate</button>`:''}</p>`}
  return`<p class="fxl">Using today’s US$ rate <b>${now.toFixed(4)}</b>${src}. It locks when the quote is sent.</p>`}
const qMini=()=>{const t=totals(M.q);return`<span>Profit<b class="${t.profit<0?'warn':''}">${money(t.profit)}</b></span><span>Total<b>${money(t.total)}</b></span>`};
function updSum(){if(M.q&&shipOf(M.q)!=='manual'){const t=totals(M.q),fi=$('[data-q=freightCad]');M.q.freightCad=String(t.freightCad);M.q.freightUsd='';if(fi)fi.value=t.freightCad}const a=$('#qsum'),b=$('#qmini'),f=$('#frbox');if(a){const ae=document.activeElement,keep=ae&&ae.id==='q-final'?[ae.selectionStart,ae.selectionEnd]:null;a.innerHTML=qSum();if(keep){const n=$('#q-final');n.focus();try{n.setSelectionRange(keep[0],keep[1])}catch(e){}}}if(b)b.innerHTML=qMini();if(f)f.innerHTML=frHtml();updLinePrices()}
function freezeLines(q){const t=totals(q);q.lines.forEach((ln,j)=>{const c=t.L[j];ln.price=c&&c.amt!=null?(c.amt/c.qty).toFixed(2):''})}
function updLinePrices(){}
/* ---------- shipping estimate (Hande's weight + freight sheets) ---------- */
const ROLL={m:1.55,sqm:.6,pc:.468,per:4,cw:23,ch:21,add:.15};
const WT={Roller:ROLL,Zebra:ROLL,Sheer:ROLL,Butterfly:ROLL,
 Honeycomb:{m:.917,sqm:.354,pc:.298,per:3,cw:19,ch:16.5,add:.2},'Honeycomb smartlift':{m:.917,sqm:.354,pc:.298,per:3,cw:19,ch:16.5,add:.2},
 Roman:{m:.706,sqm:.73,pc:0,per:1,cw:20,ch:15,add:.15},
 'Vertical sheer':{m:2,sqm:.913,pc:1,per:1,cw:20,ch:20,add:.15,own:1},'Vertical sunscreen':{m:2,sqm:.913,pc:1,per:1,cw:20,ch:20,add:.15,own:1},'Vertical honeycomb':{m:2,sqm:.913,pc:1,per:1,cw:20,ch:20,add:.15,own:1},
 'Vertical sliding panels':{m:1.5,sqm:.6,pc:1.95,per:1,cw:20,ch:20,add:.15}};
const FAM=t=>['Roller','Zebra','Sheer','Butterfly'].includes(t)?'roll':t;
const AIR=[[['Roller','Roman','Butterfly'],[37,34,31,27,25,22]],[['Zebra','Sheer'],[34.5,31.5,28.5,24.5,22.5,19.5]],[['Wood venetian','Honeycomb','Honeycomb smartlift'],[36.5,33.5,30.5,26.5,24.5,21.5]]];
const SHIPS=[['sea','Sea (DHL, incl. tax)'],['express','Express (UPS)'],['air','Quick air rate'],['manual','Enter my own']];
const shipOf=q=>SHIPS.some(x=>x[0]===q.ship)?q.ship:(num(q.freightCad)!=null||num(q.freightUsd)!=null?'manual':'sea');
const shipName=k=>(SHIPS.find(x=>x[0]===k)||SHIPS[3])[1];
function freightEst(L){
  const st=S.st,bl=[],rough=new Set();let n=0,sqm=0,air=0;
  L.forEach(l=>{if(!l.w||!l.h)return;const t=l.type||'',w=WT[t];if(!w)rough.add(t||'custom');const r=w||ROLL,W=l.w/1000,A=l.w*l.h/1e6,names=optNames(l).join(' ').toLowerCase(),sty=l.it?l.it.style||'':'';
    let kg=r.m*W+r.sqm*A+r.pc;if(t==='Honeycomb'&&/tdbu|day/i.test(sty)){kg+=.374*W;if(/day/i.test(sty))kg+=.258*A}
    if(/steel/.test(names))kg+=.042;if(/cordless/.test(names))kg+=.4;if(/motor/.test(names)||l.side==='Motor')kg+=.7;
    for(let i=0;i<l.qty;i++)bl.push({fam:FAM(t),r,W,kg});n+=l.qty;sqm+=l.area*l.qty;});
  const qi=n<=3?0:n<=7?1:n<=10?2:n<=14?3:n<=18?4:5;
  L.forEach(l=>{if(!l.w||!l.h)return;const g=AIR.find(a=>a[0].includes(l.type))||AIR[0];air+=g[1][qi]*l.area*l.qty});
  const fams={};bl.forEach(b=>(fams[b.fam]=fams[b.fam]||[]).push(b));
  let kg=0,cartons=0,over=0,big=0,wide=0;
  Object.values(fams).forEach(arr=>{arr.sort((a,b)=>b.W-a.W);const r=arr[0].r;const chunks=[];let cur=[];
    arr.forEach(b=>{if(r.per>1&&b.W>2.1){chunks.push([b]);return}cur.push(b);if(cur.length>=r.per){chunks.push(cur);cur=[]}});if(cur.length)chunks.push(cur);
    chunks.forEach(c=>{const mw=c[0].W,len=(mw+r.add)*100;let g=c.reduce((s,b)=>s+b.kg,0)+(r.own?0:2*(mw+r.add)+.24);const vol=len*r.cw*r.ch/(+st.volDiv||5000);
      kg+=Math.max(g,vol);cartons++;if(len>(+st.overLen||120))over++;if(len/100+2*(r.cw+r.ch)/100>3)big++;if(mw>2.49)wide++})});
  kg=Math.ceil(kg*2)/2;
  return{n,cartons,kg,over,big,wide,rough:[...rough],sqm,air:r2(air),express:r2((kg*(+st.expRate||75)+over*(+st.expOver||240))/(+st.expFx||6.7)),sea:r2((kg*(+st.seaRate||25)+over*(+st.seaOver||180))/(+st.seaFx||6.8))};
}
function frHtml(){
  const f=freightEst(totals(M.q).L);if(!f.n)return'<p class="muted">Shipping estimate appears once the windows have sizes.</p>';
  const cur=shipOf(M.q),b=(v,l,k)=>{const c=r2(v*fx());return`<button class="btn sm${cur===k?' on':''}" data-act="fr-use" data-id="${k}" aria-pressed="${cur===k}">${l} ${money(c)}</button>`};
  return`<p><b>Shipping estimate</b> <span class="muted">· ${plural(f.n,'blind')} in ${plural(f.cartons,'box','es')} · ${f.kg} kg chargeable (${f.over} oversize)</span></p>
  <div class="acts" style="margin:8px 0">${b(f.sea,'Sea (DHL, incl. tax)','sea')}${b(f.express,'Express (UPS)','express')}${b(f.air,'Quick air rate','air')}</div>
  <p class="muted" style="font-size:13px">Tap one to use it. Freight then updates by itself when windows change. Uses Hande's weight and freight sheets; their final quote decides.${f.rough.length?' No weight formula for '+esc(f.rough.join(', '))+', so roller weights were used.':''}${f.wide?' Blinds wider than 98" must go by sea in a wooden box.':''}${f.big?' A box is over the courier size limit (length + 2×width + 2×height over 3 m).':''}</p>`;
}
function quoteHtml(){
  const q=M.q,o=linkedOrder(q);
  return head('Quote',q.no||'New quote',q.isNew?'':'Status: '+qStatus(q))+`<div class="mb"><div id="issues" class="issues" role="status" hidden></div>${o?`<div class="accept done"><span><b>Accepted.</b> Order ${esc(o.no)} is at <b>${esc(o.status)}</b>. Changes to this quote don't change the order.</span><button class="btn" data-act="o-open" data-id="${esc(o.id)}">Open order</button></div>`:`<div class="accept"><span>${q.carry?`<b>Moved back from an order.</b> Make the changes, then start the order again${paidQ(q)||q.carry.invoiceNo?': '+[paidQ(q)?money(paidQ(q))+' paid':'',q.carry.invoiceNo?'invoice #'+esc(q.carry.invoiceNo):''].filter(Boolean).join(' and ')+' will carry over':''}.`:'<b>Customer said yes?</b> Start the order to track it from the supplier to installation.'}</span><button class="btn pri" data-act="q-accept">Customer accepted → start order</button></div>`}
  <div class="grid g4"><label class="span2"><span>Customer<span class="rq" aria-hidden="true">*</span></span><span class="row"><select data-q="cusId"><option value="">Choose a customer…</option>${S.cus.slice().sort(byName).map(c=>`<option value="${esc(c.id)}" ${c.id===q.cusId?'selected':''}>${esc(c.name)}${c.company?' ('+esc(c.company)+')':''}</option>`).join('')}</select><button class="btn" data-act="q-newcus">New</button></span></label>
  <label>Quote date<input type="date" data-q="date" value="${esc(q.date)}"></label><label>Valid until<input type="date" data-q="valid" value="${esc(q.valid)}"></label>
  <label>Status${o?`<select disabled aria-describedby="stLock"><option>Accepted</option></select><small id="stLock" class="muted">Locked: this quote has an order</small>`:`<select data-q="status">${QST.map(s=>`<option ${s===q.status?'selected':''}>${s}</option>`).join('')}</select>`}</label><label>Quote number<input data-q="no" value="${esc(q.no)}" placeholder="Given when you save"></label></div>
  <div id="newcus"></div>
  <h3>Windows</h3><div id="lines">${linesHtml()}</div><button class="btn" data-act="l-add">+ Add window</button>
  <h3>Pricing</h3><div class="grid g4"><label>Shipping<select data-q="ship">${SHIPS.map(([k,l])=>`<option value="${k}" ${shipOf(q)===k?'selected':''}>${l}</option>`).join('')}</select></label><label><span>Freight (CAD)${shipOf(q)==='manual'?'<span class="rq" aria-hidden="true">*</span>':' · worked out'}</span><input data-q="freightCad" inputmode="decimal" value="${esc(shipOf(q)!=='manual'?r2(totals(q).freightCad):num(q.freightCad)!=null?q.freightCad:num(q.freightUsd)!=null?r2(q.freightUsd*fx()):'')}" placeholder="Enter 0 if none" ${shipOf(q)!=='manual'?'readonly':''}></label><label><span>Price by<span class="rq" aria-hidden="true">*</span></span>${modeSel(q.mode,'data-q="mode"',q.mode==='lines')}</label>${modeVal(q)}<label><span>Discount shown (%)<span class="rq" aria-hidden="true">*</span></span><input data-q="discount" inputmode="decimal" value="${esc(q.discount)}" placeholder="Enter 0 if none"></label>
  <label><span>Installation<span class="rq" aria-hidden="true">*</span></span><select data-q="install">${[['included','Included'],['extra','Add a charge'],['separate','Quoted separately']].map(([k,l])=>`<option value="${k}" ${q.install===k?'selected':''}>${l}</option>`).join('')}</select></label><label>Installation charge ($)<input data-q="installAmt" inputmode="decimal" placeholder="If adding a charge" value="${esc(q.installAmt)}" ${q.install==='extra'?'':'disabled'}></label>
  <label class="span2">Notes printed on the quote<textarea data-q="notes" rows="2">${esc(q.notes)}</textarea></label><label class="full">Internal notes (never printed)<textarea data-q="internal" rows="2">${esc(q.internal)}</textarea></label></div>
  <div class="box" id="frbox" style="margin-top:16px">${frHtml()}</div>
  <div id="qsum">${qSum()}</div>${q.isNew?'':'<p style="margin-top:28px"><button class="btn ghost danger" data-act="q-del">Delete this quote</button></p>'}</div>
  <div class="mf"><div class="mini" id="qmini">${qMini()}</div><div class="acts"><button class="btn" data-act="q-copy">Copy email</button><button class="btn" data-act="q-pdf">Quote PDF</button><button class="btn pri" data-act="q-save">Save</button></div></div>`;
}
function showNewCus(){$('#newcus').innerHTML=`<div class="box" style="margin-top:12px"><div class="grid g4"><label>Name<input id="nc-name"></label><label>Phone<input id="nc-phone" inputmode="tel"></label><label>Email<input id="nc-email" inputmode="email"></label><label>Address<input id="nc-address"></label></div><div class="acts" style="margin-top:10px"><button class="btn pri" data-act="q-cussave">Add customer</button></div></div>`;$('#nc-name').focus()}
async function saveNewCus(){const c={id:uid('c'),name:val('nc-name'),company:'',phone:val('nc-phone'),email:val('nc-email'),address:val('nc-address'),notes:''};if(!c.name){toast('Add a name');return}if(!(await put('cus',c,true)))return;if(M.kind==='visit'){M.v.cusId=c.id;if(!M.v.address)M.v.address=c.address;M.dirty=true;showModal(visitHtml());touch()}else{M.q.cusId=c.id;M.dirty=true;showModal(quoteHtml());updLinePrices()}}
async function saveQuote(quiet){
  const q=M.q;if(!q.cusId){toast('Choose a customer first');return false}
  if(!q.no){let n=await nextNo('quote');if(n==null)return false;const pre='VPB-'+initials(CUS(q.cusId))+'-';while(S.quo.some(x=>x.no&&x.no.endsWith('-'+n)))n=await nextNo('quote');q.no=pre+n}
  q.isNew=false;q.updated=today();if(hasOrder(q))q.status='Accepted';
  if(q.status!=='Draft'&&!(+q.fx)){q.fx=+S.st.fx||1.4;q.fxDate=today();QFX=q.fx}const ok=await put('quo',q);if(!ok)return false;M.dirty=false;if($('#qsum'))updSum();
  if(q.visitId){const v=S.vis.find(x=>x.id===q.visitId);if(v&&v.quoteId!==q.id)await put('vis',{...clone(v),quoteId:q.id,status:'Quoted'},true)}
  const h=$('#sheet .mh h2');if(h)h.textContent=q.no;const ni=$('[data-q=no]');if(ni)ni.value=q.no;
  if(!quiet)toast('Quote '+q.no+' saved');return true;
}
async function delQuote(){const q=M.q,o=linkedOrder(q);
  if(o){await ask(`Quote ${q.no} has order ${o.no} (${o.status}). Open the order and use "Back to quote", or cancel and delete the order, before deleting this quote.`,'OK');return}
  const v=S.vis.find(x=>x.quoteId===q.id||(q.visitId&&x.id===q.visitId));
  if(!(await ask(`Delete quote ${q.no||''}?${v?' Its site visit goes back to Measured.':''}${paidQ(q)?' Warning: it carries '+money(paidQ(q))+' in payments from its old order, and they will be deleted too.':''}`,'Delete')))return;
  hideModal();if(!(await del('quo',q.id)))return;if(v&&(v.quoteId===q.id||v.status==='Quoted'))await put('vis',{...clone(v),quoteId:'',status:'Open'},true)}
function snapLines(t){return t.L.map(l=>({room:l.room,label:l.label,pdfLabel:l.pdfLabel,code:l.it?l.it.code||'':'',style:l.it?l.it.style||'':'',size:l.it?l.it.size||'':'',collection:l.it?l.it.collection||'':'',colour:l.it?l.it.colour||'':'',type:l.type,w:l.w,h:l.h,qty:l.qty,mount:l.mount,side:l.side,spec:l.spec,opts:optNames(l),sel:Object.fromEntries(GROUPS.map(g=>[g,(l.opts||[]).map(id=>S.opt.find(o=>o.id===id)).filter(o=>o&&o.group===g).map(o=>o.name).join(', ')])),area:Math.round(l.area*1e4)/1e4,rate:l.rate,usd:l.usd==null?null:r2(l.usd),amt:l.amt,reg:l.reg}))}
async function acceptQuote(){
  {const ex=linkedOrder(M.q);if(ex){openOrder(ex.id);toast(M.q.no+' already has order '+ex.no);return}}
  if(!(await saveQuote(true)))return;const q=M.q;
  const t=totals(q),{L,totalSet,byLine,fe,...tt}=t,d=today();
  if(!(await ask(`Customer accepted ${q.no} for ${money(t.total)}? This starts an order you can track.`,'Start order')))return;
  const o={id:uid('o'),no:q.no,quoteId:q.id,cusId:q.cusId,created:d,quoteDate:q.date,status:'Confirmed',history:[{s:'Confirmed',d,n:'Customer accepted quote '+q.no}],lines:snapLines(t),t:tt,payments:[],invoiceNo:'',invoiceDate:'',sup:{name:S.st.supplier||'',ref:'',costCad:'',freightCad:tt.freightUsd?String(r2(tt.freightUsd*tt.fx)):'',method:{sea:'Sea',express:'Express',air:'Air'}[tt.ship]||'Sea',tracking:'',eta:''},notes:q.notes||'',internal:q.internal||''};
  if(q.carry){const c=q.carry;Object.assign(o,{created:c.created||o.created,payments:c.payments||[],invoiceNo:c.invoiceNo||'',invoiceDate:c.invoiceDate||'',history:[...(c.history||[]),{s:'Confirmed',d,n:'Customer accepted '+q.no+' again'}]});if(c.sup&&Object.values(c.sup).some(Boolean))o.sup={...o.sup,...c.sup};if(c.notes&&!o.notes)o.notes=c.notes;delete q.carry}
  if(!(await put('ord',o,true)))return;q.status='Accepted';q.orderId=o.id;await put('quo',q);M.dirty=false;openOrder(o.id);toast(o.history.length>1?'Order confirmed again':'Order started');
}
function quoteEmail(q){
  const t=totals(q),c=CUS(q.cusId)||{},st=S.st,n=t.L.reduce((s,l)=>s+l.qty,0);
  return[...(ENV==='dev'?['[TEST COPY FROM THE DEV APP - DO NOT SEND]','']:[]),`Hi ${(c.name||'').split(' ')[0]||'there'},`,'',`Thank you for considering ${st.company}. Here is your quote ${q.no||''} for ${plural(n,'blind')}:`,'',...t.L.map(l=>`- ${l.room||'Window'}: ${l.label}${l.w&&l.h?', '+inch(l.w)+' x '+inch(l.h):''}${l.qty>1?' (x'+l.qty+')':''}`),'',`Regular price: ${money(t.regular)}`,...(t.dp?[`Discount (${t.dp}%): -${money(t.discAmt)}`]:[]),`Installation: ${t.install==='extra'?money(t.installAmt):t.install==='included'?'Included':'Quoted separately'}`,`Subtotal: ${money(t.subtotal)}`,`GST (${t.gstPct}%): ${money(t.gst)}`,`Total: ${money(t.total)}`,'',`This quote is valid until ${fd(q.valid)}. The full quote is attached as a PDF. Just reply to this email to go ahead, or if you have any questions.`,'',st.signer,st.company,[st.phone,st.email].filter(Boolean).join(' | ')].join('\n');
}


/* ---------- site visits ---------- */
async function leaveOk(){if(M.kind==='quote'&&M.dirty)return ask('Leave this quote without saving?','Leave');if(M.kind==='visit'&&M.dirty&&(M.v.cusId||visHas(M.v)))await saveVisit(true);return true}
const newWin=p=>({wid:uid('w'),room:'',type:p?p.type||'':'',coll:p?p.coll||'':'',itemId:p?p.itemId:'',custom:p?p.custom||'':'',opts:p?[...(p.opts||[])]:[],wr:['','',''],hr:['','',''],depth:'',mount:p?p.mount:'Inside',side:p?p.side:'R',wUse:'',hUse:'',notes:''});
const visHas=v=>v.windows.some(w=>w.room||w.wr.some(Boolean)||w.hr.some(Boolean));
function vMeasure(){
  const L=S.vis.slice().sort((a,b)=>(b.date||'').localeCompare(a.date||'')||(b.updated||'').localeCompare(a.updated||''));
  return`<section class="band"><div class="wrap"><div class="vh"><div><h1>Site visits</h1><p class="sub">Measure each window onsite, then turn the visit into a quote with one tap.</p></div><button class="btn pri" data-act="v-new">New site visit</button></div>
  <div style="margin-top:20px">${L.length?`<div class="cards">${L.map(v=>`<button class="ocard" data-act="v-open" data-id="${esc(v.id)}"><span class="vh" style="align-items:center"><b>${esc(v.cusId?cname(v.cusId):'No customer yet')}</b>${pill(visStatus(v))}</span><small>${fd(v.date)} · ${plural(v.windows.length,'window')}${v.address?' · '+esc(v.address):''}</small></button>`).join('')}</div>`:'<div class="empty">No site visits yet. Start one when you are at the customer’s place.</div>'}</div></div></section>`;
}
function openVisit(id,cusId){
  let v=id?S.vis.find(x=>x.id===id):null;const c=CUS(cusId);
  v=v?clone(v):{id:uid('v'),cusId:cusId||'',date:today(),address:c?c.address||'':'',by:(S.st.signer||'').split(',')[0],unit:'cm',status:'Open',notes:'',windows:[newWin()],isNew:true};
  M={kind:'visit',v,dirty:false,seq:0};showModal(visitHtml());
}
function pick(reads,unit,better){
  const vals=reads.map(r=>({s:String(r||'').trim(),n:meas(r)})).filter(x=>x.s),ok=vals.filter(x=>x.n!=null),bad=vals.length>ok.length;
  if(!ok.length)return{bad,s:'',spread:0};const f=UNITS[unit]||10,ch=ok.reduce((a,b)=>better(b.n,a.n)?b:a),ns=ok.map(x=>x.n);
  return{s:ch.s,mm:Math.round(ch.n*f),spread:Math.round((Math.max(...ns)-Math.min(...ns))*f),bad};
}
function winUse(w,unit){
  const f=UNITS[unit]||10,W=pick(w.wr,unit,(a,b)=>a<b),H=pick(w.hr,unit,(a,b)=>a>b),wo=meas(w.wUse),ho=meas(w.hUse);
  return{w:wo!=null?String(w.wUse).trim():W.s,h:ho!=null?String(w.hUse).trim():H.s,wmm:wo!=null?Math.round(wo*f):W.mm,hmm:ho!=null?Math.round(ho*f):H.mm,W,H,hand:wo!=null||ho!=null};
}
function winText(w,unit){
  const u=winUse(w,unit),p=[];if(!u.w&&!u.h)return'Type up to 3 readings each way. The size uses the narrowest width and the longest height.';
  p.push(`Size: <b>${esc(u.w||'?')} × ${esc(u.h||'?')} ${unit}</b>${u.wmm&&u.hmm?` (${u.wmm} × ${u.hmm} mm${unit==='in'?'':' = '+inch(u.wmm)+' × '+inch(u.hmm)})`:''}`);
  if(u.hand)p.push('set by hand');if(u.W.bad||u.H.bad)p.push('<span class="warn">One reading is not a number</span>');
  if(u.W.spread>6)p.push(`<span class="warn">Widths differ by ${u.W.spread} mm: check the frame is square</span>`);if(u.H.spread>6)p.push(`<span class="warn">Heights differ by ${u.H.spread} mm</span>`);
  return p.join(' · ');
}
function winHtml(w,i){
  const u=M.v.unit,rd=(k,j,ph)=>`<input data-${k}="${j}" inputmode="decimal" value="${esc(w[k][j])}" placeholder="${ph}" aria-label="${k==='wr'?'Width':'Height'} ${ph}">`;
  const sel=(k,arr)=>`<select data-w="${k}">${arr.map(([v,t])=>`<option value="${esc(v)}" ${String(w[k])===v?'selected':''}>${esc(t)}</option>`).join('')}</select>`;
  return`<div class="line" data-i="${i}"><div class="lh"><b>${i+1}</b><input class="room" data-w="room" value="${esc(w.room)}" placeholder="Room / window name *" aria-label="Room name (required)" aria-required="true"><span class="acts"><button class="btn sm" data-act="v-wdup" data-id="${i}">Duplicate</button><button class="btn sm ghost" data-act="v-wdel" data-id="${i}">Remove</button></span></div>
  <div class="grid g6"><div class="span3"><p class="lbl">Width (${u}): top, middle, bottom<span class="rq" aria-hidden="true">*</span></p><div class="reads">${rd('wr',0,'Top')}${rd('wr',1,'Middle')}${rd('wr',2,'Bottom')}</div></div>
  <div class="span3"><p class="lbl">Height (${u}): left, centre, right<span class="rq" aria-hidden="true">*</span></p><div class="reads">${rd('hr',0,'Left')}${rd('hr',1,'Centre')}${rd('hr',2,'Right')}</div></div>
  <label>Depth (${u})<input data-w="depth" inputmode="decimal" value="${esc(w.depth)}"></label><label><span>Mount<span class="rq" aria-hidden="true">*</span></span>${sel('mount',MOUNTS.slice(0,3))}</label><label>Control${sel('side',[['R','Chain right'],['L','Chain left'],['Motor','Motorized']])}</label></div>
  <p class="lbl" style="margin:16px 0 6px;font-size:14px;color:var(--ink)">Product</p>${picker(w)}
  <label style="margin-top:12px">Notes (handles, cranks, obstructions, tiles…)<input data-w="notes" value="${esc(w.notes)}"></label>
  <details class="adj" ${w.wUse||w.hUse?'open':''}><summary>Set the final size by hand</summary><div class="grid g4"><label>Final width<input data-w="wUse" inputmode="decimal" value="${esc(w.wUse)}" placeholder="Auto"></label><label>Final height<input data-w="hUse" inputmode="decimal" value="${esc(w.hUse)}" placeholder="Auto"></label></div></details>
  <p class="calc" id="wc${i}">${winText(w,u)}</p></div>`;
}
const winsHtml=()=>M.v.windows.map(winHtml).join('');
const vState=t=>{const e=$('#vstate');if(e)e.textContent=plural(M.v.windows.length,'window')+' · '+t};
function visitHtml(){
  const v=M.v,qt=visQuote(v);
  return head('Site visit',v.cusId?cname(v.cusId):'New site visit',visStatus(v)==='Quoted'?(qt?'Quoted in '+qt.no:'Quoted'):'')+`<div class="mb"><div id="issues" class="issues" role="status" hidden></div>${visStatus(v)==='Quoted'?`<div class="accept done"><span><b>Already quoted${qt?' in '+esc(qt.no):''}.</b> The quote has its own copy of these sizes, so changes here don't update it. Change the quote too.</span>${qt?`<button class="btn" data-act="q-open" data-id="${esc(qt.id)}">Open quote</button>`:''}</div>`:''}
  <div class="grid g4"><label class="span2"><span>Customer<span class="rq" aria-hidden="true">*</span></span><span class="row"><select data-v="cusId"><option value="">Choose a customer…</option>${S.cus.slice().sort(byName).map(c=>`<option value="${esc(c.id)}" ${c.id===v.cusId?'selected':''}>${esc(c.name)}${c.company?' ('+esc(c.company)+')':''}</option>`).join('')}</select><button class="btn" data-act="v-newcus">New</button></span></label>
  <label>Visit date<input type="date" data-v="date" value="${esc(v.date)}"></label><label>Measuring in<select data-v="unit">${[['cm','cm'],['in','inches'],['mm','mm']].map(([k,l])=>`<option value="${k}" ${v.unit===k?'selected':''}>${l}</option>`).join('')}</select></label>
  <label class="span2">Site address<input data-v="address" value="${esc(v.address)}"></label><label class="span2">Measured by<input data-v="by" value="${esc(v.by)}"></label>
  <label class="full">Visit notes (access, parking, what the customer wants)<textarea data-v="notes" rows="2">${esc(v.notes)}</textarea></label></div>
  <div id="newcus"></div><h3>Windows</h3><p class="muted" style="font-size:14px;margin:-4px 0 10px">Inches can be typed as 54 1/8. Changes save by themselves. Fields marked <span class="rq">*</span> are needed before a quote can be made.</p>
  <div id="wins">${winsHtml()}</div><button class="btn" data-act="v-wadd">+ Add window</button>
  ${v.isNew?'':'<p style="margin-top:28px"><button class="btn ghost danger" data-act="v-del">Delete this site visit</button></p>'}</div>
  <div class="mf"><span class="muted" id="vstate">${plural(v.windows.length,'window')}${v.isNew?'':' · Saved'}</span><div class="acts"><button class="btn" data-act="v-copy">Copy summary</button>${!isAdmin()?'':qt?`<button class="btn" data-act="q-open" data-id="${esc(qt.id)}">Open quote</button>`:'<button class="btn" data-act="v-quote">Make quote</button>'}<button class="btn pri" data-act="v-save">Save</button></div></div>`;
}
function touch(){M.dirty=true;vState('Not saved yet');const v=M.v;clearTimeout(M.t);M.t=setTimeout(()=>{if(M.kind==='visit'&&M.v===v&&M.dirty&&(v.cusId||visHas(v)))saveVisit(true)},1500)}
function visInput(el){
  const v=M.v,k=el.dataset.v;
  if(k){v[k]=el.value;if(k==='cusId'&&!v.address){v.address=(CUS(el.value)||{}).address||'';$('[data-v=address]').value=v.address}if(k==='unit')$('#wins').innerHTML=winsHtml();touch();return}
  const card=el.closest('.line');if(!card)return;const i=+card.dataset.i,w=v.windows[i];
  const pr=pickInput(w,el);if(pr!==null){if(pr)card.outerHTML=winHtml(w,i);touch();return}
  if(el.dataset.wr!=null)w.wr[+el.dataset.wr]=el.value;else if(el.dataset.hr!=null)w.hr[+el.dataset.hr]=el.value;else if(el.dataset.w)w[el.dataset.w]=el.value;
  $('#wc'+i).innerHTML=winText(w,v.unit);touch();
}
async function saveVisit(quiet){
  const v=M.v;if(!v.cusId&&!visHas(v)){if(!quiet)toast('Choose a customer or add a reading first');return false}
  clearTimeout(M.t);const seq=++M.seq;v.isNew=false;v.updated=new Date().toISOString();vState('Saving…');
  const ok=await put('vis',v);if(M.v===v&&M.seq===seq){if(ok)M.dirty=false;vState(ok?'Saved':'Not saved')}
  if(!quiet&&ok)toast('Site visit saved');return ok;
}
async function delVisit(){const v=M.v,q=S.quo.find(x=>x.visitId===v.id||x.id===v.quoteId);if(!isAdmin()&&visStatus(v)==='Quoted'){toast('Only the admin can delete a site visit that has been quoted');return}if(!(await ask(`Delete this site visit and its measurements?${q?' Quote '+q.no+' is kept.':''}`,'Delete')))return;M.dirty=false;hideModal();if(!(await del('vis',v.id)))return;if(q&&q.visitId===v.id)await put('quo',{...clone(q),visitId:''},true)}
function visitText(v){
  const c=CUS(v.cusId)||{};return[`Site measurements: ${c.name||''}${v.address?', '+v.address:''}, ${fd(v.date)}`,'',...v.windows.map((w,i)=>{const u=winUse(w,v.unit),it=ITEM(w.itemId);return`${i+1}. ${w.room||'Window'}: ${u.w||'?'} x ${u.h||'?'} ${v.unit} (${mountLabel(w.mount).toLowerCase()}, ${w.side==='Motor'?'motorized':'chain '+w.side}${w.depth?', depth '+w.depth:''})${prodText(w)?' - '+prodText(w):''}${w.notes?'. '+w.notes:''}`}),...(v.notes?['',v.notes]:[]),'',v.by?'Measured by '+v.by:''].join('\n').trim();
}
async function visitQuote(){
  const v=M.v;if(checkVisit().length){toast('Fill in the marked fields first');const b=$('#issues');if(b)b.scrollIntoView({block:'start',behavior:'smooth'});return}
  const wins=v.windows;
  if(!(await saveVisit(true)))return;const st=S.st;
  const q={id:uid('q'),no:'',cusId:v.cusId,date:today(),valid:addDays(today(),+st.validDays||30),status:'Draft',lines:wins.map(w=>{const u=winUse(w,v.unit);return{lid:uid('l'),room:w.room,type:pType(w),coll:pColl(w),itemId:w.itemId||'',w:u.w||'',h:u.h||'',unit:v.unit,qty:1,mount:w.mount,side:w.side,opts:[...(w.opts||[])],spec:'',rate:'',custom:w.custom||''}}),freightUsd:'',mode:st.defMode,profit:st.defProfit,markup:st.defMarkup,fixed:'',discount:st.defDiscount,install:'included',installAmt:'',notes:'',internal:`From site visit on ${fd(v.date)}${v.address?' at '+v.address:''}.`,visitId:v.id,isNew:true};
  M={kind:'quote',q,dirty:true};const ok=await saveQuote(true);showModal(quoteHtml());updLinePrices();toast(ok?`Quote ${q.no} saved. It's under In quote on Orders.`:'Quote drafted. Tap Save to keep it.');
}

/* ---------- required fields ---------- */
function visIssues(v){const out=[];if(!v.cusId)out.push({f:'cus',t:'Customer'});const W=v.windows||[];if(!W.length)out.push({t:'At least one window'});
  W.forEach((w,i)=>{const u=winUse(w,v.unit),m=[],other=pColl(w)==='__other';if(!String(w.room||'').trim())m.push('room name');if(!u.w)m.push('width');if(!u.h)m.push('height');if(!w.mount)m.push('mount');if(!pType(w))m.push('blind type');else if(other?!String(w.custom||'').trim():!w.itemId)m.push(other?'fabric and colour':pColl(w)?'colour':'fabric and colour');if(m.length)out.push({i,m,t:`Window ${i+1}${w.room?' ('+w.room+')':''}: ${m.join(', ')}`})});return out}
function quoteIssues(q){const out=[];if(!q.cusId)out.push({f:'cus',t:'Customer'});const L=q.lines||[];if(!L.length)out.push({t:'At least one window'});
  L.forEach((l,i)=>{const c=calcLine(l),m=[],other=pColl(l)==='__other';if(!String(l.room||'').trim())m.push('room name');if(!c.w)m.push('width');if(!c.h)m.push('height');if(!l.mount)m.push('mount');if(!pType(l)&&!other)m.push('blind type');else if(other?!String(l.custom||'').trim():!l.itemId)m.push(other?'fabric and colour':pColl(l)?'colour':'fabric and colour');else if(!['fixed','lines'].includes(q.mode)&&c.rate==null)m.push('price (CAD/m²)');if(q.mode==='lines'&&!(num(l.price)>0))m.push('final price');if(m.length)out.push({i,m,t:`Window ${i+1}${l.room?' ('+l.room+')':''}: ${m.join(', ')}`})});
  const pm=[],mv=num(q[q.mode]);if(shipOf(q)==='manual'&&num(q.freightCad)==null&&num(q.freightUsd)==null)pm.push('freight (0 if none)');
  if(q.mode!=='lines'&&q.mode!=='cost'&&(mv==null||(q.mode==='fixed'&&mv<=0)))pm.push(q.mode==='fixed'?'price before GST':q.mode==='profit'?'target profit':'markup %');
  if(num(q.discount)==null)pm.push('discount (0 if none)');if(q.install==='extra'&&!(num(q.installAmt)>0))pm.push('installation charge');if(num(q.totalIncl)!=null&&!totals(q).totalSet)pm.push('final total (too low)');
  if(pm.length)out.push({f:'pricing',m:pm,t:'Pricing: '+pm.join(', ')});
  if(!out.length&&!(totals(q).total>0))out.push({f:'price',t:'The total is $0. Set the price under Pricing.'});return out}
const FSEL={'room name':'.room',mount:'[data-w=mount],[data-l=mount]','blind type':'[data-p=type]',colour:'[data-p=itemId]','fabric and colour':'[data-p=coll],[data-p=custom],[data-p=itemId]','price (CAD/m²)':'[data-l=rateCad]','final price':'[data-l=price]'};
function markIssues(list,kind){const sh=$('#sheet');if(!sh)return;sh.querySelectorAll('.miss').forEach(e=>e.classList.remove('miss'));
  list.forEach(x=>{if(x.f==='cus'){const e=sh.querySelector(kind==='v'?'[data-v=cusId]':'[data-q=cusId]');if(e)(e.closest('label')||e).classList.add('miss');return}
    if(x.f==='price'){const e=sh.querySelector('#modeVal');if(e)e.classList.add('miss');return}
    if(x.f==='pricing'){const P={'final total (too low)':'[data-q=totalIncl]','freight (0 if none)':'[data-q=freightCad]','discount (0 if none)':'[data-q=discount]','installation charge':'[data-q=installAmt]'};x.m.forEach(f=>{const e=P[f]?sh.querySelector(P[f]):sh.querySelector('#modeVal');if(e)(e.closest('label')||e).classList.add('miss')});return}
    if(x.i==null)return;const card=sh.querySelector(`${kind==='v'?'#wins':'#lines'} .line[data-i="${x.i}"]`);if(!card)return;
    x.m.forEach(f=>{const els=f==='width'?[kind==='v'?card.querySelector('[data-wr="0"]')?.closest('.reads'):card.querySelector('[data-l=w]')]:f==='height'?[kind==='v'?card.querySelector('[data-hr="0"]')?.closest('.reads'):card.querySelector('[data-l=h]')]:[...card.querySelectorAll(FSEL[f]||'_')];
      els.filter(Boolean).forEach(e=>(e.tagName==='DIV'||e.classList.contains('room')?e:(e.closest('label')||e)).classList.add('miss'))})})}
function issuesBox(list,what){const b=$('#issues');if(!b)return;if(!list.length&&b.hidden)return;b.hidden=false;if(!list.length){b.className='issues ok';b.innerHTML=`All required details are in. You can ${esc(what)} now.`;return}
  b.className='issues';b.innerHTML=`<b>Fill in the marked fields to ${esc(what)}:</b><ul>${list.map(x=>`<li>${esc(x.t)}</li>`).join('')}</ul>`}
function checkVisit(){const L=visIssues(M.v);if(L.length||M.req)M.req='make the quote';issuesBox(L,M.req);markIssues(L,'v');return L}
function checkQuote(what){const L=quoteIssues(M.q);if(L.length||M.req)M.req=what;issuesBox(L,what);markIssues(L,'q');return L}
function needQuote(what){if(!M.q)return false;const L=checkQuote(what);if(!L.length)return true;toast('Fill in the marked fields first');const b=$('#issues');if(b)b.scrollIntoView({block:'start',behavior:'smooth'});return false}
function recheck(){if(!M.req)return;if(M.kind==='visit')checkVisit();else if(M.kind==='quote')checkQuote(M.req)}
document.addEventListener('input',()=>setTimeout(recheck,0));document.addEventListener('click',()=>setTimeout(recheck,0));

/* ---------- orders ---------- */
function openOrder(id){const o=S.ord.find(x=>x.id===id);if(!o)return;M={kind:'order',id};showModal(isAdmin()?orderHtml(o):orderHtmlOp(o))}
function orderHtmlOp(o){
  const i=OST.indexOf(o.status),s=o.sup||{},c=CUS(o.cusId)||{};
  return head('Order '+o.no,c.name||'No customer','Started '+fd(o.created))+`<div class="mb">
  ${o.status==='Cancelled'?'<p class="pill bad">Cancelled</p>':`<ol class="steps">${OST.map((st,j)=>`<li class="${j<i?'done':j===i?'cur':''}"><button tabindex="-1" style="cursor:default" aria-current="${j===i}">${esc(st)}</button></li>`).join('')}</ol>`}
  <div class="kv"><div><span>Status</span><b>${esc(o.status)}</b></div><div><span>Shipping</span><b>${esc(s.method||'—')}</b></div><div><span>ETA</span><b>${s.eta?fd(s.eta):'—'}</b></div>${s.tracking?`<div><span>Tracking</span><b style="font-size:16px">${esc(s.tracking)}</b></div>`:''}</div>
  <h3>History</h3><ul class="hist">${(o.history||[]).slice().reverse().map(h=>`<li><time>${fd(h.d)}</time><b>${esc(h.s)}</b></li>`).join('')}</ul>
  <h3>Blinds on this order</h3><table class="stack"><thead><tr><th>Room</th><th>Product</th><th>Production size</th><th>Mount / control</th><th class="num">Qty</th></tr></thead><tbody>${o.lines.map(l=>`<tr><td><b>${esc(l.room||'—')}</b></td><td>${esc(l.label)}${l.spec?'<br><span class="muted">'+esc(l.spec)+'</span>':''}${(l.opts||[]).length?'<br><span class="muted">'+esc(l.opts.join(', '))+'</span>':''}</td><td class="nw">${l.w&&l.h?`${l.w} × ${l.h} mm<br><span class="muted">${inch(l.w)} × ${inch(l.h)}</span>`:'<span class="warn">Size to confirm</span>'}</td><td>${esc([mountLabel(l.mount),l.side==='Motor'?'Motorized':l.side?'Chain '+l.side:''].filter(Boolean).join(' · '))}</td><td class="num">${esc(l.qty)}</td></tr>`).join('')}</tbody></table></div>
  <div class="mf"><span class="muted">Only the admin can change an order.</span><div class="acts"><button class="btn" data-act="close">Close</button></div></div>`;
}
function orderHtml(o){
  const c=CUS(o.cusId)||{},paid=paidOf(o),b=bal(o),i=OST.indexOf(o.status),next=OST[i+1],sc=supCad(o),s={...(o.sup||{}),costCad:sc.c??'',freightCad:sc.f??''},pr=profitOf(o),cx=o.status==='Cancelled';
  const f=(k,l,a='')=>`<label>${l}<input id="su-${k}" value="${esc(s[k])}" ${a}></label>`;
  return head('Order '+o.no,c.name||'No customer',`Started ${fd(o.created)}${o.invoiceNo?' · Invoice #'+o.invoiceNo:''}`)+`<div class="mb">
  <div class="kv"><div><span>Total</span><b>${money(o.t.total)}</b></div><div><span>Paid</span><b>${money(paid)}</b></div><div><span>Balance</span><b class="${b>0?'warn':''}">${money(b)}</b></div><div><span>${pr.actual?(pr.noFr?'Profit (before freight)':'Profit (actual cost)'):'Profit (estimate)'}</span><b>${money(pr.v)}</b></div></div>
  ${cx?`<div class="upd2"><span class="pill bad">Cancelled</span><button class="btn" data-act="o-set" data-id="${esc(lastOpen(o))}">Reopen at “${esc(lastOpen(o))}”</button></div>`:`<ol class="steps">${OST.map((st,j)=>`<li class="${j<i?'done':j===i?'cur':''}"><button data-act="o-set" data-id="${esc(st)}" aria-pressed="${j===i}">${esc(st)}</button></li>`).join('')}</ol>
  <div class="upd"><input id="o-note" placeholder="Note (optional): PI number, tracking, install date…" aria-label="Status note"><input type="date" id="o-date" value="${today()}" aria-label="Date"><button class="btn pri" data-act="o-next" ${next?'':'disabled'}>${next?'Mark: '+esc(next):'Order closed'}</button></div>
  <div class="upd2">${i>0?`<button class="btn" data-act="o-set" data-id="${esc(OST[i-1])}">← Back to ${esc(OST[i-1])}</button>`:o.quoteId?'<button class="btn" data-act="o-toquote">← Back to quote (Sent)</button>':''}<span class="pick"><select id="o-pick" aria-label="Set status to">${o.quoteId?'<option value="__quote">Back to quote (Sent)</option>':''}${OST.map(st=>`<option value="${esc(st)}" ${st===o.status?'selected':''}>${st===o.status?'Now: ':'Set to: '}${esc(st)}</option>`).join('')}</select><button class="btn" data-act="o-pickset">Update</button></span><span class="muted" style="font-size:13px">You can also tap any step above.</span></div>`}
  <h3>History</h3><ul class="hist">${(o.history||[]).slice().reverse().map(h=>`<li><time>${fd(h.d)}</time><b>${esc(h.s)}</b>${h.n?' · '+esc(h.n):''}</li>`).join('')}</ul>
  <div class="two"><div><h3>Payments</h3>${(o.payments||[]).length?`<table><tbody>${o.payments.map((p,j)=>`<tr><td class="nw">${fd(p.date)}</td><td>${esc(p.method)}${p.note?'<br><span class="muted">'+esc(p.note)+'</span>':''}</td><td class="num">${money(+p.amount)}</td><td class="num"><button class="btn sm ghost" data-act="o-paydel" data-id="${j}" aria-label="Remove payment">×</button></td></tr>`).join('')}</tbody></table>`:'<p class="muted">No payments yet.</p>'}
  <div class="grid g3 box" style="margin-top:12px"><label>Amount ($)<input id="pa-amt" inputmode="decimal" placeholder="${b>0?b.toFixed(2):''}"></label><label>Date<input id="pa-date" type="date" value="${today()}"></label><label>Method<select id="pa-m">${PAYM.map(m=>`<option>${m}</option>`).join('')}</select></label><label class="span2">Note<input id="pa-note" placeholder="Advance, balance…"></label><button class="btn pri" style="align-self:end" data-act="o-pay">Add payment</button></div></div>
  <div><h3>Invoice</h3>${o.invoiceNo?`<p>Invoice <b>#${esc(o.invoiceNo)}</b> issued ${fd(o.invoiceDate)}.</p><div class="acts" style="margin-top:10px"><button class="btn pri" data-act="o-invpdf">Invoice PDF</button></div>`:`<p class="muted">Next invoice number is #${esc(S.cnt.invoice)}.</p><div class="acts" style="margin-top:10px"><button class="btn pri" data-act="o-inv">Create invoice</button></div>`}
  <h3>Supplier</h3><div class="grid g3">${f('name','Supplier')}${f('ref','PI / order number')}${f('costCad','Blinds cost (CAD)',`inputmode="decimal" placeholder="Hande US$ × ${fx().toFixed(2)}"`)}${f('freightCad','Freight (CAD)','inputmode="decimal" placeholder="Not entered"')}<label>Shipping<select id="su-method">${['Sea','Express','Air','Truck','Pickup'].map(m=>`<option ${m===s.method?'selected':''}>${m}</option>`).join('')}</select></label>${f('eta','ETA','type="date"')}<label class="span2">Tracking number${`<input id="su-tracking" value="${esc(s.tracking)}">`}</label>${f('costPaid','Blinds cost paid on','type="date"')}${f('freightPaid','Freight paid on','type="date"')}<button class="btn" style="align-self:end" data-act="o-sup">Save supplier details</button></div>
  <h3>Other costs for this job</h3>${jobExp(o).length?`<table><tbody>${jobExp(o).map(e=>`<tr data-act="x-open" data-id="${esc(e.id)}" tabindex="0"><td class="nw">${fd(e.date)}</td><td>${esc(e.vendor)}<br><span class="muted">${esc(e.cat)}${e.desc?' · '+esc(e.desc):''}</span></td><td class="num">${money(num(e.amount))}</td></tr>`).join('')}</tbody></table><p class="muted" style="font-size:13px">${money(jobX(o))} before GST comes off this order's profit.</p>`:'<p class="muted">None. Add things like a handyman or extra parts here so the profit is right.</p>'}<button class="btn sm" data-act="x-new" data-id="${esc(o.id)}">Add a cost for this job</button></div></div>
  <h3>Blinds on this order</h3><table class="stack"><thead><tr><th>Room</th><th>Product</th><th>Production size</th><th>Mount / control</th><th class="num">Qty</th></tr></thead><tbody>${o.lines.map(l=>`<tr><td><b>${esc(l.room||'—')}</b></td><td>${esc(l.label)}${l.spec?'<br><span class="muted">'+esc(l.spec)+'</span>':''}${(l.opts||[]).length?'<br><span class="muted">'+esc(l.opts.join(', '))+'</span>':''}</td><td class="nw">${l.w&&l.h?`${l.w} × ${l.h} mm<br><span class="muted">${inch(l.w)} × ${inch(l.h)}</span>`:'<span class="warn">Size to confirm</span>'}</td><td>${esc([mountLabel(l.mount),l.side==='Motor'?'Motorized':l.side?'Chain '+l.side:''].filter(Boolean).join(' · '))}</td><td class="num">${esc(l.qty)}</td></tr>`).join('')}</tbody></table>
  ${o.internal?`<h3>Internal notes</h3><p class="muted" style="white-space:pre-wrap">${esc(o.internal)}</p>`:''}<p style="margin-top:28px">${cx?(isAdmin()?'<button class="btn ghost danger" data-act="o-del">Delete this order</button>':''):'<button class="btn ghost danger" data-act="o-cancel">Cancel this order</button>'}</p></div>
  <div class="mf"><span class="muted">${esc(plural(o.lines.reduce((s,l)=>s+(+l.qty||1),0),'blind'))}</span><div class="acts"><button class="btn" data-act="o-csv">Supplier order sheet</button><button class="btn" data-act="o-qpdf">Quote PDF</button>${o.quoteId&&S.quo.some(q=>q.id===o.quoteId)?`<button class="btn" data-act="q-open" data-id="${esc(o.quoteId)}">Open quote</button>`:''}</div></div>`;
}
const curO=()=>clone(S.ord.find(x=>x.id===M.id));
async function setStatus(s){const o=curO();if(!o||o.status===s)return;const from=o.status,back=s!=='Cancelled'&&from!=='Cancelled'&&OST.indexOf(s)<OST.indexOf(from);
  if(s==='Cancelled'){}else if(from==='Cancelled'){if(!(await ask(`Reopen ${o.no} at "${s}"?`,'Reopen')))return}else if(back&&!(await ask(`Move ${o.no} back from "${from}" to "${s}"?`,'Move back')))return;
  const note=val('o-note')||(from==='Cancelled'?'Reopened':back?'Moved back from '+from:'');o.status=s;o.history=[...(o.history||[]),{s,d:val('o-date')||today(),n:note}];const ok=await put('ord',o,true);openOrder(o.id);render();if(ok)toast((back?'Moved back to ':from==='Cancelled'?'Reopened at ':'Status: ')+s)}
async function toQuote(){const o=curO();if(!o)return;const q=S.quo.find(x=>x.id===o.quoteId);if(!q){toast('The quote for this order was deleted, so it can’t go back to a quote');return}
  const paid=paidOf(o),keep=[paid?money(paid)+' in payments':'',o.invoiceNo?'invoice #'+o.invoiceNo:''].filter(Boolean).join(' and ');
  if(!(await ask(`Move ${o.no} back to a Sent quote? The order is taken off the order list and the quote opens again so you can change it.${keep?' The '+keep+' are kept and come back when the customer accepts again.':''}`,'Back to quote')))return;
  const d=val('o-date')||today(),n=val('o-note');
  const carry={created:o.created,payments:o.payments||[],invoiceNo:o.invoiceNo||'',invoiceDate:o.invoiceDate||'',sup:o.sup||{},notes:o.notes||'',history:[...(o.history||[]),{s:'Back to quote',d,n:n||'Moved back from '+o.status+' to a Sent quote'}]};
  const q2={...clone(q),status:'Sent',orderId:'',carry,updated:today()};
  if(!(await put('quo',q2,true)))return;hideModal();if(!(await del('ord',o.id)))return;openQuote(q2.id);toast(o.no+' is back to a Sent quote')}
const lastOpen=o=>{const h=(o.history||[]).filter(x=>x.s!=='Cancelled').pop();return h&&OST.includes(h.s)?h.s:'Confirmed'};
async function addPay(){const a=num(val('pa-amt'));if(!a||a<0){toast('Enter an amount above $0');return}const o=curO(),b0=bal(o);if(a>b0+0.004&&!(await ask(`${money(a)} is more than the ${money(b0)} balance. Record it anyway?`,'Record payment')))return;o.payments=[...(o.payments||[]),{date:val('pa-date')||today(),amount:r2(a),method:val('pa-m'),note:val('pa-note')}];const ok=await put('ord',o,true);openOrder(o.id);render();if(ok)toast('Payment added')}
async function delPay(j){if(!(await ask('Remove this payment?','Remove')))return;const o=curO();o.payments.splice(j,1);await put('ord',o,true);openOrder(o.id);render()}
async function saveSup(){const o=curO();o.sup={...(o.sup||{})};for(const k of['name','ref','costCad','freightCad','method','tracking','eta','costPaid','freightPaid'])o.sup[k]=val('su-'+k);delete o.sup.costUsd;delete o.sup.freightUsd;const ok=await put('ord',o,true);openOrder(o.id);render();if(ok)toast('Supplier details saved')}
async function makeInvoice(){let n=await nextNo('invoice');if(n==null)return;while(S.ord.some(x=>String(x.invoiceNo)===String(n)))n=await nextNo('invoice');const o=curO();o.invoiceNo=String(n);o.invoiceDate=today();const ok=await put('ord',o,true);openOrder(o.id);if(ok)toast('Invoice #'+n+' created')}
async function cancelOrder(){if(!(await ask('Cancel order '+curO().no+'? You can still see it under Cancelled.','Cancel order')))return;await setStatus('Cancelled')}
async function delOrder(){if(!(await ask('Delete this order for good? Its quote goes back to Declined.','Delete')))return;const id=M.id,od=S.ord.find(x=>x.id===id)||{},q=S.quo.find(x=>x.orderId===id||x.id===od.quoteId);hideModal();if(!(await del('ord',id)))return;if(q)await put('quo',{...clone(q),orderId:'',status:'Declined'},true)}
function supplierCsv(){const o=curO(),c=CUS(o.cusId)||{};saveFile(`${o.no} supplier order.csv`,toCsv([['Ref','Customer','#','Window','Type','Collection','Code','Colour','Width (mm)','Height (mm)','Qty','Mount','Control','Headrail','Bottom rail','Chain / motor','Print','Other options','Specs'],...o.lines.map((l,i)=>{const s=l.sel||{},used=Object.values(s).join(', '),nm=n=>(S.opt.find(x=>x.id===n)||{}).name||n,pr=(l.opts||[]).some(n=>/print/i.test(nm(n)));return[o.no,c.name||'',i+1,l.room,l.type,l.collection,l.code,l.colour,l.w||'',l.h||'',l.qty,l.mount,l.side,s.Headrail||'',s['Bottom rail']||'',s.Chain||'',pr?'With print':'',(l.opts||[]).filter(n=>!used.split(', ').includes(n)&&!/print/i.test(nm(n))).join('; '),l.spec]})]))}

/* ---------- PDF ---------- */
function buildPdf(kind,D){
  const J=window.jspdf&&window.jspdf.jsPDF;if(!J){toast('The PDF maker is still loading. Try again in a moment.');return null}
  const st=S.st,d=new J({unit:'pt',format:'letter'}),W=612,H=792,M0=48,R=W-M0;let y;
  const ink=()=>d.setTextColor(11,11,16),mut=()=>d.setTextColor(90,100,95);
  const font=(s,b)=>{d.setFont('helvetica',b?'bold':'normal');d.setFontSize(s)};
  const RB=[[232,32,42],[252,152,0],[245,212,0],[60,200,74],[34,203,249],[3,82,228],[155,63,214],[222,92,167]];RB.forEach((c,i)=>{d.setFillColor(...c);d.rect(i*W/8,0,W/8+1,6,'F')});
  y=58;let iy=y+15;if(LOGO){try{d.addImage(LOGO,'PNG',M0-4,24,150,50.5);iy=90}catch(e){font(18,1);ink();d.text(st.company||'',M0,y)}}else{font(18,1);ink();d.text(st.company||'',M0,y)}
  font(9);mut();const info=[st.tagline,st.city,[st.phone,st.email].filter(Boolean).join('  |  '),st.web,st.gstNo?'GST # '+st.gstNo:''].filter(Boolean);d.text(info,M0,iy);
  font(22,1);ink();d.text(kind==='invoice'?'INVOICE':'QUOTE',R,y,{align:'right'});
  font(9.5);D.meta.forEach(([k,v],i)=>{mut();d.text(k,R-160,y+20+i*13);ink();d.text(String(v||''),R,y+20+i*13,{align:'right'})});
  y=Math.max(iy+info.length*10.4,y+20+D.meta.length*13)+14;
  d.setDrawColor(220,229,223);d.line(M0,y,R,y);y+=20;
  font(8.5,1);mut();d.text(kind==='invoice'?'BILL TO':'PREPARED FOR',M0,y);y+=14;
  font(11,1);ink();d.text(D.c.name||'',M0,y);font(9.5);
  const cl=[...String(D.c.address||'').split('\n'),D.c.phone,D.c.email].map(s=>String(s||'').trim()).filter(Boolean);if(cl.length)d.text(cl,M0,y+13);y+=13+cl.length*11+18;
  const showP=!!D.prices;
  const hdr=()=>{d.setFillColor(238,245,255);d.rect(M0,y-12,R-M0,18,'F');font(8.5,1);ink();d.text('#',M0+4,y);d.text('Room / window',M0+20,y);d.text('Product',M0+136,y);d.text('Size (W x H)',M0+332,y);d.text('Qty',showP?M0+450:R-4,y,{align:'right'});if(showP)d.text('Price',R-4,y,{align:'right'});y+=17;font(9)};
  hdr();
  D.rows.forEach((r,i)=>{font(9);const a=d.splitTextToSize(r.room||'-',110),b=d.splitTextToSize(r.product||'-',188),s=d.splitTextToSize(r.size||'-',104),n=Math.max(a.length,b.length,s.length),h=n*11+8;
    if(y+h>H-90){d.addPage();y=56;hdr();font(9)}ink();d.text(String(i+1),M0+4,y);d.text(a,M0+20,y);d.text(b,M0+136,y);d.text(s,M0+332,y);d.text(String(r.qty),showP?M0+450:R-4,y,{align:'right'});if(showP)d.text(money(D.prices[i]),R-4,y,{align:'right'});y+=h;d.setDrawColor(230,236,232);d.line(M0,y-9,R,y-9)});
  const T=D.t,tr=[[T.dp?'Regular price':'Blinds',money(T.regular)]];if(T.dp)tr.push([`Discount (${T.dp}%)`,'-'+money(T.discAmt)]);
  if(T.install==='included')tr.push(['Installation','Included']);else if(T.install==='extra')tr.push(['Installation',money(T.installAmt)]);
  tr.push(['Subtotal',money(T.subtotal)],[`GST (${T.gstPct}%)`,money(T.gst)]);
  const need=(tr.length+3+(D.pays||[]).length)*15+40;if(y+need>H-60){d.addPage();y=56}
  y+=6;tr.forEach(([k,v])=>{font(9.5);mut();d.text(k,R-200,y);ink();d.text(v,R-4,y,{align:'right'});y+=15});
  d.setDrawColor(0,112,224);d.setLineWidth(1.5);d.line(R-200,y-6,R,y-6);d.setLineWidth(.5);y+=10;
  font(12,1);ink();d.text('Total (CAD)',R-200,y);d.text(money(T.total),R-4,y,{align:'right'});y+=18;
  if(D.pays){font(9.5);D.pays.forEach(p=>{mut();d.text(`Paid ${fd(p.date)}${p.method?' ('+p.method+')':''}`,R-200,y);ink();d.text('-'+money(+p.amount),R-4,y,{align:'right'});y+=15});font(12,1);d.text('Balance due',R-200,y+2);d.text(money(D.balance),R-4,y+2,{align:'right'});y+=22}
  const notes=[...String(D.notes||'').split('\n'),...(T.install==='separate'?['Installation charges to be discussed and quoted separately.']:[]),...String(D.terms||'').split('\n')].map(s=>s.trim()).filter(Boolean);
  if(notes.length){y+=10;const wr=notes.flatMap(n=>d.splitTextToSize(n,R-M0));if(y+wr.length*12+30>H-60){d.addPage();y=56}font(8.5,1);mut();d.text('NOTES',M0,y);y+=13;font(9.5);ink();d.text(wr,M0,y);y+=wr.length*12}
  y=Math.min(Math.max(y+30,0),H-70);font(9.5,1);ink();d.text(st.signer||'',M0,y);font(9);mut();d.text(st.company||'',M0,y+12);
  const pages=d.getNumberOfPages();for(let p=1;p<=pages;p++){d.setPage(p);font(8);mut();d.text([st.company,st.phone,st.email,st.web].filter(Boolean).join('  |  '),W/2,H-28,{align:'center'});if(pages>1)d.text(`Page ${p} of ${pages}`,R,H-28,{align:'right'})}
  if(ENV==='dev'){for(let p=1;p<=d.getNumberOfPages();p++){d.setPage(p);d.setTextColor(220,38,38);d.setFont('helvetica','bold');d.setFontSize(44);d.text('TEST COPY - NOT VALID',W/2,H/2,{align:'center',angle:30});d.setFontSize(10);d.text('DEV environment - test data only',W/2,22,{align:'center'})}}
  return d.output('blob');
}
function rowsOf(lines){return lines.map(l=>({room:l.room,product:[l.pdfLabel||l.label,optNames(l).join(', '),l.spec].filter(Boolean).join('. '),size:l.w&&l.h?`${inch(l.w)} x ${inch(l.h)}`:'',qty:l.qty}))}
async function quotePdf(){
  const q=M.q;if(!q.cusId){toast('Choose a customer first');return}const t=totals(q),c=CUS(q.cusId)||{};
  const blob=buildPdf('quote',{meta:[['Quote #',q.no||'Draft'],['Date',fd(q.date)],['Valid until',fd(q.valid)]],c,rows:rowsOf(t.L),prices:t.L.every(l=>l.reg!=null)?t.L.map(l=>l.reg):null,t,notes:q.notes,terms:S.st.terms});
  if(blob)await saveFile(`${S.st.company} - Quote ${q.no||'draft'} - ${c.name||''}.pdf`,blob);
}
async function orderPdf(kind){
  const o=curO(),c=CUS(o.cusId)||{},qt=S.quo.find(q=>q.id===o.quoteId);
  const D={c,rows:rowsOf(o.lines),prices:o.lines.length&&o.lines.every(l=>l.reg!=null)?o.lines.map(l=>l.reg):linePrices(o.lines,o.t.regular),t:o.t,notes:o.notes};
  if(kind==='invoice'){Object.assign(D,{meta:[['Invoice #',o.invoiceNo],['Date',fd(o.invoiceDate)],['Order',o.no]],pays:o.payments||[],balance:bal(o),terms:S.st.invTerms})}
  else Object.assign(D,{meta:[['Quote #',o.no],['Date',fd(qt?qt.date:o.quoteDate||o.created)],['Valid until',fd(qt?qt.valid:'')]],terms:S.st.terms});
  const blob=buildPdf(kind,D);if(blob)await saveFile(`${S.st.company} - ${kind==='invoice'?'Invoice '+o.invoiceNo:'Quote '+o.no} - ${c.name||''}.pdf`,blob);
}

/* ---------- setup ---------- */
async function saveSetup(){const p={};document.querySelectorAll('[data-st]').forEach(e=>{const k=e.dataset.st;if(e.type==='checkbox'){p[k]=e.checked;return}const n=['fxMargin','fx','gst','validDays','insideDeduct','minArea','defDiscount','defProfit','defMarkup','expRate','seaRate','expOver','seaOver','expFx','seaFx','overLen','volDiv'].includes(k);p[k]=n?(num(e.value)??DEF[k]):e.value.trim()});const cv={quote:parseInt(val('cn-quote')),invoice:parseInt(val('cn-invoice'))};const fxCh=p.fxAuto&&(!S.st.fxAuto||+p.fxMargin!==+(S.st.fxMargin||0));await putSettings(p);if(fxCh)fxNow();
  for(const k of['quote','invoice']){const v=cv[k];if(v&&v!==S.cnt[k]){const{error}=await sb.from(DB('ops_counters')).update({value:v}).eq('kind',k);if(error){dbErr(error);return}S.cnt[k]=v}}toast('Setup saved')}
async function savePw(){const p=val('pw1');if(p.length<8){toast('Use at least 8 characters');return}const{error}=await sb.auth.updateUser({password:p});toast(error?error.message:'Password changed');if(!error)$('#pw1').value=''}
function backup(){saveFile(`Vision Printed Blinds backup ${today()}.json`,JSON.stringify({settings:S.st,counters:S.cnt,visits:S.vis,catalog:S.cat,options:S.opt,customers:S.cus,quotes:S.quo,orders:S.ord,expenses:S.exp},null,1))}

/* ---------- money (admin only) ---------- */
const EXPCAT=['Blinds & materials','Shipping & freight','Import GST & duties','Contractors & handyman','Tools & equipment','Advertising & marketing','Vehicle & fuel','Software & subscriptions','Phone & internet','Office & supplies','Samples & display','Bank & payment fees','Insurance','Accounting & legal','Customer refunds','Other'];
const EXPM=['Card','e-Transfer','Cash','Cheque','Bank transfer','Other'];
const RQM='<span class="rq" aria-hidden="true">*</span>';
const gstIn=a=>{const g=+S.st.gst||0;return r2(a-a/(1+g/100))};
const jobExp=o=>S.exp.filter(e=>e.orderId===o.id);
const jobX=o=>r2(jobExp(o).reduce((s,e)=>s+(num(e.amount)||0)-(num(e.gst)||0),0));
function ledger(){
  const L=[],oname=o=>`${o.no} · ${cname(o.cusId)||'No customer'}`;
  S.ord.forEach(o=>{
    (o.payments||[]).forEach((p,j)=>{const a=+p.amount||0;L.push({k:'p'+o.id+'_'+j,date:p.date||'',dir:'in',amt:a,gst:gstIn(a),cat:'Sales',who:cname(o.cusId)||'No customer',what:`Payment · ${o.no}${p.method?' · '+p.method:''}${p.note?' · '+p.note:''}`,act:'o-open',ref:o.id})});
    const s=o.sup||{},{c,f}=supCad(o);
    if(c&&s.costPaid)L.push({k:'c'+o.id,date:s.costPaid,dir:'out',amt:c,gst:0,cat:'Blinds & materials',who:s.name||S.st.supplier||'Supplier',what:`Blinds for ${oname(o)}${s.ref?' · PI '+s.ref:''}`,act:'o-open',ref:o.id});
    if(f&&s.freightPaid)L.push({k:'f'+o.id,date:s.freightPaid,dir:'out',amt:f,gst:0,cat:'Shipping & freight',who:s.name||S.st.supplier||'Supplier',what:`Freight for ${oname(o)}`,act:'o-open',ref:o.id});
  });
  S.quo.forEach(q=>((q.carry||{}).payments||[]).forEach((p,j)=>{const a=+p.amount||0;L.push({k:'q'+q.id+'_'+j,date:p.date||'',dir:'in',amt:a,gst:gstIn(a),cat:'Sales',who:cname(q.cusId)||'No customer',what:`Payment · ${q.no} (waiting on the quote)${p.method?' · '+p.method:''}`,act:'q-open',ref:q.id})}));
  S.exp.forEach(e=>{const o=e.orderId&&S.ord.find(x=>x.id===e.orderId);L.push({k:e.id,date:e.date||'',dir:'out',amt:num(e.amount)||0,gst:num(e.gst)||0,cat:e.cat||'Other',who:e.vendor||'—',what:(e.desc||'')+(o?(e.desc?' · ':'')+'for '+o.no:''),act:'x-open',ref:e.id,rcpt:!!e.receipt})});
  return L.sort((a,b)=>a.date.localeCompare(b.date)||(a.dir===b.dir?0:a.dir==='in'?-1:1));
}
const MPER=[['tm','This month'],['lm','Last month'],['tq','This quarter'],['lq','Last quarter'],['ty','This year'],['ly','Last year'],['all','All time'],['c','Pick dates']];
function mRange(){
  const t=today(),y=+t.slice(0,4),m=+t.slice(5,7),q=Math.floor((m-1)/3),p2=n=>String(n).padStart(2,'0'),P=U.mP||'tm';
  const last=(yy,mm)=>`${yy}-${p2(mm)}-${p2(new Date(yy,mm,0).getDate())}`,mon=(yy,mm)=>{if(mm<1){yy--;mm+=12}return[`${yy}-${p2(mm)}-01`,last(yy,mm)]},qtr=(yy,qq)=>{if(qq<0){qq+=4;yy--}return[`${yy}-${p2(qq*3+1)}-01`,last(yy,qq*3+3)]};
  if(P==='tm')return mon(y,m);if(P==='lm')return mon(y,m-1);if(P==='tq')return qtr(y,q);if(P==='lq')return qtr(y,q-1);
  if(P==='ty')return[`${y}-01-01`,`${y}-12-31`];if(P==='ly')return[`${y-1}-01-01`,`${y-1}-12-31`];
  if(P==='c')return[U.mA||'0000-01-01',U.mZ||'9999-12-31'];return['0000-01-01','9999-12-31'];
}
function perFor(d){const t=today();if(d.slice(0,7)===t.slice(0,7))return'tm';const y=+t.slice(0,4),m=+t.slice(5,7),lm=m===1?`${y-1}-12`:`${y}-${String(m-1).padStart(2,'0')}`;if(d.slice(0,7)===lm)return'lm';if(d.slice(0,4)===t.slice(0,4)&&d<=t)return'ty';return'all'}
function savedBox(o,isNew,moved){return new Promise(res=>{const a=$('#ask');a.innerHTML=`<div class="askb saved" role="alertdialog" aria-modal="true" aria-labelledby="svT"><p class="svh" id="svT"><span aria-hidden="true">✓</span> Expense ${isNew?'added':'saved'}</p><p><b>${money(num(o.amount))}</b> to <b>${esc(o.vendor)}</b> on ${fd(o.date)}<br><span class="muted">${esc(o.cat)}${o.gst?' · GST '+money(num(o.gst)):''}${o.receipt?' · receipt attached':''}</span></p><p class="muted" style="font-size:14px">${view==='money'?(moved?`Showing ${esc(moved.toLowerCase())} so you can see it.`:''):`It’s on the Money page${moved?' under '+esc(moved.toLowerCase()):''}.`}</p><div class="acts"><button class="btn" id="askN">Add another</button><button class="btn pri" id="askY">Done</button></div></div>`;a.hidden=false;const done=v=>{a.hidden=true;res(v)};$('#askY').onclick=()=>done(false);$('#askN').onclick=()=>done(true);$('#askY').focus()})}
const mLabel=ym=>new Date(ym+'-15T12:00').toLocaleDateString('en-CA',{month:'short',year:'numeric'});
function unpaidBills(){const B=[];S.ord.filter(o=>o.status!=='Cancelled').forEach(o=>{const s=o.sup||{},{c,f}=supCad(o);if(c&&!s.costPaid)B.push({o,k:'costPaid',amt:c,l:'Blinds'});if(f&&!s.freightPaid)B.push({o,k:'freightPaid',amt:f,l:'Freight'})});return B}
function mRows(){
  const[a,z]=mRange(),all=ledger(),R=all.filter(x=>x.date>=a&&x.date<=z),F=U.mF||'All',s=(U.mQ||'').toLowerCase();
  let bal=r2(all.filter(x=>x.date<a).reduce((t,x)=>t+(x.dir==='in'?x.amt:-x.amt),0));R.forEach(x=>{bal=r2(bal+(x.dir==='in'?x.amt:-x.amt));x.bal=bal});
  const V=R.filter(x=>(F==='All'||(F==='In')===(x.dir==='in'))&&(!s||[x.who,x.what,x.cat,x.date].join(' ').toLowerCase().includes(s))).reverse(),N=U.mN||100;
  if(!V.length)return`<div class="empty">${all.length?(R.length?'Nothing matches.':`Nothing in this period. ${all.length} ${all.length===1?'entry is':'entries are'} on other dates. <button class="btn sm" data-act="m-all">Show all time</button>`):'No money in or out yet. Payments you record on orders show here, and so do expenses you add.'}</div>`;
  return`<div class="ledger">${V.slice(0,N).map(x=>`<button class="lrow${x.k===U.hl?' hl':''}" data-act="${x.act}" data-id="${esc(x.ref)}"><span class="l"><b>${esc(x.who)}</b>${x.what?`<small>${esc(x.what)}</small>`:''}<small class="muted">${fd(x.date)} · ${esc(x.cat)}${x.gst?' · GST '+money(x.gst):''}${x.rcpt?' · receipt ✓':''}</small></span><span class="r"><b class="${x.dir==='in'?'pos':'neg'}">${x.dir==='in'?'+':'−'}${money(x.amt)}</b><small class="muted">bal ${money(x.bal)}</small></span></button>`).join('')}</div>${V.length>N?`<button class="btn" style="margin-top:12px" data-act="m-more">Show more (${V.length-N} left)</button>`:''}`;
}
function vMoney(){
  const[a,z]=mRange(),R=ledger().filter(x=>x.date>=a&&x.date<=z),ins=R.filter(x=>x.dir==='in'),outs=R.filter(x=>x.dir==='out');
  const sm=(A,k='amt')=>r2(A.reduce((t,x)=>t+x[k],0)),tin=sm(ins),tout=sm(outs),gC=sm(ins,'gst'),gP=sm(outs,'gst'),prof=r2((tin-gC)-(tout-gP));
  const owed=S.ord.filter(o=>o.status!=='Cancelled'&&bal(o)>0.004),owedSum=r2(owed.reduce((t,o)=>t+bal(o),0)),B=unpaidBills();
  const months={};R.forEach(x=>{const m=x.date.slice(0,7);(months[m]=months[m]||{i:0,o:0});months[m][x.dir==='in'?'i':'o']+=x.amt});
  const MK=Object.keys(months).sort().reverse(),mx=Math.max(1,...MK.map(m=>Math.max(months[m].i,months[m].o)));
  const cats={};outs.forEach(x=>{cats[x.cat]=(cats[x.cat]||0)+x.amt});const CK=Object.keys(cats).sort((p,q)=>cats[q]-cats[p]),cmx=Math.max(1,...CK.map(c=>cats[c]));
  const per=`<div class="tools mper"><select id="mP" aria-label="Period">${MPER.map(([k,l])=>`<option value="${k}" ${k===(U.mP||'tm')?'selected':''}>${l}</option>`).join('')}</select>${(U.mP||'tm')==='c'?`<input type="date" id="mA" value="${esc(U.mA||'')}" aria-label="From"><input type="date" id="mZ" value="${esc(U.mZ||'')}" aria-label="To">`:''}<span class="muted">${a==='0000-01-01'&&z.startsWith('9999')?'Everything':(a==='0000-01-01'?'Up to':fd(a)+' –')+' '+(z.startsWith('9999')?'today':fd(z))}</span></div>`;
  const bills=B.length?`<h3>Supplier bills to mark paid</h3><p class="muted" style="margin:0 0 8px">These costs are on orders but not counted as money out until you say when you paid them.</p><div class="box bills">${B.map(b=>`<div class="bill"><span><b>${esc(b.l)} · ${esc(b.o.no)}</b> <span class="muted">${esc(cname(b.o.cusId))}</span><br>${money(b.amt)}</span><input type="date" id="bp-${esc(b.o.id)}-${b.k}" value="${today()}" aria-label="Paid on"><button class="btn sm" data-act="m-billpaid" data-id="${esc(b.o.id)}|${b.k}">Mark paid</button></div>`).join('')}</div>`:'';
  return`<section class="band"><div class="wrap"><div class="vh"><div><h1>Money</h1><p class="sub">Money in from orders, money out for the business, and GST. Only you can see this page.</p></div><div class="acts"><button class="btn" data-act="m-csv">Export CSV</button><button class="btn pri" data-act="x-new">Add expense</button></div></div>
  ${per}
  <div class="kv mkv"><div><span>Money in</span><b class="pos">${money(tin)}</b></div><div><span>Money out</span><b class="neg">${money(tout)}</b></div><div><span>Cash left (in − out)</span><b>${money(r2(tin-tout))}</b></div><div><span>Profit before tax</span><b>${money(prof)}</b></div><div><span>GST collected</span><b>${money(gC)}</b></div><div><span>GST paid on expenses</span><b>${money(gP)}</b></div><div><span>GST to send CRA (estimate)</span><b class="${gC-gP>0?'warn':''}">${money(r2(gC-gP))}</b></div><div><span>Customers still owe</span><b class="${owedSum>0?'warn':''}">${money(owedSum)}</b></div></div>
  <p class="muted" style="font-size:13px">Money counts on the day it was paid. Profit and GST are worked out from GST included in each amount; check with your accountant before filing.</p>
  ${bills}
  <div class="two"><div><h3>By month</h3>${MK.length?`<table class="mtab"><thead><tr><th>Month</th><th class="num">In</th><th class="num">Out</th><th class="num">Net</th></tr></thead><tbody>${MK.map(m=>{const v=months[m];return`<tr><td class="nw">${mLabel(m)}<div class="mbar"><i class="bi" style="width:${(v.i/mx*100).toFixed(1)}%"></i><i class="bo" style="width:${(v.o/mx*100).toFixed(1)}%"></i></div></td><td class="num">${money(r2(v.i))}</td><td class="num">${money(r2(v.o))}</td><td class="num ${v.i-v.o<0?'neg':''}">${money(r2(v.i-v.o))}</td></tr>`}).join('')}</tbody></table>`:'<p class="muted">Nothing yet.</p>'}</div>
  <div><h3>Spending by category</h3>${CK.length?`<table class="mtab"><tbody>${CK.map(c=>`<tr><td>${esc(c)}<div class="mbar"><i class="bo" style="width:${(cats[c]/cmx*100).toFixed(1)}%"></i></div></td><td class="num">${money(r2(cats[c]))}</td></tr>`).join('')}</tbody></table>`:'<p class="muted">No expenses in this period.</p>'}</div></div>
  <div class="vh" style="margin-top:28px;align-items:center"><h3 style="margin:0">Credits and debits</h3><div class="chips">${['All','In','Out'].map(f=>`<button class="chip ${(U.mF||'All')===f?'on':''}" data-act="m-f" data-id="${f}">${f==='In'?'Money in':f==='Out'?'Money out':'All'}</button>`).join('')}</div></div>
  <div class="tools"><input id="mQ" type="search" placeholder="Search who, what, category" value="${esc(U.mQ||'')}" aria-label="Search money"></div>
  <div id="mList">${mRows()}</div>
  </div></section>`;
}
function openExp(id,orderId){
  const e=id?S.exp.find(x=>x.id===id):{date:today(),amount:'',gst:'',vendor:'',cat:'',desc:'',method:'Card',orderId:orderId||'',receipt:'',rName:'',note:''};if(!e)return;
  M={kind:'exp',id:id||null,e:clone(e),file:null,dirty:false};showModal(expHtml(M.e));
}
function expHtml(e){
  const ords=S.ord.slice().sort((a,b)=>(b.created||'').localeCompare(a.created||'')),vend=[...new Set(S.exp.map(x=>x.vendor).filter(Boolean))].sort();
  return head(M.id?'Expense':'New expense',M.id?(e.vendor||'Money out'):'Money out',M.id?fd(e.date):'Anything you paid for the business: supplies, a handyman, ads, fuel…')+`<div class="mb"><div class="grid g3">
  <label><span>Date paid${RQM}</span><input id="x-date" type="date" value="${esc(e.date)}"></label>
  <label><span>Amount paid, incl. GST ($)${RQM}</span><input id="x-amount" inputmode="decimal" value="${esc(e.amount)}" placeholder="0.00"></label>
  <label>GST paid ($)<span class="xg"><input id="x-gst" inputmode="decimal" value="${esc(e.gst)}" placeholder="0 if none"><button class="btn sm" type="button" data-act="x-gst5" title="Work out ${+S.st.gst||5}% GST included in the amount">${+S.st.gst||5}%</button></span></label>
  <label><span>Paid to${RQM}</span><input id="x-vendor" list="x-vendors" value="${esc(e.vendor)}" placeholder="Home Depot, Raj (handyman)…" autocomplete="off"><datalist id="x-vendors">${vend.map(v=>`<option value="${esc(v)}">`).join('')}</datalist></label>
  <label><span>Category${RQM}</span><select id="x-cat"><option value="">Choose…</option>${[...new Set([...EXPCAT,e.cat].filter(Boolean))].map(c=>`<option ${c===e.cat?'selected':''}>${esc(c)}</option>`).join('')}</select></label>
  <label>Paid with<select id="x-method">${[...new Set([...EXPM,e.method].filter(Boolean))].map(m=>`<option ${m===e.method?'selected':''}>${esc(m)}</option>`).join('')}</select></label>
  <label class="span2">What for<input id="x-desc" value="${esc(e.desc)}" placeholder="e.g. Install help at Monica's, drill bits"></label>
  <label>For an order (optional)<select id="x-order"><option value="">Not for one order</option>${ords.map(o=>`<option value="${esc(o.id)}" ${o.id===e.orderId?'selected':''}>${esc(o.no)} · ${esc(cname(o.cusId)||'No customer')}</option>`).join('')}</select></label>
  <div class="full rcpt"><span class="lbl">Receipt (photo or PDF)</span><div id="x-rc">${rcptHtml(e)}</div></div>
  <label class="full">Note<textarea id="x-note" rows="2">${esc(e.note)}</textarea></label></div>
  <p class="muted" style="font-size:13px;margin-top:8px">Linking an expense to an order takes it off that order's profit. Keep receipts for 6 years; GST paid can only be claimed back with a receipt.</p></div>
  <div class="mf"><span>${M.id?'<button class="btn danger ghost" data-act="x-del">Delete</button>':''}</span><div class="acts"><button class="btn" data-act="close">Cancel</button><button class="btn pri" data-act="x-save">Save expense</button></div></div>`;
}
function rcptHtml(e){
  const f=M.file;
  return`${e.receipt&&!f?`<div class="rrow"><button class="btn sm" data-act="x-rview">View receipt</button><span class="muted">${esc(e.rName||'Receipt')}</span><button class="btn sm ghost" data-act="x-rdel">Remove</button></div>`:''}${f?`<div class="rrow"><span>${esc(f.name)} · ${(f.size/1024).toFixed(0)} KB</span><span class="muted">uploads when you save</span><button class="btn sm ghost" data-act="x-rclear">Remove</button></div>`:''}<label class="btn sm rpick">${e.receipt||f?'Replace receipt':'Add receipt'}<input id="x-file" type="file" accept="image/*,application/pdf" hidden></label>`;
}
function expFromForm(){const e=M.e;for(const k of['date','amount','gst','vendor','cat','method','desc','note'])e[k]=val('x-'+k);e.orderId=val('x-order');return e}
async function saveExp(){
  const e=expFromForm(),a=num(e.amount),g=num(e.gst)||0,miss=[];
  if(!e.date)miss.push('date');if(!a||a<=0)miss.push('amount above $0');if(!e.vendor)miss.push('who you paid');if(!e.cat)miss.push('category');
  if(miss.length){toast('Add the '+miss.join(', '));return}
  if(g<0||g>a){toast('GST must be between $0 and the amount');return}
  e.amount=String(r2(a));e.gst=g?String(r2(g)):'';
  const isNew=!M.id,o={...e,id:M.id||uid('x'),created:e.created||today()};
  const dup=S.exp.find(x=>x.id!==o.id&&x.date===o.date&&r2(num(x.amount)||0)===r2(a)&&String(x.vendor||'').trim().toLowerCase()===o.vendor.trim().toLowerCase());
  if(dup&&!(await ask(`You already have ${money(a)} to ${dup.vendor} on ${fd(dup.date)}. Save this one too?`,'Save anyway')))return;
  if(M.file){const up=await upReceipt(o.id,M.file);if(!up)return;const old=o.receipt;o.receipt=up;o.rName=M.file.name;if(old)sb.storage.from('ops-receipts').remove([old]).catch(()=>{})}
  if(M.rDrop){sb.storage.from('ops-receipts').remove([M.rDrop]).catch(()=>{})}
  const[pa,pz]=mRange(),per=o.date>=pa&&o.date<=pz?(U.mP||'tm'):perFor(o.date),moved=per!==(U.mP||'tm')?MPER.find(x=>x[0]===per)[1]:'';
  U.mP=per;U.mF='All';U.mQ='';U.mN=100;U.hl=o.id;
  hideModal();if(!(await put('exp',o)))return;
  const more=await savedBox(o,isNew,moved);if(more){openExp(null,o.orderId||'');return}
  const r=document.querySelector('#mList .hl');if(r){r.scrollIntoView({block:'center'});setTimeout(()=>r.classList.add('fade'),2500)}
}
async function upReceipt(id,f){
  if(f.size>10485760){toast('That file is over 10 MB. Take a smaller photo.');return null}
  const ext=(f.name.match(/\.([a-z0-9]{2,5})$/i)||[])[1]||'jpg',path=`${document.documentElement.dataset.env==='dev'?'dev':'live'}/${id}/${Date.now()}.${ext.toLowerCase()}`;
  toast('Uploading receipt…');const{error}=await sb.storage.from('ops-receipts').upload(path,f,{contentType:f.type||undefined,upsert:false});
  if(error){toast('Receipt upload failed: '+(error.message||'try again'));return null}return path;
}
async function viewReceipt(){const p=M.e&&M.e.receipt;if(!p)return;const w=window.open('','_blank');const{data,error}=await sb.storage.from('ops-receipts').createSignedUrl(p,600);if(error||!data){if(w)w.close();toast('Could not open the receipt');return}if(w)w.location=data.signedUrl;else location.href=data.signedUrl}
async function delExp(){if(!(await ask('Delete this expense'+(M.e.receipt?' and its receipt':'')+'?','Delete')))return;const id=M.id,r=M.e.receipt;hideModal();if(await del('exp',id)){if(r)sb.storage.from('ops-receipts').remove([r]).catch(()=>{});toast('Expense deleted')}}
async function billPaid(ref){const[id,k]=ref.split('|'),o=clone(S.ord.find(x=>x.id===id)||{});if(!o.id)return;const d=val(`bp-${id}-${k}`)||today();o.sup={...(o.sup||{}),[k]:d};if(await put('ord',o))toast(`${k==='costPaid'?'Supplier cost':'Freight'} for ${o.no} counted as paid on ${fd(d)}`)}
function moneyCsv(){const[a,z]=mRange(),R=ledger().filter(x=>x.date>=a&&x.date<=z);saveFile(`Vision Printed Blinds money ${a==='0000-01-01'&&z.startsWith('9999')?'all':(a==='0000-01-01'?'start':a)+' to '+(z.startsWith('9999')?today():z)}.csv`,toCsv([['Date','In / out','Who','What','Category','Amount incl. GST (CAD)','GST (CAD)','Amount before GST (CAD)','Receipt'],...R.map(x=>[x.date,x.dir==='in'?'In':'Out',x.who,x.what,x.cat,(x.dir==='in'?1:-1)*x.amt,(x.dir==='in'?1:-1)*x.gst,(x.dir==='in'?1:-1)*r2(x.amt-x.gst),x.rcpt?'Yes':''])]))}

/* ---------- events ---------- */
document.addEventListener('change',e=>{const id=e.target.id;if(id==='mA'||id==='mZ'){U[id]=e.target.value;U.mN=100;render()}});
const ACT={close:()=>closeModal(),go:v=>{location.hash=v},
'cat-new':()=>openCat(),'cat-edit':id=>openCat(id),'cat-save':saveCat,'cat-del':delCat,'cat-import':openImport,'cat-doimport':doImport,'cat-export':exportCat,
'opt-new':()=>openOpt(),'opt-edit':id=>openOpt(id),'opt-save':saveOpt,'opt-del':delOpt,
'f-type':v=>{U.catT=v;U.catN=150;render()},'cat-more':()=>{U.catN+=300;$('#catList').innerHTML=catRows()},'f-q':v=>{U.qF=v;render()},'f-o':v=>{U.oF=v;render()},
'q-new':async id=>{if(M.kind==='quote'&&M.dirty&&!(await ask('Leave this quote without saving?','Leave')))return;openQuote(null,id||'')},
'q-open':async id=>{if(M.kind==='quote'&&M.dirty&&!(await ask('Leave this quote without saving?','Leave')))return;openQuote(id)},
'l-add':()=>{const L=M.q.lines;L.push(newLine(L[L.length-1]));M.dirty=true;$('#lines').innerHTML=linesHtml();updSum();const r=document.querySelectorAll('#lines .room');r[r.length-1].focus()},
'l-dup':i=>{const L=M.q.lines;L.splice(+i+1,0,{...clone(L[+i]),lid:uid('l')});M.dirty=true;$('#lines').innerHTML=linesHtml();updSum()},
'l-del':i=>{if(M.q.lines.length<2){toast('A quote needs at least one window');return}M.q.lines.splice(+i,1);M.dirty=true;$('#lines').innerHTML=linesHtml();updSum()},
'q-save':()=>saveQuote(),'q-pdf':()=>needQuote('download the quote PDF')&&quotePdf(),'q-fxnow':()=>{M.q.fx=+S.st.fx||1.4;M.q.fxDate=today();QFX=M.q.fx;M.dirty=true;$('#lines').innerHTML=linesHtml();updSum();toast('Quote now uses '+M.q.fx.toFixed(4)+'. Save to keep it.')},
'fx-now':fxNow,
'q-copy':()=>needQuote('send the quote')&&copyText(quoteEmail(M.q)),'q-accept':()=>needQuote('start the order')&&acceptQuote(),'q-del':delQuote,'q-newcus':showNewCus,'q-cussave':saveNewCus,
'o-open':async id=>{if(M.kind==='quote'&&M.dirty&&!(await ask('Leave this quote without saving?','Leave')))return;openOrder(id)},
'o-next':()=>{const o=curO(),n=OST[OST.indexOf(o.status)+1];if(n)setStatus(n)},'o-set':s=>setStatus(s),'o-toquote':()=>toQuote(),'o-pickset':()=>{const v=val('o-pick');if(v==='__quote')return toQuote();if(v===curO().status){toast('Already at '+v);return}setStatus(v)},'o-pay':addPay,'o-paydel':j=>delPay(+j),'o-inv':makeInvoice,'o-invpdf':()=>orderPdf('invoice'),'o-qpdf':()=>orderPdf('quote'),'o-csv':supplierCsv,'o-sup':saveSup,'o-cancel':cancelOrder,'o-del':delOrder,
'v-new':async id=>{if(await leaveOk())openVisit(null,id||'')},'v-open':async id=>{if(await leaveOk())openVisit(id)},'v-save':()=>saveVisit(),'v-copy':()=>copyText(visitText(M.v)),'v-quote':visitQuote,'v-del':delVisit,'v-newcus':showNewCus,
'v-wadd':()=>{const W=M.v.windows;W.push(newWin(W[W.length-1]));$('#wins').innerHTML=winsHtml();touch();const r=document.querySelectorAll('#wins .room');r[r.length-1].focus()},
'v-wdup':i=>{const W=M.v.windows;W.splice(+i+1,0,{...clone(W[+i]),wid:uid('w'),room:''});$('#wins').innerHTML=winsHtml();touch()},
'v-wdel':async i=>{if(M.v.windows.length<2){toast('Keep at least one window');return}if(!(await ask('Remove window '+(+i+1)+'?','Remove')))return;M.v.windows.splice(+i,1);$('#wins').innerHTML=winsHtml();touch()},
'x-new':async id=>{if(M.kind==='order'&&id)hideModal();openExp(null,id||'')},'x-open':async id=>{if(M.kind==='order')hideModal();openExp(id)},'x-save':saveExp,'x-del':delExp,'x-rview':viewReceipt,
'x-gst5':()=>{const a=num(val('x-amount'));if(!a){toast('Enter the amount first');return}$('#x-gst').value=gstIn(a).toFixed(2)},
'x-rdel':()=>{M.rDrop=M.e.receipt;M.e.receipt='';M.e.rName='';$('#x-rc').innerHTML=rcptHtml(M.e)},'x-rclear':()=>{M.file=null;$('#x-rc').innerHTML=rcptHtml(M.e)},
'm-f':f=>{U.mF=f;U.mN=100;render()},'m-all':()=>{U.mP='all';U.mN=100;render()},'m-more':()=>{U.mN+=200;$('#mList').innerHTML=mRows()},'m-billpaid':billPaid,'m-csv':moneyCsv,
'c-new':()=>openCus(),'c-open':id=>openCus(id),'c-save':saveCus,'c-del':delCus,'fr-use':k=>{if(M.kind!=='quote')return;M.q.ship=k;M.dirty=true;const sl=$('[data-q=ship]');if(sl){sl.value=k;sl.dispatchEvent(new Event('input',{bubbles:true}))}updSum();toast('Freight: '+shipName(k)+' '+money(totals(M.q).freightCad))},'st-save':saveSetup,'st-backup':backup,'tm-save':u=>tmSave(u),'pw-save':savePw,'sign-out':async()=>{await sb.auth.signOut();ME=null;if(live)sb.removeChannel(live);live=null;showLogin()}};
const ADMIN_ONLY=new Set(['q-fxnow','fx-now','x-new','x-open','x-save','x-del','x-rview','x-gst5','x-rdel','x-rclear','m-billpaid','m-csv','cat-new','cat-edit','cat-save','cat-del','cat-import','cat-doimport','cat-export','opt-new','opt-edit','opt-save','opt-del','q-new','q-open','q-save','q-pdf','q-copy','q-accept','q-del','v-quote','o-next','o-set','o-pickset','o-toquote','tm-save','o-pay','o-paydel','o-inv','o-invpdf','o-qpdf','o-csv','o-sup','o-cancel','o-del','c-del','st-save','st-backup']);
document.addEventListener('click',e=>{const a=e.target.closest('[data-act]');if(!a||a.disabled)return;if(ADMIN_ONLY.has(a.dataset.act)&&!isAdmin()){e.preventDefault();toast('Only the admin can do this.');return}const f=ACT[a.dataset.act];if(f){e.preventDefault();f(a.dataset.id)}});
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&!$('#modal').hidden&&$('#ask').hidden)closeModal();if(e.key==='Enter'&&e.target.matches('tr[data-act]'))e.target.click()});
$('#modal').addEventListener('click',e=>{if(e.target.id==='modal')closeModal()});
document.addEventListener('input',e=>{
  const el=e.target,id=el.id;
  if(id==='catQ'){U.catQ=el.value;U.catN=150;$('#catList').innerHTML=catRows();return}
  if(id==='qQ'){U.qQ=el.value;$('#qList').innerHTML=qRows();return}
  if(id==='cQ'){U.cQ=el.value;$('#cList').innerHTML=cRows();return}
  if(id==='mQ'){U.mQ=el.value;U.mN=100;$('#mList').innerHTML=mRows();return}
  if(id==='mP'){U.mP=el.value;U.mN=100;render();return}
  if(id==='mA'||id==='mZ')return;
  if(id==='x-file'){const f=el.files&&el.files[0];if(f){if(f.size>10485760){toast('That file is over 10 MB. Take a smaller photo.');return}M.file=f;expFromForm();$('#x-rc').innerHTML=rcptHtml(M.e)}return}
  if(M.kind==='exp'){M.dirty=true;return}
  if(id==='ci-pcad'){ciCad();return}
  if(id==='imp'){impPreview();return}
  if(M.kind==='visit'){visInput(el);return}
  if(M.kind!=='quote')return;const q=M.q;
  if(el.dataset.q){const k=el.dataset.q;if(k==='mode'&&el.value==='lines'&&q.mode!=='lines')freezeLines(q);if(k==='status'&&el.value==='Accepted'&&!hasOrder(q)){el.value=q.status||'Draft';if(needQuote('start the order'))acceptQuote();return}if(k==='status'&&el.value==='Sent'&&quoteIssues(q).length){el.value=q.status||'Draft';needQuote('mark it as sent');return}q[k]=el.value;M.dirty=true;if(k==='freightCad')q.freightUsd='';
    if(k==='ship'){const fi=$('[data-q=freightCad]');if(el.value==='manual'){fi.readOnly=false;fi.closest('label').querySelector('span').innerHTML='Freight (CAD)<span class="rq" aria-hidden="true">*</span>';fi.focus();fi.select()}else{fi.readOnly=true;fi.closest('label').querySelector('span').textContent='Freight (CAD) · worked out'}}
    if(k==='mode')$('#modeVal').outerHTML=modeVal(q);
    if(k==='install'){const ia=$('[data-q=installAmt]');ia.disabled=el.value!=='extra'}
    if(k==='cusId'||k==='date'){if(k==='date'&&q.isNew)q.valid=addDays(el.value||today(),+S.st.validDays||30),$('[data-q=valid]').value=q.valid}
    updSum();return}
  const line=el.closest('.line');if(!line)return;const i=+line.dataset.i,l=q.lines[i];M.dirty=true;
  const pr=pickInput(l,el);if(pr!==null){if(pr)line.outerHTML=lineHtml(l,i);else $('#lc'+i).innerHTML=lineCalcText(l);updSum();return}
  if(el.dataset.l==='price'){if(q.mode!=='lines'){freezeLines(q);q.mode='lines';const ms=$('[data-q=mode]');if(ms)ms.value='lines';$('#modeVal').outerHTML=modeVal(q);toast('Pricing is now set per window')}
    if(num(q.totalIncl)!=null){q.totalIncl='';const ti=$('[data-q=totalIncl]');if(ti)ti.value='';toast('Final total cleared: it is now the sum of the windows')}
    l.price=el.value;updSum();return}
  if(el.dataset.l){l[el.dataset.l]=el.value;if(el.dataset.l==='rateCad')l.rate=''}
  $('#lc'+i).innerHTML=lineCalcText(l);updSum();
});
addEventListener('hashchange',route);
{const th=()=>{const t=document.querySelector('.top');if(t&&t.offsetHeight)document.documentElement.style.setProperty('--toph',t.offsetHeight+'px')};try{new ResizeObserver(th).observe(document.querySelector('.top'))}catch(e){addEventListener('resize',th)}th()}
document.addEventListener('click',async e=>{const a=e.target.closest('#bnav a,#nav a,.brand,#gear');if(!a||$('#modal').hidden)return;e.preventDefault();e.stopPropagation();await closeModal();if(!$('#modal').hidden)return;const h=a.getAttribute('href')||'';if(h&&h!==location.hash)location.hash=h;else route()},true);
let LOGO=null;try{fetch(ASSET+'logo.png').then(r=>r.ok?r.blob():null).then(b=>{if(!b)return;const fr=new FileReader();fr.onload=()=>{LOGO=fr.result};fr.readAsDataURL(b)}).catch(()=>{})}catch(e){}
document.body.classList.add('out');boot();
}
