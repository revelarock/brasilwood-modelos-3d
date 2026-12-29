// Modelo da casa, versão em madeira (mesma planta de ../residencia-184m2). Unidade: metro. x = da esquerda para a direita, z = do fundo (0) para a rua (24),
// y = nível do projeto (0,00 na calçada). Coordenadas lidas da planta, dos cortes AA e BB e da cobertura.
{
const $=i=>document.getElementById(i),T=window.THREE;
const start=()=>{
T.ColorManagement.legacyMode=false;
const view=$('view'),host=view.parentElement;
const R=new T.WebGLRenderer({antialias:true});
R.outputEncoding=T.sRGBEncoding;R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=1.02;
R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
R.setPixelRatio(Math.min(devicePixelRatio,2));view.append(R.domElement);
R.domElement.tabIndex=0;R.domElement.setAttribute('aria-label','Modelo 3D da casa. Use os botões para mudar a vista.');
const S=new T.Scene();S.background=new T.Color('#cfe3ee');S.fog=new T.Fog('#cfe3ee',45,110);
const world=new T.Group();world.position.set(-7.5,0,-12);S.add(world);
S.add(new T.HemisphereLight('#ffffff','#e6dccd',.78));
const sun=new T.DirectionalLight('#fff0d8',1.45);sun.position.set(13,22,17);sun.castShadow=true;
sun.shadow.mapSize.set(4096,4096);Object.assign(sun.shadow.camera,{left:-19,right:19,top:19,bottom:-19,near:1,far:60});
sun.shadow.bias=-.0004;sun.shadow.normalBias=.03;S.add(sun);
const lamp=new T.PointLight('#fff3e0',0,9,1.4);S.add(lamp);
const cam=new T.PerspectiveCamera(42,1,.05,200);
const ctl=new T.OrbitControls(cam,R.domElement);ctl.enableDamping=true;ctl.enablePan=true;

// ---------- materiais
const tex=(w,h,mx,my,draw)=>{const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(1/mx,1/my);t.encoding=T.sRGBEncoding;t.anisotropy=8;return t};
let seed=7;const rnd=()=>(seed=(seed*16807)%2147483647)/2147483647;
const telha=tex(512,512,1.6,1.6,(g,w,h)=>{const n=8,cw=w/n,ch=h/4;
 for(let r=0;r<4;r++)for(let i=0;i<n;i++){const l=44+rnd()*9,s=50+rnd()*8,x=i*cw,y=r*ch;
  const q=g.createLinearGradient(x,0,x+cw,0);q.addColorStop(0,`hsl(15 ${s}% ${l-19}%)`);q.addColorStop(.3,`hsl(17 ${s}% ${l}%)`);q.addColorStop(.6,`hsl(18 ${s}% ${l+4}%)`);q.addColorStop(1,`hsl(15 ${s}% ${l-19}%)`);
  g.fillStyle=q;g.fillRect(x,y,cw+1,ch+1);g.fillStyle='#3a150a73';g.fillRect(x,y+ch-7,cw+1,7);g.fillStyle='#ffd9b82e';g.fillRect(x+cw*.2,y+ch-12,cw*.6,4)}});
const ondul=tex(128,8,.36,1,(g,w,h)=>{const q=g.createLinearGradient(0,0,w,0);[[0,'#8d9294'],[.25,'#c4c8c9'],[.5,'#8d9294'],[.75,'#c4c8c9'],[1,'#8d9294']].forEach(a=>q.addColorStop(...a));g.fillStyle=q;g.fillRect(0,0,w,h)});
const grid=(cor,junta,m)=>tex(256,256,m,m,(g,w)=>{g.fillStyle=cor;g.fillRect(0,0,w,w);g.strokeStyle=junta;g.lineWidth=3;g.strokeRect(0,0,w,w)});
const madeira=tex(512,512,1.2,1.2,(g,w,h)=>{for(let i=0;i<6;i++){g.fillStyle=`hsl(29 ${32+rnd()*8}% ${57+rnd()*9}%)`;g.fillRect(0,i*h/6,w,h/6);g.fillStyle='#5b3a2055';g.fillRect(0,i*h/6,w,2);g.fillRect(rnd()*w,i*h/6,2,h/6);
 g.fillStyle='#5b3a2014';for(let k=0;k<7;k++)g.fillRect(0,(i+rnd())*h/6,w,1.5)}});
// tábuas: textura de cor com veios e relevo da junta. Uma tábua a cada 14 cm.
const veios=(g,x,y,w,h,n)=>{for(let i=0;i<n;i++){const yy=y+rnd()*h,x0=x+rnd()*w*.6,x1=x0+w*(.25+rnd()*.7),f=rnd()*6;g.strokeStyle=rnd()<.55?`rgba(70,30,8,${.05+rnd()*.14})`:`rgba(255,215,160,${.05+rnd()*.12})`;g.lineWidth=.6+rnd()*1.7;g.beginPath();
 for(let k=0;k<=12;k++)g.lineTo(Math.min(x0+(x1-x0)*k/12,x+w),yy+Math.sin(k*.7+f)*1.5);g.stroke()}};
const tabuas=(hh,ss,ll,n,mx,my)=>tex(1024,512,mx,my,(g,w,h)=>{const d=h/n;for(let i=0;i<n;i++){const y=i*d,c=rnd()*w;for(const [x,q] of[[0,c],[c,w-c]]){g.fillStyle=`hsl(${hh+rnd()*5} ${ss+rnd()*8}% ${ll+rnd()*8}%)`;g.fillRect(x,y,q,d);g.save();g.beginPath();g.rect(x,y,q,d);g.clip();veios(g,x,y,q,d,45);g.restore();g.fillStyle='#2d120455';g.fillRect(x,y,2,d)}
 const s=g.createLinearGradient(0,y,0,y+d);[[0,'#1a0a02b0'],[.07,'#1a0a0220'],[.2,'#ffe0b01c'],[.85,'#0000'],[1,'#1a0a0270']].forEach(a=>s.addColorStop(...a));g.fillStyle=s;g.fillRect(0,y,w,d)}});
const relevo=(()=>{const t=tex(8,512,2.4,1.12,(g,w,h)=>{const d=h/8;for(let y=0;y<h;y++){const k=((y+.5)%d)/d*2-1,n=Math.sign(k)*Math.abs(k)**5*-.85;g.fillStyle=`rgb(128,${Math.round(128-n*110)},${Math.round(128+Math.sqrt(1-n*n)*127)})`;g.fillRect(0,y,w,1)}});t.encoding=T.LinearEncoding;return t})();
const peca=(h,s,l)=>tex(512,256,1.6,.5,(g,w,k)=>{g.fillStyle=`hsl(${h} ${s}% ${l}%)`;g.fillRect(0,0,w,k);veios(g,0,0,w,k,170)});
const pedra=tex(512,512,1.2,.72,(g,w,h)=>{g.fillStyle='#857a6b';g.fillRect(0,0,w,h);const a=w/3,b=h/6;for(let j=0;j<6;j++)for(let i=-1;i<3;i++){const x=(i+(j%2)*.5)*a;const c=`hsl(${33+rnd()*7} 17% ${54+rnd()*17}%)`;g.fillStyle=c;g.fillRect(x+2,j*b+2,a-4,b-4);if(i<0)g.fillRect(x+w+2,j*b+2,a-4,b-4)}});
const grama=tex(256,256,2,2,(g,w)=>{g.fillStyle='#7d9a55';g.fillRect(0,0,w,w);for(let i=0;i<2600;i++){g.fillStyle=`hsl(${78+rnd()*22} 32% ${36+rnd()*18}%)`;g.fillRect(rnd()*w,rnd()*w,2,4)}});
const M=(c,o={})=>new T.MeshStandardMaterial({color:c,roughness:.85,...o});
const mt={parede:M('#fff',{map:tabuas(24,38,43,8,2.4,1.12),normalMap:relevo,roughness:.62}),pilar:M('#fff',{map:peca(21,42,30),roughness:.6}),quadro:M('#fff',{map:peca(31,48,55),roughness:.55}),forro:M('#fff',{map:tabuas(30,50,60,5,2.4,.6),roughness:.7,side:T.DoubleSide}),base:M('#fff',{map:pedra,roughness:.95}),azulejo:M('#fff',{map:grid('#f1ede4','#d8d0c2',.3),roughness:.4}),muro:M('#ddd3c4'),topo:M('#5d4a40'),laje:M('#efeae2',{side:T.DoubleSide}),
 telha:M('#fff',{map:telha,side:T.DoubleSide}),cume:M('#a3502d'),ondul:M('#fff',{map:ondul,side:T.DoubleSide}),beiral:M('#9a6236',{side:T.DoubleSide}),
 madeira:M('#fff',{map:madeira,roughness:.6}),piso:M('#fff',{map:grid('#e6dfd3','#c9bfb0',.6),roughness:.5}),pisoB:M('#fff',{map:grid('#d5dcdc','#b4bdbd',.3),roughness:.45}),
 concreto:M('#fff',{map:grid('#bdb6ab','#a39b8f',1)}),grama:M('#fff',{map:grama}),rua:M('#6f7072'),calcada:M('#c9c4bb'),lote:M('#a9b58c'),
 esq:M('#1f1d1c',{roughness:.45}),vidro:M('#9fc4d3',{transparent:true,opacity:.34,roughness:.05,metalness:.1,depthWrite:false}),porta:M('#fff',{map:peca(27,48,42),roughness:.5}),
 branco:M('#fbfaf7',{roughness:.35}),tecido:M('#c9c1b4'),azul:M('#41677c'),terra:M('#b45f3b'),mad2:M('#7b5236',{roughness:.6}),pedra:M('#3b3937',{roughness:.3}),inox:M('#b8bcbe',{roughness:.3,metalness:.6}),carro:M('#8e1f1b',{roughness:.3,metalness:.25}),pneu:M('#222'),folha:M('#54743a'),folha2:M('#6d8c47'),caixa:M('#3d78a8')};
// ---------- peças
const G={casa:0,telhado:0,muro:0,moveis:0};for(const k in G){G[k]=new T.Group();world.add(G[k])}
const face3=new Set([mt.parede,mt.pilar,mt.quadro,mt.base,mt.azulejo,mt.forro,mt.porta]);
const metro=new Set([mt.madeira,mt.piso,mt.pisoB,mt.concreto,mt.grama]);
const box=(x0,x1,y0,y1,z0,z1,m,g=G.casa,sh=true)=>{const a=x1-x0,b=y1-y0,c=z1-z0;if(a<=0||b<=0||c<=0)return;
 const q=new T.BoxGeometry(a,b,c);if(metro.has(m)){const p=q.attributes.position,u=q.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)+x0+a/2,p.getZ(i)+z0+c/2)}
 if(face3.has(m)){// veio acompanha o comprimento da peça; as tábuas seguem a altura real, contínuas entre paredes
  const p=q.attributes.position,n=q.attributes.normal,u=q.attributes.uv,pe=(m===mt.pilar||m===mt.quadro||m===mt.porta)&&b>a&&b>c;
  for(let i=0;i<p.count;i++){const X=p.getX(i)+x0+a/2,Y=p.getY(i)+y0+b/2,Z=p.getZ(i)+z0+c/2,ny=Math.abs(n.getY(i))>.5,h=ny?X:Math.abs(n.getX(i))>.5?Z:X,v=ny?Z:Y;pe?u.setXY(i,v,h):u.setXY(i,h,v)}}
 const o=new T.Mesh(q,m);o.position.set(x0+a/2,y0+b/2,z0+c/2);o.castShadow=sh&&m!==mt.vidro;o.receiveShadow=true;g.add(o);return o};
const cyl=(x,y0,y1,z,r,m,g=G.moveis,r2=r)=>{const o=new T.Mesh(new T.CylinderGeometry(r2,r,y1-y0,24),m);o.position.set(x,(y0+y1)/2,z);o.castShadow=o.receiveShadow=true;g.add(o);return o};
// parede: eixo 'x' corre em x (p = z inicial), 'z' corre em z (p = x inicial); vãos [início,fim,peitoril,topo,tipo,folhas]
const along=(ax,p,t,a,b,y0,y1,m,g)=>ax==='x'?box(a,b,y0,y1,p,p+t,m,g):box(p,p+t,y0,y1,a,b,m,g);
let base=.62;
const wall=(ax,p,t,a,b,y0,y1,vaos=[],m=mt.parede,g=G.casa)=>{let c=a;
 if(m===mt.parede&&y0<base){along(ax,p-.02,t+.04,a,b,y0,base,mt.base,g);y0=base}
 for(const [s,e,v0,v1,tipo,n] of vaos){along(ax,p,t,c,s,y0,y1,m,g);along(ax,p,t,s,e,y0,v0,m,g);along(ax,p,t,s,e,v1,y1,m,g);c=e;
  if(tipo==='j')janela(ax,p,t,s,e,v0,v1,n||2,g);
  if(tipo==='p'){const f=.07;along(ax,p-.01,t+.02,s,s+f,v0,v1,mt.quadro,g);along(ax,p-.01,t+.02,e-f,e,v0,v1,mt.quadro,g);along(ax,p-.01,t+.02,s,e,v1-f,v1,mt.quadro,g)}}
 along(ax,p,t,c,b,y0,y1,m,g)};
const janela=(ax,p,t,s,e,v0,v1,n,g)=>{const f=.055,q=p+t/2-.04,d=.08;
 along(ax,q,d,s,e,v0,v0+f,mt.quadro,g);along(ax,q,d,s,e,v1-f,v1,mt.quadro,g);
 for(let i=0;i<=n;i++){const c=s+(e-s)*i/n,l=i===0?c:i===n?c-f:c-f/2;along(ax,q,d,l,l+f,v0+f,v1-f,mt.quadro,g)}
 {const k=.09;for(const q of[p-.025,p+t]){along(ax,q,.025,s-k,e+k,v1,v1+k,mt.quadro,g);if(v0>base+.05)along(ax,q,.025,s-k,e+k,v0-k,v0,mt.quadro,g);along(ax,q,.025,s-k,s,v0,v1,mt.quadro,g);along(ax,q,.025,e,e+k,v0,v1,mt.quadro,g)}}
 along(ax,p+t/2-.008,.016,s+f,e-f,v0+f,v1-f,mt.vidro,g)};

// ---------- terreno
box(-70,85,-.3,-.02,-70,24,mt.lote,world,false);box(-70,85,-.3,0,24,25.5,mt.calcada,world,false);box(-70,85,-.3,-.12,25.5,33,mt.rua,world,false);
box(-70,85,-.3,-.03,33,90,mt.lote,world,false);
box(3.6,14.85,-.1,.34,.15,7.6,mt.grama);box(3.6,14.85,-.1,.34,7.6,8.6,mt.concreto);
box(13.5,14.85,-.1,.34,8.6,21,mt.concreto);box(.15,1.5,-.1,.34,8.75,15.55,mt.concreto);
box(5,15,-.1,.02,21,24,mt.grama);box(6.7,8.3,-.1,.035,21.3,24,mt.concreto);
{const s=new T.Shape([[21,-.1],[21,.34],[23.95,.02],[23.95,-.1]].map(a=>new T.Vector2(...a)));
 const o=new T.Mesh(new T.ExtrudeGeometry(s,{depth:4.85,bevelEnabled:false}),mt.calcada);o.rotation.y=-Math.PI/2;o.position.x=5;o.receiveShadow=true;G.casa.add(o);
 for(let i=1;i<10;i++){const z=21+i*.29;box(.15,5,.34-.32*(z-21)/2.95,.352-.32*(z-21)/2.95,z,z+.03,mt.topo,G.casa,false)}}
// ---------- pisos (níveis do projeto)
box(.15,3.45,0,.51,.15,8.6,mt.piso);box(.15,2.4,.505,.515,4.1,5.3,mt.pisoB);
box(.15,5,-.1,.34,15.55,21,mt.concreto);box(5,8.85,-.1,.34,15.4,21,mt.piso);box(5,8.85,-.1,.17,21,21.3,mt.piso);
box(1.65,8.85,0,.68,8.75,15.4,mt.piso);box(5.15,8.85,.3,.51,15.4,15.7,mt.piso);
box(5.8,10,.6,.685,8.75,12.25,mt.madeira);box(10.15,13.35,0,.68,8.75,13.4,mt.madeira);
box(8.85,10.1,0,.68,12.25,15.2,mt.piso);box(9,13.35,0,.68,15.2,20.8,mt.madeira);
box(10.15,13.35,.6,.69,13.55,15.05,mt.pisoB);box(10.15,13.35,.6,.69,15.2,16.7,mt.pisoB);
// ---------- paredes da casa (pé-direito 2,80; laje em +3,58)
const H=3.48,X='x',Z='z';
wall(X,8.6,.15,.15,13.5,0,H,[[.34,1.23,.51,2.61,'p'],[1.8,2.55,.68,2.78,'p'],[3.62,5.37,1.68,2.98,'j'],[6.9,8.9,1.68,2.98,'j'],[10.75,12.75,1.68,2.98,'j']]);
wall(Z,1.5,.15,8.75,15.55,0,H,[[13.1,14.7,1.68,2.98,'j']]);
wall(X,15.4,.15,1.65,5.15,0,H,[[2.6,4.2,1.68,2.98,'j']]);
base=.34;wall(Z,5,.15,15.55,19.7,0,H,[[16.21,16.71,.94,2.54,'j',1],[17.1,17.6,.94,2.54,'j',1],[17.98,18.48,.94,2.54,'j',1]]);
wall(X,19.5,.2,5.15,8.85,0,H,[[6.17,7.67,.34,2.44,'j',2]]);
box(6.86,6.89,1.1,1.7,19.72,19.76,mt.inox);box(6.95,6.98,1.1,1.7,19.72,19.76,mt.inox);
base=.62;wall(X,20.8,.2,8.85,13.5,0,H,[[10.17,12.17,1.68,2.98,'j']]);
wall(Z,13.35,.15,8.75,20.8,0,H,[[13.95,14.65,2.18,2.88,'j',1],[15.59,16.29,2.18,2.88,'j',1]]);
wall(X,12.25,.15,1.65,10,.62,H,[[4.73,5.47,.68,2.78,'p'],[9.13,9.87,.68,2.78,'p']]);
wall(Z,5.65,.15,8.75,12.25,.62,H);
wall(Z,10,.15,8.75,16.85,.62,H,[[12.52,13.27,.68,2.78,'p'],[14.29,14.96,.68,2.78,'p'],[15.93,16.58,.68,2.78,'p']]);
wall(Z,8.85,.15,12.4,20.8,0,H,[[13.33,14.23,.68,2.98]]);
wall(X,13.4,.15,10.15,13.35,.62,H);wall(X,15.05,.15,9,13.35,.62,H,[[9.13,9.87,.68,2.78,'p']]);wall(X,16.7,.15,10.15,13.35,.62,H);
// varanda: pilar e vigas
base=.34;
box(4.97,5.17,.34,2.94,20.8,21,mt.pilar);box(5.17,8.85,2.94,3.2,20.82,21,mt.pilar);box(4.98,5.16,2.94,3.2,19.7,21,mt.pilar);
box(5.02,8.85,3.2,H,20.86,20.96,mt.parede);box(5.02,5.12,3.2,H,19.7,20.86,mt.parede);
box(.15,4.97,2.62,2.88,20.83,20.99,mt.pilar);box(.15,.33,.34,2.62,20.82,21,mt.pilar);
const barra=(a,b,l,h,m,g)=>{const d=b.clone().sub(a),o=new T.Mesh(new T.BoxGeometry(l,h,d.length()),m);o.position.copy(a).addScaledVector(d,.5);o.lookAt(b);o.castShadow=o.receiveShadow=true;g.add(o)};
{const P=(x,y,z)=>new T.Vector3(x,y,z);barra(P(5.07,2.35,20.9),P(5.65,2.95,20.9),.09,.12,mt.pilar,G.casa);barra(P(5.07,2.1,20.9),P(4.5,2.68,20.9),.09,.12,mt.pilar,G.casa);barra(P(5.07,2.35,20.9),P(5.07,2.95,20.3),.09,.12,mt.pilar,G.casa)}
// pilares aparentes nos cantos e encontros de parede, um pouco salientes
for(const [x,z,y] of[[1.575,8.675,.62],[5.725,8.675,.62],[10.075,8.675,.62],[13.425,8.675,.62],[13.425,13.475,.62],[13.425,16.775,.62],[13.425,20.9,.62],[8.925,20.9,.34],[8.925,19.6,.34],[5.075,19.6,.34],[5.075,15.475,.34],[1.575,15.475,.62],[1.575,12.325,.62],[8.925,15.45,.34],[8.925,12.325,.62],[10.075,12.32,.62],[10.075,15.125,.62],[10.075,16.775,.62],[3.525,5.375,.5],[3.525,.24,.5],[3.525,8.5,.5]]){// salientes só para fora: por dentro ficam rentes ao revestimento
 const ox=x>13||x===3.525?.015:x<2?-.015:0,oz=z===8.675?-.015:0,hx=x===10.075||x===5.725?.085:.1,hz=[13.475,16.775,15.125,12.325,12.32].includes(z)?.085:.1;
 box(x+ox-hx,x+ox+hx,y,x===3.525?3.36:H,z+oz-hz,z+oz+hz,mt.pilar)}
// cozinha e banheiros: revestimento claro por dentro, como nas áreas em alvenaria do catálogo
const forra=(ax,p,a,b,y0,y1,v=[])=>wall(ax,p,.012,a,b,y0,y1,v,mt.azulejo);
forra(X,8.75,1.65,5.65,.68,H,[[1.8,2.55,.68,2.78],[3.53,5.46,1.59,3.07]]);forra(X,12.238,1.65,5.65,.68,H,[[4.73,5.47,.68,2.78]]);forra(Z,1.65,8.75,12.25,.68,H);forra(Z,5.638,8.75,12.25,.68,H);
for(const [z0,z1,d,j] of[[13.55,15.05,[14.29,14.96],[13.86,14.74]],[15.2,16.7,[15.93,16.58],[15.5,16.38]]]){forra(X,z0,10.15,13.35,.69,H);forra(X,z1-.012,10.15,13.35,.69,H);forra(Z,10.15,z0,z1,.69,H,[[...d,.69,2.78]]);forra(Z,13.338,z0,z1,.69,H,[[...j,2.09,2.97]])}
// suíte 2: lambri sobre os dois lados que encostam no muro
box(.15,.17,.515,3.98,.15,3.95,mt.parede);box(.17,3.45,.515,3.4,.15,.17,mt.parede);
forra(X,4.1,.15,2.4,.515,3.4);forra(X,5.288,.15,2.4,.515,3.36,[[.96,1.74,1.92,2.7]]);forra(Z,.15,4.1,5.3,.515,3.6);forra(Z,2.388,4.1,5.3,.515,3.36,[[4.58,5.24,.515,2.61]]);
// ---------- anexo dos fundos
base=.5;wall(Z,3.45,.15,.15,8.6,0,3.36,[[.83,2.33,1.51,2.71,'j'],[4.5,5.3,2.01,2.61,'j'],[6.5,8.45,.51,2.61,'j',4]]);
wall(X,3.95,.15,.15,2.55,.5,3.36);wall(Z,2.4,.15,4.1,5.3,.5,3.36,[[4.58,5.24,.51,2.61,'p']]);
wall(X,5.3,.15,.15,3.45,.5,3.36,[[1.05,1.65,2.01,2.61,'j',1],[2.62,3.38,.51,2.61,'p']]);
// portas abertas, no lado mostrado na planta
const L=(x0,x1,y,z0,z1,h=2.06)=>box(x0,x1,y+.01,y+h,z0,z1,mt.porta);
L(.36,.4,.51,8.77,9.64);L(1.84,1.88,.68,8.77,9.45);L(3.31,3.35,.51,4.6,5.28);L(1.76,2.38,.51,5.18,5.22);
L(5.42,5.46,.68,11.55,12.23);L(9.82,9.86,.68,11.55,12.23);L(10.17,10.85,.68,13.2,13.24);L(10.17,10.77,.69,14.9,14.94);L(10.17,10.77,.69,16.52,16.56);L(9.16,9.2,.68,15.22,15.9);
// ---------- muros
const cap=(x0,x1,y,z0,z1,g)=>box(x0-.03,x1+.03,y,y+.05,z0-.03,z1+.03,mt.topo,g);
box(0,.15,-.1,4.18,0,8.75,mt.muro);box(.15,3.6,-.1,4.18,0,.15,mt.muro);
box(0,.15,-.1,4.18,8.75,21,mt.muro,G.muro);box(3.6,15,-.1,4.18,0,.15,mt.muro,G.muro);box(14.85,15,-.1,4.18,.15,21,mt.muro,G.muro);
for(const x of[0,14.85]){const s=new T.Shape([[21,-.1],[21,2.94],[23.75,2.4],[23.75,-.1]].map(a=>new T.Vector2(...a)));
 const o=new T.Mesh(new T.ExtrudeGeometry(s,{depth:.15,bevelEnabled:false}),mt.muro);o.rotation.y=-Math.PI/2;o.position.x=x+.15;o.castShadow=o.receiveShadow=true;G.muro.add(o)}
wall(X,23.75,.25,5,15,-.1,2.4,[[7,8,.03,2.13]],mt.muro,G.muro);cap(5,15,2.4,23.75,24,G.muro);box(0,.15,-.1,2.4,23.75,24,mt.muro,G.muro);
wall(X,20.85,.15,13.5,14.85,-.1,2.9,[[13.7,14.6,.34,2.34]],mt.muro,G.muro);
box(14.55,14.59,.35,2.33,20,20.85,mt.porta,G.muro);
const ripas=(x0,x1,y0,y1,z)=>{box(x0,x1,y0,y0+.06,z,z+.05,mt.esq,G.muro);box(x0,x1,y1-.06,y1,z,z+.05,mt.esq,G.muro);const n=Math.round((x1-x0)/.13);for(let i=0;i<=n;i++){const x=x0+(x1-x0-.03)*i/n;box(x,x+.03,y0,y1,z+.01,z+.04,mt.esq,G.muro)}};
ripas(.15,5,.06,2.5,23.68);ripas(7,8,.06,2.1,23.85);
// ---------- telhados
const V=(x,y,z)=>new T.Vector3(x,y,z);
const face=(p,m,g,uv)=>{const q=new T.BufferGeometry(),P=[],U=[];for(const i of[0,1,2,0,2,3]){P.push(p[i].x,p[i].y,p[i].z);U.push(...uv[i])}
 q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('uv',new T.Float32BufferAttribute(U,2));q.computeVertexNormals();
 const o=new T.Mesh(q,m);o.castShadow=o.receiveShadow=true;g.add(o)};
const pt=(e,r,t,ye,ym,yr)=>V(e[0]+(r[0]-e[0])*t,t<.5?ye+(ym-ye)*t*2:ym+(yr-ym)*(t*2-1),e[1]+(r[1]-e[1])*t);
// água: beiral a→b, cumeeira d→c; a inclinação muda no meio (galbe), como nos cortes
const agua=(a,b,c,d,ye,ym,yr,g=G.telhado)=>{const dir=V(b[0]-a[0],0,b[1]-a[1]).normalize(),o=V(a[0],0,a[1]);let v=0;
 for(const [s,e] of[[0,.5],[.5,1]]){const p=[pt(a,d,s,ye,ym,yr),pt(b,c,s,ye,ym,yr),pt(b,c,e,ye,ym,yr),pt(a,d,e,ye,ym,yr)];
  const u=p.map(k=>k.clone().sub(o).setY(0).dot(dir)),k=p[3].clone().sub(p[0]);const len=Math.sqrt(k.lengthSq()-(u[3]-u[0])**2);
  face(p,mt.telha,g,[[u[0],v],[u[1],v],[u[2],v+len],[u[3],v+len]]);
  const q=p.map(w=>w.clone().setY(w.y-.1));face(q,mt.beiral,g,[[0,0],[0,0],[0,0],[0,0]]);v+=len}
 const A=V(a[0],ye,a[1]),B=V(b[0],ye,b[1]);face([A,B,B.clone().setY(ye-.13),A.clone().setY(ye-.13)],mt.beiral,g,[[0,0],[0,0],[0,0],[0,0]])};
const cume=(a,b,g=G.telhado)=>{const d=b.clone().sub(a),o=new T.Mesh(new T.CylinderGeometry(.09,.09,d.length(),10),mt.cume);o.position.copy(a).addScaledVector(d,.5);o.quaternion.setFromUnitVectors(V(0,1,0),d.normalize());o.castShadow=true;g.add(o)};
const Y=[3.45,4.07,5.13],c1=[5.75,12.08],c2=[9.25,12.08],c3=[9.25,17.53],q1=[.8,7.9],q2=[14.2,7.9],q3=[14.2,21.7],q4=[4.3,21.7],q5=[4.3,16.25],q6=[.8,16.25];
agua(q1,q2,c2,c1,...Y);agua(q1,q6,c1,c1,...Y);agua(q6,q5,c2,c1,...Y);agua(q5,q4,c3,c2,...Y);agua(q4,q3,c3,c3,...Y);agua(q3,q2,c2,c3,...Y);
for(const [q,c] of[[q1,c1],[q6,c1],[q2,c2],[q4,c3],[q3,c3]]){cume(pt(q,c,0,...Y),pt(q,c,.5,...Y));cume(pt(q,c,.5,...Y),pt(q,c,1,...Y))}
cume(V(c1[0],Y[2],c1[1]),V(c2[0],Y[2],c2[1]));cume(V(c2[0],Y[2],c2[1]),V(c3[0],Y[2],c3[1]));
// caibros aparentes no beiral
for(const [a,b,c] of[[q1,q2,c1],[q2,q3,c2],[q3,q4,c3],[q4,q5,c3],[q5,q6,c1],[q6,q1,c1]]){const d=V(b[0]-a[0],0,b[1]-a[1]),L=d.length();d.normalize();let n=V(-d.z,0,d.x);const w=V(c[0]-a[0],0,c[1]-a[1]);let run=w.dot(n);if(run<0){n.negate();run=-run}
 const k=1/(run/2)*(Y[1]-Y[0]),N=Math.round((L-1.6)/.75);for(let i=0;i<=N;i++){const e=V(a[0],Y[0]-.15,a[1]).addScaledVector(d,.8+(L-1.6)*i/N).addScaledVector(n,.03),f=e.clone().addScaledVector(n,1);f.y+=k;barra(e,f,.06,.11,mt.pilar,G.telhado)}}
// forro de madeira (no lugar da laje)
box(1.5,13.5,3.48,3.58,8.6,15.55,mt.forro,G.telhado);box(5,13.5,3.48,3.58,15.55,21,mt.forro,G.telhado);
// torre da caixa d'água
wall(X,13.4,.15,10,11.68,3.58,6.21,[],mt.parede,G.telhado);wall(X,16.7,.15,10,11.68,3.58,6.21,[],mt.parede,G.telhado);
wall(Z,10,.15,13.55,16.7,3.58,6.21,[],mt.parede,G.telhado);wall(Z,11.53,.15,13.55,16.7,3.58,6.21,[],mt.parede,G.telhado);
{const y=[6.18,6.44,6.7],a=[9.7,13.1],b=[11.97,13.1],c=[11.97,17.15],d=[9.7,17.15],e=[10.84,14.53],f=[10.84,15.72];
 agua(a,b,e,e,...y);agua(b,c,f,e,...y);agua(c,d,f,f,...y);agua(d,a,e,f,...y);
 for(const [q,k] of[[a,e],[b,e],[c,f],[d,f]])cume(pt(q,k,0,...y),pt(q,k,1,...y));cume(V(e[0],6.7,e[1]),V(f[0],6.7,f[1]))}
// garagem: cai para a rua; fibrocimento do anexo: cai para o quintal
const plano=(p,uv,m,forro=mt.beiral)=>{face(p,m,G.telhado,uv);const q=p.map(w=>w.clone().setY(w.y-.07));face(q,forro,G.telhado,uv);
 for(let i=0;i<4;i++){const j=(i+1)%4;face([p[i],p[j],q[j],q[i]],mt.beiral,G.telhado,uv)}};
plano([V(.15,2.95,21.7),V(4.3,2.95,21.7),V(4.3,3.38,15.55),V(.15,3.38,15.55)],[[0,0],[4.15,0],[4.15,6.2],[0,6.2]],mt.telha);
plano([V(4.3,3.29,.15),V(4.3,3.29,8.6),V(.15,4.12,8.6),V(.15,4.12,.15)],[[0,0],[8.45,0],[8.45,4.2],[0,4.2]],mt.ondul,mt.forro);
// ---------- móveis e louças
const f=G.moveis,b=(...a)=>box(...a,f);
const cama=(x,z,w,y,cor,dir)=>{// dir: lado da cabeceira ('n','s','l','o'), x,z = canto
 const h=dir==='n'||dir==='s',W=h?w:2,D=h?2:w;b(x,x+W,y+.08,y+.3,z,z+D,mt.mad2);b(x+.02,x+W-.02,y+.3,y+.52,z+.02,z+D-.02,mt.branco);
 const cut=(m0,m1,y0,y1,m)=>dir==='n'?b(x-.01,x+W+.01,y0,y1,z+m0,z+m1,m):dir==='s'?b(x-.01,x+W+.01,y0,y1,z+D-m1,z+D-m0,m):dir==='o'?b(x+m0,x+m1,y0,y1,z-.01,z+D+.01,m):b(x+W-m1,x+W-m0,y0,y1,z-.01,z+D+.01,m);
 cut(0,.06,y+.06,y+1.05,mt.mad2);cut(.75,1.99,y+.36,y+.56,cor);cut(.14,.52,y+.52,y+.62,mt.tecido)};
const armario=(x0,x1,y,z0,z1)=>{b(x0,x1,y,y+2.3,z0,z1,mt.branco)};
cama(10.6,17.9,1.6,.68,mt.azul,'n');cama(6.9,8.95,1.4,.69,mt.terra,'n');cama(11.33,9.3,1.4,.68,mt.azul,'l');cama(.75,.2,1.2,.51,mt.terra,'n');
b(10.05,10.5,.68,1.18,17.9,18.3,mt.mad2);b(12.3,12.75,.68,1.18,17.9,18.3,mt.mad2);
armario(9.02,9.55,.68,17.2,19.8);armario(9.4,9.98,.69,8.8,10.9);armario(10.18,10.72,.68,9.3,11.8);armario(.2,.75,.51,2.35,3.9);
// sala de estar
b(8,8.8,.34,.76,16.6,18.9,mt.tecido);b(8.55,8.82,.76,1.16,16.6,18.9,mt.tecido);b(8,8.8,.76,.94,16.6,16.8,mt.tecido);b(8,8.8,.76,.94,18.7,18.9,mt.tecido);b(8.38,8.56,.77,1.1,17,17.4,mt.terra);b(8.38,8.56,.77,1.1,18.1,18.5,mt.azul);
b(6.35,7.6,.34,.355,16.7,18.8,mt.azul);b(6.65,7.25,.62,.67,17.2,18.3,mt.mad2);b(6.7,6.76,.35,.62,17.25,17.3,mt.esq);b(7.14,7.2,.35,.62,17.25,17.3,mt.esq);b(6.7,6.76,.35,.62,18.2,18.25,mt.esq);b(7.14,7.2,.35,.62,18.2,18.25,mt.esq);
b(5.18,5.55,.34,.84,16.8,18.7,mt.mad2);b(5.24,5.29,.9,1.6,17.05,18.45,mt.esq);
// sala de jantar
b(3.4,5.4,1.38,1.43,13.5,14.4,mt.mad2);for(const x of[3.5,5.24])for(const z of[13.58,14.26])b(x,x+.06,.68,1.38,z,z+.06,mt.mad2);
for(const x of[3.6,4.2,4.8])for(const [z,k] of[[13.05,13.05],[14.45,14.85]]){b(x,x+.42,1.1,1.15,z,z+.42,mt.tecido);b(x,x+.42,1.15,1.58,k,k+.04,mt.tecido);for(const u of[.02,.36])for(const w of[.02,.36])b(x+u,x+u+.04,.68,1.1,z+w,z+w+.04,mt.mad2)}
b(6.2,8.2,.68,1.5,12.42,12.85,mt.mad2);
// cozinha: bancada, fogão, pia, ilha e geladeira
b(2.68,5.65,.68,1.54,8.75,9.33,mt.branco);b(2.65,5.65,1.54,1.58,8.75,9.36,mt.pedra);b(2.73,3.3,.7,1.6,8.77,9.35,mt.inox);b(2.75,3.28,1.6,1.61,8.8,9.32,mt.esq);
for(const x of[2.87,3.16])for(const z of[8.93,9.19])cyl(x,1.61,1.625,z,.06,mt.inox);
b(4.4,4.88,1.575,1.587,8.93,9.27,mt.inox);b(4.63,4.66,1.58,1.85,8.84,8.87,mt.inox);b(4.63,4.66,1.82,1.85,8.84,9.05,mt.inox);
b(3.62,4.12,.68,1.54,10.23,12.25,mt.mad2);b(3.59,4.15,1.54,1.58,10.2,12.25,mt.pedra);b(1.68,2.38,.68,2.48,11.5,12.2,mt.inox);
for(const z of[10.6,11.2,11.75]){cyl(4.42,.68,1.3,z,.03,mt.esq);cyl(4.42,1.3,1.35,z,.17,mt.mad2)}
// louças
const bacia=(x,y,z,s=1)=>{b(x-.2,x+.2,y+.38,y+.75,z,z+.18*s>z?z+.18:z,mt.branco);cyl(x,y,y+.38,z+.4,.13,mt.branco,f,.2);cyl(x,y+.38,y+.42,z+.4,.21,mt.branco)};
const pia=(x,y,z)=>{b(x-.27,x+.27,y+.72,y+.85,z,z+.45,mt.branco);b(x-.19,x+.19,y+.851,y+.853,z+.12,z+.38,mt.tecido);b(x-.08,x+.08,y,y+.72,z+.05,z+.2,mt.branco);b(x-.015,x+.015,y+.85,y+1,z+.04,z+.07,mt.inox);b(x-.27,x+.27,y+1.15,y+1.85,z,z+.02,mt.inox)};
const box2=(x,y,z0,z1)=>{b(x,x+.01,y,y+1.9,z0,z1,mt.vidro);b(x-.01,x+.02,y+1.88,y+1.92,z0,z1,mt.esq)};
pia(10.67,.69,13.55);bacia(11.77,.69,13.55);box2(12.35,.69,13.55,15.05);pia(10.67,.69,15.2);bacia(11.77,.69,15.2);box2(12.35,.69,15.2,16.7);
pia(2,.515,4.1);bacia(1.35,.515,4.1);box2(1.05,.515,4.1,5.3);
for(const [x,z,y] of[[12.85,13.62,2.7],[12.85,15.27,2.7],[.6,4.17,2.5]]){b(x-.015,x+.015,y,y+.03,z-.07,z+.3,mt.inox);cyl(x,y-.04,y,z+.3,.09,mt.inox)}
// área de serviço
b(.2,.8,.51,1.4,6,6.62,mt.branco);cyl(.81,.9,.92,6.3,.18,mt.esq).rotation.z=Math.PI/2;b(.2,.75,.51,1.38,6.8,7.5,mt.branco);b(.27,.68,1.381,1.385,6.87,7.43,mt.tecido);
// carro
{const s=new T.Shape();s.moveTo(0,.25);s.lineTo(4.1,.25);s.lineTo(4.12,.62);s.quadraticCurveTo(4.05,.82,3.5,.88);s.lineTo(2.95,.93);s.quadraticCurveTo(2.5,1.4,2.05,1.43);s.lineTo(1.05,1.43);s.quadraticCurveTo(.5,1.38,.22,.95);s.quadraticCurveTo(-.03,.88,0,.25);
 const c=new T.Group(),o=new T.Mesh(new T.ExtrudeGeometry(s,{depth:1.6,bevelSize:.05,bevelThickness:.05,bevelSegments:3}),mt.carro);o.castShadow=o.receiveShadow=true;c.add(o);
 const w=new T.Shape([[.55,.96],[2.72,.96],[2.4,1.3],[2.05,1.36],[1.1,1.36]].map(a=>new T.Vector2(...a)));const j=new T.Mesh(new T.ExtrudeGeometry(w,{depth:1.72,bevelEnabled:false}),mt.pedra);j.position.z=-.06;c.add(j);
 for(const x of[.8,3.25])for(const z of[.06,1.54]){const r=new T.Mesh(new T.CylinderGeometry(.31,.31,.2,24),mt.pneu);r.rotation.x=Math.PI/2;r.position.set(x,.31,z);c.add(r);const k=new T.Mesh(new T.CylinderGeometry(.17,.17,.215,16),mt.inox);k.rotation.x=Math.PI/2;k.position.copy(r.position);c.add(k)}
 for(const z of[.1,1.25]){box(4.06,4.14,.6,.72,z,z+.25,mt.branco,c);box(-.04,.03,.66,.8,z,z+.25,mt.terra,c)}
 c.rotation.y=Math.PI/2;c.position.set(1.7,.34,20.4);f.add(c)}
// jardim
const verde=new T.Group();world.add(verde);
const arbusto=(x,y,z,r,m=mt.folha)=>{const o=new T.Mesh(new T.IcosahedronGeometry(r,2),m);const p=o.geometry.attributes.position;for(let i=0;i<p.count;i++){const n=1+.13*Math.sin(p.getX(i)*17/r*.4)*Math.cos(p.getZ(i)*13/r*.4+p.getY(i)*9/r*.4);p.setXYZ(i,p.getX(i)*n,p.getY(i)*n,p.getZ(i)*n)}o.geometry.computeVertexNormals();o.position.set(x,y,z);o.castShadow=o.receiveShadow=true;verde.add(o)};
for(let i=0;i<8;i++)arbusto(9.2+i*.56,.24,21.32,.25+.05*(i%3),i%2?mt.folha:mt.folha2);
for(const [x,z,s] of[[12.4,2.6,1],[-1.6,25,.8]]){const y=x<0?0:.34;cyl(x,y,y+1.9*s,z,.12*s,mt.mad2,verde,.08*s);arbusto(x,y+2.6*s,z,1.05*s);arbusto(x+.6*s,y+2.2*s,z+.3*s,.7*s,mt.folha2);arbusto(x-.55*s,y+2.3*s,z-.3*s,.75*s,mt.folha2)}
for(let i=0;i<6;i++)arbusto(14.45,.6,1+i*1.05,.36,i%2?mt.folha:mt.folha2);

// ---------- ambientes: nome, área do projeto, etiqueta [x,z], olho [x,z], alvo [x,y,z], piso
const A=[
['Varanda','4,81 m²',[7,20.4],[5.5,20.75],[8.2,1.3,19.7],.34],
['Sala de estar','15,17 m²',[7,17.5],[5.55,19.15],[8.1,1.35,16.3],.34],
['Sala de jantar','20,16 m²',[4.4,14],[8.4,14.9],[4,1.5,13.3],.68],
['Cozinha','14,00 m²',[3.6,10.6],[5.2,11.2],[2.9,1.45,9.3],.68],
['Suíte 1','18,68 m²',[11.4,19.2],[12.95,20.4],[10.6,1.3,17.6],.68],
['Banheiro da suíte 1','4,80 m²',[11.7,16],[10.35,16.4],[12.2,1.45,15.5],.68],
['Quarto 1','14,88 m²',[11.7,11.2],[12.9,13],[11.4,1.3,9.6],.68],
['Quarto 2','14,70 m²',[7.6,10.6],[6.1,11.95],[8.2,1.4,9.4],.68],
['Banheiro social','4,80 m²',[11.7,14.3],[10.35,14.75],[12.2,1.45,13.9],.68],
['Suíte 2','11,55 m²',[1.8,2.2],[3.1,3.75],[1.3,1.3,1],.51],
['Área de serviço','11,55 m²',[1.8,7],[2.9,8.25],[.9,1.3,6.2],.51],
['Garagem','26,43 m²',[2.6,18.4],[4.6,20.8],[1.6,1.2,17.5],.34]];
const tags=A.map(a=>{const d=document.createElement('div');d.textContent=a[0];const s=document.createElement('small');s.textContent=a[1];d.append(s);$('tags').append(d);return d});
const btns=A.map((a,i)=>{const e=document.createElement('button');e.id='r-'+i;for(const t of[a[0],a[1]]){const s=document.createElement('span');s.textContent=t;e.append(s)}e.onclick=()=>entrar(i);$('rooms').append(e);return e});

// ---------- câmera
const slow=matchMedia('(prefers-reduced-motion:reduce)').matches;
let W=1,Ht=1,modo='frente',sala=-1,anim=null,dirty=2;
const w3=(x,y,z)=>V(x-7.5,y,z-12);
const go=(p,t,fov,done)=>{anim={p0:cam.position.clone(),t0:ctl.target.clone(),f0:cam.fov,p,t,fov,k:slow?1:0,done};ctl.enabled=false;dirty=2};
const mark=()=>{for(const v of['frente','fundos','planta'])$('v-'+v).setAttribute('aria-pressed',modo===v);btns.forEach((e,i)=>e.setAttribute('aria-pressed',i===sala));
 for(const k in{telhado:1,muro:1,moveis:1})$('t-'+k).setAttribute('aria-pressed',G[k].visible);
 $('ht').textContent=sala>=0?'Arraste para olhar em volta':'Arraste para girar, use a roda ou dois dedos para aproximar';dirty=2};
const show=(k,v)=>{if(G[k].visible!==v){G[k].visible=v;R.shadowMap.needsUpdate=true}};
const vista=v=>{modo=v;lamp.intensity=0;S.fog.near=v==='planta'?200:45;S.fog.far=v==='planta'?400:110;const dentro=sala>=0;sala=-1;const far=Math.max(1,1.25/cam.aspect);
 if(v==='planta')show('telhado',false);else if(dentro)show('telhado',true);
 Object.assign(ctl,{enableZoom:true,enablePan:true,rotateSpeed:.7,minDistance:4,maxDistance:v==='planta'?140:60,maxPolarAngle:1.5,minPolarAngle:0});
 const P={frente:[V(-9.5,10.5,25).multiplyScalar(1.02*far),V(.3,.6,1.2)],fundos:[V(14,13,-21).multiplyScalar(1.02*far),V(0,1,-1)],planta:[V(0,Math.max(34,17.5/cam.aspect)/2/Math.tan(Math.PI/18),1.3),V(0,0,1.2)]}[v];
 go(P[0],P[1],v==='planta'?20:42);mark()};
const entrar=i=>{const a=A[i];sala=i;modo='';for(const k in G)show(k,true);lamp.intensity=.55;lamp.position.copy(w3(a[2][0],a[5]+2.4,a[2][1]));S.fog.near=45;S.fog.far=110;const e=w3(a[3][0],a[5]+1.58,a[3][1]),t=w3(...a[4]);t.y=e.y-.2*Math.hypot(t.x-e.x,t.z-e.z);const d=t.sub(e).normalize().multiplyScalar(.1);
 Object.assign(ctl,{enableZoom:false,enablePan:false,rotateSpeed:-.35,minDistance:0,maxDistance:1,minPolarAngle:.7,maxPolarAngle:2.4});
 anim=null;cam.position.copy(e);ctl.target.copy(e).add(d);cam.fov=cam.aspect<1?84:70;cam.updateProjectionMatrix();ctl.enabled=true;ctl.update();mark()};
for(const v of['frente','fundos','planta'])$('v-'+v).onclick=()=>vista(v);
for(const k of['telhado','muro','moveis'])$('t-'+k).onclick=()=>{show(k,!G[k].visible);mark()};
ctl.addEventListener('start',()=>$('hint').hidden=true);ctl.addEventListener('change',()=>dirty=2);
R.domElement.addEventListener('keydown',e=>{const d={ArrowLeft:.12,ArrowRight:-.12}[e.key];if(!d)return;e.preventDefault();
 const o=sala>=0?ctl.target:cam.position,c=sala>=0?cam.position:ctl.target;o.sub(c).applyAxisAngle(V(0,1,0),d).add(c);ctl.update();dirty=2});
let lar=tags.map(d=>d.offsetWidth);document.fonts?.ready.then(()=>{lar=tags.map(d=>d.offsetWidth);dirty=2});
const size=()=>{lar=tags.map(d=>d.offsetWidth);W=host.clientWidth;Ht=host.clientHeight;if(!W||!Ht)return;R.setSize(W,Ht);cam.aspect=W/Ht;cam.updateProjectionMatrix();dirty=2};
const draw=()=>{const on=!G.telhado.visible&&sala<0;
 const usados=[];// etiquetas que cairiam sobre outra ficam ocultas até a pessoa aproximar
 tags.forEach((d,i)=>{const p=w3(A[i][2][0],1.2,A[i][2][1]).project(cam),x=(p.x+1)/2*W,y=(1-p.y)/2*Ht,w=lar[i];
  const ok=on&&p.z<1&&Math.abs(p.x)<1.05&&Math.abs(p.y)<1.05&&!usados.some(u=>Math.abs(u[0]-x)<(u[2]+w)/2+3&&Math.abs(u[1]-y)<(W<700?23:43));
  d.style.visibility=ok?'visible':'hidden';if(ok){usados.push([x,y,w]);d.style.transform=`translate(${x}px,${y}px) translate(-50%,-50%)`}});
 R.render(S,cam)};
const passo=()=>{if(anim){anim.k=Math.min(1,anim.k+.03);const e=1-(1-anim.k)**3;cam.position.lerpVectors(anim.p0,anim.p,e);ctl.target.lerpVectors(anim.t0,anim.t,e);cam.fov=anim.f0+(anim.fov-anim.f0)*e;cam.updateProjectionMatrix();cam.lookAt(ctl.target);dirty=2;
  if(anim.k===1){anim=null;ctl.enabled=true;ctl.update()}}else ctl.update();
 if(dirty>0){dirty--;draw()}requestAnimationFrame(passo)};
size();R.shadowMap.needsUpdate=true;cam.position.set(-14,14,24);vista('frente');anim.k=1;
const ro=new ResizeObserver(size);ro.observe(host);
$('msg').remove();requestAnimationFrame(passo);
window.casa={S,R,T,vista,entrar,show,mark,cam,ctl,draw,G}};
try{if(!T||!T.OrbitControls)throw 0;start()}catch(e){console.error(e);const m=$('msg');if(m)m.textContent='Não foi possível abrir o modelo 3D neste navegador. Tente pelo Chrome, Edge ou Safari atualizado.'}
}
