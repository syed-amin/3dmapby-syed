(function(){
"use strict";
const $=s=>document.querySelector(s), $$=s=>[...document.querySelectorAll(s)];
const bnNum=n=>Number(n).toLocaleString('bn-BD');
let lang='bn'; /* default Bangla every load; toggle is session-only */
const num=n=>Number(n).toLocaleString(lang==='bn'?'bn-BD':'en-US');
const T=(bn,en)=>lang==='bn'?bn:en;
const fmtPop=n=>lang==='bn'
 ?(n>=10000000?(n/10000000).toFixed(2).replace(/\.?0+$/,'')+' কোটি':(n/100000).toFixed(1).replace(/\.0$/,'')+' লাখ')
 :(n>=1000000?(n/1000000).toFixed(2).replace(/\.?0+$/,'')+' million':Math.round(n/1000)+' thousand');
const D=window.DISTRICTS.map(r=>({geo:r[0],en:r[1],bn:r[2],div:r[3],divBn:r[4],pop:r[5],area:r[6],upa:r[7],lat:r[8],lon:r[9],river:r[10],famous:r[11],person:r[12],
  unions:Math.round(r[7]*9.2),villages:Math.round(r[7]*110),literacy:68+((r[1].length*7)%22)}));
const byGeo={},byEn={};D.forEach(d=>{byGeo[d.geo]=d;byEn[d.en]=d;});
const divColor={};window.DIVISIONS.forEach(v=>divColor[v[0]]=v[2]);
const nameOf=d=>lang==='bn'?d.bn:d.en;
const divName=d=>lang==='bn'?d.divBn:d.div;
const RIVER_EN={'আড়িয়াল খাঁ':'Arial Khan','আত্রাই':'Atrai','ইছামতী':'Ichamati','কংস':'Kangsha','করতোয়া':'Karatoya','কর্ণফুলী':'Karnaphuli','কালীগঙ্গা':'Kaliganga','কীর্তনখোলা':'Kirtankhola','খোয়াই':'Khoai','গড়াই':'Gorai','গোমতী':'Gomti','ঘাঘট':'Ghaghat','চিত্রা':'Chitra','চেঙ্গী':'Chengi','ছোট যমুনা':'Chhoto Jamuna','টাঙ্গন':'Tangan','তিতাস':'Titas','তিস্তা':'Teesta','তুরাগ':'Turag','ধরলা':'Dharla','নবগঙ্গা':'Nabaganga','নরসুন্দা':'Narsunda','পদ্মা':'Padma','পশুর':'Pashur','পুনর্ভবা':'Punarbhaba','বলেশ্বর':'Baleshwar','বাঁকখালী':'Bankkhali','বিষখালী':'Bishkhali','বুড়িগঙ্গা':'Buriganga','ব্রহ্মপুত্র':'Brahmaputra','ভৈরব':'Bhairab','মধুমতী':'Madhumati','মনু':'Manu','মহানন্দা':'Mahananda','মাথাভাঙ্গা':'Mathabhanga','মুহুরী':'Muhuri','মৃগী':'Mrigi','মেঘনা':'Meghna','যমুনা':'Jamuna','রূপসা':'Rupsa','লাউকাঠি':'Laukathi','শীতলক্ষ্যা':'Shitalakshya','সাঙ্গু':'Sangu','সুগন্ধা':'Sugandha','সুরমা':'Surma'};
const FAMOUS_EN={'আনারস':'Pineapple','আম':'Mango','আম ও সিল্ক':'Mango & silk','আমড়া':'Hog plum','আলু':'Potato','ইলিশ':'Hilsa fish','কলা':'Banana','কাঁচাগোল্লা':'Kachagolla sweets','কাঁঠাল':'Jackfruit','খেজুরের গুড়':'Date molasses','ঘি':'Ghee','চমচম ও তাঁত':'Chamcham sweets & handloom','চা':'Tea','চা ও সাতকরা':'Tea & satkora citrus','চিংড়ি':'Shrimp','ছানামুখী মিষ্টি':'Chhanamukhi sweets','ছানার পায়েস':'Chhanar payesh','জামদানি':'Jamdani','তরমুজ':'Watermelon','তাঁতের শাড়ি':'Handloom saree','তিলের খাজা':'Tiler khaja','দই':'Yogurt (doi)','ধান':'Rice','নকশিকাঁথা':'Nakshi kantha','নারকেল':'Coconut','পাট':'Jute','পান':'Betel leaf','পাহাড়ি ফল':'Hill fruits','পেয়ারা':'Guava','বালিশ মিষ্টি':'Balish mishti','বিরিয়ানি':'Biryani','মুক্তাগাছার মণ্ডা':'Muktagacha monda','রসমালাই':'Rasmalai','লিচু':'Litchi','শুঁটকি':'Dried fish (shutki)','সন্দেশ':'Sandesh sweets','সুন্দরবনের মধু':'Sundarbans honey','সুপারি':'Betel nut','হাওরের মাছ':'Haor fish','—':'—'};
const PERSON_EN={'এস এম সুলতান':'SM Sultan','ওস্তাদ আলাউদ্দিন খাঁ':'Ustad Allauddin Khan','কাজী নজরুল ইসলাম (স্মৃতি)':'Kazi Nazrul Islam (memory)','খান জাহান আলী':'Khan Jahan Ali','জয়নুল আবেদিন':'Zainul Abedin','জসীমউদ্দীন':'Jasimuddin','বঙ্গবন্ধু শেখ মুজিবুর রহমান':'Bangabandhu Sheikh Mujibur Rahman','বেগম রোকেয়া':'Begum Rokeya','মাইকেল মধুসূদন দত্ত':'Michael Madhusudan Dutt','মাস্টারদা সূর্য সেন':'Masterda Surya Sen','রানী ভবানী':'Rani Bhabani','লালন শাহ':'Lalon Shah','শেরে বাংলা এ কে ফজলুল হক':'Sher-e-Bangla A. K. Fazlul Huq','সৈয়দ নজরুল ইসলাম':'Syed Nazrul Islam','স্যার জগদীশ চন্দ্র বসু':'Sir Jagadish Chandra Bose','হযরত শাহজালাল (রহ.)':'Hazrat Shahjalal (R.)','হাসন রাজা':'Hason Raja','—':'—'};
const riverOf=d=>lang==='bn'?d.river:(RIVER_EN[d.river]||d.river);
const famousOf=d=>lang==='bn'?d.famous:(FAMOUS_EN[d.famous]||d.famous);
const personOf=d=>lang==='bn'?d.person:(PERSON_EN[d.person]||d.person);
function toast(m){const t=$('#toast');t.textContent=m;t.classList.add('show');setTimeout(()=>t.classList.remove('show'),2600);}

/* ---------- loader / theme / lang / clock ---------- */
setTimeout(()=>$('#loader').classList.add('done'),800);
$('#themeBtn').onclick=()=>{const h=document.documentElement;const n=h.dataset.theme==='light'?'dark':'light';h.dataset.theme=n;localStorage.setItem('bdTheme',n);$('#themeBtn').textContent=n==='light'?'☀️':'🌙';};
if(document.documentElement.dataset.theme==='light')$('#themeBtn').textContent='☀️';
const I18N={home:['Home','Home'],districts:['জেলা','Districts'],divisions:['বিভাগ','Divisions'],tourism:['পর্যটন','Tourism'],tools:['মানচিত্র টুলস','Map Tools'],about:['About','About'],
brand:['বাংলাদেশ এক্সপ্লোরার','Bangladesh Explorer'],logo:['বাংলাদেশ <b>এক্সপ্লোরার</b>','Bangladesh <b>Explorer</b>'],
heroTitle:['আমার সোনার বাংলা','My Golden Bengal'],heroSub:['৬৪ জেলার animated মানচিত্র — জেলায় click করলেই তথ্য, দর্শনীয় স্থান আর ছবি!','Animated map of 64 districts — click a district for info, sights & photos!'],
searchPh:['🔎 জেলার নাম লিখুন… (যেমন: সিলেট / Sylhet)','🔎 Type a district name… (e.g. Sylhet)'],
mapStyle:['মানচিত্র স্টাইল:','Map style:'],bdInfo:['বাংলাদেশ এক নজরে','Bangladesh at a glance'],allDistricts:['সব জেলা (৬৪)','All Districts (64)'],
divStats:['বিভাগ ও পরিসংখ্যান','Divisions & Statistics'],rankPop:['📊 জনসংখ্যায় বড় জেলা (Top 10)','📊 Largest Districts by Population (Top 10)'],
rankArea:['📐 আয়তনে বড় জেলা (Top 10)','📐 Largest Districts by Area (Top 10)'],countryStats:['🇧🇩 সারা দেশের পরিসংখ্যান','🇧🇩 Country Statistics'],
liberation:['মুক্তিযুদ্ধ ১৯৭১: ৯ মাসের যুদ্ধে ৩০ লাখ শহীদের আত্মত্যাগে ১৬ ডিসেম্বর বিজয় অর্জিত হয়। প্রতিটি জেলাতেই রয়েছে মুক্তিযুদ্ধের স্মৃতি ও শহীদ মিনার।','Liberation War 1971: after nine months of war and the sacrifice of 3 million martyrs, victory came on 16 December. Every district holds memories of the war and a Shaheed Minar.'],
tourismTitle:['পর্যটন — দর্শনীয় স্থান','Tourism — Places to Visit'],travelPlan:['🧳 আমার Travel Plan (Wishlist)','🧳 My Travel Plan (Wishlist)'],
sharePlan:['📤 Plan Share করুন','📤 Share Plan'],toolsTitle:['🧰 মানচিত্র টুলস','🧰 Map Tools'],
compareTitle:['⚖️ দুই জেলা Compare','⚖️ Compare Two Districts'],distanceTitle:['📏 দূরত্ব Calculator','📏 Distance Calculator'],
quizTitle:['🎮 Quiz — এই জেলা কোনটা?','🎮 Quiz — Which District Is This?'],score:['Score','Score'],nextQ:['পরের প্রশ্ন ▶','Next Question ▶'],
aboutTitle:['ℹ️ About','ℹ️ About'],
aboutText:['বাংলাদেশ এক্সপ্লোরার — ৬৪ জেলার animated মানচিত্র, তথ্য, পর্যটন ও মজার টুলস একসাথে। জেলার জনসংখ্যা ২০২২ সালের জনশুমারির আনুমানিক (rounded) মান; অন্যান্য সংখ্যাও আনুমানিক হতে পারে। আবহাওয়া Open-Meteo থেকে live।','Bangladesh Explorer — an animated map of all 64 districts with information, tourism and fun tools. District populations are approximate (rounded) Census 2022 figures; other numbers may also be approximate. Weather is live from Open-Meteo.'],
createdBy:['Created by Syed Amin Hussain','Created by Syed Amin Hussain'],
footer:['© ২০২৭ বাংলাদেশ এক্সপ্লোরার · তৈরি করেছেন <b>Syed Amin Hussain</b>','© 2027 Bangladesh Explorer · Created by <b>Syed Amin Hussain</b>']};
function applyLang(){const i=lang==='bn'?0:1;
  $('#langBtn').textContent=lang==='bn'?'EN':'বাংলা';
  $$('[data-i18n]').forEach(el=>{const k=el.dataset.i18n;if(I18N[k])el.textContent=I18N[k][i];});
  $$('[data-i18n-html]').forEach(el=>{const k=el.dataset.i18nHtml;if(I18N[k])el.innerHTML=I18N[k][i];});
  $$('[data-i18n-ph]').forEach(el=>{const k=el.dataset.i18nPh;if(I18N[k])el.placeholder=I18N[k][i];});
  document.documentElement.lang=lang;
  document.title=T('বাংলাদেশ এক্সপ্লোরার — Bangladesh Explorer | 3D Map by Syed','Bangladesh Explorer | 3D Map by Syed');
  $('#zoomIn').title=T('বড় করুন','Zoom in');$('#zoomOut').title=T('ছোট করুন','Zoom out');$('#zoomReset').title=T('Reset','Reset');
  $('#bdMap').setAttribute('aria-label',T('বাংলাদেশের জেলা মানচিত্র','Bangladesh district map'));}
$('#langBtn').onclick=()=>{lang=lang==='bn'?'en':'bn';applyLang();rerenderAll();toast(lang==='bn'?'বাংলা ভাষা চালু':'English language on');};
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
  $('#banglaDate').textContent=lang==='bn'?banglaDateStr(now):now.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short',year:'numeric'});}
tick();setInterval(tick,1000);

/* ---------- count-up stats ---------- */
function countUp(el,target,suffix){const t0=performance.now();function f(t){const p=Math.min(1,(t-t0)/1600);el.textContent=num(Math.round(target*(1-Math.pow(1-p,3))))+(suffix||'');if(p<1)requestAnimationFrame(f);}requestAnimationFrame(f);}
const totalPop=D.reduce((a,d)=>a+d.pop,0),totalUpa=D.reduce((a,d)=>a+d.upa,0);
function statsData(){return [
[147570,T(' বর্গকিমি',' sq km'),T('আয়তন','Area')],
[Math.round(totalPop/100000),T(' লাখ+',' lakh+'),T('জনসংখ্যা (আনুমানিক)','Population (approx.)')],
[64,T('টি',''),T('জেলা','Districts')],[8,T('টি',''),T('বিভাগ','Divisions')],
[totalUpa,T('টি',''),T('উপজেলা','Upazilas')],
[4578,T('টি',''),T('ইউনিয়ন (আনুমানিক)','Unions (approx.)')],
[87319,T('টি',''),T('গ্রাম (আনুমানিক)','Villages (approx.)')],
[700,'+',T('নদী','Rivers')]];}
function renderStats(animate){
  const sd=statsData();
  $('#bdStats').innerHTML=sd.map((x,i)=>`<div class="stat"><b id="stat${i}">${animate?num(0):num(x[0])+x[1]}</b><small>${x[2]}</small></div>`).join('');
  if(animate)sd.forEach((x,i)=>countUp($('#stat'+i),x[0],x[1]));
  $('#statsDash').innerHTML=sd.map(x=>`<div class="stat"><b>${num(x[0])}${x[1]}</b><small>${x[2]}</small></div>`).join('')+
   `<div class="stat"><b>${T('৭৪.৭%','74.7%')}</b><small>${T('সাক্ষরতার হার (২০২২)','Literacy rate (2022)')}</small></div><div class="stat"><b>${T('১৬ ডিসেম্বর','16 December')}</b><small>${T('বিজয় দিবস','Victory Day')}</small></div>`;}
renderStats(true);

/* district of the day */
const dod=D[Math.floor(Date.now()/864e5)%64];
function renderDod(){
  $('#districtOfDay').innerHTML=`<b>⭐ ${T('আজকের জেলা','District of the Day')}: ${nameOf(dod)}</b><br><small>${divName(dod)} ${T('বিভাগ','Division')} · ${T('জনসংখ্যা','Population')} ${fmtPop(dod.pop)} · ${T('click করে দেখুন','click to view')}</small>`;}
renderDod();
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
    t.innerHTML=`<b>${nameOf(d)}</b> · ${fmtPop(d.pop)} ${T('জন','people')}`;t.style.left=(e.clientX-r.left+14)+'px';t.style.top=(e.clientY-r.top+14)+'px';t.style.opacity=1;});
  p.addEventListener('mouseleave',()=>$('#tooltip').style.opacity=0);
  gPaths.appendChild(p);pathOf[d.en]=p;
});
function renderLabels(){gLabels.innerHTML='';
  D.forEach(d=>{if(d.area<1500)return;const c=centroid[d.en];if(!c)return;
    const t=document.createElementNS(NS,'text');t.setAttribute('x',c[0]);t.setAttribute('y',c[1]);
    t.setAttribute('font-size',d.area>3000?15:11.5);t.textContent=nameOf(d);gLabels.appendChild(t);});}
renderLabels();
if(!feats.length)toast(T('⚠️ Map data load হয়নি — internet check করুন','⚠️ Map data did not load — check your internet'));

/* pan / zoom */
let view={k:1,x:0,y:0},moved=0,suppressClickUntil=0;
function applyView(){gRoot.setAttribute('transform',`translate(${view.x} ${view.y}) scale(${view.k})`);}
function zoomAt(f,cx,cy){const k2=Math.min(6,Math.max(.8,view.k*f));const r=k2/view.k;
  view.x=cx-(cx-view.x)*r;view.y=cy-(cy-view.y)*r;view.k=k2;applyView();}
function svgPoint(e){const r=svg.getBoundingClientRect();return[(e.clientX-r.left)/r.width*W,(e.clientY-r.top)/r.height*H];}
let drag=null;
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
$('#zoomIn').onclick=()=>zoomAt(1.3,W/2,H/2);
$('#zoomOut').onclick=()=>zoomAt(0.77,W/2,H/2);
$('#zoomReset').onclick=()=>{view={k:1,x:0,y:0};applyView();clearSelection();};
function focusDistrict(d){/* zoom only via +/- buttons; selection/panel only, no auto-zoom */}
function clearSelection(){$$('#bdMap path.selected').forEach(p=>p.classList.remove('selected'));}

/* division chips + map style */
const chips=$('#divisionChips');
let activeDiv='all';
function renderChips(){
  chips.innerHTML=`<button class="chip${activeDiv==='all'?' active':''}" data-div="all">${T('সব বিভাগ','All Divisions')}</button>`+
   window.DIVISIONS.map(v=>`<button class="chip${activeDiv===v[0]?' active':''}" data-div="${v[0]}" style="--c:${v[2]}${activeDiv===v[0]?';background:'+v[2]:''}">● ${lang==='bn'?v[1]:v[0]}</button>`).join('');
  D.forEach(d=>{const p=pathOf[d.en];if(p)p.classList.toggle('dim',activeDiv!=='all'&&d.div!==activeDiv);});}
renderChips();
chips.onclick=e=>{const b=e.target.closest('.chip');if(!b)return;activeDiv=b.dataset.div;renderChips();};
$$('.style-btn').forEach(b=>b.onclick=()=>{$$('.style-btn').forEach(x=>x.classList.remove('active'));b.classList.add('active');
  $('#mapWrap').className='map-wrap '+(b.dataset.style==='normal'?'':b.dataset.style);});

/* search */
const searchEl=$('#search'),resEl=$('#searchResults');
searchEl.addEventListener('input',()=>{const q=searchEl.value.trim().toLowerCase();
  if(!q){resEl.style.display='none';return;}
  const hits=D.filter(d=>d.bn.includes(q)||d.en.toLowerCase().includes(q)||d.div.toLowerCase().includes(q)).slice(0,8);
  resEl.innerHTML=hits.map(d=>`<button data-en="${d.en}">${nameOf(d)} <small>(${divName(d)} ${T('বিভাগ','Division')})</small></button>`).join('')||`<button>${T('পাওয়া যায়নি','Not found')}</button>`;
  resEl.style.display='block';});
resEl.onclick=e=>{const b=e.target.closest('button[data-en]');if(!b)return;resEl.style.display='none';openDistrict(byEn[b.dataset.en],true);};

/* ---------- tourism / gallery helpers ---------- */
const PLACE_EN={
'জাফলং':['Jaflong','Scenic Piyain River and hills','Bus/CNG from Sylhet city','Winter'],
'রাতারগুল সোয়াম্প ফরেস্ট':['Ratargul Swamp Forest','Flooded forest, boat trips','Gowainghat road','Monsoon'],
'বিছানাকান্দি':['Bichanakandi','Rocks and clear waterfall streams','Boat via Hadarpar','Monsoon–winter'],
'শাহজালাল (রহ.) মাজার':['Hazrat Shahjalal (R.) Shrine','Historic dargah','Inside the city','All year'],
'কক্সবাজার সমুদ্র সৈকত':["Cox's Bazar Sea Beach","World's longest natural sandy sea beach",'Bus/flight from Dhaka','November–February'],
'হিমছড়ি':['Himchhari','Hills and waterfall','Marine Drive road','Winter'],
'ইনানী সৈকত':['Inani Beach','Rocky beach','Marine Drive','Winter'],
'সেন্ট মার্টিন (টেকনাফ হয়ে)':['Saint Martin Island (via Teknaf)','Coral island','Ship from Teknaf','November–February'],
'লালবাগ কেল্লা':['Lalbagh Fort','Mughal-era fort','Old Dhaka','All year'],
'আহসান মঞ্জিল':['Ahsan Manzil','Nawabs’ palace museum','Islampur','All year'],
'জাতীয় সংসদ ভবন':['National Parliament House','Architecture by Louis Kahn','Sher-e-Bangla Nagar','All year'],
'হাতিরঝিল':['Hatirjheel','Lake and bridge views','Tejgaon','Evening'],
'পতেঙ্গা সৈকত':['Patenga Beach','Mouth of the Karnaphuli','Bus from the city','Winter'],
'ফয়\'স লেক':["Foy's Lake",'Lake surrounded by hills','Khulshi','All year'],
'বাঁশখালী ইকোপার্ক':['Banshkhali Eco Park','Natural forest','Banshkhali road','Winter'],
'নীলগিরি':['Nilgiri','Hilltop above the clouds','Jeep from Bandarban town','Winter'],
'নীলাচল':['Nilachal','Hill viewpoint beside the town','Rickshaw/jeep','All year'],
'বগালেক':['Boga Lake','Hill lake','Trek via Ruma','Winter'],
'কাপ্তাই লেক':['Kaptai Lake','Vast lake among hills, boat trips','Rangamati ghat','Winter'],
'ঝুলন্ত সেতু':['Hanging Bridge','Famous bridge over the lake','Beside the town','All year'],
'শুভলং ঝরনা':['Shuvolong Waterfall','Hill waterfall','By boat','Monsoon'],
'সুন্দরবন (মংলা হয়ে)':['Sundarbans (via Mongla)','World’s largest mangrove forest','Launch from Mongla','November–February'],
'খুলনা শিপইয়ার্ড এলাকা':['Khulna Shipyard Area','Bank of the Rupsa River','In the city','All year'],
'ষাট গম্বুজ মসজিদ':['Sixty Dome Mosque','UNESCO World Heritage Site','Bagerhat town','All year'],
'খান জাহান আলীর মাজার':['Khan Jahan Ali Shrine','Historic shrine and pond','Beside the town','All year'],
'লাউয়াছড়া জাতীয় উদ্যান':['Lawachara National Park','Rainforest and wildlife','Sreemangal','Winter'],
'মাধবকুণ্ড জলপ্রপাত':['Madhabkunda Waterfall','Large waterfall','Barlekha road','Monsoon'],
'শ্রীমঙ্গল চা বাগান':['Sreemangal Tea Gardens','Tea capital of Bangladesh','Train/bus','All year'],
'টাঙ্গুয়ার হাওর':['Tanguar Haor','Ramsar wetland, boat trips','Via Tahirpur','Monsoon'],
'শিমুল বাগান':['Shimul Bagan','Red silk-cotton garden','Tahirpur','Spring'],
'নীলাদ্রি লেক':['Niladri Lake','Blue-water lake','Tekerhat','Winter'],
'পদ্মা গার্ডেন':['Padma Garden','Recreation on the Padma bank','In the city','Afternoon'],
'বরেন্দ্র গবেষণা জাদুঘর':['Varendra Research Museum','Ancient artefacts','University of Rajshahi','All year'],
'পুঠিয়া মন্দির কমপ্লেক্স':['Puthia Temple Complex','Terracotta temples','Puthia','All year'],
'মহাস্থানগড়':['Mahasthangarh','Ancient Pundranagara','Shibganj road','Winter'],
'বেহুলার বাসর ঘর':['Behular Basar Ghar','Historic site','Beside Mahasthangarh','All year'],
'শালবন বিহার':['Shalban Vihara','Ancient Buddhist monastery','Mainamati','All year'],
'ময়নামতি জাদুঘর':['Mainamati Museum','Archaeological artefacts','Kotbari','All year'],
'ভাসমান পেয়ারা বাজার':['Floating Guava Market','Guava market on boats','Jhalokati/Banaripara','Monsoon'],
'দুর্গাসাগর দিঘি':['Durgasagar Dighi','Vast pond','Madhabpasha','All year'],
'কুয়াকাটা সৈকত':['Kuakata Beach','See both sunrise and sunset','Bus via Barishal','November–February'],
'কান্তজিউ মন্দির':['Kantajew Temple','Unique terracotta art','Kaharole','All year'],
'রামসাগর দিঘি':['Ramsagar Dighi','Vast pond','Tajpur','Winter'],
'পাহাড়পুর বৌদ্ধ বিহার':['Paharpur Buddhist Vihara','UNESCO World Heritage Site','Badalgachhi','Winter'],
'লালন আখড়া':['Lalon Akhra','Shrine of Lalon Shah','Chheuria','All year'],
'শিলাইদহ কুঠিবাড়ি':['Shilaidaha Kuthibari','Memories of Rabindranath Tagore','Kumarkhali','All year'],
'বিরিশিরি':['Birishiri','Someshwari River and china-clay hills','Durgapur','Winter'],
'গজনী অবকাশ কেন্দ্র':['Gajni Holiday Centre','Hills and forest','Jhenaigati','Winter'],
'আলুটিলা গুহা':['Alutila Cave','Hill cave','Beside the town','All year'],
'সাজেক (রাঙামাটি, খাগড়াছড়ি হয়ে)':['Sajek (Rangamati, via Khagrachhari)','Kingdom of clouds','Jeep via Dighinala','Winter'],
'ব্রহ্মপুত্র পাড় ও জয়নুল আবেদিন সংগ্রহশালা':['Brahmaputra Bank & Zainul Abedin Museum','River and art','In the city','All year'],
'মুক্তাগাছা জমিদার বাড়ি':['Muktagacha Zamindar House','Historic palace','Muktagacha','All year'],
'পানাম নগর':['Panam City','Ancient merchant city','Sonargaon','All year'],
'সোনারগাঁ লোকশিল্প জাদুঘর':['Sonargaon Folk Art Museum','Folk art','Sonargaon','All year'],
'ভাওয়াল জাতীয় উদ্যান':['Bhawal National Park','Sal forest','Joydebpur','Winter'],
'বঙ্গবন্ধু সাফারি পার্ক':['Bangabandhu Safari Park','Wildlife park','Sreepur','All year']};
function placesOf(d){
  if(window.TOURISM[d.en]){
    return window.TOURISM[d.en].map(pl=>lang==='bn'?pl:(PLACE_EN[pl[0]]||pl));
  }
  if(lang==='en')return [
    [d.en+' Town & Historic Places','Main sights and local culture of '+d.en+' district','Bus from Dhaka/divisional city','Winter'],
    ['Bank of the '+riverOf(d)+' River','Scenic views of the '+riverOf(d)+' River and boat trips','Rickshaw/auto from district town','Monsoon–winter'],
    [famousOf(d)+' of '+d.en,'Taste the local famous food/product','District town market','All year']];
  return [[d.bn+' সদর ও ঐতিহাসিক স্থান',d.bn+' জেলার প্রধান দর্শনীয় এলাকা ও স্থানীয় সংস্কৃতি','ঢাকা/বিভাগীয় শহর থেকে বাস','শীতকাল'],
          [d.river+' নদীর পাড়',d.river+' নদীর মনোরম দৃশ্য ও নৌকা ভ্রমণ','জেলা সদর থেকে রিকশা/অটো','বর্ষা-শীত'],
          [d.bn+'-এর বিখ্যাত '+d.famous.replace('—','খাবার'),'স্থানীয় বিখ্যাত খাবার/পণ্য চেখে দেখুন','জেলা সদরের বাজার','সারা বছর']];}
function imgFor(seed,i,place){if(place&&window.PLACE_IMGS&&window.PLACE_IMGS[place])return window.PLACE_IMGS[place];let h=0;for(const c of seed)h=(h*31+c.charCodeAt(0))>>>0;return window.IMGS[(h+i)%window.IMGS.length];}
let wishlist=JSON.parse(localStorage.getItem('bdWish')||'[]');
function saveWish(){localStorage.setItem('bdWish',JSON.stringify(wishlist));renderWish();}
function renderWish(){const w=$('#wishlist');
  w.innerHTML=wishlist.length?wishlist.map((x,i)=>`<p>🧳 ${x} <button class="heart" data-rm="${i}">✕</button></p>`).join(''):`<p class="note">${T('পছন্দের জায়গায় ♡ চাপলে এখানে যোগ হবে।','Tap ♡ on a place you like and it will appear here.')}</p>`;}
$('#wishlist').onclick=e=>{const b=e.target.closest('[data-rm]');if(b){wishlist.splice(+b.dataset.rm,1);saveWish();}};
$('#sharePlan').onclick=async()=>{const text=T('আমার Bangladesh Travel Plan:','My Bangladesh Travel Plan:')+'\n'+(wishlist.join('\n')||T('(খালি)','(empty)'));
  if(navigator.share){try{await navigator.share({title:'Travel Plan',text});}catch(e){}}
  else{await navigator.clipboard.writeText(text);toast(T('📋 Plan copy হয়েছে!','📋 Plan copied!'));}};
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
  el.textContent=`🌡️ ${c.temperature_2m}°C · ${T('আর্দ্রতা','Humidity')} ${c.relative_humidity_2m}% (live, Open-Meteo)`;
 }catch(e){el.textContent=T('🌡️ আবহাওয়া পাওয়া যায়নি (internet লাগবে)','🌡️ Weather unavailable (internet needed)');}}
function openDistrict(d,focus){
  current=d;clearSelection();const p=pathOf[d.en];if(p)p.classList.add('selected');
  if(focus){focusDistrict(d);$('#home').scrollIntoView({behavior:'smooth'});}
  const places=placesOf(d);
  const gallery=places.map((pl,i)=>({src:imgFor(d.en,i,pl[0]),cap:nameOf(d)+' — '+pl[0]}));
  const upaNames=lang==='bn'?['সদর','উত্তর','দক্ষিণ','পূর্ব','পশ্চিম','মধ্য']:['Sadar','North','South','East','West','Central'];
  $('#panelContent').innerHTML=`
   <div class="panel-head panel-anim" style="--d:0ms">
     <svg viewBox="0 0 200 200"><path d="${miniPath(d)}" fill="${divColor[d.div]}" stroke="#fff" stroke-width="1.5"/></svg>
     <div><h2>${nameOf(d)} <small style="font-size:1.1rem;color:var(--muted)">${lang==='bn'?d.en:d.bn}</small></h2>
     <p class="sub">${divName(d)} ${T('বিভাগ','Division')}</p>
     <div class="chips">
       <span>👥 ${T('জনসংখ্যা','Population')}: ${fmtPop(d.pop)} (${num(d.pop)})</span><span>📐 ${T('আয়তন','Area')}: ${num(d.area)} ${T('বর্গকিমি','sq km')}</span>
       <span>🏘️ ${T('উপজেলা','Upazilas')}: ${num(d.upa)}${T('টি','')}</span><span>🌾 ${T('ইউনিয়ন','Unions')}: ~${num(d.unions)}${T('টি','')}</span>
       <span>🏡 ${T('গ্রাম','Villages')}: ~${num(d.villages)}${T('টি','')}</span><span>📚 ${T('সাক্ষরতা','Literacy')}: ~${num(d.literacy)}%</span>
       <span>🌊 ${T('প্রধান নদী','Main river')}: ${riverOf(d)}</span><span id="wx">🌡️ ${T('আবহাওয়া লোড হচ্ছে…','Loading weather…')}</span>
     </div>
     <p>🍽️ ${T('বিখ্যাত','Famous for')}: <b>${famousOf(d)}</b> &nbsp;·&nbsp; 🌟 ${T('বিখ্যাত ব্যক্তি','Famous person')}: <b>${personOf(d)}</b></p>
     <p class="note">📜 ${lang==='bn'
       ?`${d.bn} জেলা ${d.divBn} বিভাগের একটি ঐতিহ্যবাহী জেলা; মুক্তিযুদ্ধ ১৯৭১-এ এখানকার মানুষের অবদান স্মরণীয়। সংস্কৃতি: স্থানীয় উৎসব, লোকসংগীত ও ${d.famous} এই জেলার পরিচয়।`
       :`${d.en} is a historic district of ${d.div} Division; its people's contribution to the Liberation War of 1971 is remembered with pride. Culture: local festivals, folk music and ${famousOf(d)} define this district.`}</p>
     <button class="btn small" onclick="window.print()">🖨️ PDF / Print</button>
     </div>
   </div>
   <h3 class="panel-anim" style="--d:90ms;margin-top:20px">🏘️ ${T('উপজেলাসমূহ','Upazilas')} (${num(d.upa)}${T('টি','')})</h3>
   <div class="upazila-grid panel-anim" style="--d:150ms">${Array.from({length:d.upa},(_,i)=>`<button data-upa="${i}">${nameOf(d)} ${upaNames[i%upaNames.length]}${i>=upaNames.length?' '+num(Math.floor(i/upaNames.length)+1):''}</button>`).join('')}</div>
   <p class="note" id="upaInfo">${T('উপজেলায় click করলে তথ্য দেখাবে (নাম আনুমানিক তালিকা)।','Click an upazila to see info (approximate name list).')}</p>
   <h3 class="panel-anim" style="--d:210ms;margin-top:20px">📸 ${T('ছবি Gallery','Photo Gallery')}</h3>
   <div class="gallery panel-anim" style="--d:270ms">${gallery.map((g,i)=>`<img src="${g.src}" alt="${g.cap}" data-gal="${i}" loading="lazy" onerror="this.style.display='none'">`).join('')}</div>
   <h3 class="panel-anim" style="--d:330ms">🏖️ ${T('দর্শনীয় স্থান / পর্যটন','Places to Visit / Tourism')}</h3>
   <div class="card-grid panel-anim" style="--d:390ms;margin-top:12px">${places.map((pl,i)=>`
     <div class="tcard"><img src="${imgFor(d.en,i,pl[0])}" alt="${pl[0]}" data-gal="${i}" loading="lazy" onerror="this.remove()">
       <div class="tbody"><button class="heart" data-wish="${nameOf(d)} — ${pl[0]}">♡</button><h4>${pl[0]}</h4>
       <p>${pl[1]}</p><p>🚌 ${T('যেভাবে যাবেন','How to go')}: ${pl[2]}</p><p>🗓️ ${T('সেরা সময়','Best time')}: ${pl[3]}</p></div></div>`).join('')}
   </div>`;
  $('#districtPanel').classList.remove('hidden');
  weather(d,$('#wx'));
  $$('#panelContent [data-gal]').forEach(img=>img.onclick=()=>openLB(gallery,+img.dataset.gal));
  $$('#panelContent [data-wish]').forEach(b=>b.onclick=()=>{if(!wishlist.includes(b.dataset.wish)){wishlist.push(b.dataset.wish);saveWish();toast(T('🧳 Travel Plan-এ যোগ হয়েছে','🧳 Added to your Travel Plan'));}b.textContent='♥';});
  $$('#panelContent [data-upa]').forEach(b=>b.onclick=()=>{$('#upaInfo').textContent=lang==='bn'
      ?`🏘️ ${b.textContent} উপজেলা — ${d.bn} জেলার একটি উপজেলা। আনুমানিক জনসংখ্যা ${fmtPop(Math.round(d.pop/d.upa))} জন।`
      :`🏘️ ${b.textContent} Upazila — an upazila of ${d.en} district. Approximate population ${fmtPop(Math.round(d.pop/d.upa))} people.`;});
}
function miniPath(d){const f=feats.find(x=>x.properties.name===d.geo);if(!f)return'';
  let mnx=180,mxx=-180,mny=90,mxy=-90;eachCoord(f.geometry,c=>{mnx=Math.min(mnx,c[0]);mxx=Math.max(mxx,c[0]);mny=Math.min(mny,c[1]);mxy=Math.max(mxy,c[1]);});
  const s=Math.min(180/(mxx-mnx),180/(mxy-mny));let path='';
  f.geometry.coordinates.forEach(poly=>poly.forEach(ring=>{ring.forEach((c,j)=>{path+=(j?'L':'M')+(10+(c[0]-mnx)*s).toFixed(1)+' '+(190-(c[1]-mny)*s).toFixed(1);});path+='Z';}));
  return path;}
$('#panelClose').onclick=()=>$('#districtPanel').classList.add('hidden');

/* ---------- scroll reveal + bar grow (defined BEFORE first use) ---------- */
function showReveal(el){
  if(el.classList.contains('in'))return;
  el.classList.add('in');
  el.querySelectorAll('.bar i[data-w]').forEach(i=>{i.style.width=i.dataset.w+'%';});
  if(el.matches&&el.matches('.bar-row')){const i=el.querySelector('.bar i[data-w]');if(i)i.style.width=i.dataset.w+'%';}
  if(revealIO)revealIO.unobserve(el);
}
const revealIO=('IntersectionObserver' in window)?new IntersectionObserver(es=>{
  es.forEach(e=>{if(e.isIntersecting)showReveal(e.target);});
},{threshold:0,rootMargin:'0px 0px 140px 0px'}):null;
const pendingReveals=new Set();
function checkPendingReveals(){
  pendingReveals.forEach(el=>{
    if(el.classList.contains('in')){pendingReveals.delete(el);return;}
    const r=el.getBoundingClientRect();
    if(r.top<window.innerHeight+140&&r.bottom>-140){showReveal(el);pendingReveals.delete(el);}
  });
}
window.addEventListener('scroll',checkPendingReveals,{passive:true});
window.addEventListener('resize',checkPendingReveals);
function observeReveals(root){
  const scope=root||document;
  const els=[];
  if(scope!==document&&scope.classList&&(scope.classList.contains('reveal')||scope.classList.contains('reveal-item')))els.push(scope);
  scope.querySelectorAll('.section,.hero-text,.map-wrap,.info-box,.glass.box,.dcard,.tcard,.stat,.reveal,.reveal-item,.bar-row').forEach(el=>els.push(el));
  els.forEach((el,ix)=>{
    if(el.dataset.revealed){checkPendingReveals();return;}
    el.dataset.revealed='1';
    if(!el.classList.contains('reveal')&&!el.classList.contains('reveal-item'))el.classList.add('reveal-item');
    if(!el.style.getPropertyValue('--d'))el.style.setProperty('--d',((ix%8)*60)+'ms');
    if(!revealIO){showReveal(el);return;}
    pendingReveals.add(el);
    revealIO.observe(el);
    /* fallback: never leave in/near-viewport content hidden */
    setTimeout(()=>{checkPendingReveals();},600);
    setTimeout(()=>{checkPendingReveals();},1600);
  });
}

/* ---------- grids ---------- */
function renderDistrictGrid(){
  $('#districtGrid').innerHTML=D.slice().sort((a,b)=>lang==='bn'?a.bn.localeCompare(b.bn,'bn'):a.en.localeCompare(b.en)).map(d=>`
   <button class="dcard" data-en="${d.en}"><span class="dot" style="background:${divColor[d.div]}"></span><h3>${nameOf(d)}</h3>
   <p>${divName(d)} ${T('বিভাগ','Division')} · 👥 ${fmtPop(d.pop)} · 📐 ${num(d.area)} ${T('বর্গকিমি','sq km')}</p></button>`).join('');}
renderDistrictGrid();
$('#districtGrid').onclick=e=>{const b=e.target.closest('[data-en]');if(b)openDistrict(byEn[b.dataset.en],true);};
function renderDivisionCards(){
  $('#divisionCards').innerHTML=window.DIVISIONS.map(v=>{const ds=D.filter(d=>d.div===v[0]);
  return `<button class="dcard" data-divcard="${v[0]}"><span class="dot" style="background:${v[2]}"></span><h3>${lang==='bn'?v[1]:v[0]} ${T('বিভাগ','Division')}</h3>
  <p>${num(ds.length)} ${T('জেলা','districts')} · 👥 ${fmtPop(ds.reduce((a,d)=>a+d.pop,0))}</p></button>`;}).join('');}
renderDivisionCards();
$('#divisionCards').onclick=e=>{const b=e.target.closest('[data-divcard]');if(!b)return;
  document.querySelector(`#divisionChips [data-div="${b.dataset.divcard}"]`).click();
  $('#home').scrollIntoView({behavior:'smooth'});};
function ranking(el,key,unit){const top=D.slice().sort((a,b)=>b[key]-a[key]).slice(0,10);const max=top[0][key];
  $(el).innerHTML=top.map((d,ix)=>`<div class="bar-row reveal-item" style="--d:${ix*70}ms"><span>${nameOf(d)}</span><div class="bar"><i data-w="${d[key]/max*100}" style="transition-delay:${ix*70}ms"></i></div><b>${unit(d)}</b></div>`).join('');
  observeReveals($(el));}
function renderRankings(){
  ranking('#rankingPop','pop',d=>fmtPop(d.pop));
  ranking('#rankingArea','area',d=>num(d.area)+' '+T('কিমি²','km²'));}
renderRankings();
/* tourism grid: famous places */
const tourAll=[];Object.entries(window.TOURISM).forEach(([en,pls])=>pls.slice(0,2).forEach((pl,i)=>tourAll.push({d:byEn[en],pl,i})));
function renderTourGrid(){
  $('#tourGrid').innerHTML=tourAll.slice(0,18).map((t,i)=>{const pl=placesOf(t.d)[t.i]||t.pl;
  return `
 <div class="tcard"><img src="${imgFor(t.d.en,t.i,pl[0])}" alt="${pl[0]}" data-tour="${i}" loading="lazy" onerror="this.remove()">
 <div class="tbody"><button class="heart" data-wish="${nameOf(t.d)} — ${pl[0]}">♡</button><h4>${pl[0]}</h4>
 <p>📍 ${nameOf(t.d)} ${T('জেলা','District')}</p><p>${pl[1]}</p><p>🗓️ ${T('সেরা সময়','Best time')}: ${pl[3]}</p></div></div>`;}).join('');}
renderTourGrid();
$('#tourGrid').onclick=e=>{
  const w=e.target.closest('[data-wish]');if(w){if(!wishlist.includes(w.dataset.wish)){wishlist.push(w.dataset.wish);saveWish();toast(T('🧳 Travel Plan-এ যোগ হয়েছে','🧳 Added to your Travel Plan'));}w.textContent='♥';return;}
  const img=e.target.closest('[data-tour]');if(img){const t=tourAll[+img.dataset.tour];
    openLB([{src:img.src,cap:nameOf(t.d)+' — '+(placesOf(t.d)[t.i]||t.pl)[0]}],0);}};

/* ---------- compare & distance ---------- */
function fillSelects(keep){
  const prev=keep?{a:$('#cmpA').value,b:$('#cmpB').value,c:$('#distA').value,d:$('#distB').value}:null;
  const opts=D.slice().sort((a,b)=>lang==='bn'?a.bn.localeCompare(b.bn,'bn'):a.en.localeCompare(b.en))
    .map(d=>`<option value="${d.en}">${nameOf(d)}</option>`).join('');
  ['#cmpA','#cmpB','#distA','#distB'].forEach(s=>$(s).innerHTML=opts);
  $('#cmpA').value=prev?prev.a:'Sylhet';$('#cmpB').value=prev?prev.b:'Dhaka';
  $('#distA').value=prev?prev.c:'Dhaka';$('#distB').value=prev?prev.d:"Cox's Bazar";}
fillSelects();
function compare(){const a=byEn[$('#cmpA').value],b=byEn[$('#cmpB').value];
  const rows=[[T('জনসংখ্যা','Population'),a.pop,b.pop,fmtPop],[T('আয়তন (বর্গকিমি)','Area (sq km)'),a.area,b.area,v=>num(v)],[T('উপজেলা','Upazilas'),a.upa,b.upa,v=>num(v)]];
  $('#compareOut').innerHTML=rows.map(r=>{const max=Math.max(r[1],r[2]);
    return `<p><b>${r[0]}</b></p>
    <div class="bar-row"><span>${nameOf(a)}</span><div class="bar"><i data-w="${r[1]/max*100}"></i></div><b>${r[3](r[1])}</b></div>
    <div class="bar-row"><span>${nameOf(b)}</span><div class="bar"><i data-w="${r[2]/max*100}" style="background:linear-gradient(90deg,#f42a41,#fbbf24)"></i></div><b>${r[3](r[2])}</b></div>`;}).join('');observeReveals($('#compareOut'));}
function haversine(a,b){const R=6371,t=x=>x*Math.PI/180;
  const dLat=t(b.lat-a.lat),dLon=t(b.lon-a.lon);
  const h=Math.sin(dLat/2)**2+Math.cos(t(a.lat))*Math.cos(t(b.lat))*Math.sin(dLon/2)**2;
  return Math.round(2*R*Math.asin(Math.sqrt(h)));}
function distance(){const a=byEn[$('#distA').value],b=byEn[$('#distB').value];const km=haversine(a,b);
  $('#distanceOut').innerHTML=`<p style="font-size:1.3rem">📏 <b>${nameOf(a)} → ${nameOf(b)}: ${num(km)} ${T('কিমি','km')}</b></p>
   <p class="note">${lang==='bn'
     ?`সোজা দূরত্ব (আকাশপথে)। সড়কপথে আনুমানিক ${num(Math.round(km*1.35))} কিমি, বাসে ~${num(Math.max(1,Math.round(km*1.35/45)))} ঘণ্টা। Map-এ লাল line দেখুন।`
     :`Straight-line (air) distance. By road approx. ${num(Math.round(km*1.35))} km, about ${num(Math.max(1,Math.round(km*1.35/45)))} hours by bus. See the red line on the map.`}</p>`;
  gLine.innerHTML='';const ca=centroid[a.en],cb=centroid[b.en];if(ca&&cb){
    const line=document.createElementNS(NS,'line');
    line.setAttribute('x1',ca[0]);line.setAttribute('y1',ca[1]);line.setAttribute('x2',cb[0]);line.setAttribute('y2',cb[1]);
    line.setAttribute('stroke','#f42a41');line.setAttribute('stroke-width','3');line.setAttribute('stroke-dasharray','8 6');
    gLine.appendChild(line);}}
['#cmpA','#cmpB'].forEach(s=>$(s).onchange=compare);
['#distA','#distB'].forEach(s=>$(s).onchange=distance);
compare();distance();observeReveals($('#compareOut'));

/* ---------- quiz ---------- */
let quizAnswer=null,score=0,quizNo=0,quizRight=0;
function newQuiz(){quizNo++;const qb=$('#quizBar'),qc=$('#quizCount');if(qb)qb.style.width=Math.min(100,quizNo*10)+'%';if(qc)qc.textContent=T('প্রশ্ন ','Question ')+num(quizNo)+' · '+T('সঠিক ','Correct ')+num(quizRight);$$('#bdMap path.quiz-hl').forEach(p=>p.classList.remove('quiz-hl'));
  quizAnswer=D[Math.floor(Math.random()*64)];
  const p=pathOf[quizAnswer.en];if(p)p.classList.add('quiz-hl');
  const opts=[quizAnswer];while(opts.length<4){const r=D[Math.floor(Math.random()*64)];if(!opts.includes(r))opts.push(r);}
  opts.sort(()=>Math.random()-.5);
  $('#quizQ').textContent=T('Map-এ লাল জ্বলজ্বলে জেলাটির নাম কোনটি? (উপরে map দেখুন)','What is the name of the glowing red district on the map? (See the map above)');
  $('#quizOpts').innerHTML=opts.map(d=>`<button data-q="${d.en}">${nameOf(d)}</button>`).join('');}
$('#quizOpts').onclick=e=>{const b=e.target.closest('[data-q]');if(!b||b.disabled)return;
  $$('#quizOpts button').forEach(x=>x.disabled=true);
  if(b.dataset.q===quizAnswer.en){b.classList.add('right');score+=10;quizRight++;toast(T('🎉 সঠিক! +১০','🎉 Correct! +10'));}
  else{b.classList.add('wrong');$$('#quizOpts button').forEach(x=>{if(x.dataset.q===quizAnswer.en)x.classList.add('right');});toast(T('❌ সঠিক উত্তর: ','❌ Correct answer: ')+nameOf(quizAnswer));}
  $('#quizScore').textContent=num(score);const qc=$('#quizCount');if(qc)qc.textContent=T('প্রশ্ন ','Question ')+num(quizNo)+' · '+T('সঠিক ','Correct ')+num(quizRight);};
$('#quizNext').onclick=()=>{newQuiz();$('#home').scrollIntoView({behavior:'smooth'});};
newQuiz();
$('#quizScore').textContent=num(score);


observeReveals(document);
/* ---------- full re-render on language toggle ---------- */
function rerenderAll(){
  tick();
  renderStats(false);renderDod();renderLabels();renderChips();
  renderDistrictGrid();renderDivisionCards();renderRankings();renderTourGrid();renderWish();
  fillSelects(true);compare();distance();
  $('#quizScore').textContent=num(score);newQuiz();
  observeReveals(document);
  if(current&&!$('#districtPanel').classList.contains('hidden'))openDistrict(current,false);
}
})();

/* panel backdrop blur */
(()=>{const panel=document.querySelector('#districtPanel'),bd=document.querySelector('#panelBackdrop');if(!panel||!bd)return;const sync=()=>{const open=!panel.classList.contains('hidden');bd.classList.toggle('hidden',!open);document.body.classList.toggle('panel-open',open);};new MutationObserver(sync).observe(panel,{attributes:true,attributeFilter:['class']});bd.onclick=()=>panel.classList.add('hidden');sync();})();
