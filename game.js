const $=i=>document.getElementById(i),T=THREE,C=h=>new T.Color(h).convertSRGBToLinear(),V=(x,y,z)=>new T.Vector3(x,y,z),clamp=T.MathUtils.clamp;
window.createImageBitmap=undefined;
const R=new T.WebGLRenderer({antialias:true});R.setPixelRatio(Math.min(devicePixelRatio,1.75));R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.15;R.shadowMap.enabled=false /* bayangan asli membuat layar hitam di sebagian HP */;R.shadowMap.type=T.PCFSoftShadowMap;document.body.prepend(R.domElement);
const S=new T.Scene();S.fog=new T.Fog(C(0xc3d6e4),600,5200);
const cam=new T.PerspectiveCamera(60,1,1,6000);
function size(){R.setSize(innerWidth,innerHeight);cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix()}addEventListener('resize',size);size();
S.add(new T.HemisphereLight(0xdcefff,0x52603a,.9));const sun=new T.DirectionalLight(0xffe6bd,1.25);sun.position.set(-200,300,-120);S.add(sun,sun.target);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.bias=-.0006;Object.assign(sun.shadow.camera,{left:-90,right:90,top:90,bottom:-90,near:10,far:700});
const sky=new T.Mesh(new T.SphereGeometry(5000,24,16),new T.ShaderMaterial({side:T.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 d;void main(){d=normalize(position);gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'varying vec3 d;void main(){float h=max(d.y,0.);vec3 c=mix(vec3(.77,.84,.89),vec3(.33,.60,.88),smoothstep(0.,.22,h));c=mix(c,vec3(.10,.30,.66),smoothstep(.2,.9,h));float s=max(dot(d,normalize(vec3(-2.,3.,-1.2))),0.);c+=vec3(1.,.9,.7)*(pow(s,800.)+pow(s,12.)*.22);gl_FragColor=vec4(c,1.);}'}));S.add(sky);
function noise(c,rx,ry){const e=document.createElement('canvas');e.width=e.height=256;const g=e.getContext('2d');g.fillStyle=c;g.fillRect(0,0,256,256);for(let i=0;i<9000;i++){g.fillStyle=`rgba(${i%2?'255,255,220':'0,20,0'},${Math.random()*.13})`;const r=i%90?2:18;g.fillRect(Math.random()*256,Math.random()*256,r,r)}const t=new T.CanvasTexture(e);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t}
const M=(c,o)=>new T.MeshLambertMaterial(Object.assign({color:C(c),flatShading:true},o));
function add(g,m,x,y,z,ry){const o=new T.Mesh(g,m);o.position.set(x,y,z);if(ry)o.rotation.y=ry;S.add(o);return o}
const flat=(w,d,c,x,y,z,map)=>{const o=add(new T.PlaneGeometry(w,d),M(map?0xffffff:c,{map:map||null,polygonOffset:y>-.1,polygonOffsetFactor:0,polygonOffsetUnits:-4}),x,y,z);o.rotation.x=-Math.PI/2;o.receiveShadow=true;return o};

/* peta Jawa Timur, skala 1:10 (bujur, lintang; Dawuhan, Situbondo di titik nol) */
const W=(lo,la)=>({x:(lo-114.005)*11030,z:-(la+7.706)*11060}),port=(n,lo,la,s)=>Object.assign(W(lo,la),{n,s});
const A=[{x:0,z:0,n:'Dawuhan'},port('Juanda',112.787,-7.38,'JUANDA SURABAYA'),port('Malang',112.715,-7.927,'ABDULRACHMAN SALEH MALANG'),port('Kediri',111.95,-7.75,'DHOHO KEDIRI'),port('Jember',113.694,-8.242,'NOTOHADINEGORO JEMBER'),port('Banyuwangi',114.34,-8.31,'BANYUWANGI')];let dest=1;
const LAND=['111,-6.75 111.9,-6.89 112.35,-6.87 112.6,-7.03 112.66,-7.18 112.8,-7.27 112.85,-7.38 112.86,-7.56 113,-7.65 113.22,-7.73 113.5,-7.72 113.75,-7.69 113.95,-7.66 114.1,-7.66 114.22,-7.7 114.45,-7.78 114.46,-8 114.4,-8.2 114.38,-8.45 114.6,-8.75 114.35,-8.78 113.9,-8.55 113.3,-8.34 112.7,-8.4 112,-8.3 111,-8.2','112.7,-7.05 112.75,-6.9 113.5,-6.88 114.1,-6.98 113.9,-7.07 113.5,-7.22 113.1,-7.22 112.75,-7.16','114.45,-8.1 114.7,-8.1 115.2,-8.2 115.2,-8.6 114.9,-8.5 114.5,-8.25'].map(t=>t.split(' ').map(c=>W(...c.split(',').map(Number))));
const onLand=(x,z)=>LAND.some(P=>{let h=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const a=P[i],b=P[j];if(a.z>z!=b.z>z&&x<(b.x-a.x)*(z-a.z)/(b.z-a.z)+a.x)h=!h}return h});
const CITY=[['Surabaya',112.74,-7.27,420],['Sidoarjo',112.71,-7.47,150],['Gresik',112.64,-7.17,120],['Malang',112.63,-7.99,300],['Kediri',112.02,-7.82,190],['Jember',113.70,-8.16,200],['Banyuwangi',114.36,-8.21,150],['Situbondo',114.04,-7.72,100],['Probolinggo',113.21,-7.76,120],['Pasuruan',112.9,-7.66,100],['Lumajang',113.22,-8.13,90],['Bondowoso',113.82,-7.92,90],['Mojokerto',112.43,-7.47,110],['Jombang',112.23,-7.55,100],['Madiun',111.52,-7.63,160],['Blitar',112.16,-8.1,110],['Tulungagung',111.9,-8.07,100],['Lamongan',112.41,-7.12,90],['Tuban',112.05,-6.92,90],['Bojonegoro',111.88,-7.16,90],['Pamekasan',113.47,-7.16,90],['Sumenep',113.86,-7.01,90]].map(([n,lo,la,c])=>Object.assign(W(lo,la),{n,c}));
const PEAK=[['Semeru',112.92,-8.11,520],['Bromo',112.95,-7.94,300],['Arjuno',112.58,-7.76,430],['Kelud',112.31,-7.93,250],['Wilis',111.76,-7.81,280],['Raung',114.04,-8.13,460],['Ijen',114.24,-8.06,340],['Argopuro',113.57,-7.97,420]].map(([n,lo,la,h])=>Object.assign(W(lo,la),{n,h,r:n=='Wilis'?600:h*2.1}));
const clear=(x,z,r)=>A.some(a=>x-a.x>-2200-r&&x-a.x<1400+r&&Math.abs(z-RZ-a.z)<r+80);
const busy=(x,z)=>A.some(a=>x-a.x>-450&&x-a.x<560&&z-a.z>-220&&z-a.z<140);
flat(90000,60000,0,-10000,-1.6,0,noise('#2f6f94',360,240));
const farm=(()=>{const e=document.createElement('canvas');e.width=e.height=1024;const g=e.getContext('2d'),pick=a=>a[Math.random()*a.length|0];g.fillStyle='#55793a';g.fillRect(0,0,1024,1024);
for(let X=0;X<1024;X+=128)for(let Y=0;Y<1024;Y+=128){const kind=Math.random();if(kind<.68){const n=2+(Math.random()*4|0);for(let j=0;j<n;j++){g.fillStyle=pick(['#6f9a3e','#86ab45','#a9b552','#c3ad5c','#5f8c3b','#8a7a52','#6d8f7c']);g.fillRect(X+3,Y+j*128/n+2,122,128/n-3)}}
else for(let j=0;j<150;j++){g.fillStyle=pick(['#2f5a2c','#3d6b32','#4a7a38']);g.beginPath();g.arc(X+Math.random()*128,Y+Math.random()*128,3+Math.random()*6,0,7);g.fill()}
if(kind>.9)for(let j=0;j<22;j++){g.fillStyle=pick(['#b8603f','#a8502f','#d5cdbd']);g.fillRect(X+Math.random()*110,Y+Math.random()*110,10,7)}}
const t=new T.CanvasTexture(e);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/900,1/900);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t})();
/* pantai, sungai Brantas, jalan antarkota */
const strip=(pts,w,col,y)=>{const m=M(col,{polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-2});for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],o=add(new T.PlaneGeometry(w,Math.hypot(b.x-a.x,b.z-a.z)+w*.6),m,(a.x+b.x)/2,y,(a.z+b.z)/2);o.rotation.set(-Math.PI/2,0,Math.atan2(b.x-a.x,b.z-a.z));o.receiveShadow=true}};
for(const P of LAND)strip([...P,P[0]],90,0xd8c690,-.36);
strip([[112.52,-7.77],[112.55,-8.1],[112.3,-8.14],[111.95,-8.06],[112,-7.9],[112.03,-7.75],[112.1,-7.56],[112.3,-7.45],[112.45,-7.44],[112.62,-7.43],[112.84,-7.47]].map(q=>W(...q)),55,0x5f97a8,-.33);
for(const r_ of['Surabaya Sidoarjo Pasuruan Probolinggo Situbondo Banyuwangi','Surabaya Mojokerto Jombang Madiun','Jombang Kediri Tulungagung Blitar Malang Sidoarjo','Probolinggo Lumajang Jember Banyuwangi','Situbondo Bondowoso Jember','Surabaya Gresik Lamongan Bojonegoro'])strip(r_.split(' ').map(n=>CITY.find(c=>c.n==n)),14,0x6b6a66,-.3);
for(const P of LAND){const o=add(new T.ShapeGeometry(new T.Shape(P.map(q=>new T.Vector2(q.x,-q.z)))),M(0xffffff,{map:farm}),0,-.4,0);o.rotation.x=-Math.PI/2;o.receiveShadow=true}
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
const hills=[...PEAK];for(let i=0;i<500&&hills.length<130;i++){const h=50+rnd()*90,r=h*(1.5+rnd()),x=-33000+rnd()*46000,z=-8000+rnd()*19000;if(!clear(x,z,r)&&onLand(x,z))hills.push({x,z,h,r})}
hills.forEach(({x,z,h,r},i)=>{const g=new T.CylinderGeometry(i<PEAK.length?r*(PEAK[i].n=='Bromo'?.3:.09):1,r,h,28,12,true),P=g.attributes.position,col=[];for(let j=0;j<P.count;j++){const px=P.getX(j),py=P.getY(j),pz=P.getZ(j),f=py/h+.5,w=1+Math.sin(Math.atan2(px,pz)*5+i+f*9)*.13+Math.sin(Math.atan2(px,pz)*11+f*23)*.07;P.setXYZ(j,px*w,py,pz*w);const c=C(i<PEAK.length&&f>.82?0x6f655c:f>.62&&h>200?0x7d7663:f>.38?0x33592f:f>.14?0x42702f:0x5d8a3c);col.push(c.r,c.g,c.b)}g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();add(g,M(0xffffff,{vertexColors:true}),x,h/2-1,z);if(i<PEAK.length){const q=PEAK[i];const k_=add(new T.CircleGeometry(r*(q.n=='Bromo'?.3:.09),24),M(q.n=='Ijen'?0x3fc4b4:0x3b332e),x,h*.985,z);k_.rotation.x=-Math.PI/2}});
const tr=new T.InstancedMesh(new T.ConeGeometry(3,11,6),M(0x2f6136),9000),m4=new T.Matrix4();let n=0;
const trees=[];while(n<9000){const c=CITY[n%CITY.length],a=A[n%A.length],near_=n%3,x=(near_?c.x:a.x)+(rnd()-.5)*3200,z=(near_?c.z:a.z)+(rnd()-.5)*3200;if(busy(x,z)||!onLand(x,z)){n++;m4.makeScale(0,0,0);tr.setMatrixAt(n-1,m4);continue}m4.makeTranslation(x,5,z);trees.push([x,z]);tr.setMatrixAt(n++,m4)}S.add(tr);

const bg=new T.BoxGeometry(1,1,1);bg.translate(0,.5,0);
for(const c of CITY){const im=new T.InstancedMesh(bg,M(0xffffff),c.c),roof=[0xd9d4c8,0xb8603f,0xc9783f,0x8d99a3];let k_=0;for(let i=0;i<c.c;i++){const a=rnd()*6.283,d=Math.sqrt(rnd())*(c.c*1.6+150),x=c.x+Math.cos(a)*d,z=c.z+Math.sin(a)*d,tall=c.c>250&&d<200;if(busy(x,z)||!onLand(x,z))continue;const w=10+rnd()*14,h=tall?20+rnd()*45:5+rnd()*8;m4.makeScale(w,h,w).setPosition(x,0,z);im.setMatrixAt(k_,m4);im.setColorAt(k_++,C(roof[i%4]));if(h<10)trees.push([x,z])}im.count=k_;im.frustumCulled=false;S.add(im);
const e=document.createElement('canvas');e.width=512;e.height=96;const g=e.getContext('2d');g.font='700 60px sans-serif';g.textAlign='center';g.lineWidth=8;g.strokeStyle='#0c1b2a';g.strokeText(c.n,256,66);g.fillStyle='#fff';g.fillText(c.n,256,66);const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(e)}));sp.scale.set(220,41,1);sp.position.set(c.x,110,c.z);S.add(sp)}
const puff=()=>{const e=document.createElement('canvas');e.width=e.height=128;const g=e.getContext('2d');for(let i=0;i<22;i++){const x=34+Math.random()*60,y=44+Math.random()*40,r=14+Math.random()*22,d=g.createRadialGradient(x,y,0,x,y,r),c=y>68?'214,224,236':'255,255,255';d.addColorStop(0,`rgba(${c},.55)`);d.addColorStop(1,`rgba(${c},0)`);g.fillStyle=d;g.fillRect(0,0,128,128)}const t=new T.CanvasTexture(e);t.encoding=T.sRGBEncoding;return t};
const cms=[puff(),puff(),puff()].map(map=>new T.SpriteMaterial({map,transparent:true,depthWrite:false,opacity:.93}));
const cloud=(m,x,y,z,w,h)=>{const q=new T.Sprite(m);q.position.set(x,y,z);q.scale.set(w,h,1);S.add(q)};
for(let i=0;i<100;i++){const x=-28000+rnd()*38000,y=620+rnd()*320,z=-9000+rnd()*19000,w=170+rnd()*190;for(let j=0;j<5;j++)cloud(cms[(i+j)%3],x+(j-2)*w*.38+rnd()*40,y+(j==2?w*.14:rnd()*20),z+(rnd()-.5)*w,w*(j==2?1.15:.85),w*(j==2?.62:.45))}
const smoke=new T.SpriteMaterial({map:puff(),color:0xb9b4ae,transparent:true,depthWrite:false,opacity:.75});
for(const q of PEAK)if(q.n=='Semeru'||q.n=='Bromo')for(let j=0;j<7;j++)cloud(smoke,q.x+j*j*7,q.h+20+j*38,q.z+j*9,60+j*26,50+j*18);
/* gaya gedung tiap bandara (urutan sama dengan A) */
function terminal(i,tb,wb){const t=new T.Group(),w=new T.Group(),c=tb.getCenter(V(0,0,0)),sz=tb.getSize(V(0,0,0)),L=sz.x,D=sz.z,H=Math.max(tb.max.y,6);
const put=(g,geo,col,x,y,z,ry)=>{const m=new T.Mesh(geo,M(col));m.position.set(x,y,z);m.rotation.y=ry||0;m.castShadow=m.receiveShadow=true;g.add(m);return m};
const box=(g,col,w_,h,d,x,y,z)=>put(g,new T.BoxGeometry(w_,h,d),col,x,y+h/2,z);
const cyl=(g,col,r1,r2,h,x,y,z,n)=>put(g,new T.CylinderGeometry(r1,r2,h,n||12),col,x,y+h/2,z);
/* atap: profil (z,y) ditarik sepanjang sumbu x */
const roof=(col,pts,len,x,y)=>{const g=new T.ExtrudeGeometry(new T.Shape(pts.map(q=>new T.Vector2(q[0],q[1]))),{depth:len,bevelEnabled:false});g.rotateY(Math.PI/2);g.translate(-len/2,0,0);return put(t,g,col,x,y,c.z)};
const hall=(wall,len,h)=>{box(t,wall,len,h,D,c.x,0,c.z);for(let y=1.5;y<h-1;y+=3)box(t,0x2f5f7f,len-2,1.6,D+.3,c.x,y,c.z)};
const tower=(col,r,h,cap)=>{const x=wb.getCenter(V(0,0,0)).x,z=wb.getCenter(V(0,0,0)).z;cyl(w,col,r*.75,r,h,x,0,z);cyl(w,0x24465c,r*2,r*1.5,4,x,h,z,8);cyl(w,cap,.3,r*2.2,3,x,h+4,z,8);return[x,z]};
if(i==1){/* Juanda: joglo */hall(0xe8dcc0,L,H);for(let k=-2;k<=2;k++){const x=c.x+k*L/5;put(t,new T.CylinderGeometry(D*.55,D*.9,2.5,4),0xa8482f,x,H+1.25,c.z,Math.PI/4);put(t,new T.ConeGeometry(D*.55,6,4),0x8c3524,x,H+5.5,c.z,Math.PI/4)}tower(0xf2f0ea,3,34,0xa8482f)}
if(i==2){/* Malang: pelana merah dan teras bertiang */hall(0xf4f1e8,L*.8,H*.8);roof(0xc0392b,[[-D/2-2,0],[D/2+2,0],[0,6]],L*.82,c.x,H*.8);for(let k=-6;k<=6;k++)cyl(t,0xffffff,.45,.45,H*.7,c.x+k*5,0,c.z-D/2-2);box(t,0xc0392b,66,.6,5,c.x,H*.7,c.z-D/2-2);const[x,z]=tower(0xffffff,2.4,20,0xc0392b);for(let y=2;y<18;y+=6)cyl(w,0xc0392b,2.5,2.5,2.5,x,y,z)}
if(i==3){/* Kediri Dhoho: atap gelombang */hall(0x6f97ad,L,H*.9);const n=7,l=L/n;for(let k=0;k<n;k++){const arc=[];for(let a=0;a<=10;a++){const u=a/10;arc.push([-D/2-3+u*(D+6),Math.sin(u*Math.PI)*(k%2?7:4)])}roof(k%2?0xd9b45a:0xf1ede2,arc,l,c.x-L/2+l*(k+.5),H*.9)}const[x,z]=tower(0xd9b45a,1.6,30,0xf1ede2);put(w,new T.TorusGeometry(4.5,.5,6,16),0xf1ede2,x,27,z).rotation.x=Math.PI/2}
if(i==4){/* Jember: terminal kecil dan hanggar */hall(0xe6e2d6,L*.45,H*.65);roof(0x2a6fb0,[[-D/2-1,0],[D/2+1,0],[0,4]],L*.47,c.x,H*.65);const arc=[];for(let a=0;a<=12;a++){const u=a/12*Math.PI;arc.push([-Math.cos(u)*D*.7,Math.sin(u)*11])}put(t,(()=>{const g=new T.ExtrudeGeometry(new T.Shape(arc.map(q=>new T.Vector2(q[0],q[1]))),{depth:22,bevelEnabled:false});g.rotateY(Math.PI/2);return g})(),0x9aa4ab,c.x+L*.28,0,c.z);const[x,z]=tower(0x808a90,.7,16,0x2a6fb0);for(const d of[-2,2])cyl(w,0x808a90,.25,.25,16,x+d,0,z)}
if(i==5){/* Banyuwangi: kayu beratap rumput */hall(0x8a5a36,L*.85,H*.7);roof(0x4f8f3a,[[-D/2-3,0],[D/2+3,0],[D/2+3,2],[-D/2-3,9]],L*.4,c.x-L*.22,H*.7);roof(0x3f7c31,[[-D/2-3,0],[D/2+3,0],[D/2+3,9],[-D/2-3,2]],L*.4,c.x+L*.22,H*.7);for(let k=-18;k<=18;k++)box(t,0x6b4226,.5,H*.7,.8,c.x+k*L*.023,0,c.z-D/2-.6);const[x,z]=tower(0x8a5a36,2.8,22,0x4f8f3a)}
return[t,w]}
/* model */
const FILES={bush:'bush-plane.glb',tour:'touring-single.glb',apt:'airport-gate-and-apron.glb',jet:'g3.glb'};
const load=id=>new Promise((ok,no)=>new T.GLTFLoader().load(FILES[id],g=>ok(g.scene),undefined,no));
const INFO=[{id:'bush',name:'Bush plane',desc:'Roda ekor, cepat lepas landas, lincah',vr:19,max:58,turn:1.15,tilt:.214},{id:'tour',name:'Touring single',desc:'Lebih kencang dan stabil untuk jelajah',vr:27,max:82,turn:.85,tilt:0},{id:'jet',name:'Gulfstream G3',desc:'Jet bisnis, paling cepat',vr:31,max:236,acc:.11,turn:1.05,tilt:0,scale:98,far:1.75}];
const planes=[];let sel=0,state='menu',boxes=[];
function lowest(root){root.updateMatrixWorld(true);let m=1e9;const w=V(0,0,0);(function walk(o){if(o.name==='Propeller')return;if(o.isMesh){const P=o.geometry.attributes.position;for(let i=0;i<P.count;i++){w.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld);if(w.y<m)m=w.y}}o.children.forEach(walk)})(root);return m}
/* roda Gulfstream: pisahkan dari model, lalu lipat (utama ke dalam, depan ke depan) */
function rigGear(root){const legs=[],meshes=[];root.traverse(o=>{if(o.isMesh)meshes.push(o)});
for(const m of meshes){const geo=m.geometry,P=geo.attributes.position,I=geo.index?Array.from(geo.index.array):[...Array(P.count).keys()],ids=new Map(),par=[],w=[];
const find=x=>{while(par[x]!==x)x=par[x]=par[par[x]];return x};
for(let i=0;i<P.count;i++){const s=[P.getX(i),P.getY(i),P.getZ(i)].map(n=>Math.round(n*100)).join();if(!ids.has(s)){ids.set(s,par.length);par.push(par.length)}w[i]=ids.get(s)}
for(let t=0;t<I.length;t+=3){const r=find(w[I[t]]);par[find(w[I[t+1]])]=r;par[find(w[I[t+2]])]=r}
const box=new Map();for(let i=0;i<P.count;i++){const r=find(w[i]);if(!box.has(r))box.set(r,new T.Box3());box.get(r).expandByPoint(V(P.getX(i),P.getY(i),P.getZ(i)))}
const leg=new Map();for(const[r,{min:a,max:b}]of box){if(b.y>1.95)continue;
if(a.z>8.4&&b.z<9.9&&a.x>-.45&&b.x<.45)leg.set(r,0);else if(a.z>-1.9&&b.z<-.55&&Math.min(Math.abs(a.x),Math.abs(b.x))>.8&&Math.max(Math.abs(a.x),Math.abs(b.x))<3)leg.set(r,a.x>0?1:-1)}
const keep=[],cut={};for(let t=0;t<I.length;t+=3){let s=leg.get(find(w[I[t]]));if(s===undefined){const v=[I[t],I[t+1],I[t+2]];if(v.every(i=>Math.abs(P.getX(i))<1&&P.getZ(i)>7.5&&P.getZ(i)<11)&&v.some(i=>P.getY(i)<1.3))s=2}(s===undefined?keep:cut[s]=cut[s]||[]).push(I[t],I[t+1],I[t+2])}
geo.setIndex(keep);
for(const key in cut){const s=+key,c=s==2?V(0,1.34,9.1):s?V(s*2.25,1.86,-1.2):V(0,1.8,9.1),gg=new T.BufferGeometry();for(const n in geo.attributes)gg.setAttribute(n,geo.attributes[n]);gg.setIndex(cut[key]);
const part=new T.Mesh(gg,m.material),piv=new T.Group();part.position.copy(c).negate();part.castShadow=m.castShadow;part.frustumCulled=false;piv.position.copy(c);piv.add(part);m.add(piv);legs.push([piv,s])}}
return legs}
let gearDown=true,gearPos=0,gearJarak=0;
function moveGear(dt,a){if(!a.gear)return;let want=gearDown;
const D=A[near()],jarak=Math.hypot(p.x-D.x,p.z-D.z-RZ),dekati=jarak<gearJarak-.01;gearJarak=jarak;
if(!air)want=true;else if(jarak<3500&&p.y<260&&vsp<=.5&&(dekati||auto=='ld'))want=true;else if(p.y>15&&vsp>.5)want=false;else if(p.y<90&&vsp<-1)want=true;
if(state!='fly'){want=true;gearPos=0}else if(want!==gearDown)say(want?'Roda keluar':'Roda masuk',2);
gearDown=want;gearPos=clamp(gearPos+(want?-dt:dt)/3,0,1);
for(const[g,s]of a.gear){g.visible=gearPos<1;if(s==2)g.scale.y=Math.max(.001,1-clamp((gearPos-.75)/.25,0,1));else if(s)g.rotation.z=-s*gearPos*Math.PI/2;else g.rotation.x=-gearPos*Math.PI/2}}
/* cat dan nomor registrasi untuk pesawat baling-baling */
const PAINT={bush:['Paint_Yellow','Paint_Black','PK-DWA',-3.3],tour:['Paint_White','Paint_Teal','PK-DWB',-2.5]};
function rigJet(scene){let d={c1:'#ffffff',reg:'PK-DWH'};try{Object.assign(d,JSON.parse(localStorage.getItem('cat2-jet')))}catch(e){}
const list=[];scene.traverse(o=>{const m=o.isMesh&&o.material;if(m&&m.map&&m.map.image&&!list.includes(m))list.push(m)});
/* tekstur cat: yang punya garis biru dan nomor di kotak ini */
const src=list.find(m=>{const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.drawImage(m.map.image,0,0,1024,1024);const q=x.getImageData(62,50,24,72).data;let n=0;for(let i=0;i<q.length;i+=4)if(q[i+2]>q[i]+30)n++;m.userData.base=c;return n>40});
let cv,x;if(src){cv=document.createElement('canvas');cv.width=cv.height=1024;x=cv.getContext('2d');src.map.image=cv}
const apply=()=>{list.forEach(m=>m.color.set(d.c1).convertSRGBToLinear());if(!src)return;x.drawImage(src.userData.base,0,0);
for(const[cx,a]of[[74,-1],[218,1]]){x.fillStyle='#f0f0f0';x.fillRect(cx-12,50,24,72);x.save();x.translate(cx,86);x.rotate(a*Math.PI/2);x.fillStyle='#0f3a60';x.font='700 17px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(d.reg,0,0,70);x.restore()}src.map.needsUpdate=true};
apply();return{d,set(k,v){d[k]=v;apply();try{localStorage.setItem('cat2-jet',JSON.stringify(d))}catch(e){}}}}
/* pilot di kursi kiri, posisinya mengikuti kaca pintu */
function addPilot(scene){const box=new T.Box3();scene.traverse(o=>{if(o.isMesh&&o.material.name==='Glass'&&/Door/.test(o.name+' '+o.parent.name))box.expandByObject(o)});if(box.isEmpty())return;
const g=new T.Group(),add=(geo,col,x,y,z)=>{const m=new T.Mesh(geo,new T.MeshLambertMaterial({color:new T.Color(col).convertSRGBToLinear()}));m.position.set(x,y,z);g.add(m);return m},B=(a,b,c)=>new T.BoxGeometry(a,b,c);
add(new T.SphereGeometry(.14,14,12),0xd9a066,0,0,0);add(new T.SphereGeometry(.146,14,8,0,Math.PI*2,0,Math.PI*.42),0x22150d,0,.008,-.012);
add(B(.22,.05,.03),0x111111,0,.015,.133);add(new T.TorusGeometry(.155,.022,6,14,Math.PI),0x222222,0,0,0);for(const s of[-1,1])add(B(.05,.1,.08),0x222222,s*.15,-.01,0);
add(new T.CylinderGeometry(.13,.18,.42,10),0xf4f4f4,0,-.35,0);add(B(.04,.2,.02),0x16283c,0,-.27,.14);for(const s of[-1,1]){add(B(.09,.08,.3),0xf4f4f4,s*.17,-.34,.13);add(B(.1,.02,.06),0xe8b400,s*.11,-.17,.02)}
const c=box.getCenter(V());g.position.set(c.x+.24,box.min.y+.25,c.z+.1);scene.add(g)}
function rigCustom(scene,id){const[n1,n2,reg,z0]=PAINT[id],mats=[[],[]];scene.updateMatrixWorld(true);
scene.traverse(o=>{if(o.isMesh){const n=o.material.name;if(n===n1)mats[0].push(o.material);if(n===n2)mats[1].push(o.material)}});
const hex=a=>'#'+a[0].color.clone().convertLinearToSRGB().getHexString();
let d={c1:'#ffffff',c2:'#ffffff',reg};try{Object.assign(d,JSON.parse(localStorage.getItem('cat2-'+id)))}catch(e){}
const cv=document.createElement('canvas');cv.width=512;cv.height=112;const tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;tex.anisotropy=8;
const cx=new T.Box3().setFromObject(scene).getCenter(V()).x,ray=new T.Raycaster(),hit=(s,y,z)=>{ray.set(V(cx+s*4,y,z),V(-s,0,0));const h=ray.intersectObject(scene,true)[0];return h&&Math.abs(h.point.x-cx)>.1?h.point.x:null};
const ys=[];for(let y=.3;y<3;y+=.04)if(hit(1,y,z0)!==null)ys.push(y);const yc=ys.length?(ys[0]+ys[ys.length-1])/2:1.4,decals=[];
for(const s of[1,-1]){const geo=new T.PlaneGeometry(1,1,24,6),P=geo.attributes.position;let last=cx+s*.35;
for(let i=0;i<P.count;i++){const u=P.getX(i),y=yc+P.getY(i)*.34,z=z0-s*u*1.55,x=hit(s,y,z);if(x!==null)last=x;P.setXYZ(i,last+s*.015,y,z)}
const m=new T.Mesh(geo,new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));decals.push(m)}
decals.forEach(m=>scene.add(m));addPilot(scene);
const apply=()=>{[d.c1,d.c2].forEach((c,i)=>mats[i].forEach(m=>m.color.set(c).convertSRGBToLinear()));
const k=new T.Color(d.c1),x=cv.getContext('2d');x.clearRect(0,0,512,112);x.font="700 96px 'Barlow Condensed',sans-serif";x.textAlign='center';x.textBaseline='middle';x.fillStyle=k.r*.3+k.g*.6+k.b*.1>.45?'#14202b':'#ffffff';x.fillText(d.reg,256,60,500);tex.needsUpdate=true};
apply();if(document.fonts)document.fonts.load("700 96px 'Barlow Condensed'").then(apply).catch(()=>{});
return{d,set(key,val){d[key]=val;apply();try{localStorage.setItem('cat2-'+id,JSON.stringify(d))}catch(e){}}}}
function showCustom(){const c=planes[sel].cst;$('cst').hidden=!c;if(c)if(c){$('c2').parentNode.hidden=!('c2' in c.d);for(const k in c.d)$(k).value=c.d[k]}}
for(const k of['c1','c2','reg'])$(k).oninput=()=>{const c=planes[sel]&&planes[sel].cst;if(c)c.set(k,k=='reg'?$(k).value.toUpperCase():$(k).value)};
function prep(scene,info){const cst=PAINT[info.id]?rigCustom(scene,info.id):info.id=='jet'?rigJet(scene):null;if(info.scale){scene.scale.multiplyScalar(info.scale);scene.updateMatrixWorld(true)}const g=new T.Group(),lvl=new T.Group(),bx=new T.Box3().setFromObject(scene),c=bx.getCenter(V());scene.position.set(-c.x,0,-c.z);lvl.add(scene);const y0=lowest(lvl);lvl.rotation.x=info.tilt;const y1=lowest(lvl);lvl.rotation.x=0;lvl.position.y=-y0;g.add(lvl);g.rotation.order='YXZ';scene.traverse(o=>{if(o.isMesh)o.castShadow=true});S.add(g);
const part=re=>{const a=[];scene.traverse(o=>{if(re.test(o.name))a.push([o,o.quaternion.clone()])});return a};
return{...info,cst,g,lvl,y0,y1,prop:part(/^Propeller$/),al:part(/^Aileron_L$/),ar:part(/^Aileron_R$/),el:part(/^Elevator/),ru:part(/^Rudder$/),fl:part(/^Flap/),gear:info.id=='jet'?rigGear(scene):null}}
/* banner tarik di belakang pesawat */
const BL=18,BH=2.3,bgeo=new T.PlaneGeometry(BL,BH,30,1);bgeo.rotateY(Math.PI/2);bgeo.translate(0,1.7,-9-BL/2);const bbase=bgeo.attributes.position.array.slice();
const bcv=document.createElement('canvas');bcv.width=1024;bcv.height=132;const tf=new T.CanvasTexture(bcv),tb_=new T.CanvasTexture(bcv);tb_.repeat.x=-1;tb_.offset.x=1;tb_.wrapS=T.RepeatWrapping;for(const t of[tf,tb_]){t.encoding=T.sRGBEncoding;t.anisotropy=8}
const banner=new T.Group();for(const[map,side]of[[tf,T.FrontSide],[tb_,T.BackSide]]){const m=new T.Mesh(bgeo,new T.MeshBasicMaterial({map,side,toneMapped:false}));m.frustumCulled=false;banner.add(m)}
for(const y of[1.7+BH/2,1.7-BH/2])banner.add(new T.Line(new T.BufferGeometry().setFromPoints([V(0,1.4,-3.4),V(0,y,-9)]),new T.LineBasicMaterial({color:0x222222})));
let hasBanner=false,blen=BL;const bz0=bbase.slice();
function paint(){const text=$('bt').value.trim(),st=+$('bs').value,g=bcv.getContext('2d');hasBanner=!!text||st==1;banner.visible=hasBanner;
const C=['#ffb000','#ffffff','#1763b6','#d5162b','#1b8a4b','#7b3fb5','#e8468a','#14202b','#ffffff','#10b5c9','#f26a1b'],F="700 92px 'Barlow Condensed',sans-serif";
g.font=F;const w=Math.round(clamp(g.measureText(text).width+90,330,2048));if(bcv.width!==w){bcv.width=w;tf.dispose();tb_.dispose()}
blen=w*BH/132;const P=bgeo.attributes.position;for(let i=0;i<P.count;i++){const z=-9+(bz0[i*3+2]+9)*blen/BL;bbase[i*3+2]=z;P.setZ(i,z)}P.needsUpdate=true;
g.fillStyle=C[st];g.fillRect(0,0,w,132);if(st==1){g.fillStyle='#d5162b';g.fillRect(0,0,w,66)}
g.font=F;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(st==1){g.lineWidth=10;g.strokeStyle='#14202b';g.strokeText(text,w/2,70,w-40)}g.fillStyle=[0,8].includes(st)?'#14202b':'#fff';g.fillText(text,w/2,70,w-40);tf.needsUpdate=tb_.needsUpdate=true;
try{localStorage.setItem('banner',JSON.stringify([$('bt').value,st]))}catch(e){}}
try{const d=JSON.parse(localStorage.getItem('banner'));if(d){$('bt').value=d[0];$('bs').value=d[1]}}catch(e){}
$('bt').oninput=paint;$('bs').onchange=paint;paint();if(document.fonts)document.fonts.load("700 92px 'Barlow Condensed'").then(paint).catch(()=>{});
function wave(t,pitch){const P=bgeo.attributes.position;for(let i=0;i<P.count;i++){const z=bbase[i*3+2],d=(-9-z)/blen;P.setX(i,Math.sin(z*.55+t*.009)*.6*d)}P.needsUpdate=true;banner.rotation.x=pitch}
const q=new T.Quaternion(),turnPart=(a,ax,v)=>a.forEach(([o,r])=>o.quaternion.copy(r).multiply(q.setFromAxisAngle(ax,v)));
const X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1);
/* keadaan */
let tdv=0,vsp=0,flash=0,flashText='';const say=(t,n=4)=>{flashText=t;flash=n};
let p,v,hdg,pit,rol,thr,air,flaps=0,view=0,spin=0;const k={},joy={x:0,y:0};let brake=false;
function reset(){dest=1;if($('dst'))$('dst').textContent='Tujuan: Juanda';flaps=0;vsp=0;flash=0;$('flap').textContent='Flap: naik';p=V(-300,0,RZ);v=0;hdg=Math.PI/2;pit=rol=thr=0;air=false;$('t').value=0;$('end').hidden=true;cam.position.set(-325,9,RZ)}
let parked=[];function choose(i){sel=i;showCustom();parked.forEach(q=>boxes.splice(boxes.indexOf(q),1));parked=[];[...$('pick').children].forEach((b,j)=>b.setAttribute('aria-pressed',i==j));
let n=0;planes.forEach((a,j)=>{a.lvl.rotation.x=0;a.lvl.position.y=-a.y0;if(j==i){a.g.rotation.set(0,2.3,0);a.g.position.set(-300,0,RZ);return}
/* yang lain parkir; jet mengambil kotak parkir yang lebar */
const big=a.id=='jet'||(planes[i].id=='jet'&&!n),x=big?62:45,z=big?-9:14,r=big?12:6;if(!big||planes[i].id=='jet')n++;a.g.rotation.set(0,Math.PI,0);a.g.position.set(x,0,z);
const bx=new T.Box3(V(x-r,0,z-r),V(x+r,a.id=='jet'?8:3,z+r));parked.push(bx);boxes.push(bx)})}
INFO.forEach((f,i)=>{const b=document.createElement('button');b.innerHTML=`<b>${f.name}</b><span>${f.desc}</span>`;b.onclick=()=>planes[2]&&choose(i);$('pick').append(b)});
(async()=>{try{const ap=await load('apt');ap.position.y=-2;const asphalt=new T.MeshLambertMaterial({color:C(0x50565c)});ap.traverse(o=>{if(!o.isMesh)return;const n=o.material.name;if(/Grass_Field|^Apron$|Pavement|Taxiway|Road_Asphalt/.test(n))o.material=asphalt;else if(/Line|Apron_(Yellow|Red)/.test(n))Object.assign(o.material,{polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-4})});S.add(ap);ap.updateMatrixWorld(true);ap.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});
ap.traverse(o=>{if(o.parent&&o.parent.name==='Airport_Gate_And_Apron'&&!/Ground|Edge_Light/.test(o.name))boxes.push(Object.assign(new T.Box3().setFromObject(o),{name:o.name}))});
await document.fonts.load("700 100px 'Barlow Condensed'").catch(()=>{});
const e=document.createElement('canvas');e.width=1024;e.height=160;const g=e.getContext('2d');g.fillStyle='#0c1b2a';g.fillRect(0,0,1024,160);g.fillStyle='#ffb000';g.fillRect(0,146,1024,14);g.fillStyle='#fff';g.font="700 116px 'Barlow Condensed',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText('DAWUHAN AIRPORT',512,78,980);
const n1=S.children.length;const tex=new T.CanvasTexture(e);tex.encoding=T.sRGBEncoding;tex.anisotropy=8;const term=new T.Box3().setFromObject(ap.getObjectByName('Terminal_Pier_0')),tc=term.getCenter(V()),sg=add(new T.PlaneGeometry(52,8.1),new T.MeshBasicMaterial({map:tex,toneMapped:false}),tc.x,term.max.y+5,term.min.z+1,Math.PI);
add(new T.BoxGeometry(52.4,8.5,.5),M(0x39444d),tc.x,term.max.y+5,term.min.z+1.35);
for(const x of[-22,22])add(new T.BoxGeometry(.6,5,.6),M(0x39444d),tc.x+x,term.max.y+1,term.min.z+1.4);boxes.push(new T.Box3().setFromObject(sg).expandByScalar(.5));
const signs=S.children.slice(n1),n2=boxes.length,base2=boxes.slice(0,n2);
A.forEach((a,i)=>{if(!i){apg[0].add(ap,...signs);return}
const c=document.createElement('canvas');c.width=1024;c.height=160;const g=c.getContext('2d');g.fillStyle='#0c1b2a';g.fillRect(0,0,1024,160);g.fillStyle='#ffb000';g.fillRect(0,146,1024,14);g.fillStyle='#fff';g.font="700 100px 'Barlow Condensed',sans-serif";g.textAlign='center';g.textBaseline='middle';g.fillText(a.s,512,78,980);
const tx=new T.CanvasTexture(c);tx.encoding=T.sRGBEncoding;tx.anisotropy=8;/* pesawat parkir berbeda tiap bandara */
const gone=[null,/^$/,/^Wide_Body|^Jet_Bridge/,/^Narrow_Body/,/^Wide_Body|^Narrow_Body|^Jet_Bridge|^Regional/,/^Wide_Body|^Jet_Bridge/][i],drop=n=>/^Terminal|^Control_Tower/.test(n)||gone.test(n);
const copy=ap.clone(true);const out=[];copy.traverse(o=>{if(o.parent&&o.parent.name==='Airport_Gate_And_Apron'&&drop(o.name))out.push(o)});out.forEach(o=>o.parent.remove(o));apg[i].add(copy);
const parts=terminal(i,term,new T.Box3().setFromObject(ap.getObjectByName('Control_Tower_1')));apg[i].add(...parts);apg[i].updateMatrixWorld(true);parts.forEach(g=>boxes.push(new T.Box3().setFromObject(g)));
signs.forEach(o=>{const m=o.clone();m.position.x=tc.x+(o.position.x-tc.x)*.65;m.position.y=o.position.y+5;m.position.z=term.min.z-4+(o.position.z-term.min.z-1);m.scale.set(.65,.65,.65);if(o===sg)m.material=new T.MeshBasicMaterial({map:tx,toneMapped:false});else if(o.geometry.parameters.height===5){m.scale.set(1,(term.max.y+8)/5,1);m.position.y=(term.max.y+8)/2}apg[i].add(m)});
boxes.push(...base2.filter(q=>q.name&&!drop(q.name)).map(q=>q.clone().translate(V(a.x,0,a.z))))});
for(const f of INFO)planes.push(prep(await load(f.id),f));reset();choose(0);$('go').disabled=false;$('go').textContent='Mulai terbang'}catch(e){$('go').textContent='Gagal memuat. Muat ulang halaman.';console.error(e)}})();
/* suara */
let ac,snd,mute=false;
function audio(){if(ac)return ac.resume();ac=new(window.AudioContext||window.webkitAudioContext)();const sr=ac.sampleRate;
const loop=fill=>{const b=ac.createBuffer(1,sr,sr);fill(b.getChannelData(0));const n=ac.createBufferSource();n.buffer=b;n.loop=true;n.start();return n};
/* 60 ledakan silinder per detik, kuat-lemah bergantian seperti mesin 4 silinder */
const eng=loop(d=>{const amp=[1,.72,.9,.62];for(let k=0;k<60;k++){const st=k*sr/60+Math.random()*sr*.0006|0,a=amp[k%4]*(.9+Math.random()*.2);for(let i=0;i<sr/28;i++){const t=i/sr;d[(st+i)%sr]+=a*.4*(Math.sin(6.283*95*t)*Math.exp(-t*90)+.55*Math.sin(6.283*260*t)*Math.exp(-t*150)+.3*Math.sin(6.283*610*t)*Math.exp(-t*260)+(Math.random()*2-1)*.5*Math.exp(-t*320))}}});
const noise=loop(d=>{for(let i=0;i<sr;i++)d[i]=Math.random()*2-1});
const out=ac.createDynamicsCompressor(),master=ac.createGain();master.gain.value=0;master.connect(out).connect(ac.destination);
const chain=(src,type,freq,q)=>{const f=ac.createBiquadFilter(),g=ac.createGain();f.type=type;f.frequency.value=freq;f.Q.value=q;g.gain.value=0;src.connect(f).connect(g).connect(master);return{f,g}};
const prop=ac.createOscillator();prop.type='sawtooth';prop.start();
snd={master,eng,prop,e:chain(eng,'lowpass',1400,.7),p:chain(prop,'lowpass',500,1),w:chain(noise,'bandpass',700,.5),r:chain(noise,'lowpass',140,1)}}
function engine(type){const t=ac.currentTime,to=(a,v_)=>a.setTargetAtTime(v_,t,.12),rate=(.62+thr*.95+v*.0022)*(type=='tour'?1.14:1);
to(snd.master.gain,mute||state!='fly'?0:.9);to(snd.eng.playbackRate,rate);to(snd.prop.frequency,60*rate);
to(snd.e.f.frequency,900+thr*2200);to(snd.e.g.gain,.55+thr*.55);to(snd.p.g.gain,.05+thr*.16);
if(type=='jet'){to(snd.e.g.gain,0);to(snd.prop.frequency,700+thr*1900);to(snd.p.f.frequency,3000);to(snd.p.g.gain,.015+thr*.035);
to(snd.w.f.frequency,220+thr*700+v*4);to(snd.w.g.gain,.3+thr*.8+v*v/40000);to(snd.r.g.gain,!air&&v>2?Math.min(.9,v/30):0);return}to(snd.p.f.frequency,500);
to(snd.w.f.frequency,450+v*14);to(snd.w.g.gain,Math.min(.35,v*v/14000));to(snd.r.g.gain,!air&&v>2?Math.min(.9,v/30):0)}
$('go').onclick=()=>{setAuto(null);reset();state='fly';$('menu').hidden=true;$('hud').hidden=false;audio();document.activeElement.blur()};
$('back').onclick=()=>{$('big').hidden=true;setAuto(null);state='menu';reset();choose(sel);$('menu').hidden=false;$('hud').hidden=true};
let auto=null,leg=0;function setAuto(m){auto=m;leg=0;$('to').classList.toggle('on',m=='to');$('ld').classList.toggle('on',m=='ld')}
$('to').onclick=()=>{if(air||state!='fly')return;const i=near(),B=A[i],lx=p.x-B.x;
if(Math.abs(p.z-B.z-RZ)>14||lx<-340||lx>100||Math.sin(hdg)<.9){const keep=dest;reset();dest=keep;p.set(B.x-300,0,B.z+RZ);cam.position.set(B.x-325,9,B.z+RZ);say('Pesawat dipindahkan ke awal landasan')}
if(dest==i)dest=(i+1)%A.length;showDest();flaps=0;$('flap').textContent='Flap: naik';setAuto('to')};
const showDest=()=>$('dst').textContent='Tujuan: '+A[dest].n;$('dst').onclick=()=>{dest=(dest+1)%A.length;if(!air&&dest==near())dest=(dest+1)%A.length;leg=0;showDest()};
$('side').addEventListener('click',e=>e.target.blur());
$('btns').addEventListener('click',e=>e.target.blur());$('ld').onclick=e=>{e.target.blur();if(air)setAuto(auto=='ld'?null:'ld')};
$('again').onclick=()=>{setAuto(null);reset();state='fly';$('again').blur()};
const toggleFlap=()=>{flaps^=1;$('flap').textContent='Flap: '+(flaps?'turun':'naik')};
$('more').onclick=()=>{const x=$('extra');x.hidden=!x.hidden;$('more').setAttribute('aria-expanded',!x.hidden)};$('clean').onclick=()=>{const on=$('hud').classList.toggle('clean');$('extra').hidden=true;$('clean').setAttribute('aria-pressed',on);$('clean').textContent=on?'Tampilkan HUD':'HUD'};
$('fs').onclick=async()=>{const d=document,e=d.documentElement;try{if(d.fullscreenElement||d.webkitFullscreenElement)await(d.exitFullscreen||d.webkitExitFullscreen).call(d);else await(e.requestFullscreen||e.webkitRequestFullscreen).call(e)}catch(x){say('Layar penuh tidak didukung di aplikasi ini. Coba buka lewat browser.',5)}};
for(const n of['fullscreenchange','webkitfullscreenchange'])document.addEventListener(n,()=>{$('fs').textContent=document.fullscreenElement||document.webkitFullscreenElement?'Keluar layar penuh':'Layar penuh';size()});
const bc=$('big').querySelector('canvas'),bx_=x=>(x+32500)*.0265,bz_=z=>(z+9800)*.0265;
function atlas(){const g=bc.getContext('2d');g.fillStyle='#1d4e73';g.fillRect(0,0,1200,620);for(const P of LAND){g.fillStyle='#5f8a4a';g.beginPath();P.forEach(q=>g.lineTo(bx_(q.x),bz_(q.z)));g.fill()}
for(const q of PEAK){g.fillStyle='#8a7358';g.beginPath();g.moveTo(bx_(q.x),bz_(q.z)-9);g.lineTo(bx_(q.x)+10,bz_(q.z)+7);g.lineTo(bx_(q.x)-10,bz_(q.z)+7);g.fill();txt(g,q.n,bx_(q.x),bz_(q.z)+22,15,'#e3d5bd')}
for(const q of CITY){g.fillStyle='#fff';g.fillRect(bx_(q.x)-3,bz_(q.z)-3,6,6);txt(g,q.n,bx_(q.x),bz_(q.z)-7,17)}
A.forEach((a,i)=>{g.fillStyle=i==dest?'#ffb000':'#ff5f4a';g.beginPath();g.arc(bx_(a.x),bz_(a.z),11,0,7);g.fill();txt(g,'✈ '+a.n,bx_(a.x),bz_(a.z)+32,24,'#ffd36b')});
g.fillStyle='#4de1ff';g.beginPath();g.arc(bx_(p.x),bz_(p.z),7,0,7);g.fill()}
$('atlas').onclick=()=>{$('big').hidden=false;atlas()};$('shut').onclick=()=>$('big').hidden=true;
bc.onclick=e=>{const r=bc.getBoundingClientRect(),k_=Math.min(r.width/1200,r.height/620),x=(e.clientX-r.left-(r.width-1200*k_)/2)/k_,y=(e.clientY-r.top-(r.height-620*k_)/2)/k_;A.forEach((a,i)=>{if(Math.hypot(bx_(a.x)-x,bz_(a.z)-y)<40){dest=i;leg=0;showDest();atlas()}})};
const closeMenu=()=>{$('extra').hidden=true;$('more').setAttribute('aria-expanded',false)};
for(const i of['xc','atlas','fs','back'])$(i).addEventListener('click',closeMenu);
$('more').addEventListener('click',()=>$('bt2').value=$('bt').value);$('bt2').oninput=()=>{$('bt').value=$('bt2').value;paint()};
const orb={a:0,e:.25,d:22},pts=new Map();let moved=0,lastTap=0;
const camLabel=()=>$('cam').textContent='📷 '+['Kejar','Dekat','Samping','Bebas'][view];
function nextView(){view=view>1?0:view+1;camLabel()}
$('cam').onclick=nextView;
for(const i of['flap','dst','cam','snd','clean'])$(i).addEventListener('click',()=>{if(i=='flap')$('flap').classList.toggle('on',!!flaps);if(i=='snd')$('snd').classList.toggle('off',mute);if(i!='clean')say(i=='cam'?'Kamera '+['kejar','dekat','samping','bebas'][view]:$(i).textContent,2)});
/* geser atau cubit layar: langsung ke kamera bebas dari posisi kamera saat ini */
function free(){if(view==3)return;const d=cam.position.clone().sub(p);d.y-=1.5;const l=d.length()||22;Object.assign(orb,{a:Math.atan2(d.x,d.z),e:Math.asin(clamp(d.y/l,-.15,.99)),d:clamp(l,7,250)});view=3;camLabel();say('Kamera bebas. Tekan tombol kamera untuk kembali',3)}
const zoom=f=>orb.d=clamp(orb.d*f,7,250),C_=R.domElement;
C_.addEventListener('pointerdown',e=>{if(state=='menu')return;C_.setPointerCapture(e.pointerId);if(!pts.size)moved=0;else moved=99;pts.set(e.pointerId,[e.clientX,e.clientY])});
C_.addEventListener('pointermove',e=>{const o=pts.get(e.pointerId);if(!o)return;const n=[e.clientX,e.clientY];
moved+=Math.hypot(n[0]-o[0],n[1]-o[1]);pts.set(e.pointerId,n);if(moved<10)return;free();
if(pts.size==1){orb.a-=(n[0]-o[0])*.008;orb.e=clamp(orb.e+(n[1]-o[1])*.006,-.15,1.45)}
else{const q=[...pts].find(x=>x[0]!=e.pointerId)[1];zoom(Math.hypot(o[0]-q[0],o[1]-q[1])/Math.max(1,Math.hypot(n[0]-q[0],n[1]-q[1])))}});
/* ketuk dua kali: sembunyikan atau tampilkan HUD */
C_.addEventListener('pointerup',e=>{if(!pts.delete(e.pointerId)||pts.size||moved>=10)return;if(e.timeStamp-lastTap<350){$('clean').click();lastTap=0}else lastTap=e.timeStamp});
for(const n of['pointercancel','lostpointercapture'])C_.addEventListener(n,e=>pts.delete(e.pointerId));
C_.addEventListener('wheel',e=>{e.preventDefault();if(state=='menu')return;free();zoom(e.deltaY>0?1.12:.89)},{passive:false});
$('flap').onclick=toggleFlap;$('snd').onclick=()=>{mute=!mute;$('snd').textContent='Suara: '+(mute?'mati':'nyala')};
addEventListener('keydown',e=>{if(state=='menu'||e.target.id=='bt2')return;k[e.code]=1;if(/Arrow|Space/.test(e.code))e.preventDefault();if(!e.repeat){if(e.code=='KeyC')nextView();if(e.code=='KeyF')toggleFlap();if(e.code=='KeyR')$('again').click()}});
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
let tx=-1500,tz=RZ,alt=Math.hypot(lx+1500,side)>4500?650:90;
if(leg){tx=lx+320;alt=lx<-230?clamp((-230-lx)*.11,0,90):-4;flaps=lx>-800?1:0;$('flap').textContent='Flap: '+(flaps?'turun':'naik')}
else for(const d of Math.hypot(lx+1500,side)<700?[0,100]:[0,200,450,700]){const g=ground(p.x+Math.sin(hdg)*d,p.z+Math.cos(hdg)*d);if(g>1)alt=Math.max(alt,g+90)}
note=leg?'Mendekati '+D.n:'Menuju '+D.n;rt=steer(Math.atan2(D.x+tx-p.x,D.z+tz-p.z));
const goal=a.vr*(leg?1.3:Math.hypot(lx+1500,side)>900?2.6:1.5);thr=clamp(goal/(a.max*(flaps?.8:1)),0,1);if(air&&v>goal*1.12)br=true;
apit=Math.asin(clamp((alt-p.y)*.5-(leg&&p.x-A[dest].x<-230&&p.y<88?.11*v:0),leg?-4.5:-9,16)/Math.max(v,20));
if(!air){thr=0;br=true;apit=0;note='Mengerem';if(v<1){setAuto(null);say('Selamat datang di '+A[dest].n)}}}
if(p.x<-30000||p.x>12000||Math.abs(p.z)>12000){rt=steer(Math.atan2(-9000-p.x,-p.z));note='Batas area, pesawat berbalik'}
const vr=a.vr*(flaps?.85:1),want=thr*a.max*(flaps?.8:1);
const v0=v;v+=((want-v)*(want>v?a.acc||.22:.09)-Math.sin(pit)*9.8*.8)*dt;if(auto=='to'&&!air)v=Math.min(v0+a.vr*1.25/7*dt+.0001,a.max);
if(auto=='ld'&&!air){tdv=tdv||v;v=v0-tdv/8.5*dt}else{tdv=0;if(br)v-=(air?6:14)*dt}
if(!air&&auto!='ld'){if(thr<.05)v-=3*dt;if(!onRunway&&v>8)v-=2.5*dt}
v=clamp(v,0,a.max*1.25);
const stall=air&&v<vr*.85;
if(air){rol+=(rt*.65-rol)*Math.min(1,dt*2.6);const tp=stall?-.3:apit!==null?apit:up*.32;pit+=(tp-pit)*Math.min(1,dt*1.6);hdg-=9.8*Math.tan(rol)/Math.max(v,vr)*a.turn*1.7*dt}
else{rol=0;hdg-=rt*dt*.7*clamp(v/8,0,1);
/* manual: hidung terangkat hanya saat joystick ditarik */
const rot=apit!==null?apit:!br&&up>.2&&v>vr?.14:0;pit+=(Math.max(rot,0)-pit)*Math.min(1,dt*2);if(v>vr&&pit>.05&&auto!='ld')air=true}
vsp=air?Math.sin(pit)*v-(v<vr?(vr-v)*.6:0):0;
const ox=p.x,oz=p.z;
p.x+=Math.sin(hdg)*Math.cos(pit)*v*dt;p.z+=Math.cos(hdg)*Math.cos(pit)*v*dt;p.y=Math.min(p.y+vsp*dt,1500);
const gy=ground(p.x,p.z);if(gy>1&&p.y<gy)return crash('Menabrak gunung. Naik lebih awal saat mendekati lereng.');
if(air&&p.y<=0&&vsp<=0){if(vsp<-8||Math.abs(rol)>.4||pit<-.22)return crash('Mendarat terlalu keras. Turun pelan dengan sayap datar.');air=false;pit=0;p.y=0;
if(auto!='ld')say((vsp>-2.5?'Pendaratan mulus, ':'Pendaratan agak keras, ')+Math.abs(vsp).toFixed(1)+' m/s')}
p.y=Math.max(p.y,0);
if(p.y<1&&!onLand(p.x,p.z))return crash('Pesawat jatuh ke laut.');
if(p.y<10&&trees.some(t=>Math.abs(t[0]-p.x)<3&&Math.abs(t[1]-p.z)<3))return crash('Menabrak pohon atau bangunan.');
const pt=V(p.x,p.y+1.2,p.z);if(boxes.some(b=>b.containsPoint(pt))){if(!air&&v<8){p.x=ox;p.z=oz;v=0;say('Terhalang. Tekan R untuk kembali ke landasan',2)}else return crash('Menabrak benda di bandara.')}
flash-=dt;
$('msg').textContent=stall?'Terlalu lambat, tambah gas':flash>0?flashText:note||(!air&&v<3?'Tekan Lepas landas, atau tahan W':!air&&!auto&&thr>.75&&v>planes[sel].vr?'Dorong joystick ke atas untuk terbang':'');$('msg').hidden=!$('msg').textContent;
$('t').value=thr*100;$('tp').textContent=Math.round(thr*100)+'%';
$('to').disabled=air;$('ld').disabled=!air&&auto!='ld';
turnPart(a.al,X,rt*.35);turnPart(a.ar,X,-rt*.35);turnPart(a.el,X,up*.35);turnPart(a.ru,Y,rt*.3)}
/* lama terbang pilihan */
let trip=0,warp=1,wasLd=false;
function step(dt,a){const ld=auto=='ld';if(ld&&!wasLd)trip=0;wasLd=ld;
const want=+$('dur').value*60,D=A[dest],far=Math.hypot(p.x-D.x+1500,p.z-D.z-RZ),cruise=ld&&!leg&&far>500;let goal=1,left=0;
if(ld)trip+=dt;
if(cruise){const app=1270/(a.vr*1.3)+4;if(want){goal=clamp(far/(Math.max(v,a.vr)*Math.max(want-trip-app,4)),.2,10);left=Math.max(want-trip,app+far/(Math.max(v,a.vr)*10))}else left=app+far/(a.vr*2.3)}
warp=cruise&&air?warp+(goal-warp)*Math.min(1,dt*2):1;
for(let t=dt*warp;t>1e-6&&state=='fly';t-=.05)fly(Math.min(t,.05),a);
if(cruise&&state=='fly'){$('msg').textContent+=' · ±'+Math.floor(left/60)+':'+String(Math.round(left%60)%60).padStart(2,'0');$('msg').hidden=false}}
/* instrumen */
const G=$('pfd').getContext('2d'),N=$('map').getContext('2d');
function txt(g,t,x,y,s,c){g.fillStyle=c||'#f4f8fb';g.font=`700 ${s}px 'Barlow Condensed',sans-serif`;g.textAlign='center';g.fillText(t,x,y)}
function draw(){G.clearRect(0,0,720,110);const h=Math.round(((180-hdg*180/Math.PI)%360+360)%360);
[['km/j',Math.round(v*3.6)],['meter',Math.round(p.y)],['arah',String(h).padStart(3,'0')+'°'],['naik m/s',(vsp>0?'+':'')+vsp.toFixed(1)]].forEach(([l,n],i)=>{txt(G,l,90+i*180,34,28,'#a9bccd');txt(G,n,90+i*180,94,58)});
N.clearRect(0,0,256,256);N.save();N.translate(128,128);N.rotate(hdg-Math.PI);const m=.07,px=x=>(x-p.x)*m,pz=z=>(z-p.z)*m;
N.strokeStyle='#d8c98a';N.lineWidth=3;for(const P of LAND){N.beginPath();P.forEach(q=>N.lineTo(px(q.x),pz(q.z)));N.closePath();N.stroke()}
for(const q of CITY){N.fillStyle='#ff8a5c';N.fillRect(px(q.x)-4,pz(q.z)-4,8,8)}
for(const q of hills){N.fillStyle='#5d7568';N.beginPath();N.arc(px(q.x),pz(q.z),q.r*m,0,7);N.fill()}
for(const q of A){N.fillStyle='#fff';N.fillRect(px(q.x-340),pz(q.z+RZ)-3,800*m,6);N.fillStyle='#8fa3b5';N.fillRect(px(q.x-80),pz(q.z-60),160*m,120*m)}N.restore();
let dx=A[dest].x-p.x,dz=A[dest].z+RZ-p.z,d=Math.hypot(dx,dz),r=Math.atan2(dx,dz)-hdg;const e=Math.min(d*m,105);N.fillStyle='#ffb000';N.beginPath();N.arc(128-Math.sin(r)*e,128-Math.cos(r)*e,8,0,7);N.fill();
N.fillStyle='#fff';N.beginPath();N.moveTo(128,112);N.lineTo(139,142);N.lineTo(117,142);N.fill();txt(N,A[dest].n.toUpperCase(),128,34,24,'#ffb000');txt(N,d<1000?Math.round(d)+' m':(d/1000).toFixed(1)+' km',128,228,28)}
let last=0;R.setAnimationLoop(t=>{const dt=Math.min((t-last)/1000,.05);last=t;const a=planes[sel];if(!a||planes.length<INFO.length){R.render(S,cam);return}
if(state=='fly')step(dt,a);
if(banner.parent!==a.g)a.g.add(banner);banner.position.z=a.id=='jet'?-10:0;wave(t,state=='menu'?0:pit);
spin+=dt*(state=='fly'?8+thr*45:0);turnPart(a.prop,Z,spin);turnPart(a.fl,X,flaps*.5);moveGear(dt,a);
if(state=='menu'){const an=t/9000,d=(innerWidth<innerHeight?27:18)*(hasBanner?1.4:1)*(a.far||1);a.lvl.rotation.x=0;cam.position.set(-300+Math.sin(an)*d,6,RZ+Math.cos(an)*d);cam.lookAt(-300-(hasBanner?5:0),innerHeight<700?-1:-2,RZ+(hasBanner?5:0))}
else{a.g.position.copy(p);a.g.rotation.set(-pit,hdg,rol);if(air)a.g.rotation.z+=Math.sin(t/430)*.008;else if(v>4)a.g.position.y+=Math.sin(t/37)*.012*Math.min(v/20,1);
/* roda ekor: datar saat melaju */
const lv=air?1:clamp((v-6)/10,0,1);a.lvl.rotation.x=a.tilt*lv;a.lvl.position.y=-(a.y0+(a.y1-a.y0)*lv);
const f=V(Math.sin(hdg),0,Math.cos(hdg)),far=(cam.aspect<1?1.4:1)*(a.far||1),side=(hasBanner?34:20)*(a.far||1),want=view==2?p.clone().add(V(f.z*side,4,-f.x*side)).addScaledVector(f,hasBanner?-11:0):p.clone().addScaledVector(f,(view?-9:-18)*far).add(V(0,(view?3.5:6-pit*8)*far,0));
if(view==3){cam.position.set(p.x+Math.sin(orb.a)*Math.cos(orb.e)*orb.d,Math.max(.8,p.y+1.5+Math.sin(orb.e)*orb.d),p.z+Math.cos(orb.a)*Math.cos(orb.e)*orb.d);cam.lookAt(p.x,p.y+1.5,p.z)}else{want.y=Math.max(want.y,1.5);cam.position.lerp(want,1-Math.exp(-dt*(view==2?20:7)));cam.position.addScaledVector(f,v*warp*dt*Math.exp(-dt*7));const la=view==2&&hasBanner?-11:8;cam.lookAt(p.x+f.x*la,p.y+2+Math.sin(pit)*8,p.z+f.z*la);}
draw()}
if(ac)engine(a.id);
const c=state=='menu'?V(-300,0,RZ):p;sun.target.position.copy(c);sun.position.copy(c).add(V(-133,200,-80));sky.position.copy(cam.position);
apg.forEach((g,i)=>g.visible=Math.hypot(cam.position.x-A[i].x,cam.position.z-A[i].z)<5000);
R.render(S,cam)});
