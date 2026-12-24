/* Fairlight interface hardware: sizes and positions. Rack: pixels of Blackmagic's connection drawing (1324 px = 482.6 mm). Cards: millimetres, y along the bracket, x behind it, from the connection drawings and the product photos. */
window.FI={DOC:'https://documents.blackmagicdesign.com/UserManuals/DaVinci_Resolve_18_Reference_Manual.pdf',SPEC:'https://www.blackmagicdesign.com/products/davinciresolve/techspecs'};
window.DL_PARTS=window.DL_PARTS||{};
/* DVI style 29-way socket, seen from the front, s = units per mm */
FI.dvi=(k,b,s,c='#e9e2cf')=>{const T=THREE,g=new T.Group,N=b.nickel(),o=(w,h,r)=>{const q=new T.Shape;q.moveTo((-w/2+r*1.4)*s,-h/2*s);q.lineTo((w/2-r*1.4)*s,-h/2*s);q.lineTo(w/2*s,(-h/2+r*1.6)*s);q.lineTo(w/2*s,(h/2-r)*s);q.absarc((w/2-r)*s,(h/2-r)*s,r*s,0,Math.PI/2);q.lineTo((-w/2+r)*s,h/2*s);q.absarc((-w/2+r)*s,(h/2-r)*s,r*s,Math.PI/2,Math.PI);q.lineTo(-w/2*s,(-h/2+r*1.6)*s);q.closePath();return q};
 g.add(k.ext(o(26.4,10.6,2),.8*s,N,.1*s));k.put(g,k.ext(o(24.6,9,1.8),4.6*s,N,.3*s),0,0,.6*s);k.put(g,k.ext(o(22.6,7.2,1.3),.3*s,k.mat(c,{roughness:.6,envMapIntensity:.4}),0),0,0,5.35*s);const l=[];
 for(let r=0;r<3;r++)for(let i=0;i<8;i++)l.push([new T.PlaneGeometry(1.2*s,1.2*s),(-9.6+i*1.92)*s,(1-r)*1.85*s,5.7*s]);for(const x of [6.9,9.1])for(const y of [-1.3,1.3])l.push([new T.PlaneGeometry(1.25*s,1.25*s),x*s,y*s,5.7*s]);l.push([new T.PlaneGeometry(4.6*s,.45*s),8*s,0,5.7*s],[new T.PlaneGeometry(.45*s,4.6*s),8*s,0,5.7*s]);g.add(b.merge(l,new T.MeshBasicMaterial({color:new T.Color(c=='#e9e2cf'?'#6b5a3c':'#d9dcdb').convertSRGBToLinear()})));
 for(const e of [-1,1]){const h=k.group(g,e*16.9*s,0,0);h.add(k.cyl(2.8*s,5.6*s,N,{seg:6}));k.put(h,k.cyl(2.1*s,1.4*s,N),0,0,5.6*s);k.put(h,k.mesh(new T.CircleGeometry(1.4*s,20),b.black()),0,0,7.06*s)}return g};
/* SATA header, right angled: 17.2 mm wide, its open end faces +x of the board. d = length */
FI.sata=(k,b,s,lm,gold,d=11.8)=>{const T=THREE,g=new T.Group,c=lm('#1d1f21',.5),bx=(w,l,h,x,y,z,m=c)=>{const q=k.box(w*s,l*s,h*s,m);q.position.set(x*s,y*s,(z+h/2)*s);g.add(q)};
 const w=17.2,z=d-3.6;/* shell: base, sides, roof with two latch windows */
 bx(w,z,1.2,0,d/2-z/2,.1);for(const e of [-1,1]){bx(1.5,z,7.2,e*(w/2-.75),d/2-z/2,.1);bx(2.7,4.2,5.4,e*(w/2-1.35),-d/2+2.1,.1);bx(.5,2.6,.2,e*(w/2-1.5),-d/2+1.8,5.5,lm('#3a3d40',.5))}
 bx(w,1.3,1.4,0,d/2-z+.65,5.9);bx(w,2.1,1.4,0,d/2-1.05,5.9);for(const x of [-6.6,0,6.6])bx(x?3.4:3.2,z,1.4,x*1.02,d/2-z/2,5.9);bx(w-2.6,.6,5,0,d/2-z+.3,1);bx(10.4,z-1.4,1.5,-.6,d/2-z/2,3);bx(1.4,z-1.4,2.8,-5.6,d/2-z/2,1.8);
 const l=[];for(let i=0;i<7;i++){const x=(i-3)*1.27*s,v=(q,y,h)=>{l.push([q,x,y*s,h*s])};const a=new T.BoxGeometry(.6*s,1.5*s,.2*s);v(a,-d/2-.2,.2);const u=new T.BoxGeometry(.6*s,3.8*s,.2*s);u.rotateX(.75);v(u,-d/2+1.7,1.6);const t=new T.BoxGeometry(.8*s,(z-2)*s,.1*s);v(t,d/2-z/2,2.9)}g.add(b.merge(l,gold));return g};
const CAP=(l)=>l.map(([y,x,n=2])=>['K',y,x,n]);
FI.accel={id:'accel',n:'Fairlight Audio Accelerator',L:166.3,top:-2.9,lanes:4,grey:'#15171a',box:15,bnc:[['madiout',79.4],['madiin',94.4]],addon:A=>{const {k,b,mm,N,F,P,pf,f0,on,bx,lm,met,gold,mid}=A,T=THREE,G=()=>{const g=k.group(null,0,0,0);k.scene.remove(g);return g};
 /* socket for the Audio Interface */
 const d=FI.dvi(k,b,mm);k.put(f0,d,...pf(32.3,6.6),.05*mm);k.part('host',d,{zoom:3.4});k.put(f0,k.box(25*mm,9.6*mm,12*mm,lm('#1a1c1e',.4)),...pf(32.3,5.4),-7*mm);
 const st=(y,x,i,r,z)=>{const g=FI.sata(k,b,mm,lm,gold);g.rotation.z=r;on(g,y,x,0);if(i)k.part(i,g,{zoom:z||3.4})};
 st(6.1,160.4,'satax',0);st(24.2,160.4,'satax',0);st(42.1,160.4,'sata3',0);st(60.1,160.4,'sata2',0);st(78.1,160.4,'sata1',0);st(3,135.6,'satax',Math.PI/2);
 /* heat sink: base, fins across the card, two smooth bars */
 const s=k.part('sink',k.group(F,0,0,0),{zoom:8,at:[...P(52,72),14*mm]}),fin=met('#1b1d20',.5,{metalness:.3,roughness:.45}),l=[],B=(y0,y1,x0,x1,z,h)=>l.push([new T.BoxGeometry((y1-y0)*mm,(x1-x0)*mm,h*mm),...P((y0+y1)/2,(x0+x1)/2),(z+h/2)*mm]);
 B(23,82,12,128,3.4,2.4);for(let i=0;i<14;i++)B(23,82,12+i*2.95,12.9+i*2.95,5.8,10);for(let i=0;i<9;i++)B(23,82,69.6+i*2.95,70.5+i*2.95,5.8,10);for(let i=0;i<8;i++)B(23,82,107.2+i*2.95,108.1+i*2.95,5.8,10);s.add(b.merge(l,fin));
 for(const [x,t,h,hy] of [[60.5,'FAIRLIGHT',3.6,70.5],[101,'CC-2',4,30]]){const m=k.box(59*mm,12.6*mm,9.6*mm,met('#1f2225',.5,{metalness:.35,roughness:.36}));on(m,52.5,x,10.6,s);const q=k.text(t,{h:h*mm*1.3,color:'#e9eaea',w:500});q.rotation.z=Math.PI;on(q,t=='CC-2'?51:50,x,15.55,s);const c=k.mesh(new T.CircleGeometry(3.5*mm,36),b.black());on(c,hy,x,15.5,s)}
 /* board connector under the sink */
 on(bx(4.4,73,3.2,lm('#25282b',.4)),20.6,84,.1);for(const x of [60,84,108])on(bx(1.2,21,.4,met('#b3703c',.6)),21.8,x,3.2);
 /* gold mounting rings */
 for(const [y,x] of [[6.4,35.3],[7,121],[-.6,14.5],[1,157],[92.6,31.7],[90.6,149],[21.6,38],[21.6,122]]){on(k.mesh(new T.RingGeometry(1.9*mm,3.9*mm,36),gold),y,x,.06);on(k.mesh(new T.CircleGeometry(1.9*mm,28),b.black()),y,x,.05)}
 /* pin headers and the white three pin connector */
 const pins=(y,x,n,m,p,h,c,id)=>{const g=k.group(F,...P(y,x),0);g.add(bx(m*p+.2,n*p+.2,2.4,lm('#1a1c1e',.5)));const q=[];for(let i=0;i<n;i++)for(let j=0;j<m;j++)q.push([new T.BoxGeometry(.6*mm,.6*mm,h*mm),(j-(m-1)/2)*p*mm,(i-(n-1)/2)*p*mm,(h/2+.2)*mm]);g.add(b.merge(q,c));k.part(id,g,{zoom:3})};
 pins(34,139,5,2,2.54,9,met('#c98f55',.8),'pins');pins(-.6,6.6,5,2,2.2,7,met('#b9bcbc',.7),'pins');
 {const g=k.group(F,...P(89,52),0),w=lm('#f0efec',.6);g.add(bx(6,10.6,3.4,w));k.put(g,bx(1.1,8,11.6,w),-2.4*mm,0,0);for(let i=0;i<3;i++)k.put(g,bx(.7,.7,11,met('#d5d7d6',.8)),.6*mm,(i-1)*2.54*mm,.2*mm);k.part('white3',g,{zoom:3})}
 /* the row of status lights near the edge */
 {const q=[];for(let i=0;i<8;i++)q.push([84+i*3.1]);for(let i=0;i<8;i++)q.push([110.5+i*2.35]);const g=k.group(F,0,0,0);for(const [x] of q)on(bx(1.9,1.2,.8,lm('#ddd6c4',.6)),-1,x-4,.05,g)}
 for(const [y,x] of [[48.5,144],[82,144],[84.6,125.5]]){on(bx(11,11,6.4,lm('#8f8a83',.42)),y,x,.6);on(bx(3.6,12.6,1.6,met('#d9d6cf',.7)),y,x,.1)}
}};
DL_PARTS.accel=[['P',87.4,86,2.6,4.6],['P',21,18.6,3.4,3.4],['P',87.6,113,2.8,2.8],['P',89,143,2.4,4],['P',75.8,144,2.4,4.4],['P',58,142,2.4,4],['P',58,148,2.4,4],['K',58.4,137.6,2],['K',58.4,141,2],['K',75,137.6,2],['K',75,141.6,2],['K',62,147,2],['K',66,146,2],['K',69,146,2],['K',72.4,146,2],['K',86.6,109,3],['K',86,81,2],['K',94,51,2],['K',98,49,2],['K',98.6,54,2],['K',87,29,2],['K',89.4,29,2],['K',85,36,2],['K',83.6,92,2],['K',84.4,98,2],['K',83,104,2],['K',91.6,116,4],['K',92.6,120,3],['K',21.6,13,3],['K',25.6,13,2],['K',2,96,4],['K',6,96,4],['K',8.6,90,4],['K',8.4,104,3],['K',13.6,112,6],['K',4.4,20,2],['K',2,23,2]];
/* MADI Upgrade */
FI.madi={id:'madi',n:'Fairlight Audio MADI Upgrade',L:54.1,top:-3.8,lanes:4,grey:'#0a4f9e',box:14,nofing:1,outline:[[-3.8,1.2],[99.8,1.2],[99.8,15.5],[92,15.5],[91,16.6],[91,54.1],[-3.8,54.1]],
 bnc:[['in2',18.1],['out2',32.9],['in3',47.8],['out3',62.7],['in4',77.6],['out4',92.5]],addon:A=>{const {k,b,mm,F,P,on,bx,lm,met,gold}=A,T=THREE;
 [[38.4,'sata1'],[59.3,'sata2'],[80.3,'sata3']].forEach(([y,i])=>{const g=FI.sata(k,b,mm,lm,gold,11.7);on(g,y,49.4,0);k.part(i,g,{zoom:3})});
 /* power connector with its wire clip */
 const g=k.group(F,...P(14.6,51.2),0),w=lm('#efeee6',.62),N=b.nickel();g.add(bx(23.6,11.2,10.4,w));k.put(g,bx(20.4,.2,7,lm('#a9a8a0',.5)),0,5.65*mm,1.7*mm);for(let i=0;i<4;i++){const c=k.cyl(1.05*mm,5*mm,N);c.rotation.x=-Math.PI/2;k.put(g,c,(i-1.5)*5.08*mm,2*mm,5.2*mm);k.put(g,bx(1.6,2.2,.5,N),(i-1.5)*5.08*mm,-6.4*mm,.1*mm);k.put(g,bx(1.6,.5,4,N),(i-1.5)*5.08*mm,-5.8*mm,.2*mm)}
 const wire=[[-12.1,3.4,.6],[-12.1,3.4,10.7],[12.1,3.4,10.7],[12.1,3.4,.6]];for(let i=0;i<3;i++){const a=new T.Vector3(...wire[i].map(v=>v*mm)),c=new T.Vector3(...wire[i+1].map(v=>v*mm)),q=k.mesh(new T.CylinderGeometry(.42*mm,.42*mm,a.distanceTo(c)+.6*mm,10),N);q.position.copy(a).add(c).multiplyScalar(.5);q.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),c.clone().sub(a).normalize());g.add(q)}k.part('pwr',g,{zoom:3.4});
 /* white square and the light marked 5V IN */
 on(k.box(6.4*mm,6*mm,.02*mm,lm('#eef0f0',.8)),1,35,.04);const e=k.group(F,...P(4.9,41.6),0);e.add(bx(3.4,3.6,1.9,lm('#e9e4d6',.6)));k.put(e,k.mesh(new T.CircleGeometry(1.1*mm,24),lm('#f6f2e2',.8)),0,0,1.94*mm);k.part('led5',e,{zoom:2.4});on(k.text('5V IN',{h:1.3*mm,color:'#eef0f0',w:600}),4.9,44.6,.05);
 for(const [y,t] of [[38.4,'J8'],[59.3,'J9'],[80.3,'J10'],[14.6,'J7']])on(k.text(t,{h:1.2*mm,color:'#eef0f0',w:600}),y-5,41.6,.05);
 on(k.mesh(new T.RingGeometry(.5*mm,.95*mm,24),gold),47.6,40.2,.05);on(k.mesh(new T.CircleGeometry(.5*mm,20),b.black()),47.6,40.2,.06)
}};
DL_PARTS.madi=[...[31.6,39.7,52.6,60.4,73.4,81.5].map(y=>['P',y,29.2,4.4,4.4]),['P',8.9,31.4,3.6,7],['Y',18.8,28.9,3.6,2.2],['Y',18.8,31.7,3.6,2.2],['Y',14.7,36.2,3.6,2.2],['Y',14.7,39,3.6,2.2],['K',13,24.6,2],['K',14.8,31,1],['K',0,41.2,2],...CAP([[27.4,28],[27.4,31],[35.8,27.4],[35.8,31],[44,28],[44,31.4],[48.4,28],[48.4,31],[57,27.4],[57,31],[65,28],[65,31.4],[69,28],[69,31],[77.6,27.4],[77.6,31],[86,28],[86,31.4]]),...CAP([[31.6,33.6],[31.6,37.4],[33.6,37.4],[39.8,33.8],[39.8,36.6],[39.8,38.2],[52.6,33.6],[52.6,37.4],[54.6,37.4],[60.6,33.8],[60.6,36.6],[60.6,38.2],[73.4,33.6],[73.4,37.4],[75.4,37.4],[81.6,33.8],[81.6,36.6],[81.6,38.2]])];
/* HDMI Monitor Interface: printed names, switch meanings */
FI.sw=[null,null,null,null,null,null,null,['Level B (normal) output','Level A output'],['Interlace off','Interlace on']];
FI.hdmi=k=>{const O='#e9a32c',R=(t,v,e,c='#fff')=>[t,.258,v,6.3,c,700,e];return CONV({W:98.5,D:92.6,H:22.9,s:.115,c:'#36393b',ce:'#313436',dip:1,dipx:.42,slot:.88,lh:1.7,scy:0,screws:[.28,.735],
 L:[['n',.163,'sdiin','SDI IN'],['o',.262,0,'',{y:-6}],['r',.5,'eth','ETHERNET',{flip:1,y:-.6,leds:[[.37,'#0d8a3c','#043a18'],[-.37,'#a8941c','#3c3206']]}],['o',.63,'leds','ETHERNET OK',{y:-6}],['o',.672,'leds','SDI OK',{y:-6}],['n',.839,'ref','REF IN'],['o',.93,0,'',{y:-6}]],
 R:[['c',.131,'usb','USB'],['n',.313,'sdiout','SDI OUT'],['n',.495,'sdiout','SDI OUT'],['h',.704,'hdmiout','HDMI OUT'],['m',.88,'power','POWER\n+6 to 30V',{x:7.2,h:1.6}]],
 names:[R('FAIRLIGHT',.387,.742,O),R('HDMI',.474,.499),R('MONITOR',.558,.696),R('INTERFACE',.643,.771)],
 legend:{brand:'FAIRLIGHT HDMI',n:'MONITOR INTERFACE',x0:.3,x1:.7,rows:[['INTERLACE OFF','INTERLACE ON'],['LEVEL B (NORMAL)\nOUTPUT','LEVEL A OUTPUT'],['',''],['',''],['',''],['',''],['',''],['','']]}})(k)};
