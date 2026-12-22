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
 ["Street Red Jacket Set",6490,"Red / Black","1529139574466-a303027c1d8b"],
 ["Sunset Orange Hoodie",2490,"Orange","1509942774463-acf339cf87d5"],
 ["Cream Knit Poncho",2290,"Cream","1434389677669-e08b4cac3105"],
 ["Tan Bomber Jacket",5490,"Brown","1591047139829-d91aecb6caea"],
 ["Black Leather Jacket",12490,"Black","1551028719-00167b16eac5"],
 ["Cloud White Tee",1490,"White","1581655353564-df123a1eb820"],
 ["Original Graphic Tee",1290,"Beige / Blue","1576566588028-4147f3842f27"],
 ["Essential Black Tee",1190,"Black","1583743814966-8936f5b7be1a"]],
caps:[
 ["Classic Snapback Cap",890,"Black / White","1588850561407-ed78c282e89b"],
 ["Retro Trucker Cap",790,"Navy","1521369909029-2afed882baee"],
 ["Minimal Baseball Cap",690,"Beige","1534215754734-18e55d13e346"],
 ["Street Style Cap",850,"Red","1514327605112-b887c0e61c0a"],
 ["Summer Sun Cap",750,"Yellow","1556306535-0f09a537f0a3"],
 ["Premium Logo Cap",990,"White","1560774358-d727658f457c"],
 ["Casual Daily Cap",650,"Grey","1575428652377-a2d80e2277fc"],
 ["Sport Fit Cap",920,"Blue","1598033129183-c4f50c736f10"]],
bags:[
 ["Urban Travel Backpack",3490,"Brown Leather","1553062407-98eeb64c6a62"],
 ["Elegant Handbag",4290,"Tan","1548036328-c9fa89d128fa"],
 ["Chic Shoulder Bag",3890,"Cream","1584917865442-de89df76afd3"],
 ["Premium Carry Bag",2990,"Black","1591561954557-26941169b49e"],
 ["Daily Commute Backpack",3190,"Charcoal","1622560480605-d83c853bc5c3"],
 ["Mini Sling Bag",1890,"Olive","1590874103328-eac38a683ce7"],
 ["Beach Tote Bag",1690,"Natural Straw","1547949003-9792a18a2601"],
 ["Fashion Week Bag",4590,"Multi Colour","1490481651871-ab68de25d43d"]],
shoes:[
 ["Air Flex Runner",7490,"Red / White","1542291026-7eec264c27ff"],
 ["Court Classic Sneaker",6490,"White / Red","1549298916-b41d501d3772"],
 ["Sunshine Street Shoe",5490,"Yellow","1560769629-975ec94e6a86"],
 ["Everyday Comfort Pair",4990,"Grey / White","1595950653106-6c9ebd614d3a"],
 ["Modern Runner Pro",7990,"Orange / White","1600185365483-26d7a4cc7519"],
 ["Minimal White Sneaker",5990,"White","1608231387042-66d1773070a5"],
 ["Ocean Blue Trainer",6990,"Blue","1606107557195-0e29a4b5b4aa"],
 ["Retro High-Top",7290,"Black / White","1491553895911-0055eca6402d"]]};
const SIZES={clothing:["XS","S","M","L","XL","XXL"],caps:["S","M","L","XL"],bags:["Small","Medium","Large"],shoes:["UK 7","UK 8","UK 9","UK 10","UK 11","UK 12"]};
const CATNAME={clothing:"Clothing",caps:"Caps",bags:"Bags",shoes:"Shoes"};

/* ---------- image cut-out: flood-fill background from edges -> transparent ---------- */
function cutoutTexture(url){
  return new Promise(resolve=>{
    const img=new Image(); img.crossOrigin="anonymous";
    img.onload=()=>{
      try{
        const S=512, sc=Math.min(S/img.width,S/img.height);
        const w=Math.max(2,Math.round(img.width*sc)), h=Math.max(2,Math.round(img.height*sc));
        const cv=document.createElement("canvas"); cv.width=w; cv.height=h;
        const cx=cv.getContext("2d"); cx.drawImage(img,0,0,w,h);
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
          if(db>64) continue;                       // clearly product: stop flood here
          d[i+3]=db<26?0:Math.round(255*(db-26)/38); // feather edge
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

/* ---------- renderer / scene ---------- */
const canvas=$("#gl");
const renderer=new THREE.WebGLRenderer({canvas,antialias:true});
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
renderer.outputEncoding=THREE.sRGBEncoding;
const scene=new THREE.Scene();
scene.background=new THREE.Color(0xe9e9e7);
scene.fog=new THREE.Fog(0xe9e9e7,55,110);
const camera=new THREE.PerspectiveCamera(55,1,.1,200);

scene.add(new THREE.AmbientLight(0xffffff,.95));
const sun=new THREE.DirectionalLight(0xffffff,.55); sun.position.set(10,22,14); scene.add(sun);
const fill=new THREE.PointLight(0xfff2df,.5,80); fill.position.set(0,11,0); scene.add(fill);

const ROOM=19, H=14; // half-width, wall height
function dotTexture(base,dot,gap){
  const c=document.createElement("canvas"); c.width=c.height=256;
  const x=c.getContext("2d"); x.fillStyle=base; x.fillRect(0,0,256,256); x.fillStyle=dot;
  for(let i=gap/2;i<256;i+=gap)for(let j=gap/2;j<256;j+=gap){x.beginPath();x.arc(i,j,1.6,0,7);x.fill();}
  const t=new THREE.CanvasTexture(c); t.wrapS=t.wrapT=THREE.RepeatWrapping; t.repeat.set(10,4); return t;
}
function wallMat(){return new THREE.MeshLambertMaterial({map:dotTexture("#ececea","#d8d8d4",26)});}
function addWall(x,z,ry){
  const m=new THREE.Mesh(new THREE.PlaneGeometry(ROOM*2,H),wallMat());
  m.position.set(x,H/2,z); m.rotation.y=ry; scene.add(m); return m;
}
addWall(0,-ROOM,0);            // north: clothing
addWall(0, ROOM,Math.PI);      // south: caps
addWall(-ROOM,0, Math.PI/2);   // west: bags
addWall( ROOM,0,-Math.PI/2);   // east: shoes
const floor=new THREE.Mesh(new THREE.PlaneGeometry(ROOM*2,ROOM*2),
  new THREE.MeshLambertMaterial({map:dotTexture("#dededa","#cfcfca",34)}));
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
  const p={cat,name:item[0],price:item[1],colour:item[2],img:U(item[3]),
    group,plane,hit,side:!!side,baseRotY:group.rotation.y,
    basePos:group.position.clone(),hoverT:0};
  hit.userData.product=p; products.push(p); hitMeshes.push(hit); return p;
}
function hitPlane(w,h){
  return new THREE.Mesh(new THREE.PlaneGeometry(w,h),
    new THREE.MeshBasicMaterial({visible:false}));
}
async function dressPlane(plane,url,maxW,maxH){
  const r=await cutoutTexture(url)||await plainTexture(url);
  if(!r)return;
  let w=maxW,h=w/r.aspect; if(h>maxH){h=maxH;w=h*r.aspect;}
  plane.geometry.dispose(); plane.geometry=new THREE.PlaneGeometry(w,h);
  plane.material=new THREE.MeshBasicMaterial({map:r.tex,transparent:true,
    alphaTest:.06,side:THREE.DoubleSide});
}

/* ---------- clothing rail (north wall) ---------- */
const railY=6.6;
(function buildRail(){
  const rail=new THREE.Mesh(new THREE.CylinderGeometry(.055,.055,27,16),
    new THREE.MeshStandardMaterial({color:0x2b2b2b,metalness:.75,roughness:.35}));
  rail.rotation.z=Math.PI/2; rail.position.set(0,railY,-ROOM+2.1); scene.add(rail);
  [-13.2,13.2].forEach(x=>{
    const post=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,railY,12),
      new THREE.MeshStandardMaterial({color:0x2b2b2b,metalness:.7,roughness:.4}));
    post.position.set(x,railY/2,-ROOM+2.1); scene.add(post);
  });
  const items=DATA.clothing, n=items.length;
  items.forEach((item,i)=>{
    const x=(i-(n-1)/2)*2.85;
    const g=new THREE.Group(); g.position.set(x,railY,-ROOM+2.1);
    g.rotation.y=1.32;                       // side-profile like video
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
    const plane=new THREE.Mesh(new THREE.PlaneGeometry(2.5,3.3),
      new THREE.MeshBasicMaterial({color:0xdddddd,transparent:true,opacity:.35,side:THREE.DoubleSide}));
    plane.position.y=-2.15; g.add(plane);
    scene.add(g);
    blob(2.6,3.6,x,3.4,-ROOM+.25);
    blob(2.4,1.1,x,.03,-ROOM+2.1,0,-Math.PI/2);
    const hit=hitPlane(2.7,4.4); hit.position.set(x,railY-2.1,-ROOM+2.1); scene.add(hit);
    const p=register("clothing",item,g,plane,hit,true);
    dressPlane(plane,p.img,2.7,3.6);
  });
})();

/* ---------- shelf walls (shoes east / bags west) ---------- */
function shelfWall(cat,sideSign,panelColor){ // sideSign +1 east, -1 west
  const g=new THREE.Group();
  g.position.set(sideSign*(ROOM-.15),0,0);
  g.rotation.y=sideSign>0?-Math.PI/2:Math.PI/2;
  scene.add(g);
  const panel=new THREE.Mesh(new THREE.BoxGeometry(19,8.6,.35),
    new THREE.MeshLambertMaterial({map:dotTexture(panelColor,"rgba(0,0,0,.10)",30)}));
  panel.position.set(0,5.4,-.1); g.add(panel);
  const sign=sectionSign(CATNAME[cat]); sign.position.set(0,11,.3); g.add(sign);
  const shelfMat=new THREE.MeshStandardMaterial({color:0xf6f6f4,roughness:.5});
  const items=DATA[cat];
  [7.6,5.1,2.6].forEach((y,row)=>{
    const shelf=new THREE.Mesh(new THREE.BoxGeometry(17.6,.18,1.5),shelfMat);
    shelf.position.set(0,y,.75); g.add(shelf);
    for(let col=0;col<3;col++){
      const idx=row*3+col; if(idx>=items.length)break;
      const x=(col-1)*5.6;
      const pg=new THREE.Group(); pg.position.set(x,y+.1,.85); g.add(pg);
      const plane=new THREE.Mesh(new THREE.PlaneGeometry(3,2.2),
        new THREE.MeshBasicMaterial({color:0xdddddd,transparent:true,opacity:.35,side:THREE.DoubleSide}));
      plane.position.y=1.15; pg.add(plane);
      const hit=hitPlane(4.4,2.7); hit.position.set(x,y+1.25,1.1); g.add(hit);
      const p=register(cat,items[idx],pg,plane,hit,false);
      dressPlane(plane,p.img,3.6,2.25);
    }
  });
  return g;
}
shelfWall("shoes", 1,"#c8a83c");   // yellow-wood panel like video
shelfWall("bags", -1,"#c8a83c");

/* ---------- caps pegboard (south wall) ---------- */
(function buildCaps(){
  const g=new THREE.Group(); g.position.set(0,0,ROOM-.15); g.rotation.y=Math.PI; scene.add(g);
  const board=new THREE.Mesh(new THREE.BoxGeometry(19,8.6,.35),
    new THREE.MeshLambertMaterial({map:dotTexture("#e3d3ae","#b89b62",22)}));
  board.position.set(0,5.4,-.1); g.add(board);
  const sign=sectionSign("Caps"); sign.position.set(0,11,.3); g.add(sign);
  const pegMat=new THREE.MeshStandardMaterial({color:0x8a6d3b,roughness:.7});
  DATA.caps.forEach((item,i)=>{
    const col=i%4,row=(i/4)|0, x=(col-1.5)*4.4, y=row?3.6:6.9;
    const peg=new THREE.Mesh(new THREE.CylinderGeometry(.05,.05,1.1,10),pegMat);
    peg.rotation.x=Math.PI/2; peg.position.set(x,y+.75,.55); g.add(peg);
    const pg=new THREE.Group(); pg.position.set(x,y-.15,.95); g.add(pg);
    const plane=new THREE.Mesh(new THREE.PlaneGeometry(2.8,2),
      new THREE.MeshBasicMaterial({color:0xdddddd,transparent:true,opacity:.35,side:THREE.DoubleSide}));
    plane.position.y=.55; pg.add(plane);
    const hit=hitPlane(4,2.9); hit.position.set(x,y+.5,1.2); g.add(hit);
    const p=register("caps",item,pg,plane,hit,false);
    dressPlane(plane,p.img,3.1,2.1);
  });
})();

/* ---------- creator framed photo + shoe poster (north wall sides) ---------- */
(function frames(){
  function frame(x,y,w,h,url,caption){
    const g=new THREE.Group(); g.position.set(x,y,-ROOM+.28); scene.add(g);
    const border=new THREE.Mesh(new THREE.BoxGeometry(w+.28,h+.28,.14),
      new THREE.MeshStandardMaterial({color:0x1c1c1c,roughness:.45}));
    g.add(border);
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
        cx.fillStyle="#111"; cx.textAlign="center";
        cx.font="800 62px Inter, Arial, sans-serif"; cx.fillText(caption[0],cw/2,72);
        cx.font="600 44px Inter, Arial, sans-serif"; cx.fillStyle="#777";
        cx.fillText(caption[1],cw/2,132);
      });
      cap.position.set(0,-h/2-.62,.1); g.add(cap);
    }
    blob(w+1,h+1,x,y,-ROOM+.16);
  }
  frame( 14.6,7.6,2.7,2.7,"img/creator.svg",["Syed Amin Hussain","Creator"]);
  frame(-14.6,7.6,3.1,3.9,U("1542291026-7eec264c27ff"),null);
})();

/* ---------- camera rig: drag orbit + category dolly ---------- */
const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
let view="store";
const cam={pos:new THREE.Vector3(0,4.6,11),tPos:new THREE.Vector3(0,4.6,11),
  yaw:0,tYaw:0,pitch:-.03,tPitch:-.03,vel:0,focusX:0,tFocusX:0};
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
  cam.tYaw+=d; cam.tPitch=-.03; cam.vel=0; cam.tFocusX=0;
  document.querySelectorAll("#pillNav button").forEach(b=>
    b.classList.toggle("active",b.dataset.view===v));
  setHover(null);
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
    cam.tPitch=Math.max(-.42,Math.min(.34,cam.tPitch-dy*.0026));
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

/* ---------- picking / hover ---------- */
const ray=new THREE.Raycaster(), ndc=new THREE.Vector2();
let hovered=null;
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
    label.querySelector("span").textContent=fmt(p.price);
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
  current=p; selSize="";
  $("#cardImg").src=p.img; $("#cardImg").alt=p.name;
  $("#cardCat").textContent=CATNAME[p.cat];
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
function closeCard(){card.classList.remove("open");card.setAttribute("aria-hidden","true");}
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
  camera.position.copy(cam.pos);
  camera.position.x+=cam.focusX*.55;
  const look=new THREE.Vector3(
    cam.pos.x+Math.sin(cam.yaw)*10+cam.focusX,
    cam.pos.y+Math.tan(cam.pitch)*10,
    cam.pos.z-Math.cos(cam.yaw)*10);
  camera.lookAt(look);

  products.forEach(p=>{
    const target=hovered===p?1:0;
    p.hoverT+=(target-p.hoverT)*(reduced?1:1-Math.pow(.0006,dt));
    const e=p.hoverT*p.hoverT*(3-2*p.hoverT);       // smoothstep
    if(p.side){
      p.group.rotation.y=p.baseRotY*(1-e);          // side -> front
      const s=1+e*.38; p.group.scale.set(s,s,s);
      p.group.position.z=p.basePos.z+e*1.15;        // pop toward viewer
      p.group.position.y=p.basePos.y+Math.sin(t*1.4+p.basePos.x)*.035;
    }else{
      const s=1+e*.22; p.group.scale.set(s,s,s);
      p.group.position.y=p.basePos.y+e*.28;
    }
  });
  renderer.render(scene,camera);
}
animate();
setTimeout(()=>$("#dragHint").classList.add("gone"),7000);
})();
