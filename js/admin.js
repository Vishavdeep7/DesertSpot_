const $=s=>document.querySelector(s);
const money=n=>"\u20B9"+n.toLocaleString("en-IN");
const get=()=>JSON.parse(localStorage.getItem("ds_orders")||"[]");
const set=l=>localStorage.setItem("ds_orders",JSON.stringify(l));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
let known=get().length;
function beep(){try{const a=new(window.AudioContext||window.webkitAudioContext)(),o=a.createOscillator();o.connect(a.destination);o.frequency.value=880;o.start();setTimeout(()=>{o.stop();a.close()},350)}catch(e){}}
function show(){$("#loginView").style.display="none";$("#dash").style.display="block";draw()}
function draw(){const l=get();$("#k1").textContent=l.length;$("#k2").textContent=l.filter(o=>o.status==="New").length;$("#k3").textContent=l.filter(o=>o.status==="Delivered").length;$("#k4").textContent=money(l.filter(o=>o.status!=="Cancelled").reduce((s,o)=>s+o.total,0));
$("#rows").innerHTML=l.length?l.map(o=>`<tr><td><b>${esc(o.id)}</b></td><td>${new Date(o.time).toLocaleString("en-IN")}</td><td>${esc(o.name)}<br><a href="tel:${esc(o.phone)}">${esc(o.phone)}</a><br>${esc(o.type)}<br>${esc(o.address)}<br><i>${esc(o.notes||"")}</i></td><td>${o.items.map(i=>`${i.q} x ${esc(i.n)}`).join("<br>")}</td><td>${money(o.total)}<br><small>${esc(o.pay)}</small></td><td><select data-id="${o.id}">${["New","Confirmed","Preparing","Out for Delivery","Delivered","Cancelled"].map(s=>`<option${s===o.status?" selected":""}>${s}</option>`).join("")}</select></td><td><button class="btn sm dark" data-del="${o.id}">Delete</button></td></tr>`).join(""):'<tr><td colspan="7" class="empty">No orders yet</td></tr>'}
$("#lf").onsubmit=e=>{e.preventDefault();if($("#pw").value===CFG.adminPassword){sessionStorage.setItem("ds_admin","1");show()}else $("#err").textContent="Incorrect password"};
$("#out").onclick=()=>{sessionStorage.removeItem("ds_admin");location.reload()};
$("#rows").onchange=e=>{if(e.target.dataset.id){const l=get();l.find(o=>o.id===e.target.dataset.id).status=e.target.value;set(l);draw()}};
$("#rows").onclick=e=>{const id=e.target.dataset.del;if(id&&confirm("Delete this order?")){set(get().filter(o=>o.id!==id));known=get().length;draw()}};
$("#csv").onclick=()=>{const r=[["ID","Time","Name","Phone","Type","Address","Items","Total","Payment","Status"],...get().map(o=>[o.id,o.time,o.name,o.phone,o.type,o.address,o.items.map(i=>i.q+" x "+i.n).join("; "),o.total,o.pay,o.status])];const t=r.map(x=>x.map(v=>'"'+String(v).replace(/"/g,'""')+'"').join(",")).join("\n");const a=document.createElement("a");a.href=URL.createObjectURL(new Blob([t],{type:"text/csv"}));a.download="orders.csv";a.click()};
addEventListener("storage",e=>{if(e.key==="ds_orders"&&sessionStorage.getItem("ds_admin")){if(get().length>known)beep();known=get().length;draw()}});
if(sessionStorage.getItem("ds_admin"))show();