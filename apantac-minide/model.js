/* Apantac Crescent MiniDE-4, in mm. Front after figure 4-1 and the photo of Techtel, back after the marked photo at Markertek. Width 215 mm: the photos are 4.9 times as wide as high. */
function MiniDEModel(k){
 const s=.065,P=AJAParts(k,s),A=ApantacParts(k,P),{u,put,rb,cy,bx,rg,flat,NI,NI2,HOLE}=P,T=k.T,G=A.G,z=v=>({zoom:u(v)}),W=215,H=44,D=125,AL=P.paint('#a3a7aa',.5),AL2=P.paint('#96999d',.5);
 const root=k.group(null,0,u(-22),0),part=(i,g,o,x,y,Z,o2)=>{k.part(i,o,o2);put(g,o,x,y,Z);return o};
 {const g=G();put(g,rb(W-1.4,H-1.4,D-4,.7,AL2,.2),0,H/2,-D/2);put(g,rb(W,1.2,D-2,.4,AL,.1),0,H-.6,-D/2);k.part('case',g,z(330));root.add(g);const f=rb(W,H,2.4,1.2,AL,.35);put(root,f,0,H/2,D/2-2.4);g.add(f)}
 /* front */
 const f=G(),B='#1f2ea0',K='#2b2d2f';put(root,f,0,0,D/2+.05);const pr=(g,t,h,x,y,c=K,w=600)=>put(g,P.text(t,h,{color:c,w}),x,y,.1);
 const led=()=>{const g=G();g.add(flat(cy(1.75,.7,P.ink('#6f7273'),{seg:28,top:1.3})));put(g,rg(2.2,1.75,.25,P.PLB),0,0,0);return g},knob=()=>{const g=G();g.add(rg(2.7,2.1,.2,NI2));g.add(cy(2.1,1.2,P.PLB,{seg:32,top:1.9}));return g};
 [['ps1',-70.3,'PS1'],['ps2',-58.5,'PS2'],['s1',-20.2,'1.1'],['s2',-8.3,'1.2'],['s3',3.7,'1.3'],['s4',15.4,'1.4']].forEach(([i,x,t])=>{part(i,f,led(),x,38.5,0,z(80));pr(f,t,2,x,31.7)});
 [['page',-53.7,'PAGE'],['b1',-29.1,'1'],['b2',-14.2,'2'],['b3',.6,'3'],['b4',15.4,'4']].forEach(([i,x,t])=>{part(i,f,knob(),x,9,0,z(80));pr(f,t,2.1,x,3.4)});
 part('fan',f,A.fan(18.9,{cut:17.7}),56.6,21.5,0,z(110));pr(f,'CRESCENT',3.5,89.8,37.3,K,700);pr(f,'MiniDE',3.8,95.2,4.6,B,700);pr(f,'APANTAC',3,-90.6,4.2,B,700);
 /* back */
 const b=G();b.rotation.y=Math.PI;put(root,b,0,0,-D/2-1.95);const wh=y=>y,L='#3a3d40';
 [['ip',-89,33.8,'IP'],['gpi',-41.4,34.4,'GPI'],['rs',-14.4,33.3,'RS232'],['out',12.2,33.3,'V OUT']].forEach(([i,x,y,t])=>{part(i,b,i=='ip'?P.rj45(17,14.6):P.rj45(17,14.6,'#8b8d8f','#8b8d8f'),x,y,0,z(90));pr(b,t,2.3,x,22.3,L)});
 {const g=G();g.add(cy(4.5,1,P.PLB,{seg:36}));put(g,cy(2.1,1.4,k.mat('#d9d6cc',{metalness:.3,roughness:.4}),{seg:30}),0,0,.3);put(g,bx(.55,2.4,.05,HOLE),0,0,1.72);part('mode',b,g,-65.3,31.5,0,z(75));pr(b,'MODE',2.3,-65.3,22.3,L)}
 {const g=G();for(const y of[39,33.6,28.2])put(g,flat(rb(14.6,3,.08,1.5,HOLE,0)),0,y-33.6,0);part('vent',b,g,32.5,33.6,0,z(90))}
 part('dc',b,A.dc(4.4),47.7,32,0,z(75));pr(b,'DC 12V',2.3,47.2,22.3,L);
 part('ac',b,A.iec(30.7,24,{d:19.8,up:24-2,r:3.9}),79.6,22.8,0,z(110));pr(b,'90~250 VAC',2.3,79,4,L);
 [-85.6,-45.6,-5.6,34.6].forEach((x,i)=>{part('in'+(i+1),b,A.dvi(),x,12.4,0,z(95));pr(b,'1.'+(i+1),2.3,x+3.4,3.7,L)});
 /* four rows of slots, seen in the photo of the right side */
 {const g=G();g.rotation.y=Math.PI/2;put(root,g,W/2-.6,0,0);const v=G();for(let r=0;r<4;r++)for(let i=0;i<5;i++){const h=flat(rb(1.6,4,.08,.8,HOLE,0));h.rotation.z=-.35;put(v,h,i*4.2-D/2+36-10,37-r*6.2,0)}v.position.x=u(D/2-46);k.part('side',v,z(150));g.add(v)}
 /* mounting plate, after the small photo in the manual */
 for(const q of[-1,1]){const g=G(),m=P.holed(P.rr(42,86,1),[P.rr(4,4,2,-14,34),P.rr(4,4,2,14,34),P.rr(4,4,2,0,0),P.rr(4,4,2,-14,-34),P.rr(4,4,2,14,-34)],1.6,AL2,.1);m.rotation.y=Math.PI/2;g.add(m);const e=P.holed(P.rr(18,42,1),[P.rr(9,5.6,2.8,0,14),P.rr(9,5.6,2.8,0,-14)],1.6,AL2,.1);g.children[0].rotation.x=0;m.rotation.set(0,Math.PI/2,0);m.rotation.order='YXZ';m.rotation.z=Math.PI/2;put(g,e,q*9.5,0,43-1);k.part('ears',g,z(170));put(root,g,q*(W/2+1.2)-(q<0?1.6:0),22,D/2-43);k.extra('ears',g)}
}
