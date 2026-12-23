/* 3D models of the RTS Zeus (two = false) and Zeus II (two = true) intercom matrix. S = 0.025 units per mm, all sizes in mm.
   Front: places from the line drawings in the two data sheets, heights checked on the photos next to them. Back: Zeus II from figure 2 of its information sheet, Zeus from the photo in the manual (page 6).
   Size: panel 483 mm, case 442 x 432 mm from figure 4 of the manual. Needs HDParts and ADAMParts. */
function ZeusModel(k,two){
const S=.025,T=k.T,P=HDParts(k,S),A=ADAMParts(k,P),{put,cy,rg,rb,bx,pl,C}=P,m=(c,r=.6)=>P.dark(C(c),r),HOLE=A.HOLE;
const FACE=k.mat('#77797c',{metalness:.25,roughness:.55}),CASE=k.mat('#45474b',{metalness:.25,roughness:.55}),REAR=k.mat('#66675f',{metalness:.2,roughness:.55}),INK='#1d1f22',TEAL='#0d7a68';
const DEP=432,root=k.group(null,0,0,DEP/2*S),F=new T.Group,B=new T.Group;root.add(F);B.rotation.y=Math.PI;put(root,B,0,0,-DEP);
const lift=q=>{q.traverse(e=>{if(e.material){e.material.polygonOffset=true;e.material.polygonOffsetFactor=-3;e.material.polygonOffsetUnits=-3}});return q};
const ccw=(l,cw)=>T.ShapeUtils.isClockWise(l.map(p=>new T.Vector2(...p)))==cw?l:l.slice().reverse(),holed=(o,h,d,mt,b=0)=>P.holed(P.shape(ccw(o,false)),h.map(l=>ccw(l,true)),d,mt,b),rr=(x,y,w,h,r,n=6)=>P.rr(w,h,r,x,y,n),circ=(x,y,r,n=28)=>Array.from({length:n},(_,i)=>[x+Math.cos(i/n*6.28318)*r,y+Math.sin(i/n*6.28318)*r]);
const part=(id,o,x,y,z=0,q={})=>put(F,k.part(id,o,{zoom:4.5,...q}),x,y,z),tx=(t,h,x,y,c=INK,w=600,g=F)=>put(g,lift(P.text(t,h,{color:c,w})),x,y,.12);
/* ---------- front panel with beveled edge ---------- */
const WX=two?-18.8:-18,WY=-6,YL=-9.4,X0=two?-58.2:-57.6,PX=3.39,LP=[159.8,YL],LS=[172.3,YL],RS=[184.8,YL],P1=[159.8,7.6],P2=[159.8,-1],DG=[[31.7,WY+.5],[41.5,WY+.5]];
{const slots=[-1,1].flatMap(a=>[-1,1].map(b=>rr(a*232.6,b*38.1,10,6.6,3.2,8))),led=[LP,LS,...(two?[P1,P2]:[])].map(p=>circ(...p,2.7)),g=holed(rr(0,0,482.6,88,.4,2),[...slots,rr(WX,WY,83,12.4,2.6,6),...led,circ(...RS,1.6),...DG.map(p=>circ(...p,1.6))],4,FACE,0);
 const q=new T.Group;put(q,g,0,0,-5.2);const c=[[1,1],[-1,1],[-1,-1],[1,-1]];
 const top=holed(rr(0,0,479,84.4,.4,2),[...slots,rr(WX,WY,83,12.4,2.6,6),...led,circ(...RS,1.6),...DG.map(p=>circ(...p,1.6))],1.2,FACE,0);put(q,top,0,0,-1.2);
 const P4=(a,b)=>c.map(([x,y])=>[x*a[0],y*a[1],b]),L0=P4([241.3,44],-1.2),L1=P4([239.5,42.2],-.02),V=[];c.forEach((_,j)=>{const n=(j+1)%4,a=L0[j],b=L0[n],d=L1[j],e=L1[n];V.push(...a,...b,...d,...b,...e,...d)});const geo=new T.BufferGeometry;geo.setAttribute('position',new T.Float32BufferAttribute(V.map(x=>x*S),3));geo.computeVertexNormals();const bev=k.mesh(geo,FACE);bev.material.side=T.DoubleSide;q.add(bev);
 F.add(k.part('panel',q,{zoom:15,at:[0,30*S,0]}));put(F,rb(400,60,.3,.1,HOLE),0,0,-13)}
/* window with two rows of 24 lights on a green board */
{const g=new T.Group;put(g,rb(82.6,12,.3,1,m('#0e1a14',.6)),0,0,0);put(g,rb(80,3.8,.2,.2,m('#0c4a2c',.6)),0,3.6,.2);put(g,P.fr(83.4,12.8,3.4,.9,2.6,m('#8d8f91',.5)),0,0,.4);
 for(let r=0;r<2;r++)for(let i=0;i<24;i++){const q=cy(1.25,2.2,k.mat(r?'#4a1a22':'#3f4a22',{roughness:.35}),{top:.9,seg:16});put(g,q,X0-WX+i*PX,r?-2.7:2.2,.3)}
 const s=k.screen(83*S,12.4*S,1300,(c,a,b,st)=>{c.clearRect(0,0,a,b);const u=a/83,z=(st&&st.lights)||ZEUS_START;[z.top,z.bot].forEach((l,r)=>l.forEach((on,i)=>{if(!on)return;const x=(X0-WX+i*PX+41.5)*u,y=(6.2-(r?-2.7:2.2))*u,e=c.createRadialGradient(x,y,1,x,y,u*2.5),q=r?'#ff3d5c':'#c6ee3a';e.addColorStop(0,'#fff');e.addColorStop(.2,q);e.addColorStop(.45,q);e.addColorStop(.52,q+'60');e.addColorStop(1,q+'00');c.fillStyle=e;c.fillRect(x-u*3,y-u*3,u*6,u*6)}))});s.material.transparent=true;s.material.depthWrite=false;put(g,s,0,0,2.7);part('leds',g,WX,WY,-4.4,{zoom:4})}
for(let i=0;i<24;i++)put(F,P.flat(bx(.45,3,.03,P.ink(INK))),X0+i*PX,WY+9.6,.05);for(const n of [1,8,16,24])tx(String(n),3.1,X0+(n-1)*PX,WY+13.6,INK,700);
/* lights and pin-hole buttons */
const led=(id,key,[x,y])=>{const g=new T.Group;put(g,cy(2.65,.1,HOLE),0,0,-3);put(g,rg(2.7,2.35,2.4,m('#26282a')),0,0,-2.6);const d=k.mesh(new T.SphereGeometry(2.3*S,24,12,0,6.2832,0,Math.PI/2),k.mat('#53584c',{roughness:.35}));d.rotation.x=Math.PI/2;d.scale.y=.75;put(g,d,0,0,-.5);const s=k.screen(15*S,15*S,96,(c,a,b,st)=>{c.clearRect(0,0,a,b);const q=st&&st.pan?st.pan[key]:'#b9e63a';if(!q)return;const e=c.createRadialGradient(a/2,b/2,1,a/2,b/2,a/2);e.addColorStop(0,'#fbffe6');e.addColorStop(.16,q);e.addColorStop(.31,q);e.addColorStop(.36,q+'50');e.addColorStop(1,q+'00');c.fillStyle=e;c.fillRect(0,0,a,b)});s.material.transparent=true;s.material.depthWrite=false;put(g,s,0,0,1.5);part(id,g,x,y)};
led('power','power',LP);led('status','status',LS);if(two){led('ps1','ps1',P1);led('ps2','ps2',P2)}
const pin=(id,[x,y])=>{const g=new T.Group;put(g,cy(1.6,.1,HOLE),0,0,-4.8);put(g,cy(1.2,1.6,m('#1b1c1e'),{top:1}),0,0,-4.6);put(g,rg(1.75,1.58,.06,m('#0c0d0e')),0,0,.02);part(id,g,x,y,0,{press:1})};pin('reset',RS);DG.forEach(p=>pin('diag',p));
const lab=(t,x,y,h=2.7)=>tx(t,h,x,y);lab('POWER',LP[0]-9.8,YL-.3);lab('STATUS',LS[0],YL-6.4);lab('RESET',RS[0]+8.6,YL-.3);if(two){lab('PS1',P1[0]-7,P1[1]);lab('PS2',P2[0]-7,P2[1])}
tx(two?'Zeus II':'Zeus',two?24:22,two?-156:-179,5,TEAL,700);tx('DSP Intercom Matrix',4.6,two?-168:-177,-15.4,TEAL,600);tx('RTS',7.6,two?174:170,24,'#26282b',800);
/* ---------- case ---------- */
const W=442,Hc=84,side=(s,vents)=>{const h=[];if(vents){const col=(a,b,n)=>{for(let i=0;i<n;i++){const x=a+(b-a)*i/(n-1);h.push([[x-1,2],[x+1,2],[x+1,30],[x-1,30]])}};col(-333,-173,22);col(-410,-358,9)}
 const g=holed([[-DEP,-Hc/2],[-5.2,-Hc/2],[-5.2,Hc/2],[-DEP,Hc/2]],h,1.4,CASE,0),q=new T.Group;g.rotation.y=-Math.PI/2;q.add(g);return put(new T.Group,q,s*W/2+(s>0?0:1.4),0,0)};
{const g=new T.Group,D=DEP-5.2;put(g,rb(W,1.4,D,.3,CASE),0,Hc/2-.7,-DEP);put(g,rb(W,1.4,D,.3,CASE),0,-Hc/2+.7,-DEP);g.add(side(1,false));g.add(side(-1,two));root.add(k.part('case',g,{zoom:18,at:[0,Hc/2*S,-DEP*.45*S],n:[0,.8,.6]}));
 if(two){const v=new T.Group;put(v,rb(.4,34,260,.1,m('#08090a',.8)),-W/2+5,16,-420);root.add(k.part('vents',v,{zoom:13,at:[-W/2*S,16*S,-270*S],n:[-1,0,0],az:.3}))}
 for(const z of [-238,-425])for(const x of [-212,0,212]){const q=A.screw(2.6);q.rotation.x=-Math.PI/2;put(root,q,x,Hc/2-.1,z);k.part('case',q,{zoom:18})}}
/* ---------- back ---------- */
const bX=x=>(x-789)/3.036,bY=y=>(775-y)/2.9,bp=(id,o,x,y,z=0,q={})=>put(B,k.part(id,o,{zoom:4.5,...q}),bX(x),bY(y),z),bt=(t,h,x,y,w=700)=>put(B,lift(P.text(t,h,{color:INK,w})),bX(x),bY(y),.12);
put(B,rb(W-3,Hc-3,1.6,.4,REAR),0,0,-1.6);for(const [x,y] of [[138,684],[138,869],[1443,684],[1441,869]])put(B,A.screw(3.1),bX(x),bY(y),0);
/* male connector on its side: five pins at the left */
const dm=()=>{const g=new T.Group,h=new T.Group,d=(w,q,t,r)=>{const x=w/2,y=q/2;return [[-x+r,y],[x-r,y],[x-r*.3,y-r*.3],[x,y-r],[x-t,-y+r],[x-t-r*.35,-y+r*.35],[x-t-r,-y],[-x+t+r,-y],[-x+t+r*.35,-y+r*.35],[-x+t,-y+r],[-x,y-r],[-x+r*.3,y-r*.3]]};
 h.add(holed(d(19.4,11.2,2,2.6),[d(18,9.8,1.8,2.2)],6,P.CHR,.2));put(h,pl(d(18.2,10,1.8,2.2),1.6,m('#101113',.7)),0,0,.5);for(let i=0;i<9;i++)put(h,cy(.5,4,P.GOLD,{top:.32,seg:12}),i<5?-5.5+i*2.75:-4.12+(i-5)*2.75,i<5?1.5:-1.4,2);
 for(const s of [-1,1]){put(h,cy(2.9,2.6,P.NI,{seg:6}),s*12.45,0,.5);put(h,rg(2.3,1.35,1.5,P.CHR),s*12.45,0,3);put(h,cy(1.35,.1,HOLE),s*12.45,0,3.1)}h.rotation.z=Math.PI/2;g.add(h);return g};
const COL=[[351,406,461,516],[678,733,788,843],[1036,1091,1146,1201]];COL.forEach((l,g)=>l.forEach((x,i)=>[0,1].forEach(r=>{const y=r?834:717;bp('ports',dm(),x,y,0,{zoom:9});bt('ID',2.6,x+18,y-51);bt(String(i+1+r*4),2.6,x+18,y-38)})));
[['J1',305,715],['J4',551,715],['J9',646,716],['J12',883,716],['J17',996,717],['J20',1238,717],['J5',314,833],['J8',551,833],['J13',637,834],['J16',884,834],['J21',996,833],['J24',1238,833],['J25',259,677],['J26',259,738],['J27',272,831]].forEach(([t,x,y])=>bt(t,3.6,x,y));
bp('j25',P.de9(),213,697);bp('j26',P.de9(),213,754);bt('TO PC',2.4,213,721.5);bt('UIO/PAP/LCP',2.4,213,784);bt('GPI',2.4,207,829);bt('Telex',7.5,609,763,700);
{const g=new T.Group,a=(w,h,t,r)=>{const x=w/2,y=h/2;return [[-x+r,y],[x-r,y],[x,y-r],[x-t,-y+r],[x-t-r,-y],[-x+t+r,-y],[-x+t,-y+r],[-x,y-r]]};put(g,holed(a(41.2,10.6,2,2.4),[a(38.4,8,1.7,1.7)],3.8,P.CHR,.2),0,0,.6);put(g,pl(a(38.6,8.2,1.7,1.7),3.2,m('#141414')),0,0,.6);for(let i=0;i<25;i++){const t=i<13,x=t?-16.6+i*2.76:-15.2+(i-13)*2.76,y=t?1.45:-1.4;put(g,rg(.9,.5,.2,P.GOLD),x,y,3.8);put(g,cy(.5,.1,HOLE),x,y,3.8)}for(const s of [-1,1]){put(g,cy(2.9,2.6,P.NI,{seg:6}),s*23.5,0,.6);put(g,rg(2.3,1.35,1.5,P.CHR),s*23.5,0,3.2);put(g,cy(1.35,.1,HOLE),s*23.5,0,3.3)}bp('j27',g,240,858)}
/* warning triangle */
const tri=(x,y)=>{const o=[[0,5.6],[5.6,-4],[-5.6,-4]],i=[[0,4],[4.2,-3.2],[-4.2,-3.2]];put(B,lift(P.flat(holed(o,[i],.04,P.ink('#0b0d26'),0))),x,y,.06);put(B,P.flat(bx(.8,3.6,.03,P.ink('#0b0d26'))),x,y+.3,.08);put(B,P.flat(cy(.5,.03,P.ink('#0b0d26'))),x,y-2.4,.08)};
const inlet=()=>{const g=new T.Group,o=[[-10.6,8.6],[10.6,8.6],[11.8,7.4],[11.8,-3.4],[7,-8.6],[-7,-8.6],[-11.8,-3.4],[-11.8,7.4]];put(g,holed(rr(0,0,33.6,28,1.4,4),[o],3,m('#141517',.5),.3),0,0,0);put(g,bx(25,18.4,.05,HOLE),0,0,.06);for(const [x,y] of [[-8.6,2.9],[8.6,2.9],[0,-3]])put(g,bx(1.7,5.6,2.4,P.NI),x,y,.1);return g};
if(two){bp('j28',dm(),1277,717);bt('J28',3.6,1303,766);bp('ac1',inlet(),1372,713,0,{zoom:5});bp('ac2',inlet(),1372,834,0,{zoom:5});bt('90-250 VAC',2.4,1366,771);bt('50/60 HZ',2.4,1366,779.5);tri(209.5,bY(777))}
else{const g=new T.Group,q=m('#141517',.5),o=[[-8.6,10.6],[-7.4,11.8],[3.4,11.8],[8.6,7],[8.6,-7],[3.4,-11.8],[-7.4,-11.8],[-8.6,-10.6]].map(([x,y])=>[-x+.6,y+15.6]);put(g,holed(rr(0,0,28,65,1.2,4),[o],3,q,.3),0,0,0);put(g,bx(18.4,25,.05,HOLE),.6,15.6,.06);for(const [x,y] of [[3.6,8.6],[3.6,-8.6],[-2.6,0]])put(g,bx(5.4,1.7,2.4,P.NI),x,y+15.6,.1);put(g,rb(19.6,12.4,.5,.6,m('#1d1e21',.5),.2),0,-6.6,3);
 const r=new T.Group;put(r,rb(15.4,10.4,3,.6,m('#222427',.42),.3),0,0,0);put(r,P.flat(bx(3,.5,.05,P.ink('#c9cccd'))),-3.8,0,3.02);put(r,lift(P.flat(rg(1.7,1.2,.05,P.ink('#c9cccd')))),3.8,0,3.02);r.rotation.y=.16;put(g,rb(18.4,13.2,.7,.6,m('#0b0c0d'),.2),0,-21.4,3);put(g,r,0,-21.4,2.2);put(B,k.part('ac',g,{zoom:5}),186.5,0,0);tri(206.5,25);tx('CAUTION',2.4,208.6,13.5,INK,700,B);tx('90-250 VAC',2.1,209.4,-13.2,INK,700,B);tx('50/60 HZ',2.1,209.4,-16.2,INK,700,B)}
for(const l of Object.values(k.parts))for(const p of l)p.z0.copy(p.obj.position)}
