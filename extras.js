/* radio, MP3, lirik, suara ATC, flare */
(()=>{
const el=(h)=>{const d=document.createElement('div');d.innerHTML=h;const e=d.firstChild;document.body.appendChild(e);return e};
el('<style>#mb{width:48px;height:48px;flex:none;padding:0;border-radius:50%;border:1px solid #ffffff2e;background:#10233acc;color:#fff;font-size:24px;pointer-events:auto}#mp{position:fixed;left:8px;top:calc(env(safe-area-inset-top,0px) + 62px);z-index:41;width:250px;max-height:60%;overflow:auto;padding:10px;border-radius:12px;background:#0f2030f2;color:#fff;font:14px Barlow,sans-serif;display:flex;flex-direction:column;gap:7px}#mp[hidden],#ly:empty{display:none}#mp select,#mp input,#mp textarea,#mp button{width:100%;box-sizing:border-box;font:inherit;user-select:text;-webkit-user-select:text}#mp button{padding:7px}#ly{position:fixed;right:8px;bottom:190px;z-index:30;width:45%;max-height:26%;overflow:hidden;padding:8px;border-radius:10px;background:#0f2030b0;color:#fff;font:600 14px Barlow,sans-serif;text-align:right;white-space:pre-line;pointer-events:none}#side #mb,#side #fl{display:flex;align-items:center;justify-content:center;width:48px;height:48px;min-height:48px;flex:none;padding:0;margin:0;border-radius:50%;border:1px solid #ffffff2e;background:#10233acc;color:#fff;pointer-events:auto}#side #fl.nyala{background:#ffb000;color:#14202b}#asap{display:flex;flex-direction:column;align-items:center;gap:5px;flex:none}#asap #fc{flex:none;width:30px;height:30px;padding:0;border:2px solid #fff;border-radius:50%;overflow:hidden;background:none;-webkit-appearance:none;appearance:none;pointer-events:auto}#fc::-webkit-color-swatch-wrapper{padding:0}#fc::-webkit-color-swatch{border:0;border-radius:50%}@media(orientation:landscape){#asap{flex-direction:row-reverse}}</style>');
const btn=el('<button id="mb" aria-label="Musik dan radio">♪</button>'),box=el('<div id="mp" hidden><label>Lagu MP3<input type="file" id="mf" accept="audio/*"></label><label>Radio Indonesia<select id="rl"><option value="">Memuat daftar…</option></select></label><label>Radio online (alamat stream)<input id="ru" type="url" placeholder="https://..."></label><button id="rp">Putar radio</button><button id="st">Jeda / lanjut</button><label>Lirik (tempel teks atau LRC)<textarea id="lt" rows="3"></textarea></label><button id="atc">Suara ATC: mati</button><label>Warna asap<input type="color" id="fc" value="#ff5a1f"></label><button id="fl">Asap: mati</button><small id="ms"></small></div>'),ly=el('<div id="ly"></div>'),au=new Audio(),q=s=>box.querySelector(s),msg=t=>q('#ms').textContent=t;
btn.onclick=()=>box.hidden=!box.hidden;box.onkeydown=box.onkeyup=e=>e.stopPropagation();
const play=()=>au.play().catch(()=>msg('Tidak bisa diputar di sini. Cek file atau alamatnya.'));
au.onerror=()=>msg('Tidak bisa diputar di sini. Cek file atau alamatnya.');
q('#mf').onchange=e=>{const f=e.target.files[0];if(f){au.src=URL.createObjectURL(f);msg(f.name);play()}};
q('#rp').onclick=()=>{if(q('#ru').value){au.src=q('#ru').value;msg('Menyambung radio…');play()}};au.onplaying=()=>msg('Sedang diputar');
q('#st').onclick=()=>au.paused?play():au.pause();
function lyrics(){const lines=q('#lt').value.split('\n'),t=au.currentTime,timed=[];for(const l of lines){const m=l.match(/^\[(\d+):(\d+(?:\.\d+)?)\](.*)/);if(m)timed.push([+m[1]*60+ +m[2],m[3].trim()])}
let show;if(timed.length){let i=-1;while(i+1<timed.length&&timed[i+1][0]<=t)i++;show=timed.slice(Math.max(0,i),i+3).map(x=>x[1])}else{const i=au.duration>0&&isFinite(au.duration)?Math.floor(t/au.duration*lines.length):0;show=lines.slice(i,i+5)}
const s=show.join('\n').trim();if(ly.textContent!==s)ly.textContent=s}
let atc=false,flare=false,was={air:false,auto:null};
const talk=t=>{if(atc&&window.speechSynthesis){const u=new SpeechSynthesisUtterance(t);u.lang='id-ID';u.rate=1.05;u.pitch=.8;speechSynthesis.cancel();speechSynthesis.speak(u)}};
q('#atc').onclick=e=>{atc=!atc;e.target.textContent='Suara ATC: '+(atc?'nyala':'mati');if(!window.speechSynthesis)msg('Peramban ini tidak mendukung suara ATC.');else talk('Menara Dawuhan, radio check, suara jelas.')};
q('#fl').onclick=e=>{flare=!flare;e.target.textContent='Asap: '+(flare?'nyala':'mati')};
setInterval(()=>{lyrics();if(state!='fly'){was={air:false,auto:null};return}const c=planes[sel].cst,r=c?c.d.reg.split('').join(' '):'';
if(auto!==was.auto){if(auto=='to')talk(r+', menara Dawuhan, diizinkan lepas landas.');if(auto=='ld')talk(r+', diizinkan mendarat. Periksa roda.')}
if(air!==was.air)talk(r+(air?', sudah mengudara, selamat terbang.':', selamat datang, silakan keluar landasan.'));was={air,auto}},250);
/* asap lembut: sprite bergradasi, diisi rapat di sepanjang jalur */
const pc=document.createElement('canvas');pc.width=pc.height=64;const px=pc.getContext('2d'),gr=px.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,.9)');gr.addColorStop(.45,'rgba(255,255,255,.4)');gr.addColorStop(1,'rgba(255,255,255,0)');px.fillStyle=gr;px.fillRect(0,0,64,64);
const ekor=()=>planes[sel].id=='jet'?8:3,lebar=()=>planes[sel].id=='jet'?1.4:.5,fc=q('#fc'),tex=new T.CanvasTexture(pc),bits=[];let last=0,prev=null;
const puff=(at,age)=>{const m=new T.Sprite(new T.SpriteMaterial({map:tex,color:fc.value,transparent:true,depthWrite:false,toneMapped:false,opacity:0,rotation:Math.random()*6}));m.position.copy(at);m.userData={t:age,x:(Math.random()-.5)*1.2,y:Math.random()*.8-.2,z:(Math.random()-.5)*1.2};S.add(m);bits.push(m)};
(function tick(n){requestAnimationFrame(tick);const dt=Math.min(.05,(n-last)/1000||0);last=n;
if(flare&&state=='fly'&&air){const now=V(p.x-Math.sin(hdg)*ekor(),p.y+1.2,p.z-Math.cos(hdg)*ekor());if(!prev||prev.distanceTo(now)>60)prev=now.clone();const d=prev.distanceTo(now);if(d>=2.5){const k=Math.floor(d/2.5);for(let i=1;i<=k;i++){const at=prev.clone().lerp(now,i*2.5/d);for(const s of[-1,1])puff(V(at.x+Math.cos(hdg)*s*lebar(),at.y,at.z-Math.sin(hdg)*s*lebar()),dt*(1-i/k))}prev.lerp(now,k*2.5/d)}}else prev=null;
for(let i=bits.length-1;i>=0;i--){const m=bits[i],u=m.userData;u.t+=dt;m.position.x+=u.x*dt;m.position.y+=u.y*dt;m.position.z+=u.z*dt;const f=u.t/3;m.material.opacity=.32*Math.min(1,u.t*6)*Math.max(0,1-f);m.scale.setScalar(2.5+Math.sqrt(u.t)*5);if(f>=1||state!='fly'){S.remove(m);m.material.dispose();bits.splice(i,1)}}})(0);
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
(function teduh(){requestAnimationFrame(teduh);const a=planes[sel];bay.visible=!!a;if(!a)return;const q2=a.g.position,jet=a.id=='jet';bay.position.set(q2.x,.08,q2.z);bay.rotation.y=a.g.rotation.y;bay.scale.set(jet?18:11,jet?24:9,1);bay.material.opacity=.45*Math.max(0,1-q2.y/60)})();
/* mendatar: tombol berbaris di kiri peta, menu paling kanan */
(function baris(){requestAnimationFrame(baris);const r=$('map').getBoundingClientRect();if(!r.width)return;const st=$('side').style;st.setProperty('--ya',(r.top+(r.height-48)/2)+'px');st.setProperty('--ka',(innerWidth-r.left+8)+'px')})();
})();
