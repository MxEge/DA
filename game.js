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
/* laut: riak dari normal map tanpa sambungan yang bergerak pelan; makin landai pandangan, makin memantulkan warna langit */
(()=>{const N=256,data=new Uint8Array(N*N*4),TAU=Math.PI*2;let benih=5;const acak=()=>(benih=(benih*16807)%2147483647)/2147483647;
const gel=[];while(gel.length<28){const i=Math.round((acak()-.5)*24),j=Math.round((acak()-.5)*24),f=Math.hypot(i,j);if(f>=2)gel.push([i,j,acak()*TAU,.55/Math.pow(f,.75)/TAU])}
for(let y=0;y<N;y++)for(let x=0;x<N;x++){let dx=0,dy=0;for(const[i,j,f,a]of gel){const c=Math.cos(TAU*(i*x+j*y)/N+f)*a*TAU/Math.hypot(i,j)*.5;dx+=c*i;dy+=c*j}
const l=Math.hypot(dx,dy,1),n=(y*N+x)*4;data[n]=(-dx/l*.5+.5)*255;data[n+1]=(-dy/l*.5+.5)*255;data[n+2]=(1/l*.5+.5)*255;data[n+3]=255}
const riak=new T.DataTexture(data,N,N,T.RGBAFormat);riak.wrapS=riak.wrapT=T.RepeatWrapping;riak.repeat.set(1100,733);riak.magFilter=T.LinearFilter;riak.minFilter=T.LinearMipmapLinearFilter;riak.generateMipmaps=true;riak.anisotropy=8;riak.needsUpdate=true;
const bahan=new T.MeshPhongMaterial({color:C('#175a80'),specular:C('#2f4a58'),shininess:55,normalMap:riak,normalScale:new T.Vector2(.38,.38)});
bahan.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace('#include <fog_fragment>','float pantul=pow(1.0-clamp(dot(normalize(vViewPosition),normal),0.0,1.0),4.0);\ngl_FragColor.rgb=mix(gl_FragColor.rgb,fogColor,pantul*.75);\n#include <fog_fragment>')};
const laut=add(new T.PlaneGeometry(90000,60000,180,120),bahan,0,-1.6,-10000);laut.rotation.x=-Math.PI/2;
(function alir(t){requestAnimationFrame(alir);riak.offset.set((t*.000018)%1,(t*.000031)%1)})(0)})();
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
const stop=[[0,0x6d9a45],[.2,0x4a7c33],[.45,0x37622f],[.68,0x5d6b43],[.84,0x7a7060],[1,0x8d847a]].map(([f,c])=>[f,C(c)]);
const TINGGI={Semeru:3676,Bromo:2329,Arjuno:3339,Kelud:1731,Wilis:2563,Raung:3344,Ijen:2769,Argopuro:3088};
function kawah(q,x,z,h,rt){const d=h*.11,dinding=add(new T.CylinderGeometry(rt,rt*.45,d,36,2,true),M(0x6b5a4c,{side:T.BackSide,flatShading:true}),x,h-1-d/2,z);
const warna=q.n=='Semeru'?0xd92b00:q.n=='Ijen'?0x3fc4b4:0x2e2622,dasar=add(new T.CircleGeometry(rt*.46,36),q.n=='Semeru'?new T.MeshBasicMaterial({color:warna}):M(warna),x,h-d,z);dasar.rotation.x=-Math.PI/2;
const e=document.createElement('canvas');e.width=512;e.height=96;const c=e.getContext('2d');c.font='700 46px sans-serif';c.textAlign='center';c.lineWidth=8;c.strokeStyle='#0c1b2a';const t='G. '+q.n+' '+TINGGI[q.n].toLocaleString('id-ID')+' m';c.strokeText(t,256,62);c.fillStyle='#ffe2a8';c.fillText(t,256,62);
const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(e)}));sp.scale.set(300,56,1);sp.position.set(x,h+130,z);S.add(sp)}
hills.forEach(({x,z,h,r},i)=>{const g=new T.CylinderGeometry(i<PEAK.length?r*(PEAK[i].n=='Bromo'?.3:.09):1,r,h,48,18,true),P=g.attributes.position,col=[];for(let j=0;j<P.count;j++){const px=P.getX(j),py=P.getY(j),pz=P.getZ(j),f=py/h+.5,s=Math.atan2(px,pz),
alur=Math.abs(Math.sin(s*7+i+Math.sin(f*7+s*3)*.8))-.6,kasar=Math.sin(s*17+f*31+i)*.5+Math.sin(s*29-f*47)*.5,kaki=1-f*.4,
w=1+(Math.sin(s*3+i*2)*.07+alur*.16+kasar*.035)*kaki*Math.min(1,(1-f)*4)-Math.sin(Math.PI*f)*.07;P.setXYZ(j,px*w,py+(f>.02&&f<.98?kasar*h*.012:0),pz*w);
let v=clamp(f*(h>200?1:.62)+kasar*.05,0,1),k=1;while(k<stop.length-1&&stop[k][0]<v)k++;const c=stop[k-1][1].clone().lerp(stop[k][1],clamp((v-stop[k-1][0])/(stop[k][0]-stop[k-1][0]),0,1)).multiplyScalar(1+alur*.35);col.push(c.r,c.g,c.b)}g.computeVertexNormals();g.setAttribute('color',new T.Float32BufferAttribute(col,3));g.computeVertexNormals();add(g,M(0xffffff,{vertexColors:true}),x,h/2-1,z);if(i<PEAK.length)kawah(PEAK[i],x,z,h,r*(PEAK[i].n=='Bromo'?.3:.09))});
/* lautan pasir, dinding kaldera, dan Gunung Batok di sekitar Bromo */
{const b=PEAK.find(q=>q.n=='Bromo'),R0=b.r*1.4;const pasir=add(new T.CircleGeometry(R0,64),M(0xb7a585),b.x,.5,b.z);pasir.rotation.x=-Math.PI/2;
const g=new T.CylinderGeometry(R0,R0*1.09,55,96,3,true),P=g.attributes.position;for(let j=0;j<P.count;j++)if(P.getY(j)>0){const a=Math.atan2(P.getX(j),P.getZ(j));P.setY(j,P.getY(j)+Math.sin(a*9)*9+Math.sin(a*23)*6)}g.computeVertexNormals();add(g,M(0x5f7a42,{side:T.DoubleSide,flatShading:true}),b.x,27,b.z);
const bt={x:b.x-b.r*.7,z:b.z+b.r*.5,h:b.h*.62,r:b.r*.36};hills.push(bt);const k=new T.ConeGeometry(bt.r,bt.h,28,6),Q=k.attributes.position;for(let j=0;j<Q.count;j++){const a=Math.atan2(Q.getX(j),Q.getZ(j)),w=1+(Math.abs(Math.sin(a*9))-.6)*.18;Q.setX(j,Q.getX(j)*w);Q.setZ(j,Q.getZ(j)*w)}k.computeVertexNormals();add(k,M(0x55703c,{flatShading:true}),bt.x,bt.h/2,bt.z)}
const tr=new T.InstancedMesh(new T.ConeGeometry(3,11,6),M(0x2f6136),3000),m4=new T.Matrix4();let n=0,nTanam=0;
const trees=[];while(n<9000){const c=CITY[n%CITY.length],a=A[n%A.length],near_=n%3,x=(near_?c.x:a.x)+(rnd()-.5)*3200,z=(near_?c.z:a.z)+(rnd()-.5)*3200;const i=n++;if(i%9>2||busy(x,z)||!onLand(x,z))continue;m4.makeTranslation(x,5,z);trees.push([x,z]);tr.setMatrixAt(nTanam++,m4)}tr.count=nTanam;S.add(tr);

const bg=new T.BoxGeometry(1,1,1);bg.translate(0,.5,0);
for(const c of CITY){const im=new T.InstancedMesh(bg,M(0xffffff),c.c),roof=[0xd9d4c8,0xb8603f,0xc9783f,0x8d99a3];let k_=0;for(let i=0;i<c.c;i++){const a=rnd()*6.283,d=Math.sqrt(rnd())*(c.c*1.6+150),x=c.x+Math.cos(a)*d,z=c.z+Math.sin(a)*d,tall=c.c>250&&d<200;if(busy(x,z)||!onLand(x,z))continue;const w=10+rnd()*14,h=tall?20+rnd()*45:5+rnd()*8;m4.makeScale(w,h,w).setPosition(x,0,z);im.setMatrixAt(k_,m4);im.setColorAt(k_++,C(roof[i%4]));if(h<10)trees.push([x,z])}im.count=k_;im.frustumCulled=false;S.add(im);
const e=document.createElement('canvas');e.width=512;e.height=96;const g=e.getContext('2d');g.font='700 60px sans-serif';g.textAlign='center';g.lineWidth=8;g.strokeStyle='#0c1b2a';g.strokeText(c.n,256,66);g.fillStyle='#fff';g.fillText(c.n,256,66);const sp=new T.Sprite(new T.SpriteMaterial({map:new T.CanvasTexture(e)}));sp.scale.set(220,41,1);sp.position.set(c.x,110,c.z);S.add(sp)}
const puff=()=>{const e=document.createElement('canvas');e.width=e.height=128;const g=e.getContext('2d');for(let i=0;i<22;i++){const x=34+Math.random()*60,y=44+Math.random()*40,r=14+Math.random()*22,d=g.createRadialGradient(x,y,0,x,y,r),c=y>68?'214,224,236':'255,255,255';d.addColorStop(0,`rgba(${c},.55)`);d.addColorStop(1,`rgba(${c},0)`);g.fillStyle=d;g.fillRect(0,0,128,128)}const t=new T.CanvasTexture(e);t.encoding=T.sRGBEncoding;return t};
const cms=[puff(),puff(),puff()].map(map=>new T.SpriteMaterial({map,transparent:true,depthWrite:false,opacity:.93}));
const cloud=(m,x,y,z,w,h)=>{const q=new T.Sprite(m);q.position.set(x,y,z);q.scale.set(w,h,1);S.add(q)};
for(let i=0;i<100;i++){const x=-28000+rnd()*38000,y=620+rnd()*320,z=-9000+rnd()*19000,w=170+rnd()*190;for(let j=0;j<5;j++)cloud(cms[(i+j)%3],x+(j-2)*w*.38+rnd()*40,y+(j==2?w*.14:rnd()*20),z+(rnd()-.5)*w,w*(j==2?1.15:.85),w*(j==2?.62:.45))}
const smoke=new T.SpriteMaterial({map:puff(),color:0xb9b4ae,transparent:true,depthWrite:false,opacity:.75});
/* awan: gumpalan dengan puncak bulat dan dasar rata */
cms.forEach((m,n)=>{const e=document.createElement('canvas');e.width=256;e.height=160;const q=e.getContext('2d'),blob=(x,y,r,w)=>{const gr=q.createRadialGradient(x,y,0,x,y,r);gr.addColorStop(0,`rgba(${w},.95)`);gr.addColorStop(.6,`rgba(${w},.6)`);gr.addColorStop(1,`rgba(${w},0)`);q.fillStyle=gr;q.fillRect(x-r,y-r,r*2,r*2)};
for(let i=0;i<9;i++)blob(48+i*20,112-Math.sin(i)*4,30,'205,218,232');for(let i=0;i<22;i++){const t=(i*.618+n*.23)%1,x=45+t*166,tinggi=Math.sin(Math.PI*t)*52;blob(x,108-((i*.37+n*.4)%1)*tinggi,20+Math.sin(Math.PI*t)*20,'255,255,255')}
m.map=new T.CanvasTexture(e);m.map.encoding=T.sRGBEncoding;m.needsUpdate=true});
/* danau bertepi tak beraturan */
{const danau=[];for(let i=0;i<900&&danau.length<16;i++){const r=130+rnd()*220,x=-26000+rnd()*36000,z=-7000+rnd()*16000;if(clear(x,z,r*1.5)||hills.some(h=>Math.hypot(x-h.x,z-h.z)<h.r+r*1.3)||![[0,0],[r,0],[-r,0],[0,r],[0,-r]].every(([a,b])=>onLand(x+a*1.3,z+b*1.3)))continue;danau.push({x,z,r,s:rnd()*7})}
const tepi=(d,t)=>d.r*(1+Math.sin(t*2+d.s)*.22+Math.sin(t*3+d.s*2)*.13+Math.sin(t*7+d.s)*.05);
for(const d of danau)for(const[sk,y,c]of[[1.12,.04,0xb9a878],[1,.07,0x3f93b8],[.66,.1,0x2b769f]]){const s=new T.Shape();for(let i=0;i<=56;i++){const t=i/56*Math.PI*2,q=tepi(d,t)*sk;s[i?'lineTo':'moveTo'](Math.cos(t)*q,Math.sin(t)*q)}const o=new T.Mesh(new T.ShapeGeometry(s),M(c,{polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-4*y*100}));o.rotation.x=-Math.PI/2;o.position.set(d.x,y,d.z);S.add(o)}
/* singkirkan pohon yang berada di air */
const basah=(x,z)=>danau.some(d=>Math.hypot(x-d.x,z-d.z)<tepi(d,Math.atan2(d.z-z,x-d.x))*1.14),mt=new T.Matrix4(),v=V(),nol=new T.Matrix4().makeScale(0,0,0);
for(let i=0;i<tr.count;i++){tr.getMatrixAt(i,mt);v.setFromMatrixPosition(mt);if(basah(v.x,v.z))tr.setMatrixAt(i,nol)}tr.instanceMatrix.needsUpdate=true;
for(let i=trees.length-1;i>=0;i--)if(basah(trees[i][0],trees[i][1]))trees.splice(i,1)}
/* pohon: separuh berdaun rimbun, separuh cemara bertingkat, keduanya berbatang */
{const gabung=bagian=>{const pos=[],col=[];for(const[geo,hex,y,x=0,z=0]of bagian){const g=geo.index?geo.toNonIndexed():geo,P=g.attributes.position,c=C(hex);for(let i=0;i<P.count;i++){const px=P.getX(i),py=P.getY(i),pz=P.getZ(i),acak=1+Math.sin(px*7.1+py*5.3+pz*9.7)*.14,terang=1+clamp(py*.09,-.22,.2);pos.push(px*acak+x,py*acak+y,pz*acak+z);col.push(c.r*terang,c.g*terang,c.b*terang)}}const out=new T.BufferGeometry();out.setAttribute('position',new T.Float32BufferAttribute(pos,3));out.setAttribute('color',new T.Float32BufferAttribute(col,3));out.computeVertexNormals();return out};
const batang=()=>[new T.CylinderGeometry(.35,.55,4,5,1,true),0x6b4a2f,-3.5],daun=r=>new T.IcosahedronGeometry(r,0),tajuk=(r,h)=>new T.ConeGeometry(r,h,7,1,true);
const rimbun=gabung([batang(),[daun(3.1),0x3d7a32,.4],[daun(2.3),0x569440,2.7,.9,.5],[daun(2.2),0x2f682c,-.6,-1.6,-.6]]),cemara=gabung([batang(),[tajuk(3.3,4.6),0x23542c,-.9],[tajuk(2.6,4.2),0x2d6634,1.4],[tajuk(1.7,3.8),0x3a7a3c,3.7]]),bahan=M(0xffffff,{vertexColors:true}),dua=new T.InstancedMesh(cemara,bahan,tr.count),mt=new T.Matrix4(),nol=new T.Matrix4().makeScale(0,0,0);
let nd=0,np=0;for(let i=0;i<tr.count;i++){tr.getMatrixAt(i,mt);if(!mt.elements[0])continue;if((i*7)%10<4)dua.setMatrixAt(np++,mt);else tr.setMatrixAt(nd++,mt)}tr.count=nd;dua.count=np;tr.geometry=rimbun;tr.material=bahan;tr.instanceMatrix.needsUpdate=true;dua.frustumCulled=tr.frustumCulled=false;S.add(dua)}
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
const FILES={bush:'bush-plane.glb',tour:'touring-single.glb',apt:'airport-gate-and-apron.glb',jet:'g3.glb',aero:'aero.glb',heli:'heli.glb',turbo:'turbo.glb',sea:'sea.glb',heli2:'heli2.glb'};
/* unduhan diulang sampai 3 kali; kalau tetap gagal, nama filenya ditampilkan */
const load=id=>new Promise((ok,no)=>{const coba=n=>new T.GLTFLoader().load(FILES[id],g=>ok(g.scene),undefined,e=>{if(n<3)setTimeout(()=>coba(n+1),1500*n);else{window.fileGagal=FILES[id];no(e)}});coba(1)});
const INFO=[{id:'bush',name:'Bush plane',desc:'Roda ekor, cepat lepas landas, lincah',vr:19,max:58,turn:1.15,tilt:.214},{id:'tour',name:'Touring single',desc:'Lebih kencang dan stabil untuk jelajah',vr:27,max:82,turn:.85,tilt:0},{id:'jet',name:'Gulfstream G3',desc:'Jet bisnis, paling cepat',vr:31,max:236,acc:.11,turn:1.05,tilt:0,scale:98,far:1.75},{id:'aero',name:'Aerobatik',desc:'Roll, loop, terbang terbalik',vr:21,max:95,turn:1.5,tilt:.142,scale:.38},{id:'heli',name:'Helikopter',desc:'Naik tegak, bisa melayang',vr:20,max:70,turn:1,tilt:0,far:1.1},{id:'turbo',name:'Turboprop',desc:'Dua mesin, roda bisa dilipat',vr:28,max:160,turn:.95,tilt:0,far:1.2},{id:'sea',name:'Seaplane 172',desc:'Lepas landas dan mendarat di air',vr:23,max:66,turn:1,tilt:0,scale:.245},{id:'heli2',name:'Helikopter ringan',desc:'Kecil, lincah, rotor ekor tertutup',vr:18,max:65,turn:1.2,tilt:0}];
const planes=[];let sel=0,state='menu',boxes=[];
/* hangar lima pintu di belakang deretan pesawat parkir */
{const bahan=c=>new T.MeshLambertMaterial({color:C(c),side:T.DoubleSide}),atap=bahan(0x9aa7b4),dinding=bahan(0xd8d5cc),rangka=bahan(0x1d3a5f),z=RZ-83,pasang=(geo,m,x,y,pz)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,pz);S.add(o);return o};
for(let i=0;i<5;i++){const x=-165+28*i;
const a=pasang(new T.CylinderGeometry(14,14,22,24,1,true,Math.PI/2,Math.PI),atap,x,0,z);a.rotation.x=Math.PI/2;a.scale.z=.75;
/* sumbu lokal z menjadi tinggi setelah diputar */
pasang(new T.CircleGeometry(14,24,0,Math.PI),dinding,x,0,z-11).scale.y=.75;
const l=pasang(new T.TorusGeometry(14,.35,6,32,Math.PI),rangka,x,0,z+11);l.scale.y=.75}
const e=document.createElement('canvas');e.width=1024;e.height=96;const q=e.getContext('2d');q.fillStyle='#16283c';q.fillRect(0,0,1024,96);q.fillStyle='#fff';q.font='bold 64px sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('HANGAR DAWUHAN',512,52);const t=new T.CanvasTexture(e);t.encoding=T.sRGBEncoding;
pasang(new T.PlaneGeometry(40,3.75),new T.MeshBasicMaterial({map:t}),-109,12.6,z+11.5);
boxes.push(new T.Box3(V(-179,0,z-12),V(-39,11,z-9)))}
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
const PAINT={bush:['Paint_Yellow','Paint_Black','PK-DWA',-3.3],tour:['Paint_White','Paint_Teal','PK-DWB',-2.5],aero:['body','body_blue','PK-DWC',-2.7],heli:['Paint_White','Paint_Orange','PK-DWD',-5],turbo:['Paint_White','Paint_Gold','PK-DWT',-3.6],sea:['Meshpart1Mtl','-','PK-DWS',-1.7,1.6,3],heli2:['Paint_Black','Paint_Silver','PK-DWE',-2.6,1.2,2.8]};
function rigJet(scene){let d={c1:'#ffffff',reg:'PK-DWH'};try{Object.assign(d,JSON.parse(localStorage.getItem('cat2-jet')))}catch(e){}
const list=[];scene.traverse(o=>{const m=o.isMesh&&o.material;if(m&&m.map&&m.map.image&&!list.includes(m))list.push(m)});
/* tekstur cat: yang punya garis biru dan nomor di kotak ini */
const src=list.find(m=>{const c=document.createElement('canvas');c.width=c.height=1024;const x=c.getContext('2d');x.drawImage(m.map.image,0,0,1024,1024);const q=x.getImageData(62,50,24,72).data;let n=0;for(let i=0;i<q.length;i+=4)if(q[i+2]>q[i]+30)n++;m.userData.base=c;return n>40});
let cv,x;if(src){cv=document.createElement('canvas');cv.width=cv.height=1024;x=cv.getContext('2d');src.map.image=cv}
const apply=()=>{list.forEach(m=>m.color.set(d.c1).convertSRGBToLinear());if(!src)return;x.drawImage(src.userData.base,0,0);
for(const[cx,a]of[[74,-1],[218,1]]){x.fillStyle='#f0f0f0';x.fillRect(cx-12,50,24,72);x.save();x.translate(cx+(a<0?6:0),86);x.rotate(a*Math.PI/2);/* sisi kanan agak turun agar tidak tertutup lipatan nacelle */x.fillStyle=d.c1.toLowerCase()=='#ffffff'?'#0f3a60':'#05080c';x.font='700 17px Arial,sans-serif';x.textAlign='center';x.textBaseline='middle';x.fillText(d.reg,0,0,70);x.restore()}src.map.needsUpdate=true};
apply();return{d,set(k,v){d[k]=v;apply();try{localStorage.setItem('cat2-jet',JSON.stringify(d))}catch(e){}}}}
/* pilot di kursi kiri, posisinya mengikuti kaca pintu */
function addPilot(scene,id){if(id=='turbo'){/* kokpit: kaca paling depan */const v=V(),pts=[];scene.traverse(o=>{if(o.isMesh&&o.material.name==='Glass'){const P=o.geometry.attributes.position;for(let i=0;i<P.count;i++)pts.push(v.fromBufferAttribute(P,i).applyMatrix4(o.matrixWorld).clone())}});if(!pts.length)return;
const z=pts.reduce((m,q)=>Math.max(m,q.z),-1e9),d=pts.filter(q=>q.z>z-.8),y=d.reduce((s,q)=>s+q.y,0)/d.length;for(const s of[-1,1]){const o=sosok();o.position.set(s*.34,y-.05,z-.75);scene.add(o)}return}const heli=id=='heli',pintu=heli?/Cockpit_Door/:/Door/;const box=new T.Box3();scene.traverse(o=>{if(o.isMesh&&o.material.name==='Glass'&&pintu.test(o.name+' '+o.parent.name))box.expandByObject(o)});if(box.isEmpty())return;
const g=sosok(),c=box.getCenter(V());g.position.set(c.x+(heli?.45:.24),box.min.y+(heli?.3:.25),c.z+(heli?.15:.1));scene.add(g);if(heli){const co=g.clone();co.position.x=c.x-.45;scene.add(co)}}
function sosok(){const g=new T.Group(),add=(geo,col,x,y,z)=>{const m=new T.Mesh(geo,new T.MeshLambertMaterial({color:new T.Color(col).convertSRGBToLinear()}));m.position.set(x,y,z);g.add(m);return m},B=(a,b,c)=>new T.BoxGeometry(a,b,c);
add(new T.SphereGeometry(.14,14,12),0xd9a066,0,0,0);add(new T.SphereGeometry(.146,14,8,0,Math.PI*2,0,Math.PI*.42),0x22150d,0,.008,-.012);
add(B(.22,.05,.03),0x111111,0,.015,.133);add(new T.TorusGeometry(.155,.022,6,14,Math.PI),0x222222,0,0,0);for(const s of[-1,1])add(B(.05,.1,.08),0x222222,s*.15,-.01,0);
add(new T.CylinderGeometry(.13,.18,.42,10),0xf4f4f4,0,-.35,0);add(B(.04,.2,.02),0x16283c,0,-.27,.14);for(const s of[-1,1]){add(B(.09,.08,.3),0xf4f4f4,s*.17,-.34,.13);add(B(.1,.02,.06),0xe8b400,s*.11,-.17,.02)}
return g}
/* warna registrasi: ikut warna garis; kalau kurang kontras dengan badan, pakai versi gelap atau terang dari warna badan */
function warnaReg(c1,c2){const a=new T.Color(c1),b=new T.Color(c2),terang=c=>{const l=c.clone().convertSRGBToLinear();return l.r*.2126+l.g*.7152+l.b*.0722},x=terang(a),y=terang(b);
if((Math.max(x,y)+.05)/(Math.min(x,y)+.05)>=3)return'#'+b.getHexString();const h={};a.getHSL(h);return'#'+a.setHSL(h.h,h.s*.8,x>.18?.16:.93).getHexString()}
function rigCustom(scene,id){const[n1,n2,reg,z0,y1=.3,y2=3]=PAINT[id],mats=[[],[]];scene.updateMatrixWorld(true);
scene.traverse(o=>{if(o.isMesh){const n=o.material.name;if(id=='aero'&&o.material.map){o.material.map=null;o.material.needsUpdate=true}/* lepas corak biru bawaan */if(n===n1||id=='aero'&&n==='body_front'||id=='heli'&&(n==='Paint_Navy'||n==='Paint_Green')||id=='turbo'&&n==='Paint_Navy')mats[0].push(o.material);if(id=='heli2'){if(n==='Paint_Copper')mats[0].push(o.material);if(/^Paint_/.test(n)){o.material.map=null;o.material.metalness=0;o.material.roughness=.55}o.material.metalnessMap=null;o.material.metalness=0;o.material.roughness=.55;o.material.needsUpdate=true}if(n===n2)mats[1].push(o.material)}});
const hex=a=>'#'+a[0].color.clone().convertLinearToSRGB().getHexString();
let d={c1:'#ffffff',c2:'#ffffff',reg};try{Object.assign(d,JSON.parse(localStorage.getItem('cat2-'+id)))}catch(e){}
const cv=document.createElement('canvas');cv.width=512;cv.height=112;const tex=new T.CanvasTexture(cv);tex.encoding=T.sRGBEncoding;tex.anisotropy=8;
/* garis tengah badan: bilah rotor tidak ikut dihitung, supaya sisi kiri dan kanan sama */
const badan=new T.Box3();scene.traverse(o=>{if(o.isMesh&&!/propeller|rotor/i.test(o.name+' '+o.parent.name))badan.expandByObject(o)});
const cx=badan.getCenter(V()).x,ray=new T.Raycaster(),hit=(s,y,z)=>{ray.set(V(cx+s*4,y,z),V(-s,0,0));const h=ray.intersectObject(scene,true)[0];return h&&(h.point.x-cx)*s>.05?h.point.x:null};
const ys=[];for(let y=y1;y<y2;y+=.04)if(hit(1,y,z0)!==null)ys.push(y);const yc=ys.length?(ys[0]+ys[ys.length-1])/2:1.4,decals=[];
for(const s of[1,-1]){const geo=new T.PlaneGeometry(1,1,24,6),P=geo.attributes.position;let last=cx+s*.35;
for(let i=0;i<P.count;i++){const u=P.getX(i),y=yc+P.getY(i)*.34,z=z0-s*u*1.55,x=hit(s,y,z);if(x!==null)last=x;P.setXYZ(i,last+s*.015,y,z)}
const m=new T.Mesh(geo,new T.MeshBasicMaterial({map:tex,transparent:true,side:T.DoubleSide,toneMapped:false,polygonOffset:true,polygonOffsetFactor:-2}));decals.push(m)}
/* cat di bawah tulisan: di sebagian pesawat (helikopter) bagian ekor memakai warna kedua */
ray.set(V(cx+4,yc,z0),V(-1,0,0));const kena=ray.intersectObject(scene,true)[0],terbalik=id=='heli'&&!!kena&&mats[1].includes(kena.object.material);
decals.forEach(m=>scene.add(m));if(id!='sea'&&id!='heli2')addPilot(scene,id);
/* seaplane: garis merah dan tulisan bawaan pada tekstur diganti warna garis */
let cat=null;if(id=='sea'&&mats[0].length){const asli=mats[0][0].map,w=asli.image.width,h=asli.image.height,c=document.createElement('canvas');c.width=w;c.height=h;const k=c.getContext('2d');k.drawImage(asli.image,0,0);const data=k.getImageData(0,0,w,h),px=data.data,merah=[];
for(let i=0;i<px.length;i+=4)if(px[i]>55&&px[i+1]<px[i]*.45&&px[i+2]<px[i]*.6)merah.push(i);
const t=new T.CanvasTexture(c);t.flipY=false;t.encoding=asli.encoding;t.wrapS=asli.wrapS;t.wrapT=asli.wrapT;t.anisotropy=4;mats[0].forEach(m=>m.map=t);
cat=hex=>{const n=parseInt(hex.slice(1),16),r=n>>16,g=n>>8&255,b=n&255;for(const i of merah){px[i]=r*.96;px[i+1]=g*.96;px[i+2]=b*.96}k.putImageData(data,0,0);t.needsUpdate=true}}
const apply=()=>{[d.c1,d.c2].forEach((c,i)=>mats[i].forEach(m=>m.color.set(c).convertSRGBToLinear()));if(cat)cat(d.c2);
const x=cv.getContext('2d');x.clearRect(0,0,512,112);x.font="700 96px 'Barlow Condensed',sans-serif";x.textAlign='center';x.textBaseline='middle';const dasar=terbalik?d.c2:d.c1;x.fillStyle=warnaReg(dasar,terbalik?d.c1:d.c2);x.lineWidth=12;x.lineJoin='round';x.strokeStyle=dasar;x.strokeText(d.reg,256,60,500);x.fillText(d.reg,256,60,500);tex.needsUpdate=true};
apply();if(document.fonts)document.fonts.load("700 96px 'Barlow Condensed'").then(apply).catch(()=>{});
return{d,set(key,val){d[key]=val;apply();try{localStorage.setItem('cat2-'+id,JSON.stringify(d))}catch(e){}}}}
function showCustom(){const c=planes[sel].cst;$('cst').hidden=!c;if(c)if(c){$('c2').parentNode.hidden=!('c2' in c.d);for(const k in c.d)$(k).value=c.d[k]}}
for(const k of['c1','c2','reg'])$(k).oninput=()=>{const c=planes[sel]&&planes[sel].cst;if(c)c.set(k,k=='reg'?$(k).value.toUpperCase():$(k).value)};
/* roda heli: kaki naik ke dalam badan, lalu pintunya menutup */
function rigRoda(scene){const kaki=[],pintu=[];scene.traverse(o=>{if(/^(Nose_Gear|Main_Gear_[LR])_LOD1$/.test(o.name))kaki.push([o,o.position.y]);if(/Gear_Door.*_LOD1$/.test(o.name))pintu.push([o,o.quaternion.clone()])});return{kaki,pintu,k:0,turun:true}}
function rodaHeli(dt,a){const r=a.roda;if(state!='fly'){r.turun=true;r.k=0}else{const lama=r.turun;const D=A[near()];if(!air||auto=='ld'&&(a.id.startsWith('heli')||Math.hypot(p.x-D.x,p.z-D.z-RZ)<3500)||p.y<40&&vsp<0)r.turun=true;else if(p.y>40||p.y>12&&vsp>0)r.turun=false;if(lama!==r.turun)say(r.turun?'Roda keluar':'Roda masuk',2);r.k=clamp(r.k+(r.turun?-dt:dt)/2.5,0,1)}
const naik=clamp(r.k/.75,0,1),tutup=clamp((r.k-.75)/.25,0,1),datar=new T.Quaternion();
for(const[o,y]of r.kaki){o.position.y=y+naik*.75;o.scale.setScalar(1-naik*.55);o.visible=naik<1}
for(const[o,q]of r.pintu)o.quaternion.copy(q).slerp(datar,tutup)}
function prep(scene,info){if(info.id=='aero'){/* sikap di darat: tiga roda menapak (tilt meratakan badan saat terbang), hidung ke +z */const m=new T.Group(),w=new T.Group(),root=new T.Group();m.add(scene);m.rotation.z=-.022;w.add(m);w.rotation.y=-Math.PI/2;root.add(w);scene=root}if(info.scale){scene.scale.multiplyScalar(info.scale);scene.updateMatrixWorld(true)}if(info.id=='aero'){const luar=new T.Group();luar.add(scene);scene=luar}if(info.id=='sea'){const balik=new T.Group(),akar=new T.Group();balik.add(scene);balik.rotation.y=Math.PI;akar.add(balik);akar.updateMatrixWorld(true);const bilah=[];akar.traverse(o=>{if(/SeaPlane\.?006$/.test(o.name))bilah.push(o)});
if(bilah.length){const kotak=new T.Box3();bilah.forEach(o=>kotak.expandByObject(o));const poros=new T.Group();poros.name='Propeller';kotak.getCenter(poros.position);akar.add(poros);akar.updateMatrixWorld(true);bilah.forEach(o=>poros.attach(o))}scene=akar}
const cst=PAINT[info.id]?rigCustom(scene,info.id):info.id=='jet'?rigJet(scene):null;const g=new T.Group(),lvl=new T.Group(),bx=new T.Box3().setFromObject(scene),c=bx.getCenter(V());scene.position.set(-c.x,0,-c.z);lvl.add(scene);if(info.id=='heli2'){const k=new T.Box3();scene.traverse(o=>{if(o.isMesh&&!/Rotor/.test(o.name+o.parent.name))k.expandByObject(o)});const m=k.getCenter(V());scene.position.set(-m.x,0,-m.z)}
const y0=lowest(lvl)+(info.id=='sea'?2:0);/* permukaan laut di -1.6, pelampung terendam kira-kira separuh */lvl.rotation.x=info.tilt;const y1=lowest(lvl)+(info.id=='sea'?2:0);/* kedalaman pelampung sama saat diam dan saat melaju */lvl.rotation.x=0;lvl.position.y=-y0;g.add(lvl);g.rotation.order='YXZ';scene.traverse(o=>{if(o.isMesh)o.castShadow=true});S.add(g);
const part=re=>{const a=[];scene.traverse(o=>{if(re.test(o.name))a.push([o,o.quaternion.clone()])});return a};
return{...info,cst,g,lvl,y0,y1,prop:part(/^Propeller$/),al:part(/^Aileron_L$/),ar:part(/^Aileron_R$/),el:part(/^Elevator/),ru:part(/^Rudder$/),fl:part(/^Flap/),gear:info.id=='jet'?rigGear(scene):null,baling:scene.getObjectByName('Engine'),rotor:scene.getObjectByName('Main_Rotor_LOD1')||scene.getObjectByName('Main_Rotor'),ekorR:scene.getObjectByName('Tail_Rotor_LOD1')||scene.getObjectByName('Tail_Fan'),roda:info.id=='heli'||info.id=='turbo'?rigRoda(scene):null,baling2:['L','R'].map(s=>scene.getObjectByName('Propeller_'+s+'_LOD1')).filter(Boolean)}}
/* banner tarik di belakang pesawat */
const BL=18,BH=2.3,bgeo=new T.PlaneGeometry(BL,BH,30,1);bgeo.rotateY(Math.PI/2);bgeo.translate(0,1.7,-9-BL/2);const bbase=bgeo.attributes.position.array.slice();
const bcv2=document.createElement('canvas'),bcv=document.createElement('canvas');bcv.width=1024;bcv.height=132;const tf=new T.CanvasTexture(bcv),tb_=new T.CanvasTexture(bcv2);tb_.repeat.x=-1;tb_.offset.x=1;tb_.wrapS=T.RepeatWrapping;for(const t of[tf,tb_]){t.encoding=T.sRGBEncoding;t.anisotropy=8}
const banner=new T.Group();for(const[map,side]of[[tf,T.FrontSide],[tb_,T.BackSide]]){const m=new T.Mesh(bgeo,new T.MeshBasicMaterial({map,side,toneMapped:false,alphaTest:.5}));m.frustumCulled=false;banner.add(m)}
for(const y of[1.7+BH/2,1.7-BH/2])banner.add(new T.Line(new T.BufferGeometry().setFromPoints([V(0,2.9,-4),V(0,y,-9)]),new T.LineBasicMaterial({color:0x222222})));
let hasBanner=false,blen=BL;const bz0=bbase.slice();
/* bentuk ujung belakang: sisi depan dipotong di kanan, sisi belakang (tercermin) di kiri */
function potong(g,w,b){const P=[null,[[0,0],[90,66],[0,132]],[[0,0],[90,0],[0,66],[90,132],[0,132]],null,[[0,0],[34,22],[0,44],[34,66],[0,88],[34,110],[0,132]]][b];
bcv2.width=w;bcv2.height=132;const h=bcv2.getContext('2d');h.drawImage(bcv,0,0);
for(const[x,kanan]of[[g,1],[h,0]]){if(!b)continue;x.save();if(kanan){x.translate(w,0);x.scale(-1,1)}x.globalCompositeOperation='destination-out';x.beginPath();
if(b==3){x.moveTo(0,0);x.lineTo(66,0);x.arc(66,66,66,-Math.PI/2,Math.PI/2,true);x.lineTo(0,132)}else P.forEach(q=>x.lineTo(q[0],q[1]));
x.fill();x.restore()}}
/* isi banner digeser supaya titik kait tali jadi pusat putar */
const isi=new T.Group();[...banner.children].forEach(c=>isi.add(c));isi.position.set(0,-2.9,4);banner.add(isi);
/* titik paling belakang di garis tengah badan (bukan ekor atas) */
function kait(a){a.g.updateMatrixWorld(true);const inv=a.lvl.matrixWorld.clone().invert(),v=V(),pts=[];let lo=1e9,hi=-1e9;
(function walk(o){if(o===banner)return;if(o.isMesh&&o.geometry.index!==undefined){const P=o.geometry.attributes.position,I=o.geometry.index;for(let k=0,n=I?I.count:P.count;k<n;k++){v.fromBufferAttribute(P,I?I.getX(k):k).applyMatrix4(o.matrixWorld).applyMatrix4(inv);lo=Math.min(lo,v.y);hi=Math.max(hi,v.y);if(Math.abs(v.x)<.3)pts.push(v.clone())}}o.children.forEach(walk)})(a.g);
/* bawah ekor: titik terendah dekat ujung belakang, roda tidak dihitung */
const h=hi-lo,bawah=pts.filter(q=>q.y>lo+h*.16&&q.y<lo+h*.6),z0=bawah.reduce((m,q)=>Math.min(m,q.z),1e9);
return bawah.filter(q=>q.z<z0+.8).reduce((m,q)=>q.y<m.y?q:m,V(0,1e9,0))}
/* geser banner naik/turun; ujung tali tetap di titik kait */
function gantung(d){isi.position.y=d-1.7;for(const c of isi.children)if(c.isLine){const P=c.geometry.attributes.position;P.setY(0,1.7-d);P.needsUpdate=true}}
function paint(){const text=$('bt').value.trim(),st=+$('bs').value,g=bcv.getContext('2d');hasBanner=!!text||st==1;banner.visible=hasBanner;
const C=['#ffb000','#ffffff','#1763b6','#d5162b','#1b8a4b','#7b3fb5','#e8468a','#14202b','#ffffff','#10b5c9','#f26a1b'],F="700 92px 'Barlow Condensed',sans-serif";
g.font=F;const w=Math.round(clamp(g.measureText(text).width+210,330,2048));if(bcv.width!==w){bcv.width=w;tf.dispose();tb_.dispose()}
blen=w*BH/132;const P=bgeo.attributes.position;for(let i=0;i<P.count;i++){const z=-9+(bz0[i*3+2]+9)*blen/BL;bbase[i*3+2]=z;P.setZ(i,z)}P.needsUpdate=true;
g.fillStyle=C[st];g.fillRect(0,0,w,132);if(st==1){g.fillStyle='#d5162b';g.fillRect(0,0,w,66)}
g.font=F;g.textAlign='center';g.textBaseline='middle';g.lineJoin='round';if(st==1){g.lineWidth=10;g.strokeStyle='#14202b';g.strokeText(text,w/2,70,w-200)}g.fillStyle=[0,8].includes(st)?'#14202b':'#fff';g.fillText(text,w/2,70,w-200);potong(g,w,+$('be').value);tf.needsUpdate=tb_.needsUpdate=true;
try{localStorage.setItem('banner',JSON.stringify([$('bt').value,st,$('be').value]))}catch(e){}}
try{const d=JSON.parse(localStorage.getItem('banner'));if(d){$('bt').value=d[0];$('bs').value=d[1];$('be').value=d[2]||0}}catch(e){}
$('bt').oninput=paint;$('bs').onchange=$('be').onchange=paint;paint();if(document.fonts)document.fonts.load("700 92px 'Barlow Condensed'").then(paint).catch(()=>{});
function wave(t,pitch){const P=bgeo.attributes.position;for(let i=0;i<P.count;i++){const z=bbase[i*3+2],d=(-9-z)/blen;P.setX(i,Math.sin(z*.55+t*.009)*.6*d)}P.needsUpdate=true;banner.rotation.x=pitch}
const q=new T.Quaternion(),turnPart=(a,ax,v)=>a.forEach(([o,r])=>o.quaternion.copy(r).multiply(q.setFromAxisAngle(ax,v)));
const X=V(1,0,0),Y=V(0,1,0),Z=V(0,0,1);
/* keadaan */
let tdv=0,vsp=0,flash=0,flashText='';const say=(t,n=4)=>{flashText=t;flash=n};
let p,v,hdg,pit,rol,thr,air,flaps=0,view=0,spin=0;const k={},joy={x:0,y:0};let brake=false;
/* jalur air pesawat amfibi, di laut utara Bandara Dawuhan */
const WZ=-750,pangkal=a=>a&&a.id.startsWith('heli')?PAD[0]:V(-300,0,a&&a.id=='sea'?WZ:RZ);
function reset(){dest=1;if($('dst'))$('dst').textContent='Tujuan: Juanda';flaps=0;vsp=0;flash=0;$('flap').textContent='Flap: naik';p=pangkal(planes[sel]).clone();v=0;hdg=Math.PI/2;pit=rol=thr=0;air=false;laut_.reset();$('t').value=0;$('end').hidden=true;cam.position.set(-325,9,RZ)}
let parked=[],ingin=0;
/* pesawat yang tidak dipakai disimpan di hangar; yang sedang dipakai tidak disentuh */
function parkir(){parked.forEach(q=>boxes.splice(boxes.indexOf(q),1));parked=[];
planes.forEach((a,j)=>{if(j==sel)return;a.lvl.rotation.x=0;a.lvl.position.y=-a.y0;if(a.lampu){const l=a.lampu;[...l.tetap,l.beacon,...l.strobo].forEach(o=>o.visible=false)}
/* satu pintu hangar untuk tiap pesawat, hidung menghadap landasan; jet agak maju */
if(a.id=='sea'){a.g.rotation.set(0,Math.PI/2,0);a.g.position.set(-318,0,WZ+32);return}
const jet=a.id=='jet',x=-165+28*planes.slice(0,j).filter((q,n)=>q&&n!=sel&&q.id!='sea').length,z=RZ-(jet?81:83),r=jet?12:9;a.g.rotation.set(0,0,0);a.g.position.set(x,0,z);
const bx=new T.Box3(V(x-r,0,z-r),V(x+r,jet?8:5,z+r));parked.push(bx);boxes.push(bx)})}
function choose(i){sel=ingin=i;showCustom();[...$('pick').children].forEach((b,j)=>b.setAttribute('aria-pressed',i==j));
const a=planes[i];a.lvl.rotation.x=0;a.lvl.position.y=-a.y0;a.g.rotation.set(0,2.3,0);a.g.position.copy(pangkal(a));parkir()}
/* tiap model dimuat sekali saja, saat pertama dibutuhkan */
const janji=[],muat=i=>janji[i]||(janji[i]=load(INFO[i].id).then(m=>{planes[i]=prep(m,INFO[i]);parkir()}).catch(e=>{janji[i]=null;throw e}));
const siap=ok=>{$('go').disabled=!ok;$('go').textContent=ok?'Mulai terbang':'Memuat pesawat…'};
const gagal=e=>{$('go').textContent='Gagal memuat'+(window.fileGagal?' '+window.fileGagal:': '+String(e&&e.message||e).slice(0,70));console.error(e)};
function pilihPesawat(i){if(!planes[sel])return;ingin=i;if(planes[i]){choose(i);reset();siap(true);return}
[...$('pick').children].forEach((b,j)=>b.setAttribute('aria-pressed',i==j));siap(false);muat(i).then(()=>{if(ingin==i){choose(i);reset();siap(true)}}).catch(e=>{if(ingin==i)gagal(e)})}
INFO.forEach((f,i)=>{const b=document.createElement('button');b.innerHTML=`<b>${f.name}</b><span>${f.desc}</span>`;b.onclick=()=>pilihPesawat(i);$('pick').append(b)});
(async()=>{try{const awal=load(INFO[0].id);awal.catch(()=>{});const ap=await load('apt');ap.position.y=-2;const asphalt=new T.MeshLambertMaterial({color:C(0x50565c)});ap.traverse(o=>{if(!o.isMesh)return;const n=o.material.name;if(/Grass_Field|^Apron$|Pavement|Taxiway|Road_Asphalt/.test(n))o.material=asphalt;else if(/Line|Apron_(Yellow|Red)/.test(n))Object.assign(o.material,{polygonOffset:true,polygonOffsetFactor:0,polygonOffsetUnits:-4})});S.add(ap);ap.updateMatrixWorld(true);ap.traverse(o=>{if(o.isMesh)o.castShadow=o.receiveShadow=true});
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
/* radar berputar di puncak menara ATC dan kantong angin di tiap bandara */
{const bahan=c=>new T.MeshLambertMaterial({color:C(c),side:T.DoubleSide}),abu=bahan(0xc9d0d8),gelap=bahan(0x2b333d),oranye=bahan(0xf26a1b),putih=bahan(0xf4f4f4),radar=[],angin=[],
isi=(g,geo,m,x=0,y=0,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(x,y,z);g.add(o);return o},tc=new T.Box3().setFromObject(ap.getObjectByName('Control_Tower_1')).getCenter(V(0,0,0));
A.forEach((a,i)=>{apg[i].updateMatrixWorld(true);const hit=new T.Raycaster(V(a.x+tc.x,400,a.z+tc.z),V(0,-1,0)).intersectObject(apg[i],true)[0],y=hit?hit.point.y:40;
const diam=new T.Group(),putar=new T.Group();diam.position.set(a.x+tc.x,y,a.z+tc.z);isi(diam,new T.CylinderGeometry(.35,.5,3,8),gelap,0,1.5);putar.position.y=3.3;
const piring=isi(putar,new T.CylinderGeometry(4,4,2.2,20,1,true,-.7,1.4),abu,0,0,-3);isi(putar,new T.BoxGeometry(.3,.3,2),gelap,0,0,0);isi(putar,new T.SphereGeometry(.6,10,8),oranye,0,0,0);diam.add(putar);S.add(diam);radar.push(putar);
/* kantong angin di seberang apron */
const tiang=new T.Group(),kain=new T.Group();tiang.position.set(a.x+150,0,a.z+RZ-26);isi(tiang,new T.CylinderGeometry(.18,.28,9,8),putih,0,4.5);kain.position.y=8.6;
for(let k=0;k<5;k++){const r0=1.15-k*.16,c=isi(kain,new T.CylinderGeometry(r0-.16,r0,1.5,14,1,true),k%2?putih:oranye,-.9-k*1.5);c.rotation.z=Math.PI/2}tiang.add(kain);S.add(tiang);angin.push(kain)});
(function gerak(t){requestAnimationFrame(gerak);radar.forEach((r,i)=>r.rotation.y=t/700+i);angin.forEach((k,i)=>{k.rotation.y=Math.sin(t/2300+i)*.3+Math.sin(t/700+i*2)*.07;k.rotation.z=.1+Math.sin(t/340+i)*.05})})(0)}
janji[0]=awal.then(m=>{planes[0]=prep(m,INFO[0])});await janji[0];choose(0);reset();siap(true);
/* pesawat lain menyusul satu per satu di latar belakang */
(async()=>{for(let k=1;k<INFO.length;k++)try{await muat(k)}catch(e){console.error(e)}})()}catch(e){gagal(e)}})();
/* suara */
let ac,snd,mute=false;
function audio(){if(ac)return ac.resume();ac=new(window.AudioContext||window.webkitAudioContext)();const sr=ac.sampleRate;
const loop=fill=>{const b=ac.createBuffer(1,sr,sr);fill(b.getChannelData(0));const n=ac.createBufferSource();n.buffer=b;n.loop=true;n.start();return n};
/* deru mesin yang bulat: dua nada kembar yang sedikit berselisih, disaring rendah, tanpa derau */
const out=ac.createDynamicsCompressor(),master=ac.createGain();master.gain.value=0;master.connect(out).connect(ac.destination);
const amp=[0,1,.7,.45,.28,.17,.1,.06],gel=ac.createPeriodicWave(new Float32Array(amp.length),Float32Array.from(amp));
const osc=()=>{const o=ac.createOscillator();o.setPeriodicWave(gel);o.start();return o},a=osc(),b=osc(),saring=ac.createBiquadFilter(),getar=ac.createGain(),vol=ac.createGain();
saring.type='lowpass';saring.Q.value=.5;vol.gain.value=0;a.connect(saring);b.connect(saring);saring.connect(getar).connect(vol).connect(master);
/* getaran volume: denyut baling-baling atau bilah rotor */
const lfo=ac.createOscillator(),dalam=ac.createGain();dalam.gain.value=0;lfo.connect(dalam).connect(getar.gain);lfo.start();
snd={master,a,b,saring,lfo,dalam,vol}}
function engine(type){const t=ac.currentTime,to=(x,y)=>x.setTargetAtTime(y,t,.25),g=thr+v*.0012;
/* nada dasar, selisih nada kembar, batas saring, laju dan dalam denyut, volume */
const h2=type=='heli2',[f,beda,batas,denyut,dalam,vol]=type.startsWith('heli')?[(h2?82:62)+thr*(h2?14:10),1.004,h2?560:420,air?(h2?17:13)+thr*3:h2?13:10,h2?.55:.75,h2?.3:.34]
:type=='jet'?[58+g*55,1.012,260+g*330,7,.04,.3+thr*.12]
:type=='turbo'?[72+g*48,1.009,380+g*380,11,.12,.26+thr*.12]
:[(52+g*52)*(type=='aero'?1.18:type=='tour'?1.08:type=='sea'?.9:1),1.006,330+g*520,16+g*14,.22,.26+thr*.14];
to(snd.a.frequency,f);to(snd.b.frequency,f*beda);to(snd.saring.frequency,batas);to(snd.lfo.frequency,denyut);to(snd.dalam.gain,dalam);to(snd.vol.gain,vol);
to(snd.master.gain,mute||mesinMati||state!='fly'?0:.9)}
$('go').onclick=()=>{matikan();setAuto(null);reset();state='fly';$('menu').hidden=true;$('hud').hidden=false;audio();document.activeElement.blur()};
$('back').onclick=()=>{$('big').hidden=true;setAuto(null);state='menu';reset();choose(sel);$('menu').hidden=false;$('hud').hidden=true};
let auto=null,leg=0;function setAuto(m){auto=m;leg=0;$('to').classList.toggle('on',m=='to');$('ld').classList.toggle('on',m=='ld')}
$('to').onclick=()=>{if(air||state!='fly')return;const i=near(),B=A[i],lx=p.x-B.x;
if(planes[sel].id=='sea'){if(onLand(p.x,p.z)||Math.sin(hdg)<.9)reset()}else if(Math.abs(p.z-B.z-RZ)>14||lx<-340||lx>100||Math.sin(hdg)<.9){const keep=dest;reset();dest=keep;p.set(B.x-300,0,B.z+RZ);cam.position.set(B.x-325,9,B.z+RZ);say('Pesawat dipindahkan ke awal landasan')}
if(dest==i)dest=(i+1)%A.length;showDest();flaps=0;$('flap').textContent='Flap: naik';setAuto('to')};
const showDest=()=>$('dst').textContent='Tujuan: '+A[dest].n;$('dst').onclick=()=>{dest=(dest+1)%A.length;if(!air&&dest==near())dest=(dest+1)%A.length;leg=0;showDest()};
$('side').addEventListener('click',e=>e.target.blur());
$('btns').addEventListener('click',e=>e.target.blur());$('ld').onclick=e=>{e.target.blur();if(air)setAuto(auto=='ld'?null:'ld')};
$('again').onclick=()=>{matikan();setAuto(null);reset();state='fly';$('again').blur()};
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
/* helipad di setiap bandara, di seberang apron */
const PAD=A.map(a=>V(a.x-200,0,a.z+RZ-55));
{const e=document.createElement('canvas');e.width=e.height=256;const q=e.getContext('2d');q.fillStyle='#50565c';q.fillRect(0,0,256,256);q.strokeStyle='#ffd21f';q.lineWidth=12;q.beginPath();q.arc(128,128,104,0,7);q.stroke();q.fillStyle='#fff';q.font='bold 130px sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText('H',128,136);const t=new T.CanvasTexture(e);t.encoding=T.sRGBEncoding;t.anisotropy=8;
for(const c of PAD)flat(26,26,0xffffff,c.x,.03,c.z,t)}
/* pelataran aspal di sekeliling landasan */
{const t=noise('#5a6066',30,4);for(const a of A){const o=flat(940,132,0,a.x+60,-.003,a.z+RZ-36,t);o.material.polygonOffsetUnits=-2}}
/* helikopter: tuas = naik/turun (50% melayang), joystick = maju/mundur dan putar */
/* autopilot: terbang sendiri ke bandara tujuan, lalu mendarat otomatis */
let pilot=false;const tombolAP=document.createElement('button');tombolAP.id='apb';tombolAP.textContent='AP';tombolAP.setAttribute('aria-label','Autopilot');$('side').insertBefore(tombolAP,$('clean'));
const mesinMati=false;let flapPos=0;
/* penghalus autopilot: kemudi, hidung, tinggi jelajah, laju belok heli */
let auKemudi=0,auHidung=0,auTinggi=0,auBelok=0;
function matikan(){pilot=false;tombolAP.classList.remove('nyala')}
tombolAP.onclick=()=>{if(pilot){matikan();return say('Autopilot mati')}if(!air||p.y<30)return say('Autopilot aktif setelah di atas 30 meter');setAuto(null);pilot=true;auTinggi=p.y;tombolAP.classList.add('nyala');say('Autopilot ke '+A[dest].s+'. Gerakkan joystick untuk mengambil alih')};
/* cukup tinggi untuk melewati gunung di depan */
const tinggiAman=min=>{let h=min;for(let d=0;d<=2400;d+=200)h=Math.max(h,ground(p.x+Math.sin(hdg)*d,p.z+Math.cos(hdg)*d)+90);return h};
function heli(dt,a){let up=clamp((k.ArrowUp||0)-(k.ArrowDown||0)-joy.y,-1,1),rt=clamp((k.ArrowRight||0)-(k.ArrowLeft||0)+joy.x,-1,1),note='';
if(k.KeyW||k.KeyS)thr=clamp(thr+((k.KeyW||0)-(k.KeyS||0))*dt*.6,0,1);
if(auto&&(Math.abs(up)>.3||Math.abs(rt)>.3||k.KeyW||k.KeyS||brake))setAuto(null);
if(auto=='to'){note='Naik otomatis';thr=.75;if(p.y>60){thr=.5;setAuto(null);say('Melayang. Kendali di tangan Anda')}}
let tuju=null;const belok=(x,z)=>{const s=Math.atan2(x-p.x,z-p.z)-hdg;const w=clamp(Math.atan2(Math.sin(s),Math.cos(s))*1.2,-.8,.8);auBelok+=clamp(w-auBelok,-.9*dt,.9*dt);hdg+=auBelok*dt};
if(!pilot&&auto!='ld')auBelok=0;const thr0=thr;
if(mesinMati){thr=air?.3:0;if(auto)setAuto(null);matikan()}
if(pilot){if(Math.abs(up)>.3||Math.abs(rt)>.3||brake||auto||!air)matikan();else{const H=PAD[dest],d=Math.hypot(H.x-p.x,H.z-p.z);belok(H.x,H.z);up=rt=0;tuju=55;note='Autopilot ke '+A[dest].s;thr=.5+clamp((tinggiAman(120)-p.y)*.01,-.2,.25);if(d<500){matikan();setAuto('ld')}}}
if(auto=='ld'){const H=PAD.reduce((m,c)=>Math.hypot(p.x-c.x,p.z-c.z)<Math.hypot(p.x-m.x,p.z-m.z)?c:m),d=Math.hypot(H.x-p.x,H.z-p.z);up=rt=0;
if(d<700&&d>5){note='Menuju helipad';belok(H.x,H.z);tuju=Math.min(d*.3,25);thr=.5+clamp((35-p.y)*.02,-.2,.25)}else{if(d<=5){note='Turun di helipad';v*=Math.exp(-dt*3);p.x+=(H.x-p.x)*Math.min(1,dt*1.5);p.z+=(H.z-p.z)*Math.min(1,dt*1.5);tuju=0}else{note='Turun otomatis di tempat';tuju=0}thr=.28}}
if(pilot||auto=='ld')thr=thr0+(thr-thr0)*Math.min(1,dt*1.5);
const ox=p.x,oz=p.z;if(!air&&thr>.58)air=true;
/* naik turun diperhalus, melambat sendiri dekat tanah */
let mauV=air&&Math.abs(thr-.5)>.04?(thr-.5)*24:0;mauV=Math.max(mauV,-(1+p.y*.2));vsp=air?vsp+(mauV-vsp)*Math.min(1,dt*2.5):0;const mau=brake?0:!air?up*9:up>0?up*70:up*15;v+=tuju===null?(mau-v)*Math.min(1,dt*.8):clamp((tuju-v)*.8,-9,8)*dt;
hdg-=rt*(air?1.1:.9)*dt;pit=air?-v/70*.18:0;rol+=((air?(rt-auBelok/.8)*.18:0)-rol)*Math.min(1,dt*3);
p.x+=Math.sin(hdg)*v*dt;p.z+=Math.cos(hdg)*v*dt;p.y=clamp(p.y+vsp*dt,0,1500);
const gy=ground(p.x,p.z);if(gy>1&&p.y<gy)return crash('Menabrak gunung.');
if(air&&p.y<=0&&vsp<=0){air=false;v=0;thr=0;if(auto=='ld')setAuto(null);say('Mendarat')}
if(p.y<1&&!onLand(p.x,p.z))return crash('Helikopter jatuh ke laut.');
if(p.y<10&&trees.some(t=>Math.abs(t[0]-p.x)<5&&Math.abs(t[1]-p.z)<5))return crash('Menabrak pohon atau bangunan.');
if(boxes.some(b=>b.containsPoint(V(p.x,p.y+1.2,p.z)))){if(!air){p.x=ox;p.z=oz}else return crash('Menabrak benda di bandara.')}
flash-=dt;$('msg').textContent=flash>0?flashText:note||(!air?'Joystick: jalan di darat. Tuas di atas 60%: terbang':'');$('msg').hidden=!$('msg').textContent;
$('t').value=thr*100;$('tp').textContent=Math.round(thr*100)+'%';$('to').disabled=air;$('ld').disabled=!air}
function fly(dt,a){if(a.id.startsWith('heli'))return heli(dt,a);
let up=clamp((k.ArrowUp||0)-(k.ArrowDown||0)-joy.y,-1,1),rt=clamp((k.ArrowRight||0)-(k.ArrowLeft||0)+joy.x,-1,1),br=brake||k.Space,apit=null,note='';
if(k.KeyW||k.KeyS)thr=clamp(thr+((k.KeyW||0)-(k.KeyS||0))*dt*.6,0,1);
if(auto&&(Math.abs(up)>.3||Math.abs(rt)>.3||k.KeyW||k.KeyS||br))setAuto(null);
const steer=h=>clamp(-Math.atan2(Math.sin(h-hdg),Math.cos(h-hdg))*1.6,-1,1);
if(mesinMati){thr=0;if(auto)setAuto(null);matikan()}
if(pilot){if(Math.abs(up)>.3||Math.abs(rt)>.3||br||auto||!air)matikan();else{const D=a.id=='sea'?A[0]:A[dest],tx=D.x-2200,tz=a.id=='sea'?WZ:D.z+RZ,d=Math.hypot(D.x-p.x,tz-p.z);rt=steer(Math.atan2((d>3000?tx:D.x)-p.x,tz-p.z));const h=tinggiAman(220);auTinggi+=(h-auTinggi)*Math.min(1,dt*(h>auTinggi?1.5:.3));apit=Math.asin(clamp((auTinggi-p.y)*.35,-10,22)/Math.max(v,30));thr+=clamp(Math.max(thr,.75)-thr,-.25*dt,.25*dt);note='Autopilot ke '+D.s;if(d<3200){matikan();setAuto('ld')}}}
const sea=a.id=='sea',B=sea?A[0]:A[near()],jz=sea?WZ:B.z+RZ,ox0=p.x-B.x,oz0=p.z-B.z,onRunway=sea||Math.abs(oz0-RZ)<18&&ox0>-342&&ox0<462||oz0>-94&&oz0<62&&ox0>-330&&ox0<110;
if(auto=='to'){note='Lepas landas otomatis';thr=1;rt=steer(air?Math.PI/2:Math.atan2(150,jz-p.z));apit=air||v>=a.vr*1.25?.2:0;
/* seaplane: tombol hanya memberi gas dan menjaga arah; terangkat setelah joystick digerakkan ke atas */
if(sea){apit=0;note=v<a.vr?'Melaju di air, tunggu sampai cukup cepat':'Dorong joystick ke atas untuk mengangkat'}
if(p.y>220){thr=.7;setAuto(null);say('Kendali kembali ke Anda')}}
if(auto=='ld'){const D=sea?A[0]:A[dest],tzr=sea?WZ-D.z:RZ,lx=p.x-D.x,side=p.z-D.z-tzr;
if(!leg&&p.y<125&&Math.hypot(lx+1500,side)<300)leg=1;
if(leg&&air&&(lx>(sea?320:150)||lx>-460&&(Math.abs(side)>35||p.y>75))){leg=0;say('Belum lurus, mengulang pendekatan')}
let tx=-1500,tz=tzr,alt=Math.hypot(lx+1500,side)>4500?650:90;
if(leg){tx=lx+320;alt=lx<-230?clamp((-230-lx)*.11,0,90):-4;flaps=lx>-800?1:0;$('flap').textContent='Flap: '+(flaps?'turun':'naik')}
else for(const d of Math.hypot(lx+1500,side)<700?[0,100]:[0,200,450,700]){const g=ground(p.x+Math.sin(hdg)*d,p.z+Math.cos(hdg)*d);if(g>1)alt=Math.max(alt,g+90)}
note=leg?'Mendekati '+D.n:'Menuju '+D.n;rt=steer(Math.atan2(D.x+tx-p.x,D.z+tz-p.z));
const goal=a.vr*(leg?(sea&&p.y<30?1.12:1.3):Math.hypot(lx+1500,side)>900?2.6:1.5);thr+=clamp(clamp(goal/(a.max*(flaps?.8:1)),0,1)-thr,-.35*dt,.35*dt);if(air&&v>goal*1.05)v-=Math.min(5,(v-goal*1.05)*.5)*dt;
apit=Math.asin(clamp((alt-p.y)*.5-(leg&&lx<-230&&p.y<88?.11*v:0),leg?-4.5:-9,16)/Math.max(v,20));
/* flare seaplane: laju turun mengecil mendekati air */
if(sea&&leg&&air&&p.y<10)apit=Math.asin(-(.7+p.y*.2)/Math.max(v,20));
if(!air){thr=0;br=true;apit=0;note='Mengerem';if(v<1){setAuto(null);say('Selamat datang di '+D.n)}}}
if(p.x<-30000||p.x>12000||Math.abs(p.z)>12000){rt=steer(Math.atan2(-9000-p.x,-p.z));note='Batas area, pesawat berbalik'}
if((auto||pilot)&&air){auKemudi+=clamp((rt-auKemudi)*2.5,-1,1)*dt;rt=auKemudi}else auKemudi=rol/.65;
if(apit!==null){auHidung+=(apit-auHidung)*Math.min(1,dt*(leg&&p.y<60?3:1.2));apit=auHidung}else auHidung=pit;
const vr=a.vr*(flaps?.85:1),want=thr*a.max*(flaps?.8:1);
const v0=v;const punuk=sea&&!air?1-.45*Math.exp(-(((v-10)/4)**2)):1;/* air menahan paling kuat sebelum pelampung meluncur */v+=((want-v)*(want>v?(a.acc||.22)*punuk:.09)-Math.sin(pit)*9.8*.8)*dt;if(auto=='to'&&!air)v=Math.min(v0+a.vr*1.25/7*dt+.0001,a.max);
if(sea&&!air&&(auto=='ld'||thr<.3))v=(auto=='ld'?v0:v)-(.8+v*.11)*dt-(br&&auto!='ld'?4*dt:0);
else if(auto=='ld'&&!air){tdv=tdv||v;v=v0-tdv/8.5*dt}else{tdv=0;if(br)v-=(air?6:14)*dt}
if(!air&&auto!='ld'){if(thr<.05)v-=3*dt;if(!onRunway&&v>8)v-=2.5*dt}
v=clamp(v,0,sea&&!air?a.vr*1.5:a.max*1.25);/* di air pelampung tidak bisa melaju secepat di udara */
const stall=air&&v<vr*.85;
if(air){rol+=(rt*.65-rol)*Math.min(1,dt*2.6);let tp=stall?-.3:apit!==null?apit:up*.32;
/* bantalan udara di atas air: pendaratan manual diperhalus selama joystick tidak didorong turun */
if(sea&&!auto&&!pilot&&p.y<7&&pit<0&&up>-.3)tp=Math.max(tp,Math.asin(-(1+p.y*.45)/Math.max(v,20)));pit+=(tp-pit)*Math.min(1,dt*1.6);hdg-=9.8*Math.tan(rol)/Math.max(v,vr)*a.turn*1.7*dt}
else{rol=0;hdg-=rt*dt*.7*clamp(v/8,0,1);
/* manual: hidung terangkat hanya saat joystick ditarik */
const rot=apit!==null?apit:!br&&up>.2&&v>vr?.14:0;pit+=(Math.max(rot,0)-pit)*Math.min(1,dt*2);if(v>vr&&pit>.05&&auto!='ld')air=true}
vsp=air?Math.sin(pit)*v-(v<vr?(vr-v)*.6:0):0;
const ox=p.x,oz=p.z;
p.x+=Math.sin(hdg)*Math.cos(pit)*v*dt;p.z+=Math.cos(hdg)*Math.cos(pit)*v*dt;p.y=Math.min(p.y+vsp*dt,1500);aerobatik(dt);
const gy=ground(p.x,p.z);if(gy>1&&p.y<gy)return crash('Menabrak gunung. Naik lebih awal saat mendekati lereng.');
if(air&&p.y<=0&&vsp<=0){if(vsp<-8||Math.abs(rol)>.4||pit<-.22)return crash('Mendarat terlalu keras. Turun pelan dengan sayap datar.');air=false;pit=0;p.y=0;if(sea&&onLand(p.x,p.z))return crash('Seaplane harus mendarat di air.');
if(auto!='ld')say((vsp>-2.5?'Pendaratan mulus, ':'Pendaratan agak keras, ')+Math.abs(vsp).toFixed(1)+' m/s')}
p.y=Math.max(p.y,0);
if(!sea&&p.y<1&&!onLand(p.x,p.z))return crash('Pesawat jatuh ke laut.');if(sea&&!air&&onLand(p.x,p.z)){p.x=ox;p.z=oz;v=0;say('Terhalang daratan. Tekan R untuk kembali ke jalur air',2)}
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
/* manuver pesawat aerobatik */
const aksi={rl:0,lp:0,inv:0,balik:false,roll:null,loop:null};
function aerobatik(dt){const bisa=state=='fly'&&air&&planes[sel].id=='aero';if(!bisa){Object.assign(aksi,{rl:0,lp:0,inv:0,balik:false,roll:null,loop:null});return}
if(auto=='ld')aksi.balik=false;
if(aksi.roll!==null){aksi.roll+=dt/1.6;aksi.rl=Math.PI*2*Math.min(aksi.roll,1);if(aksi.roll>=1){aksi.roll=null;aksi.rl=0}}
aksi.inv+=clamp((aksi.balik?1:0)-aksi.inv,-dt*1.4,dt*1.4);
/* loop: puncaknya lebih rapat daripada bagian bawah, hidung selalu searah lintasan, laju masuk dan keluar sama */
const L=aksi.loop;if(L){const sudut=u=>Math.PI*2*u-.6*Math.sin(Math.PI*2*u),du=Math.min(dt*L.v*(1-.25*Math.sin(Math.PI*L.u)**2)/L.S,1-L.u),q=sudut(L.u+du/2);
L.u+=du;L.maju+=Math.cos(q)*du*L.S;L.naik+=Math.sin(q)*du*L.S;aksi.lp=sudut(L.u)+L.pit*Math.max(0,1-L.u*5);
p.x=L.x+Math.sin(L.h)*L.maju;p.z=L.z+Math.cos(L.h)*L.maju;p.y=L.y+L.naik;hdg=L.h;pit=0;vsp=0;rol*=Math.exp(-dt*4);if(L.u>=1-1e-6){aksi.loop=null;aksi.lp=0;p.y=L.y}}}
/* kamera loop: diam di belakang samping lingkaran, masuk dan keluar bertahap */
let campur=0;const camBiasa=V(),lihat=V(),kam={x:0,y:0,z:0,h:0,S:300};
{const bar=document.createElement('div');bar.id='aero';bar.hidden=true;document.body.appendChild(bar);
for(const[n,fn]of[['Roll',()=>{if(aksi.roll===null&&!aksi.loop)aksi.roll=0}],['Loop',()=>{if(!aksi.loop&&aksi.roll===null){aksi.balik=false;matikan();const lv=Math.max(v,30);aksi.loop={u:0,maju:0,naik:0,v:lv,S:clamp(lv*7,260,460),pit,x:p.x,y:p.y,z:p.z,h:hdg};Object.assign(kam,aksi.loop)}}],['Balik',()=>{if(!aksi.loop)aksi.balik=!aksi.balik}]]){const b=document.createElement('button');b.textContent=n;b.onclick=()=>{if(!air||p.y<30)return say('Naik dulu di atas 30 meter');if(auto)setAuto(null);fn()};bar.appendChild(b)}
setInterval(()=>bar.hidden=!(state=='fly'&&planes[sel]&&planes[sel].id=='aero'),200)}
/* seaplane di air: sikap hidung, naik ke permukaan saat meluncur, ayunan, cipratan, dan jejak buih */
const laut_=(()=>{const e=document.createElement('canvas');e.width=e.height=64;const c=e.getContext('2d'),g=c.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'rgba(255,255,255,1)');g.addColorStop(.5,'rgba(255,255,255,.55)');g.addColorStop(1,'rgba(255,255,255,0)');c.fillStyle=g;c.fillRect(0,0,64,64);const map=new T.CanvasTexture(e),geo=new T.PlaneGeometry(1,1).rotateX(-Math.PI/2),hemi=S.children.find(o=>o.isHemisphereLight),air_=[],jejak=[];
for(let i=0;i<220;i++){const m=new T.Sprite(new T.SpriteMaterial({map,transparent:true,depthWrite:false}));m.visible=false;S.add(m);air_.push({m,t:9,u:1,v:V(),s:1})}
for(let i=0;i<420;i++){const m=new T.Mesh(geo,new T.MeshBasicMaterial({map,transparent:true,depthWrite:false}));m.visible=false;m.renderOrder=-1;S.add(m);jejak.push({m,t:9,u:1,s:1})}
let na=0,nj=0,hidung=0,dulu=false,sisa=0,jarak=0;
const terang=()=>clamp(hemi.intensity/.9,.22,1);
function cipr(at,vel,s,u){const q=air_[na++%air_.length];q.t=0;q.u=u;q.s=s;q.v.copy(vel);q.m.position.copy(at);q.m.visible=true}
function buih(x,z,s,u){const q=jejak[nj++%jejak.length];q.t=0;q.u=u;q.s=s;q.m.position.set(x,-1.54,z);q.m.visible=true}
return{reset(){hidung=0;dulu=false;for(const q of[...air_,...jejak]){q.t=9;q.m.visible=false}},
jalan(dt,a,t){const aktif=a.id=='sea';
if(aktif){const fx=Math.sin(hdg),fz=Math.cos(hdg),diAir=state!='menu'&&!air,laju=state=='menu'?0:v,
luncur=T.MathUtils.smoothstep(laju,9,19),punuk=Math.exp(-(((laju-10)/4.5)**2));
/* di udara hidung sedikit di atas lintasan; di air mendongak dulu, lalu merata saat meluncur */
const sasaran=state=='menu'?0:air?pit+.035+.075*clamp(1-p.y/12,0,1):Math.max(pit,.13*punuk+.045*luncur);
hidung+=(sasaran-hidung)*Math.min(1,dt*(air?3.5:2.2));
a.g.rotation.x=-hidung-(state=='fly'?aksi.lp:0);
if(state=='menu')a.g.position.y=Math.sin(t/900)*.06;
else if(!air){const tenang=1-clamp(laju/8,0,1);a.g.position.y=p.y+Math.sin(t/900)*.07*tenang+Math.sin(t/90)*.025*luncur;a.g.rotation.z=Math.sin(t/1300)*.022*tenang}
if(diAir&&dulu===false&&laju>10){for(let i=0;i<60;i++){const s=i%2?1:-1,o=V(p.x+fz*s*1.4+fx*(Math.random()*4-2),-1.4,p.z-fx*s*1.4+fz*(Math.random()*4-2));cipr(o,V(fz*s*(2+Math.random()*6)+fx*laju*.45,2+Math.random()*6,-fx*s*(2+Math.random()*6)+fz*laju*.45),1.2+Math.random()*1.6,.7+Math.random()*.5)}}
dulu=state=='fly'?!air:false;
if(diAir&&state=='fly'&&laju>3){const kuat=clamp((laju-3)/14,0,1);
for(sisa+=dt*70*kuat;sisa>=1;sisa--){const s=Math.random()<.5?1:-1,o=V(p.x+fz*s*1.35-fx*(.5+Math.random()*2),-1.45,p.z-fx*s*1.35-fz*(.5+Math.random()*2));cipr(o,V(fz*s*(1+Math.random()*3)+fx*laju*.55,1+Math.random()*(2+3*punuk+2*kuat),-fx*s*(1+Math.random()*3)+fz*laju*.55),.5+Math.random()*.9*kuat,.45+Math.random()*.35)}
for(jarak+=laju*dt;jarak>=1.1;jarak-=1.1)for(const s of[-1,1])buih(p.x+fz*s*1.35-fx*(3+jarak),p.z-fx*s*1.35-fz*(3+jarak),1.1+kuat*.8,3.2)}}
else dulu=false;
const k=terang();
for(const q of air_){if(!q.m.visible)continue;q.t+=dt;const f=q.t/q.u;if(f>=1||!aktif){q.m.visible=false;continue}q.v.y-=14*dt;q.m.position.addScaledVector(q.v,dt);if(q.m.position.y<-1.6){q.m.visible=false;continue}q.m.scale.setScalar(q.s*(.6+f*1.4));q.m.material.color.setScalar(k);q.m.material.opacity=.85*(1-f)}
for(const q of jejak){if(!q.m.visible)continue;q.t+=dt;const f=q.t/q.u;if(f>=1||!aktif){q.m.visible=false;continue}q.m.scale.setScalar(q.s*(1+f*3.2));q.m.material.color.setScalar(k);q.m.material.opacity=.3*(1-f)}}}})();
let last=0;R.setAnimationLoop(t=>{const dt=Math.min((t-last)/1000,.05);last=t;const a=planes[sel];if(a&&a.rotor){const s=mesinMati&&state=='fly'?0:state=='fly'?22:4;a.rotor.rotateY(dt*s);a.ekorR.rotateX(dt*s*2)}if(a&&a.roda)rodaHeli(dt,a);if(a&&a.baling2)for(const o of a.baling2)o.rotateZ(dt*(state=='fly'&&!mesinMati?10+thr*35:0));banner.visible=hasBanner&&!(a&&a.id.startsWith('heli'));if(a&&a.baling)a.baling.rotateX(dt*(state=='fly'&&!mesinMati?10+thr*40:0));if(!a){R.render(S,cam);return}
if(state=='fly')step(dt,a);
if(banner.parent!==a.g)a.g.add(banner);if(!a.kait){a.kait=kait(a);if(a.kait.y>1e8)a.kait.set(0,1,-4);a.kait.x=0}a.g.updateMatrixWorld(true);const dunia=a.lvl.localToWorld(a.kait.clone()),turun=Math.max(-1.2,BH/2+.25-dunia.y);banner.position.copy(a.g.worldToLocal(dunia));gantung(turun);wave(t,state=='menu'?0:pit);
spin+=dt*(state=='fly'&&!mesinMati?8+thr*45:0);turnPart(a.prop,Z,spin);flapPos+=clamp(flaps-flapPos,-dt/1.5,dt/1.5);turnPart(a.fl,X,-flapPos*.55);moveGear(dt,a);
if(state=='menu'){laut_.jalan(dt,a,t);const an=t/9000,d=(innerWidth<innerHeight?27:18)*(hasBanner?1.4:1)*(a.far||1);a.lvl.rotation.x=0;const c0=pangkal(a),hb=hasBanner&&!a.id.startsWith('heli');cam.position.set(c0.x+Math.sin(an)*d,6,c0.z+Math.cos(an)*d);cam.lookAt(c0.x-(hb?5:0),innerHeight<700?-1:-2,c0.z+(hb?5:0))}
else{a.g.position.copy(p);a.g.rotation.set(-pit-aksi.lp,hdg,rol+aksi.rl+aksi.inv*Math.PI);{const f=aksi.rl+aksi.inv*Math.PI,h=1.2;a.g.position.x+=Math.cos(hdg)*Math.sin(f)*h;a.g.position.z-=Math.sin(hdg)*Math.sin(f)*h;a.g.position.y+=(1-Math.cos(f))*h;const m=Math.sin(aksi.lp)*h;a.g.position.x+=Math.sin(hdg)*m;a.g.position.z+=Math.cos(hdg)*m;a.g.position.y+=(1-Math.cos(aksi.lp))*h}if(air)a.g.rotation.z+=Math.sin(t/430)*.008;else if(v>4)a.g.position.y+=Math.sin(t/37)*.012*Math.min(v/20,1);
/* roda ekor: datar saat melaju */
const lv=air?1:clamp((v-6)/10,0,1);a.lvl.rotation.x=a.tilt*lv;a.lvl.position.y=-(a.y0+(a.y1-a.y0)*lv);
const f=V(Math.sin(hdg),0,Math.cos(hdg)),far=(cam.aspect<1?1.4:1)*(a.far||1),side=(hasBanner?34:20)*(a.far||1),want=view==2?p.clone().add(V(f.z*side,4,-f.x*side)).addScaledVector(f,hasBanner?-11:0):p.clone().addScaledVector(f,(view?-9:-18)*far).add(V(0,(view?3.5:6-pit*8)*far,0));
laut_.jalan(dt,a,t);
if(campur>0&&view!=3)cam.position.copy(camBiasa);
if(view==3){campur=0;cam.position.set(p.x+Math.sin(orb.a)*Math.cos(orb.e)*orb.d,Math.max(.8,p.y+1.5+Math.sin(orb.e)*orb.d),p.z+Math.cos(orb.a)*Math.cos(orb.e)*orb.d);cam.lookAt(p.x,p.y+1.5,p.z)}else{want.y=Math.max(want.y,1.5);cam.position.lerp(want,1-Math.exp(-dt*(view==2?20:7)));cam.position.addScaledVector(f,v*warp*dt*Math.exp(-dt*7));const la=view==2&&hasBanner?-11:8;camBiasa.copy(cam.position);lihat.set(p.x+f.x*la,p.y+2+Math.sin(pit)*8,p.z+f.z*la);
campur=clamp(campur+(aksi.loop?dt/1.2:-dt/1.8),0,1);
if(campur>0){const w=campur*campur*(3-2*campur),fx=Math.sin(kam.h),fz=Math.cos(kam.h),mj=kam.S*.14,cx=kam.x+fx*mj,cy=kam.y+kam.S*.15,cz=kam.z+fz*mj,d=kam.S*.27;
cam.position.lerp(V(cx-fx*d*.75-fz*d*.7,Math.max(cy-d*.1,1.5),cz-fz*d*.75+fx*d*.7),w);lihat.lerp(V((cx+p.x)/2,(cy+p.y)/2,(cz+p.z)/2),w)}
cam.lookAt(lihat)}
draw()}
if(ac)engine(a.id);
const c=state=='menu'?pangkal(planes[sel]):p;sun.target.position.copy(c);sun.position.copy(c).add(sun.userData.arah?V(...sun.userData.arah):V(-133,200,-80));sky.position.copy(cam.position);
apg.forEach((g,i)=>g.visible=Math.hypot(cam.position.x-A[i].x,cam.position.z-A[i].z)<5000);
R.render(S,cam)});
