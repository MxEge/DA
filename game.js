const $=i=>document.getElementById(i),T=THREE,C=h=>new T.Color(h).convertSRGBToLinear(),V=(x,y,z)=>new T.Vector3(x,y,z),clamp=T.MathUtils.clamp;
window.createImageBitmap=undefined;
const R=new T.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;document.body.prepend(R.domElement);
const S=new T.Scene();S.fog=new T.Fog(C(0xb9d6ee),500,3800);
const cam=new T.PerspectiveCamera(60,1,1,6000);
function size(){R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',size);size();
S.add(new T.HemisphereLight(0xdcefff,0x52603a,.9));const sun=new T.DirectionalLight(0xfff0d8,1.1);sun.position.set(-200,300,-120);S.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;Object.assign(sun.shadow.camera,{left:-90,right:90,top:90,bottom:-90,near:10,far:700});
const sky=new T.Mesh(new T.SphereGeometry(5000,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 d;void main(){float h=max(d.y,0.);vec3 c=mix(vec3(.73,.84,.93),vec3(.16,.42,.78),pow(h,.55));float s=max(dot(d,normalize(vec3(-2.,3.,-1.2))),0.);c+=vec3(1.,.9,.7)*(pow(s,800.)+pow(s,12.)*.22);gl_FragColor=vec4(c,1.);}'}));S.add(sky);
function noise(c,rx,ry){const e=document.createElement('canvas');e.width=e.height=256;const g=e.getContext('2d');g.fillStyle=c;g.fillRect(0,0,256,256);for(let i=0;i<9000;i++){g.fillStyle=`rgba(${i%2?'255,255,220':'0,20,0'},${Math.random()*.13})`;const r=i%90?2:18;g.fillRect(Math.random()*256,Math.random()*256,r,r)}const t=new T.CanvasTexture(e);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t}
const M=(c,o)=>new T.MeshLambertMaterial(Object.assign({color:C(c),flatShading:true},o));
function add(g,m,x,y,z,ry){const o=new T.Mesh(g,m);o.position.set(x,y,z);if(ry)o.rotation.y=ry;S.add(o);return o}
const flat=(w,d,c,x,y,z,map)=>{const o=add(new T.PlaneGeometry(w,d),M(map?0xffffff:c,{map:map||null,polygonOffset:y>-.1,polygonOffsetFactor:0,polygonOffsetUnits:-4}),x,y,z);o.rotation.x=-Math.PI/2;o.receiveShadow=true;return o};
flat(30000,30000,0,0,-.4,0,noise('#668a45',225,225));
/* bandara */
const A=[{x:0,z:0,n:'Dawuhan'},{x:0,z:-3600,n:'Juanda',s:'JUANDA SURABAYA'},{x:-500,z:3000,n:'Malang',s:'ABDULRACHMAN SALEH MALANG'},{x:-4200,z:600,n:'Kediri',s:'DHOHO KEDIRI'},{x:3800,z:2400,n:'Jember',s:'NOTOHADINEGORO JEMBER'},{x:6600,z:3400,n:'Banyuwangi',s:'BANYUWANGI'}];let dest=1;
const clear=(x,z,r)=>A.some(a=>x-a.x>-2200-r&&x-a.x<1400+r&&Math.abs(z-RZ-a.z)<r+80);
/* landasan */
const n0=S.children.length;
const RZ=-110;flat(800,34,0,60,0,RZ,noise('#474d53',24,1));
for(const[x,t,r]of[[-295,'09',-1],[415,'27',1]]){const e=document.createElement('canvas');e.width=e.height=128;const g=e.getContext('2d');g.fillStyle='#fff';g.font='bold 80px sans-serif';g.textAlign='center';g.fillText(t,64,92);const o=flat(16,16,0,x,.014,RZ,new T.CanvasTexture(e));o.material.transparent=true;o.rotation.z=r*Math.PI/2}for(let x=-320;x<=440;x+=30)flat(14,1,0xffffff,x,.012,RZ);
for(const x of[-325,445])for(let i=-6;i<=6;i+=2)flat(22,1.6,0xffffff,x,.012,RZ+i*2.2);
/* taxiway sejajar, dua penghubung ke landasan, dan jalur ke parkir */
const pave=(x1,x2,z1,z2)=>flat(x2-x1,z2-z1,0,(x1+x2)/2,-.004,(z1+z2)/2,noise('#474d53',(x2-x1)/33,(z2-z1)/34));
pave(-329,109,-85,-67);pave(-329,-311,-93,-85);pave(91,109,-93,-85);pave(-85,85,-67,-59);
const line=(x1,z1,x2,z2,w=.5)=>{const o=flat(w,Math.hypot(x2-x1,z2-z1)+.2,0xffc21a,(x1+x2)/2,.012,(z1+z2)/2);o.rotation.z=Math.atan2(x2-x1,z2-z1)};
const bend=(x0,z0,cx,cz,x1,z1)=>{let ax=x0,az=z0;for(let i=1;i<=14;i++){const u=i/14,a=(1-u)*(1-u),b=2*u*(1-u),c=u*u,x=a*x0+b*cx+c*x1,z=a*z0+b*cz+c*z1;line(ax,az,x,z);ax=x;az=z}};
line(-308,-76,88,-76);
for(const[x,d]of[[-320,1],[100,-1]]){const e=x+12*d;bend(e,-76,x,-76,x,-88);line(x,-88,x,-98);bend(x,-98,x,-110,e,-110);
/* garis tunggu sebelum masuk landasan */
for(const z of[-89,-90.4])line(x-8,z,x+8,z,.4)}
line(60,-6,60,-64);bend(60,-64,60,-76,48,-76);bend(60,-64,60,-76,72,-76);
line(56,-6,64,-6);for(const x of[52.5,67.5])line(x,-17,x,3);line(52.5,3,67.5,3);
/* jalur untuk pesawat terparkir: jet lebar, jet sedang, jet regional */
const gate=(x,z)=>{bend(x,-64,x,-76,x-12,-76);bend(x,-64,x,-76,x+12,-76);if(z!==null)line(x-4,z,x+4,z)};
line(-42,14,-42,-64);gate(-42,14);
line(12,14,12,-22);bend(12,-22,12,-30,7,-33);bend(7,-33,2,-36,2,-44);line(2,-44,2,-64);gate(2,null);line(8,14,16,14);
line(22,-47,10,-47);bend(10,-47,2,-47,2,-55);line(22,-51,22,-43);
const base=S.children.slice(n0),apg=A.map((a,i)=>{const g=new T.Group();g.position.set(a.x,0,a.z);base.forEach(o=>g.add(i?o.clone():o));S.add(g);return g});
let seed=7;const rnd=()=>(seed=seed*16807%2147483647)/2147483647;
const hills=[];for(let i=0;i<260;i++){const h=80+rnd()*340,r=h*(1+rnd()),x=-7000+rnd()*16000,z=-6500+rnd()*13000;if(clear(x,z,r))continue;hills.push({x,z,h,r});const g=new T.ConeGeometry(r,h,22,9,true),P=g.attributes.position,col=[];for(let j=0;j<P.count;j++){const px=P.getX(j),py=P.getY(j),pz=P.getZ(j),f=py/h+.5,w=1+Math.sin(Math.atan2(px,pz)*5+i+f*9)*.13+Math.sin(Math.atan2(px,pz)*11+f*23)*.07;P.setXYZ(j,px*w,py,pz*w);const c=C(h>300&&f>.68+Math.sin(px)*.05?0xeef3f6:f>.45&&h>200?0x77756d:f>.2?0x4d7040:0x5c8243);col.push(c.r,c.g,c.b)}g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();add(g,M(0xffffff,{vertexColors:true}),x,h/2-1,z)}
const tr=new T.InstancedMesh(new T.ConeGeometry(3,11,6),M(0x2f6136),6000),m4=new T.Matrix4();let n=0;
const trees=[];while(n<6000){const x=-6000+rnd()*14500,z=-5500+rnd()*11000;if(A.some(a=>x-a.x>-450&&x-a.x<560&&z-a.z>-200&&z-a.z<140))continue;m4.makeTranslation(x,5,z);trees.push([x,z]);tr.setMatrixAt(n++,m4)}S.add(tr);
flat(520,340,0x3f86b5,-300,-.2,650);
const cg=new T.IcosahedronGeometry(1,1),cm=M(0xffffff,{transparent:true,opacity:.88});
for(let i=0;i<45;i++){const x=(rnd()-.5)*6000,y=260+rnd()*240,z=(rnd()-.5)*6000;for(let j=0;j<4;j++)add(cg,cm,x+j*28,y+rnd()*8,z+rnd()*20).scale.set(30+rnd()*20,14+rnd()*8,26)}
/* model */
const FILES={bush:'bush-plane.glb',tour:'touring-single.glb',apt:'airport-gate-and-apron.glb'};
const load=id=>new Promise((ok,no)=>new T.GLTFLoader().load(FILES[id],g=>ok(g.scene),undefined,no));
const INFO=[{id:'bush',name:'Bush plane',desc:'Roda ekor, cepat lepas landas, lincah',vr:19,max:58,turn:1.15,tilt:.214},{id:'tour',name:'Touring single',desc:'Lebih kencang dan stabil untuk jelajah',vr:27,max:82,turn:.85,tilt:0}];
const planes=[];let sel=0,state='menu',boxes=[];
function lowest(root){root.updateMatrixWorld(true);let m=1e9;const w=V(0,0,0);(function walk(o){if(o.name==='Propeller')return;if(o.isMesh){const P=o.geometry.attributes.position;for(let i=0;i<P.count;i++){w.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld);if(w.y<m)m=w.y}}o.children.forEach(walk)})(root);return m}
function prep(scene,info){const g=new T.Group(),lvl=new T.Group(),bx=new T.Box3().setFromObject(scene),c=bx.getCenter(V());scene.position.set(-c.x,0,-c.z);lvl.add(scene);const y0=lowest(lvl);lvl.rotation.x=info.tilt;const y1=lowest(lvl);lvl.rotation.x=0;lvl.position.y=-y0;g.add(lvl);g.rotation.order='YXZ';scene.traverse(o=>{if(o.isMesh)o.castShadow=true});S.add(g);
const part=re=>{const a=[];scene.traverse(o=>{if(re.test(o.name))a.push([o,o.quaternion.clone()])});return a};
return{...info,g,lvl,y0,y1,prop:part(/^Propeller$/),al:part(/^Aileron_L$/),ar:part(/^Aileron_R$/),el:part(/^Elevator/),ru:part(/^Rudder$/),fl:part(/^Flap/)}}
const q=new T.Quaternion(),turnPart=(a,ax,v)=>a.forEach(([o,r])=>o.quaternion.copy(r).multiply(q.setFromAxisAngle(ax,v)));
const X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1);
/* keadaan */
let tdv=0,vsp=0,flash=0,flashText='';const say=(t,n=4)=>{flashText=t;flash=n};
let p,v,hdg,pit,rol,thr,air,flaps=0,view=0,spin=0;const k={},joy={x:0,y:0};let brake=false;
function reset(){dest=1;if($('dst'))$('dst').textContent='Tujuan: Juanda';flaps=0;vsp=0;flash=0;$('flap').textContent='Flap: naik';p=V(-300,0,RZ);v=0;hdg=Math.PI/2;pit=rol=thr=0;air=false;$('t').value=0;$('end').hidden=true;cam.position.set(-325,9,RZ)}
let parked;function choose(i){sel=i;if(parked)boxes.splice(boxes.indexOf(parked),1);parked=new T.Box3(V(54,0,-15),V(66,3,-3));boxes.push(parked);[...$('pick').children].forEach((b,j)=>b.setAttribute('aria-pressed',i==j));planes.forEach((a,j)=>{a.lvl.rotation.x=0;a.lvl.position.y=-a.y0;a.g.rotation.set(0,j==i?2.3:Math.PI,0);j==i?a.g.position.set(-300,0,RZ):a.g.position.set(60,0,-9)})}
INFO.forEach((f,i)=>{const b=document.createElement('button');b.innerHTML=`<b>${f.name}</b><span>${f.desc}</span>`;b.onclick=()=>planes[1]&&choose(i);$('pick').append(b)});
(async()=>{try{const ap=await load('apt');ap.position.y=-2;const asphalt=new T.MeshLambertMaterial({color:C(0x50565c)});ap.traverse(o=>{if(!o.isMesh)return;const n=o.material.name;if(/Grass_Field|^Apron$|Pavement|Taxiway|Road_Asphalt/.test(n))o.material=asphalt;else if(/Line|Apron_(Yellow|Red)/.test(n))Object.assign(o.material,{polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-4})});S.add(ap);ap.updateMatrixWorld(true);ap.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});
ap.traverse(o=>{if(o.parent&&o.parent.name==='Airport_Gate_And_Apron'&&!/Ground|Edge_Light/.test(o.name))boxes.push(new T.Box3().setFromObject(o))});
await document.fonts.load("700 100px 'Barlow Condensed'").catch(()=>{});
const e=document.createElement('canvas');e.width=1024;e.height=160;const g=e.getContext('2d');g.fillStyle='#0c1b2a';g.fillRect(0,0,1024,160);g.fillStyle='#ffb000';g.fillRect(0,146,1024,14);g.fillStyle='#fff';g.font="700 116px 'Barlow Condensed',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText('DAWUHAN AIRPORT',512,78,980);
const n1=S.children.length;const tex=new T.CanvasTexture(e);tex.encoding=T.sRGBEncoding;tex.anisotropy=8;const term=new T.Box3().setFromObject(ap.getObjectByName('Terminal_Pier_0')),tc=term.getCenter(V()),sg=add(new T.PlaneGeometry(52,8.1),new T.MeshBasicMaterial({map:tex,toneMapped:false}),tc.x,term.max.y+5,term.min.z+1,Math.PI);
add(new T.BoxGeometry(52.4,8.5,.5),M(0x39444d),tc.x,term.max.y+5,term.min.z+1.35);
for(const x of[-22,22])add(new T.BoxGeometry(.6,5,.6),M(0x39444d),tc.x+x,term.max.y+1,term.min.z+1.4);boxes.push(new T.Box3().setFromObject(sg).expandByScalar(.5));
const signs=S.children.slice(n1),n2=boxes.length,base2=boxes.slice(0,n2);
A.forEach((a,i)=>{if(!i){apg[0].add(ap,...signs);return}
const c=document.createElement('canvas');c.width=1024;c.height=160;const g=c.getContext('2d');g.fillStyle='#0c1b2a';g.fillRect(0,0,1024,160);g.fillStyle='#ffb000';g.fillRect(0,146,1024,14);g.fillStyle='#fff';g.font="700 100px 'Barlow Condensed',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(a.s,512,78,980);
const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;tx.anisotropy=8;apg[i].add(ap.clone(true));
signs.forEach(o=>{const m=o.clone();if(o===sg)m.material=new T.MeshBasicMaterial({map:tx,toneMapped:false});apg[i].add(m)});
boxes.push(...base2.map(b=>b.clone().translate(V(a.x,0,a.z))))});
for(const f of INFO)planes.push(prep(await load(f.id),f));reset();choose(0);$('go').disabled=false;$('go').textContent='Mulai terbang'}catch(e){$('go').textContent='Gagal memuat. Muat ulang halaman.';console.error(e)}})();
/* suara */
let ac,osc,osc2,gain,mute=false;function audio(){if(ac)return ac.resume();ac=new(window.AudioContext||window.webkitAudioContext)();osc=ac.createOscillator();osc.type='sawtooth';const f=ac.createBiquadFilter();f.frequency.value=1600;gain=ac.createGain();gain.gain.value=0;osc2=ac.createOscillator();osc2.type='square';const cp=ac.createDynamicsCompressor();osc2.connect(f);osc.connect(f).connect(gain).connect(cp).connect(ac.destination);osc.start();osc2.start()}
$('go').onclick=()=>{setAuto(null);reset();state='fly';$('menu').hidden=true;$('hud').hidden=false;audio();document.activeElement.blur()};
$('back').onclick=()=>{setAuto(null);state='menu';reset();choose(sel);$('menu').hidden=false;$('hud').hidden=true};
let auto=null,leg=0;function setAuto(m){auto=m;leg=0;$('to').classList.toggle('on',m=='to');$('ld').classList.toggle('on',m=='ld')}
$('to').onclick=()=>{if(air||state!='fly')return;const i=near(),B=A[i],lx=p.x-B.x;
if(Math.abs(p.z-B.z-RZ)>14||lx<-340||lx>100||Math.sin(hdg)<.9){const keep=dest;reset();dest=keep;p.set(B.x-300,0,B.z+RZ);cam.position.set(B.x-325,9,B.z+RZ);say('Pesawat dipindahkan ke awal landasan')}
if(dest==i)dest=(i+1)%A.length;showDest();flaps=0;$('flap').textContent='Flap: naik';setAuto('to')};
const showDest=()=>$('dst').textContent='Tujuan: '+A[dest].n;$('dst').onclick=()=>{dest=(dest+1)%A.length;if(!air&&dest==near())dest=(dest+1)%A.length;leg=0;showDest()};
$('btns').addEventListener('click',e=>e.target.blur());$('ld').onclick=e=>{e.target.blur();if(air)setAuto(auto=='ld'?null:'ld')};
$('again').onclick=()=>{setAuto(null);reset();state='fly';$('again').blur()};
const toggleFlap=()=>{flaps^=1;$('flap').textContent='Flap: '+(flaps?'turun':'naik')};
$('more').onclick=()=>{const x=$('extra');x.hidden=!x.hidden;$('more').setAttribute('aria-expanded',!x.hidden)};$('clean').onclick=()=>{const on=$('hud').classList.toggle('clean');$('clean').textContent=on?'Tampilkan HUD':'Sembunyikan HUD';$('clean').setAttribute('aria-pressed',on)};
$('fs').onclick=async()=>{const d=document,e=d.documentElement;try{if(d.fullscreenElement||d.webkitFullscreenElement)await(d.exitFullscreen||d.webkitExitFullscreen).call(d);else await(e.requestFullscreen||e.webkitRequestFullscreen).call(e)}catch(x){say('Layar penuh tidak didukung di aplikasi ini. Coba buka lewat browser.',5)}};
for(const n of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,()=>{$('fs').textContent=document.fullscreenElement||document.webkitFullscreenElement?'Keluar layar penuh':'Layar penuh';size()});
$('cam').onclick=()=>view=(view+1)%3;$('flap').onclick=toggleFlap;$('snd').onclick=()=>{mute=!mute;$('snd').textContent='Suara: '+(mute?'mati':'nyala')};
addEventListener('keydown',e=>{if(state=='menu')return;k[e.code]=1;if(/Arrow|Space/.test(e.code))e.preventDefault();if(!e.repeat){if(e.code=='KeyC')view=(view+1)%3;if(e.code=='KeyF')toggleFlap();if(e.code=='KeyR')$('again').click()}});
addEventListener('keyup',e=>k[e.code]=0);addEventListener('blur',()=>{for(const i in k)k[i]=0;brake=false});
$('t').oninput=e=>{setAuto(null);thr=e.target.value/100};$('brake').onpointerdown=()=>brake=true;['pointerup','pointercancel','pointerleave'].forEach(n=>$('brake').addEventListener(n,()=>brake=false));
const st=$('stick');function move(e){if(!st.hasPointerCapture(e.pointerId))return;const r=st.getBoundingClientRect();const h=r.width/2;joy.x=clamp((e.clientX-r.left-h)/(h*.77),-1,1);joy.y=clamp((e.clientY-r.top-h)/(h*.77),-1,1);knob()}
const knob=()=>$('knob').style.transform=`translate(${joy.x*30}px,${joy.y*30}px)`;
st.onpointerdown=e=>{st.setPointerCapture(e.pointerId);move(e)};st.onpointermove=move;st.onpointerup=st.onpointercancel=()=>{joy.x=joy.y=0;knob()};
function crash(t){state='end';setAuto(null);v=0;brake=false;$('msg').hidden=true;$('why').textContent=t;$('end').hidden=false}
const near=()=>A.reduce((m,a,i)=>Math.hypot(p.x-a.x,p.z-a.z)<Math.hypot(p.x-A[m].x,p.z-A[m].z)?i:m,0);
const ground=(x,z)=>hills.reduce((m,h)=>Math.max(m,h.h*(1-Math.hypot(x-h.x,z-h.z)/h.r)),0);
function fly(dt,a){
let up=clamp((k.ArrowUp||0)-(k.ArrowDown||0)-joy.y,-1,1),rt=clamp((k.ArrowRight||0)-(k.ArrowLeft||0)+joy.x,-1,1),br=brake||k.Space,apit=null,note='';
if(k.KeyW||k.KeyS)thr=clamp(thr+((k.KeyW||0)-(k.KeyS||0))*dt*.6,0,1);
if(auto&&(Math.abs(up)>.3||Math.abs(rt)>.3||k.KeyW||k.KeyS||br))setAuto(null);
const steer=h=>clamp(-Math.atan2(Math.sin(h-hdg),Math.cos(h-hdg))*1.6,-1,1);
const B=A[near()],ox0=p.x-B.x,oz0=p.z-B.z,onRunway=Math.abs(oz0-RZ)<18&&ox0>-342&&ox0<462||oz0>-94&&oz0<62&&ox0>-330&&ox0<110;
if(auto=='to'){note='Lepas landas otomatis';thr=1;rt=steer(air?Math.PI/2:Math.atan2(150,A[near()].z+RZ-p.z));apit=air||v>=a.vr*1.25?.2:0;if(p.y>220){thr=.7;setAuto(null);say('Kendali kembali ke Anda')}}
if(auto=='ld'){const D=A[dest],lx=p.x-D.x,side=p.z-D.z-RZ;
if(!leg&&p.y<125&&Math.hypot(lx+1500,side)<300)leg=1;
if(leg&&air&&(lx>150||lx>-460&&(Math.abs(side)>35||p.y>75))){leg=0;say('Belum lurus, mengulang pendekatan')}
let tx=-1500,tz=RZ,alt=90;
if(leg){tx=lx+320;alt=lx<-230?clamp((-230-lx)*.11,0,90):-4;flaps=lx>-800?1:0;$('flap').textContent='Flap: '+(flaps?'turun':'naik')}
else for(const d of Math.hypot(lx+1500,side)<700?[0,100]:[0,200,450,700]){const g=ground(p.x+Math.sin(hdg)*d,p.z+Math.cos(hdg)*d);if(g>1)alt=Math.max(alt,g+90)}
note=leg?'Mendekati '+D.n:'Menuju '+D.n;rt=steer(Math.atan2(D.x+tx-p.x,D.z+tz-p.z));
const goal=a.vr*(leg?1.3:Math.hypot(lx+1500,side)>900?2.6:1.5);thr=clamp(goal/(a.max*(flaps?.8:1)),0,1);if(air&&v>goal*1.12)br=true;
apit=Math.asin(clamp((alt-p.y)*.5-(leg&&p.x-A[dest].x<-230&&p.y<88?.11*v:0),leg?-4.5:-8,12)/Math.max(v,20));
if(!air){thr=0;br=true;apit=0;note='Mengerem';if(v<1){setAuto(null);say('Selamat datang di '+A[dest].n)}}}
if(Math.hypot(p.x-1000,p.z)>8500){rt=steer(Math.atan2(1000-p.x,-p.z));note='Batas area, pesawat berbalik'}
const vr=a.vr*(flaps?.85:1),want=thr*a.max*(flaps?.8:1);
const v0=v;v+=((want-v)*(want>v?.22:.09)-Math.sin(pit)*9.8*.8)*dt;if(auto=='to'&&!air)v=Math.min(v0+a.vr*1.25/7*dt+.0001,a.max);
if(auto=='ld'&&!air){tdv=tdv||v;v=v0-tdv/8.5*dt}else{tdv=0;if(br)v-=(air?6:14)*dt}
if(!air&&auto!='ld'){if(thr<.05)v-=3*dt;if(!onRunway&&v>8)v-=2.5*dt}
v=clamp(v,0,a.max*1.25);
const stall=air&&v<vr*.85;
if(air){rol+=(rt*.65-rol)*Math.min(1,dt*2.6);const tp=stall?-.3:apit!==null?apit:up*.32;pit+=(tp-pit)*Math.min(1,dt*1.6);hdg-=9.8*Math.tan(rol)/Math.max(v,vr)*a.turn*1.7*dt}
else{rol=0;hdg-=rt*dt*.7*clamp(v/8,0,1);
/* angkat hidung otomatis hanya saat gas tinggi, agar tidak memantul setelah mendarat */
const rot=apit!==null?apit:!br&&thr>.75&&(v>vr*1.12||up>0&&v>vr)?.14:0;pit+=(Math.max(rot,0)-pit)*Math.min(1,dt*2);if(v>vr&&pit>.05&&auto!='ld')air=true}
vsp=air?Math.sin(pit)*v-(v<vr?(vr-v)*.6:0):0;
const ox=p.x,oz=p.z;
p.x+=Math.sin(hdg)*Math.cos(pit)*v*dt;p.z+=Math.cos(hdg)*Math.cos(pit)*v*dt;p.y=Math.min(p.y+vsp*dt,1500);
const gy=ground(p.x,p.z);if(gy>1&&p.y<gy)return crash('Menabrak gunung. Naik lebih awal saat mendekati lereng.');
if(air&&p.y<=0&&vsp<=0){if(vsp<-8||Math.abs(rol)>.4||pit<-.22)return crash('Mendarat terlalu keras. Turun pelan dengan sayap datar.');air=false;pit=0;p.y=0;
if(auto!='ld')say((vsp>-2.5?'Pendaratan mulus, ':'Pendaratan agak keras, ')+Math.abs(vsp).toFixed(1)+' m/s')}
p.y=Math.max(p.y,0);
if(p.y<1&&Math.abs(p.x+300)<260&&Math.abs(p.z-650)<170)return crash('Pesawat masuk ke danau.');
if(p.y<10&&trees.some(t=>Math.abs(t[0]-p.x)<3&&Math.abs(t[1]-p.z)<3))return crash('Menabrak pohon.');
const pt=V(p.x,p.y+1.2,p.z);if(boxes.some(b=>b.containsPoint(pt))){if(!air&&v<8){p.x=ox;p.z=oz;v=0;say('Terhalang. Tekan R untuk kembali ke landasan',2)}else return crash('Menabrak benda di bandara.')}
flash-=dt;
$('msg').textContent=stall?'Terlalu lambat, tambah gas':flash>0?flashText:note||(!air&&v<3?'Tekan Lepas landas otomatis, atau tahan W':'');$('msg').hidden=!$('msg').textContent;
$('t').value=thr*100;$('tp').textContent=Math.round(thr*100)+'%';
$('to').disabled=air;$('ld').disabled=!air&&auto!='ld';
turnPart(a.al,X,rt*.35);turnPart(a.ar,X,-rt*.35);turnPart(a.el,X,up*.35);turnPart(a.ru,Y,rt*.3)}
/* instrumen */
const G=$('pfd').getContext('2d'),N=$('map').getContext('2d');
function txt(g,t,x,y,s,c){g.fillStyle=c||'#f4f8fb';g.font=`700 ${s}px 'Barlow Condensed',sans-serif`;g.textAlign='center';g.fillText(t,x,y)}
function draw(){G.clearRect(0,0,720,110);const h=Math.round(((180-hdg*180/Math.PI)%360+360)%360);
[['km/j',Math.round(v*3.6)],['meter',Math.round(p.y)],['arah',String(h).padStart(3,'0')+'°'],['naik m/s',(vsp>0?'+':'')+vsp.toFixed(1)]].forEach(([l,n],i)=>{txt(G,l,90+i*180,34,28,'#a9bccd');txt(G,n,90+i*180,94,58)});
N.clearRect(0,0,256,256);N.save();N.translate(128,128);N.rotate(hdg-Math.PI);const m=.07,px=x=>(x-p.x)*m,pz=z=>(z-p.z)*m;
for(const q of hills){N.fillStyle='#5d7568';N.beginPath();N.arc(px(q.x),pz(q.z),q.r*m,0,7);N.fill()}
for(const q of A){N.fillStyle='#fff';N.fillRect(px(q.x-340),pz(q.z+RZ)-3,800*m,6);N.fillStyle='#8fa3b5';N.fillRect(px(q.x-80),pz(q.z-60),160*m,120*m)}N.restore();
let dx=A[dest].x-p.x,dz=A[dest].z+RZ-p.z,d=Math.hypot(dx,dz),r=Math.atan2(dx,dz)-hdg;const e=Math.min(d*m,105);N.fillStyle='#ffb000';N.beginPath();N.arc(128-Math.sin(r)*e,128-Math.cos(r)*e,8,0,7);N.fill();
N.fillStyle='#fff';N.beginPath();N.moveTo(128,112);N.lineTo(139,142);N.lineTo(117,142);N.fill();txt(N,A[dest].n.toUpperCase(),128,34,24,'#ffb000');txt(N,d<1000?Math.round(d)+' m':(d/1000).toFixed(1)+' km',128,228,28)}
let last=0;R.setAnimationLoop(t=>{const dt=Math.min((t-last)/1000,.05);last=t;const a=planes[sel];if(!a||planes.length<2){R.render(S,cam);return}
if(state=='fly')fly(dt,a);
spin+=dt*(state=='fly'?8+thr*45:0);turnPart(a.prop,Z,spin);turnPart(a.fl,X,flaps*.5);
if(state=='menu'){const an=t/9000,d=innerWidth<innerHeight?27:18;a.lvl.rotation.x=0;cam.position.set(-300+Math.sin(an)*d,6,RZ+Math.cos(an)*d);cam.lookAt(-300,innerHeight<700?-1:-2,RZ)}
else{a.g.position.copy(p);a.g.rotation.set(-pit,hdg,rol);if(air)a.g.rotation.z+=Math.sin(t/430)*.008;else if(v>4)a.g.position.y+=Math.sin(t/37)*.012*Math.min(v/20,1);
/* roda ekor: datar saat melaju */
const lv=air?1:clamp((v-6)/10,0,1);a.lvl.rotation.x=a.tilt*lv;a.lvl.position.y=-(a.y0+(a.y1-a.y0)*lv);
const f=V(Math.sin(hdg),0,Math.cos(hdg)),far=cam.aspect<1?1.4:1,want=view==2?p.clone().add(V(f.z*20,4,-f.x*20)):p.clone().addScaledVector(f,(view?-9:-18)*far).add(V(0,(view?3.5:6-pit*8)*far,0));
want.y=Math.max(want.y,1.5);cam.position.lerp(want,1-Math.exp(-dt*(view==2?20:7)));cam.position.addScaledVector(f,v*dt*Math.exp(-dt*7));cam.lookAt(p.x+f.x*8,p.y+2+Math.sin(pit)*8,p.z+f.z*8);
draw()}
if(ac){osc.frequency.value=70+thr*90+v*.4;osc2.frequency.value=osc.frequency.value*2.01;gain.gain.value=mute||state!='fly'?0:.16+thr*.22}
const c=state=='menu'?V(-300,0,RZ):p;sun.target.position.copy(c);sun.position.copy(c).add(V(-133,200,-80));sky.position.copy(cam.position);
apg.forEach((g,i)=>g.visible=Math.hypot(cam.position.x-A[i].x,cam.position.z-A[i].z)<3800);
R.render(S,cam)});
