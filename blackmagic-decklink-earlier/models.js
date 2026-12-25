/* Earlier DeckLink cards. Sizes in mm. y = distance along the bracket from its hook, x = distance behind the bracket.
   Connector order and names: connection drawings in the manual of June 2013. Places and board sizes: product photos. */
{
const T=window.THREE;
/* square frame with a round opening, a hub and curved blades */
const framed=(q,y,x)=>{const {k,b,F,on,bx,mm,lm,met}=q,g=k.part('fan',k.group(F,0,0,0),{zoom:4.4}),bk=lm('#1b1d1f',.42),c=k.group(null,0,0,0);k.scene.remove(c);
 const l=[];for(let i=0;i<9;i++)l.push([new T.BoxGeometry(38*mm,1*mm,4*mm),0,(i-4)*4.6*mm,2*mm]);on(k.put(k.group(g,0,0,0),b.merge(l,met('#26292c',.4,{metalness:.35})),0,0,0),y,x,2,g);
 const s=k.shape([[-20.5,-18],[-18,-20.5],[18,-20.5],[20.5,-18],[20.5,18],[18,20.5],[-18,20.5],[-20.5,18]].map(p=>p.map(v=>v*mm))),h=new T.Path;h.absarc(0,0,18.6*mm,0,Math.PI*2);s.holes.push(h);for(const a of [-1,1])for(const e of [-1,1]){const p=new T.Path;p.absarc(a*16.6*mm,e*16.6*mm,1.7*mm,0,Math.PI*2);s.holes.push(p)}
 c.add(k.mesh(new T.ExtrudeGeometry(s,{depth:10*mm,bevelEnabled:false,curveSegments:32}),bk));const bl=lm('#2d3033',.42);bl.side=T.DoubleSide;const pv=[],id=[];for(let j=0;j<7;j++){const st=pv.length/3;for(let p=0;p<=6;p++)for(let r=0;r<=4;r++){const t=p/6,R=9+9*t,a=j/7*Math.PI*2+.5*t+(r/4-.5)*(.55+.2*t);pv.push(Math.cos(a)*R*mm,Math.sin(a)*R*mm,(9-r*1.7)*mm)}for(let p=0;p<6;p++)for(let r=0;r<4;r++){const a=st+p*5+r;id.push(a,a+5,a+1,a+1,a+5,a+6)}}
 const B=new T.BufferGeometry;B.setAttribute('position',new T.Float32BufferAttribute(pv,3));B.setIndex(id);B.computeVertexNormals();c.add(k.mesh(B,bl));k.put(c,k.cyl(9.6*mm,9.2*mm,lm('#a9acad',.5)),0,0,.3*mm);k.put(c,k.cyl(9.8*mm,8.8*mm,bl),0,0,.3*mm);for(let i=0;i<4;i++){const w=bx(20,1.4,1,bk);w.rotation.z=i*Math.PI/2+.5;const e=k.group(c,Math.cos(i*Math.PI/2+.5)*10*mm,Math.sin(i*Math.PI/2+.5)*10*mm,.2*mm);e.add(w)}on(c,y,x,6.2,g);
 /* wires to the white header */
 const V=(a,d,z)=>new T.Vector3(...q.P(a,d),z*mm);['#d2ab1d','#b3251f','#1a1c1e'].forEach((col,i)=>{const o=(i-1)*1.4;g.add(k.mesh(new T.TubeGeometry(new T.CatmullRomCurve3([V(60+o,117.5,7),V(60+o,112,10),V(64+o,103,12),V(68+o,96,12),V(70+o,90.5,9)]),30,.55*mm,8),lm(col,.4)))})},
 header=(q,y,x,w,d,h,n)=>{const {F,on,bx,lm,gold}=q,e=lm('#d9d6c8',.36);on(bx(w,d,h,e),y,x,.1,F);on(bx(w-1.4,d-1.8,.1,lm('#77746a',.36)),y,x,h+.1,F);for(let i=0;i<n;i++)on(bx(.6,.6,1,gold),y+(i-(n-1)/2)*(w>d?(w-2.4)/n:0),x+(w>d?0:(i-(n-1)/2)*(d-2.4)/n),h,F)},
 /* white connector that points to the top edge of the card */
 side=(q,y,x,w,d,h)=>{const {k,F,on,bx,lm,gold,mm}=q,e=lm('#d9d6c8',.36);on(bx(w,d,h,e),y,x,.1,F);const t=bx(.1,d-2,h-2,lm('#6d6a61',.36));on(t,y-w/2-.03,x,1.1,F);for(let i=0;i<3;i++)on(bx(1.4,.6,.6,gold),y+w/2+.6,x+(i-1)*2,.3,F)},
 finned=(q,y,x)=>{const {F,on,bx,lm,met,k,b,mm}=q,l=[],B=(a,c,w,d,z,h)=>l.push([new T.BoxGeometry(w*mm,d*mm,h*mm),a*mm,c*mm,(z+h/2)*mm]);B(0,0,18,18,1.6,2.4);for(let i=0;i<5;i++)for(const e of [-1,1])B(e*4.7,(i-2)*4.1,8.4,1.1,3.6,10);on(k.put(k.group(F,0,0,0),b.merge(l,met('#1f2224',.4,{metalness:.3,roughness:.5})),0,0,0),y,x)},
 /* small upper board that carries four SDI connectors */
 upper=(q,pts,post,sdi)=>{const {k,b,F,P,on,lm,mm,N,gold,board,depth,mid}=q,Z=15.9,G=k.part('ub',k.group(F,0,0,0),{zoom:5.4,at:[...P(44,24),Z*mm]});board(pts,Z,G);const l=[],m=[],dk=lm('#0a6f31');for(const y of sdi){on(q.bx(5.4,8.6,.05,dk),y,7.2,Z,G);for(const e of [-1,1]){const s=new T.SphereGeometry(1.45*mm,16,8,0,Math.PI*2,0,Math.PI/2);s.rotateX(Math.PI/2);l.push([s,...P(y+e*3.2,10.6),Z*mm])}}G.add(b.merge(l,N));
  for(const [y,x] of post){on(k.cyl(2.5*mm,(Z-1.6)*mm,N,{seg:6}),y,x,0,G);on(k.ring(3.3*mm,2*mm,.08*mm,gold),y,x,Z,G);on(k.mesh(b.lathe([[2.75*2.744,0],[2.65*2.744,2.7],[1.8*2.744,5],[0,5.6]],24),N),y,x,Z+.1,G);for(const r of [.3,1.87]){const c=k.box(2.9*mm,.5*mm,.2*mm,b.black());c.rotation.z=r;on(c,y,x,Z+2.1,G)}}};
const DIN=[['sdi4out'],['sdi4in'],['sdi3out'],['sdi3in'],['sdi2out'],['sdi2in'],['sdi1out'],['sdi1in'],['ref']].map((q,i)=>[q[0],+(21.4+i*8.57).toFixed(2)]);
window.DLK=[
 {id:'duo',n:'DeckLink Duo',yr:'2010',pg:59,L:127.6,top:0,lanes:4,bnc:[['sdi2out',21.7],['sdi2in',36.9],['sdi1out',52],['sdi1in',67.2],['ref',82.4]],parts:'duo',big:[[11.6,49.6,18,18,0,1],[54.5,61,18,18,0,1],[69.4,110.2,17,17,0,1]],usb:['m','far',9.8],usb2:['m','far',31.7],
  f:{cin:{sdi:1},cout:{sdi:1},ref:1}},
 {id:'quad',n:'DeckLink Quad',pg:65,L:188.5,top:3.9,lanes:4,din:DIN,dl:11.1,parts:'quad',big:[[76.8,86.4,16.6,16.6,0,1]],usb:['m','top',171],
  addon:q=>{for(const [y,x] of [[17.5,80],[17.5,120],[54.5,112.5],[54.7,155.3]])finned(q,y,x);const {k,F,bx,on,lm,gold}=q,g=k.part('pins',k.group(F,0,0,0),{zoom:2.8});on(bx(13.2,2.6,4.8,lm('#1b1d1f',.4)),27,186,.1,g);for(let i=0;i<5;i++)for(const z of [1,3.5])on(bx(.64,7.5,.64,gold),27+(i-2)*2.54,191,z,g)},
  f:{cin:{sdi:1},cout:{sdi:1},ref:1}},
 {id:'hd-extreme-3d',n:'DeckLink HD Extreme 3D',pg:60,L:141.7,top:1.5,lanes:4,bnc:[['sdiaout',46],['sdibout',61],['sdiain',75.9],['sdibin',90.8]],brk:{y:20.7,w:19.4,h:6.6,rows:[9,9,8],p:1.85,vp:1.7,scr:[8.5,32.8]},hb:1,far:[['hdmiout',34.4],['hdmiin',53.7]],usb:['m','far',10.5],parts:'hd-extreme-3d',big:[[60.8,45.4,17,17,0,1]],
  addon:q=>{framed(q,56,72);header(q,60,118,8,5,6,4);header(q,5.5,88,3.6,8,6,3);const {k,F,on,bx,lm}=q,w=lm('#e9ebe6',.36);for(const x of [49.3,53.4])for(let i=0;i<6;i++)on(bx(1.4,2.2,.06,w),74.7+i*2.5,x,0,F);for(const [y,x,a,c] of [[5,45.5,.4,29],[31,45.5,.4,29],[18,31,26,.4],[18,60,26,.4]])on(bx(a,c,.04,w),y,x,0,F)},
  f:{cin:{sdi:1,hdmi:1,comp:1,cvbs:1},cout:{sdi:1,hdmi:1,comp:1,cvbs:1},xlr:1,aes:1,ref:1}},
 {id:'4k-extreme',n:'DeckLink 4K Extreme',pg:58,L:149,top:1.5,lanes:4,bare:1,bnc:[['sdiaout',46.8],['sdibout',61.5],['sdiain',75.9],['sdibin',90.2]],brk:{y:20.7,w:19.4,h:6.6,rows:[9,9,8],p:1.85,vp:1.7,scr:[8.5,32.8]},hb:1,far:[['hdmiout',50.2],['hdmiin',73.6]],parts:'none',
  f:{cin:{sdi:1,hdmi:1,comp:1,cvbs:1},cout:{sdi:1,hdmi:1,comp:1,cvbs:1},xlr:1,aes:1,ref:1,k6:1}},
 {id:'4k-pro',n:'DeckLink 4K Pro',L:140.6,top:3.5,lanes:8,gen:2,now:1,size:[['Length','6.30 in'],['Weight','8.21 oz']],bnc:[['sdi1',19.2],['sdi2',34.2],['sdi3',49.2],['sdi4',64.2],['ref',84.6]],hs:{y:[27,90],x:[63.5,106.5],h:11,fan:[58.5,88.5],r:19,riv:[[34.5,72.3],[78,103.6]],wire:[13.5,57]},usb:['m','top',35.2],parts:'4k-pro',
  addon:q=>upper(q,[[14.4,1.4],[74.5,1.4],[74.5,14],[68.4,15.4],[68.4,40.1],[14.4,40.1]],[[28,6.2],[59.8,5.8],[20.5,35.1],[64.4,35.1]],[19.2,34.2,49.2,64.2]),
  f:{vin:['SDI'],vout:1,sdi:1,link:['Single','Dual'],ref:1,conv:1,ain:['Embedded']}},
 {id:'8k-pro',n:'DeckLink 8K Pro',L:144.4,top:1.3,lanes:8,gen:3,pw:'19 W',now:1,size:[['Length','6.45 in'],['Weight','8.04 oz']],bnc:[['sdi1',19.7],['sdi2',35],['sdi3',50.5],['sdi4',65.6],['ref',86.8]],hs:{y:[13.4,74.6],x:[69,111.5],h:10.5,fan:[44.2,93],r:19,riv:[[21.3,77],[64.3,109]],wire:[20.8,54.2]},six:1,usb:['m','top',29.4],parts:'8k-pro',
  addon:q=>{upper(q,[[11.1,1.4],[75.8,1.4],[75.8,40.1],[11.1,40.1]],[[30,8],[61.5,7.8],[16.2,34.6],[70.1,34.3]],[19.7,35,50.5,65.6]);side(q,7.6,60,7.4,10,6);side(q,7.6,70.4,7.4,9,6);const {k,F,on,bx,lm,gold}=q,g=k.part('sock',k.group(F,0,0,0),{zoom:4}),c=lm('#1b1d1f',.42);on(bx(5.6,40,12,c),80.7,37.9,.1,g);for(const [x,d] of [[27.4,17],[47.6,18]]){on(bx(2.6,d,.06,lm('#050607',.3)),80.7,x,12.1,g);for(let i=0;i<Math.round(d/1.25);i++)for(const e of [-1,1])on(bx(.8,.5,.1,gold),80.7+e*.8,x-d/2+.8+i*1.2,12.1,g)}},
  f:{vin:['SDI'],vout:1,sdi:1,link:['Single','Dual','Quad'],k8:1,ref:1,ain:['Embedded']}},
 ...[1,0].map(r=>({id:r?'mini-recorder':'mini-monitor',n:r?'DeckLink Mini Recorder':'DeckLink Mini Monitor',pg:r?63:62,rec:r,L:74.6,top:37.7,nt:[46,48.3],lanes:1,hdmi:[[r?'hdmiin':'hdmiout',59.6]],bnc:[[r?'sdiin':'sdiout',82.4]],parts:'mini-recorder',
  f:r?{cin:{sdi:1,hdmi:1}}:{cout:{sdi:1,hdmi:1}}}))];
window.DL_WIN=m=>m.now?DV_WIN(m.n,m.f):BP_WIN(m.n,m.f);
}
