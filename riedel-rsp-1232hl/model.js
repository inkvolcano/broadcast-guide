/* RSP-1232HL in millimeters, 1 unit = 40 mm (S). Official size 483 x 88 x 138 mm: body 95 mm deep behind the rack plane, handles 43 mm in front.
   Front measured from the straight-on figure "RSP-1232HL_front" in the manual: 4.006 px per mm at 2000 px wide, centre (1002.5, 198.5). Speaker holes, colours and microphone from Riedel's product photo.
   Rear measured from the rear figure in "Operating Elements", straightened to 445 x 88 mm at 4 px per mm. */
window.RSP_BUILD=k=>{
 const R=RIEDEL(k),{T,S,b,L,put,body,ear,grey,dark,shell,blk,gloss,ext,rb,text,holeR,rrs,flat,scw}=R,F=(x,y)=>[(x-1002.5)/4.006,(198.5-y)/4.006],Q=(x,y)=>[x/4-222.5,44-y/4];
 /* ---- body ---- */
 k.put(k.scene,k.box(441*S,86.5*S,91*S,shell),0,0,-49.4*S);
 const f=k.face(null,'left',0,0,0),r=k.face(null,'right',0,0,-95*S),tp=k.face(null,'top',0,43.3*S,0),bt=k.face(null,'bottom',0,-43.3*S,0);
 /* rack plate with four oval slots */
 {const s=rrs(483,88,2);for(const x of [69,1937])for(const y of [45,352]){const p=F(x,y);holeR(s,p[0]*1,p[1],10.6,7,3.2)}put(f,ext(s,4,ear),[0,0],-4)}
 /* front castings: narrower at the corners, so the rack slots stay free */
 for(const d of [-1,1]){const x0=194.6,x1=225.4,x2=240.8,y1=43,y2=28.2,s=R.poly([[x0,-y1],[x1-2,-y1],[x1,-y1+2],[x1,-y2-2],[x1+2,-y2],[x2,-y2],[x2,y2],[x1+2,y2],[x1,y2+2],[x1,y1-2],[x1-2,y1],[x0,y1]].map(([x,y])=>[d*x,y]).slice()[d>0?'slice':'reverse']());put(f,ext(s,2.2,grey,.5),[0,0]);
  /* handle: a loop, 55 mm high, standing 43 mm in front of the rack plane */
  const o=new T.Shape;[[0,-27.5],[40,-27.5],[43,-24.5],[43,24.5],[40,27.5],[0,27.5]].forEach(([x,y],i)=>o[i?'lineTo':'moveTo'](x*S,y*S));o.closePath();holeR(o,17.5,0,35,39,2);const h=ext(o,9.4,grey,.9);h.rotation.y=-Math.PI/2;k.part('handles',put(f,h,[d>0?241.4:-232,0],0),{zoom:9})}
 /* ---- black front ---- */
 {const a=F(225,0)[0],c=F(1805,0)[0];put(f,rb(c-a,86.4,2.2,.6,gloss),[(a+c)/2,0],0)}
 const Z=2.2;
 [[230,916,243,891],[929,1617,942,1591]].forEach(([x0,x1,a,c],d)=>R.display(f,'keydisp',[F(x0,0)[0],F(x1,0)[0],F(0,278)[1],F(0,119)[1]],[F(a,0)[0],F(c,0)[0],F(0,262)[1],F(0,137)[1]],1640,(cx,W,H,s)=>L.keys(cx,W,H,s,d),Z));
 const XS=[288,367,447,526,605,684,764,843,988,1067,1146,1226,1305,1384,1464,1544];
 R.levers(f,[...Array(32)].map((_,i)=>F(XS[(i>>4)*8+i%8],i%16<8?73:325)),Z);
 /* info display and what is around it */
 R.display(f,'info',[F(1646.8,0)[0],F(1794.2,0)[0],F(0,325)[1],F(0,78)[1]],[F(1652.1,0)[0],F(1789.9,0)[0],F(0,317)[1],F(0,86)[1]],620,L.info,Z,{zoom:4});
 text(f,'RSP-1232 HL',F(1752,68),2.1,{z:Z+.1});
 for(const [id,o,x,y] of [['panelmic',R.panelMic,1671,44],['light',R.lightSensor,1732,44],['nfc',R.nfc,1627,150],['bt',R.bt,1626,209]])k.part(id,put(f,o(),F(x,y),Z),{zoom:3});
 put(f,R.usbSign(),F(1720,334),Z+.12);k.part('usba',put(f,R.usbA(),F(1719.5,355),Z),{zoom:3.4});
 k.part('micjack',put(f,R.micJack(),F(172,73),Z),{zoom:3.4});R.micLight(f,F(209,73),Z);
 for(const x of [-211.5,211.5])k.part('speaker',put(f,R.grille(),[x,0],Z),{zoom:4.4});
 k.part('xlr',put(f,R.xlr4(),F(175,325),Z),{zoom:3.6});
 R.encoder(f,'big',F(1846,71),Z,8.9,15,'spk');R.encoder(f,'small',F(1845,325),Z,7,14,'mic');
 R.goose(f,F(172,73),Z);

 /* ---- top, bottom and sides ---- */
 /* screws and filter openings: only those drawn in the manual ("Operating Elements", "Replacing the Air Filter", "XLR Insert"), placed by eye from those angled drawings */
 for(const x of [-120,120])put(tp,b.screw(6,1),[x,15],0);
 {const x=F(175,0)[0];k.part('grub',put(bt,b.screw(5,0),[x,-7],0),{zoom:4});put(bt,b.screw(5,0),[x+2,-15],0)}
 for(const d of [-1,1]){const e=k.face(null,d>0?'rear':'front',d*220.5*S,0,-47.5*S),X=z=>d*(z-47.5),g=new T.Group,s=rrs(27,46,3),gr=k.mat('#1c1e20',{roughness:.6,envMapIntensity:.35});
  for(let i=0;i<7;i++)for(let j=0;j<3;j++){const x=(j-1)*7+(i%2?1.5:-1.5),y=(i-3)*5.4,p=new T.Path;for(let a=0;a<6;a++)p[a?'lineTo':'moveTo']((x+Math.cos(a*Math.PI/3+Math.PI/6)*2.7)*S,(y+Math.sin(a*Math.PI/3+Math.PI/6)*2.7)*S);p.closePath();s.holes.push(p)}
  g.add(ext(s,1.8,gr,.4));g.add(flat(k.box(24*S,41*S,.2*S,blk)));k.put(g,k.rbox(9*S,2.2*S,.8*S,.8*S,'#2b2d30'),0,20.8*S,1.6*S);k.part('filter',put(e,g,[X(24),0],0),{zoom:5});
  for(const [z,y] of d>0?[[6,-36],[52,7],[78,-33]]:[[6,38],[44,9],[51,7]])put(e,b.screw(6.5,1),[X(z),y],0)}

 /* ---- rear ---- */
 put(r,rb(445,87.5,1.2,.4,dark),[0,0],0);const z=1.2,rt=(t,x,y,h=2.1,o={})=>text(r,t,Q(x,y),h,{z:z+.1,...o});
 for(const [x,y] of [[28,54],[28,295],[148,131],[1745,55],[1749,296],[1707,131]])put(r,scw(2.8),Q(x,y),z);for(const [x,y] of [[148,97],[1706,98]])put(r,b.hole(4.6),Q(x,y),z+.1);
 k.part('power',put(r,R.iec(29,21),Q(143,278),z),{zoom:4.5});rt('INPUT\n100-240 V AC\n50-60 Hz\nmax 2 A',219,282,2.1,{a:'left'});
 k.part('sfp',put(r,R.sfp(),Q(637,199),z),{zoom:3.6});rt('ETH 3',618,232);rt('ETH 4',678,232);
 k.part('usbc',put(r,R.usbC(),Q(748,181),z),{zoom:3});rt('USB',732,204);k.part('sd',put(r,R.microSD(),Q(811,181),z),{zoom:3});rt('MICRO SD',812,204);
 for(const [x,t] of [[792,'S1'],[820,'S2']]){const g=new T.Group;g.add(R.cyl(.75,.2,k.mat('#f0f2f2')));k.part('s1s2',put(r,g,Q(x,168),z),{zoom:3});rt(t,x,152)}
 k.part('fan',put(r,R.fanComb(),Q(924,208),z),{zoom:4.6});
 const {rj,LED,dsub}=R,turn=g=>{const o=new T.Group;g.rotation.z=Math.PI;o.add(g);return o};
 for(const [x,a,c,ia,ic,l] of [[1058,'ETH 1','ETH 2','eth','eth',LED],[1141.5,'EXP','MGNT','exp','mgnt',LED],[1522.5,'AUDIO A','AUDIO B','audio','audio',0],[1607.5,'HEADSET A','HEADSET B','headset','headset',0]]){k.part(ia,put(r,rj(17.2,12.9,1,l),Q(x,203.7),z),{zoom:3.4});k.part(ic,put(r,rj(17.2,12.9,0,l),Q(x,255.3),z),{zoom:3.4});rt(a,x,165);rt(c,x,305)}
 k.part('mx1',put(r,rj(16,13.4,0,LED),Q(1226,205.5),z),{zoom:3.4});rt('MATRIX 1',1225,165);k.part('mx2',put(r,(()=>{const g=new T.Group;g.add(b.bncs([[0,0]],.93));return g})(),Q(1222,267),z),{zoom:3.4});rt('MATRIX 2',1226,307);
 k.part('dp',put(r,R.dport(),Q(1312,191),z),{zoom:3});rt('DP',1305,165);
 k.part('gpiin',put(r,turn(dsub(false)),Q(1417,204),z),{zoom:3.6});rt('GPI-IN',1417,165);k.part('gpiout',put(r,turn(dsub(true)),Q(1417,268),z),{zoom:3.6});rt('GPI-OUT',1417,305);
};
