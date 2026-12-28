/* radio, MP3, suara ATC, flare */
(()=>{
const el=(h)=>{const d=document.createElement('div');d.innerHTML=h;const e=d.firstChild;document.body.appendChild(e);return e};
el('<style>#mb{width:48px;height:48px;flex:none;padding:0;border-radius:50%;border:1px solid #ffffff2e;background:#10233acc;color:#fff;font-size:24px;pointer-events:auto}#mp{position:fixed;left:8px;top:calc(env(safe-area-inset-top,0px) + 62px);z-index:41;width:250px;max-height:60%;overflow:auto;padding:10px;border-radius:12px;background:#0f2030f2;color:#fff;font:14px Barlow,sans-serif;display:flex;flex-direction:column;gap:7px}#mp[hidden]{display:none}#mp select,#mp input,#mp button{width:100%;box-sizing:border-box;font:inherit;user-select:text;-webkit-user-select:text}#mp button{padding:7px}#side #mb,#side #fl{display:flex;align-items:center;justify-content:center;width:48px;height:48px;min-height:48px;flex:none;padding:0;margin:0;border-radius:50%;border:1px solid #ffffff2e;background:#10233acc;color:#fff;pointer-events:auto}#side #fl.nyala{background:#ffb000;color:#14202b}#asap{display:flex;flex-direction:column;align-items:center;gap:5px;flex:none}#asap #fc{flex:none;width:30px;height:30px;padding:0;border:2px solid #fff;border-radius:50%;overflow:hidden;background:none;-webkit-appearance:none;appearance:none;pointer-events:auto}#fc::-webkit-color-swatch-wrapper{padding:0}#fc::-webkit-color-swatch{border:0;border-radius:50%}@media(orientation:landscape){#asap{flex-direction:row-reverse}}</style>');
const btn=el('<button id="mb" aria-label="Musik dan radio">♪</button>'),box=el('<div id="mp" hidden><label>Lagu MP3<input type="file" id="mf" accept="audio/*"></label><label>Radio Indonesia<select id="rl"><option value="">Memuat daftar…</option></select></label><label>Radio online (alamat stream)<input id="ru" type="url" placeholder="https://..."></label><button id="rp">Putar radio</button><button id="st">Jeda / lanjut</button><button id="atc">Suara ATC: mati</button><label>Warna asap<input type="color" id="fc" value="#ff5a1f"></label><button id="fl">Asap: mati</button><small id="ms"></small></div>'),au=new Audio(),q=s=>box.querySelector(s),msg=t=>q('#ms').textContent=t;
btn.onclick=()=>box.hidden=!box.hidden;box.onkeydown=box.onkeyup=e=>e.stopPropagation();
const play=()=>au.play().catch(()=>msg('Tidak bisa diputar di sini. Cek file atau alamatnya.'));
au.onerror=()=>msg('Tidak bisa diputar di sini. Cek file atau alamatnya.');
q('#mf').onchange=e=>{const f=e.target.files[0];if(f){au.src=URL.createObjectURL(f);msg(f.name);play()}};
q('#rp').onclick=()=>{if(q('#ru').value){au.src=q('#ru').value;msg('Menyambung radio…');play()}};au.onplaying=()=>msg('Sedang diputar');
q('#st').onclick=()=>au.paused?play():au.pause();
let atc=false,flare=false,was={air:false,auto:null};
const talk=t=>{if(atc&&window.speechSynthesis){const u=new SpeechSynthesisUtterance(t);u.lang='id-ID';u.rate=1.05;u.pitch=.8;speechSynthesis.cancel();speechSynthesis.speak(u)}};
q('#atc').onclick=e=>{atc=!atc;e.target.textContent='Suara ATC: '+(atc?'nyala':'mati');if(!window.speechSynthesis)msg('Peramban ini tidak mendukung suara ATC.');else talk('Menara Dawuhan, radio check, suara jelas.')};
q('#fl').onclick=e=>{flare=!flare;e.target.textContent='Asap: '+(flare?'nyala':'mati')};
setInterval(()=>{if(state!='fly'){was={air:false,auto:null};return}const c=planes[sel].cst,r=c?c.d.reg.split('').join(' '):'';
if(auto!==was.auto){if(auto=='to')talk(r+', menara Dawuhan, diizinkan lepas landas.');if(auto=='ld')talk(r+', diizinkan mendarat. Periksa roda.')}
if(air!==was.air)talk(r+(air?', sudah mengudara, selamat terbang.':', selamat datang, silakan keluar landasan.'));was={air,auto}},250);
/* tampilan menu radio: layar digital, equalizer, dan tombol putar besar */
(()=>{
const css=document.createElement('style');css.textContent=`
#mp{width:min(290px,calc(100vw - 16px));max-height:70%;padding:0 12px 12px;gap:10px;border:2px solid #ffb000;border-radius:20px;background:linear-gradient(170deg,#1b3552,#0b1726 70%);box-shadow:0 14px 34px #0009,0 0 18px #ffb00055}
#mp>*{flex:none}
#mp .hd{display:flex;align-items:center;justify-content:space-between;margin:0 -12px;padding:10px 14px;background:linear-gradient(90deg,#ffb000,#ff5a1f);color:#14202b;font:700 22px 'Barlow Condensed',sans-serif;letter-spacing:1px}
#mp .eq{display:flex;align-items:flex-end;gap:3px;height:22px}
#mp .eq i{width:4px;height:100%;border-radius:2px;background:#14202b;transform-origin:bottom;transform:scaleY(.25)}
#mp.on .eq i{animation:eq .7s ease-in-out infinite alternate}
#mp .eq i:nth-child(2n){animation-delay:-.45s}#mp .eq i:nth-child(3n){animation-delay:-.2s;animation-duration:.5s}
@keyframes eq{from{transform:scaleY(.2)}to{transform:scaleY(1)}}
@media(prefers-reduced-motion:reduce){#mp.on .eq i{animation:none;transform:scaleY(.7)}}
#mp .lcd{padding:10px 12px;border-radius:12px;background:#04140f;border:1px solid #2a6b55;box-shadow:inset 0 0 14px #000;color:#6dffb0;text-align:center}
#mp .lcd b{display:block;font:700 20px 'Barlow Condensed',sans-serif;text-shadow:0 0 8px #3dff9a99;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
#mp #ms{display:block;min-height:16px;font-size:12px;opacity:.8}
#mp #st{align-self:center;width:62px;height:62px;padding:0;border:3px solid #fff;border-radius:50%;background:linear-gradient(145deg,#ffd04d,#ff7a00);color:#14202b;font-size:24px;box-shadow:0 0 16px #ffb00088}
#mp label{display:flex;flex-direction:column;gap:5px;color:#ffc44d;font-weight:600;font-size:12px;letter-spacing:.5px;text-transform:uppercase}
#mp select,#mp input{padding:8px;border:1px solid #ffffff30;border-radius:10px;background:#081422;color:#fff;text-transform:none;font-size:13px}
#mp input::file-selector-button{margin-right:8px;padding:5px 10px;border:0;border-radius:8px;background:#ffb000;color:#14202b;font-weight:600}
#mp #rp,#mp #atc{padding:9px;border:1px solid #ffb000;border-radius:999px;background:#ffb00018;color:#fff;font-weight:600}
#mp #atc[aria-pressed=true]{background:#ffb000;color:#14202b}
#side #mb.on{background:linear-gradient(145deg,#ffd04d,#ff5a1f);color:#14202b}`;
document.head.appendChild(css);
const buat=h=>{const d=document.createElement('div');d.innerHTML=h;return d.firstChild};
const ms=q('#ms'),st=q('#st'),kepala=buat('<div class="hd">DAWUHAN FM<span class="eq" aria-hidden="true">'+'<i></i>'.repeat(9)+'</span></div>'),layar=buat('<div class="lcd"><b>Siap mengudara</b></div>'),nama=layar.firstChild;
layar.appendChild(ms);box.prepend(kepala,layar,st);
const tombol=()=>{const main=!au.paused;st.textContent=main?'❚❚':'▶';st.setAttribute('aria-label',main?'Jeda':'Putar');box.classList.toggle('on',main);btn.classList.toggle('on',main)};
for(const e of['playing','pause','ended','emptied','error'])au.addEventListener(e,tombol);tombol();
box.addEventListener('change',e=>{if(e.target.id=='rl'&&e.target.value)nama.textContent=e.target.selectedOptions[0].text;if(e.target.id=='mf'&&e.target.files[0])nama.textContent=e.target.files[0].name});
q('#rp').addEventListener('click',()=>{if(q('#ru').value)nama.textContent='Radio online'});
q('#atc').addEventListener('click',e=>e.target.setAttribute('aria-pressed',atc));
})();
/* asap lembut: sprite bergradasi, diisi rapat di sepanjang jalur */
const pc=document.createElement('canvas');pc.width=pc.height=64;const px=pc.getContext('2d'),gr=px.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(.45,'rgba(255,255,255,.4)');gr.addColorStop(1,'rgba(255,255,255,0)');px.fillStyle=gr;px.fillRect(0,0,64,64);
const ekor=()=>planes[sel].id=='jet'?8:3,lebar=()=>planes[sel].id=='jet'?1.4:.5,fc=q('#fc'),tex=new T.CanvasTexture(pc),bits=[];let last=0,prev=null;
const puff=(at,age)=>{const m=new T.Sprite(new T.SpriteMaterial({map:tex,color:fc.value,transparent:true,depthWrite:false,toneMapped:false,opacity:0,fog:false,rotation:Math.random()*6}));m.position.copy(at);m.userData={t:age,x:(Math.random()-.5)*1.2,y:Math.random()*.8-.2,z:(Math.random()-.5)*1.2};S.add(m);bits.push(m)};
(function tick(n){requestAnimationFrame(tick);const dt=Math.min(.05,(n-last)/1000||0);last=n;
if(flare&&state=='fly'&&air){const a=planes[sel].g;a.updateMatrixWorld(true);const now=a.localToWorld(V(0,1.2,-ekor()));if(!prev||prev.distanceTo(now)>60)prev=now.clone();const d=prev.distanceTo(now);if(d>=2.5){const k=Math.floor(d/2.5);for(let i=1;i<=k;i++){const at=prev.clone().lerp(now,i*2.5/d);for(const s of[-1,1])puff(V(at.x+Math.cos(hdg)*s*lebar(),at.y,at.z-Math.sin(hdg)*s*lebar()),dt*(1-i/k))}prev.lerp(now,k*2.5/d)}}else prev=null;
for(let i=bits.length-1;i>=0;i--){const m=bits[i],u=m.userData;u.t+=dt;m.position.x+=u.x*dt;m.position.y+=u.y*dt;m.position.z+=u.z*dt;const f=u.t/4;m.material.opacity=.6*Math.min(1,u.t*6)*Math.max(0,1-f);m.scale.setScalar(2.5+Math.sqrt(u.t)*5);if(f>=1||state!='fly'){S.remove(m);m.material.dispose();bits.splice(i,1)}}})(0);
/* daftar radio Indonesia dari direktori Radio Browser (perlu akses internet) */
const list=q('#rl');let loaded=false;
btn.addEventListener('click',async()=>{if(loaded)return;loaded=true;for(const h of['de1','de2','fi1'])try{const r=await fetch('https://'+h+'.api.radio-browser.info/json/stations/search?countrycode=ID&is_https=true&hidebroken=true&order=clickcount&reverse=true&limit=80');const a=await r.json();if(!a.length)continue;list.length=1;list.options[0].text='Pilih stasiun ('+a.length+')';for(const x of a)list.add(new Option(x.name.trim(),x.url_resolved||x.url));return}catch(e){}
loaded=false;list.options[0].text='Daftar tidak bisa dimuat di sini'});
list.onchange=()=>{if(list.value){q('#ru').value=list.value;q('#rp').click()}};
/* tombol musik ikut kolom kanan; tuas mengikuti nilai gas */
$('side').appendChild(btn);
(function follow(){requestAnimationFrame(follow);$('quad').style.setProperty('--g',$('t').value/100);if(state=='menu')box.hidden=true})();
/* ikon musik dan tombol asap terpisah */
const svg=d=>'<svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor" aria-hidden="true">'+d+'</svg>';
btn.innerHTML=svg('<path d="M12 3v10.55A4 4 0 1 0 14 17V7h5V3z"/>');
const fb=q('#fl');fb.innerHTML=svg('<circle cx="7" cy="14" r="4.5"/><circle cx="13" cy="11" r="5.5"/><circle cx="18" cy="15" r="3.5"/><rect x="7" y="14" width="11" height="4.5"/>');fb.setAttribute('aria-label','Asap flare');fb.setAttribute('aria-pressed','false');
fb.onclick=()=>{flare=!flare;fb.classList.toggle('nyala',flare);fb.setAttribute('aria-pressed',flare)};$('side').appendChild(fb);
/* warna asap: bulatan kecil di samping tombol asap */
const wrap=document.createElement('div');wrap.id='asap';fc.setAttribute('aria-label','Warna asap');fc.parentNode.remove();$('side').appendChild(wrap);wrap.append(fb,fc);
/* bayangan lembut di tanah, pengganti bayangan asli */
const bay=new T.Mesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:tex,color:0x000000,transparent:true,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-8}));bay.rotation.order='YXZ';bay.rotation.x=-Math.PI/2;S.add(bay);
(function teduh(){requestAnimationFrame(teduh);const a=planes[sel];bay.visible=!!a;if(!a)return;const q2=a.g.position,jet=a.id=='jet';bay.position.set(q2.x,a.id=='sea'&&!onLand(q2.x,q2.z)?-1.52:.08,q2.z);bay.rotation.y=a.g.rotation.y;bay.scale.set(jet?18:11,jet?24:9,1);bay.material.opacity=.45*Math.max(0,1-q2.y/60)})();
/* mendatar: tombol berbaris di kiri peta, menu paling kanan */
(function baris(){requestAnimationFrame(baris);const f=$('pfd').getBoundingClientRect();if(f.height){const m=$('msg').style;m.setProperty('--mt',(f.bottom+6)+'px');m.left=f.left+'px'}const r=$('map').getBoundingClientRect();if(!r.width)return;const st=$('side').style;st.setProperty('--ya',(r.top+(r.height-48)/2)+'px');st.setProperty('--ka',(innerWidth-r.left+8)+'px')})();
})();

/* suasana pagi, siang, sore, malam; lampu bandara dan lampu pesawat */
(()=>{
const W={pagi:{t:[1.04,.95,.93],a:[.09,.03,0],h:[0xffe4d0,0x4f5a3c,.75],s:[0xffbd85,1,400,110,-120],f:0xe6cbb8},
siang:{t:[1,1,1],a:[0,0,0],h:[0xdcefff,0x52603a,.9],s:[0xffe6bd,1.25,-200,300,-120],f:0xc3d6e4},
sore:{t:[1,.68,.5],a:[.14,.03,0],h:[0xffc79a,0x4a3a2c,.62],s:[0xff7a30,1.15,-420,70,-120],f:0xd58f66},
malam:{t:[.05,.08,.17],a:[0,0,.01],h:[0x5a6fa8,0x10131c,.3],s:[0x93abff,.16,-200,300,-120],f:0x0a1324}};
const m=sky.material,tint={value:new T.Vector3(1,1,1)},plus={value:new T.Vector3()},fs=m.fragmentShader,n=fs.lastIndexOf('}');
m.uniforms.tint=tint;m.uniforms.plus=plus;m.fragmentShader='uniform vec3 tint,plus;'+fs.slice(0,n)+'gl_FragColor.rgb=gl_FragColor.rgb*tint+plus;'+fs.slice(n);m.needsUpdate=true;
const hemi=S.children.find(o=>o.isHemisphereLight);
const dot=document.createElement('canvas');dot.width=dot.height=64;const d=dot.getContext('2d'),g=d.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#fff');g.addColorStop(.25,'#fff');g.addColorStop(1,'rgba(255,255,255,0)');d.fillStyle=g;d.fillRect(0,0,64,64);const tx=new T.CanvasTexture(dot);
/* lampu landasan di semua bandara */
const P={0xfff2c0:[],0x30ff60:[],0xff3030:[],0x3a78ff:[]},put=(c,x,z)=>P[c].push(x,.6,z);
for(const a of A){const z=a.z+RZ;for(let x=-340;x<=460;x+=25){for(const s of[-18,18])put(0xfff2c0,a.x+x,z+s);put(0x3a78ff,a.x+x,z+30)}
for(let k=-16;k<=16;k+=4){put(0x30ff60,a.x-342,z+k);put(0xff3030,a.x+462,z+k)}for(let x=-370;x>=-640;x-=30)put(0xfff2c0,a.x+x,z)}
for(const c of PAD)for(let i=0;i<16;i++)put(0x30ff60,c.x+Math.cos(i*Math.PI/8)*13,c.z+Math.sin(i*Math.PI/8)*13);
const lampu=new T.Group();for(const c in P){const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(P[c],3));const pts=new T.Points(geo,new T.PointsMaterial({color:+c,map:tx,size:5,transparent:true,depthWrite:false,fog:false,toneMapped:false}));pts.frustumCulled=false;lampu.add(pts)}S.add(lampu);
/* lampu pesawat: merah kiri, hijau kanan, beacon dan strobo berkedip */
function pasang(a){a.lvl.updateMatrixWorld(true);const inv=a.lvl.matrixWorld.clone().invert(),v=V(),pts=[];
/* baling-baling dan rotor tidak ikut dihitung, supaya lampu tidak melayang di ujung bilah */
const putar=o=>{for(;o&&o!==a.lvl;o=o.parent)if(/propeller|rotor|^engine/i.test(o.name))return true};
a.lvl.traverse(o=>{if(!o.isMesh||putar(o))return;const q=o.geometry.attributes.position,I=o.geometry.index;for(let k=0,n=I?I.count:q.count;k<n;k++){v.fromBufferAttribute(q,I?I.getX(k):k).applyMatrix4(o.matrixWorld).applyMatrix4(inv);pts.push(v.clone())}});
const mk=(c,at,s)=>{const sp=new T.Sprite(new T.SpriteMaterial({map:tx,color:c,transparent:true,depthWrite:false,fog:false,toneMapped:false}));sp.position.copy(at);sp.scale.setScalar(s);a.lvl.add(sp);return sp};
if(a.id=='heli2'){/* lampu tepat di rumah lampu bawaan model */const di=n=>{const k=[];a.lvl.traverse(o=>{if(o.isMesh&&o.material.name===n){const q=o.geometry.attributes.position;for(let i=0;i<q.count;i++)k.push(V().fromBufferAttribute(q,i).applyMatrix4(o.matrixWorld).applyMatrix4(inv))}});const g=f=>{const s=k.filter(f),t=V();s.forEach(x=>t.add(x));return s.length?t.divideScalar(s.length):null};return g};
const m=di('Lamp_Red'),h=di('Lamp_Green'),w=di('Lamp_White'),semua=()=>true,merah=m(semua)||V(.8,1.5,-4),hijau=h(semua)||V(-.8,1.5,-4),putih=w(semua)||V(0,1,-4);
return{tetap:[mk(0xff2020,merah,.4),mk(0x20ff50,hijau,.4)],beacon:mk(0xff2a1a,V(0,3.55,-.4),.7),strobo:[mk(0xffffff,putih,.9)]}}
if(a.id=='heli'){/* posisi pada badan helikopter, dalam koordinat model */
const di=(x,y,z)=>V(x,y,z).add(a.lvl.children[0].position),ki=di(1.82,2.63,-7.95),ka=di(-1.82,2.63,-7.95);
return{tetap:[mk(0xff2020,ki,.55),mk(0x20ff50,ka,.55)],beacon:mk(0xff2a1a,di(0,4.6,-8.75),.9),strobo:[mk(0xffffff,di(0,3.55,-9.42),1.2),mk(0xffffff,di(0,.68,-.6),1.2)]}}
let x0=1e9,x1=-1e9,z0=1e9,z1=-1e9;for(const q of pts){x0=Math.min(x0,q.x);x1=Math.max(x1,q.x);z0=Math.min(z0,q.z);z1=Math.max(z1,q.z)}
/* ujung sayap: titik tengah dari bagian terluar */
const ujung=f=>{const s=V(),g=pts.filter(f);for(const q of g)s.add(q);return s.divideScalar(g.length)},tepi=(x1-x0)*.006,kiri=ujung(q=>q.x>x1-tepi),kanan=ujung(q=>q.x<x0+tepi);
/* beacon di puncak sirip ekor */
let atas=null;for(const q of pts)if(q.z<z0+(z1-z0)*.3&&(!atas||q.y>atas.y))atas=q;
return{tetap:[mk(0xff2020,kiri,.8),mk(0x20ff50,kanan,.8)],beacon:mk(0xff2a1a,atas,1.1),strobo:[mk(0xffffff,kiri,1.7),mk(0xffffff,kanan,1.7)]}}
let nama='siang';try{nama=localStorage.getItem('suasana')||'siang'}catch(e){}if(!W[nama])nama='siang';
const pilih=[];
function set(k){nama=k;const w=W[k];tint.value.set(...w.t);plus.value.set(...w.a);hemi.color.setHex(w.h[0]);hemi.groundColor.setHex(w.h[1]);hemi.intensity=w.h[2];sun.color.setHex(w.s[0]);sun.intensity=w.s[1];sun.userData.arah=w.s.slice(2);S.fog.color.copy(C(w.f));lampu.visible=k=='malam';pilih.forEach(e=>e.value=k);try{localStorage.setItem('suasana',k)}catch(e){}}
for(const ref of[$('dur'),$('bnr')]){const e=document.createElement('select');e.className='waktu';e.setAttribute('aria-label','Suasana');for(const k in W)e.add(new Option('Suasana: '+k,k));e.onchange=()=>set(e.value);ref.after(e);pilih.push(e)}
set(nama);
(function kedip(t){requestAnimationFrame(kedip);const a=planes[sel];if(!a)return;if(!a.lampu)a.lampu=pasang(a);const on=nama=='malam',l=a.lampu;
l.tetap.forEach(s=>s.visible=on);l.beacon.visible=on&&t%1100<160;const f=t%1500;l.strobo.forEach(s=>s.visible=on&&(f<60||f>160&&f<220));
})(0);
})();

/* pemandangan prosedural: desa, perahu nelayan, balon udara, dan asap gunung. Semua dari kode, tanpa file tambahan. */
(()=>{
let benih=7;const acak=()=>(benih=(benih*16807)%2147483647)/2147483647,o=new T.Object3D(),warna=new T.Color();
const darat=()=>[-33000+acak()*46000,-8000+acak()*19000],dekatBandara=(x,z,r)=>A.some(a=>Math.abs(x-a.x)<1400+r&&Math.abs(z-a.z)<600+r);
const kumpul=(geo,n,bahan)=>{const m=new T.InstancedMesh(geo,bahan||new T.MeshLambertMaterial(),n);m.instanceColor=new T.InstancedBufferAttribute(new Float32Array(n*3),3);m.frustumCulled=false;m.count=0;S.add(m);return m};
const taruh=(m,x,y,z,sx,sy,sz,ry,c)=>{o.position.set(x,y,z);o.scale.set(sx,sy,sz);o.rotation.set(0,ry,0);o.updateMatrix();m.setMatrixAt(m.count,o.matrix);m.setColorAt(m.count++,warna.set(c).convertSRGBToLinear())};
const pilih=l=>l[Math.floor(acak()*l.length)];

/* desa: rumah beratap limas dan sebuah masjid kecil berkubah hijau */
const dinding=kumpul(new T.BoxGeometry(1,1,1),700),atap=kumpul(new T.ConeGeometry(.75,1,4).rotateY(Math.PI/4),700),kubah=kumpul(new T.SphereGeometry(1,10,6,0,Math.PI*2,0,Math.PI/2),50);
for(let k=0,desa=0;k<900&&desa<45;k++){const[x,z]=darat();if(!onLand(x,z)||ground(x,z)>2||dekatBandara(x,z,200))continue;desa++;
for(let i=0;i<14;i++){const px=x+(i%5-2)*24+acak()*8,pz=z+(Math.floor(i/5)-1)*30+acak()*8;if(!onLand(px,pz))continue;
const masjid=i==7,l=masjid?16:8+acak()*4,d=masjid?16:7+acak()*3,t=masjid?7:4+acak()*1.5,ry=acak()*.2;taruh(dinding,px,t/2,pz,l,t,d,ry,masjid?'#f4f1e8':pilih(['#efe6d2','#e8d3b0','#d9e4ea','#f2efe9']));
if(masjid)taruh(kubah,px,t,pz,6,6,6,0,'#2f8f6b');else taruh(atap,px,t+1.6,pz,l,3.2,d,ry,pilih(['#b5502f','#c4643a','#8e3f2b','#7a8490']))}}

/* perahu nelayan berlayar warna-warni di laut */
const lambung=kumpul(new T.CylinderGeometry(1,.55,1,6),140),layar=kumpul(new T.ConeGeometry(1,1,3),140);
for(let k=0;k<3000&&lambung.count<140;k++){const[x,z]=darat();if(Math.abs(x)<800&&z>-1100||[[0,0],[150,0],[-150,0],[0,150],[0,-150]].some(([a,b])=>onLand(x+a,z+b)))continue;const ry=acak()*6.28;
taruh(lambung,x,.9,z,3,1.8,9,ry,pilih(['#8a4b2a','#1f5f8b','#b03a2e']));taruh(layar,x,7,z,4,10,.4,ry,pilih(['#ffffff','#ffd166','#ef476f','#06d6a0']))}

/* balon udara yang hanyut pelan */
const balon=[],linier=h=>new T.Color(h).convertSRGBToLinear(),lambert=(c,o)=>new T.MeshLambertMaterial(Object.assign({color:linier(c)},o));
/* profil tetes air, dari mulut (bawah) ke puncak */
const profil=[[3.2,-13],[5.4,-10],[8.4,-6],[10.8,-1.5],[11.8,3],[11.4,7],[9.6,10.5],[6.6,13],[3.2,14.6],[0,15]].map(([r,y])=>new T.Vector2(r,y)),GORE=16;
const tali=(g,a,b)=>{const d=b.clone().sub(a),m=new T.Mesh(new T.CylinderGeometry(.09,.09,d.length(),4),lambert('#3b2a1c'));m.position.copy(a).addScaledVector(d,.5);m.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),d.normalize());g.add(m)};
for(let i=0;i<9;i++){const g=new T.Group(),[c1,c2]=pilih([['#e63946','#ffd166'],['#1d70d6','#f4f1e8'],['#7b2cbf','#ff9f1c'],['#0f9d8a','#f4f1e8'],['#f3722c','#8d1f2f']]);
const geo=new T.LatheGeometry(profil,GORE*2).toNonIndexed(),P=geo.attributes.position,W1=linier(c1),W2=linier(c2),sabuk=linier('#fff3d6'),cat=[];
for(let k=0;k<P.count;k+=3){const x=(P.getX(k)+P.getX(k+1)+P.getX(k+2))/3,z=(P.getZ(k)+P.getZ(k+1)+P.getZ(k+2))/3,y=(P.getY(k)+P.getY(k+1)+P.getY(k+2))/3,irisan=Math.floor((Math.atan2(x,z)/(Math.PI*2)+1)*GORE)%2,w=y>-2&&y<2?sabuk:irisan?W1:W2;for(let j=0;j<3;j++)cat.push(w.r,w.g,w.b)}
geo.setAttribute('color',new T.Float32BufferAttribute(cat,3));
g.add(new T.Mesh(geo,new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide,emissive:0x111111})));
const cincin=new T.Mesh(new T.TorusGeometry(3.2,.3,6,24),lambert(c1));cincin.rotation.x=Math.PI/2;cincin.position.y=-13;g.add(cincin);
const keranjang=new T.Mesh(new T.CylinderGeometry(2,1.6,2.6,4).rotateY(Math.PI/4),lambert('#8a5a2b'));keranjang.position.y=-19.5;
const bibir=new T.Mesh(new T.BoxGeometry(3.1,.4,3.1),lambert('#4f3117'));bibir.position.y=-18.1;g.add(keranjang,bibir);
for(const[sx,sz]of[[1,1],[1,-1],[-1,1],[-1,-1]])tali(g,new T.Vector3(sx*2.26,-13,sz*2.26),new T.Vector3(sx*1.4,-18,sz*1.4));
const api=new T.Mesh(new T.ConeGeometry(.8,2.6,8),new T.MeshBasicMaterial({color:0xffa52e}));api.position.y=-14.6;g.add(api);
const a=A[i%A.length];g.position.set(a.x+(acak()-.5)*3000,170+acak()*160,a.z+(acak()<.5?-1:1)*(500+acak()*900));S.add(g);balon.push(g)}

/* asap dari kawah Semeru dan Bromo */
const kepul=document.createElement('canvas');kepul.width=kepul.height=64;const q=kepul.getContext('2d'),r=q.createRadialGradient(32,32,2,32,32,31);r.addColorStop(0,'#ffffffcc');r.addColorStop(1,'#ffffff00');q.fillStyle=r;q.fillRect(0,0,64,64);
const peta=new T.CanvasTexture(kepul),asap=[];for(const[n,warna,besar]of[['Semeru',0xb9bcc2,1],['Bromo',0xf2f2f2,.75]]){const g=PEAK.find(v=>v.n==n);for(let i=0;i<12;i++){const s=new T.Sprite(new T.SpriteMaterial({map:peta,color:warna,transparent:true,depthWrite:false}));S.add(s);asap.push({s,g,i,besar})}}
(function hidup(t){requestAnimationFrame(hidup);const d=t/1000||0;
balon.forEach((g,i)=>{const u=g.userData;if(u.x===undefined){u.x=g.position.x;u.y=g.position.y}g.position.x=u.x+Math.sin(d*.02+i)*220;g.position.y=u.y+Math.sin(d*.25+i*2)*6});
asap.forEach(({s,g,i,besar})=>{const f=(d*.035+i/12)%1;s.position.set(g.x+f*f*260*besar,g.h-15+f*240*besar,g.z+Math.sin(i*2.4)*f*50);s.scale.setScalar((30+f*150)*besar);s.material.opacity=.85*(1-f)})})(0);
dinding.getMatrixAt(7,o.matrix);window.pemandangan={desa:new T.Vector3().setFromMatrixPosition(o.matrix),rumah:dinding.count,perahu:lambung.count};
})();

/* medan lebih detail: hutan dan batu di lereng, sungai berkelok */
(()=>{
let benih=91;const acak=()=>(benih=(benih*16807)%2147483647)/2147483647,warna=c=>new T.Color(c).convertSRGBToLinear();
const bukit=S.children.filter(m=>m.isMesh&&m.geometry.type=='CylinderGeometry'&&m.geometry.attributes.color);
const gunung=bukit.slice(0,PEAK.length);

/* titik acak tepat di permukaan lereng, pada bagian tinggi antara f0 dan f1 */
const v=[new T.Vector3(),new T.Vector3(),new T.Vector3()],diLereng=(m,f0,f1)=>{const g=m.geometry,P=g.attributes.position,I=g.index,h=(m.position.y+1)*2;
for(let n=0;n<40;n++){const t=Math.floor(acak()*I.count/3)*3;v.forEach((q,k)=>q.fromBufferAttribute(P,I.getX(t+k)));let a=acak(),b=acak();if(a+b>1){a=1-a;b=1-b}
const p=v[0].clone().addScaledVector(v[1].clone().sub(v[0]),a).addScaledVector(v[2].clone().sub(v[0]),b),f=p.y/h+.5;if(f>f0&&f<f1)return p.add(m.position)}return null};
const o=new T.Object3D(),tanam=(geo,bahan,jumlah,daftar,f0,f1,kecilnya,besarnya,angkat)=>{const im=new T.InstancedMesh(geo,bahan,jumlah);let n=0;
for(let i=0;i<jumlah;i++){const p=diLereng(daftar[i%daftar.length],f0,f1);if(!p)continue;const s=kecilnya+acak()*(besarnya-kecilnya);o.position.set(p.x,p.y+angkat*s,p.z);o.scale.setScalar(s);o.rotation.set(0,acak()*6.3,0);o.updateMatrix();im.setMatrixAt(n++,o.matrix)}
im.count=n;im.frustumCulled=false;S.add(im);return n};
tanam(new T.ConeGeometry(4,11,5),new T.MeshLambertMaterial({color:warna('#2c5e2e')}),2600,gunung,.04,.48,1.4,2.8,4.5);
tanam(new T.TetrahedronGeometry(5),new T.MeshLambertMaterial({color:warna('#6f665c'),flatShading:true}),700,gunung,.6,.93,.5,1.6,1);

/* sungai: dari kaki gunung berkelok sampai laut, menghindari bandara */
const air=new T.MeshLambertMaterial({color:warna('#3f97bd'),side:T.DoubleSide});let sungai=0;
for(const g of PEAK){for(const utara of[-1,1]){if(sungai>=9)break;let x=g.x+(acak()-.5)*g.r,z=g.z+utara*g.r*1.45,laut=false;const jalur=[[x,z]];
for(let i=0;i<220;i++){x+=Math.sin(i*.33+g.x)*75+(acak()-.5)*30;z+=utara*100;if(clear(x,z,120))break;jalur.push([x,z]);if(!onLand(x,z)){laut=true;break}}
if(!laut||jalur.length<8)continue;sungai++;const pos=[],idx=[];jalur.forEach(([px,pz],i)=>{const[ax,az]=jalur[Math.max(i-1,0)],[bx,bz]=jalur[Math.min(i+1,jalur.length-1)],l=Math.hypot(bx-ax,bz-az)||1,w=8+22*i/jalur.length,nx=-(bz-az)/l*w,nz=(bx-ax)/l*w;
pos.push(px+nx,.8,pz+nz,px-nx,.8,pz-nz);if(i){const k=i*2;idx.push(k-2,k-1,k,k-1,k+1,k)}});
const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setIndex(idx);geo.computeVertexNormals();S.add(new T.Mesh(geo,air))}}
window.medan={bukit:bukit.length,sungai};
})();

/* bangunan kota: rumah diberi atap, pintu, dan jendela; gedung tinggi diberi deretan jendela */
(()=>{
let benih=33;const acak=()=>(benih=(benih*16807)%2147483647)/2147483647,warna=c=>new T.Color(c).convertSRGBToLinear();
const tekstur=gambar=>{const c=document.createElement('canvas');c.width=c.height=64;const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,64,64);gambar(x);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=4;return new T.MeshLambertMaterial({map:t})};
const polos=new T.MeshLambertMaterial(),sisi=m=>[m,m,polos,polos,m,m];
const mukaRumah=sisi(tekstur(x=>{x.fillStyle='#3d5a73';for(const px of[7,44]){x.fillRect(px,22,13,16)}x.fillStyle='#7a4a2b';x.fillRect(27,32,11,32);x.fillStyle='#b9b2a4';x.fillRect(0,59,27,5);x.fillRect(38,59,26,5)}));
const mukaGedung=sisi(tekstur(x=>{x.fillStyle='#34546e';for(let b=4;b<60;b+=10)for(let k=5;k<60;k+=12)x.fillRect(k,b,7,6)}));
const kota=S.children.filter(m=>{if(!m.isInstancedMesh||m.geometry.type!='BoxGeometry')return false;m.geometry.computeBoundingBox();return m.geometry.boundingBox.min.y>-.01});
const jumlah=kota.reduce((n,m)=>n+m.count,0),atap=new T.InstancedMesh(new T.ConeGeometry(.75,1,4).rotateY(Math.PI/4),new T.MeshLambertMaterial({flatShading:true}),jumlah),gedung=new T.InstancedMesh(kota[0].geometry,mukaGedung,jumlah);
const M4=new T.Matrix4(),o=new T.Object3D(),p=new T.Vector3(),q=new T.Quaternion(),s=new T.Vector3(),pilih=l=>warna(l[Math.floor(acak()*l.length)]);let na=0,ng=0;
for(const m of kota){let nr=0;for(let i=0;i<m.count;i++){m.getMatrixAt(i,M4);M4.decompose(p,q,s);
if(s.y>=18){gedung.setMatrixAt(ng,M4);gedung.setColorAt(ng++,pilih(['#e8e4da','#cfdbe4','#e9d5bd','#d5ded2']));continue}
m.setMatrixAt(nr,M4);m.setColorAt(nr++,pilih(['#f4efe2','#f0dcc0','#dfe9ee','#f3e3e0','#e6edd8']));
const t=Math.min(6,s.x*.28);o.position.set(p.x,s.y+t/2,p.z);o.scale.set(s.x*1.08,t,s.z*1.08);o.updateMatrix();atap.setMatrixAt(na,o.matrix);atap.setColorAt(na++,pilih(['#b5502f','#c4643a','#9a442e','#6f7d8a','#a85a32']))}
m.count=nr;m.material=mukaRumah;m.instanceMatrix.needsUpdate=true;if(m.instanceColor)m.instanceColor.needsUpdate=true}
atap.count=na;gedung.count=ng;for(const m of[atap,gedung]){m.frustumCulled=false;S.add(m)}
/* rumah desa memakai muka yang sama */
const desa=S.children.find(m=>m.isInstancedMesh&&m.geometry.type=='BoxGeometry'&&!kota.includes(m)&&m!==gedung&&m.count>300);if(desa)desa.material=mukaRumah;
window.bangunan={rumah:na,gedung:ng,desa:!!desa};
})();

/* pangkalan seaplane Dawuhan: dermaga kayu, pelampung pembatas jalur air, dan papan nama */
(()=>{const bahan=c=>new T.MeshLambertMaterial({color:new T.Color(c).convertSRGBToLinear()}),kotak=(l,t,d,c,x,y,z)=>{const m=new T.Mesh(new T.BoxGeometry(l,t,d),bahan(c));m.position.set(x,y,z);S.add(m);return m};
let tepi=-200;while(tepi>-900&&onLand(-340,tepi))tepi-=10;const ujung=WZ+46,pj=tepi+30-ujung;
kotak(6,.8,pj,'#9a6b3f',-340,-.7,ujung+pj/2);kotak(34,.8,9,'#9a6b3f',-326,-.7,ujung);for(let z=ujung;z<tepi;z+=24)for(const s of[-3,3])kotak(.8,3,.8,'#5e4026',-340+s,-1,z);
kotak(12,5,8,'#f4efe2',-352,2.2,tepi+22);kotak(13.5,1,9.5,'#b5502f',-352,5.2,tepi+22);
const bola=new T.SphereGeometry(1.5,8,6),oranye=bahan('#ff6a00'),hijau=bahan('#18a558');for(let x=-380;x<=420;x+=80)for(const s of[-28,28]){if(s>0&&x<-280)continue;const m=new T.Mesh(bola,s<0?oranye:hijau);m.position.set(x,-.8,WZ+s);S.add(m)}
const c=document.createElement('canvas');c.width=512;c.height=96;const k=c.getContext('2d');k.fillStyle='#0b1726';k.fillRect(0,0,512,96);k.fillStyle='#ffd166';k.font='700 46px sans-serif';k.textAlign='center';k.textBaseline='middle';k.fillText('SEAPLANE DAWUHAN',256,50);
const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(c)}));sp.scale.set(44,8.2,1);sp.position.set(-352,12,tepi+22);S.add(sp)})();
