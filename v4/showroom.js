(() => {
'use strict';
const canvas=document.getElementById('glcanvas'),area=document.getElementById('canvasArea');
function initCSS3D(){
  if(area.classList.contains('css3d'))return true;
  if(!window.CSS||!CSS.supports('transform-style','preserve-3d'))return false;
  area.classList.add('failed','css3d');area.setAttribute('aria-label','Интерактивная пространственная модель');
  const el=(cls,parent)=>{const e=document.createElement('div');e.className=cls;if(parent)parent.appendChild(e);return e}, px=x=>x+'px';
  const root=el('css-stage',area),halo=el('css-stage-halo',root),zoom=el('css-zoom',root),world=el('css-world',zoom),floor=el('css-floor',world),model=el('css-model',world);
  const dark='linear-gradient(135deg,#69735d,#2b3c32 44%,#1c2c24)', fabric='repeating-linear-gradient(105deg,#ffffff10 0 1px,transparent 1px 4px),linear-gradient(145deg,#eee8d6 0%,#d1cbb7 47%,#a59e89 100%)', cushion='repeating-linear-gradient(80deg,#ffffff0d 0 1px,transparent 1px 4px),linear-gradient(145deg,#ebe6d8,#c2bfab)', olive='linear-gradient(145deg,#bac5a0,#6b7d5a)', walnut='repeating-linear-gradient(98deg,#422e1d22 0 1px,transparent 1px 5px),linear-gradient(125deg,#997556,#60452d 55%,#38271e)', gold='linear-gradient(100deg,#5a4a32 0%,#e9ca85 23%,#a58049 52%,#ecd3a0 78%,#6c5032)', cream='linear-gradient(140deg,#ffffff,#e4e1d6 55%,#a8a99e)', opal='radial-gradient(circle at 31% 24%,#fffae8,#f7dfac 43%,#be9859 100%)';
  const stone=(light,dark)=>'repeating-linear-gradient(36deg,transparent 0 19px,'+dark+'4a 22px,transparent 24px 39px,'+dark+'30 42px,transparent 44px 74px),linear-gradient(143deg,'+light+' 12%,'+light+' 56%,'+dark+' 150%)';
  const marble=stone('#ded7c5','#817662'),stoneGray=stone('#bcbdb4','#555e59'),stoneCream=stone('#e2dace','#8c887c');
  function part(parent,x,y,z,rx=0,ry=0,rz=0){const p=el('css-part',parent);p.style.transform='translate3d('+px(x)+','+px(-y)+','+px(z)+') rotateX('+rx+'deg) rotateY('+ry+'deg) rotateZ('+rz+'deg)';return p}
  function face(p,w,h,bg,transform,shine=1,radius=0,extra=''){const f=el('css-face '+extra,p);Object.assign(f.style,{width:px(w),height:px(h),background:bg,transform:'translate(-50%,-50%) '+transform,filter:'brightness('+shine+')',borderRadius:px(radius)});return f}
  function box(parent,x,y,z,w,h,d,bg,rx=0,ry=0,rz=0,round=2){const p=part(parent,x,y,z,rx,ry,rz);face(p,w,h,bg,'translateZ('+px(d/2)+')',1,round);face(p,w,h,bg,'rotateY(180deg) translateZ('+px(d/2)+')',.7,round);face(p,d,h,bg,'rotateY(90deg) translateZ('+px(w/2)+')',.79,round);face(p,d,h,bg,'rotateY(-90deg) translateZ('+px(w/2)+')',.68,round);face(p,w,d,bg,'rotateX(90deg) translateZ('+px(h/2)+')',1.12,round);face(p,w,d,bg,'rotateX(-90deg) translateZ('+px(h/2)+')',.59,round);return p}
  function disc(parent,x,y,z,w,d,bg,rx=90,ry=0,extra=''){const p=part(parent,x,y,z);const f=face(p,w,d,bg,'rotateX('+rx+'deg) rotateY('+ry+'deg)',1,0,extra);f.style.borderRadius='50%';return f}
  function cylinder(parent,x,y,z,w,d,h,bg,top=bg,segments=24,rx=0,ry=0,rz=0){const p=part(parent,x,y,z,rx,ry,rz),rX=w/2,rZ=d/2;for(let i=0;i<segments;i++){const t=2*Math.PI*i/segments,c=Math.cos(t),s=Math.sin(t),xx=rX*s,zz=rZ*c,theta=Math.atan2(s/rX,c/rZ)*180/Math.PI,tangent=Math.hypot(rX*c,rZ*s),fw=2*tangent*Math.tan(Math.PI/segments)+.7,shine=.72+.28*(.5+.5*Math.cos(t+.25));face(p,fw,h,bg,'translate3d('+px(xx)+',0,'+px(zz)+') rotateY('+theta+'deg)',shine,0)}let t=face(p,w,d,top,'rotateX(90deg) translateZ('+px(h/2)+')',1.06);t.style.borderRadius='50%';let b=face(p,w,d,bg,'rotateX(-90deg) translateZ('+px(h/2)+')',.7);b.style.borderRadius='50%';return p}
  function orb(parent,x,y,z,w,h,bg=opal,glow=false){const p=part(parent,x,y,z);for(const r of [[0,0],[0,90],[90,0]]){const f=face(p,w,h,bg,'rotateX('+r[0]+'deg) rotateY('+r[1]+'deg)',1,0);f.style.borderRadius='50%';if(glow)f.style.boxShadow='0 0 10px #f9dca94a'}return p}
  function thinRing(parent,x,y,z,w,d,color=gold,thick=3){const p=part(parent,x,y,z);for(let i=0;i<36;i++){const t=i*Math.PI/18,xx=w/2*Math.sin(t),zz=d/2*Math.cos(t),len=2*Math.hypot(w/2*Math.cos(t),d/2*Math.sin(t))*Math.tan(Math.PI/36)+.5;box(p,xx,0,zz,len,thick,thick,color,0,t*180/Math.PI,0,1)}return p}
  cylinder(world,0,-16,0,304,304,25,dark,marble,48);cylinder(world,0,-24,0,310,310,4,gold,gold,48);cylinder(world,0,-31,0,340,340,3,'#4a6251','#344b3b',48);
  disc(world,0,1,10,208,118,'radial-gradient(ellipse,#18231b91 0%,#26302640 38%,transparent 72%)');
  function sofa(){
    box(model,0,16,0,208,22,99,walnut,0,0,0,3);
    for(let x of [-90,90])for(let z of [-35,35])cylinder(model,x,8,z,8,8,16,gold,gold,8);
    box(model,0,31,0,212,36,103,fabric,0,0,0,9);
    box(model,0,60,-36,207,52,28,fabric,-7,0,0,10);
    for(let x of [-63,0,63]){box(model,x,49,14,61,18,76,cushion,0,0,0,9);box(model,x,79,-30,61,50,25,cushion,-8,0,0,10)}
    for(let x of [-96,96])box(model,x,55,3,27,60,101,fabric,0,0,0,9);
    box(model,-67,76,-14,33,34,14,olive,14,0,-13,9);
    box(model,66,73,-9,37,29,12,walnut,22,0,15,8);
    cylinder(model,119,7,67,33,33,14,walnut,walnut,18);cylinder(model,119,29,67,7,7,37,gold,gold,12);
    cylinder(model,119,49,67,55,55,7,marble,marble,24);cylinder(model,119,56,67,13,13,8,'#b79965','#d6bd85',12);
    orb(model,119,63,67,13,16,'radial-gradient(circle at 25% 30%,#cbb892,#745136)');
  }
  function tiles(){
    const mats=['linear-gradient(130deg,#d5a887,#a77658)','linear-gradient(130deg,#c5b59a,#9c8a72)','linear-gradient(130deg,#b19c7f,#82735e)','linear-gradient(130deg,#ddb79b,#a8714d)'];
    for(let j=0;j<3;j++){let p=part(model,-67+67*j,0,-12+j*8,0,-12+j*12,0);box(p,0,8,0,63,14,50,walnut,0,0,0,3);box(p,0,73,0,60,126,8,'#634b3b',0,0,0,2);for(let row=0;row<4;row++)for(let col=0;col<3;col++)box(p,-19+col*19,26+row*29,7,18,28,6,mats[(row+col+j)%4],0,0,0,3)}
    for(let j=0;j<5;j++)box(model,-13,4+j*5,72,104,4,61,mats[j%4],0,-13+j*2,0,1)
  }
  function slabs(){
    const stones=[marble,stoneGray,stoneCream];for(let j=0;j<3;j++){const p=part(model,-69+j*67,0,-17+j*13,0,-15+j*14,0);box(p,0,8,0,86,13,48,walnut,0,0,0,3);box(p,0,93-j*8,0,80,171-j*15,8,stones[j],0,0,0,1)}
    for(let j=0;j<4;j++)box(model,-7,4+j*5,78,115,4,75,stones[j%3],0,16-j*2,0,1)
  }
  function bath(){
    const p=part(model,-6,0,0,0,-7,0),outside='linear-gradient(130deg,#f2f0e8,#b6b8b1 75%,#9a9e94)';cylinder(p,0,8,0,176,85,14,outside,cream,32);cylinder(p,0,29,0,188,100,37,outside,'radial-gradient(ellipse at center,#748078 0%,#b0b5af 40%,#e4e6db 69%,#f6f5ed 77%,#d7d9cf 91%)',40);
    cylinder(p,0,47,0,190,102,8,outside,'radial-gradient(ellipse,#69756d 0%,#b2b8b0 40%,#dde1d7 65%,#f5f4eb 72%,#e8e9df 88%,#bfbfb4 100%)',40);
    cylinder(model,107,7,-31,16,16,14,gold,gold,16);cylinder(model,107,54,-31,6,6,104,gold,gold,12);cylinder(model,96,104,-31,6,6,24,gold,gold,12,0,0,90);cylinder(model,84,98,-31,6,6,14,gold,gold,12);orb(model,107,104,-31,7,7,gold);
    cylinder(model,-106,17,-45,41,41,34,walnut,marble,20);cylinder(model,-106,41,-45,12,12,15,olive,cream,12)
  }
  function lights(){
    cylinder(model,0,7,0,50,50,14,dark,gold,24);cylinder(model,0,100,-53,7,7,191,gold,gold,12);cylinder(model,0,195,-27,6,6,52,gold,gold,12,90,0,0);cylinder(model,0,193,0,36,36,9,gold,gold,20);
    thinRing(model,0,178,0,172,172,gold,3);thinRing(model,0,88,0,177,177,gold,3);
    for(let j=0;j<10;j++){const angle=j*2*Math.PI/10,x=77*Math.cos(angle),z=77*Math.sin(angle),h=87+(j%3)*11;cylinder(model,x,(h+190)/2,z,2,2,190-h,gold,gold,6);cylinder(model,x,h+15,z,8,8,18,gold,gold,10);orb(model,x,h,z,29,32,opal,true)}
    cylinder(model,0,163,0,3,3,52,gold,gold,8);orb(model,0,127,0,39,43,opal,true)
  }
  const build=[sofa,tiles,slabs,bath,lights];
  const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');let selected=chosen,pending=chosen,angle=-18,target=-18,up=true,auto=!reduce.matches,drag=false,startX=0,swap=-1,raf=0,visible=true,last=0,tilt=-15;
  function createModel(i){model.replaceChildren();build[i]();selected=i;model.dataset.category=C[i].id}
  function rescale(){const w=area.clientWidth,h=area.clientHeight,isMobile=innerWidth<=700,k=Math.max(.45,Math.min(w/(isMobile?365:375),h/(isMobile?296:325),isMobile?1.14:2.15));zoom.style.transform='translate3d(0,'+px(46*k)+',0) scale3d('+k+','+k+','+k+')';}
  if('ResizeObserver' in window)new ResizeObserver(rescale).observe(area);else addEventListener('resize',rescale);
  function updateAuto(){const b=document.getElementById('autoRotate');b.setAttribute('aria-label',auto?'Пауза автоматического вращения':'Автоматическое вращение');b.innerHTML=auto?'<svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>':'<svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7z"/></svg>'}
  change3D=i=>{pending=i;if(reduce.matches){createModel(i);swap=-1}else if(i!==selected)swap=performance.now()};
  rotateBy=a=>{target+=a*180/Math.PI;auto=false;updateAuto()};toggleAuto=()=>{auto=!auto;updateAuto()};
  function loop(t){raf=requestAnimationFrame(loop);if(document.hidden||!visible){last=t;return}let dt=Math.min(.05,(t-last)/1000||0);last=t;if(auto&&!drag&&!reduce.matches)target+=dt*8;angle+=(target-angle)*(reduce.matches?1:Math.min(1,dt*9));let k=1,lift=0;if(swap>=0){let p=(t-swap)/560;if(p<.45){k=1-.60*Math.sin(p/.45*Math.PI/2);lift=8*(1-k)}else if(p<1){if(selected!==pending)createModel(pending);let q=(p-.45)/.55;k=.4+.6*(1-(1-q)**3);lift=8*(1-k)}else{if(selected!==pending)createModel(pending);swap=-1}}world.style.transform='rotateX('+tilt+'deg) rotateY('+angle+'deg)';model.style.transform='translate3d(0,'+lift+'px,0) scale3d('+k+','+k+','+k+')';}
  area.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;drag=true;startX=e.clientX;try{area.setPointerCapture(e.pointerId)}catch(_){}area.classList.add('dragging')});
  area.addEventListener('pointermove',e=>{if(!drag)return;const dx=e.clientX-startX;if(Math.abs(dx)>0){target+=dx*.65;startX=e.clientX;if(Math.abs(dx)>2){auto=false;updateAuto()}}});
  function stopDrag(){drag=false;area.classList.remove('dragging')}area.addEventListener('pointerup',stopDrag);area.addEventListener('pointercancel',stopDrag);
  if('IntersectionObserver' in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting},{rootMargin:'100px'}).observe(area);
  reduce.addEventListener?.('change',()=>{if(reduce.matches){auto=false;updateAuto()}});
  document.querySelector('.hero-meta span').textContent='Пространственная модель';
  document.querySelector('.orbit-tools').hidden=false;document.querySelector('.orbit-hint').hidden=false;
  createModel(chosen);rescale();updateAuto();requestAnimationFrame(loop);return true;
}

const gl=canvas.getContext('webgl',{alpha:true,antialias:true,premultipliedAlpha:true,powerPreference:'low-power'});
const fail=()=>{if(initCSS3D())return;area.classList.add('failed');document.querySelector('.hero-meta span').textContent='Визуальная коллекция';document.querySelector('.orbit-tools').hidden=true;const h=document.querySelector('.orbit-hint');if(h)h.hidden=true;};
if(!gl){fail();return}
const PI=Math.PI,clamp=(x,a,b)=>Math.min(b,Math.max(a,x)),v3=(x,y,z)=>[x,y,z],sub=(a,b)=>a.map((v,i)=>v-b[i]),dot=(a,b)=>a.reduce((x,v,i)=>x+v*b[i],0),cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{let l=Math.hypot(...a)||1;return a.map(x=>x/l)};
const mul=(a,b)=>{const r=new Float32Array(16);for(let j=0;j<4;j++)for(let i=0;i<4;i++){let t=0;for(let k=0;k<4;k++)t+=a[i+k*4]*b[k+j*4];r[i+j*4]=t}return r};
const translate=(x,y,z)=>new Float32Array([1,0,0,0,0,1,0,0,0,0,1,0,x,y,z,1]),scale=(x,y,z)=>new Float32Array([x,0,0,0,0,y,0,0,0,0,z,0,0,0,0,1]);
const rx=a=>new Float32Array([1,0,0,0,0,Math.cos(a),Math.sin(a),0,0,-Math.sin(a),Math.cos(a),0,0,0,0,1]),ry=a=>new Float32Array([Math.cos(a),0,-Math.sin(a),0,0,1,0,0,Math.sin(a),0,Math.cos(a),0,0,0,0,1]),rz=a=>new Float32Array([Math.cos(a),Math.sin(a),0,0,-Math.sin(a),Math.cos(a),0,0,0,0,1,0,0,0,0,1]);
function perspective(fov,asp,near,far){let f=1/Math.tan(fov/2);return new Float32Array([f/asp,0,0,0,0,f,0,0,0,0,(far+near)/(near-far),-1,0,0,2*far*near/(near-far),0])}
function view(eye,target){const z=norm(sub(eye,target)),x=norm(cross([0,1,0],z)),y=cross(z,x);return new Float32Array([x[0],y[0],z[0],0,x[1],y[1],z[1],0,x[2],y[2],z[2],0,-dot(x,eye),-dot(y,eye),-dot(z,eye),1])}
function normalMat(m){const r=new Float32Array(9);for(let c=0;c<3;c++){let l=m[c*4]**2+m[c*4+1]**2+m[c*4+2]**2||1;for(let i=0;i<3;i++)r[c*3+i]=m[c*4+i]/l}return r}
const hex=s=>{s=s.replace('#','');return [parseInt(s.slice(0,2),16)/255,parseInt(s.slice(2,4),16)/255,parseInt(s.slice(4,6),16)/255]};
const precision=gl.getShaderPrecisionFormat(gl.FRAGMENT_SHADER,gl.HIGH_FLOAT).precision?'highp':'mediump';
const V='attribute vec3 aPosition;attribute vec3 aNormal;uniform mat4 uPV,uM;uniform mat3 uN;varying vec3 vPos,vN,vLocal;void main(){vec4 p=uM*vec4(aPosition,1.);vPos=p.xyz;vN=normalize(uN*aNormal);vLocal=aPosition;gl_Position=uPV*p;}';
const F='precision '+precision+' float;'+
'varying vec3 vPos,vN,vLocal;uniform vec3 uColor,uEye,uAccent;uniform float uMat;'+
'float hash(vec3 p){p=fract(p*.3183099+.1);p*=17.0;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}'+
'float noise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(mix(hash(i),hash(i+vec3(1,0,0)),f.x),mix(hash(i+vec3(0,1,0)),hash(i+vec3(1,1,0)),f.x),f.y),mix(mix(hash(i+vec3(0,0,1)),hash(i+vec3(1,0,1)),f.x),mix(hash(i+vec3(0,1,1)),hash(i+vec3(1,1,1)),f.x),f.y),f.z);}'+
'void main(){if(uMat>7.5){float d=length(vLocal.xz)*2.;float a=(1.-smoothstep(.08,1.,d))*.42;gl_FragColor=vec4(.015,.023,.015,a);return;}vec3 N=normalize(vN),V=normalize(uEye-vPos);vec3 L=normalize(vec3(-3.,6.,4.)-vPos),R=normalize(vec3(4.,3.,-5.)-vPos),B=normalize(vec3(2.,5.,4.)-vPos);float d=max(dot(N,L),0.),rim=pow(1.-max(dot(N,V),0.),2.2);float side=max(dot(N,R),0.);vec3 base=uColor;float rough=24.;float spec=.16;'+
'if(uMat<.5){float g=noise(vPos*85.);base*=.92+.16*g;float tr=sin(vPos.x*380.)*sin(vPos.y*380.);base*=.97+.03*tr;rough=10.;spec=.045;}'+
'else if(uMat<1.5){float n=noise(vPos*vec3(3.,45.,8.));base*=.82+.34*n;rough=18.;spec=.16;}'+
'else if(uMat<2.5){rough=85.;spec=.72;base*=.96+.06*noise(vPos*38.);}'+
'else if(uMat<3.5){float f=noise(vPos*2.9)+.45*noise(vPos*7.2)+.19*noise(vPos*18.);float vein=abs(sin(vPos.x*5.5+vPos.z*4.+vPos.y*2.7+f*12.));base=mix(base*.66,base,smoothstep(.0,.24,vein));base*=.93+.11*noise(vPos*23.);rough=62.;spec=.38;}'+
'else if(uMat<4.5){float w=noise(vPos*32.);base*=.95+.1*w;rough=120.;spec=.52;}'+
'else if(uMat<5.5){rough=60.;spec=.25;base*=1.08;}'+
'else if(uMat<6.5){float n=noise(vPos*14.);base*=.85+.23*n;rough=15.;spec=.10;}'+
'else{rough=40.;spec=.26;}'+
'vec3 H=normalize(L+V);float s=pow(max(dot(N,H),0.),rough)*spec;float s2=pow(max(dot(N,normalize(R+V)),0.),rough*.7)*spec*.7;float sky=.21+.17*(N.y*.5+.5);vec3 color=base*(sky+vec3(1.0,.88,.74)*d*.88+vec3(.62,.79,.8)*side*.34+max(dot(N,B),0.)*.14)+vec3(1.,.89,.75)*s+vec3(.7,.87,.96)*s2+uAccent*rim*.16;if(uMat>4.5&&uMat<5.5){color+=base*.72+vec3(.13,.09,.04);color=mix(color,vec3(1.,.89,.71),.18);}color=pow(max(color,vec3(0.)),vec3(.93));gl_FragColor=vec4(color,1.);}';
function shader(type,src){const s=gl.createShader(type);gl.shaderSource(s,src);gl.compileShader(s);if(!gl.getShaderParameter(s,gl.COMPILE_STATUS))throw Error(gl.getShaderInfoLog(s));return s}
let program;
try {program=gl.createProgram();gl.attachShader(program,shader(gl.VERTEX_SHADER,V));gl.attachShader(program,shader(gl.FRAGMENT_SHADER,F));gl.linkProgram(program);if(!gl.getProgramParameter(program,gl.LINK_STATUS))throw Error(gl.getProgramInfoLog(program));gl.useProgram(program)}catch(e){console.error('VOLUM 3D',e);fail();return}
const at={pos:gl.getAttribLocation(program,'aPosition'),normal:gl.getAttribLocation(program,'aNormal')}, U={pv:gl.getUniformLocation(program,'uPV'),m:gl.getUniformLocation(program,'uM'),n:gl.getUniformLocation(program,'uN'),color:gl.getUniformLocation(program,'uColor'),eye:gl.getUniformLocation(program,'uEye'),accent:gl.getUniformLocation(program,'uAccent'),mat:gl.getUniformLocation(program,'uMat')};
function mesh(data){const b=gl.createBuffer();gl.bindBuffer(gl.ARRAY_BUFFER,b);gl.bufferData(gl.ARRAY_BUFFER,new Float32Array(data),gl.STATIC_DRAW);return {buffer:b,n:data.length/6}}
function vert(a,p,n){a.push(...p,...n)}
function quad(a,p00,p10,p11,p01){for(let p of [p00,p10,p11,p00,p11,p01])vert(a,p[0],p[1])}
function rounded(r=.12,res=8){const a=[],faces=[[[1,0,0],[0,1,0],[0,0,1]],[[-1,0,0],[0,0,1],[0,1,0]],[[0,1,0],[1,0,0],[0,0,-1]],[[0,-1,0],[1,0,0],[0,0,1]],[[0,0,1],[1,0,0],[0,1,0]],[[0,0,-1],[0,1,0],[1,0,0]]];for(const [f,u,v] of faces){function p(x,y){const q=f.map((n,i)=>n*.5+u[i]*x+v[i]*y),c=q.map(z=>clamp(z,-.5+r,.5-r)),n=norm(sub(q,c));return [c.map((z,i)=>z+n[i]*r),n]}for(let i=0;i<res;i++)for(let j=0;j<res;j++){let x=i/res-.5,y=j/res-.5,k=1/res;quad(a,p(x,y),p(x+k,y),p(x+k,y+k),p(x,y+k))}}return mesh(a)}
function sphere(seg=32,rows=20){const a=[];const p=(i,j)=>{let t=i/seg*2*PI,f=j/rows*PI,n=[Math.cos(t)*Math.sin(f),Math.cos(f),Math.sin(t)*Math.sin(f)];return [n.map(x=>x*.5),n]};for(let i=0;i<seg;i++)for(let j=0;j<rows;j++)quad(a,p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1));return mesh(a)}
function cylinder(seg=64){const a=[];for(let i=0;i<seg;i++){let t=i/seg*2*PI,u=(i+1)/seg*2*PI,p=[Math.cos(t),0,Math.sin(t)],q=[Math.cos(u),0,Math.sin(u)],r=[p[0]*.5,-.5,p[2]*.5],s=[q[0]*.5,-.5,q[2]*.5],rt=[r[0],.5,r[2]],st=[s[0],.5,s[2]];quad(a,[r,p],[s,q],[st,q],[rt,p]);for(let y of [-.5,.5]){let n=[0,Math.sign(y),0];vert(a,[0,y,0],n);vert(a,[r[0],y,r[2]],n);vert(a,[s[0],y,s[2]],n)}}return mesh(a)}
function torus(R=.39,r=.09,seg=64,rows=14){const a=[];const p=(i,j)=>{let t=i/seg*2*PI,u=j/rows*2*PI,n=[Math.cos(t)*Math.cos(u),Math.sin(u),Math.sin(t)*Math.cos(u)];return [[Math.cos(t)*(R+r*Math.cos(u)),r*Math.sin(u),Math.sin(t)*(R+r*Math.cos(u))],n]};for(let i=0;i<seg;i++)for(let j=0;j<rows;j++)quad(a,p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1));return mesh(a)}
function lathe(points,seg=72){const a=[];function p(i,j){const t=i/seg*2*PI,[r,y]=points[j],prev=points[Math.max(0,j-1)],next=points[Math.min(points.length-1,j+1)],dr=next[0]-prev[0],dy=next[1]-prev[1],n=norm([dy*Math.cos(t),-dr,dy*Math.sin(t)]);return [[r*Math.cos(t),y,r*Math.sin(t)],n]}for(let i=0;i<seg;i++)for(let j=0;j<points.length-1;j++)quad(a,p(i,j),p(i+1,j),p(i+1,j+1),p(i,j+1));return mesh(a)}
const meshes={round:rounded(.15,10),hard:rounded(.025,4),sphere:sphere(),cyl:cylinder(),ring:torus(.39,.085),thin:torus(.465,.012,80,9),tub:lathe([[.0,-.5],[.27,-.5],[.34,-.47],[.39,-.38],[.45,-.2],[.49,.12],[.5,.36],[.49,.45],[.46,.49],[.42,.48],[.405,.4],[.39,.17],[.34,-.13],[.27,-.32],[.11,-.36],[.0,-.36]]),plane:mesh([-.5,0,-.5,0,1,0,.5,0,-.5,0,1,0,.5,0,.5,0,1,0,-.5,0,-.5,0,1,0,.5,0,.5,0,1,0,-.5,0,.5,0,1,0])};
function make(geom,p,size,color,mat,rot=[0,0,0]){let m=mul(translate(...p),mul(ry(rot[1]),mul(rx(rot[0]),mul(rz(rot[2]),scale(...size)))));return {mesh:meshes[geom],m: m,color:hex(color),mat}}
let groups=[];
function furniture(){const a=[],add=(...v)=>a.push(make(...v));const ivory='c9c2ae',ivory2='d6cfbb',warm='947b50',wood='493b2c',olive='888f72';
add('round',[0,.41,0],[3.1,.52,1.46],ivory,0);add('round',[0,.71,-.49],[2.98,.98,.50],ivory,0,[-.10,0,0]);add('round',[0,.27,0],[2.86,.23,1.52],wood,1);
for(let x of [-.95,0,.95]){add('round',[x,.72,.19],[.91,.27,1.12],ivory2,0);add('round',[x,1.06,-.37],[.91,.77,.39],ivory2,0,[-.13,0,0]);}
for(let x of [-1.42,1.42]){add('round',[x,.81,.15],[.44,.78,1.46],ivory,0,[0,0,0]);for(let z of [-.56,.53])add('cyl',[x*.91,.13,z],[.12,.27,.12],warm,2)}
add('round',[-.91,1.13,-.15],[.50,.53,.22],olive,0,[.21,0,-.21]);add('round',[.96,1.06,-.03],[.58,.49,.16],'9e7b57',0,[.30,0,.26]);
add('cyl',[1.45,.12,1.29],[.49,.24,.49],wood,1);add('cyl',[1.45,.48,1.29],[.16,.58,.16],warm,2);add('cyl',[1.45,.79,1.29],[.84,.12,.84],'d8cbb7',3);
add('cyl',[1.46,.89,1.30],[.2,.10,.20],'988266',4);add('sphere',[1.46,.98,1.30],[.2,.25,.2],'b0a07c',4);
return a}
function tile(){const a=[],add=(...v)=>a.push(make(...v));const colors=['b08b70','9a7558','937a5f','c1a88c','a89b84','d0b99a'];
// Three real thickness samples on display stands. Each module is a 12-tile relief lattice.
for(let j=0;j<3;j++){let x=-1.08+j*1.08,z=-.47+j*.21,rot=-.14+j*.13;add('hard',[x,.17,z],[1.01,.26,.70],'807565',1,[0,rot,0]);add('hard',[x,1.13,z],[1.03,1.83,.14],'44392e',6,[0,rot,0]);for(let row=0;row<4;row++)for(let col=0;col<3;col++){let dx=(col-1)*.323,dy=.49+row*.415,front=z+.085;let xx=x+dx*Math.cos(rot),zz=front-dx*Math.sin(rot);add('round',[xx,dy,zz],[.307,.398,.135],colors[(row+col+j*2)%colors.length],4,[0,rot,(row+col)%2*.01])}}
for(let j=0;j<4;j++)add('hard',[-.24,.13+j*.065,1.09],[1.25,.055,.85],colors[j+1],4,[0,-.25+j*.03,0]);return a}
function porcelain(){const a=[],add=(...v)=>a.push(make(...v));add('hard',[.07,.09,-.14],[3.0,.20,1.43],'6e6656',1);const col=['bebbb0','928f84','d8ccb8'];for(let j=0;j<3;j++){let x=-1.03+j*1.02,y=1.42-j*.10,z=-.10+j*.31;add('hard',[x,y,z],[1.30,2.61-j*.18,.155],col[j],3,[0,-.20+j*.18,0]);add('hard',[x,.17,z],[1.35,.20,.46],'564f44',2,[0,-.20+j*.18,0]);}
for(let j=0;j<3;j++){add('hard',[.1,.12+j*.07,1.16],[1.64,.065,.88],col[2-j],3,[0,.23-j*.06,0]);}return a}
function bathroom(){const a=[],add=(...v)=>a.push(make(...v));const porcelain='e5e1d7',metal='a69770',dark='768183';
add('tub',[-.15,.53,.15],[2.85,1.06,1.46],porcelain,4,[0,-.10,0]);add('cyl',[-.19,.17,.14],[.17,.02,.17],'7a827d',2);add('cyl',[1.5,.11,-.42],[.17,.17,.17],metal,2);add('cyl',[1.5,.85,-.42],[.062,1.48,.062],metal,2);add('cyl',[1.31,1.55,-.42],[.064,.38,.064],metal,2,[0,0,PI/2]);add('cyl',[1.11,1.49,-.42],[.075,.19,.075],metal,2);add('sphere',[1.5,1.53,-.42],[.071,.071,.071],metal,2);
add('cyl',[1.54,.90,-.24],[.068,.29,.068],metal,2,[PI/2,0,0]);
add('round',[-1.29,.22,-1.04],[.56,.44,.61],dark,6);add('cyl',[-1.29,.46,-1.04],[.55,.07,.55],'c1c8c3',3);
add('cyl',[-1.35,.62,-1.03],[.15,.27,.15],'87968c',4);add('cyl',[-1.35,.77,-1.03],[.07,.06,.07],'958260',2);return a}
function lighting(){const a=[],add=(...v)=>a.push(make(...v));const brass='b69a65',glass='f6e6c9',black='4d4a3d';
add('cyl',[0,.09,0],[.89,.19,.89],black,2);
add('cyl',[0,1.56,-.82],[.075,2.95,.075],brass,2);
add('cyl',[0,2.93,-.43],[.072,.85,.072],brass,2,[PI/2,0,0]);
add('cyl',[0,2.91,0],[.65,.14,.65],brass,2);
for(let j=0;j<10;j++){let t=2*PI*j/10,x=1.17*Math.cos(t),z=1.17*Math.sin(t),y=1.28+(j%3)*.17;add('cyl',[x,(y+2.83)/2,z],[.022,2.83-y,.022],black,2);add('cyl',[x,y+.25,z],[.11,.28,.11],brass,2);add('sphere',[x,y,z],[.44,.5,.44],glass,5);add('cyl',[.74*Math.cos(t),2.82,.74*Math.sin(t)],[.05,.54,.05],brass,2,[PI/2,0,-t+PI/2]);}
add('thin',[0,2.68,0],[2.82,2.82,2.82],brass,2);add('thin',[0,1.38,0],[2.90,2.90,2.90],brass,2);add('cyl',[0,2.53,0],[.034,.59,.034],brass,2);add('sphere',[0,2.0,0],[.57,.68,.57],glass,5);return a}
groups=[furniture(),tile(),porcelain(),bathroom(),lighting()];
const stage=[
make('cyl',[0,-.34,0],[4.82,.52,4.82],'373e36',6),make('cyl',[0,-.098,0],[4.7,.065,4.7],'a59b87',3),
make('cyl',[0,-.40,0],[4.87,.037,4.87],'8a7757',2),
make('thin',[0,-.057,0],[4.80,1.15,4.80],'97794e',2),
make('thin',[0,-.54,0],[5.77,1.0,5.77],'516254',6),
make('thin',[0,-.55,0],[6.73,1.0,6.73],'35483b',6)
];
const shadows=[
make('plane',[0,-.061,.16],[3.8,1,2.12],'000000',8),
make('plane',[0,-.060,.06],[3.2,1,1.70],'000000',8),
make('plane',[0,-.059,.12],[3.5,1,2.0],'000000',8),
make('plane',[0,-.059,.10],[3.8,1,2.3],'000000',8),
make('plane',[0,-.059,.00],[3.0,1,2.95],'000000',8)
];
const accent= [hex('c9be8e'),hex('d3a276'),hex('c4c1aa'),hex('91bcb6'),hex('dfb278')];
const reduce=window.matchMedia('(prefers-reduced-motion: reduce)');let auto=!reduce.matches,selected=0,pending=0,swapStart=-1,swapFrom=0,angle=-.18,targetAngle=-.18,drag=false,prevX=0,dragDistance=0,camPitch=.0,mousePitch=0,scrollPhase=0,last=0,visible=true,animation=0;
function applyColors(index){gl.uniform3fv(U.accent,accent[index])}
function draw(obj,parent){const m=parent?mul(parent,obj.m):obj.m;gl.uniformMatrix4fv(U.m,false,m);gl.uniformMatrix3fv(U.n,false,normalMat(m));gl.uniform3fv(U.color,obj.color);gl.uniform1f(U.mat,obj.mat);gl.bindBuffer(gl.ARRAY_BUFFER,obj.mesh.buffer);gl.vertexAttribPointer(at.pos,3,gl.FLOAT,false,24,0);gl.vertexAttribPointer(at.normal,3,gl.FLOAT,false,24,12);gl.drawArrays(gl.TRIANGLES,0,obj.mesh.n)}
function resize(){const r=area.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,innerWidth<=700?1.55:1.8);let w=Math.max(2,Math.floor(r.width*d)),h=Math.max(2,Math.floor(r.height*d));if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h;gl.viewport(0,0,w,h)}return [w,h]}
gl.enableVertexAttribArray(at.pos);gl.enableVertexAttribArray(at.normal);gl.enable(gl.DEPTH_TEST);gl.depthFunc(gl.LEQUAL);gl.disable(gl.CULL_FACE);gl.clearColor(0,0,0,0);
function frame(t){animation=requestAnimationFrame(frame);if(document.hidden||!visible){last=t;return}let dt=Math.min(.04,(t-last)/1000||0);last=t;let [w,h]=resize(),asp=w/h,isMobile=innerWidth<=700; if(auto&&!drag&&!reduce.matches)targetAngle+=dt*.17;angle+=(targetAngle-angle)*(reduce.matches?1:Math.min(1,dt*9));camPitch+=(mousePitch-camPitch)*Math.min(1,dt*5);let k=1;
if(swapStart>=0){let phase=(t-swapStart)/500;if(phase<.48){k=1-.73*Math.sin(phase/.48*PI/2);}else if(phase<1){if(selected!==pending){selected=pending;angle-=.5;targetAngle+=.22;}let p=(phase-.48)/.52;k=.27+.73*(1-(1-p)**3);}else{selected=pending;swapStart=-1}}
const camDist=isMobile?(asp<.76?8.25:7.3):7.9;
const eye=[.28+scrollPhase*.10,2.70+camPitch+scrollPhase*.12,camDist],target=[0,selected===4?.92:.62,0];const pv=mul(perspective(isMobile?PI/3.15:PI/3.9,asp,.1,60),view(eye,target));gl.uniformMatrix4fv(U.pv,false,pv);gl.uniform3fv(U.eye,eye);applyColors(selected);gl.clear(gl.COLOR_BUFFER_BIT|gl.DEPTH_BUFFER_BIT);stage.forEach(o=>draw(o,null));let parent=mul(ry(angle),scale(k,k,k));gl.enable(gl.BLEND);gl.blendFunc(gl.SRC_ALPHA,gl.ONE_MINUS_SRC_ALPHA);gl.depthMask(false);draw(shadows[selected],parent);gl.depthMask(true);gl.disable(gl.BLEND);groups[selected].forEach(o=>draw(o,parent));}
change3D=n=>{n=clamp(n,0,groups.length-1);if(n===pending)return;pending=n;if(reduce.matches){selected=n;swapStart=-1;return}swapStart=performance.now()};rotateBy=a=>{targetAngle+=a;auto=false;updateAuto()};
function updateAuto(){const b=$('#autoRotate');if(auto){b.setAttribute('aria-label','Пауза автоматического вращения');b.innerHTML='<svg viewBox="0 0 24 24"><path d="M9 6v12M15 6v12"/></svg>'}else{b.setAttribute('aria-label','Автоматическое вращение');b.innerHTML='<svg viewBox="0 0 24 24"><path d="m8 5 11 7-11 7z"/></svg>'}}toggleAuto=()=>{auto=!auto;updateAuto()};
area.addEventListener('pointerdown',e=>{if(e.pointerType==='mouse'&&e.button!==0)return;drag=true;prevX=e.clientX;dragDistance=0;try{area.setPointerCapture(e.pointerId)}catch(_){}area.classList.add('dragging')});
area.addEventListener('pointermove',e=>{if(drag){const delta=e.clientX-prevX;targetAngle+=delta*.012;prevX=e.clientX;dragDistance+=Math.abs(delta);if(dragDistance>5){auto=false;updateAuto()}}else if(e.pointerType==='mouse'&&!reduce.matches){const r=area.getBoundingClientRect();mousePitch=clamp((e.clientY-r.top-r.height*.5)/Math.max(150,r.height)*.8,-.25,.25)}});
function endDrag(){drag=false;area.classList.remove('dragging')}area.addEventListener('pointerup',endDrag);area.addEventListener('pointercancel',endDrag);area.addEventListener('pointerleave',()=>{mousePitch=0});addEventListener('scroll',()=>{scrollPhase=reduce.matches?0:Math.min(1,scrollY/700)},{passive:true});
if('IntersectionObserver' in window)new IntersectionObserver(e=>{visible=e[0].isIntersecting},{rootMargin:'100px'}).observe(area);
canvas.addEventListener('webglcontextlost',e=>{e.preventDefault();cancelAnimationFrame(animation);fail()});
reduce.addEventListener?.('change',()=>{if(reduce.matches){auto=false;updateAuto()}});
updateAuto();requestAnimationFrame(frame);
})();
