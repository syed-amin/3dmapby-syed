const U=id=>`https://images.unsplash.com/photo-${id}?w=600&q=80`;
const DATA={
clothing:[
["Premium Leather Jacket",12490,"Brown / Black","1551028719-00167b16eac5","🧥"],
["Urban Street Jacket",8490,"Olive / Black","1591047139829-d91aecb6caea","🧥"],
["Classic White Tee",1290,"White","1521572163474-6864f9cf17ab","👕"],
["Essential Cotton Tee",1190,"Sand","1620799140408-edc6dcb6d633","👕"],
["Slim Fit Denim",2890,"Indigo Blue","1542272604-787c3835535d","👖"],
["Graphic Print Tee",1490,"Mustard","1576566588028-4147f3842f27","👕"],
["Everyday Denim Look",3290,"Light Blue","1594633312681-425c7b97ccd1","👖"],
["Designer Fashion Coat",9890,"Cream / Camel","1445205170230-053b83016050","🧥"]],
caps:[
["Classic Snapback Cap",890,"Black / White","1588850561407-ed78c282e89b","🧢"],
["Retro Trucker Cap",790,"Navy","1521369909029-2afed882baee","🧢"],
["Minimal Baseball Cap",690,"Beige","1534215754734-18e55d13e346","🧢"],
["Street Style Cap",850,"Red","1514327605112-b887c0e61c0a","🧢"],
["Summer Sun Cap",750,"Yellow","1556306535-0f09a537f0a3","🧢"],
["Premium Logo Cap",990,"White","1560774358-d727658f457c","🧢"],
["Casual Daily Cap",650,"Grey","1575428652377-a2d80e2277fc","🧢"],
["Sport Fit Cap",920,"Blue","1598033129183-c4f50c736f10","🧢"]],
bags:[
["Urban Travel Backpack",3490,"Brown Leather","1553062407-98eeb64c6a62","🎒"],
["Elegant Handbag",4290,"Tan","1548036328-c9fa89d128fa","👜"],
["Chic Shoulder Bag",3890,"Cream","1584917865442-de89df76afd3","👜"],
["Premium Carry Bag",2990,"Black","1591561954557-26941169b49e","💼"],
["Daily Commute Backpack",3190,"Charcoal","1622560480605-d83c853bc5c3","🎒"],
["Mini Sling Bag",1890,"Olive","1590874103328-eac38a683ce7","👜"],
["Beach Tote Bag",1690,"Natural Straw","1547949003-9792a18a2601","🛍️"],
["Fashion Week Bag",4590,"Multi Colour","1490481651871-ab68de25d43d","👜"]],
shoes:[
["Air Flex Runner",7490,"Red / White","1542291026-7eec264c27ff","👟"],
["Court Classic Sneaker",6490,"White / Red","1549298916-b41d501d3772","👟"],
["Sunshine Street Shoe",5490,"Yellow","1560769629-975ec94e6a86","👟"],
["Everyday Comfort Pair",4990,"Grey / White","1595950653106-6c9ebd614d3a","👟"],
["Modern Runner Pro",7990,"Orange / White","1600185365483-26d7a4cc7519","👟"],
["Minimal White Sneaker",5990,"White","1608231387042-66d1773070a5","👟"],
["Ocean Blue Trainer",6990,"Blue","1606107557195-0e29a4b5b4aa","👟"],
["Retro High-Top",7290,"Black / White","1491553895911-0055eca6402d","👟"]]};
const SIZES={clothing:["XS","S","M","L","XL","XXL"],caps:["S","M","L","XL"],bags:["Small","Medium","Large"],shoes:["UK 7","UK 8","UK 9","UK 10","UK 11","UK 12"]};
const $=s=>document.querySelector(s),fmt=n=>"৳"+n.toLocaleString("en-IN");
let current=null,selSize="",cart=[],view="store",dragX=0,dragY=0;
const CAM={store:[0,0,1],clothing:[0,14,1.55],caps:[34,10,1.9],bags:[-34,10,1.9],shoes:[0,-24,1.7]};
function applyCam(){const[x,y,s]=CAM[view];$("#scene").style.transform=`translate(${x+dragX}%,${y+dragY}%) scale(${s})`}
function render(cat,el,cls){
 DATA[cat].forEach((p,i)=>{
  const b=document.createElement("button");b.className="item "+cls;b.setAttribute("aria-label",p[0]);
  b.innerHTML=`<span class="thumb"><span class="emoji">${p[4]}</span><img src="${U(p[3])}" alt="${p[0]}" loading="lazy" onerror="this.remove()"></span>`;
  const show=()=>{if(cat==="clothing"){const f=$("#featuredName");f.textContent=p[0]+" · "+fmt(p[1]);f.classList.add("show")}};
  b.addEventListener("mouseenter",show);b.addEventListener("focus",show);
  b.addEventListener("click",()=>openProduct(cat,i,b));
  el.appendChild(b);
 });
}
render("clothing",$("#clothingGrid"),"garment");render("caps",$("#capsGrid"),"");
render("bags",$("#bagsGrid"),"");render("shoes",$("#shoesGrid"),"");
function setView(v){view=v;document.querySelectorAll("#pillNav button").forEach(b=>b.classList.toggle("active",b.dataset.view===v));applyCam()}
$("#pillNav").addEventListener("click",e=>{const b=e.target.closest("button");if(b)setView(b.dataset.view)});
// drag orbit / pan look-around
let dragging=false,sx=0,sy=0,moved=false;
const stage=$("#stage");
stage.addEventListener("pointerdown",e=>{if(e.target.closest("button,nav"))return;dragging=true;moved=false;sx=e.clientX;sy=e.clientY});
stage.addEventListener("pointermove",e=>{if(!dragging)return;const dx=e.clientX-sx,dy=e.clientY-sy;if(Math.abs(dx)+Math.abs(dy)>6)moved=true;
 dragX=Math.max(-6,Math.min(6,dx/28));dragY=Math.max(-3,Math.min(3,dy/40));applyCam()});
["pointerup","pointercancel","pointerleave"].forEach(ev=>stage.addEventListener(ev,()=>{dragging=false;
 setTimeout(()=>{dragX=0;dragY=0;applyCam()},2600)}));
function openProduct(cat,i,el){
 const p=DATA[cat][i];current={cat,i,...{name:p[0],price:p[1],colour:p[2],img:U(p[3])},el};selSize="";
 document.querySelectorAll(".garment.active").forEach(g=>g.classList.remove("active"));if(el)el.classList.add("active");
 $("#pcImg").src=current.img;$("#pcImg").alt=p[0];$("#pcCat").textContent=cat;$("#pcName").textContent=p[0];
 $("#pcPrice").textContent=fmt(p[1]);$("#pcColour").textContent=p[2];
 const sizes=$("#pcSizes");sizes.innerHTML="";
 SIZES[cat].forEach(s=>{const b=document.createElement("button");b.textContent=s;
  b.onclick=()=>{selSize=s;sizes.querySelectorAll("button").forEach(x=>x.classList.toggle("sel",x===b))};sizes.appendChild(b)});
 const add=$("#addBtn");add.textContent="Add to Cart";add.classList.remove("added");$("#viewCartBtn").hidden=true;
 const card=$("#productCard");card.classList.add("open");card.setAttribute("aria-hidden","false");
}
$("#closeCard").onclick=()=>{$("#productCard").classList.remove("open")};
function flyToCart(){
 if(!current||!current.el)return;const r=current.el.getBoundingClientRect(),c=$("#cartBtn").getBoundingClientRect();
 const g=document.createElement("img");g.src=current.img;g.className="fly-ghost";
 Object.assign(g.style,{left:r.left+"px",top:r.top+"px",width:r.width+"px",height:r.height+"px"});
 document.body.appendChild(g);
 requestAnimationFrame(()=>Object.assign(g.style,{left:c.left+"px",top:c.top+"px",width:"34px",height:"34px",opacity:"0.15",borderRadius:"50%"}));
 setTimeout(()=>{g.remove();const cb=$("#cartBtn");cb.classList.remove("bounce");void cb.offsetWidth;cb.classList.add("bounce")},920);
}
$("#addBtn").onclick=()=>{
 if(!current)return;
 if(!selSize){$("#pcSizes").animate([{transform:"translateX(-5px)"},{transform:"translateX(5px)"},{transform:"none"}],{duration:280,iterations:2});return}
 const key=current.cat+"-"+current.i+"-"+selSize,found=cart.find(x=>x.key===key);
 if(found)found.qty++;else cart.push({key,name:current.name,price:current.price,size:selSize,img:current.img,qty:1});
 flyToCart();updateCart();
 const add=$("#addBtn");add.textContent="✓ Added to cart";add.classList.add("added");$("#viewCartBtn").hidden=false;
};
function updateCart(){
 $("#cartCount").textContent=cart.reduce((a,x)=>a+x.qty,0);
 const box=$("#cartItems");box.innerHTML=cart.length?"":'<p class="empty">🛍️<br>Your cart is empty</p>';
 cart.forEach((x,idx)=>{
  const d=document.createElement("div");d.className="cart-item";
  d.innerHTML=`<img src="${x.img}" onerror="this.remove()"><div><b>${x.name}</b><small>Size: ${x.size} · ${fmt(x.price)}</small></div>
  <span class="qty"><button data-a="-">−</button>${x.qty}<button data-a="+">+</button></span><button class="remove">✕</button>`;
  d.querySelectorAll(".qty button").forEach(b=>b.onclick=()=>{x.qty+=b.dataset.a==="+"?1:-1;if(x.qty<1)cart.splice(idx,1);updateCart()});
  d.querySelector(".remove").onclick=()=>{cart.splice(idx,1);updateCart()};
  box.appendChild(d);
 });
 const sub=cart.reduce((a,x)=>a+x.price*x.qty,0),fee=sub===0?0:(sub>=3000?0:120);
 $("#deliveryFee").textContent=fee===0?(sub?"FREE":"৳0"):fmt(fee);
 $("#cartTotal").textContent=fmt(sub+fee);
}
function openCart(){$("#cartDrawer").classList.add("open");$("#scrim").classList.add("show")}
function closeCart(){$("#cartDrawer").classList.remove("open");$("#scrim").classList.remove("show")}
$("#cartBtn").onclick=openCart;$("#viewCartBtn").onclick=openCart;$("#closeCart").onclick=closeCart;$("#scrim").onclick=closeCart;
document.addEventListener("keydown",e=>{if(e.key==="Escape"){closeCart();$("#productCard").classList.remove("open")}});
$("#checkoutBtn").onclick=()=>{
 const msg=$("#orderMsg");
 if(!cart.length){msg.textContent="Cart is empty";return}
 const phone=$("#coPhone").value.trim();
 if(!/^01[3-9]\d{8}$/.test(phone)){msg.textContent="সঠিক 11-digit phone number দাও";return}
 const pay=document.querySelector('input[name="pay"]:checked').value;
 const id="VS-"+Date.now().toString().slice(-6);
 msg.textContent=`✅ Order placed! ID: ${id} · ${pay}`;cart=[];updateCart();
};
updateCart();applyCam();
