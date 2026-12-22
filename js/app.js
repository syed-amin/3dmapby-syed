/* Virtual Store by Syed — v2 real 3D room (Three.js)
   Drag to orbit the room. Category pill = smooth camera dolly to that wall.
   Clothing hangs side-profile on a rail; hover rotates it front + pops big. */
(function(){
"use strict";
const $=s=>document.querySelector(s);
const U=id=>"https://images.unsplash.com/photo-"+id+"?w=640&q=80";
const fmt=n=>"৳"+n.toLocaleString("en-IN");

const DATA={
clothing:[
 ["Sky Denim Shirt",1890,"Blue","1596755094514-f87e34085b2c"],
 ["Classic White Tee",1390,"White","1521572163474-6864f9cf17ab","SYED Premium",[.20,.02,.60,.88]],
 ["Cloud White Sweatshirt",1990,"White","1620799140408-edc6dcb6d633","SYED Street",[.27,.03,.52,.94]],
 ["Cream Knit Poncho",2290,"Cream","1434389677669-e08b4cac3105"],
 ["Tan Bomber Jacket",5490,"Brown","1591047139829-d91aecb6caea","SYED Premium",[.14,.10,.70,.88]],
 ["Black Leather Jacket",12490,"Black","1551028719-00167b16eac5","SYED Premium",[.02,.16,.64,.82]],
 ["Cloud White Tee",1490,"White","1581655353564-df123a1eb820","SYED Casual",[.30,.26,.40,.58]],
 ["Original Graphic Tee",1290,"Beige / Blue","1576566588028-4147f3842f27"],
 ["Essential Black Tee",1190,"Black","1583743814966-8936f5b7be1a","SYED Premium",[.18,.14,.64,.84]],
 ["Minimal Logo Tee",1490,"White","1618354691373-d851c5c3a990","SYED Premium"],
 ["Slim Fit Denim Jeans",2890,"Indigo","1542272604-787c3835535d","SYED Denim",[.04,.12,.88,.84]],
 ["Classic Blue Jeans",2690,"Light Blue","1584370848010-d7fe6bc767ec","SYED Denim",[.30,0,.44,.84]],
 ["Grey Street Hoodie",2590,"Grey","1556821840-3a63f95609a7","SYED Street",[.23,.16,.54,.80]],
 ["Rose Casual Shirt",2190,"Rose","1578932750294-f5075e85f44a","SYED Premium",[.36,.22,.34,.74]],
 ["Blush Jogger Pant",2390,"Blush","1594633312681-425c7b97ccd1","SYED Boutique",[.29,.02,.44,.82]]],
caps:[
 ["Classic Snapback Cap",890,"Black / White","1588850561407-ed78c282e89b"],
 ["Retro Trucker Cap",790,"Navy","1521369909029-2afed882baee"],
 ["Minimal Baseball Cap",690,"Beige","1534215754734-18e55d13e346","SYED Casual",[.30,.16,.40,.38]],
 ["Blue Fedora Hat",1250,"Blue","1514327605112-b887c0e61c0a","SYED Boutique",[.20,.01,.60,.32]],
 ["Grey Logo Cap",750,"Grey","1556306535-0f09a537f0a3","SYED Sport",[.12,.08,.76,.80]],
 ["Terracotta Cap",990,"Terracotta","1560774358-d727658f457c","SYED Premium",[.22,.14,.62,.52]],
 ["Cream Daily Cap",650,"Cream","1575428652377-a2d80e2277fc","SYED Casual",[.28,.06,.46,.58]],
 ["Heritage Brown Hat",920,"Brown","1529958030586-3aae4ca485ff","SYED Sport",[.62,.34,.36,.42]],
 ["Urban White Cap",820,"White","1622445275576-721325763afe","SYED Street",[.30,.22,.42,.42]],
 ["Heritage White Hat",940,"White","1529958030586-3aae4ca485ff","SYED Premium",[.16,.10,.34,.40]],
 ["Studio Cap",780,"White","1588850561407-ed78c282e89b","SYED Premium"],
 ["Weekend Cap",720,"Beige","1534215754734-18e55d13e346","SYED Casual",[.30,.16,.40,.38]]],
bags:[
 ["Urban Travel Backpack",3490,"Brown Leather","1553062407-98eeb64c6a62"],
 ["Elegant Handbag",4290,"Tan","1548036328-c9fa89d128fa"],
 ["Chic Shoulder Bag",3890,"Cream","1584917865442-de89df76afd3"],
 ["Premium Carry Bag",2990,"Black","1591561954557-26941169b49e"],
 ["Daily Commute Backpack",3190,"Charcoal","1622560480605-d83c853bc5c3"],
 ["Mini Sling Bag",1890,"Olive","1590874103328-eac38a683ce7"],
 ["Forest Travel Backpack",2690,"Forest Green","1547949003-9792a18a2601","SYED Urban",[.24,.16,.52,.72]],
 ["Pearl Grey Handbag",4590,"Pearl Grey","1559563458-527698bf5295","SYED Boutique",[.24,.08,.52,.78]],
 ["Metro Carry Bag",3390,"Black","1566150905458-1bf1fc113f0d","SYED Premium"],
 ["Noir Chain Bag",3190,"Black","1590739225287-bd31519780c3","SYED Casual",[.18,.28,.64,.58]],
 ["Cream City Handbag",3690,"Cream","1606522754091-a3bbf9ad4cb3","SYED Urban",[.24,.10,.58,.72]],
 ["Travel Duffel Bag",3990,"Brown","1553062407-98eeb64c6a62","SYED Urban"]],
shoes:[
 ["Air Flex Runner",7490,"Red / White","1542291026-7eec264c27ff"],
 ["Tan Court Sneaker",6490,"Tan / Black","1549298916-b41d501d3772"],
 ["Colour Pop Sneakers",5490,"Multi Colour","1560769629-975ec94e6a86"],
 ["Pastel Comfort Pair",4990,"Pastel","1595950653106-6c9ebd614d3a"],
 ["Modern Runner Pro",7990,"Orange / White","1600185365483-26d7a4cc7519"],
 ["Minimal White Sneaker",5990,"White","1608231387042-66d1773070a5"],
 ["Neon Volt Trainer",6990,"Volt Green","1606107557195-0e29a4b5b4aa"],
 ["Black Street Runner",7290,"Black","1491553895911-0055eca6402d","SYED Retro"],
 ["Velocity High-Top",7890,"Black / Blue","1605348532760-6753d2c43329","SYED Sport"],
 ["Street Court High-Top",6290,"Red / Black / White","1597045566677-8cf032ed6634","SYED Street"],
 ["Trail White Pair",6790,"White","1512374382149-233c42b6a83b","SYED Outdoor"],
 ["Crimson High-Top",6590,"Crimson Red","1607522370275-f14206abe5d3","SYED Retro"]]};
const SIZES={clothing:["XS","S","M","L","XL","XXL"],caps:["S","M","L","XL"],bags:["Small","Medium","Large"],shoes:["UK 7","UK 8","UK 9","UK 10","UK 11","UK 12"]};
const CATNAME={clothing:"Clothing",caps:"Caps",bags:"Bags",shoes:"Shoes"};

/* ---------- image cut-out: flood-fill background from edges -> transparent ---------- */
function cutoutTexture(url,crop){
  return new Promise(resolve=>{
    const img=new Image(); img.crossOrigin="anonymous";
    img.onload=()=>{
      try{
        const sx=crop?img.width*crop[0]:0, sy=crop?img.height*crop[1]:0;
        const sw=crop?img.width*crop[2]:img.width, sh=crop?img.height*crop[3]:img.height;
        const S=512, sc=Math.min(S/sw,S/sh);
        const w=Math.max(2,Math.round(sw*sc)), h=Math.max(2,Math.round(sh*sc));
        const cv=document.createElement("canvas"); cv.width=w; cv.height=h;
        const cx=cv.getContext("2d"); cx.drawImage(img,sx,sy,sw,sh,0,0,w,h);
        const id=cx.getImageData(0,0,w,h), d=id.data;
        // background colour = average of corners
        let br=0,bg=0,bb=0,n=0;
        [[2,2],[w-3,2],[2,h-3],[w-3,h-3],[w>>1,2],[w>>1,h-3]].forEach(p=>{
          const i=(p[1]*w+p[0])*4; br+=d[i];bg+=d[i+1];bb+=d[i+2];n++;});
        br/=n;bg/=n;bb/=n;
        const distBg=i=>{const r=d[i]-br,g=d[i+1]-bg,b=d[i+2]-bb;return Math.sqrt(r*r+g*g+b*b);};
        const seen=new Uint8Array(w*h), stack=[];
        for(let x=0;x<w;x++){stack.push(x);stack.push((h-1)*w+x);}
        for(let y=0;y<h;y++){stack.push(y*w);stack.push(y*w+w-1);}
        while(stack.length){
          const p=stack.pop(); if(seen[p])continue; seen[p]=1;
          const i=p*4, db=distBg(i);
          if(db>42) continue;                       // clearly product: stop flood here
          d[i+3]=db<16?0:Math.round(255*(db-16)/26); // feather edge
          const x=p%w,y=(p/w)|0;
          if(x>0)stack.push(p-1); if(x<w-1)stack.push(p+1);
          if(y>0)stack.push(p-w); if(y<h-1)stack.push(p+w);
        }
        cx.putImageData(id,0,0);
        // trim transparent border so product fills its plane
        let minX=w,minY=h,maxX=0,maxY=0;
        for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(d[(y*w+x)*4+3]>14){
          if(x<minX)minX=x; if(x>maxX)maxX=x; if(y<minY)minY=y; if(y>maxY)maxY=y;}
        let out=cv;
        if(maxX>minX&&maxY>minY&&(minX>2||minY>2||maxX<w-3||maxY<h-3)){
          out=document.createElement("canvas");
          out.width=maxX-minX+1; out.height=maxY-minY+1;
          out.getContext("2d").drawImage(cv,minX,minY,out.width,out.height,0,0,out.width,out.height);
        }
        const tex=new THREE.CanvasTexture(out);
        tex.anisotropy=4; tex.encoding=THREE.sRGBEncoding;
        resolve({tex,aspect:out.width/out.height});
      }catch(e){ resolve(null); }
    };
    img.onerror=()=>resolve(null);
    img.src=url;
  });
}
function plainTexture(url){
  return new Promise(resolve=>{
    new THREE.TextureLoader().load(url,t=>{t.encoding=THREE.sRGBEncoding;resolve({tex:t,aspect:1});},undefined,()=>resolve(null));
  });
}


/* ---------- fallback: no THREE / no WebGL -> nav, grid, card still work ---------- */
function fallbackStore(reason){
  console.warn("Virtual Store fallback:",reason);
  const box=document.createElement("div"); box.id="fallback";
  box.innerHTML='<div class="fbHead"><strong>VIRTUAL STORE</strong><span>3D view unavailable on this device — browse products below.</span></div><div class="fbGrid"></div>';
  document.body.appendChild(box);
  const grid=box.querySelector(".fbGrid"); let cartN=0,current=null,sel="";
  function show(cat){
    grid.innerHTML="";
    const cats=cat==="store"?Object.keys(DATA):[cat];
    cats.forEach(c=>DATA[c].forEach(it=>{
      const b=document.createElement("button"); b.className="fbItem";
      b.innerHTML='<img src="'+U(it[3])+'" alt=""><strong></strong><span>'+fmt(it[1])+'</span>';
      b.querySelector("strong").textContent=it[0];
      b.onclick=()=>{current={cat:c,name:it[0],price:it[1],colour:it[2],img:U(it[3]),brand:it[4]||"SYED"};sel="";
        $("#cardImg").src=current.img;$("#cardCat").textContent=current.brand+" · "+CATNAME[c];
        $("#cardName").textContent=current.name;$("#cardPrice").textContent=fmt(current.price);
        $("#cardColour").textContent=current.colour;
        const sz=$("#sizes");sz.innerHTML="";
        SIZES[c].forEach(z=>{const sb=document.createElement("button");sb.textContent=z;
          sb.onclick=()=>{sel=z;sz.querySelectorAll("button").forEach(x=>x.classList.toggle("sel",x===sb));};sz.appendChild(sb);});
        const add=$("#addBtn");add.textContent="Add to Cart";add.classList.remove("added");
        $("#card").classList.add("open");};
      grid.appendChild(b);
    }));
  }
  document.querySelectorAll("#pillNav button").forEach(b=>b.onclick=()=>{
    document.querySelectorAll("#pillNav button").forEach(x=>x.classList.toggle("active",x===b));
    show(b.dataset.view);});
  $("#cardClose").onclick=()=>$("#card").classList.remove("open");
  $("#addBtn").onclick=()=>{if(!current)return;
    if(!sel){alert("Please select a size first");return;}
    cartN++;$("#cartCount").textContent=cartN;
    const add=$("#addBtn");add.textContent="✓ Added to cart";add.classList.add("added");};
  $("#cartBtn").onclick=()=>alert(cartN?cartN+" item(s) in cart":"Your cart is empty.");
  show("store");
}
if(typeof THREE==="undefined"){fallbackStore("THREE failed to load");return;}

/* ---------- renderer / scene ---------- */
const canvas=$("#gl");
let renderer;
try{ renderer=new THREE.WebGLRenderer({canvas,antialias:true}); }
catch(e){ fallbackStore("WebGL unavailable: "+e.message); return; }
renderer.setClearColor(0xf1e7d7,1);
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.outputEncoding=THREE.sRGBEncoding;
const scene=new THREE.Scene();
scene.background=new THREE.Color(0xf1e7d7);
scene.fog=new THREE.Fog(0xf1e7d7,60,115);
const camera=new THREE.PerspectiveCamera(55,innerWidth/Math.max(1,innerHeight),.1,200);
renderer.setSize(innerWidth,innerHeight);

scene.add(new THREE.AmbientLight(0xffffff,.95));
const sun=new THREE.DirectionalLight(0xffffff,.55); sun.position.set(10,22,14); scene.add(sun);
const fill=new THREE.PointLight(0xffe3b3,.65,85); fill.position.set(0,11,0); scene.add(fill);
[[0xffd9a0,0,-12],[0xbfe3ff,13,0],[0xffc9d6,-13,0],[0xcff5df,0,13]].forEach(a=>{const L=new THREE.PointLight(a[0],.5,42);L.position.set(a[1],11.5,a[2]);scene.add(L);});

const ROOM=19, H=14; // half-width, wall height
function dotTexture(base,dot,gap){
  const c=document.createElement("canvas"); c.width=c.height=256;
  const x=c.getContext("2d"); x.fillStyle=base; x.fillRect(0,0,256,256); x.fillStyle=dot;
  for(let i=gap/2;i<256;i+=gap)for(let j=gap/2;j<256;j+=gap){x.beginPath();x.arc(i,j,1.6,0,7);x.fill();}
  const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(10,4); return t;
}
function wallMat(base,dot){return new THREE.MeshLambertMaterial({map:dotTexture(base||"#f3e9d7",dot||"#e2d2b8",26)});}
function addWall(x,z,ry,base,dot){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(ROOM*2,H),wallMat(base,dot));
  m.position.set(x,H/2,z); m.rotation.y=ry; scene.add(m); return m;
}
addWall(0,-ROOM,0,"#f6ead6","#e6d3b3");
addWall(0, ROOM,Math.PI,"#e4f0e6","#c4dcc9");
addWall(-ROOM,0, Math.PI/2,"#f7e3e3","#e8c4c4");
addWall( ROOM,0,-Math.PI/2,"#e0ecf7","#bcd2e8");
const floor=new THREE.Mesh(new THREE.PlaneGeometry(ROOM*2,ROOM*2),
  new THREE.MeshStandardMaterial({map:dotTexture("#c9a06a","#a97f4c",30),roughness:.35,metalness:.08}));
floor.rotation.x=-Math.PI/2; scene.add(floor);
const ceil=new THREE.Mesh(new THREE.PlaneGeometry(ROOM*2,ROOM*2),
  new THREE.MeshBasicMaterial({color:0xf2f2f0}));
ceil.rotation.x=Math.PI/2; ceil.position.y=H; scene.add(ceil);

/* soft blob shadow texture */
const blobTex=(()=>{const c=document.createElement("canvas");c.width=c.height=128;
  const x=c.getContext("2d"),g=x.createRadialGradient(64,64,4,64,64,62);
  g.addColorStop(0,"rgba(0,0,0,.34)");g.addColorStop(1,"rgba(0,0,0,0)");
  x.fillStyle=g;x.fillRect(0,0,128,128);return new THREE.CanvasTexture(c);})();
function blob(w,h,x,y,z,ry,rx){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),
    new THREE.MeshBasicMaterial({map:blobTex,transparent:true,depthWrite:false}));
  m.position.set(x,y,z); m.rotation.y=ry||0; if(rx)m.rotation.x=rx; scene.add(m); return m;
}

/* canvas text plane (wall logo, signs) */
function textPlane(lines,w,h,draw){
  const c=document.createElement("canvas"); c.width=1024; c.height=Math.round(1024*h/w);
  draw(c.getContext("2d"),c.width,c.height);
  const t=new THREE.CanvasTexture(c); t.anisotropy=4; t.encoding=THREE.sRGBEncoding;
  return new THREE.Mesh(new THREE.PlaneGeometry(w,h),
    new THREE.MeshBasicMaterial({map:t,transparent:true}));
}
/* big wall logo like video */
const logo=textPlane(null,15,3.4,(x,w,h)=>{
  x.fillStyle="#111"; x.textAlign="center";
  x.font="italic 900 190px Inter, Arial, sans-serif";
  x.fillText("SYED",w/2-70,h/2+40);
  x.strokeStyle="#111"; x.lineWidth=26; x.lineCap="round"; x.beginPath();
  x.moveTo(w/2+210,h/2+55); x.quadraticCurveTo(w/2+330,h/2+95,w/2+470,h/2-95); x.stroke();
  x.font="600 44px Inter, Arial, sans-serif"; x.fillStyle="#555";
  x.fillText("V I R T U A L   S T O R E",w/2,h-28);
});
logo.position.set(0,10.6,-ROOM+.12); scene.add(logo);

function sectionSign(word){
  return textPlane(null,7,1.5,(x,w,h)=>{
    x.fillStyle="#111"; const bw=560,bh=104,bx=(w-bw)/2,by=(h-bh)/2,r=52;
    x.beginPath(); x.moveTo(bx+r,by); x.arcTo(bx+bw,by,bx+bw,by+bh,r); x.arcTo(bx+bw,by+bh,bx,by+bh,r);
    x.arcTo(bx,by+bh,bx,by,r); x.arcTo(bx,by,bx+bw,by,r); x.closePath(); x.fill();
    x.fillStyle="#fff"; x.textAlign="center"; x.font="800 58px Inter, Arial, sans-serif";
    x.fillText(word.toUpperCase(),w/2,by+bh/2+21);
  });
}

/* ---------- product registry ---------- */
const products=[];   // {cat,name,price,colour,img,group,plane,hit,baseRotY,baseScale,basePos,side}
const hitMeshes=[];
function register(cat,item,group,plane,hit,side){
  const p={cat,name:item[0],price:item[1],colour:item[2],img:U(item[3]),crop:item[5]||null,brand:item[4]||({clothing:"SYED Premium",caps:"SYED Sport",bags:"SYED Urban",shoes:"SYED Sport"})[cat],delay:products.length*.07,
    group,plane,hit,side:!!side,baseRotY:group.rotation.y,
    basePos:group.position.clone(),hoverT:0};
  hit.userData.product=p; products.push(p); hitMeshes.push(hit); return p;
}
function hitPlane(w,h){
  return new THREE.Mesh(new THREE.PlaneGeometry(w,h),
    new THREE.MeshBasicMaterial({visible:false}));
}
function framedTexture(url,crop,aspect){
  return new Promise(resolve=>{
    const img=new Image(); img.crossOrigin="anonymous";
    img.onload=()=>{
      const W=640,H=Math.round(640/aspect);
      const cv=document.createElement("canvas"); cv.width=W; cv.height=H;
      const x=cv.getContext("2d");
      const rr=(a,b,w,h,r)=>{x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);
        x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath();};
      // clean white mat + gold/dark border box
      x.fillStyle="#ffffff"; rr(2,2,W-4,H-4,34); x.fill();
      x.strokeStyle="#1c1c1c"; x.lineWidth=7; rr(5,5,W-10,H-10,32); x.stroke();
      x.strokeStyle="#c9a227"; x.lineWidth=4; rr(17,17,W-34,H-34,24); x.stroke();
      const ix=26,iy=26,iw=W-52,ih=H-52;
      const sx=crop?img.width*crop[0]:0, sy=crop?img.height*crop[1]:0;
      const sw=crop?img.width*crop[2]:img.width, sh=crop?img.height*crop[3]:img.height;
      const sc=Math.max(iw/sw,ih/sh), dw=sw*sc, dh=sh*sc;
      x.save(); rr(ix,iy,iw,ih,18); x.clip();
      x.drawImage(img,sx,sy,sw,sh,ix+(iw-dw)/2,iy+(ih-dh)/2,dw,dh);
      const grad=x.createLinearGradient(0,iy,0,iy+ih);
      grad.addColorStop(0,"rgba(255,255,255,.10)"); grad.addColorStop(.45,"rgba(255,255,255,0)");
      grad.addColorStop(1,"rgba(0,0,0,.10)"); x.fillStyle=grad; x.fillRect(ix,iy,iw,ih);
      x.restore();
      const tex=new THREE.CanvasTexture(cv);
      tex.anisotropy=8; tex.encoding=THREE.sRGBEncoding;
      resolve(tex);
    };
    img.onerror=()=>resolve(null);
    img.src=url;
  });
}
async function dressPlane(plane,url,maxW,maxH,crop){
  const tex=await framedTexture(url,crop,maxW/maxH);
  if(!tex)return;
  plane.geometry.dispose(); plane.geometry=new THREE.PlaneGeometry(maxW,maxH);
  plane.material=new THREE.MeshBasicMaterial({map:tex,transparent:true,side:THREE.DoubleSide});
}

/* brand/price tag + ceiling spotlights */
function addTag(p,x,y,z,ry){
  const tag=textPlane(null,2.1,.52,(cx,w,h)=>{
    cx.fillStyle="rgba(255,255,255,.94)"; cx.beginPath(); cx.roundRect?cx.roundRect(6,6,w-12,h-12,36):cx.rect(6,6,w-12,h-12); cx.fill();
    cx.strokeStyle="#d8c9a8"; cx.lineWidth=5; cx.stroke();
    cx.fillStyle="#111"; cx.textAlign="center"; cx.font="800 54px Inter, Arial, sans-serif";
    cx.fillText(p.brand,w/2,86); cx.font="700 50px Inter, Arial, sans-serif"; cx.fillStyle="#b45309";
    cx.fillText(fmt(p.price),w/2,152);
  });
  tag.position.set(x,y,z); tag.rotation.y=ry||0; scene.add(tag); return tag;
}
try{(function spotlights(){
  [[-10,-12,0xffd9a0],[0,-12,0xffffff],[10,-12,0xffd9a0],[13,0,0xbfe3ff],[-13,0,0xffc9d6],[0,13,0xcff5df]].forEach(a=>{
    const cone=new THREE.Mesh(new THREE.ConeGeometry(3.4,10,28,1,true),
      new THREE.MeshBasicMaterial({color:a[2],transparent:true,opacity:.07,side:THREE.DoubleSide,depthWrite:false}));
    cone.position.set(a[0],9,a[1]); scene.add(cone);
    const fix=new THREE.Mesh(new THREE.CylinderGeometry(.32,.42,.55,16),
      new THREE.MeshStandardMaterial({color:0x222222,metalness:.6,roughness:.4}));
    fix.position.set(a[0],13.8,a[1]); scene.add(fix);
  });
  // floor reflection-ish sheen strip
  const sheen=new THREE.Mesh(new THREE.PlaneGeometry(30,16),
    new THREE.MeshBasicMaterial({color:0xffffff,transparent:true,opacity:.10,depthWrite:false}));
  sheen.rotation.x=-Math.PI/2; sheen.position.y=.02; scene.add(sheen);
})();}catch(e){console.warn("build section spotlights skipped:",e);}

/* ---------- clothing rail (north wall) ---------- */
const railY=7.5;
try{(function buildRail(){
  const rail=new THREE.Mesh(new THREE.CylinderGeometry(.07,.07,34,16),
    new THREE.MeshStandardMaterial({color:0x2b2b2b,metalness:.75,roughness:.35}));
  rail.rotation.z=Math.PI/2; rail.position.set(0,railY,-ROOM+2.1); scene.add(rail);
  [-16.7,16.7].forEach(x=>{
    const post=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,railY,12),
      new THREE.MeshStandardMaterial({color:0x2b2b2b,metalness:.7,roughness:.4}));
    post.position.set(x,railY/2,-ROOM+2.1); scene.add(post);
  });
  const items=DATA.clothing, n=items.length;
  items.forEach((item,i)=>{
    const x=(i-(n-1)/2)*2.32;
    const g=new THREE.Group(); g.position.set(x,railY,-ROOM+2.1);
    g.rotation.y=.62; // ~35deg thicker side profile                       // side-profile like video
    // wooden hanger
    const wood=new THREE.MeshStandardMaterial({color:0xc9a06a,roughness:.8});
    const bar=new THREE.Mesh(new THREE.CylinderGeometry(.045,.045,1.9,10),wood);
    bar.rotation.z=Math.PI/2; bar.position.y=-.42; g.add(bar);
    [-1,1].forEach(s=>{
      const arm=new THREE.Mesh(new THREE.CylinderGeometry(.04,.04,1.12,10),wood);
      arm.position.set(s*.46,-.22,0); arm.rotation.z=s*1.12; g.add(arm);
    });
    const hook=new THREE.Mesh(new THREE.TorusGeometry(.17,.032,8,20,Math.PI*1.25),
      new THREE.MeshStandardMaterial({color:0x888888,metalness:.8,roughness:.3}));
    hook.position.y=.1; hook.rotation.z=.5; g.add(hook);
    const plane=new THREE.Mesh(new THREE.PlaneGeometry(3.4,4.4),
      new THREE.MeshBasicMaterial({color:0xdddddd,transparent:true,opacity:.35,side:THREE.DoubleSide}));
    plane.position.y=-2.75; g.add(plane);
    scene.add(g);
    blob(3.2,4.6,x,4.2,-ROOM+.25);
    blob(2.4,1.1,x,.03,-ROOM+2.1,0,-Math.PI/2);
    const hit=hitPlane(2.5,5.6); hit.position.set(x,railY-2.7,-ROOM+2.1); scene.add(hit);
    const p=register("clothing",item,g,plane,hit,true);
    dressPlane(plane,p.img,3.8,4.9,p.crop); addTag(p,x,1.05,-ROOM+2.35,0);
  });
})();}catch(e){console.warn("build section buildRail skipped:",e);}

/* ---------- shelf walls (shoes east / bags west) ---------- */
function shelfWall(cat,sideSign,panelColor){ // sideSign +1 east, -1 west
  const g=new THREE.Group();
  g.position.set(sideSign*(ROOM-.15),0,0);
  g.rotation.y=sideSign>0?-Math.PI/2:Math.PI/2;
  scene.add(g);
  const panel=new THREE.Mesh(new THREE.BoxGeometry(20,10.4,.4),
    new THREE.MeshLambertMaterial({map:dotTexture(panelColor,"rgba(0,0,0,.10)",30)}));
  panel.position.set(0,5.9,-.1); g.add(panel);
  const sign=sectionSign(CATNAME[cat]); sign.position.set(0,11,.3); g.add(sign);
  const shelfMat=new THREE.MeshStandardMaterial({color:0xf6f6f4,roughness:.5});
  const items=DATA[cat];
  [8.7,6.35,4.0,1.65].forEach((y,row)=>{
    const shelf=new THREE.Mesh(new THREE.BoxGeometry(18.4,.3,1.9),shelfMat);
    [-8,-2.8,2.8,8].forEach(bx=>{const br=new THREE.Mesh(new THREE.BoxGeometry(.18,.9,1.5),new THREE.MeshStandardMaterial({color:0x8a6d3b,metalness:.5,roughness:.4}));br.position.set(bx,y-.55,.7);g.add(br);});
    shelf.position.set(0,y,.85); g.add(shelf);
    for(let col=0;col<3;col++){
      const idx=row*3+col; if(idx>=items.length)break;
      const x=(col-1)*5.6;
      const pg=new THREE.Group(); pg.position.set(x,y+.1,.85); g.add(pg);
      const plane=new THREE.Mesh(new THREE.PlaneGeometry(3.8,2.2),
        new THREE.MeshBasicMaterial({color:0xdddddd,transparent:true,opacity:.35,side:THREE.DoubleSide}));
      plane.position.y=1.05; pg.add(plane);
      const hit=hitPlane(5,2.5); hit.position.set(x,y+1.1,1.2); g.add(hit);
      const p=register(cat,items[idx],pg,plane,hit,false);
      dressPlane(plane,p.img,4.5,2.15,p.crop);
      const tg=textPlane(null,2.3,.55,(cx,w,h)=>{cx.fillStyle="rgba(255,255,255,.95)";cx.fillRect(4,4,w-8,h-8);cx.fillStyle="#111";cx.textAlign="center";cx.font="800 56px Inter,Arial";cx.fillText(p.brand,w/2,88);cx.fillStyle="#b45309";cx.font="700 52px Inter,Arial";cx.fillText(fmt(p.price),w/2,156);});
      tg.position.set(x,y-.42,1.85); g.add(tg);
    }
  });
  return g;
}
try{shelfWall("shoes", 1,"#c8a83c");}catch(e){console.warn("shoes wall skipped:",e);}
try{shelfWall("bags", -1,"#c8a83c");}catch(e){console.warn("bags wall skipped:",e);}

/* ---------- caps pegboard (south wall) ---------- */
try{(function buildCaps(){
  const g=new THREE.Group(); g.position.set(0,0,ROOM-.15); g.rotation.y=Math.PI; scene.add(g);
  const board=new THREE.Mesh(new THREE.BoxGeometry(20,10.4,.4),
    new THREE.MeshLambertMaterial({map:dotTexture("#e3d3ae","#b89b62",22)}));
  board.position.set(0,5.9,-.1); g.add(board);
  const sign=sectionSign("Caps"); sign.position.set(0,11,.3); g.add(sign);
  const pegMat=new THREE.MeshStandardMaterial({color:0x8a6d3b,roughness:.7});
  DATA.caps.forEach((item,i)=>{
    const col=i%4,row=(i/4)|0, x=(col-1.5)*4.7, y=[8.6,5.9,3.2][row];
    const peg=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1.1,10),pegMat);
    peg.rotation.x=Math.PI/2; peg.position.set(x,y+.75,.55); g.add(peg);
    const pg=new THREE.Group(); pg.position.set(x,y-.15,.95); g.add(pg);
    const plane=new THREE.Mesh(new THREE.PlaneGeometry(3.6,2.2),
      new THREE.MeshBasicMaterial({color:0xdddddd,transparent:true,opacity:.35,side:THREE.DoubleSide}));
    plane.position.y=.55; pg.add(plane);
    const hit=hitPlane(4,2.9); hit.position.set(x,y+.5,1.2); g.add(hit);
    const p=register("caps",item,pg,plane,hit,false);
    dressPlane(plane,p.img,3.9,2.3,p.crop);
    const tg=textPlane(null,2.3,.55,(cx,w,h)=>{cx.fillStyle="rgba(255,255,255,.95)";cx.fillRect(4,4,w-8,h-8);cx.fillStyle="#111";cx.textAlign="center";cx.font="800 56px Inter,Arial";cx.fillText(p.brand,w/2,88);cx.fillStyle="#b45309";cx.font="700 52px Inter,Arial";cx.fillText(fmt(p.price),w/2,156);});
    tg.position.set(x,y-1.05,1.35); g.add(tg);
  });
})();}catch(e){console.warn("build section buildCaps skipped:",e);}

/* ---------- creator framed photo + shoe poster (north wall sides) ---------- */
try{(function frames(){
  function frame(x,y,w,h,url,caption){
    const g=new THREE.Group(); g.position.set(x,y,-ROOM+.28); scene.add(g);
    const border=new THREE.Mesh(new THREE.BoxGeometry(w+.28,h+.28,.14),
      new THREE.MeshStandardMaterial({color:0x1c1c1c,roughness:.45}));
    g.add(border);
    const gold=new THREE.Mesh(new THREE.BoxGeometry(w+.16,h+.16,.16),
      new THREE.MeshStandardMaterial({color:0xc9a227,metalness:.75,roughness:.3}));
    gold.position.z=.02; g.add(gold);
    const mat=new THREE.Mesh(new THREE.PlaneGeometry(w+.1,h+.1),
      new THREE.MeshBasicMaterial({color:0xffffff}));
    mat.position.z=.08; g.add(mat);
    const pic=new THREE.Mesh(new THREE.PlaneGeometry(w,h),
      new THREE.MeshBasicMaterial({color:0xcccccc}));
    pic.position.z=.1; g.add(pic);
    new THREE.TextureLoader().load(url,t=>{t.encoding=THREE.sRGBEncoding;
      pic.material=new THREE.MeshBasicMaterial({map:t});});
    if(caption){
      const cap=textPlane(null,w+.6,.62,(cx,cw,ch)=>{
        cx.fillStyle="rgba(255,255,255,.95)"; cx.beginPath();
        if(cx.roundRect)cx.roundRect(10,6,cw-20,ch-12,34); else cx.rect(10,6,cw-20,ch-12);
        cx.fill(); cx.strokeStyle="#c9a227"; cx.lineWidth=5; cx.stroke();
        cx.fillStyle="#111"; cx.textAlign="center";
        cx.font="800 62px Inter, Arial, sans-serif"; cx.fillText(caption[0],cw/2,72);
        cx.font="600 44px Inter, Arial, sans-serif"; cx.fillStyle="#777";
        cx.fillText(caption[1],cw/2,132);
      });
      cap.position.set(0,-h/2-.62,.1); g.add(cap);
    }
    blob(w+1,h+1,x,y,-ROOM+.16);
  }
  frame(-11.2,10.35,2.55,2.55,"img/creator.svg",["Syed Amin Hussain","Creator"]);
  frame( 14.6,7.6,3.1,3.9,U("1542291026-7eec264c27ff"),null);
})();}catch(e){console.warn("build section frames skipped:",e);}


/* ---------- decor: panels, rug, plants, mannequin, display table ---------- */
try{(function decor(){
  const trimMat=new THREE.MeshStandardMaterial({color:0xb98d4f,roughness:.55,metalness:.25});
  const darkMat=new THREE.MeshStandardMaterial({color:0x2b2b2b,roughness:.5,metalness:.4});
  // north wall arch panel behind logo + panel moulding strips
  const arch=new THREE.Mesh(new THREE.CircleGeometry(6.4,40,0,Math.PI),
    new THREE.MeshLambertMaterial({color:0xf3d9b8}));
  arch.position.set(0,8.2,-ROOM+.06); scene.add(arch);
  const archBox=new THREE.Mesh(new THREE.PlaneGeometry(12.8,8.2),
    new THREE.MeshLambertMaterial({color:0xf3d9b8}));
  archBox.position.set(0,4.1,-ROOM+.05); scene.add(archBox);
  for(let i=-3;i<=3;i++){
    if(i===0)continue;
    const strip=new THREE.Mesh(new THREE.BoxGeometry(.16,11,.08),trimMat);
    strip.position.set(i*5.2,5.5,-ROOM+.1); scene.add(strip);
  }
  // baseboards + crown moulding on all walls
  [[0,-ROOM+.12,0],[0,ROOM-.12,Math.PI],[-ROOM+.12,0,Math.PI/2],[ROOM-.12,0,-Math.PI/2]].forEach(a=>{
    const base=new THREE.Mesh(new THREE.BoxGeometry(ROOM*2,.55,.18),
      new THREE.MeshStandardMaterial({color:0xffffff,roughness:.6}));
    base.position.set(a[0],.28,a[1]); base.rotation.y=a[2]; scene.add(base);
    const crown=new THREE.Mesh(new THREE.BoxGeometry(ROOM*2,.4,.18),trimMat);
    crown.position.set(a[0],H-.25,a[1]); crown.rotation.y=a[2]; scene.add(crown);
    const rail2=new THREE.Mesh(new THREE.BoxGeometry(ROOM*2,.14,.1),trimMat);
    rail2.position.set(a[0],3.1,a[1]); rail2.rotation.y=a[2]; scene.add(rail2);
  });
  // rug with border rings
  const rug=new THREE.Mesh(new THREE.CircleGeometry(7.6,44),
    new THREE.MeshStandardMaterial({color:0x9d3b4a,roughness:.95}));
  rug.rotation.x=-Math.PI/2; rug.position.set(0,.035,-4); rug.scale.y=.72; scene.add(rug);
  [7.6,6.7,5.6].forEach((r,i)=>{
    const ring=new THREE.Mesh(new THREE.RingGeometry(r-.22,r,44),
      new THREE.MeshBasicMaterial({color:i%2?0xe8c98a:0xf3e2c2,side:THREE.DoubleSide}));
    ring.rotation.x=-Math.PI/2; ring.position.set(0,.045+i*.004,-4); ring.scale.y=.72; scene.add(ring);
  });
  // potted plants in corners
  function plant(x,z,s){
    const g=new THREE.Group(); g.position.set(x,0,z); g.scale.set(s,s,s); scene.add(g);
    const pot=new THREE.Mesh(new THREE.CylinderGeometry(.85,0.62,1.5,18),
      new THREE.MeshStandardMaterial({color:0xb45f3c,roughness:.8}));
    pot.position.y=.75; g.add(pot);
    const trunk=new THREE.Mesh(new THREE.CylinderGeometry(.09,.13,2.2,8),
      new THREE.MeshStandardMaterial({color:0x6b4a2b,roughness:.9}));
    trunk.position.y=2.4; g.add(trunk);
    const leafMat=new THREE.MeshStandardMaterial({color:0x2e7d4f,roughness:.85});
    const leafMat2=new THREE.MeshStandardMaterial({color:0x43a35f,roughness:.85});
    for(let i=0;i<9;i++){
      const leaf=new THREE.Mesh(new THREE.SphereGeometry(.95,10,8),i%2?leafMat:leafMat2);
      const a=i/9*Math.PI*2;
      leaf.position.set(Math.cos(a)*.95,3.9+Math.sin(i*2.3)*.55,Math.sin(a)*.95);
      leaf.scale.set(1.25,.55,.7); leaf.rotation.y=-a; leaf.rotation.z=.5; g.add(leaf);
    }
    const top=new THREE.Mesh(new THREE.SphereGeometry(1.05,12,10),leafMat2);
    top.position.y=4.7; top.scale.y=.8; g.add(top);
  }
  plant(-16.6,-16.2,1.05); plant(16.6,-16.2,1.05);
  plant(-16.6,16.2,.95); plant(16.6,16.2,.95);
  // mannequin display with tee, right of rail
  (function mannequin(x,z,ry,shirt){
    const g=new THREE.Group(); g.position.set(x,0,z); g.rotation.y=ry; scene.add(g);
    const stand=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,2.6,10),darkMat);
    stand.position.y=1.3; g.add(stand);
    const foot=new THREE.Mesh(new THREE.CylinderGeometry(.85,.95,.16,20),darkMat);
    foot.position.y=.08; g.add(foot);
    const torso=new THREE.Mesh(THREE.CapsuleGeometry?new THREE.CapsuleGeometry(.95,1.7,6,16):new THREE.SphereGeometry(1.15,18,14),
      new THREE.MeshStandardMaterial({color:shirt,roughness:.75}));
    torso.position.y=4.35; torso.scale.set(1,1,.62); g.add(torso);
    const neck=new THREE.Mesh(new THREE.CylinderGeometry(.24,.3,.55,12),
      new THREE.MeshStandardMaterial({color:0xd9b48f,roughness:.7}));
    neck.position.y=6.15; g.add(neck);
    const cap=new THREE.Mesh(new THREE.SphereGeometry(.34,14,10,0,Math.PI*2,0,Math.PI/2),
      new THREE.MeshStandardMaterial({color:0x1c1c1c,roughness:.6}));
    cap.position.y=6.42; g.add(cap);
    const brim=new THREE.Mesh(new THREE.CylinderGeometry(.55,.55,.06,18),
      new THREE.MeshStandardMaterial({color:0x1c1c1c,roughness:.6}));
    brim.position.set(0,6.42,.42); brim.scale.z=.7; g.add(brim);
  })(13.8,-11.5,-.35,0x1f6f8b);
  (function mannequin2(x,z,ry,shirt){
    const g=new THREE.Group(); g.position.set(x,0,z); g.rotation.y=ry; scene.add(g);
    const stand=new THREE.Mesh(new THREE.CylinderGeometry(.06,.06,2.6,10),darkMat);
    stand.position.y=1.3; g.add(stand);
    const foot=new THREE.Mesh(new THREE.CylinderGeometry(.85,.95,.16,20),darkMat);
    foot.position.y=.08; g.add(foot);
    const torso=new THREE.Mesh(new THREE.SphereGeometry(1.15,18,14),
      new THREE.MeshStandardMaterial({color:shirt,roughness:.75}));
    torso.position.y=4.35; torso.scale.set(.92,1.45,.6); g.add(torso);
    const neck=new THREE.Mesh(new THREE.CylinderGeometry(.24,.3,.55,12),
      new THREE.MeshStandardMaterial({color:0xd9b48f,roughness:.7}));
    neck.position.y=6.15; g.add(neck);
  })(-13.8,-11.5,.35,0xc94f6d);
  // centre display table with folded clothes + shoe box
  (function table(){
    const g=new THREE.Group(); g.position.set(0,0,-6.5); scene.add(g);
    const top=new THREE.Mesh(new THREE.BoxGeometry(7.6,.32,3.1),
      new THREE.MeshStandardMaterial({color:0x8a5a33,roughness:.55}));
    top.position.y=2.05; g.add(top);
    [[-3.5,-1.3],[3.5,-1.3],[-3.5,1.3],[3.5,1.3]].forEach(a=>{
      const leg=new THREE.Mesh(new THREE.BoxGeometry(.24,2,.24),darkMat);
      leg.position.set(a[0],1,a[1]); g.add(leg);
    });
    const cols=[0x2563eb,0xdc2626,0xf59e0b,0x10b981,0x8b5cf6,0xec4899];
    cols.forEach((c,i)=>{
      const stack=new THREE.Group();
      stack.position.set(-2.9+(i%3)*2.9,2.21,-.75+((i/3)|0)*1.5); g.add(stack);
      for(let j=0;j<3;j++){
        const fold=new THREE.Mesh(new THREE.BoxGeometry(2.15,.34,1.25),
          new THREE.MeshStandardMaterial({color:j?c:0xf8fafc,roughness:.9}));
        fold.position.y=.17+j*.35; fold.rotation.y=(j-1)*.06; stack.add(fold);
      }
    });
    const sign=textPlane(null,3.6,.8,(cx,w,h)=>{
      cx.fillStyle="#111"; cx.beginPath();
      if(cx.roundRect)cx.roundRect(8,8,w-16,h-16,40); else cx.rect(8,8,w-16,h-16);
      cx.fill(); cx.fillStyle="#f5c542"; cx.textAlign="center";
      cx.font="900 74px Inter, Arial, sans-serif"; cx.fillText("NEW ARRIVAL",w/2,h/2+27);
    });
    sign.position.set(0,3.75,0); g.add(sign);
  })();
  // ceiling beams + pendant lights
  [-10,0,10].forEach(z=>{
    const beam=new THREE.Mesh(new THREE.BoxGeometry(ROOM*2,.5,.7),
      new THREE.MeshStandardMaterial({color:0x8a5a33,roughness:.7}));
    beam.position.set(0,H-.45,z); scene.add(beam);
  });
  [[-8,-6],[8,-6],[-8,6],[8,6],[0,0]].forEach(a=>{
    const cord=new THREE.Mesh(new THREE.CylinderGeometry(.035,.035,2.4,6),darkMat);
    cord.position.set(a[0],H-1.2,a[1]); scene.add(cord);
    const shade=new THREE.Mesh(new THREE.ConeGeometry(.95,.85,22,1,true),
      new THREE.MeshStandardMaterial({color:0x1c1c1c,roughness:.45,metalness:.5,side:THREE.DoubleSide}));
    shade.position.set(a[0],H-2.7,a[1]); scene.add(shade);
    const bulb=new THREE.Mesh(new THREE.SphereGeometry(.3,14,12),
      new THREE.MeshBasicMaterial({color:0xffe9b0}));
    bulb.position.set(a[0],H-3.05,a[1]); scene.add(bulb);
  });
})();}catch(e){console.warn("build section decor skipped:",e);}

/* ---------- camera rig: drag orbit + category dolly ---------- */
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
let view="store";
const cam={pos:new THREE.Vector3(0,4.6,11),tPos:new THREE.Vector3(0,4.6,11),
  yaw:0,tYaw:0,pitch:-.02,tPitch:-.02,vel:0,focusX:0,tFocusX:0,zoom:0,tZoom:0};
function views(){
  const portrait=innerWidth<innerHeight, m=portrait?1.45:1;
  return{
    store:   {pos:[0,4.6,11*m],        yaw:0},
    clothing:{pos:[0,4.4,-ROOM+13.5*m],yaw:0},
    caps:    {pos:[0,4.4, ROOM-13.5*m],yaw:Math.PI},
    bags:    {pos:[-ROOM+13.5*m,4.4,0],yaw:-Math.PI/2},
    shoes:   {pos:[ ROOM-13.5*m,4.4,0],yaw: Math.PI/2}};
}
function goView(v){
  view=v; const t=views()[v];
  cam.tPos.set(t.pos[0],t.pos[1],t.pos[2]);
  // shortest angular path
  let d=t.yaw-cam.tYaw;
  while(d>Math.PI)d-=Math.PI*2; while(d<-Math.PI)d+=Math.PI*2;
  cam.tYaw+=d; cam.tPitch=-.02; cam.vel=0; cam.tFocusX=0; cam.tZoom=0;
  document.querySelectorAll("#pillNav button").forEach(b=>
    b.classList.toggle("active",b.dataset.view===v));
  setHover(null); selected=null; closeCard();
}
document.querySelectorAll("#pillNav button").forEach(b=>
  b.addEventListener("click",()=>goView(b.dataset.view)));

/* drag look-around with inertia */
let dragging=false,dragMoved=0,lastX=0,lastY=0,downX=0,downY=0,downT=0;
canvas.addEventListener("pointerdown",e=>{
  dragging=true;dragMoved=0;lastX=downX=e.clientX;lastY=downY=e.clientY;downT=performance.now();
  canvas.setPointerCapture(e.pointerId); canvas.classList.add("dragging"); cam.vel=0;
});
canvas.addEventListener("pointermove",e=>{
  if(dragging){
    const dx=e.clientX-lastX,dy=e.clientY-lastY; lastX=e.clientX;lastY=e.clientY;
    dragMoved+=Math.abs(dx)+Math.abs(dy);
    cam.tYaw-=dx*.0042; cam.vel=-dx*.0042;
    cam.tPitch=Math.max(-.11,Math.min(.09,cam.tPitch-dy*.0011));
    if(dragMoved>8)$("#dragHint").classList.add("gone");
  }else{
    pick(e.clientX,e.clientY,false);
  }
});
canvas.addEventListener("pointerup",e=>{
  dragging=false; canvas.classList.remove("dragging");
  const quick=performance.now()-downT<450;
  if(dragMoved<7&&quick) pick(e.clientX,e.clientY,true);   // tap / click
  else if(e.pointerType!=="mouse") setHover(null);
});
canvas.addEventListener("pointerleave",()=>{if(!dragging)setHover(null);});
/* mouse wheel / trackpad scroll: smooth camera zoom in-out, clamped */
canvas.addEventListener("wheel",e=>{
  e.preventDefault();
  const delta=e.deltaMode===1?e.deltaY*33:e.deltaY;
  cam.tZoom=Math.max(-5,Math.min(7.5,cam.tZoom-delta*.008));
  $("#dragHint").classList.add("gone");
},{passive:false});

/* ---------- picking / hover ---------- */
const ray=new THREE.Raycaster(), ndc=new THREE.Vector2();
let hovered=null, selected=null;
function pick(cx,cy,isClick){
  ndc.set(cx/innerWidth*2-1,-(cy/innerHeight)*2+1);
  ray.setFromCamera(ndc,camera);
  const hits=ray.intersectObjects(hitMeshes,false);
  const p=hits.length?hits[0].object.userData.product:null;
  if(isClick){ if(p)openCard(p); }
  else setHover(p);
}
function setHover(p){
  if(hovered===p)return;
  hovered=p;
  canvas.classList.toggle("hovering",!!p);
  const label=$("#prodLabel");
  if(p){
    label.querySelector("strong").textContent=p.name;
    label.querySelector("span").textContent=p.brand+" · "+fmt(p.price);
    label.classList.add("show"); $("#dragHint").classList.add("gone");
    if(p.side)cam.tFocusX=p.group.position.x*.42;  // camera slides along rail
  }else{
    label.classList.remove("show"); cam.tFocusX=0;
  }
}

/* ---------- product card ---------- */
let current=null,selSize="";
const card=$("#card");
function openCard(p){
  current=p; selected=p; selSize="";
  $("#cardImg").src=p.img; $("#cardImg").alt=p.name;
  $("#cardCat").textContent=p.brand+" · "+CATNAME[p.cat];
  $("#cardName").textContent=p.name;
  $("#cardPrice").textContent=fmt(p.price);
  $("#cardColour").textContent=p.colour;
  const box=$("#sizes"); box.innerHTML="";
  SIZES[p.cat].forEach(s=>{
    const b=document.createElement("button"); b.textContent=s;
    b.onclick=()=>{selSize=s;box.querySelectorAll("button").forEach(x=>x.classList.toggle("sel",x===b));};
    box.appendChild(b);
  });
  const add=$("#addBtn"); add.textContent="Add to Cart"; add.classList.remove("added");
  $("#viewCartBtn").classList.remove("show");
  card.classList.add("open"); card.setAttribute("aria-hidden","false");
  setHover(p);
}
function closeCard(){card.classList.remove("open");card.setAttribute("aria-hidden","true");selected=null;}
$("#cardClose").onclick=closeCard;
addEventListener("keydown",e=>{if(e.key==="Escape"){closeCard();closeDrawer();}});

/* ---------- cart ---------- */
let cart=[];
function toast(msg){
  const t=$("#toast"); t.textContent=msg; t.classList.add("show");
  clearTimeout(t._h); t._h=setTimeout(()=>t.classList.remove("show"),2600);
}
function cartQty(){return cart.reduce((a,c)=>a+c.qty,0);}
function renderCart(){
  $("#cartCount").textContent=cartQty();
  const box=$("#cartItems"); box.innerHTML="";
  $("#cartEmpty").style.display=cart.length?"none":"block";
  $("#cartFoot").style.display=cart.length?"block":"none";
  let sub=0;
  cart.forEach((c,i)=>{
    sub+=c.price*c.qty;
    const row=document.createElement("div"); row.className="ci";
    row.innerHTML='<img src="'+c.img+'" alt=""><div class="meta"><strong></strong><span></span></div>'+
      '<div class="qty"><button data-a="-">−</button><b>'+c.qty+'</b><button data-a="+">+</button></div>'+
      '<button class="rm" aria-label="Remove">✕</button>';
    row.querySelector("strong").textContent=c.name;
    row.querySelector("span").textContent="Size "+c.size+" · "+fmt(c.price);
    row.querySelectorAll(".qty button").forEach(b=>b.onclick=()=>{
      c.qty+=b.dataset.a==="+"?1:-1; if(c.qty<1)cart.splice(i,1); renderCart();});
    row.querySelector(".rm").onclick=()=>{cart.splice(i,1);renderCart();};
    box.appendChild(row);
  });
  const del=sub>=3000||sub===0?0:120;
  $("#subTotal").textContent=fmt(sub);
  $("#delFee").textContent=del?fmt(del):"FREE";
  $("#grandTotal").textContent=fmt(sub+del);
}
function flyToCart(imgUrl){
  if(reduced)return;
  const g=$("#flyGhost"),cartBtn=$("#cartBtn").getBoundingClientRect();
  const r=card.getBoundingClientRect();
  g.src=imgUrl;
  g.style.transition="none"; g.style.opacity="1";
  g.style.left=(r.left+r.width/2-55)+"px"; g.style.top=(r.top+70)+"px";
  g.style.transform="scale(1) rotate(0deg)";
  requestAnimationFrame(()=>requestAnimationFrame(()=>{
    g.style.transition="all .85s cubic-bezier(.5,-.1,.3,1)";
    g.style.left=(cartBtn.left+cartBtn.width/2-16)+"px";
    g.style.top=(cartBtn.top+cartBtn.height/2-20)+"px";
    g.style.transform="scale(.16) rotate(14deg)"; g.style.opacity=".25";
  }));
  setTimeout(()=>{g.style.opacity="0";
    const b=$("#cartBtn"); b.classList.remove("bounce"); void b.offsetWidth; b.classList.add("bounce");
  },880);
}
$("#addBtn").onclick=()=>{
  if(!current)return;
  if(!selSize){toast("Please select a size first");return;}
  const found=cart.find(c=>c.name===current.name&&c.size===selSize);
  if(found)found.qty++;
  else cart.push({name:current.name,size:selSize,price:current.price,img:current.img,qty:1});
  renderCart(); flyToCart(current.img);
  const add=$("#addBtn"); add.textContent="✓ Added to cart"; add.classList.add("added");
  $("#viewCartBtn").classList.add("show");
  toast(current.name+" ("+selSize+") added to cart");
};
const drawer=$("#drawer"),scrim=$("#scrim");
function openDrawer(){renderCart();drawer.classList.add("open");scrim.classList.add("show");
  drawer.setAttribute("aria-hidden","false");}
function closeDrawer(){drawer.classList.remove("open");scrim.classList.remove("show");
  drawer.setAttribute("aria-hidden","true");}
$("#cartBtn").onclick=openDrawer;
$("#viewCartBtn").onclick=()=>{closeCard();openDrawer();};
$("#drawerClose").onclick=closeDrawer;
scrim.onclick=closeDrawer;
$("#checkoutBtn").onclick=()=>{
  const msg=$("#orderMsg"),name=$("#coName").value.trim(),phone=$("#coPhone").value.trim();
  if(!cart.length){msg.textContent="Your cart is empty.";msg.className="err";return;}
  if(name.length<2){msg.textContent="Please write your name.";msg.className="err";return;}
  if(!/^01[3-9]\d{8}$/.test(phone)){msg.textContent="Please write a valid mobile number (01XXXXXXXXX).";msg.className="err";return;}
  const pay=document.querySelector('input[name="pay"]:checked').value;
  const oid="VS-"+Math.random().toString(36).slice(2,8).toUpperCase();
  msg.textContent="✓ Order placed! ID "+oid+" · "+pay+". We will call "+phone+" to confirm.";
  msg.className="ok"; cart=[]; renderCart();
  $("#cartEmpty").style.display="none"; $("#cartFoot").style.display="block";
};
renderCart();

/* ---------- resize + render loop ---------- */
function resize(){
  renderer.setSize(innerWidth,innerHeight);
  camera.aspect=innerWidth/innerHeight;
  camera.fov=innerWidth<innerHeight?74:55;
  camera.updateProjectionMatrix();
}
addEventListener("resize",resize); resize();
goView("store"); cam.pos.copy(cam.tPos); cam.yaw=cam.tYaw;
try{camera.position.copy(cam.pos);camera.lookAt(0,4.6,-10);renderer.render(scene,camera);}catch(e){console.warn("first frame:",e);}

const clock=new THREE.Clock();
function animate(){
  requestAnimationFrame(animate);
  const dt=Math.min(clock.getDelta(),.05), t=clock.elapsedTime;
  if(!dragging&&Math.abs(cam.vel)>.00004){cam.tYaw+=cam.vel;cam.vel*=.94;} // inertia
  const k=reduced?1:1-Math.pow(.0018,dt);          // smooth dolly easing
  cam.pos.lerp(cam.tPos,k);
  cam.yaw+=(cam.tYaw-cam.yaw)*k;
  cam.pitch+=(cam.tPitch-cam.pitch)*k;
  cam.focusX+=(cam.tFocusX-cam.focusX)*(reduced?1:1-Math.pow(.004,dt));
  cam.zoom+=(cam.tZoom-cam.zoom)*(reduced?1:1-Math.pow(.0012,dt));
  camera.position.copy(cam.pos);
  camera.position.x+=cam.focusX*.55+Math.sin(cam.yaw)*cam.zoom;
  camera.position.z+=-Math.cos(cam.yaw)*cam.zoom;
  camera.position.y+=cam.zoom*.06;
  const look=new THREE.Vector3(
    camera.position.x+Math.sin(cam.yaw)*10+cam.focusX*.45,
    camera.position.y+Math.tan(cam.pitch)*10,
    camera.position.z-Math.cos(cam.yaw)*10);
  camera.lookAt(look);

  products.forEach(p=>{
    const hTarget=hovered===p&&selected!==p?1:0;
    const sTarget=selected===p?1:0;
    p.hoverT+=(hTarget-p.hoverT)*(reduced?1:1-Math.pow(.001,dt));
    p.selT=((p.selT||0)+(sTarget-(p.selT||0))*(reduced?1:1-Math.pow(.0008,dt)));
    const he=p.hoverT*p.hoverT*(3-2*p.hoverT);
    const e=p.selT*p.selT*(3-2*p.selT);
    const intro=reduced?1:Math.min(1,Math.max(0,(t-p.delay)*1.6));
    const ie=1-Math.pow(1-intro,3);
    const back=e<=0?0:1+2.2*Math.pow(e-1,3)+1.2*Math.pow(e-1,2);
    if(p.side){
      // hover: almost still (tiny sway only). click: rotate front + move out + zoom
      p.group.rotation.y=p.baseRotY*(1-e)+Math.sin(t*1.3+p.basePos.x*1.7)*.02*(1-e);
      p.group.rotation.z=Math.sin(t*1.1+p.basePos.x)*.008*(1-e);
      const sc=(1+he*.04+back*.5)*ie; p.group.scale.set(sc,sc,sc);
      p.group.position.z=p.basePos.z+e*2.4;
      p.group.position.y=p.basePos.y+e*.25;
    }else{
      const sc=(1+he*.035+back*.42)*ie; p.group.scale.set(sc,sc,sc);
      p.group.rotation.y=e*.1;
      p.group.position.y=p.basePos.y+e*.45;
    }
  });
  renderer.render(scene,camera);
}
animate();
setTimeout(()=>$("#dragHint").classList.add("gone"),7000);
})();
