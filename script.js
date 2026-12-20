const EM="Chamodrathnayaka85@gmail.com",WA="94701239064",VID={v1:"videos/skeleton.mp4",v2:"videos/digestive-system.mp4",v3:"videos/neural-storm.mp4"};
const I=(id,t,c,p,s,d)=>({id,t,c,p,s,d,type:"img",src:s,meta:null});
const X=[
{id:"v1",t:"Anatomical Skeleton",c:"Medical 3D",p:29,type:"vid",src:"images/poster-skeleton.jpg",meta:"1920 × 1080 · MP4 · 8 s",d:"A translucent human figure with a detailed skeleton under soft studio light."},
{id:"v2",t:"Digestive System",c:"Medical 3D",p:29,type:"vid",src:"images/poster-digestive-system.jpg",meta:"1920 × 1080 · MP4 · 8 s",d:"Stomach and intestines rendered with realistic texture inside a see-through body."},
{id:"v3",t:"Neural Storm",c:"Medical 3D",p:29,type:"vid",src:"images/poster-neural-storm.jpg",meta:"1920 × 1080 · MP4 · 8 s",d:"A translucent brain with branching electrical activity against a dark background."},
{id:"i11",t:"Neon Chrome Corridor",c:"3D & Futuristic",p:15,type:"img",src:"images/neon-chrome-corridor.jpg",meta:"2048 × 2048 px · JPG",d:"A synthwave tunnel of polished chrome arches, glowing orbs and an illuminated grid at dusk."},
{id:"i12",t:"Gilded Geometry",c:"Abstract",p:12,type:"img",src:"images/gilded-geometry.jpg",meta:"2048 × 2048 px · JPG",d:"Soft neutral circles crossed by fine gold lines and arches. Elegant for luxury and editorial layouts."},
{id:"i13",t:"Soft Inflatables",c:"3D & Futuristic",p:12,type:"img",src:"images/soft-inflatables.jpg",meta:"2048 × 2048 px · JPG",d:"Glossy pastel 3D balloon forms framing a clean open centre, made for product and social backgrounds."},
{id:"i1",t:"Botanical Wreath",c:"Botanical & Craft",p:12,type:"img",src:"images/botanical-wreath.jpg",meta:"2048 × 2048 px · JPG",d:"Monstera, ferns and bird-of-paradise in a fine ink-and-wash wreath with an open centre."},
{id:"i2",t:"Paper-cut Florals",c:"Botanical & Craft",p:12,type:"img",src:"images/paper-cut-florals.jpg",meta:"2048 × 2048 px · JPG",d:"Layered handmade-paper flowers and ferns in sage, blush and rust."},
{id:"i3",t:"Doodle Frame",c:"Frames & Borders",p:9,type:"img",src:"images/doodle-frame.jpg",meta:"2048 × 2048 px · JPG",d:"Hand-drawn blue, red and yellow marks around a clean centre for titles or photos."},
{id:"i4",t:"Tile Mandala Frame",c:"Frames & Borders",p:12,type:"img",src:"images/tile-mandala-frame.jpg",meta:"2048 × 2048 px · JPG",d:"Symmetrical floral border in cobalt, saffron and terracotta with a round blank centre."},
{id:"i5",t:"Soft Shapes I",c:"Abstract",p:7,type:"img",src:"images/soft-shapes-1.jpg",meta:"1024 × 1024 px · PNG",d:"Overlapping translucent pastel forms on white. Quiet and easy to layer text over."},
{id:"i6",t:"Soft Shapes II",c:"Abstract",p:9,type:"img",src:"images/soft-shapes-2.jpg",meta:"2048 × 2048 px · JPG",d:"The same shape set at larger scale, suited to banners and large prints."},
{id:"i7",t:"Halftone Geometry",c:"Abstract",p:9,type:"img",src:"images/halftone-geometry.jpg",meta:"2048 × 2048 px · JPG",d:"Retro halftone circles and triangles on speckled paper stock."},
{id:"i8",t:"Scarlet Racer Blueprint",c:"Blueprints",p:15,type:"img",src:"images/scarlet-racer-blueprint.jpg",meta:"1663 × 946 px · PNG",d:"Technical poster of a red race car with cutaways, specifications and dimensions."},
{id:"i9",t:"Racing Green Blueprint",c:"Blueprints",p:15,type:"img",src:"images/racing-green-blueprint.jpg",meta:"1536 × 1024 px · PNG",d:"Blueprint layout of a dark green race car with annotated aerodynamics."},
{id:"i10",t:"Carbon Racer Blueprint",c:"Blueprints",p:15,type:"img",src:"images/carbon-racer-blueprint.jpg",meta:"1536 × 1024 px · PNG",d:"Black and red race car with side, top, engine and wing detail views."}];
const CD={"Botanical & Craft":"Ink-and-wash plants and handmade paper work.","Frames & Borders":"Ornate and hand-drawn borders with room for content.","Abstract":"Shapes, halftone, gold line work and soft colour backgrounds.","3D & Futuristic":"Chrome, neon and glossy 3D forms.","Blueprints":"Technical engineering-style posters.","Medical 3D":"Cinematic anatomy animation in full HD."};
const CATS=Object.keys(CD),IM=X.filter(x=>x.type==="img"),VD=X.filter(x=>x.type==="vid");
const $=s=>document.querySelector(s),$$=s=>[...document.querySelectorAll(s)],$$$=(s,r=document)=>[...r.querySelectorAll(s)];
const usd=n=>"$"+n,mt=x=>x.meta.replace(/·/g,"·");
$("#s1").textContent=X.length;$("#s2").textContent=CATS.length;$("#yr").textContent=new Date().getFullYear();
const hv=$("#hv");hv.poster=X[0].src;hv.src=VID.v1;hv.play().catch(()=>{});
const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");io.unobserve(e.target)}}),{threshold:.1});
const rv=r=>$$$(".rv",r).forEach(e=>io.observe(e));
/* nav */
const nv=$("#nv");addEventListener("scroll",()=>{nv.classList.toggle("s",scrollY>40);hv.style.transform=`translateY(${Math.min(scrollY*.18,160)}px)`},{passive:true});
$("#mb").onclick=()=>{const o=nv.classList.toggle("mo");$("#mb").setAttribute("aria-expanded",o)};
$("#nl").onclick=e=>{if(e.target.tagName==="A")nv.classList.remove("mo")};
/* gallery */
let flt="All",list=[];
$("#gf").innerHTML=["All",...CATS.filter(c=>IM.some(i=>i.c===c))].map(c=>`<button aria-pressed="${c==="All"}" data-c="${c}">${c}</button>`).join("");
function gal(){list=IM.filter(i=>flt==="All"||i.c===flt);
 $("#gm").innerHTML=list.map((x,n)=>`<button class="g rv" style="--d:${(n%5)*.08}s" data-i="${n}" aria-label="View ${x.t}"><img loading="lazy" src="${x.src}" alt="${x.t}"><span class="cp"><b>${x.t}</b><span>${x.c}</span></span></button>`).join("");rv($("#gm"))}
function setF(c){flt=c;$$("#gf button").forEach(b=>b.setAttribute("aria-pressed",b.dataset.c===c));$("#gm").style.opacity=0;setTimeout(()=>{gal();$("#gm").style.opacity=1},250)}
$("#gm").style.transition="opacity .25s";
$("#gf").onclick=e=>{const b=e.target.closest("button");if(b&&b.dataset.c!==flt)setF(b.dataset.c)};
gal();
/* lightbox */
let li=0;const ov=o=>{o.classList.add("o");o.setAttribute("aria-hidden","false");document.body.style.overflow="hidden"};
const cx=()=>{$$(".ov.o").forEach(o=>{o.classList.remove("o");o.setAttribute("aria-hidden","true")});document.body.style.overflow=""};
function show(n){li=(n+list.length)%list.length;const x=list[li],im=$("#li");im.style.opacity=0;setTimeout(()=>{im.src=x.src;im.alt=x.t;im.style.opacity=1},150);$("#lt").textContent=x.t;$("#lm").textContent=x.c+" · "+x.meta+" · "+usd(x.p);$("#la").textContent="Add to cart · "+usd(x.p);$("#la").onclick=()=>{add(x.id);cx()}}
$("#gm").onclick=e=>{const b=e.target.closest(".g");if(b){show(+b.dataset.i);ov($("#lbo"))}};
$("#pv").onclick=()=>show(li-1);$("#nx").onclick=()=>show(li+1);
addEventListener("keydown",e=>{if(e.key==="Escape")cx();if($("#lbo").classList.contains("o")){if(e.key==="ArrowLeft")show(li-1);if(e.key==="ArrowRight")show(li+1)}});
$$("[data-x]").forEach(b=>b.onclick=cx);
/* videos */
$("#vs").innerHTML=VD.map((x,n)=>`<article class="vc rv" style="--d:${n*.12}s"><div class="fr" data-v="${x.id}"><img loading="lazy" src="${x.src}" alt="${x.t} preview"><button class="pl" aria-label="Play ${x.t}"><span></span></button></div><div class="vm"><div><h3>${x.t}</h3><p>${x.d}</p><div class="mt" style="margin-top:10px">${x.meta}</div></div><button class="bu" data-b="${x.id}">${usd(x.p)} · Buy</button></div></article>`).join("");rv($("#vs"));
$("#vs").onclick=e=>{const p=e.target.closest(".pl");if(!p)return;const f=p.parentElement,v=document.createElement("video");v.controls=true;v.autoplay=true;v.playsInline=true;v.poster=f.querySelector("img").src;v.src=VID[f.dataset.v];$$("#vs video").forEach(o=>o.pause());f.innerHTML="";f.append(v)};
/* collections */
$("#cl").innerHTML=CATS.map((c,n)=>{const m=X.filter(x=>x.c===c);return`<a class="r rv" href="${m[0].type==="vid"?"#videos":"#gallery"}" data-c="${c}"><span class="n">0${n+1}</span><div><h3>${c}</h3><small>${CD[c]}</small></div><div class="th">${m.slice(0,3).map(x=>`<img loading="lazy" alt="" src="${x.src}">`).join("")}</div><span class="ct">${m.length} ${m.length>1?"items":"item"}</span></a>`}).join("");rv($("#cl"));
$("#cl").onclick=e=>{const a=e.target.closest("a");if(a&&a.getAttribute("href")==="#gallery")setF(a.dataset.c)};
/* market */
$("#mk").innerHTML=X.map((x,n)=>`<article class="pc rv" style="--d:${(n%3)*.08}s"><div class="pp"><img loading="lazy" src="${x.src}" alt="${x.t}"><span class="tag">${x.type==="vid"?"Video":x.c}</span></div><div class="pb"><h3>${x.t}</h3><p>${x.d}</p><div class="mt">${x.meta}</div><div class="pf"><span class="pr">${usd(x.p)}<small>USD</small></span><button class="bu" data-b="${x.id}">Add to cart</button></div></div></article>`).join("");rv($("#mk"));
/* cart */
let cart=[];try{cart=JSON.parse(localStorage.getItem("kc-cart")||"[]").filter(i=>X.some(x=>x.id===i))}catch(e){}
function add(id){if(!cart.includes(id))cart.push(id);upd();const b=$("#cb");b.animate([{transform:"scale(1)"},{transform:"scale(1.12)"},{transform:"scale(1)"}],{duration:420,easing:"ease-out"})}
document.addEventListener("click",e=>{const b=e.target.closest(".bu");if(!b)return;add(b.dataset.b);const o=b.textContent;b.classList.add("ok");b.textContent="Added ✓";setTimeout(()=>{b.classList.remove("ok");b.textContent=o},1400)});
function upd(){try{localStorage.setItem("kc-cart",JSON.stringify(cart))}catch(e){}
 const it=cart.map(id=>X.find(x=>x.id===id)),sum=it.reduce((a,x)=>a+x.p,0);$("#cn").textContent=it.length;$("#tt").textContent=usd(sum);
 $("#ls").innerHTML=it.length?it.map(x=>`<div class="li"><img alt="" src="${x.src}"><div>${x.t}<small>${x.type==="vid"?"Video":x.c}</small><button data-r="${x.id}">Remove</button></div><b>${usd(x.p)}</b></div>`).join(""):`<p class="nt">Your cart is empty. Add a piece from the marketplace.</p>`;
 const msg="Hello Kavishka, I would like to order:\n"+it.map(x=>`- ${x.t} (${usd(x.p)})`).join("\n")+`\nTotal: ${usd(sum)}`;
 $("#ow").href=`https://wa.me/${WA}?text=${encodeURIComponent(msg)}`;$("#oe").href=`mailto:${EM}?subject=${encodeURIComponent("Order request")}&body=${encodeURIComponent(msg)}`;
 $$("#ow,#oe").forEach(a=>a.style.display=it.length?"":"none")}
$("#ls").onclick=e=>{const r=e.target.dataset.r;if(r){cart=cart.filter(i=>i!==r);upd()}};
$("#cb").onclick=()=>ov($("#cvo"));upd();
/* contact */
$$("[data-send]").forEach(b=>b.onclick=()=>{const n=$("#fn").value.trim(),m=$("#fm").value.trim();if(!n||!m){$("#fe").textContent="Please add your name and a message.";return}$("#fe").textContent="";
 const t=`Hello Kavishka, I’m ${n}.\nInterest: ${$("#fi").value}\n\n${m}`;
 if(b.dataset.send==="wa")open(`https://wa.me/${WA}?text=${encodeURIComponent(t)}`,"_blank","noopener");else location.href=`mailto:${EM}?subject=${encodeURIComponent("Enquiry from "+n)}&body=${encodeURIComponent(t)}`});
