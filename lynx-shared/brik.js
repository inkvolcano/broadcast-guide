/* 3D model of any yellobrik, in mm. Every size and place comes from the maker's straight-on pictures; b describes one module:
 top    name of its traced printed top (tops/<top>.js), D = 90 deep (front edge to back edge), W from the top, H = height
 L, R   connectors on the left and right side: [type, control id, x, y, options]. x runs from left to right as you look at that side, y up from the bottom edge
 led    [[control id, x, y, colour, state key]] on the top; dip [[control id, x, y, w, h, n, start, on side, state key]]; rot [[control id, x, y, r, angles, start, state key]]
 mark   [[control id, x, y, w, h]] printed sign on the top that stands for a part no picture shows
 front  {v:[x0,x1] vent field, t: x of the name, box: model, lines:[...]}; vents {L:[[x0,x1,y0,y1]],R:...}; loose: list of extra parts */
function Brik(k,b,o={}){
 const s=.1,P=AJAParts(k,s),{u,put,rb,cy,bx,rg,flat,NI,NI2,HOLE,GOLD}=P,T=k.T,G=()=>new T.Group,z=v=>({zoom:u(v)}),t=b.top?BrikTops[b.top]:0,W=b.W||t.W,D=b.D||t.H,H=b.H||21,YL=P.paint('#e8a600',.62),YD=P.paint('#c98d00',.7);
 const root=k.group(null,u(b.x||0),u(b.y==null?-H/2:b.y),u(b.z||0)),E=b.pre||'',id=i=>(b.same&&/^(label|front|back|case|tie)$/.test(i)?'':E)+i;
 const part=(i,g,ob,x,y,Z,o2)=>{k.part(id(i),ob,o2);put(g,ob,x,y,Z);return ob};
 // case: lid with two long sides, the two short panels sit 1 mm inside
 {const g=G();put(g,bx(W,1,D,YL),0,H-.5,0);for(const q of[-1,1])put(g,bx(W,H-1,1,YL),0,(H-1)/2,q*(D/2-.5));put(g,bx(W-1,1,D-2.2,YD),0,1.2,0);
  k.part(id('case'),g,z(Math.max(W,D)*2));root.add(g)}
 const top=G();top.rotation.x=-Math.PI/2;put(root,top,0,H,0);
 // moving parts on the top follow the practice copy
 const live=[];
 if(t){const f=k.screen(u(W),u(D),b.px||2048,(x,w,h,st)=>{BrikDraw(x,w,t);if(b.over)b.over(x,w/W,st);for(const l of live)l(st||{})});const g=G();g.add(f);k.part(id('label'),g,{...z(170),az:0});put(top,g,0,0,.06)}
 const X=v=>v-W/2,Y=v=>D/2-v,led=(c,r=1.35)=>{const g=G(),m=P.ink(c),d=flat(cy(r,.5,m,{seg:26,top:r*.75}));g.add(d);put(g,rg(r+.45,r,.35,HOLE),0,0,-.05);g.userData.m=m;return g},col=(m,c)=>{m.color.set(c);m.color.convertSRGBToLinear()},C=Brik.C;
 for(const[i,x,y,c,key,on]of b.led||[]){const g=led(C[c]);part(i,top,g,X(x),Y(y),.05,z(60));live.push(st=>{const v=st[key||i];if(v!=null&&C[v])col(g.userData.m,C[v])})}
 for(const[i,x,y,w,h,n,start,side,key]of b.dip||[]){const g=G(),hz=w>h,L=hz?w:h,q=hz?h:w,RD=P.paint('#8e0f1a',.6);put(g,bx(w,h,.7,RD),0,0,.1);const sl=[];const pit=2.54;for(let a=0;a<n;a++){const v=(a-(n-1)/2)*pit,m=G();put(m,bx(1.5,1.5,1,P.WHT),0,0,.55);const r=bx(hz?1.6:q*.52,hz?q*.52:1.6,.12,HOLE);put(g,r,hz?v:0,hz?0:-v,.46);put(g,m,0,0,0);sl.push([m,v])}
  // side: where the lever is when the switch is on: l, r, u or d
  const set=s0=>sl.forEach(([m,v],a)=>{const on=s0[a]=='1',d=(side=='l'||side=='d'?-1:1)*(on?1:-1)*q*.13;m.position.set(u(hz?v:d),u(hz?d:-v),0)});set(start);part(i,top,g,X(x),Y(y),.02,z(60));live.push(st=>{const v=st[key||i];if(v!=null)set(v)})}
 for(const[i,x,y,r,ang,start,key,o={}]of b.rot||[]){const g=G(),RD=P.paint(o.c||'#8c1019',.5),K=G();put(g,rg(r+.5,r-.1,.2,HOLE),0,0,0);K.add(cy(r,1,RD,{seg:48}));if(o.slot){put(K,bx(r*.42,r*1.5,.08,P.paint('#1b1c1e',.7)),0,0,1);put(K,P.pl([[-r*.16,r*.95],[r*.16,r*.95],[r*.16,r*.8],[-r*.16,r*.8]],1.12,P.paint('#f2f2f2',.5)),0,0,0)}else put(K,P.pl([[-1.1*(o.c?r/4.9:1),-r*.86],[1.1*(o.c?r/4.9:1),-r*.86],[1.1*(o.c?r/4.9:1),r*.45],[1.7*(o.c?r/4.9:1),r*.45],[0,r*.93],[-1.7*(o.c?r/4.9:1),r*.45],[-1.1*(o.c?r/4.9:1),r*.45]],1.1,P.paint(o.c?'#1b1c1e':'#5c0a11',.6)),0,0,.6);g.add(K);const set=n=>{K.rotation.z=-(ang[n]||0)*Math.PI/180};set(start||0);part(i,top,g,X(x),Y(y),.02,z(65));live.push(st=>{const v=st[key||i];if(v!=null)set(v)})}
 for(const[i,x,y,r]of b.trim||[]){const g=G();g.add(cy(r,.3,P.dk('#1b1c1e',.5)));put(g,rg(r+.4,r,.35,HOLE),0,0,0);const c=bx(r*1.3,.45,.1,HOLE);put(g,c,0,0,.32);part(i,top,g,X(x),Y(y),.02,z(45))}
 // mark: a printed sign that you can click, for a part that no picture shows: [id, x, y, w, h]
 for(const[i,x,y,w,h]of b.mark||[]){const g=G(),m=P.pl(P.rr(w,h,.6),.05,P.ink('#ffffff'),0);m.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.02;o.material.depthWrite=false}});g.add(m);part(i,top,g,X(x),Y(y),.1,z(50))}
 if(b.tie!==0){const[x,y]=b.tie||[4,83.1],h=G();h.add(cy(1.25,.14,HOLE,{seg:28}));part('tie',top,h,X(x),Y(y),.07,z(60))}
 // connector shapes
 const M=Brik.parts(P,k,led,C),face=(sd,n)=>{const g=G();g.rotation.y=(sd<0?-1:1)*Math.PI/2;put(root,g,sd*(W/2-1.2),0,0);const pn=G();const L=b[n]||[];
   // panel with vent holes, kept clear of the connectors
   put(pn,P.pl(P.rr(D-2.2,H-1.6,.3),1,YL,.05),0,(H-1.6)/2+.4,-1.05);
   const hs=[],hit=(x,y)=>L.some(([ty,,cx,cy0,op={}])=>{const c=M.clear[ty]||[3,3];return op.nv?0:Math.abs(x-cx)<(op.cw||c[0])&&Math.abs(y-cy0+(c[2]||0))<(op.ch||c[1])});
   for(const[x0,x1,y0,y1,px=2.97,py=2.42,off=0]of(b.vents||{})[n]||[]){let r=0;for(let y=y1;y>=y0-.01;y-=py,r++)for(let x=x0+((r+off)%2?px/2:0);x<=x1+.01;x+=px)if(!hit(x,y))hs.push([x-D/2,y])}
   if(hs.length){const m=P.holes(hs,b.vr||1);m.position.z=u(.04);pn.add(m)}
   k.part(id('case'),pn,z(190));g.add(pn);
   for(const[ty,i,x,y,op={}]of L){const ob=M[ty](op);if(op.rot)ob.rotation.z=op.rot*Math.PI/180;
    if(ty=='led'||ty=='slot')live.push(st=>{const v=st[op.key||i];if(v!=null&&C[v])col(ob.userData.m,C[v])});
    part(i,g,ob,x-D/2,y,.05,z(op.z||M.zoom[ty]||75))}
   return g};
 const fl=face(-1,'L'),fr=face(1,'R');
 // B: connectors in the back long side, x from the left end of the module
 if(b.B){const g=G();g.rotation.y=Math.PI;put(root,g,0,0,-(D/2+.03));for(const[ty,i,x,y,op={}]of b.B)part(i,g,M[ty](op),W/2-x,y,.03,z(op.z||M.zoom[ty]||75))}
 // F: connectors on the front long side, x from the left
 if(b.F){const g=G();put(root,g,0,0,D/2+.06);for(const[ty,i,x,y,op={}]of b.F)part(i,g,M[ty](op),x-W/2,y,.05,z(op.z||M.zoom[ty]||75))}
 // front edge: name, model and vent holes
 for(const[f,bk]of[[b.front||{},0],...(b.back?[[b.back,1]]:[])]){const g=G();put(root,g,0,0,(D/2+.03)*(bk?-1:1));if(bk)g.rotation.y=Math.PI;const S=k.screen(u(W-(f.only?0:.6)),u(H-(f.only?0:.6)),1600,(x,w,h)=>{const q=w/(W-(f.only?0:.6)),B='#2f2d2e';x.fillStyle='#fbd90f';x.fillRect(0,0,w,h);if(f.only){x.fillStyle=B;x.strokeStyle=B;f.only(x,q);return}const F=(s0,X0,Y0,H0,o={})=>{x.font=`${o.i?'italic ':''}${o.w||700} ${H0*q}px Arial,Helvetica,sans-serif`;x.fillStyle=B;x.textAlign=o.a||'left';x.textBaseline='alphabetic';x.fillText(s0,X0*q,(H-Y0)*q,o.m?o.m*q:undefined)};
   const tw=f.tw||22,tx=f.t==null?W-tw-2:f.t,ty=f.ty||H-7.6,bh=f.bh||3.6;BrikWord(x,'y',tx*q,(H-ty-tw*.159)*q,tw*q,tw*.205*q,0);x.strokeStyle=B;x.lineWidth=.35*q;const bw=f.bw||tw*.62,bx0=f.bx==null?tx+tw-bw:f.bx,by=f.by||ty-tw*.1-bh-1.2;x.strokeRect(bx0*q,(H-by-bh)*q,bw*q,bh*q);x.font=`700 ${bh*.78*q}px Arial,Helvetica,sans-serif`;x.fillStyle=B;x.textAlign='center';x.textBaseline='alphabetic';x.fillText(b.name,(bx0+bw/2)*q,(H-by-bh*.22)*q,bw*.92*q);
   (f.lines||[]).forEach(a=>F(...a));if(f.bg)f.bg(x,q,H)});const gg=G();gg.add(S);k.part(id(bk?'back':'front'),gg,z(bk?10:170));put(g,gg,0,H/2,0);
  const hs=[];for(const[x0,x1,y0,y1,px=2.97,py=2.42]of f.v||[]){let r=0;for(let y=y1;y>=y0-.01;y-=py,r++)for(let x=x0+(r%2?px/2:0);x<=x1+.01;x+=px)hs.push([x-W/2,y])}if(hs.length){const m=P.holes(hs,b.vr||1);m.position.z=u(.05);const h=G();h.add(m);k.part(id(bk?'back':'front'),h,z(bk?10:170));g.add(h)}
  for(const[i,x,y,w,h]of f.mark||[]){const c=G(),m=P.pl(P.rr(w,h,.4),.05,P.ink('#ffffff'),0);m.traverse(o=>{if(o.material){o.material=o.material.clone();o.material.transparent=true;o.material.opacity=.02;o.material.depthWrite=false}});c.add(m);k.part(id(i),c,z(60));put(g,c,x-W/2,y,.08)}
  for(const[x,y]of f.h||[]){const c=P.G?P.G():G();c.add(rg(2.3,1.45,.12,YL));put(c,cy(1.45,.08,HOLE),0,0,.02);k.part(id(bk?'back':'front'),c,z(bk?10:120));put(g,c,x-W/2,y,0)}
  for(const[x,y]of f.s||[]){const c=P.screw(1.6,.7,'#3a3b3d');k.part(id(bk?'back':'front'),c,z(bk?10:120));put(g,c,x-W/2,y,0)}}
 return {P,root,top,fl,fr,M,part,X,Y,W,D,H,live,led,col,C,u,put,G};
}
Brik.C={g:'#35d05a',y:'#ffd21a',r:'#ff3a2c',o:'#33363a',b:'#3f8cff',w:'#f4f6f8'};
Brik.parts=(P,k,led,C)=>{const{put,rb,cy,bx,rg,NI,NI2,HOLE,GOLD,PLB,BLK}=P,T=k.T,G=()=>new T.Group,BL=k.mat('#2f6fd0',{roughness:.45,metalness:.1});
 const S={
 bnc:o=>P.bnc(o.L||17),
 usb:()=>{const g=G(),q=[[-3.4,1.5],[-3.4,-.2],[-2.6,-1.5],[2.6,-1.5],[3.4,-.2],[3.4,1.5]].map(([x,y])=>[x,y]),i=q.map(([x,y])=>[x*.88,y*.76]);put(g,bx(7.4,4,.1,HOLE),0,0,-.02);g.add(P.holed(q,[i],.5,NI,.04));put(g,bx(4.4,1.1,.6,PLB),0,.25,.05);for(let n=0;n<5;n++)put(g,bx(.3,.08,.5,GOLD),-1.6+n*.8,-.35,.1);return g},
 micro:()=>{const g=G();put(g,bx(8.4,4.4,.1,HOLE),0,0,-.02);g.add(P.holed(P.rr(7.4,3.2,.8),[P.rr(6.4,2.2,.5)],.6,NI,.05));put(g,bx(3.6,.8,.5,PLB),0,-.1,.05);return g},
 usbc:()=>{const g=G();put(g,P.pl(P.rr(10.2,4.4,1.2),.1,HOLE),0,0,-.04);g.add(P.holed(P.rr(8.9,3.2,1.55),[P.rr(8.3,2.6,1.25)],.6,NI,.05));put(g,bx(6.6,.7,.5,PLB),0,0,.05);return g},
 dc:o=>{const g=G();g.add(rg(4.6,3.05,.25,PLB));put(g,cy(3.1,.1,HOLE),0,0,.02);put(g,cy(1,1.1,NI,{seg:18,top:.85}),0,0,.05);return g},
 knob:()=>{const g=G();const n=18,p=[];for(let i=0;i<n*2;i++){const a=i*Math.PI/n,r=i%2?5.95:5.6;p.push([Math.cos(a)*r,Math.sin(a)*r])}g.add(P.pl(p,1.6,BLK,.1));put(g,cy(5.7,13,BLK,{seg:44,top:4.9}),0,0,1.6);put(g,cy(4.6,.15,PLB,{seg:44}),0,0,14.6);return g},
 rj45:o=>{const g=G(),r=o.up?1:-1,op=[[-5.9,-4],[5.9,-4],[5.9,3.2],[3.3,3.2],[3.3,4.6],[-3.3,4.6],[-3.3,3.2],[-5.9,3.2]];const h=G();h.add(P.holed(P.rr(12.8,9.8,.3),[P.rr(11.7,7.2,.2)],.4,NI,.05));put(h,bx(11.7,7.2,.1,HOLE),0,-.2,.03);put(h,bx(6.6,2.6,.1,HOLE),0,5.6,.04);put(h,bx(6.9,1,.45,NI2),0,4.7,.1);for(let i=0;i<8;i++)put(h,bx(.45,1.6,.35,GOLD),-3.57+i*1.02,-3.2,.15);h.rotation.z=r<0?Math.PI:0;g.add(h);return g},
 // SFP slot with a module: two LC openings and the blue wire latch
 sfp:o=>{const g=G(),f=o.down?-1:1,h=G();put(h,bx(16,11.5,.1,HOLE),0,-1,-.02);put(h,P.holed(P.rr(14.6,10,.3),[P.rr(13.8,9.2,.2)],1,NI2,.05),0,0,0);if(!o.empty){const m=G();put(m,rb(13.6,8.7,11,.4,NI,.1),0,0,0);const n=o.rj?0:o.lc||2;if(o.rj){put(m,bx(11.7,7.2,.1,HOLE),0,-.2,11.02);for(let i=0;i<8;i++)put(m,bx(.45,1.6,.35,GOLD),-3.57+i*1.02,-3,11.1)}if(o.side)put(m,bx(5.6,7.4,.5,k.mat('#a9adb1',{metalness:.6,roughness:.5})),-3.15*o.side,-.1,11);for(let i=0;i<n;i++){const x=o.side?3.15*o.side:n==1?0:(i?3.15:-3.15);put(m,bx(5.6,6.6,.1,HOLE),x,-.3,11.02);put(m,P.holed(P.rr(6,7,.2),[P.rr(5.2,6.2,.15)],.5,PLB,.05),x,-.3,11);put(m,rg(1.5,.65,.9,k.mat('#d9dde0',{roughness:.5})),x,-.6,11.05)}
   for(const q of[-1,1]){put(m,bx(.5,.5,12,NI),q*7.3,4.2,0);put(m,bx(.5,8,.5,NI),q*7.3,.4,11.6)}put(m,rb(11.6,1.1,1.1,.3,BL,.1),0,5.3,11.2);put(m,bx(14.6,.5,.5,NI),0,-3.6,11.6);put(h,m,0,0,.6)}h.rotation.z=f<0?Math.PI:0;g.add(h);return g},
 plug:o=>{const g=G();put(g,rb(13.2,7.8,5,.6,BLK,.3),0,0,0);put(g,rb(9,6,9,.5,BLK,.3),0,0,5);return g},
 hdmi:()=>P.hdmi(),
 // print: a printed plate drawn by o.draw(canvas, pixels per mm, w, h); keys: a keyhole slot; stud: threaded stud; loop: small loop for the tie-wrap
 print:o=>{const g=G(),S=k.screen(P.u(o.w),P.u(o.h),o.px||1024,(x,w,h)=>{x.fillStyle=o.bg||'#fbd90f';x.fillRect(0,0,w,h);x.fillStyle=x.strokeStyle='#2f2d2e';o.draw(x,w/o.w,o.w,o.h)});g.add(S);return g},
 keys:o=>{const g=G();put(g,P.pl(P.rr(o.w,o.h,o.h/2-.01),.1,HOLE),0,0,0);for(const x of o.c)put(g,cy(o.r,.1,HOLE,{seg:34}),x,0,.02);return g},
 stud:()=>{const g=G();g.add(rg(2.8,1.6,2.2,P.paint('#e8a600',.6)));put(g,rg(1.75,1.3,2.3,NI),0,0,0);put(g,cy(1.3,.1,HOLE),0,0,.05);return g},
 // lcf: blue plate with two screws around a row of LC openings; key: keyhole, d = direction of the slot; pin: round stud on a side
 lcf:o=>{const g=G(),c=P.paint('#1c5fd0',.5),w=o.w||38;put(g,P.pl(P.rr(w,o.h||9.8,.6),1.6,c,.1),0,0,0);if(!o.bare)for(const q of[-1,1])put(g,P.screw(1.5,.6,'#b9bcbe'),q*(o.sx||w/2-2.6),0,o.sx?0:1.6);return g},
 key:o=>{const g=G();g.add(cy(3.4,.1,HOLE,{seg:34}));put(g,bx(o.L||8.5,4,.1,HOLE),(o.d||1)*(o.L||8.5)/2,0,.05);return g},
 pin:()=>{const g=G();g.add(cy(1.6,2,NI));put(g,cy(2.75,1,NI),0,0,1.7);return g},
 loop:o=>{const g=G(),Y=P.paint('#e8a600',.62),w=o.w||5.1;put(g,bx(w,.6,3,Y),0,.85,1.4);put(g,bx(w,.6,3,Y),0,-.85,1.4);for(const q of[-1,1])put(g,bx(.01,.01,.01,Y),q,0,0);put(g,bx(w,2.3,.6,Y),0,0,3);put(g,bx(w*.98,1.1,.1,HOLE),0,0,.02);return g},
 jack:o=>{const g=G(),r=o.r||4.6;g.add(rg(r,r-1.6,o.h||1.2,BLK));put(g,rg(r-1.4,1.85,.6,PLB),0,0,0);put(g,cy(1.85,.1,HOLE),0,0,.02);return g},
 rca:o=>P.rca(o.c||'#e9e4d0'),
 db25:()=>{const g=G(),W0=k.mat('#d9dadb',{metalness:.6,roughness:.4}),pt=(w,h,s0,r)=>{const a=w/2,b=h/2;return[[-a+s0+r,-b],[a-s0-r,-b],[a-s0,-b+r],[a,b-r],[a-r,b],[-a+r,b],[-a,b-r],[-a+s0,-b+r]]};g.add(P.holed(pt(39.6,9.4,1.8,1.6),[pt(38,7.8,1.6,1.2)],5,NI,.2));put(g,P.pl(pt(37.8,7.6,1.6,1.2),4.4,W0,.1));for(let r=0;r<2;r++)for(let i=0;i<(r?12:13);i++){const x=(r?-15.2:-16.6)+i*2.77,y=r?-1.42:1.42;put(g,rg(.95,.5,.25,NI2),x,y,4.4);put(g,cy(.5,.1,GOLD),x,y,4.42)}for(const q of[-1,1]){put(g,cy(2.75,4.6,NI,{seg:6}),q*23.6,0,0);put(g,cy(1.35,.1,HOLE),q*23.6,0,4.62)}return g},
 usba:()=>P.usba(1),
 // usb2: upright USB A socket with a white tongue
 usb2:()=>{const g=G();put(g,bx(5.2,12.2,.1,HOLE),0,0,-.02);g.add(P.holed(P.rr(4.9,11.9,.7),[P.rr(4.2,11.2,.4)],.45,P.paint('#55595d',.45),.05));put(g,bx(1.2,9.3,.5,P.WHT),-1.05,0,.03);return g},
 hole:o=>{const g=G();g.add(cy(o.r||.85,.12,HOLE,{seg:22}));return g},
 btn:o=>{const g=G();g.add(rg(2.4,1.95,.4,HOLE));put(g,cy(1.9,1.2,BLK,{seg:30}),0,0,0);return g},
 slot:o=>{const g=G(),m=P.ink(C[o.c||'o']);put(g,bx(2.6,1.5,.1,HOLE),0,0,0);put(g,bx(1.9,.9,.25,m),0,0,.05);g.userData.m=m;return g},
 led:o=>led(C[o.c||'g'],o.r||.95),
 screw:o=>P.screw(o.r||1.7,.8,'#b9bcbe'),
 // rubber ring for the power cable
 grom:()=>{const g=G();const m=k.mesh(new T.TorusGeometry(P.u(3.9),P.u(1.15),14,44),P.paint('#e0a300',.6));put(g,m,0,0,.4);put(g,cy(3,.1,HOLE),0,0,.02);return g},
 // fiber adapters
 txt:o=>{const g=G(),w=o.w||6,h=(o.h||1.9)*1.5,S=k.screen(P.u(w),P.u(h),256,(x,W0,H0)=>{const q=W0/w;x.fillStyle='#fbd90f';x.fillRect(0,0,W0,H0);x.fillStyle='#2f2d2e';x.font=`700 ${(o.h||1.9)*1.35*q}px Arial,Helvetica,sans-serif`;x.textAlign='left';x.textBaseline='middle';x.fillText(o.t,.2*q,H0*.54,(w-.4)*q)});S.position.x=P.u(w/2);g.add(S);return g},
 lc:o=>{const g=G(),c=P.paint(o.c||'#1c5fd0',.5);const n=o.n||2;put(g,P.holed(P.rr(n*6.4+.4,9.4,.5),[...Array(n)].map((_,i)=>P.rr(5,7.6,.2).map(([a,b])=>[a+(i-(n-1)/2)*6.4,b])),o.L||6,c,.2));for(let i=0;i<n;i++){const x=(i-(n-1)/2)*6.4;put(g,bx(5,7.6,.1,HOLE),x,0,.3);put(g,rg(1.5,.65,3,k.mat('#e4e7ea',{roughness:.5})),x,-.5,.3)}return g},
 };
 S.clear={bnc:[8.3,8.3],usb:[5.2,3.4],usbc:[3.4,6],micro:[5.6,3.6],dc:[6,6],knob:[7.6,7.6],rj45:[8,8],sfp:[9.8,8.2],hdmi:[10.4,5.6],jack:[6.4,6.4],db25:[27.5,7.4],usba:[9,5],usb2:[4,7.4],hole:[2.2,2.2],btn:[3.6,3.6],led:[2.2,2.2],slot:[2.2,2.2],screw:[3,3],grom:[6.6,6.6],lc:[9,7],rca:[7,7],print:[0,0],keys:[0,0],stud:[3,3],loop:[3,2],lcf:[0,0],key:[5,4],pin:[3,3]};
 S.zoom={usb2:60,usb:55,usbc:55,micro:55,dc:65,hole:45,led:50,slot:50,jack:60,hdmi:65,db25:100,sfp:80,rj45:75,txt:50,print:110,keys:90,stud:50,loop:50};return S};
