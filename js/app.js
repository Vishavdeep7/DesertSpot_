const $=s=>document.querySelector(s);
const P=[
{id:"truffle",n:"Chocolate Truffle Cake",c:"Cakes",p:699,d:"Dark chocolate sponge, silky ganache."},
{id:"velvet",n:"Red Velvet Cake",c:"Cakes",p:749,d:"Cream cheese frosting, soft crumb."},
{id:"blackforest",n:"Black Forest Cake",c:"Cakes",p:649,d:"Cherries, whipped cream, chocolate shavings."},
{id:"strawberry",n:"Strawberry Cream Cake",c:"Cakes",p:679,d:"Fresh strawberries and light cream."},
{id:"cheesecake",n:"Classic Cheesecake Slice",c:"Cakes",p:229,d:"Creamy baked cheesecake on a biscuit base."},
{id:"chipcookie",n:"Choco Chip Cookies",c:"Cookies",p:199,d:"Chewy centres, melted chocolate chunks."},
{id:"butter",n:"Butter Cookies Box",c:"Cookies",p:249,d:"Crisp, golden and buttery. Box of 12."},
{id:"brownie",n:"Fudgy Walnut Brownie",c:"Brownies",p:129,d:"Dense, gooey and full of walnuts."},
{id:"brownie2",n:"Double Chocolate Brownie",c:"Brownies",p:149,d:"Extra cocoa with a crackly top."},
{id:"waffle",n:"Belgian Waffle",c:"Waffles",p:179,d:"Crisp outside, fluffy inside, maple syrup."},
{id:"berrywaffle",n:"Berry Cream Waffle",c:"Waffles",p:219,d:"Topped with berries and whipped cream."},
{id:"nutella",n:"Chocolate Spread Waffle",c:"Waffles",p:229,d:"Loaded with chocolate spread and banana."},
{id:"donut",n:"Glazed Donuts",c:"Treats",p:99,d:"Soft, fluffy, freshly glazed."},
{id:"icecream",n:"Vanilla Ice Cream Scoops",c:"Treats",p:149,d:"Creamy vanilla with a crunchy cone."},
{id:"shake",n:"Chocolate Milkshake",c:"Treats",p:189,d:"Thick, cold and chocolatey."},
{id:"choc",n:"Assorted Chocolates Box",c:"Chocolates",p:349,d:"Handmade chocolates in mixed flavours."}
];
const cats=["All",...new Set(P.map(x=>x.c))];
let cart=JSON.parse(localStorage.getItem("ds_cart")||"{}");
const money=n=>"\u20B9"+n.toLocaleString("en-IN");
const img=(src,alt)=>{const i=new Image();i.src=src;i.alt=alt;i.loading="lazy";i.onerror=()=>i.remove();return i};
const toast=m=>{const t=$("#toast");t.textContent=m;t.classList.add("on");setTimeout(()=>t.classList.remove("on"),2200)};
function reveal(){const o=new IntersectionObserver(e=>e.forEach(x=>{if(x.isIntersecting){x.target.classList.add("in");o.unobserve(x.target)}}),{threshold:.12});document.querySelectorAll(".rv:not(.in)").forEach(el=>o.observe(el))}
function renderTabs(){$("#tabs").innerHTML=cats.map((c,i)=>`<button class="tab${i?"":" on"}" data-c="${c}">${c}</button>`).join("");$("#tabs").onclick=e=>{const b=e.target.closest(".tab");if(!b)return;document.querySelectorAll(".tab").forEach(t=>t.classList.remove("on"));b.classList.add("on");renderGrid(b.dataset.c)}}
function renderGrid(c="All"){const g=$("#grid");g.innerHTML="";P.filter(x=>c==="All"||x.c===c).forEach(x=>{const d=document.createElement("div");d.className="card rv";d.innerHTML=`<div class="ph"></div><div class="info"><h3>${x.n}</h3><p>${x.d}</p><div class="row"><span class="price">${money(x.p)}</span><button class="btn sm" data-id="${x.id}">Add</button></div></div>`;d.querySelector(".ph").append(img(IMG.p[x.id],x.n));g.append(d)});reveal()}
$("#grid").onclick=e=>{const b=e.target.closest("[data-id]");if(!b)return;add(b.dataset.id,1);toast("Added to cart")};
function save(){localStorage.setItem("ds_cart",JSON.stringify(cart));draw()}
function add(id,n){cart[id]=(cart[id]||0)+n;if(cart[id]<=0)delete cart[id];save()}
const total=()=>Object.entries(cart).reduce((s,[id,q])=>s+P.find(p=>p.id===id).p*q,0);
function draw(){const ids=Object.keys(cart);$("#cc").textContent=ids.reduce((s,i)=>s+cart[i],0);$("#total").textContent=money(total());const w=$("#items");w.innerHTML=ids.length?"":'<p class="empty">Your cart is empty</p>';ids.forEach(id=>{const p=P.find(x=>x.id===id);const r=document.createElement("div");r.className="ci";r.innerHTML=`<div></div><div><b>${p.n}</b><div class="qty"><button data-a="-" data-id="${id}">-</button><span>${cart[id]}</span><button data-a="+" data-id="${id}">+</button></div></div><b>${money(p.p*cart[id])}</b>`;r.firstChild.replaceWith(img(IMG.p[id],p.n));w.append(r)})}
$("#items").onclick=e=>{const b=e.target.closest("[data-a]");if(b)add(b.dataset.id,b.dataset.a==="+"?1:-1)};
const open=(el)=>{el.classList.add("on");$("#ov").classList.add("on")};
const closeAll=()=>{["#drawer","#modal","#ov"].forEach(s=>$(s).classList.remove("on"))};
$("#openCart").onclick=()=>open($("#drawer"));
$("#closeCart").onclick=closeAll;$("#ov").onclick=closeAll;$("#cancelOrder").onclick=closeAll;$("#closeDone").onclick=closeAll;
$("#checkout").onclick=()=>{if(!Object.keys(cart).length){toast("Add something sweet first");return}$("#drawer").classList.remove("on");$("#formView").style.display="";$("#doneView").style.display="none";$("#mTotal").textContent=money(total());$("#modal").classList.add("on")};
function orderText(o){return`New order ${o.id}\n${o.items.map(i=>`${i.q} x ${i.n} = ${money(i.q*i.p)}`).join("\n")}\nTotal: ${money(o.total)}\nName: ${o.name}\nPhone: ${o.phone}\nType: ${o.type}\nAddress: ${o.address}\nPayment: ${o.pay}\nNotes: ${o.notes||"-"}`}
$("#orderForm").onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));const o={id:"DS"+Date.now().toString(36).toUpperCase(),time:new Date().toISOString(),status:"New",total:total(),items:Object.entries(cart).map(([id,q])=>{const p=P.find(x=>x.id===id);return{n:p.n,p:p.p,q}}),...f};
const list=JSON.parse(localStorage.getItem("ds_orders")||"[]");list.unshift(o);localStorage.setItem("ds_orders",JSON.stringify(list));
const wa="https://wa.me/"+(window.CFG&&CFG.ownerWhatsApp||"917889178383")+"?text="+encodeURIComponent(orderText(o));
if(CFG.formEndpoint){fetch(CFG.formEndpoint,{method:"POST",headers:{"Content-Type":"application/json",Accept:"application/json"},body:JSON.stringify({subject:"New Desert Spot order "+o.id,message:orderText(o)})}).catch(()=>{})}
$("#oid").textContent=o.id;$("#waOrder").href=wa;window.open(wa,"_blank");
cart={};save();e.target.reset();$("#formView").style.display="none";$("#doneView").style.display="block"};
$("#burger").onclick=()=>$("#links").classList.toggle("on");
$("#links").onclick=e=>{if(e.target.tagName==="A")$("#links").classList.remove("on")};
const hd=$("#hd"),bg=$("#heroBg");
addEventListener("scroll",()=>{const y=scrollY;hd.classList.toggle("solid",y>40);if(y<innerHeight)bg.style.transform=`translateY(${y*.25}px)`},{passive:true});
bg.style.backgroundImage=`url(${IMG.hero})`;
$("#storyImg").src=IMG.story;$("#storyImg").onerror=e=>e.target.remove();
$("#gal").append(...IMG.gallery.map((s,i)=>{const d=document.createElement("div");d.className="g rv";d.append(img(s,"Desert Spot dessert "+(i+1)));return d}));
const words=["Cakes","Cookies","Chocolates","Waffles","Brownies","Donuts","Milkshakes","Ice Cream"];
$("#mq").innerHTML=[...words,...words].map(w=>`<span>${w} &#9679;</span>`).join("");
renderTabs();renderGrid();draw();reveal();