/* 3D models of the Kayak HD control panels (1, 2 and 3 M/E) and the 4 RU and 8 RU processor frames. 1 unit = 30 mm. Sizes: installation manual pages 38, 42, 43, 50 to 54 and 199. Button places: panels.js. Connector places: rear drawings on pages 26, 40 and 46. */
const KX={panel(k,n){
const P=KAYAK_PANEL(n),T=k.T,M=k.mat,u=1/30,put=k.put,W=P.W*u,D=P.D,rad=Math.PI/180,R=new T.Group;R.rotation.x=7*rad;R.position.y=n==3?.6:.2;k.scene.add(R);
const C=n==3?'#1b2a2d':'#141b25',TOP=M(C,{roughness:.62}),RIM=M('#07090a',{roughness:.6}),BASE=M('#0b0e11',{roughness:.65}),CAP=M('#9a9c98',{roughness:.45}),KN=M('#060708',{roughness:.5}),SIL=M('#8f9699',{metalness:.6,roughness:.35}),BLK=new T.MeshBasicMaterial({color:'#050506'});
const zF=D/2*u,z=d=>zF-d*u,a=20*rad,upL=145;
/* top plates */
const LO=k.face(R,'top',0,16*u,0),HI=new T.Group;HI.position.set(0,16*u,z(P.f));HI.rotation.x=a;R.add(HI);const UF=k.face(HI,'top',0,0,0);
const lo=(o,x,d,h=0)=>put(LO,o,x*u-W/2,-z(d),h),hi=(o,x,v,h=0)=>put(UF,o,x*u-W/2,v*u,h),vv=d=>(d-P.f)/.94,any=(o,x,d,h=0)=>d>P.f?hi(o,x,vv(d),h):lo(o,x,d,h);
{const g=new T.Group,p=k.rbox(W,P.f*u,.42,.25,TOP,.07);p.position.set(0,-z(P.f/2),-.42);LO.add(p);const q=k.rbox(W,upL*u,.42,.25,TOP,.07);q.position.set(0,upL/2*u,-.42);UF.add(q);for(const o of [p,q])k.part('w-panel',o,{zoom:n==1?20:32});
 /* body: wedge under the panel, seen from the side */
 const zR=z(D),hR=(n==3?97:81)*u,s=(pts,w,m)=>{const S=new T.Shape;pts.forEach(([Z,y],i)=>i?S.lineTo(-Z,y):S.moveTo(-Z,y));S.closePath();const e=new T.ExtrudeGeometry(S,{depth:w,bevelEnabled:false});e.rotateY(Math.PI/2);const o=new T.Mesh(e,m);o.position.x=-w/2;return o};
 const base=s([[z(10),.1],[zR+.33,.1],[zR+.33+.3,-hR],[z(12),-34*u]],W-20*u,BASE);g.add(base);
 const yT=16*u+upL*u*Math.sin(a),zT=z(P.f)-upL*u*Math.cos(a);g.add(s([[z(P.f)+.4,.02],[z(P.f),.15],[zT+.12,yT-.42],[zT+.08,yT-.1],[zR,.05],[zR,0]],W-.18,RIM));g.add(s([[z(3),.02],[z(3),.16],[z(P.f),.16],[z(P.f),.02]],W-.1,RIM));
 for(const x of [-1,1])for(const [dd,y] of [[32,-36.5],[D-42,-(n==3?92:76)]]){const c=new T.Mesh(new T.CylinderGeometry(.28,.22,.14,24),RIM);c.position.set(x*(W/2-1),y*u-.03,z(dd));c.rotation.x=-7*rad;g.add(c)}
 R.add(g);k.part('w-panel',g,{zoom:n==1?20:32});
 /* back */
 const bk=k.face(R,'right',0,0,zR+.33);bk.rotation.x=0;const B=new T.Group;B.position.set(0,.1,zR+.33);B.rotation.x=0;const Bf=k.face(B,'right',0,0,0);R.add(B);B.rotation.x=-Math.atan2(.3,hR+.1);
 const yb=-(hR+.1)+18*u,rx=x=>x*u-W/2,L=n>1?W/2*0:0,c=(id,o,x,y=yb,t)=>{put(Bf,o,rx(x),y,.01);k.part(id,o,{zoom:5});if(t)put(Bf,k.text(t,{h:.12,color:'#c9ced0'}),rx(x),y+.52,.012)};
 const pw=()=>{const g=new T.Group;g.add(k.dsub(1.02,.36,5));for(const s of [-1,1]){put(g,k.cyl(.1,.04,'#d9b45a'),s*.27,0,.09);put(g,k.screw(.08),s*.66,0,0)}return g},ds=()=>{const g=new T.Group;g.add(k.dsub(.62,.3,9));for(const s of [-1,1])put(g,k.screw(.08),s*.46,0,0);return g},us=()=>{const g=new T.Group;g.add(k.port(.48,.22));put(g,k.box(.36,.06,.05,'#cfd4d4'),0,.02,.02);for(const s of [-1,1])put(g,k.screw(.06),s*.36,0,0);return g};
 {const s=new T.Group;s.add(k.cyl(.07,.2,'#a4abad'));c('r-gnd',s,28)}c('r-dc',pw(),70,yb,'DC POWER IN');if(n>1)c('r-dcr',pw(),138,yb,'RED. DC POWER IN');c('r-usb1',us(),249.4,yb,'USB 1');c('r-usb2',us(),282.5,yb,'2');c('r-lan',k.rj45(),313.7,yb,'LAN');c('r-485',ds(),352,yb,'RS 485\nCOM 2');c('r-232',ds(),392.5,yb,'RS 232\nCOM 1');
 /* sloping back above it, with grilles and the upper connectors */
 const H=new T.Group;H.position.set(0,.05,zR);H.rotation.x=Math.atan2(zT-zR,yT);const Hf=k.face(H,'right',0,0,0);R.add(H);const hh=Math.hypot(zT-zR,yT);
 const V=[0,[79,177.5,275,373],[79.5,177,274,371,434.5,532,629,727],[97,194.5,292,389,515,613,740,838,936,1033]][n],vg=new T.Group;V.forEach((x,i)=>{for(let j=0;j<5;j++)put(vg,k.rbox(42*u,.075,.012,.036,'#010202',0),rx(x),hh*(i<2?.12:.3)+j*.17*(i<2?.75:1),.012)});Hf.add(vg);k.part('r-vent',vg,{zoom:12});
 if(n<3){const g=new T.Group;put(g,k.rbox(92*u,.52,.02,.06,'#030404',0),0,0,0);Hf.add(g);g.position.set(rx(163),hh-.42,.012);k.part('r-top',g,{zoom:6});const e=(id,o,x)=>{put(Hf,o,rx(x),hh-.42,.03);k.part(id,o,{zoom:4})};const ps=new T.Group;ps.add(k.cyl(.2,.05,'#a4abad'));put(ps,k.cyl(.16,.055,'#050606'),0,0,0);for(let i=0;i<6;i++){const t=(i<3?i*35+20:i*35+95)*rad;put(ps,k.cyl(.018,.06,'#d9b45a',{seg:8}),Math.cos(t)*.1,Math.sin(t)*.1,0)}e('r-ps2',ps,126);e('r-usb3',us(),159.4);e('r-usb4',us(),192);[['P/S 2',126],['USB 3',159.4],['USB 4',192]].forEach(([t,x])=>put(Hf,k.text(t,{h:.1,color:'#c9ced0'}),rx(x),hh-.78,.014))}
}
/* printed frames, titles, light bars: one drawing per plate */
const F='"Barlow Semi Condensed",Barlow,Arial,sans-serif';
const sheet=(w,h,face,cx,cy,H,draw)=>{const s=Math.min(6,4000/w),c=document.createElement('canvas');c.width=w*s;c.height=h*s;const g=c.getContext('2d'),t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const go=()=>{g.setTransform(s,0,0,s,0,0);g.clearRect(0,0,w,h);draw(g);t.needsUpdate=true};go();if(document.fonts&&document.fonts.ready)document.fonts.ready.then(go);const m=new T.Mesh(new T.PlaneGeometry(w*u,h*u),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.raycast=()=>{};put(face,m,cx,cy,H);return m};
const prn=(up,Yy)=>g=>{const rr=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()},is=d=>up?d>P.f:d<=P.f;
 for(const q of P.SH)if(is(q.d)){if(q.c){g.strokeStyle=q.c;g.lineWidth=3;rr(q.x-q.w/2,Yy(q.d)-9.6,q.w,19.2,2);g.stroke()}else{g.fillStyle=n==1?'#7f8fa6':'#c3cbcd';if(n==3)g.fillStyle='#22282a';for(let i=0;i<5;i++)n==3?0:g.fillRect(q.x-q.w/2,Yy(q.d)-8+i*3.6,q.w,1.1);if(n==3){rr(q.x-q.w/2,Yy(q.d)-9.5,q.w,19,2);g.fill()}}}
 for(const f of P.FR)if(is((f.d0+f.d1)/2)){g.strokeStyle=f.c||'#d5dadb';g.lineWidth=.9;rr(f.x0,Yy(f.d0),f.x1-f.x0,Yy(f.d1)-Yy(f.d0),6);g.stroke();if(f.t){g.font='600 4.6px '+F;const w=g.measureText(f.t).width;g.fillStyle=n==3?'#51686d':'#465263';g.fillRect(f.x0+8,Yy(f.d0)-1.5,w+4,3);g.fillStyle='#eef1f1';g.textAlign='left';g.textBaseline='middle';g.fillText(f.t,f.x0+10,Yy(f.d0)+.3)}}
 g.fillStyle='#eef1f1';g.textAlign='left';g.textBaseline='middle';g.font='600 4.6px '+F;for(const [x,d,t] of P.TX)if(is(d))g.fillText(t,x,Yy(d));
 if(n==3&&up){g.font='700 13px '+F;g.textAlign='right';g.fillText('KAYAK',380,Yy(505));g.font='600 5px '+F;g.fillText('DIGITAL PRODUCTION SWITCHER',380,Yy(495));g.textAlign='center';for(const q of P.KN)if(q.l){g.font='600 4px '+F;g.fillText(q.l,q.x,Yy(q.d)+11)}}
 else if(up){g.font='600 3.6px '+F;g.textAlign='right';g.fillText('DIGITAL PRODUCTION SWITCHER',P.W-14,8)}
 /* lines from the screen to the knobs */
 if(up){g.strokeStyle='#d5dadb';g.lineWidth=.7;const K=P.KN.filter(q=>q.id=='m-pot'),s=P.sc;K.forEach((q,i)=>{const y=Yy(s[1])+(Yy(s[3])-Yy(s[1]))*(.26+i*.17);g.beginPath();g.moveTo(s[2]+3,y);g.lineTo(s[2]+9,y);g.lineTo(q.x-16,Yy(q.d));g.lineTo(q.x-9,Yy(q.d));g.stroke()})}};
sheet(P.W,P.f,LO,0,-z(P.f/2),.006,prn(0,d=>P.f-d));sheet(P.W,upL,UF,0,upL/2*u,.006,prn(1,d=>upL-vv(d)));
/* buttons: one mesh per control and plate */
const geo={},cap=(w,h)=>geo[w+'_'+h]??=(()=>{let q=null;k.rbox(w*u,h*u,.24,.05,CAP,.045).traverse(o=>{if(o.isMesh&&!q)q=o});q.updateMatrix();const e=q.geometry.clone();e.applyMatrix4(q.matrix);return e})();
for(const up of [0,1]){const by={};for(const q of P.B)if((q.d>P.f)==!!up)(by[q.id]??=[]).push(q);for(const id in by){const PP=[],N=[],I=[];let c=0;for(const q of by[id]){const e=cap(q.w,q.h),p=e.attributes.position,m=e.attributes.normal,dx=q.x*u-W/2,dy=up?vv(q.d)*u:-z(q.d);for(let i=0;i<p.count;i++){PP.push(p.getX(i)+dx,p.getY(i)+dy,p.getZ(i));N.push(m.getX(i),m.getY(i),m.getZ(i))}if(e.index)for(const i of e.index.array)I.push(i+c);else for(let i=0;i<p.count;i++)I.push(i+c);c+=p.count}
 const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(PP,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setIndex(I);const o=new T.Mesh(g,CAP);(up?UF:LO).add(o);k.part(id,o,{press:.06,zoom:/^x-/.test(id)?(n==1?14:24):7})}}
const cp=(up,Yy)=>g=>{g.textAlign='center';g.textBaseline='middle';for(const q of P.B){if((q.d>P.f)!=!!up||!q.l)continue;const Z=q.l.split('\n'),m=Math.max(...Z.map(t=>t.length)),s=Math.min(q.w>18?5.4:4.6,(q.w-2.4)/m*2);g.fillStyle='#17191b';g.font='700 '+s+'px '+F;Z.forEach((t,i)=>g.fillText(t,q.x,Yy(q.d)+(i-(Z.length-1)/2)*s*1.1));if(/^x-/.test(q.id)&&n==1&&Z.length>1){g.fillRect(q.x-q.w*.32,Yy(q.d)-.15,q.w*.64,.35)}}};
sheet(P.W,P.f,LO,0,-z(P.f/2),.247,cp(0,d=>P.f-d));sheet(P.W,upL,UF,0,upL/2*u,.247,cp(1,d=>upL-vv(d)));
/* displays, lights */
{const g={};for(const q of P.DI){const o=g[q.id+(q.d>P.f)]??=Object.assign(new T.Group,{pid:q.id,up:q.d>P.f});const m=k.rbox(q.w*u,q.h*u,.03,.02,q.g||n==3?new T.MeshBasicMaterial({color:q.g?'#4f8a10':'#1c2c12'}):BLK,0);put(o,m,q.x*u-W/2,q.d>P.f?vv(q.d)*u:-z(q.d),.004)}for(const i in g){(g[i].up?UF:LO).add(g[i]);k.part(g[i].pid,g[i],{zoom:g[i].pid=='x-disp'?22:5})}
 const L={};for(const q of P.LED){const id=q.id||'t-on',o=L[id]??=new T.Group;put(o,q.id?k.rbox(q.w*u,q.h*u,.03,.03,new T.MeshBasicMaterial({color:'#8a6a10'}),0):k.cyl(.045,.02,'#3a0a08'),q.x*u-W/2,-z(q.d),.004)}for(const i in L){LO.add(L[i]);k.part(i,L[i],{zoom:i=='t-on'?6:14})}}
/* screen */
{const [x0,d0,x1,d1]=P.sc,w=(x1-x0)*u,h=(d0-d1)/.94*u,sh=Math.min(h-.16,(w-.16)*.75),sw=sh/.75,cx=(x0+x1)/2,cy=vv((d0+d1)/2);hi(k.rbox(w,h,.05,.05,RIM,.02),cx,cy,0);const s=k.screen(sw,sh,1200,(c,a,b)=>{const q=KAYAK.st.s,p=KAYAK.st.pop;KAYAK.st.s='home';KAYAK.st.pop=null;KAYAK.paint(c,a,b);KAYAK.st.s=q;KAYAK.st.pop=p});hi(s,cx,cy,.056);k.part('m-screen',s,{zoom:11})}
/* knobs */
for(const q of P.KN){const g=new T.Group;g.add(k.cyl(8*u,.06,RIM));put(g,n==3?k.cyl(6.8*u,.42,SIL,{top:6.2*u}):k.knob(6.6*u,.5,{n:24,m:KN,mark:0}),0,0,.05);hi(g,q.x,vv(q.d),0);k.part(q.id,g,{turn:1,zoom:7})}
/* transition levers: silver bar across, 61 mm */
for(const [x,d] of P.LV){const g=new T.Group;g.add(k.rbox(9*u,66*u,.02,.06,'#020303',0));lo(g,x,d,.004);k.part('t-lever',g,{zoom:7});const l=new T.Group;put(l,k.box(8*u,3*u,1.66,SIL),0,0,.8);const b=new T.Group;const bar=(w,x,m)=>{const c=k.cyl(9.5*u,w*u,m);c.rotation.y=Math.PI/2;put(b,c,x*u,0,0)};bar(49,-24.5,SIL);bar(6,-30.5,KN);bar(6,24.5,KN);put(l,b,0,0,1.66);lo(l,x,d,0);k.part('t-lever',l,{zoom:7})}
/* black bars beside the Fade to Black buttons */
{const g=new T.Group;for(const q of P.BAR)put(g,k.rbox(40*u,5*u,.38,.08,KN,.07),q.x*u-W/2,-z(q.d),0);if(P.BAR.length){LO.add(g);k.part('u-bar',g,{zoom:7})}}
/* joystick */
{const j=new T.Group;put(j,k.cyl(18*u,.05,RIM),0,0,0);put(j,k.cyl(.5,.3,KN,{top:.3}),0,0,.05);put(j,k.cyl(.22,.6,KN),0,0,.3);[[.5,.5,.42],[.6,.6,.1],[.6,.52,.28],[.52,.5,.08],[.5,.42,.26],[.3,.28,.2]].reduce((h,[r,t,l])=>{put(j,k.cyl(r,l,KN,{top:t}),0,0,h);return h+l},.7);hi(j,P.joy[0],vv(P.joy[1]),0);k.part('p-joy',j,{turn:1,zoom:7});const b=k.cyl(.17,.09,M('#202325',{roughness:.4}));hi(b,P.joy[0],vv(P.joy[1]),2.04);k.part('p-btn',b,{press:.05,zoom:5})}
if(n==3){const g=new T.Group;for(const y of [879,886])put(g,k.rbox(13*u,4*u,.03,.02,'#020303',0),X3(1017),vv((1240.4-y)/.7138)*u,.004);UF.add(g);k.part('w-slots',g,{zoom:6})}
function X3(p){return (p-225.5)/.7138*u-W/2}
},
frame(k,ru){
const T=k.T,M=k.mat,u=1/30,put=k.put,H=(ru==4?177.8:355)*u,W=482.6*u,B=442*u,DP=523*u,S=new T.Group;k.scene.add(S);
const ST=M('#3c4245',{metalness:.3,roughness:.5}),DK=M('#0d0f11',{roughness:.7}),PL=M('#6c7274',{metalness:.35,roughness:.45}),GR=M('#1f3a2a',{roughness:.6}),WH=M('#8d9395',{roughness:.5});
/* case with an open front */
{const g=new T.Group,q=(w,h,d,x,y,z,m=ST)=>{const o=new T.Mesh(new T.BoxGeometry(w,h,d),m);o.position.set(x,y,z);g.add(o)};q(B,.06,DP,0,H/2-.03,0);q(B,.06,DP,0,-H/2+.03,0);q(.06,H,DP,-B/2+.03,0,0);q(.06,H,DP,B/2-.03,0,0);q(B,H,.06,0,0,-DP/2+.03);q(B,H,.06,0,0,-DP/2+4,DK);S.add(g);k.part('f-case',g,{zoom:ru==4?22:28});
 const v=new T.Group;for(const s of [-1,1])for(let i=0;i<(ru==4?6:12);i++)for(let j=0;j<16;j++){const c=k.cyl(.09,.012,'#020303',{seg:10});c.rotation.y=s*Math.PI/2;c.position.set(s*(B/2+.001),-H/2+1.3+i*.62,DP/2-2.2-j*.62);v.add(c)}S.add(v);k.part('f-air',v,{az:1.35,el:.1,zoom:26})}
const f=k.face(S,'left',0,0,DP/2);
/* drawing scale: front view p. 29 (4 RU) and p. 30 (8 RU) */
const O=ru==4?{x:215,sx:.4252,b:892,sy:.4252}:{x:199,sx:.4256,b:1130,sy:.4715},X=p=>(p-O.x)*O.sx*u-W/2,Y=p=>(O.b-p)*O.sy*u-H/2,w=(a,b)=>(b-a)*O.sx*u,h=(a,b)=>Math.abs(b-a)*O.sy*u;
const bx=(id,x0,y0,x1,y1,dep,m,zz=0,r=.02,z=8)=>{const o=k.rbox(w(x0,x1),h(y0,y1),dep,Math.min(r,h(y0,y1)/2.2),m,.01);put(f,o,X((x0+x1)/2),Y((y0+y1)/2),zz);if(id)k.part(id,o,{zoom:z});return o};
/* ears */
{const E=ru==4?[[215,268,[487,874],234.5],[1304,1350,[487,874],1332]]:[[199,252,[391,717,1111],217],[1288,1333,[391,710,1111],1315]],t=O.b-H/u/O.sy;for(const [a,b,ys,x] of E){bx('f-case',a,t,b,O.b,.09,WH,0,.02,18);for(const y of ys)put(f,k.rbox(.34,.2,.012,.09,'#030404',0),X(x),Y(y),.09)}
 for(const y of ru==4?[572,827]:[475,1062]){const p=new T.Group;p.add(k.box(.28,.42,.22,'#0c0d0f'));put(p,k.box(.09,.2,.09,'#a4abad'),0,.3,0);put(f,p,X(ru==4?1316:1300),Y(y),.2);k.part('f-hinge',p,{zoom:6})}}
/* fan module, filter */
{const a=ru==4?[290,495,380,874]:[273,393,361,976];bx('f-fan',...a,.1,PL,-.25,.02,9);bx('f-fan',ru==4?371:354,a[1]+3,ru==4?376:360,a[3]-3,.05,'#050606',-.14)}
{const a=ru==4?[1281,489,1299,886]:[1264,393,1280,980];bx('f-filter',...a,.12,'#15181a',-.25,.02,9)}
/* cards: [middle line of the ejector bar] */
const cards=ru==4?[[541,'f-me0'],[632,'f-ctl'],[722,'f-me1']]:[[455,'f-me0'],[554,'f-me1'],[653,'f-ctl'],[751,'f-me2'],[850,'f-me3'],[948,'f-exp']],cx=ru==4?401:385;
for(const [y,id] of cards){const g=new T.Group;put(g,new T.Mesh(new T.BoxGeometry(w(0,855),.05,13),GR),X(cx+427),Y(y),-6.9);for(const [a,b] of [[0,206],[649,855]])put(g,k.rbox(w(a,b),h(0,15)*.9,.22,.03,WH,.01),X(cx+(a+b)/2),Y(y),-.45);put(g,k.box(w(206,649),.06,.1,WH),X(cx+427),Y(y),-.42);put(g,k.box(w(18,832),h(0,19),.06,WH),X(cx+425),Y(y-26),-.55);for(const a of [18,326,572])put(g,k.box(w(0,a==18?28:28),h(0,16),.06,WH),X(cx+a+14),Y(y-10),-.55);f.add(g);k.part(id,g,{zoom:15,at:[X(cx+427),Y(y),0]})}
/* controller parts */
{const y=ru==4?632:653,d=ru==4?0:-16,q=(id,o,x,yy)=>{put(f,o,X(x+d),Y(y-yy),-.36);k.part(id,o,{zoom:4})},bb=(a,b,m,dd=.12)=>k.box(a*O.sx*u,b*O.sy*u,dd,m);
 const fl=new T.Group;fl.add(bb(176,18,'#8d9395'));put(fl,bb(166,7,'#020303',.02),0,0,.07);q('f-flash',fl,542,14);const sw=new T.Group;sw.add(bb(36,17,'#0a0b0c'));put(sw,bb(15,13,'#4a5053',.05),-8*O.sx*u,0,.08);put(sw,bb(15,13,'#8d9395',.08),8*O.sx*u,0,.08);put(sw,k.text('OFF  ON',{h:.07,color:'#eef1f1'}),0,.17,.09);q('f-power',sw,665,13);q('f-blank',bb(38,16,'#8d9395'),712,12);const rs=new T.Group;rs.add(bb(32,15,'#8d9395'));put(rs,k.cyl(.07,.1,'#020303'),0,0,.06);q('f-reset',rs,757,10);
 const v=(n)=>{const g=new T.Group;g.add(bb(64,19,'#8d9395'));put(g,k.dsub(.62,.16,n),0,0,.06);return g};q('f-232',v(9),823,12);q('f-vga',v(15),903,12);const ps=new T.Group;ps.add(bb(22,20,'#8d9395'));put(ps,k.cyl(.1,.03,'#050606'),0,0,.06);q('f-ps2',ps,974,14);const us=new T.Group;us.add(bb(27,26,'#8d9395'));for(const s of [-1,1])put(us,bb(20,6,'#030404',.02),0,s*.08,.07);q('f-usb',us,1032,15)}
/* power supplies with three fans */
const psu=(id,x0,y0,x1,y1)=>{const g=new T.Group,W1=w(x0,x1),H1=h(y0,y1);g.add(k.rbox(W1,H1,.12,.04,PL,.02));for(let i=0;i<3;i++){const x=(-1+i)*W1*.327+W1*(-.005),r=Math.min(W1*.15,H1*.33);put(g,k.cyl(r,.012,'#050606'),x,0,.12);for(const q of [.98,.72,.46,.22])put(g,k.ring(r*q,r*q-.022,.03,'#a4abad'),x,0,.13);for(const s of [45,-45]){const b=k.box(r*2.3,.035,.03,'#a4abad');b.rotation.z=s*Math.PI/180;put(g,b,x,0,.13)}for(const a of [-1,1])for(const b of [-1,1])put(g,k.screw(.05),x+a*r*.82,b*r*.82,.13);if(i<2)put(g,k.rbox(.1,H1*.86,.1,.05,WH,.02),x+W1*.163,0,.12);for(let j=0;j<5;j++)put(g,k.cyl(.035,.012,'#050606',{seg:10}),x+(j-2)*.13,-H1*.42,.121)}put(f,g,X((x0+x1)/2),Y((y0+y1)/2),-.14);k.part(id,g,{zoom:8})};
if(ru==4){bx(null,487,744,1168,888,.12,WH,-.28);psu('f-psu1',525,753,814,879);psu('f-psu2',841,753,1130,879)}
else{bx(null,254,981,1286,1114,.1,WH,-.26);psu('f-psu1',256,982,553,1112);psu('f-psu2',598,982,896,1112);psu('f-psu3',941,984,1239,1112);
 /* door, p. 42 */
 const g=new T.Group,d=.5187*u,x=p=>(p-339.5)*d-W/2,y=p=>(1308-p)*.5213*u-H/2;const q=(a,b,c,e,t,m,zz=0)=>put(g,k.rbox((c-a)*d,(e-b)*.5213*u,t,.03,m,.02),x((a+c)/2),y((b+e)/2),zz);q(386,628,1224,1306,.4,ST);q(808,628,880,958,.06,DK,.4);q(808,960,880,1036,.09,WH,.4);q(388,938,440,994,.06,DK,.4);for(const [a,b] of [[735,796],[1076,1137]]){q(1229,a,1266,b,.3,DK,.1);q(1234,b,1266,b+62,.24,DK,.1)}put(f,g,0,0,.1);k.part('f-door',g,{zoom:26});k.extra('door',g);
 const l=new T.Group;l.add(k.cyl(.4,.06,DK));put(l,k.ring(.3,.22,.1,PL),0,0,.06);put(l,k.cyl(.2,.08,PL),0,0,.06);put(l,k.box(.09,.78,.12,WH),0,0,.16);put(f,l,x(431),y(966),.56);k.part('f-lock',l,{turn:1,zoom:6});k.extra('door',l)}
/* back: p. 40 (4 RU) and p. 46 (8 RU) */
const r=k.face(S,'right',0,0,-DP/2),Q=ru==4?{x:215,sx:.4283,b:1452,sy:.4358}:{x:209,sx:.427,b:1183,sy:.4272},A=p=>(p-Q.x)*Q.sx*u-B/2,V=p=>(Q.b-p)*Q.sy*u-H/2,z4=5;
const rp=(id,o,x,y,zz=.01)=>{put(r,o,A(x),V(y),zz);k.part(id,o,{zoom:z4});return o},tt=(t,x,y,s=.11)=>put(r,k.text(t,{h:s,color:'#e8ecec'}),A(x),V(y),.045);
{const a=ru==4?[246,1046,771,1389]:[240,367,767,1037];const o=k.rbox((a[2]-a[0])*Q.sx*u,(a[3]-a[1])*Q.sy*u,.02,.02,'#1c2023',0);put(r,o,A((a[0]+a[2])/2),V((a[1]+a[3])/2),0);put(r,k.box(.02,(a[3]-a[1])*Q.sy*u,.012,'#c9ced0'),A(ru==4?593:589),V((a[1]+a[3])/2),.02)}
const R4=[1071,1156,1257,1343],R8=[391,476,530,615,733,818,872,957],rows=ru==4?R4:R8,step=ru==4?28:27;
rows.forEach((y,j)=>{const n=j*12;for(let i=0;i<12;i++){const s=i>5,x=(ru==4?265:258)+(i%6)*(ru==4?56.4:56.9)+(s?(ru==4?(j<2?33:28):28.5):0),yy=y+(s?step:0),num=n+i+1,sc=ru==8&&[21,22,23,24,45,46,47,48,69,70,71,72,93,94,95,96].includes(num);rp(sc?'b-scal':'b-in',k.bnc(),x,yy,.02);tt(''+num,x+(s?-15:-12),yy-(s?14:20),.085)}
 for(let i=0;i<6;i++){const s=i>2,x=(ru==4?611:607)+(i%3)*57+(s?28.5:0),yy=y+(s?step:0);rp('b-out',k.bnc(),x,yy,.02);tt(''+(j*6+i+1),x+(s?-15:-12),yy-(s?14:20),.085)}});
if(ru==4){tt('INPUTS',346,1221);tt('OUTPUTS',682,1221)}else{tt('INPUTS',413,1026,.13);tt('OUTPUTS',676,1026,.13);for(const y of [444,672,787,1014])tt('SCALAR INPUTS',486,y,.09)}
for(const [id,y] of ru==4?[['b-sd',1156],['b-hd',1257]]:[['b-sd',615],['b-hd',733]]){const x=ru==4?790:785;rp(id,k.bnc(),x,y);rp(id,k.bnc(),x+28.5,y+step)}
const gp=()=>{const g=new T.Group;g.add(k.dsub(1.72,.34,50));for(const s of [-1,1])put(g,k.screw(.08),s*1.05,0,0);return g};
(ru==4?[[1022,1079,'GPI IN 1-8      GPI OUT 1-32'],[1019,1345,'GPI IN 9-16      GPI OUT 33-64']]:[[1020,404,'GPI IN 1-8      GPI OUT 1-32'],[1020,542,'GPI IN 9-16      GPI OUT 33-64'],[1020,832,'GPI IN 17-24      GPI OUT 65-96'],[1020,971,'GPI IN 25-32      GPI OUT 97-128']]).forEach(([x,y,t])=>{rp('b-gpi',gp(),x,y);tt(t,x,y-23,.085)});
{const y0=ru==4?1155:613,y1=ru==4?1230:688,x0=ru==4?1089:1085,x1=ru==4?1136:1132;const p=k.rbox(96*Q.sx*u,(ru==4?198:204)*Q.sy*u,.02,.02,'#1c2023',0);put(r,p,A((x0+x1)/2),V(ru==4?1211:674),0);[[x0,y0,1],[x1,y0,2],[x0,y1,3],[x1,y1,4]].forEach(([x,y,n])=>{rp('b-lan',k.rj45(),x,y,.02);tt(''+n,x,y-33,.09)});tt('LAN',(x0+x1)/2,y0-46,.09);const L=ru==4?1291:757,g=new T.Group;g.add(k.frame(.5,.42,.02,.02,.02,'#a4abad'));put(r,g,A(x0-3),V(L),.02);k.part('b-led',g,{zoom:4});tt('LINK/ACTIVITY\nOFF-10\nAMBER-100\nGREEN-1000',x1-2,L-3,.055)}
{const Y0=ru==4?[1117,1207,1297,1385]:[578,668,755,847],p=k.rbox(78*Q.sx*u,(ru==4?366:370)*Q.sy*u,.02,.02,'#1c2023',0);put(r,p,A(ru==4?1199:1196),V(ru==4?1241:700),0);tt('SERIAL PORTS\nRS 422/485',ru==4?1199:1196,Y0[0]-60,.075);Y0.forEach((y,i)=>[0,1].forEach(j=>{const g=new T.Group,d=k.dsub(.6,.29,9);d.rotation.z=j?-Math.PI/2:Math.PI/2;g.add(d);for(const s of [-1,1])put(g,k.screw(.06),0,s*.44,0);rp('b-ser',g,(ru==4?1177:1174)+j*45,y,.02)}))}
{const g=new T.Group;g.add(k.dsub(1,.36,5));for(const s of [-1,1]){put(g,k.cyl(.1,.05,'#d9b45a'),s*.26,0,.09);put(g,k.screw(.09),s*.62,0,0)}rp('b-dc',g,ru==4?720:675,ru==4?1421:1143);tt('CONTROL PANEL POWER',ru==4?718:674,ru==4?1398:1120,.09)}
const ac=()=>{const g=new T.Group;g.add(k.rbox(1.02,.76,.1,.14,'#0b0c0d',.03));put(g,k.rbox(.8,.54,.02,.1,'#030404',0),0,0,.1);for(const [x,y] of [[-.22,.04],[.22,.04],[0,-.1]])put(g,k.box(.06,.2,.1,'#b9bfc0'),x,y,.13);for(const s of [-1,1])put(g,k.screw(.08),s*.66,0,0);return g};
(ru==4?[['b-ac2',857,1400],['b-ac1',990,1400]]:[['b-ac3',835,1122,'AC INPUT 3'],['b-ac2',968,1122,'AC INPUT 2'],['b-ac1',1102,1122,'AC INPUT 1']]).forEach(([id,x,y,t])=>{rp(id,ac(),x,y);if(t)tt(t,x,y-37,.09)});if(ru==4)tt('AC\n2 INPUT 1',923,1373,.085);
{const g=new T.Group;g.add(k.cyl(.16,.06,'#8d9395',{seg:6}));put(g,k.cyl(.07,.24,'#a4abad'),0,0,0);rp('b-gnd',g,ru==4?244:238,ru==4?1423:1153)}
}};
