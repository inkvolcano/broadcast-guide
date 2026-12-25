/* Matrix Plus 3 push-button stations, 3D models. 1 unit = 25 mm; sizes below are in mm from the middle of the front.
   Positions measured on figures S7-1 to S7-4 of the operation manual (pages 126 and 134); shapes and colours from Clear-Com's photos. */
function buildPB(k,id){
 const S=.04,L=TL(k,S),{T,m,mat,steel,blk,flat,nk,at,turn,shp,rr,circ,ink,line}=L,A=k.scene,D=PBK[id],ex=id=='exp1016',W='#eef0f0',H=43.6;
 const box=(w,h,d,mt)=>k.box(m(w),m(h),m(d),mt),PC='#303c4f',P=()=>mat(PC,{roughness:.8,envMapIntensity:.12}),TOP=()=>mat('#303c4f',{roughness:1,envMapIntensity:.06});
 const IT=new T.Matrix4().set(1,.2,0,0,0,1,0,0,0,0,1,0,0,0,0,1),tx=(g,t,x,y,h=2.6,o={})=>{const q=k.text(t,{h:m(h*1.27),color:W,w:600,...o});if(o.it)q.geometry.applyMatrix4(IT);if(o.sx)q.scale.x=o.sx;return at(g,q,x,y,o.z??.08)};
 const part=(i,o,z=6,n=[0,0,1],x={})=>k.part(i,o,{n,zoom:z,...x});
 const F=k.group(A,0,0,0),BD=38;
 /* moulded front: a profile seen from the side, pulled out from x0 to x1 */
 const bar=(x0,x1)=>{const r=2.6,p=[[BD,-H/2],[BD,H/2]];for(let i=0;i<=6;i++){const a=i/6*1.5708;p.push([r-r*Math.sin(a),H/2-r+r*Math.cos(a)])}for(let i=0;i<=6;i++){const a=i/6*1.5708;p.push([r-r*Math.cos(a),-H/2+r-r*Math.sin(a)])}
  const o=k.ext(shp(p),m(x1-x0),P(),m(.35));o.rotation.y=Math.PI/2;return at(F,o,x0,0,0)};
 if(ex)bar(-218.6,-154.8);else{bar(-218.6,-182.3);bar(-157.4,-154.8);
  /* hollow for the headset connector */
  const p=[[-182.3,-BD],[-182.3,0]];for(let i=1;i<=10;i++){const a=i/10*Math.PI/2;p.push([-182.3+4.6*(1-Math.cos(a)),-4.4*Math.sin(a)])}for(let i=0;i<10;i++){const a=(1-i/10)*Math.PI/2;p.push([-157.4-4.6*(1-Math.cos(a)),-4.4*Math.sin(a)])}p.push([-157.4,0],[-157.4,-BD]);
  const o=k.ext(shp(p),m(H),P(),0);o.rotation.x=Math.PI/2;at(F,o,0,H/2,0)}
 bar(-153.9,ex?92.9:92.4);
 if(ex)bar(94.2,218.5);else{const g=[93.4,100,106.5,113.1,119.6,126.3,132.9,139.5,146.1,152.6,159.2];for(let i=0;i<10;i++)bar(g[i]+1.05,g[i+1]-1.05);bar(160.3,218.5);
  const s=k.group(A,0,0,0);at(s,box(68,H-3.4,30,mat('#090a0c',{roughness:1,envMapIntensity:.02})),126.4,0,-19.4);part('spk0',s,9)}
 at(F,box(1.2,H-2,BD-2,flat('#0c0e13')),-154.35,0,-BD/2-.8);at(F,box(1.4,H-2,BD-2,flat('#0c0e13')),93.4,0,-BD/2-.8);
 /* rack ears, a little behind the front */
 for(const s of [-1,1]){at(F,k.ext(shp(rr(s*230.6,0,21.4,43.1,.6),[-1,1].map(t=>rr(s*234.3,t*15.85,9.2,4.1,2.05))),m(3),P(),m(.3)),0,0,-6);at(F,box(3,31,24,P()),s*219,0,-16)}
 part('panel',F,26);
 /* case */
 const DP=172,C=k.group(A,0,0,0);at(C,box(435.6,1.4,DP-BD-1,TOP()),0,H/2-1.3,-(DP+BD)/2);at(C,box(435.6,1.4,DP-BD-1,P()),0,-H/2+1.3,-(DP+BD)/2);for(const s of [-1,1])at(C,box(1.4,H-4,DP-BD-1,P()),s*217.1,0,-(DP+BD)/2);
 for(const z of [-60,-122]){const q=k.group(C,m(217.8),m(3),m(z));q.rotation.y=Math.PI/2;L.cs(q,0,0,0,2.4,steel('#cfcac0'))}
 /* name, plain text */
 tx(A,'Matrix Plus',-200,13.4,3.3,{it:1});tx(A,id=='exp1016'?'EXP-1016':id=='ics1008'?'ICS-1008':'ICS-1016',-200,7.6,3.4,{it:1});
 if(!ex){const g=k.group(A,0,0,0),B=mat('#b99b5c',{metalness:.85,roughness:.32});at(g,turn([[7.6,0],[7.6,1.6],[7,2.2],[5.4,2.4],[4.9,2]],B,48),-195.1,-3.7);for(let i=0;i<4;i++)at(g,turn([[4.9,0],[4.6,.25],[4.9,.5]],B,40),-195.1,-3.7,.1+i*.5);at(g,k.cyl(m(4.8),m(.1),flat('#050505')),-195.1,-3.7,.14);part('mic',g,4);tx(A,'Microphone',-195.4,-16.7,2.6);
  const h=k.group(A,0,0,m(-4.4));at(h,turn([[11.9,0],[11.9,4],[11.3,4.6],[10.4,4.6],[10.2,4],[10.1,.4],[0,.4]],nk(),64),-169.8,.6);at(h,k.cyl(m(10.1),m(.1),flat('#07080a')),-169.8,.6,.45);at(h,box(3.6,1.4,4,blk()),-169.8,10,2.2);for(const [p,q] of [[-4.2,.6],[4.2,.6],[-2,-4],[2,-4]])at(h,turn([[1.1,0],[1.1,2.4],[.7,3],[0,3]],steel('#d8d2c4'),16),-169.8+p,.6+q,.5);part('hs',h,4);tx(A,'Headset',-169.8,-16.9,2.6,{z:-2.6})}
 /* keys */
 const UN='#9db2c8',DIM={R:'#a33a55',Y:'#bdb87a'},LIT={R:'#ff2145',Y:'#ffe23a'},cap=(g,x,y,w,h)=>{const o=k.ext(shp(rr(x,y,w,h,1)),m(2.8),mat(UN,{roughness:.5,envMapIntensity:.2}),m(.7));at(g,o,0,0,-.1);return o};
 const lamp=(o,f)=>{const q=s=>{const [c,v]=f(s);v?L.glow(o.material,v>1?LIT[c]:null,DIM[c],.75):L.glow(o.material,null,UN)};q({});k.screens.push(q)};
 const G=k.group(A,0,0,0),X=i=>D.x0+i*15.2,wd=ex?0:1;
 for(let i=0;i<D.n*2;i++){const lo=i>=D.n,c=i%D.n,x=X(c),y=lo?-10.2:10.1;let g=G;const o=(!c&&wd)?null:cap(G,x,y,10.6,10.6),col=PBK.col(D,i);
  if(o)lamp(o,s=>[col,(s.on||[]).includes(i)?2:1]);else{g=k.group(A,0,0,0);const p=cap(g,x,y,10.6,10.6);lamp(p,s=>[col,s[lo?'ans':'clr']??1]);(lo?['Ans','Back']:['Clear']).forEach((t,j,a)=>tx(g,t,x,y+(a.length>1?1.5-j*3:0),2.5,{color:'#1c2230',z:2.78}));part(lo?'ab':'clr',g,4,[0,0,1],{press:.03})}}
 part('keys',G,8);
 {const g=k.group(A,0,0,0);if(!ex&&D.n==8){ink(g,rr(-30.7,3.8,246,.35,.1),'#262e3d',.05);ink(g,rr(-30.7,-3.8,246,.35,.1),'#262e3d',.05)}const w=D.n*15.2+1.2,cx=X((D.n-1)/2);ink(g,rr(cx,0,w,7,.2),'#8f97aa',.05);ink(g,rr(cx,0,w-.5,6.5,.2),'#1a1f38',.07);D.t.forEach((r,j)=>r.forEach((t,i)=>tx(g,t,X(i),1.6-j*3.1,2.1,{z:.09,sx:t.length>5?1.02:1.12})));part('strip',g,8)}
 if(!ex){/* volume knob */const g=k.group(A,0,0,0),o=k.group(g,m(129.8),m(.1),0);o.add(turn([[8.8,-1],[8.8,1.2],[7.8,2.4],[7,13.4],[6.6,14],[0,14]],blk({roughness:.5}),48));for(let i=0;i<18;i++){const a=i/18*6.283,r=box(.6,.8,9,blk({roughness:.55}));r.rotation.z=a;at(o,r,7.5*Math.cos(a),7.5*Math.sin(a),7.4)}at(o,turn([[5.7,0],[5.7,.4],[5.4,.7],[0,.7]],mat('#e6e7e4',{roughness:.5}),44),0,0,14);line(o,0,1,0,5,.7,'#15171a',14.8);part('vol',g,4,[0,0,1],{turn:1});
  [['mic1','Mic',175.2,12.8,'mic'],['spk','Speaker',195.8,12.8,'spk'],['pm','Panel Mic',175.2,0,'pm'],['lc','Listen/Call',195.8,0,'lc'],['fa','\u2191\u2191 A',175.2,-12.6,'a'],['fb','\u2193\u2193 B',195.8,-12.6,'b']].forEach(([i,t,x,y,s])=>{const q=k.group(A,0,0,0),o=cap(q,x,y,15.3,6.4);lamp(o,z=>['Y',z[s]??(s=='mic'||s=='spk'||s=='pm'?2:1)]);tx(q,t,x,y,2.4,{color:'#1c2230',z:2.78,sx:t.length>9?.84:1});part(i,q,4,[0,0,1],{press:.03})})}
 /* rear */
 const B=k.group(A,0,0,-m(DP));B.rotation.y=Math.PI;const PL=[-101.5,167,101.2,167.2];
 if(ex){at(B,k.ext(shp(rr(0,0,435,H-1,1.5)),m(3),P(),m(.6)),0,0,-3);return}
 at(B,k.ext(shp(rr(0,0,435,H-1,1.5),[rr(-101.5,-.2,167.4,25.6,.4),rr(101.2,-.2,167.6,25.6,.4),circ(0,0,5.7,40),rr(-211,0,10.6,13.4,.3),rr(211,0,10.6,13.4,.3)]),m(4),P(),m(.5)),0,0,-4);
 for(const s of [-1,1])at(B,box(167.6,25.8,1,mat('#c9ccd0',{metalness:.55,roughness:.45})),s*101.3,-.2,-2.6);
 at(B,k.cyl(m(6),m(.4),flat('#050607')),0,0,-3.6);for(const s of [-1,1])at(B,box(10.8,13.6,.4,flat('#050607')),s*211,0,-3.6);
 for(const x of [-190,-12.6,12.7,190.3])L.cs(B,x,0,0,3,steel('#cfcac0'));
 const Q=k.group(B,0,0,m(-2.05)),R=(t,x,y,h=2.2,o={})=>tx(Q,t,x,y,h,{color:'#17191d',...o}),add=(i,o,x,y,z=4,g=k.group(Q,0,0,0))=>{at(g,o,x,y,0);part(i,g,z,[0,0,1]);return g};
 R('DC',-158.8,2.4,2.5);R('POWER',-158.8,-1.2,2.5);
 {const g=new T.Group;g.add(turn([[9.5,0],[9.5,2.4],[8.9,3],[7.4,3],[7,2.6],[6.8,.6],[0,.6]],nk(),56));at(g,k.cyl(m(6.8),m(.1),flat('#08090a')),0,0,.62);at(g,box(2,1.2,2,nk()),0,6.6,1.4);for(const [x,y] of [[-3.3,2.7],[3.3,2.7],[-3.9,-1.9],[3.9,-1.9],[0,-4.4]])at(g,k.cyl(m(.75),m(1.6),steel('#d9c48e'),{seg:14}),x,y,1.4);add('dc',g,-139.4,1.5,4)}
 ['Clear-Com Intercom Sys.','Emeryville, CA','Made In U.S.A.'].forEach((t,i)=>R(t,[-110.4,-117.4,-117.6][i],4-i*4.1,2.4));ink(Q,rr(-72.6,.4,32,15,1.6),'#e9ebec',.07);R('Serial number',-72.6,.4,2.5,{z:.1,color:'#444'});
 R('EXPANSION',-41.6,6.3,2.5);R('J3',-147.9,-9,2);R('J2',-24.7,-9,2);add('exp',(()=>{const g=L.dsub(16.9,9,0);return g})(),-40.7,-3.4,4);
 R('TO MATRIX',32.4,8.4,2.5);R('J1',22,-9.4,2);add('mtx',L.rj(0,{w:16.6,h:14.4}),33.1,-1.6,4);
 R('LEVEL',73.3,8,2.5);R('HEADSET MIC',126.8,8,2.5);R('PANEL MIC',165,8,2.5);for(const x of [104.7,151.4])line(Q,x,9.9,x,-9.6,.5,'#17191d',.08);
 [['mu','MUTE',60.9],['pg','PAGE',86.4],['st','SIDETONE',114.1],['hg','GAIN',139.5],['pn','GAIN',164.8]].forEach(([i,t,x])=>{const g=new T.Group;g.add(turn([[3.4,0],[3.4,3.6],[3,4],[1.9,4],[1.7,3.4],[0,3.4]],blk({roughness:.6}),32));at(g,k.cyl(m(1.7),m(.05),flat('#050505')),0,0,3.45);add(i,g,x,.1,3);R(t,x,-8.4,2.5)});
}
