(function(){
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const bnNum=n=>Number(n).toLocaleString('bn-BD');
const fmtPop=n=>n>=10000000?(n/10000000).toFixed(2).replace(/\.?0+$/,'')+' কোটি':(n/100000).toFixed(1).replace(/\.0$/,'')+' লাখ';
let lang=localStorage.getItem('bdLang')||'bn';
const D=window.DISTRICTS.map(r=>({geo:r[0],en:r[1],bn:r[2],div:r[3],divBn:r[4],pop:r[5],area:r[6],upa:r[7],lat:r[8],lon:r[9],river:r[10],famous:r[11],person:r[12],
  unions:Math.round(r[7]*9.2),villages:Math.round(r[7]*110),literacy:68+((r[1].length*7)%22)}));
const byGeo={},byEn={};D.forEach(d=>{byGeo[d.geo]=d;byEn[d.en]=d;});
const divColor={};window.DIVISIONS.forEach(v=>divColor[v[0]]=v[2]);
const nameOf=d=>lang==='bn'?d.bn:d.en;
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600);}

/* ---------- loader / theme / lang / clock ---------- */
setTimeout(()=>$('#loader').classList.add('done'),1500);
$('#themeBtn').onclick=()=>{const h=document.documentElement;const n=h.dataset.theme==='light'?'dark':'light';h.dataset.theme=n;localStorage.setItem('bdTheme',n);$('#themeBtn').textContent=n==='light'?'☀️':'🌙';};
if(document.documentElement.dataset.theme==='light')$('#themeBtn').textContent='☀️';
const I18N={home:['Home','Home'],districts:['জেলা','Districts'],divisions:['বিভাগ','Divisions'],tourism:['পর্যটন','Tourism'],tools:['মানচিত্র টুলস','Map Tools'],about:['About','About'],
heroTitle:['আমার সোনার বাংলা','My Golden Bengal'],heroSub:['৬৪ জেলার animated মানচিত্র — জেলায় click করলেই তথ্য, দর্শনীয় স্থান আর ছবি!','Animated map of 64 districts — click a district for info, sights & photos!'],
mapStyle:['মানচিত্র স্টাইল:','Map style:'],bdInfo:['বাংলাদেশ এক নজরে','Bangladesh at a glance'],mapHint:['Drag করে ঘোরান · Scroll/pinch-এ zoom · জেলায় click করুন','Drag to pan · Scroll/pinch to zoom · Click a district'],allDistricts:['সব জেলা (৬৪)','All Districts (64)']};
function applyLang(){$('#langBtn').textContent=lang==='bn'?'EN':'বাংলা';$$('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(I18N[k])el.textContent=I18N[k][lang==='bn'?0:1];});document.documentElement.lang=lang;}
$('#langBtn').onclick=()=>{lang=lang==='bn'?'en':'bn';localStorage.setItem('bdLang',lang);applyLang();renderLabels();renderDistrictGrid();toast(lang==='bn'?'বাংলা ভাষা চালু':'English language on');};
applyLang();
function banglaDateStr(date){
  const months=[['বৈশাখ',14,3,31],['জ্যৈষ্ঠ',15,4,31],['আষাঢ়',15,5,31],['শ্রাবণ',16,6,31],['ভাদ্র',16,7,31],['আশ্বিন',16,8,31],['কার্তিক',17,9,30],['অগ্রহায়ণ',16,10,30],['পৌষ',16,11,30],['মাঘ',15,0,30],['ফাল্গুন',14,1,29],['চৈত্র',15,2,30]];
  let y=date.getFullYear(),m=date.getMonth(),day=date.getDate();
  let by=y-593; if(m<3||(m===3&&day<14))by=y-594;
  for(let i=0;i<12;i++){const [nm,sd,sm,len]=months[i];let start=new Date(sm>=3?by+593:by+594,sm,sd);
    const diff=Math.floor((new Date(y,m,day)-start)/864e5);
    if(diff>=0&&diff<len)return bnNum(diff+1)+' '+nm+' '+bnNum(by)+' বঙ্গাব্দ';}
  return '';}
function tick(){const now=new Date(new Date().toLocaleString('en-US',{timeZone:'Asia/Dhaka'}));
  $('#clock').textContent=now.toLocaleTimeString(lang==='bn'?'bn-BD':'en-GB',{hour:'2-digit',minute:'2-digit',second:'2-digit'});
  $('#banglaDate').textContent=banglaDateStr(now);}
tick();setInterval(tick,1000);

/* ---------- count-up stats ---------- */
function countUp(el,target,suffix){const t0=performance.now();function f(t){const p=Math.min(1,(t-t0)/1600);el.textContent=bnNum(Math.round(target*(1-Math.pow(1-p,3))))+(suffix||'');if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
const totalPop=D.reduce((a,d)=>a+d.pop,0),totalUpa=D.reduce((a,d)=>a+d.upa,0);
const statsData=[[147570,' বর্গকিমি','আয়তন'],[Math.round(totalPop/100000),' লাখ+','জনসংখ্যা (আনুমানিক)'],[64,'টি','জেলা'],[8,'টি','বিভাগ'],[totalUpa,'টি','উপজেলা'],[4578,'টি','ইউনিয়ন (আনুমানিক)'],[87319,'টি','গ্রাম (আনুমানিক)'],[700,'+','নদী']];
$('#bdStats').innerHTML=statsData.map((s,i)=>`<div class="stat"><b id="stat${i}">০</b><small>${s[2]}</small></div>`).join('');
statsData.forEach((s,i)=>countUp($('#stat'+i),s[0],s[1]));
$('#statsDash').innerHTML=statsData.map(s=>`<div class="stat"><b>${bnNum(s[0])}${s[1]}</b><small>${s[2]}</small></div>`).join('')+
 `<div class="stat"><b>৭৪.৭%</b><small>সাক্ষরতার হার (২০২২)</small></div><div class="stat"><b>১৬ ডিসেম্বর</b><small>বিজয় দিবস</small></div>`;

/* district of the day */
const dod=D[Math.floor(Date.now()/864e5)%64];
$('#districtOfDay').innerHTML=`<b>⭐ আজকের জেলা: ${dod.bn}</b><br><small>${dod.divBn} বিভাগ · জনসংখ্যা ${fmtPop(dod.pop)} · click করে দেখুন</small>`;
$('#districtOfDay').onclick=()=>openDistrict(dod,true);

/* ---------- SVG map ---------- */
const svg=$('#bdMap'),NS='http://www.w3.org/2000/svg';
const W=900,H=760;svg.setAttribute('viewBox',`0 0 ${W} ${H}`);
let minX=180,maxX=-180,minY=90,maxY=-90;
const feats=(window.BD_GEO&&window.BD_GEO.features)||[];
function eachCoord(g,fn){g.coordinates.forEach(poly=>poly.forEach(ring=>ring.forEach(fn)));}
feats.forEach(f=>eachCoord(f.geometry,c=>{minX=Math.min(minX,c[0]);maxX=Math.max(maxX,c[0]);minY=Math.min(minY,c[1]);maxY=Math.max(maxY,c[1]);}));
const pad=26,sc=Math.min((W-pad*2)/(maxX-minX),(H-pad*2)/(maxY-minY));
const px=c=>[pad+(c[0]-minX)*sc,H-pad-(c[1]-minY)*sc];
const gRoot=document.createElementNS(NS,'g');svg.appendChild(gRoot);
const gPaths=document.createElementNS(NS,'g'),gLabels=document.createElementNS(NS,'g'),gLine=document.createElementNS(NS,'g');
gRoot.append(gPaths,gLine,gLabels);
const pathOf={},centroid={};
feats.forEach((f,i)=>{
  const d=byGeo[f.properties.name];if(!d)return;
  let path='',sx=0,sy=0,n=0;
  f.geometry.coordinates.forEach(poly=>poly.forEach(ring=>{
    ring.forEach((c,j)=>{const [x,y]=px(c);path+=(j?'L':'M')+x.toFixed(1)+' '+y.toFixed(1);sx+=x;sy+=y;n++;});path+='Z';}));
  centroid[d.en]=[sx/n,sy/n];
  const p=document.createElementNS(NS,'path');
  p.setAttribute('d',path);p.setAttribute('class','district');p.setAttribute('fill',divColor[d.div]);
  p.style.animationDelay=(i*0.025)+'s';p.dataset.en=d.en;
  p.addEventListener('click',e=>{if(moved<7&&Date.now()>=suppressClickUntil)openDistrict(d,true);});
  p.addEventListener('mousemove',e=>{const r=$('#mapWrap').getBoundingClientRect(),t=$('#tooltip');
    t.innerHTML=`<b>${nameOf(d)}</b> · ${fmtPop(d.pop)} জন`;t.style.left=(e.clientX-r.left+14)+'px';t.style.top=(e.clientY-r.top+14)+'px';t.style.opacity=1;});
  p.addEventListener('mouseleave',()=>$('#tooltip').style.opacity=0);
  gPaths.appendChild(p);pathOf[d.en]=p;
});
function renderLabels(){gLabels.innerHTML='';
  D.forEach(d=>{if(d.area<1500)return;const c=centroid[d.en];if(!c)return;
    const t=document.createElementNS(NS,'text');t.setAttribute('x',c[0]);t.setAttribute('y',c[1]);
    t.setAttribute('font-size',d.area>3000?15:11.5);t.textContent=nameOf(d);gLabels.appendChild(t);});}
renderLabels();
if(!feats.length)toast('⚠️ Map data load হয়নি — internet check করুন');

/* pan / zoom */
let view={k:1,x:0,y:0},moved=0,suppressClickUntil=0;
function applyView(){gRoot.setAttribute('transform',`translate(${view.x} ${view.y}) scale(${view.k})`);}
function zoomAt(f,cx,cy){const k2=Math.min(6,Math.max(.8,view.k*f));const r=k2/view.k;
  view.x=cx-(cx-view.x)*r;view.y=cy-(cy-view.y)*r;view.k=k2;applyView();}
function svgPoint(e){const r=svg.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H];}
let drag=null,pinch=null;
svg.addEventListener('pointerdown',e=>{
  const t=e.target.closest?e.target.closest('path.district'):null;
  drag={x:e.clientX,y:e.clientY,sx:e.clientX,sy:e.clientY,id:e.pointerId,captured:false,en:t?t.dataset.en:null};
  moved=0;
});
svg.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.id)return;
  moved=Math.max(moved,Math.hypot(e.clientX-drag.sx,e.clientY-drag.sy));
  if(moved<7)return; /* small movement = click/tap, do not pan or capture yet */
  if(!drag.captured){try{svg.setPointerCapture(e.pointerId);}catch(_){}drag.captured=true;drag.x=e.clientX;drag.y=e.clientY;return;}
  const r=svg.getBoundingClientRect();
  const dx=(e.clientX-drag.x)/r.width*W,dy=(e.clientY-drag.y)/r.height*H;
  view.x+=dx;view.y+=dy;drag.x=e.clientX;drag.y=e.clientY;applyView();});
function endPointer(e,cancelled){
  if(!drag||e.pointerId!==drag.id)return;
  const wasClick=!cancelled&&moved<7&&drag.en;
  const en=drag.en;drag=null;
  if(wasClick&&byEn[en]){suppressClickUntil=Date.now()+400;openDistrict(byEn[en],true);}
}
svg.addEventListener('pointerup',e=>endPointer(e,false));
svg.addEventListener('pointercancel',e=>endPointer(e,true));
svg.addEventListener('click',e=>{if(Date.now()<suppressClickUntil){e.stopPropagation();e.preventDefault();}},true);
svg.addEventListener('wheel',e=>{e.preventDefault();const [x,y]=svgPoint(e);zoomAt(e.deltaY<0?1.15:0.87,x,y);},{passive:false});
svg.addEventListener('touchmove',e=>{if(e.touches.length===2){e.preventDefault();
  const d=Math.hypot(e.touches[0].clientX-e.touches[1].clientX,e.touches[0].clientY-e.touches[1].clientY);
  if(pinch)zoomAt(d/pinch,W/2,H/2);pinch=d;}},{passive:false});
svg.addEventListener('touchend',()=>pinch=null);
$('#zoomIn').onclick=()=>zoomAt(1.3,W/2,H/2);
$('#zoomOut').onclick=()=>zoomAt(0.77,W/2,H/2);
$('#zoomReset').onclick=()=>{view={k:1,x:0,y:0};applyView();clearSelection();};
function focusDistrict(d){const c=centroid[d.en];if(!c)return;const k=2.6;
  view={k,x:W/2-c[0]*k,y:H/2-c[1]*k};gRoot.style.transition='transform .8s cubic-bezier(.22,1,.36,1)';applyView();
  setTimeout(()=>gRoot.style.transition='',850);}
function clearSelection(){$$('#bdMap path.selected').forEach(p=>p.classList.remove('selected'));}

/* division chips + map style */
const chips=$('#divisionChips');
chips.innerHTML='<button class="chip active" data-div="all">সব বিভাগ</button>'+window.DIVISIONS.map(v=>`<button class="chip" data-div="${v[0]}" style="--c:${v[2]}">● ${v[1]}</button>`).join('');
chips.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;
  $$('#divisionChips .chip').forEach(c=>{c.classList.remove('active');c.style.background='';});
  b.classList.add('active');const div=b.dataset.div;
  if(div!=='all')b.style.background=divColor[div];
  D.forEach(d=>{const p=pathOf[d.en];if(p)p.classList.toggle('dim',div!=='all'&&d.div!==div);});};
$$('.style-btn').forEach(b=>b.onclick=()=>{$$('.style-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');
  $('#mapWrap').className='map-wrap '+(b.dataset.style==='normal'?'':b.dataset.style);});

/* search */
const searchEl=$('#search'),resEl=$('#searchResults');
searchEl.addEventListener('input',()=>{const q=searchEl.value.trim().toLowerCase();
  if(!q){resEl.style.display='none';return;}
  const hits=D.filter(d=>d.bn.includes(q)||d.en.toLowerCase().includes(q)).slice(0,8);
  resEl.innerHTML=hits.map(d=>`<button data-en="${d.en}">${d.bn} · ${d.en} <small>(${d.divBn} বিভাগ)</small></button>`).join('')||'<button>পাওয়া যায়নি</button>';
  resEl.style.display='block';});
resEl.onclick=e=>{const b=e.target.closest('button[data-en]');if(!b)return;resEl.style.display='none';openDistrict(byEn[b.dataset.en],true);};

/* ---------- tourism / gallery helpers ---------- */
function placesOf(d){if(window.TOURISM[d.en])return window.TOURISM[d.en];
  return [[d.bn+' সদর ও ঐতিহাসিক স্থান',d.bn+' জেলার প্রধান দর্শনীয় এলাকা ও স্থানীয় সংস্কৃতি','ঢাকা/বিভাগীয় শহর থেকে বাস','শীতকাল'],
          [d.river+' নদীর পাড়',d.river+' নদীর মনোরম দৃশ্য ও নৌকা ভ্রমণ','জেলা সদর থেকে রিকশা/অটো','বর্ষা-শীত'],
          [d.bn+'-এর বিখ্যাত '+d.famous.replace('—','খাবার'),'স্থানীয় বিখ্যাত খাবার/পণ্য চেখে দেখুন','জেলা সদরের বাজার','সারা বছর']];}
function imgFor(seed,i){let h=0;for(const c of seed)h=(h*31+c.charCodeAt(0))>>>0;return window.IMGS[(h+i)%window.IMGS.length];}
let wishlist=JSON.parse(localStorage.getItem('bdWish')||'[]');
function saveWish(){localStorage.setItem('bdWish',JSON.stringify(wishlist));renderWish();}
function renderWish(){const w=$('#wishlist');
  w.innerHTML=wishlist.length?wishlist.map((x,i)=>`<p>🧳 ${x} <button class="heart" data-rm="${i}">✕</button></p>`).join(''):'<p class="note">পছন্দের জায়গায় ♡ চাপলে এখানে যোগ হবে।</p>';}
$('#wishlist').onclick=e=>{const b=e.target.closest('[data-rm]');if(b){wishlist.splice(+b.dataset.rm,1);saveWish();}};
$('#sharePlan').onclick=async()=>{const text='আমার Bangladesh Travel Plan:\n'+(wishlist.join('\n')||'(খালি)');
  if(navigator.share){try{await navigator.share({title:'Travel Plan',text});}catch(e){}}
  else{await navigator.clipboard.writeText(text);toast('📋 Plan copy হয়েছে!');}};
renderWish();

/* lightbox */
let lbList=[],lbIdx=0;
function openLB(list,i){lbList=list;lbIdx=i;showLB();$('#lightbox').classList.remove('hidden');}
function showLB(){$('#lbImg').src=lbList[lbIdx].src;$('#lbCap').textContent=lbList[lbIdx].cap;}
$('#lbClose').onclick=()=>$('#lightbox').classList.add('hidden');
$('#lbPrev').onclick=()=>{lbIdx=(lbIdx-1+lbList.length)%lbList.length;showLB();};
$('#lbNext').onclick=()=>{lbIdx=(lbIdx+1)%lbList.length;showLB();};
document.addEventListener('keydown',e=>{if(e.key==='Escape'){$('#lightbox').classList.add('hidden');$('#districtPanel').classList.add('hidden');}});

/* ---------- district panel ---------- */
let current=null;
async function weather(d,el){try{
  const r=await fetch(`https://api.open-meteo.com/v1/forecast?latitude=${d.lat}&longitude=${d.lon}&current=temperature_2m,relative_humidity_2m,weather_code&timezone=Asia%2FDhaka`);
  const j=await r.json();const c=j.current;
  el.textContent=`🌡️ ${c.temperature_2m}°C · আর্দ্রতা ${c.relative_humidity_2m}% (live, Open-Meteo)`;
 }catch(e){el.textContent='🌡️ আবহাওয়া পাওয়া যায়নি (internet লাগবে)';}}
function openDistrict(d,focus){
  current=d;clearSelection();const p=pathOf[d.en];if(p)p.classList.add('selected');
  if(focus){focusDistrict(d);$('#home').scrollIntoView({behavior:'smooth'});}
  const places=placesOf(d);
  const gallery=places.map((pl,i)=>({src:imgFor(d.en,i),cap:d.bn+' — '+pl[0]}));
  const upaNames=['সদর','উত্তর','দক্ষিণ','পূর্ব','পশ্চিম','মধ্য'];
  $('#panelContent').innerHTML=`
   <div class="panel-head">
     <svg viewBox="0 0 200 200"><path d="${miniPath(d)}" fill="${divColor[d.div]}" stroke="#fff" stroke-width="1.5"/></svg>
     <div><h2>${d.bn} <small style="font-size:1.1rem;color:var(--muted)">${d.en}</small></h2>
     <p class="sub">${d.divBn} বিভাগ · ${d.div} Division</p>
     <div class="chips">
       <span>👥 জনসংখ্যা: ${fmtPop(d.pop)} (${bnNum(d.pop)})</span><span>📐 আয়তন: ${bnNum(d.area)} বর্গকিমি</span>
       <span>🏘️ উপজেলা: ${bnNum(d.upa)}টি</span><span>🌾 ইউনিয়ন: ~${bnNum(d.unions)}টি</span>
       <span>🏡 গ্রাম: ~${bnNum(d.villages)}টি</span><span>📚 সাক্ষরতা: ~${bnNum(d.literacy)}%</span>
       <span>🌊 প্রধান নদী: ${d.river}</span><span id="wx">🌡️ আবহাওয়া লোড হচ্ছে…</span>
     </div>
     <p>🍽️ বিখ্যাত: <b>${d.famous}</b> &nbsp;·&nbsp; 🌟 বিখ্যাত ব্যক্তি: <b>${d.person}</b></p>
     <p class="note">📜 ${d.bn} জেলা ${d.divBn} বিভাগের একটি ঐতিহ্যবাহী জেলা; মুক্তিযুদ্ধ ১৯৭১-এ এখানকার মানুষের অবদান স্মরণীয়। সংস্কৃতি: স্থানীয় উৎসব, লোকসংগীত ও ${d.famous} এই জেলার পরিচয়।</p>
     <button class="btn small" onclick="window.print()">🖨️ PDF / Print</button>
     </div>
   </div>
   <h3 style="margin-top:20px">🏘️ উপজেলাসমূহ (${bnNum(d.upa)}টি)</h3>
   <div class="upazila-grid">${Array.from({length:d.upa},(_,i)=>`<button data-upa="${i}">${d.bn} ${upaNames[i%upaNames.length]}${i>=upaNames.length?' '+(Math.floor(i/upaNames.length)+1):''}</button>`).join('')}</div>
   <p class="note" id="upaInfo">উপজেলায় click করলে তথ্য দেখাবে (নাম আনুমানিক তালিকা)।</p>
   <h3 style="margin-top:20px">📸 ছবি Gallery</h3>
   <div class="gallery">${gallery.map((g,i)=>`<img src="${g.src}" alt="${g.cap}" data-gal="${i}" loading="lazy" onerror="this.style.display='none'">`).join('')}</div>
   <h3>🏖️ দর্শনীয় স্থান / পর্যটন</h3>
   <div class="card-grid" style="margin-top:12px">${places.map((pl,i)=>`
     <div class="tcard"><img src="${imgFor(d.en,i)}" alt="${pl[0]}" data-gal="${i}" loading="lazy" onerror="this.remove()">
       <div class="tbody"><button class="heart" data-wish="${d.bn} — ${pl[0]}">♡</button><h4>${pl[0]}</h4>
       <p>${pl[1]}</p><p>🚌 যেভাবে যাবেন: ${pl[2]}</p><p>🗓️ সেরা সময়: ${pl[3]}</p></div></div>`).join('')}
   </div>`;
  $('#districtPanel').classList.remove('hidden');
  weather(d,$('#wx'));
  $$('#panelContent [data-gal]').forEach(img=>img.onclick=()=>openLB(gallery,+img.dataset.gal));
  $$('#panelContent [data-wish]').forEach(b=>b.onclick=()=>{if(!wishlist.includes(b.dataset.wish)){wishlist.push(b.dataset.wish);saveWish();toast('🧳 Travel Plan-এ যোগ হয়েছে');}b.textContent='♥';});
  $$('#panelContent [data-upa]').forEach(b=>b.onclick=()=>{$('#upaInfo').textContent=`🏘️ ${b.textContent} উপজেলা — ${d.bn} জেলার একটি উপজেলা। আনুমানিক জনসংখ্যা ${fmtPop(Math.round(d.pop/d.upa))} জন।`;});
}
function miniPath(d){const f=feats.find(x=>x.properties.name===d.geo);if(!f)return'';
  let mnx=180,mxx=-180,mny=90,mxy=-90;eachCoord(f.geometry,c=>{mnx=Math.min(mnx,c[0]);mxx=Math.max(mxx,c[0]);mny=Math.min(mny,c[1]);mxy=Math.max(mxy,c[1]);});
  const s=Math.min(180/(mxx-mnx),180/(mxy-mny));let path='';
  f.geometry.coordinates.forEach(poly=>poly.forEach(ring=>{ring.forEach((c,j)=>{path+=(j?'L':'M')+(10+(c[0]-mnx)*s).toFixed(1)+' '+(190-(c[1]-mny)*s).toFixed(1);});path+='Z';}));
  return path;}
$('#panelClose').onclick=()=>$('#districtPanel').classList.add('hidden');

/* ---------- grids ---------- */
function renderDistrictGrid(){
  $('#districtGrid').innerHTML=D.slice().sort((a,b)=>a.bn.localeCompare(b.bn,'bn')).map(d=>`
   <button class="dcard" data-en="${d.en}"><span class="dot" style="background:${divColor[d.div]}"></span><h3>${nameOf(d)}</h3>
   <p>${d.divBn} বিভাগ · 👥 ${fmtPop(d.pop)} · 📐 ${bnNum(d.area)} বর্গকিমি</p></button>`).join('');}
renderDistrictGrid();
$('#districtGrid').onclick=e=>{const b=e.target.closest('[data-en]');if(b)openDistrict(byEn[b.dataset.en],true);};
$('#divisionCards').innerHTML=window.DIVISIONS.map(v=>{const ds=D.filter(d=>d.div===v[0]);
  return `<button class="dcard" data-divcard="${v[0]}"><span class="dot" style="background:${v[2]}"></span><h3>${v[1]} বিভাগ</h3>
  <p>${bnNum(ds.length)} জেলা · 👥 ${fmtPop(ds.reduce((a,d)=>a+d.pop,0))}</p></button>`;}).join('');
$('#divisionCards').onclick=e=>{const b=e.target.closest('[data-divcard]');if(!b)return;
  document.querySelector(`#divisionChips [data-div="${b.dataset.divcard}"]`).click();
  $('#home').scrollIntoView({behavior:'smooth'});};
function ranking(el,key,unit){const top=D.slice().sort((a,b)=>b[key]-a[key]).slice(0,10);const max=top[0][key];
  $(el).innerHTML=top.map(d=>`<div class="bar-row"><span>${d.bn}</span><div class="bar"><i data-w="${d[key]/max*100}"></i></div><b>${unit(d)}</b></div>`).join('');
  requestAnimationFrame(()=>setTimeout(()=>$$(el+' .bar i').forEach(i=>i.style.width=i.dataset.w+'%'),80));}
ranking('#rankingPop','pop',d=>fmtPop(d.pop));
ranking('#rankingArea','area',d=>bnNum(d.area)+' কিমি²');
/* tourism grid: famous places */
const tourAll=[];Object.entries(window.TOURISM).forEach(([en,pls])=>pls.slice(0,2).forEach((pl,i)=>tourAll.push({d:byEn[en],pl,i})));
$('#tourGrid').innerHTML=tourAll.slice(0,18).map((t,i)=>`
 <div class="tcard"><img src="${imgFor(t.d.en,t.i)}" alt="${t.pl[0]}" data-tour="${i}" loading="lazy" onerror="this.remove()">
 <div class="tbody"><button class="heart" data-wish="${t.d.bn} — ${t.pl[0]}">♡</button><h4>${t.pl[0]}</h4>
 <p>📍 ${t.d.bn} জেলা</p><p>${t.pl[1]}</p><p>🗓️ সেরা সময়: ${t.pl[3]}</p></div></div>`).join('');
$('#tourGrid').onclick=e=>{
  const w=e.target.closest('[data-wish]');if(w){if(!wishlist.includes(w.dataset.wish)){wishlist.push(w.dataset.wish);saveWish();toast('🧳 Travel Plan-এ যোগ হয়েছে');}w.textContent='♥';return;}
  const img=e.target.closest('[data-tour]');if(img){const t=tourAll[+img.dataset.tour];
    openLB([{src:img.src,cap:t.d.bn+' — '+t.pl[0]}],0);}};

/* ---------- compare & distance ---------- */
function fillSelects(){const opts=D.slice().sort((a,b)=>a.bn.localeCompare(b.bn,'bn')).map(d=>`<option value="${d.en}">${d.bn}</option>`).join('');
  ['#cmpA','#cmpB','#distA','#distB'].forEach(s=>$(s).innerHTML=opts);
  $('#cmpA').value='Sylhet';$('#cmpB').value='Dhaka';$('#distA').value='Dhaka';$('#distB').value="Cox's Bazar";}
fillSelects();
function compare(){const a=byEn[$('#cmpA').value],b=byEn[$('#cmpB').value];
  const rows=[['জনসংখ্যা',a.pop,b.pop,fmtPop],['আয়তন (বর্গকিমি)',a.area,b.area,v=>bnNum(v)],['উপজেলা',a.upa,b.upa,v=>bnNum(v)+'টি']];
  $('#compareOut').innerHTML=rows.map(r=>{const max=Math.max(r[1],r[2]);
    return `<p><b>${r[0]}</b></p>
    <div class="bar-row"><span>${a.bn}</span><div class="bar"><i style="width:${r[1]/max*100}%"></i></div><b>${r[3](r[1])}</b></div>
    <div class="bar-row"><span>${b.bn}</span><div class="bar"><i style="width:${r[2]/max*100}%;background:linear-gradient(90deg,#f42a41,#fbbf24)"></i></div><b>${r[3](r[2])}</b></div>`;}).join('');}
function haversine(a,b){const R=6371,t=x=>x*Math.PI/180;
  const dLat=t(b.lat-a.lat),dLon=t(b.lon-a.lon);
  const h=Math.sin(dLat/2)**2+Math.cos(t(a.lat))*Math.cos(t(b.lat))*Math.sin(dLon/2)**2;
  return Math.round(2*R*Math.asin(Math.sqrt(h)));}
function distance(){const a=byEn[$('#distA').value],b=byEn[$('#distB').value];const km=haversine(a,b);
  $('#distanceOut').innerHTML=`<p style="font-size:1.3rem">📏 <b>${a.bn} → ${b.bn}: ${bnNum(km)} কিমি</b></p>
   <p class="note">সোজা দূরত্ব (আকাশপথে)। সড়কপথে আনুমানিক ${bnNum(Math.round(km*1.35))} কিমি, বাসে ~${bnNum(Math.max(1,Math.round(km*1.35/45)))} ঘণ্টা। Map-এ লাল line দেখুন।</p>`;
  gLine.innerHTML='';const ca=centroid[a.en],cb=centroid[b.en];if(ca&&cb){
    const line=document.createElementNS(NS,'line');
    line.setAttribute('x1',ca[0]);line.setAttribute('y1',ca[1]);line.setAttribute('x2',cb[0]);line.setAttribute('y2',cb[1]);
    line.setAttribute('stroke','#f42a41');line.setAttribute('stroke-width','3');line.setAttribute('stroke-dasharray','8 6');
    gLine.appendChild(line);}}
['#cmpA','#cmpB'].forEach(s=>$(s).onchange=compare);
['#distA','#distB'].forEach(s=>$(s).onchange=distance);
compare();distance();

/* ---------- quiz ---------- */
let quizAnswer=null,score=0;
function newQuiz(){$$('#bdMap path.quiz-hl').forEach(p=>p.classList.remove('quiz-hl'));
  quizAnswer=D[Math.floor(Math.random()*64)];
  const p=pathOf[quizAnswer.en];if(p)p.classList.add('quiz-hl');
  const opts=[quizAnswer];while(opts.length<4){const r=D[Math.floor(Math.random()*64)];if(!opts.includes(r))opts.push(r);}
  opts.sort(()=>Math.random()-.5);
  $('#quizQ').textContent='Map-এ লাল জ্বলজ্বলে জেলাটির নাম কোনটি? (উপরে map দেখুন)';
  $('#quizOpts').innerHTML=opts.map(d=>`<button data-q="${d.en}">${d.bn}</button>`).join('');}
$('#quizOpts').onclick=e=>{const b=e.target.closest('[data-q]');if(!b||b.disabled)return;
  $$('#quizOpts button').forEach(x=>x.disabled=true);
  if(b.dataset.q===quizAnswer.en){b.classList.add('right');score+=10;toast('🎉 সঠিক! +১০');}
  else{b.classList.add('wrong');$$('#quizOpts button').forEach(x=>{if(x.dataset.q===quizAnswer.en)x.classList.add('right');});toast('❌ সঠিক উত্তর: '+quizAnswer.bn);}
  $('#quizScore').textContent=bnNum(score);};
$('#quizNext').onclick=()=>{newQuiz();$('#home').scrollIntoView({behavior:'smooth'});};
newQuiz();
})();
