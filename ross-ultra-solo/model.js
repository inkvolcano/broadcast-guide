/* Ross Carbonite Ultra Solo 3D models: CU-SOLO (panel and switcher in one) and CUF-112 (rack frame). Inches; 1 inch = US_S units.
   Top: layout.js. Back, front, side and air holes: measured from the vector drawings in the Hardware QuickStart (4844DR-200-05).
   Sizes: CBSolo_Dims.pdf and the Configuration Guide, page 29. Colours and shapes: the photos on Ross's product page. */
const US_S=.25,US_K=['ME P/P','','MME 1','MME 2','','CNV 1','','CK 1','CK 2'];
/* air holes on the back of the frame, in dots of the drawing */
const US_FH=[[1418,65],[1498,65],[1577,65],[1656,65],[1735,65],[1814,65],[1894,65],[1973,65],[2052,65],[2131,65],[2210,65],[2290,65],[2369,65],[2448,65],[2527,65],[2606,65],[2685,65],[2765,65],[2844,65],[1379,87],[1458,87],[1537,87],[1616,87],[1696,87],[1775,87],[1854,87],[1933,87],[2012,87],[2092,87],[2171,87],[2250,87],[2329,87],[2408,87],[2487,87],[2567,87],[2646,87],[2725,87],[2804,87],[1418,111],[1498,111],[1577,111],[1656,111],[1735,111],[1814,111],[1894,111],[1973,111],[2052,111],[2131,111],[2210,111],[2290,111],[2369,111],[2448,111],[2527,111],[2606,111],[2685,111],[2765,111],[2844,111],[1379,133],[1458,133],[1537,133],[1616,133],[1696,133],[1775,133],[1854,133],[1933,133],[2012,133],[2092,133],[2171,133],[2250,133],[2329,133],[2408,133],[2487,133],[2567,133],[2646,133],[2725,133],[2804,133],[1418,157],[1498,157],[1577,157],[1656,157],[1735,157],[1814,157],[1894,157],[1973,157],[2052,157],[2131,157],[2210,157],[2289,157],[2369,157],[2448,157],[2527,157],[2606,157],[2685,157],[2765,157],[2844,157],[2804,181],[2844,204],[2804,226],[2844,250]];
function usMats(k){const T=k.T,m={},P=(c,o={})=>m[c+JSON.stringify(o)]??=(()=>{const q=new T.MeshPhongMaterial({color:c,specular:0,shininess:1,...o});q.color.convertSRGBToLinear();return q})();
 return {P,MET:k.mat('#969ca0',{metalness:.85,roughness:.25}),BLK:P('#0b0c0d'),BODY:P('#1b1c1e'),GOLD:k.mat('#cfa24e',{metalness:.65,roughness:.35}),SILV:k.mat('#b9bec1',{metalness:.7,roughness:.3})}}
/* many equal shapes in one mesh */
const usMany=(k,geo,pos,m)=>{const T=k.T,q=new T.InstancedMesh(geo,m,pos.length),M=new T.Matrix4;pos.forEach((p,i)=>q.setMatrixAt(i,M.makeTranslation(p[0],p[1],p[2]||0)));q.receiveShadow=true;return q};
const usHex=(k,r,turn)=>{const g=new k.T.CylinderGeometry(r,r,.012,6);g.rotateX(Math.PI/2);if(turn)g.rotateZ(Math.PI/2);return g};

/* ---- connectors that both models have. u from the left of the back view, v up from the lower edge ---- */
function usPorts(k,g,X){
 const T=k.T,{P,MET,BLK,GOLD,SILV}=usMats(k),W='#eef0f1',tx=(s,u,v,h=.1)=>k.put(g,k.text(s,{h,color:W}),u,v,.012);
 const Q=(i,o,u,v,x={})=>k.part(i,k.put(g,o,u,v,x.z||0),{az:-.12,el:.12,zoom:3,...x});
 const box=(u0,u1)=>{const w=u1-u0,h=X.boxTop-X.boxBot,q=k.frame(w,h,.006,.022,.05,W);k.put(g,q,(u0+u1)/2,(X.boxTop+X.boxBot)/2,.002)};
 /* power supply inputs */
 X.ps.forEach((u,n)=>{const o=new T.Group,iv='#e9e7de';o.add(k.rbox(.45,.44,.2,.02,iv,.01));k.put(o,k.box(.2,.17,.14,iv),0,.3,.07);for(const x of [-.1,.1])for(const y of [-.1,.1]){k.put(o,k.box(.14,.14,.01,'#0a0b0c'),x,y,.2);k.put(o,k.box(.05,.05,.012,'#d9b45a'),x,y,.203)}Q('r-psu',o,u,X.psv);tx('PS'+(n+1),u-.3,X.psv+.34,.1)});
 /* tally and gpio */
 for(const [i,n,v,dx,dv] of [['r-tally','TALLY',X.dt,-.62,-.29],['r-gpio','GPIO',X.dg,.63,.28]]){const o=k.dsub(1.6,.36,25,{});Q(i,o,X.d,v);tx(n,X.d+dx,v+dv,.11);for(const a of [-.92,.92])k.put(g,k.cyl(.11,.1,MET,{seg:6}),X.d+a,v,0)}
 {const o=new T.Group;o.add(k.box(.38,.27,.04,'#050606'));for(let i=0;i<4;i++)k.put(o,k.box(.055,.1,.05,'#e9ebec'),-.12+i*.08,.03,.04);Q('r-dip',o,X.dip,X.dipv);tx('1 2 3 4',X.dip,X.dipv+.22,.11)}
 {const o=k.rj45();const s=.62/.62;o.scale.set(1.1*s,1.05*s,1);Q('r-net',o,X.net,X.netv);const q=new T.Group;for(const [x,y] of [[0,.08],[-.1,-.08],[.1,-.08]])k.put(q,k.frame(.08,.07,.006,.015,.005,W),x,y,0);k.put(q,k.box(.22,.012,.006,W),0,0,0);k.put(q,k.box(.012,.06,.006,W),0,.03,0);for(const x of [-.1,.1])k.put(q,k.box(.012,.05,.006,W),x,-.025,0);k.put(g,q,X.net,X.netv+.43,.004)}
 const usbA=()=>{const o=new T.Group;o.add(k.frame(.54,.25,.05,.03,.02,MET));o.add(k.box(.48,.19,.02,'#050606'));k.put(o,k.box(.4,.07,.03,'#e8e8e4'),0,.03,.01);return o};
 Q('r-debug',usbA(),X.net,X.dbg);if(X.dbgText)tx('DEBUG',X.net,X.dbg-.23,.1);
 {const o=new T.Group;o.add(k.cyl(.075,.01,'#020203'));k.put(o,k.cyl(.04,.01,'#020203'),0,-.155,0);Q('r-upgd',o,X.up,X.upv,{zoom:2.4});tx('UPGD',X.up,X.upv+.16,.09)}
 {const o=new T.Group;o.add(k.box(.45,.11,.02,'#020203'));k.put(o,k.box(.4,.03,.024,'#4a4e50'),0,.02,0);Q('r-sd',o,X.sd,X.upv,{zoom:2.4});tx('SD',X.sd,X.upv+.16,.09)}
 {const o=new T.Group;o.add(k.rbox(.42,.13,.02,.065,'#020203',.004));k.put(o,k.frame(.4,.115,.03,.02,.055,MET),0,0,0);k.put(o,k.box(.24,.025,.03,'#3a3e40'),0,0,.01);Q('r-webcam',o,X.wc,X.wcv,{zoom:2.4});tx('WEBCAM',X.wc-.03,X.wcv+.17,.09)}
 {const o=new T.Group;o.add(k.rbox(.46,.36,.16,.02,'#0c0d0e',.01));for(let n=0;n<3;n++){k.put(o,k.box(.1,.13,.01,'#1d2022'),-.14+n*.14,.05,.16);k.put(o,k.cyl(.028,.014,'#d9b45a'),-.14+n*.14,.05,.16)}k.put(o,k.box(.3,.05,.05,'#1f2224'),0,-.12,.14);Q('r-aes',o,X.aes,X.aesv,{zoom:2.6});tx('AES',X.aes,X.aesv+.28,.1)}
 /* HD-BNC: a small ring, the barrel with two pins, white insulation and the contact */
 const rot=(q,z)=>{q.rotateX(Math.PI/2);q.translate(0,0,z);return q},cy=(r,l,z,n=24)=>rot(new T.CylinderGeometry(r,r,l,n),z),nut=cy(.155,.06,.03,6),bar=cy(.1,.3,.15),pins=new T.CylinderGeometry(.022,.022,.26,8);pins.rotateZ(Math.PI/2);pins.translate(0,0,.23);const hole=cy(.078,.01,.297),di=cy(.055,.012,.299),pin=cy(.018,.02,.303,12);
 const set=(i,l,m,x)=>{const q=new T.Group;for(const [ge,a] of [[nut,m],[bar,m],[pins,m],[hole,P('#0a0b0c')],[di,P('#e9ebec')],[pin,GOLD]]){const e=usMany(k,ge,l,a);e.castShadow=ge==bar;q.add(e)}g.add(q);const c=l.reduce((s,p)=>[s[0]+p[0]/l.length,s[1]+p[1]/l.length],[0,0]);k.part(i,q,{at:[c[0],c[1],.3],az:-.12,el:.12,zoom:4,...x})},v=X.bv,T2=X.boxTop-.075,T3=v+.215;
 box(...X.ref);set('r-refout',[[X.rf[0],v]],GOLD,{zoom:2.4});set('r-refin',[[X.rf[1],v]],GOLD,{zoom:2.4});tx('REF',(X.ref[0]+X.ref[1])/2,T2,.09);tx('OUT',X.rf[0],T3,.08);tx('IN',X.rf[1],T3,.08);
 box(...X.out);{const l=[0,1,2,3,4].map(i=>[X.o0+i*X.op,v]);set('r-out',l,SILV,{zoom:3.4});/* the photo shows OUT 1 in gold */if(X.g1)set('r-out',[[l[0][0],v,.0015]],GOLD,{zoom:3.4})};tx('OUT',(X.out[0]+X.out[1])/2,T2,.09);for(let i=0;i<5;i++)tx(i+1+'',X.o0+i*X.op,T3,.08);
 box(...X.in);const I=[...Array(12)].map((_,i)=>[X.i0+i*X.ip,v]);set('r-in',I,SILV,{zoom:6});tx('IN',(X.in[0]+X.in[1])/2,T2,.09);I.forEach((p,i)=>tx(i+1+'',p[0],T3,.08));
}
/* rocker switch */
const usRocker=(k,w,h,up)=>{const o=new k.T.Group;o.add(k.rbox(w,h,.06,.02,'#2b2e30',.01));const r=k.put(o,k.rbox(w*.76,h*.78,.1,.02,'#0c0d0e',.02),0,0,.04);if(up)r.rotation.x=-.13;else r.rotation.y=.13;return o};

/* ================= CU-SOLO ================= */
function usSolo(k){
 const T=k.T,D=US_L,W=D.w,L=D.d,{P,MET,BLK,BODY}=usMats(k),F={n:[0,-.55,1],az:0,el:.16},bw=14.64,bh=2.13,b0=.88,PT=.25;
 const R=new T.Group;R.scale.setScalar(US_S);k.scene.add(R);const foot=.09,base=foot+bh+PT,O=k.put(R,new T.Group,-W/2,base,L/2);
 const top=k.put(O,new T.Group,0,0,0);top.rotation.x=-Math.PI/2;const Y=y=>L-y;   /* x right, y away from you, z up */
 {const o=(w,h,r)=>[[-w/2+r,-h/2],[w/2-r,-h/2],[w/2,-h/2+r],[w/2,h/2-r],[w/2-r,h/2],[-w/2+r,h/2],[-w/2,h/2-r],[-w/2,-h/2+r]],g=new T.Group;top.add(g);k.put(g,k.plate(o(W,L,.42),PT,P('#232528'),.05),W/2,L/2,-PT);
  for(const [y,h] of [[2.52,4.05],[7.24,4.64]]){k.put(g,k.plate(o(15.21,h,.12),.03,BLK,.01),8.11,Y(y),0);k.put(g,k.box(15,.05,.01,'#e9ebec'),8.11,Y(y)-h/2+.1,.03);k.put(g,k.box(.05,h-.2,.01,'#e9ebec'),8.11+7.45,Y(y),.03)}
  k.put(g,k.box(.05,4.4,.01,'#e9ebec'),8.51,Y(7.25),.03);k.part('deck',g,{at:[W*.3,L*.62,.05],n:F.n,az:0,el:.16})}
 /* housing: side view from the drawings. Straight at the back, slanting under the front edge */
 const zb=b0,x0=(W-bw)/2,B=k.put(O,new T.Group,0,-PT,-L);   /* here z goes from the back edge of the plate to the front */
 {const g=new T.Group;B.add(g);const pts=[[zb,0],[zb,-bh+.18],[zb+.05,-bh+.05],[zb+.18,-bh],[zb+7.24,-bh],[zb+8.66,-bh+1.17],[zb+8.66,0]].map(p=>[-p[0],p[1]]),q=k.plate(pts,bw,BODY,.02);q.rotation.y=Math.PI/2;k.put(g,q,x0,0,0);
  for(const x of [2.05,14.18])for(const z of [3.16,7.44])k.put(g,k.cyl(.235,.09,'#050606',{}),x,-bh-.0,z).rotation.x=Math.PI/2;
  k.part('body',g,{at:[x0+.6,-1,zb+6.6],n:[-1,0,.4],zoom:9,az:-.5});
  /* right side: air holes and the screws for the brackets */
  const s=k.put(B,new T.Group,x0+bw,-bh,zb);s.rotation.y=Math.PI/2;const H=[[443,[106,133]],[466,[93,119,146]],[489,[80,106,133]],[512,[67,93,119,146]],[535,[54,80,106,133]],[558,[67,93,119,146]],[581,[54,80,106,133]],[604,[67,93,119]],[627,[106]]],pp=[];
  for(const [y,l] of H)for(const x of l)pp.push([-y/92.4,(165-x)/92.4,.012]);const h=new T.Group;h.add(usMany(k,usHex(k,.142),pp,P('#010101')));s.add(h);k.part('vent',h,{at:[-5.75,.7,.03],n:[0,0,1],zoom:4,az:.3});
  for(const [x,y] of [[31,142],[80,638]])k.put(s,k.screw(.1),-y/92.4,(165-x)/92.4,.01)}
 /* back */
 const g=k.put(O,new T.Group,x0+bw,-PT-bh,-L+zb);g.rotation.y=Math.PI;
 {const pp=[];for(let r=0;r<8;r++)for(let i=0;i<15;i++){if(!r&&i>13)continue;pp.push([7.051+.4834*i+(r%2?.2417:0),1.885-.1403*r,.004])}const h=new T.Group;h.add(usMany(k,usHex(k,.124,1),pp,P('#010101')));g.add(h);k.part('r-vent',h,{at:[10.6,1.4,.02],n:[0,0,1],zoom:5})}
 {const o=usRocker(k,.62,.52);k.part('r-power',k.put(g,o,.86,1.349,0),{zoom:3,az:-.12,el:.12});k.put(g,k.text('PWR',{h:.1,color:'#eef0f1'}),.36,1.6,.012);k.put(g,k.text('0',{h:.11,color:'#eef0f1'}),.4,1.35,.012)}
 {const o=new T.Group;o.add(k.frame(.54,.25,.05,.03,.02,MET));o.add(k.box(.48,.19,.02,'#050606'));k.put(o,k.box(.4,.07,.03,'#e8e8e4'),0,.03,.01);k.part('r-usb',k.put(g,o,5.978,1.014,0),{zoom:3,az:-.12,el:.12});const u=new T.Group,Wt='#eef0f1',bar=(x,y,w,a)=>{const m=k.put(u,k.box(w,.016,.006,Wt),x,y,0);m.rotation.z=a||0};bar(0,0,.34);k.put(u,k.cyl(.035,.006,Wt),-.17,0,0);k.put(u,k.cyl(.035,.006,Wt,{seg:3}),.18,0,0);bar(-.05,.035,.09,.9);bar(.02,.07,.09);k.put(u,k.cyl(.025,.006,Wt),.07,.07,0);bar(0,-.035,.09,-.9);bar(.06,-.07,.08);k.put(u,k.box(.045,.045,.006,Wt),.1,-.07,0);k.put(g,u,5.98,1.28,.008)}
 usPorts(k,g,{ps:[.599,1.16],psv:.545,d:2.627,dt:1.332,dg:.595,dip:4.06,dipv:.536,net:4.746,netv:.92,dbg:.478,up:5.325,upv:.377,sd:5.7,wc:6.28,wcv:.42,aes:6.825,aesv:.486,boxTop:.785,boxBot:.184,bv:.36,g1:1,ref:[7.11,7.87],rf:[7.294,7.687],out:[7.9,9.78],o0:8.085,op:.3796,in:[9.81,14.28],i0:9.966,ip:.3748});
 /* ---- buttons: one merged mesh per control ---- */
 const merge=(geo,pos,m)=>{const g=geo.index?geo.toNonIndexed():geo,p=g.attributes.position.array,n=g.attributes.normal.array,v=new Float32Array(p.length*pos.length),q=new Float32Array(v.length);pos.forEach(([x,y,z],j)=>{const o=j*p.length;for(let i=0;i<p.length;i+=3){v[o+i]=p[i]+x;v[o+i+1]=p[i+1]+y;v[o+i+2]=p[i+2]+z}q.set(n,o)});const G=new T.BufferGeometry;G.setAttribute('position',new T.BufferAttribute(v,3));G.setAttribute('normal',new T.BufferAttribute(q,3));const M=k.mesh(G,m);M.receiveShadow=false;return M};
 /* A button cap: rounded square, straight sides, rounded top edge. */
 const key=(w,d,r,b)=>{const N=8,ring=(z,t)=>{const o=[],R=Math.max(.012,r-t),a=w/2-t-R;for(const [sx,sy,q] of [[1,-1,-1],[1,1,0],[-1,1,1],[-1,-1,2]])for(let i=0;i<=N;i++){const u=(q+i/N)*Math.PI/2;o.push([sx*a+R*Math.cos(u),sy*a+R*Math.sin(u),z])}return o},
  A=[ring(0,0),...[0,.25,.5,.75,1].map(t=>ring(d-b+b*Math.sin(t*Math.PI/2),b*(1-Math.cos(t*Math.PI/2))))],v=[],n=A[0].length,m=A[A.length-1];
  for(let j=0;j<A.length-1;j++)for(let i=0;i<n;i++){const e=(i+1)%n;v.push(...A[j][i],...A[j][e],...A[j+1][e],...A[j][i],...A[j+1][e],...A[j+1][i])}
  for(let i=0;i<n;i++)v.push(0,0,d,...m[i],...m[(i+1)%n]);
  const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();return g};
 const geo={},cap=w=>geo[w]??={c:key(w-.06,.15,.06,.045),h:k.rbox(w+.03,w+.03,.03,.08,BLK,.01).geometry},CAP=P('#7fb0d6'),lab=[];
 for(const i in D.b){const by={},all=D.b[i],q=new T.Group;all.forEach(b=>(by[b[2]]??=[]).push(b));
  for(const w in by){const g=cap(+w),p=by[w].map(b=>[b[0],Y(b[1])]);q.add(merge(g.h,p.map(a=>[...a,.012]),BLK));q.add(merge(g.c,p.map(a=>[...a,.035]),CAP))}
  all.forEach((b,n)=>lab.push([b[3]||'',b[0],b[1],b[2],i,n]));const f=all[Math.floor((all.length-1)/2)];top.add(q);k.part(i,q,{...F,at:[f[0],Y(f[1]),.24]})}
 /* ---- display ---- */
 {const [x,y,w,h]=D.menu,q=new T.Group;q.add(k.rbox(w+.06,h+.06,.03,.03,'#050607',.005));k.put(q,k.screen(w-.06,h-.06,Math.round(w*110),(c,a,b)=>{c.fillStyle='#07141c';c.fillRect(0,0,a,b)}),0,0,.034);k.part('menu-disp',k.put(top,q,x,Y(y),.012),F)}
 /* ---- knobs: black with a light grey cap, as in the photos ---- */
 const knob=()=>{const q=new T.Group;q.add(k.cyl(.27,.04,'#0c0d0e'));q.add(k.knob(.23,.56,{n:14,mark:0,m:P('#141618')}));k.put(q,k.cyl(.19,.02,P('#a9aeb1')),0,0,.555);return q};
 D.kn.slice(0,3).forEach(([x,y])=>k.part('menu-knobs',k.put(top,knob(),x,Y(y),.012),{...F,turn:1}));
 {const q=new T.Group;q.add(k.cyl(.52,.03,'#0c0d0e'));const l=new T.LatheGeometry([[0,0],[.48,0],[.48,.07],[.44,.09],[.44,.15],[.4,.17],[.4,.22],[.35,.25],[.35,.3],[.3,.33],[.23,.36],[.21,.8],[.22,.86],[.22,.98],[.19,1.02],[0,1.03]].map(p=>new T.Vector2(...p)),40);l.rotateX(Math.PI/2);k.put(q,k.mesh(l,P('#141618')),0,0,.03);k.part('pos',k.put(top,q,14.25,Y(3.68),.03),{...F,at:[0,0,.9]});k.part('pos-knob',k.put(top,knob(),14.83,Y(2.66),.03),{...F,turn:1})}
 /* ---- fader ---- */
 {const q=new T.Group;q.add(k.box(.28,2.84,.02,'#000000'));const g=new T.LatheGeometry([[0,-.9],[.12,-.9],[.12,-.86],[.2,-.86],[.22,-.8],[.3,0],[.22,.8],[.2,.86],[.12,.86],[.12,.9],[0,.9]].map(p=>new T.Vector2(...p)),36);g.rotateZ(Math.PI/2);const arm=k.box(.16,.1,1.05,MET);arm.rotation.x=.55;k.put(q,arm,0,-.95,.42);k.put(q,k.mesh(g,MET),.02,-1.22,.88);k.part('fader',k.put(top,q,14.35,Y(7.59),.035),{...F,at:[0,-1.2,.9]})}
 /* ---- lights above the key buttons ---- */
 {const q=new T.Group;for(const x of [9.71,10.32,10.92,11.53]){k.put(q,k.cyl(.09,.02,'#050606'),x,0,0);k.put(q,k.cyl(.055,.04,P('#8d9295')),x,0,0)}k.part('onair',k.put(top,q,0,Y(6.1),.03),{...F,at:[10.6,0,0]})}
 /* ---- printed texts ---- */
 for(const [x0,w] of [[0,W/2],[W/2,W/2]]){const px=300,sheet=(z,fn)=>{const c=document.createElement('canvas');c.width=Math.round(w*px);c.height=Math.round(L*px);const d=c.getContext('2d');d.textAlign='center';d.textBaseline='middle';fn(d,x=>(x-x0)*px,y=>y*px,px);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;t.anisotropy=8;const m=new T.Mesh(new T.PlaneGeometry(w,L),new T.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));m.renderOrder=2;m.raycast=()=>{};k.put(top,m,x0+w/2,L/2,z)},
   inn=l=>l[1]>=x0-.6&&l[1]<x0+w+.6,ft=(d,s,wt=700)=>d.font=`${wt} ${s}px "Barlow Semi Condensed",Arial Narrow,Arial,sans-serif`,K='#0b0c0d',Wh='#f4f6f7';
  sheet(.2,(d,X,Yy,p)=>lab.filter(inn).forEach(([l,x,y,sz,i,j])=>{const a=l.split('|'),two=/^b-|^u-mme/.test(i),mw=(sz-.12)*p,u=X(x),v=Yy(y),r=(sz-.12)/2;
   if(i=='menu-mn')return usPat(d,u,v,.36*p,j);const inv=i=='g-store'||i=='g-recall';
   if(inv){d.fillStyle=K;d.fillRect(u-r*p,v-r*p,2*r*p,2*r*p)}
   if(i=='bus-key'){d.fillStyle=K;d.fillRect(u-r*p,v-r*p,2*r*p,r*p);d.fillStyle=Wh;ft(d,.1*p);d.fillText(US_K[j],u,v-r*p/2,mw);d.fillStyle=K;ft(d,(l.length>1?.13:.19)*p);d.fillText(l,u,v+r*p/2,mw);return}
   if(two){d.fillStyle=K;d.fillRect(u-r*p,v,2*r*p,r*p)}if(i=='u-self'||i=='u-auto'){d.fillStyle=K;d.fillRect(u-.12*p,v-.006*p,.24*p,.012*p)}
   const big=/^\d$/.test(l);a.forEach((t,n)=>{ft(d,(big?.32:sz>.55?.145:.12)*p);d.fillStyle=inv||(two&&n)?Wh:K;d.fillText(t,u,v+(a.length>1?(n?.09:-.09)*p:0),mw)})}));
  sheet(.036,(d,X,Yy,p)=>{d.fillStyle='#e8eaeb';D.ln.forEach(([x,y,w])=>d.fillRect(X(x),Yy(y)-.012*p,w*p,.03*p));d.textAlign='left';D.tx.forEach(([x,y,w,h,t])=>{ft(d,h*.86*p,600);const m=d.measureText(t).width;d.save();d.translate(X(x),Yy(y));d.scale(w*p/m,1);d.fillText(t,0,0);d.restore()})})}
 /* ---- rack brackets (option) ---- */
 {const e=new T.Group,ST=P('#73777a');for(const s of [0,1]){const q=k.put(e,new T.Group,s?W:0,0,0);if(s)q.scale.x=-1;const sh=new T.Shape,w=1.24,h=9.52,y0=-(.4+h)+0;sh.moveTo(-w+.1,0);sh.lineTo(1,0);sh.lineTo(1,-h);sh.lineTo(-w+.1,-h);sh.quadraticCurveTo(-w,-h,-w,-h+.1);sh.lineTo(-w,-.1);sh.quadraticCurveTo(-w,0,-w+.1,0);
   for(const y of [.62,3.94,7.25]){const p=new T.Path;p.absarc(-1.03+.13,-y,.12,-Math.PI/2,Math.PI/2,false);p.absarc(-1.03-.13+.06,-y,.12,Math.PI/2,Math.PI*1.5,false);sh.holes.push(p)}k.put(q,k.ext(sh,.06,ST,0),0,L-.4,-PT-.07)}
  top.add(e);k.extra('ears',e);k.part('ears',e,{at:[-.6,L/2,-PT],n:[0,0,1],zoom:12,az:0})}
}
/* Wipe pattern signs with a number, on the ten menu buttons */
function usPat(d,x,y,s,n){const h=s/2,B='#0b0c0d',W='#f7f8f8',r=(a,b,c,e)=>{d.fillStyle=B;d.fillRect(x+a*s-h,y+b*s-h,c*s,e*s)};let t=[x,y],c=W;d.fillStyle=W;d.fillRect(x-h,y-h,s,s);
 if(n==0){r(0,0,.5,1);t=[x-h/2,y]}if(n==1){r(0,0,1,.5);t=[x,y-h/2]}if(n==2)r(.25,0,.5,1);if(n==3)r(0,.25,1,.5);if(n==4){d.fillStyle=B;d.beginPath();d.moveTo(x-h,y-h);d.lineTo(x+h,y-h);d.lineTo(x-h,y+h);d.fill();t=[x-h/2,y-h/2]}
 if(n==5){r(.5,0,.5,.5);t=[x+h/2,y-h/2]}if(n==6){r(0,0,.5,.5);t=[x-h/2,y-h/2]}if(n==7)r(.25,.25,.5,.5);if(n==8){d.fillStyle=B;d.beginPath();d.arc(x,y,s*.3,0,7);d.fill()}if(n==9){d.fillStyle=B;d.beginPath();d.moveTo(x,y-s*.4);d.lineTo(x+s*.4,y);d.lineTo(x,y+s*.4);d.lineTo(x-s*.4,y);d.fill()}
 d.fillStyle=c;d.font=`700 ${s*.42}px Arial`;d.fillText(n,...t)}

/* ================= CUF-112: rack frame, 1 rack unit ================= */
function usFrame(k){
 const T=k.T,{P,MET,BLK,BODY}=usMats(k),W=17.5,FW=19,H=1.71,L=10,R=new T.Group;R.scale.setScalar(US_S*1.05);k.scene.add(R);const O=k.put(R,new T.Group,0,H/2,0),zf=L/2,zr=-L/2;
 {const g=new T.Group;O.add(g);k.put(g,k.box(W,H,L-.06,BODY),0,0,-.03);k.part('f-body',g,{at:[W*.2,H/2,-2],n:[0,1,0],zoom:18})}
 /* front plate, with four slots */
 const g=k.put(O,new T.Group,-FW/2,-H/2,zf);
 {const s=new T.Shape,r=.1;s.moveTo(r,0);s.lineTo(FW-r,0);s.quadraticCurveTo(FW,0,FW,r);s.lineTo(FW,H-r);s.quadraticCurveTo(FW,H,FW-r,H);s.lineTo(r,H);s.quadraticCurveTo(0,H,0,H-r);s.lineTo(0,r);s.quadraticCurveTo(0,0,r,0);
  for(const x of [.38,FW-.38])for(const y of [.23,1.47]){const p=new T.Path;p.absarc(x+.08,y,.12,-Math.PI/2,Math.PI/2,false);p.absarc(x-.08,y,.12,Math.PI/2,Math.PI*1.5,false);s.holes.push(p)}
  const f=new T.Group;f.add(k.put(new T.Group,k.ext(s,.08,P('#202124'),0),0,0,0));g.add(f);k.part('f-front',f,{at:[FW*.45,1.45,.08],n:[0,0,1],zoom:13});
  const pp=[],row=(y,x,n)=>{for(let i=0;i<n;i++)pp.push([(x-21)/244.05+.4835*i,(468-y)/244.05,.086])};row(202,526,22);row(237,466,24);row(270,526,25);row(304,466,26);row(338,408,27);row(372,468,26);const h=new T.Group;h.add(usMany(k,usHex(k,.1,1),pp,P('#010101')));g.add(h);k.part('f-vent',h,{at:[6,.75,.09],n:[0,0,1],zoom:8});
  k.put(g,k.box(9.5,.03,.004,'#dfe3e5'),6.2,1.393,.084)}
 {const o=new T.Group;o.add(k.frame(.68,.82,.012,.03,.06,'#dfe3e5'));o.add(k.frame(.27,.56,.05,.03,.02,MET));o.add(k.box(.21,.5,.02,'#050606'));k.put(o,k.box(.08,.42,.03,'#e8e8e4'),.04,0,.01);k.part('f-usb',k.put(g,o,14.72,.82,.08),{zoom:3});k.put(g,k.text('USB',{h:.12,color:'#eef0f1'}),14.72,1.35,.085)}
 for(const [i,x,n] of [['f-upg',15.87,'UPGRADE'],['f-power',16.83,'POWER']]){k.part(i,k.put(g,usRocker(k,.52,.77,1),x,.82,.08),{zoom:3});k.put(g,k.text(n,{h:.11,color:'#eef0f1'}),x,1.33,.085)}
 /* back */
 const b=k.put(O,new T.Group,W/2,-H/2,zr);b.rotation.y=Math.PI;
 {const pp=[],o=x=>(x-42)/164,Yv=y=>(306-y)/164;for(const p of US_FH)pp.push([o(p[0]),Yv(p[1]),.004]);const h=new T.Group;h.add(usMany(k,usHex(k,.124,1),pp,P('#010101')));b.add(h);k.part('r-vent',h,{at:[12.5,1.3,.02],n:[0,0,1],zoom:6})}
 usPorts(k,b,{ps:[2.916,3.474],psv:.568,d:4.923,dt:1.354,dg:.606,dip:6.36,dipv:.53,net:7.043,netv:.928,dbg:.5,dbgText:1,up:7.62,upv:.388,sd:8,wc:8.587,wcv:.416,aes:9.126,aesv:.53,boxTop:.8,boxBot:.18,bv:.369,ref:[9.41,10.18],rf:[9.59,9.988],out:[10.2,12.09],o0:10.385,op:.3787,in:[12.11,16.57],i0:12.27,ip:.373});
}
function usBuild(k,id){return id=='solo'?usSolo(k):usFrame(k)}
