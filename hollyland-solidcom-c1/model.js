/* Solidcom C1. Hub: same housing as the C1 Pro hub (../hollyland-solidcom-c1-pro/model.js), with a 3.5 mm jack. Headsets: ../hollyland-shared/headset.js.
   Charging cases: measured from the drawings on PDF p. 3 of their quick guides. No size is published; the USB-C port of the 4-slot case gives the scale (0.37 mm per pixel). */
function buildC1(k,id){return id=='hub'?hubC1(k,{jack:1}):id=='case8'||id=='case4'?caseC1(k,id=='case8'):HLHeadset(k,{type:id=='wired'?'wired':'single',pro:false,plate:id=='remote'?'#1f4fc0':'#a3201c'})}
function caseC1(k,big){
 const H=HL(k,1/14),T=k.T,m=H.m,Pi=Math.PI,S=.37,n=big?4:2,W=(big?366:217)*S,D=(big?255:273)*S,root=H.group(null),up=H.group(root);up.rotation.x=-Pi/2;/* z = up, y = to the rear */
 const bd=()=>k.mat('#1a2120',{roughness:.6}),dk=()=>k.mat('#0b0e0e',{roughness:.8}),lt=()=>k.mat('#222a29',{roughness:.6}),ink='#aeb5b4',sw=64.5*S,sh=(big?92:96)*S,pitch=(big?72.6:76)*S,hE=17.6,hM=22.4,c=7,yc=big?65:70.5;
 const O=(e)=>H.ccw([[-W/2+c+e,-D/2+e],[W/2-c-e,-D/2+e],[W/2-e,-D/2+c+e],[W/2-e,D/2-c-e],[W/2-c-e,D/2-e],[-W/2+c+e,D/2-e],[-W/2+e,D/2-c-e],[-W/2+e,-D/2+c+e]]),h=y=>hM-(hM-hE)*Math.abs(y)/(D/2);
 /* floor */
 up.add(H.loft([[1.2,O(1)],[2,O(0)],[6.4,O(.6)]],bd())[0]);
 /* two sloping halves with openings */
 const ang=Math.atan((hM-hE)/(D/2)),slot=(i)=>(i-(n-1)/2)*pitch+(big?0:0);
 for(const s of [1,-1]){const g=H.group(up,0,0,hM);g.rotation.x=-s*ang;const w0=W/2-1.3,l=D/2/Math.cos(ang),inn=n*pitch/2+2.6,q=(x0,x1,y0,y1)=>H.ccw([[x0,s*y0],[x1,s*y0],[x1,s*y1],[x0,s*y1]]);
  const cy=yc*S,holes=[];for(let i=0;i<n;i++)holes.push(H.rr(sw,sh,1.2,slot(i),s*cy));
  g.add(H.plate(H.ccw([[-inn,0],[inn,0],[inn,s*(l-.5)],[-inn,s*(l-.5)]]),13,bd(),.4,holes).translateZ(m(-15.6)));
  /* raised sides */
  for(const e of [-1,1]){const a=H.ccw([[e*inn,0],[e*w0,0],[e*w0,s*(l-c)],[e*(w0-c+2),s*(l-.4)],[e*inn,s*(l-.4)]]),b=H.ccw([[e*(inn+1.6),0],[e*(w0-3),0],[e*(w0-3),s*(l-c-1.5)],[e*(w0-c),s*(l-3)],[e*(inn+1.6),s*(l-3)]]);const p=H.plate(a,14.6,bd(),1.2);p.position.z=m(-14.6);g.add(p);H.put(g,H.plate(b,.5,lt(),.2),0,0,-.1)}
  /* slot insides */
  for(let i=0;i<n;i++){const x=slot(i),f=H.group(g,x,s*cy,-14.8),bat=big?i==n-1:s<0&&false;f.add(H.box(sw+.6,sh+.6,.4,.4,'#060808',.05));f.add(H.put(f,k.box(m(.5),m(sh),m(.2),lt()),-sw*.08,0,.5));
   const cn=H.group(f,0,-s*(sh/2-1.6),0);cn.add(H.box(sw*.72,1.6,8,.3,'#101414',.1));for(let j=0;j<4;j++)H.put(cn,H.box(1.7,.6,6.4,.2,H.gold(),.1),(j-1.5)*3.9,-(-s)*-.0+s*.8,.8);k.part('contacts',cn,{zoom:7,n:[0,1,0]});
   if(bat){const b=H.group(f,0,0,.6);b.add(H.box(sw-.8,sh-.8,13.4,1,'#141616',.5));H.put(b,H.box(sw*.22,sh-1.2,.12,.3,'#24282a',.03),sw*.24*(s>0?-1:1)*-1,0,13.4);const t=H.text('HL-BAT700',1.9,ink);t.rotation.z=-s*Pi/2*-1;H.put(b,t,sw*.24*(s>0?1:-1),s*2,13.55);k.part('battery',b,{zoom:7,n:[0,1,.2]})}
   const li=H.group(g,x,s*(cy+sh/2+1.9),-2.7);li.add(H.box(1.1,2.2,.35,.4,'#e8eceb',.1));k.part('light',li,{zoom:6,n:[0,1,0]});
   const tr=H.plate(H.ccw([[-.9,s*.7],[.9,s*.7],[0,-s*.8]]),.06,ink,.01);H.put(g,tr,x-s*sw*.33,s*(cy-sh/2-1.7),-2.55)}
 }
 H.put(up,H.box(2*(n*pitch/2+2.4),6.6,1,1.2,lt(),.4),0,0,hM-2.9);H.put(up,H.box(big?50:26,5,.5,1,bd(),.2),0,0,hM-2);
 /* right: power. left: logo plate */
 {const R=H.face(root,'rear',W/2-.4,m(0)?0:0,0),g=H.group(R,0,big?11:9);if(big){g.add(H.box(11,14,1,2,lt(),.3));H.put(g,H.dcl(4.2,4.4),0,0,.8);k.part('dcin',g,{zoom:6,n:[0,0,1]})}else{g.add(H.box(16,12,.8,2,lt(),.3));H.put(g,H.box(11,5.4,.1,2,'#050606',.03),0,0,.8);H.put(g,H.usbc(9,3.4),0,0,.85);k.part('usbc',g,{zoom:6,n:[0,0,1]})}
  const L=H.face(root,'front',-W/2+.4,0,0);H.put(L,H.box(13,14,.9,2,lt(),.3),0,11,0)}
 /* underside */
 {const B=H.face(root,'bottom',0,1.2,0);for(const s of [-1,1])H.group(B,0,s*(D/2-8)).add(H.capsule(-W/2+9,0,W/2-9,0,2.6,1.1,'#0a0b0b'));const l=H.box(big?26:16,big?16:26,.2,.6,'#0d1010',.04);B.add(l)}
 return root}
