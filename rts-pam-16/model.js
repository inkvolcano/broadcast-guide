/* 3D model of the RTS PAM-16: b black, g light gray. Sizes in mm, S = units per mm, z = 0 at the front of the rack plate.
   Front from the straight photo on the maker's data sheet (0.2144 mm per pixel), back from the line drawing on the same sheet and in the manual, page 30.
   Built on RUKit (rts-rvon-io/ru.js). Needs HDParts, TWKit, K12 and P16. */
function P16Model(k,id){
const lt=id=='g',S=.024,DEP=127,R=RUKit(k,{s:S,dep:DEP,bw:424,case:lt?'#55585a':'#1b1d1f',face:lt?'#6c6f6d':'#17181a'}),{T,P,m,F,B,root,holed,circ,rr,bb,HOLE,BLACK,ZN,CASE,FACE}=R,{put,cy,rg,rb,C}=P;
const st=P16.start(id),my=s=>s&&s.d&&s.id==id?s:st,INK=lt?'#26282a':'#bfa35c',DK=m('#090a0b',.8),CAP=m('#4a4a48',.6),SM=k.mat('#6d6b65',{metalness:.55,roughness:.45});
const add=(g,pid,o,x,y,z=0,e={})=>put(g,pid?k.part(pid,o,{zoom:4,...e}):o,x,y,z);
const tx=(g,t,h,x,y,z=.02,o={})=>{R.ink(o.c||INK);R.on(g,z);R.tx(t,h,x,y,{w:600,...o})};
const X=x=>(x-1125.5)*.2144,Y=y=>(101.5-y)*.2144,DX=Array.from({length:16},(_,i)=>X(199.5+97.45*i)),DY=Y(47.5),KY=Y(144.5),W=[X(1905.5),Y(46),35.4,9.4],SEL=[X(1871),Y(135)],VOL=[X(1983.5),Y(137)];
const lit=(mesh,f)=>{let old='-';k.screens.push(z=>{const v=f(my(z))||'';if(v===old)return;old=v;mesh.visible=!!v;if(v)mesh.material.color.copy(C(v))});mesh.visible=false},LM=()=>new T.MeshBasicMaterial({color:'#fff',toneMapped:false});
/* ---------- rack plates and case ---------- */
{const g=new T.Group;for(const s of [-1,1])put(g,holed(s>0?[[212,-22],[241.3,-22],[241.3,22],[212,22]]:[[-241.3,-22],[-212,-22],[-212,22],[-241.3,22]],[-1,1].map(e=>rr(s*233.4,e*15.9,9.9,6.4,3.1,8)),2.4,CASE,.2),0,0,-2.4);F.add(k.part('rack',g,{zoom:9,at:[-236*S,0,0],n:[0,0,1]}));
 const c=new T.Group;put(c,bb(424,42,DEP-6,CASE),0,0,-DEP+1.6);for(const s of [-1,1]){put(c,bb(424,1.2,DEP-3.4,CASE),0,s*21.4,-DEP);put(c,bb(1.2,43,DEP-3.4,CASE),s*211.4,0,-DEP)}root.add(k.part('case',c,{zoom:18,at:[0,22*S,-DEP*.6*S],n:[0,.9,.45]}));
 const h=new T.Group;put(h,rb(86,26,2,3,CASE,.8),0,0,0);const t=k.face(root,'top',0,22*S,-DEP*S);put(t,k.part('cover',h,{zoom:7}),166,-14,0);
 const u=new T.Group;put(u,rb(404,DEP-22,.12,.5,k.mat('#3f4041',{roughness:.85})),0,0,0);put(u,P.text('UNDERSIDE NOT CONFIRMED',8,{color:'#e4e6e6'}),0,0,.2);const f=k.face(root,'bottom',0,-22.02*S,-DEP*S/2);put(f,k.part('under',u,{zoom:14}),0,0,0)}
/* ---------- front: a sunken plate between two rails ---------- */
{const holes=[...DX.flatMap(x=>[rr(x,DY,17.9,9.2,.5,3),rr(x,KY,17.6,17.8,.5,3)]),rr(...W,.5,3)],g=new T.Group;put(g,holed(rr(0,0,422,43,.4,2),holes,2,FACE,.15),0,0,-2);put(g,bb(420,41,.1,HOLE),0,0,-4.6);put(g,rb(423,3.2,2.4,.8,FACE,.7),0,20.2,0);put(g,rb(423,2.8,2.4,.8,FACE,.7),0,-20.4,0);for(const s of [-1,1])put(g,bb(1.2,37,1.4,FACE),s*211,0,0);F.add(k.part('panel',g,{zoom:16,at:[X(1762)*S,-13*S,0],n:[0,0,1]}))}
const glass=(w,h)=>{const g=new T.Group;put(g,holed(rr(0,0,w+.3,h+.3,.5,3),[rr(0,0,w-1,h-1,.3,2)],.5,BLACK,.08),0,0,0);return g};
DX.forEach((x,i)=>{const g=new T.Group;put(g,k.screen(17.9*S,9.2*S,300,(c,w,h,z)=>P16.key(c,w,h,my(z),i)),0,0,0);put(g,glass(17.9,9.2),0,0,-.1);add(F,'display',g,x,DY,-.9,{zoom:4.4})});
{const g=new T.Group;put(g,k.screen(W[2]*S,W[3]*S,600,(c,a,b,z)=>P16.win(c,a,b,my(z))),0,0,0);put(g,glass(W[2],W[3]),0,0,-.1);put(g,bb(.5,W[3],.12,BLACK),0,0,.05);add(F,'window',g,W[0],W[1],-.9,{zoom:4.4})}
const cap=m(lt?'#4a4c4b':'#3c4043',.5);
DX.forEach((x,i)=>{const g=new T.Group;put(g,bb(17.6,17.8,.05,HOLE),0,0,-1.5);put(g,rb(16.7,16.9,5,.5,cap,.4),0,0,-1.4);for(const d of [-1,1]){const lx=d*4.1,ly=5.75;put(g,rb(5.3,2.3,.06,.2,HOLE),lx,ly,3.6);put(g,rb(5,2,.1,.2,m('#2f3133',.4)),lx,ly,3.6);if(d>0){const u=new T.Mesh(new T.PlaneGeometry(5*S,2*S),LM());u.userData.ink=1;put(g,u,lx,ly,3.76);lit(u,s=>P16.COL[s.l[i]])}}add(F,'key',g,x,KY,0,{press:.6,at:[0,-3*S,4*S],zoom:4.4})});
/* ---------- knobs, light ring, small lights ---------- */
const knob=(pid,x,y,f)=>{const g=new T.Group,h=new T.Group,r=6.9,pts=Array.from({length:160},(_,i)=>{const a=i/160*6.28318,e=r-Math.max(0,Math.cos(a*8))**4*.5;return [Math.cos(a)*e*S,Math.sin(a)*e*S]});put(g,cy(7.2,.06,HOLE),0,0,.02);put(h,k.plate(pts,12.6*S,DK,.6*S),0,0,.8);put(h,cy(5.9,.7,CAP,{seg:40,top:5.6}),0,0,13.1);g.add(h);if(f){const s=z=>h.rotation.z=-f(my(z))*Math.PI/180;k.screens.push(s);s()}add(F,pid,g,x,y,0,{turn:1,at:[0,0,13*S]})};
knob('select',...SEL,s=>s.sa||0);knob('volume',...VOL,s=>(s.vol[s.src]-8)*14);
{const g=new T.Group,N=16,a0=-22,span=224,arc=(a,b,r1,r2,h,mt)=>{const o=[],n=Math.max(3,Math.round((b-a)/5)),l=[];for(let i=0;i<=n;i++){const t=(a+(b-a)*i/n)*Math.PI/180;o.push([Math.cos(t)*r1,Math.sin(t)*r1]);l.unshift([Math.cos(t)*r2,Math.sin(t)*r2])}return P.pl([...o,...l],h,mt)};put(g,arc(a0,a0+span,9.96,7.5,.3,m('#2a2622',.4)),0,0,.05);
 for(let i=0;i<N;i++){const e=a0+span-(i+1)*span/N,s=arc(e+.8,e+span/N-.8,9.8,7.6,.08,LM());s.userData.ink=1;s.castShadow=false;put(g,s,0,0,.37);lit(s,z=>i<z.vol[z.src]?P16.COL.g:'')}add(F,'ring',g,...VOL,0,{at:[0,8.8*S,.5*S]})}
[['SPKR',46],['PRGM',63]].forEach(([t,y],i)=>{const u=new T.Group,G=new T.SphereGeometry(1*S,18,9,0,6.2832,0,1.5708),d0=new T.Mesh(G,m('#2b2f2c',.35)),d1=new T.Mesh(G,LM());d1.userData.ink=1;d0.rotation.x=d1.rotation.x=Math.PI/2;d1.scale.setScalar(1.03);put(u,cy(1.3,.05,HOLE,{seg:22}),0,0,.01);u.add(d0,d1);lit(d1,s=>s.off?'':s.lamp?P16.COL[s.lamp]:s.src==i?P16.COL.r:P16.COL.g);add(F,'source',u,X(2012),Y(y),0,{zoom:3.2});tx(F,t,2.7,X(2028.5),Y(y),.02,{align:'left'})});
tx(F,'RTS',5.2,X(1762),Y(74),.02,{w:800,it:1});tx(F,'PAM-16',2.8,X(1762),Y(100.5));tx(F,'SELECT',2.7,X(1924),Y(175));tx(F,'VOLUME',2.7,X(2046),Y(175));
/* ---------- back ---------- */
const QX=x=>(x-1000)*.2405,QY=y=>(354-y)*.2405,ZB=.4,bt=(t,h,x,y,o={})=>tx(B,t,h,x,y,ZB+.02,{c:'#0e0f10',...o});
{const g=new T.Group;put(g,bb(284,40,ZB,SM),QX(716),0,0);put(g,bb(132,40,ZB,SM),QX(1593),0,0);put(g,rb(3.2,39,1.6,.5,SM,.2),QX(1312),0,0);B.add(k.part('back',g,{zoom:12,at:[QX(1000)*S,0,.5*S],n:[0,0,1]}))}
const bk=m('#121315',.5),xlr=male=>{const g=new T.Group;put(g,rg(10.8,8.9,2.2,bk),0,0,0);put(g,cy(9,.1,HOLE),0,0,.05);const pt=[[-4.2,1.2],[4.2,1.2],[0,-4.4]];if(male)for(const [x,y] of pt)put(g,cy(1.2,3.4,P.GOLD,{seg:16,top:.8}),x,y,.1);else{put(g,cy(7.9,1.7,bk),0,0,.1);for(const [x,y] of pt)put(g,cy(1.55,.05,HOLE,{seg:18}),x,y,1.82);put(g,rb(7.2,4.4,1.6,.6,k.mat('#9a938a',{metalness:.7,roughness:.35}),.3),0,11.4,1)}return g};
for(const [p,x,ml] of [['spkout',639,0],['aux',763,1],['lineout',880,0]])add(B,p,xlr(ml),QX(x),QY(361),ZB,{at:[0,0,2*S]});
const rj=()=>{const g=new T.Group;put(g,holed(rr(0,0,13,15.1,.5,2),[[[-4.8,-4.5],[4.8,-4.5],[4.8,2.4],[2.6,2.4],[2.6,4.6],[-2.6,4.6],[-2.6,2.4],[-4.8,2.4]]],1.2,m('#0f1011',.45),.1),0,0,0);put(g,bb(12,14,.05,HOLE),0,0,.02);for(let i=0;i<6;i++)put(g,bb(.5,2.4,.14,P.GOLD),(i-2.5)*1.25,-3.1,.1);return g};
add(B,'frame',rj(),QX(1378),QY(357),ZB);add(B,'cim',rj(),QX(1547),QY(357),ZB);bt('FRAME',1.9,QX(1378),QY(397));bt('CIM',1.9,QX(1542),QY(399));
{const g=new T.Group,u=new T.Group;const d=R.dsub(9,0);d.rotation.z=Math.PI/2;u.add(d);g.add(u);add(B,'frame9',g,QX(1461),QY(355),ZB,{at:[0,0,4*S]})}
bt('MADE IN USA',1.9,QX(1329),QY(303),{align:'left'});bt('SERIAL',1.9,QX(1483),QY(292),{align:'left'});bt('NO.',1.9,QX(1483),QY(303),{align:'left'});bt('90 - 264 VAC 47/63Hz',1.9,QX(1719),QY(290));
{const g=new T.Group,o=[[-12.2,8],[12.2,8],[12.2,-3.6],[7.8,-8],[-7.8,-8],[-12.2,-3.6]],cx=1722.5,iy=QY(362)-QY(355),ix=QX(1643)-QX(cx),fx=QX(1717)-QX(cx),sx=QX(1797)-QX(cx);put(g,holed(rr(0,0,64,27.5,.8,3),[o.map(([x,y])=>[x+ix,y+iy])],2,m('#17181a',.5),.2),0,0,0);put(g,bb(26,18,.05,HOLE),ix,iy,.05);for(const [x,y] of [[-6.6,1.6],[6.6,1.6],[0,-3]])put(g,bb(1.6,4.6,3,P.NI),x+ix,y+iy,.1);
 put(g,rb(9,16.4,.8,.5,m('#1d1f21',.4),.1),fx,0,2);put(g,rb(4.6,11,.4,.4,m('#0a0b0c',.4)),fx,0,2.8);put(g,rb(12,16.2,.6,.5,m('#0d0e10',.5),.1),sx,0,2);const t=rb(9.6,13.2,1.4,1.4,m('#1b1d20',.35),.4);t.rotation.x=.12;put(g,t,sx,0,2.4);add(B,'ac',g,QX(cx),QY(355),ZB,{zoom:5})}
R.done()}
