/* RSP-2318 and ESP-2324, and the parts they share with the DSP-2312. Millimeters, 1 unit = 40 mm (S).
   Official size 483 (446 without the rack ears) x 44 x 79 mm. Front measured from figures 7 and 20 of the manual (2.474 px per mm, 1195 px wide), rear from figures 8 and 22 (2.435 px per mm, 1086 px wide). */
window.RIEDEL_23=k=>{const R=RIEDEL(k),{T,S,b,L,put,body,glow,blk,steel,gold,rb,cyl,ring,text,flat,lathe,ext,poly,rrs,holeR}=R;
 const white=()=>{const m=new T.MeshBasicMaterial({color:'#ffffff',toneMapped:false});return m},lamps=[];
 /* a small white light. on(led) says when it is lit */
 const lamp=(f,id,p,Z,on,w=3.2,h=1.1)=>{const m=k.box(w*S,h*S,.25*S,white());m.castShadow=false;m.userData.ink=1;k.part(id,put(f,m,p,Z),{zoom:2.6});lamps.push([m,on])};
 const keyM=body('#1c1e25'),edge=body('#32353f'),tick=body('#f2f4f4');
 /* key with its white mark. right: the mark sits on the right, for the keys to the left of a display */
 const key=(right,h=2.4)=>{const g=new T.Group;g.add(flat(k.rbox(15*S,9*S,.2*S,.9*S,blk,0)));g.add(k.rbox(14.1*S,8.1*S,h*S,.8*S,keyM,.35*S));k.put(g,flat(k.rbox(13*S,7*S,.05*S,.6*S,edge,0)),0,0,h*S);k.put(g,flat(k.rbox(12.6*S,6.6*S,.06*S,.6*S,keyM,0)),0,-.15*S,h*S);k.put(g,flat(k.box(3.4*S,1.1*S,.08*S,tick)),(right?4.7:-4.7)*S,-2.2*S,(h+.08)*S);return g};
 const ICON={bank:x=>{x.fillRect(1.2,.9,2.6,2);x.clearRect(.55,1.55,2.900,2.200);x.fillRect(.7,1.7,2.600,1.900)},menu:x=>{for(const y of [.8,2,3.2]){x.fillRect(.5,y,.7,.6);x.fillRect(1.6,y,2.900,.6)}},hs:x=>{x.lineWidth=.55;x.beginPath();x.arc(2.5,2.300,1.500,Math.PI*.95,Math.PI*2.05);x.stroke();x.fillRect(.6,2,.9,1.400);x.fillRect(3.500,2,.9,1.400);x.beginPath();x.moveTo(3.900,3.300);x.quadraticCurveTo(3.900,4,2.800,4.100);x.stroke()}};
 const fkey=(ic,w=13.8,h=5)=>{const g=new T.Group;g.add(k.rbox(w*S,h*S,1.8*S,.6*S,keyM,.3*S));k.put(g,R.glyph(5,4.4,ICON[ic]),0,0,1.86*S);return g};
 /* red encoder with its ring of 24 lights */
 const enc=(f,p,Z,r,h,plate)=>{const g=new T.Group;if(plate)g.add(flat(k.ring(plate*S,(r+.4)*S,.3*S,k.mat('#9ea2a8',{roughness:.4,metalness:.3,envMapIntensity:.5}))));const m=k.mat('#a80a16',{roughness:.55,metalness:0,envMapIntensity:.4});g.add(lathe([[r,0],[r*.97,h-1.6],[r*.9,h-.4],[r*.82,h],[0,h]],m,48));k.put(g,flat(cyl(r+.35,.12,blk)),0,0,0);k.part('enc',put(f,g,p,Z),{zoom:3.4,press:1});
  const R0=plate?r+1.900:10.5,q=new T.Group,ms=[];for(let i=0;i<24;i++){const a=-Math.PI/2-(i+.5)/24*Math.PI*2,w=k.box((plate?.9:1.9)*S,(plate?.7:1.1)*S,.25*S,white());w.castShadow=false;w.userData.ink=1;w.rotation.z=a;k.put(q,w,Math.cos(a)*R0*S,Math.sin(a)*R0*S,(plate?.35:0)*S);ms.push(w)}k.part('ring',put(f,q,p,Z),{zoom:3.4});
  k.screens.push(s=>{const l=L.led(s);ms.forEach((w,i)=>w.material.color.set(s.spk&&!s.hs?(i%2?'#ffffff':'#3b3e44'):i<l.ring?'#ffffff':'#3b3e44').convertSRGBToLinear())})};
 k.screens.push(s=>{const l=L.led(s);lamps.forEach(([m,on])=>m.material.color.set(on(l)?'#ffffff':'#34373d').convertSRGBToLinear())});
 /* keys and displays. d: list of [display centre, left column, right column], rows: y of the three rows */
 const block=(f,D,rows,Z,o={})=>D.forEach(([x,l,r],d)=>{const bw=o.bw||60,bh=o.bh||35.6,y=o.y??rows[1];const B=[x-bw/2,x+bw/2,y-bh/2,y+bh/2],C=[x-26.8,x+26.8,y-16.1,y+16.1];R.display(f,'disp',B,C,800,(c,W,H,s)=>L.draw(c,W,H,s,d),Z,{zoom:4.4});
  rows.forEach(yy=>{k.part('key',put(f,key(1,o.kh),[l,yy],Z),{zoom:4});k.part('key',put(f,key(0,o.kh),[r,yy],Z),{zoom:4})})});
 /* mains outlet C13 */
 const outlet=()=>{const g=new T.Group,m=glow('#17181a','#17181a'),s=rrs(33.9,30.4,1),cut=(w,h,c)=>[[-w,h],[w,h],[w,-h+c],[w-c,-h],[-w+c,-h],[-w,-h+c]],p=new T.Path;cut(14.300,9.700,4.5).forEach(([x,y],i)=>p[i?'lineTo':'moveTo'](x*S,y*S));p.closePath();s.holes.push(p);g.add(ext(s,5,m,.4));g.add(flat(k.box(32*S,28.500*S,.1*S,blk)));g.add(ext(poly(cut(12,7.400,4).reverse()),4.600,m,.4));for(const [x,y] of [[-6.800,1.700],[6.800,1.700],[0,-2.600]])k.put(g,flat(k.box(2.100*S,5*S,.1*S,blk)),x*S,y*S,5.050*S);return g};
 const inlet=(w,h)=>{const g=new T.Group,i=R.iec(h,w);i.rotation.z=Math.PI/2;g.add(i);return g};
 const usb=()=>{const g=new T.Group;g.add(rb(17.3,7.6,1.2,.3,steel,.15));const u=R.usbA();k.put(g,u,0,0,1.2*S);return g};
 const hdmi=()=>{const g=new T.Group,s=q=>poly([[-7.400,2.800],[7.400,2.800],[7.400,-.600],[5.600,-2.800],[-5.600,-2.800],[-7.400,-.600]].reverse().map(([x,y])=>[x*q,y*q]));g.add(ext(s(1.060),1.400,steel,.2));k.put(g,flat(ext(s(.93),.1,blk,0)),0,0,1.42*S);k.put(g,k.box(10.5*S,1.500*S,.4*S,'#303236'),0,.2*S,1.5*S);return g};
 const sd=(w=24.5)=>{const g=new T.Group;g.add(flat(k.rbox(w*S,3.2*S,.3*S,.3*S,blk,0)));k.put(g,flat(k.box((w-2)*S,.5*S,.1*S,'#4a4d50')),0,.7*S,.3*S);return g};
 const cable=(f,p,Z)=>{const m=R.glyph(6,7,x=>{x.lineWidth=.35;x.beginPath();x.moveTo(1.6,.7);x.lineTo(5,.7);x.lineTo(5,6);x.lineTo(.8,6);x.lineTo(.8,1.700);x.closePath();x.stroke()});put(f,m,p,Z)};
 return{R,lamp,key,fkey,enc,block,outlet,inlet,usb,hdmi,sd,cable}};
window.RIEDEL_RACK23=esp=>k=>{
 const M=RIEDEL_23(k),{R}=M,{T,S,b,L,put,body,glow,blk,steel,rb,cyl,ring,text,flat,lathe,ext,rrs,holeR}=R,F=(x,y)=>[(x-597.5)/2.474,(117.5-y)/2.474],Q=(x,y)=>[(x-543)/2.435,(118.7-y)/2.435],D=79,Z=0;
 const face=body('#343949'),dk=body('#272b38'),ear=k.mat('#2c3b48',{roughness:.6,metalness:.25,envMapIntensity:.5}),lid=k.mat('#3f3e3a',{metalness:.6,roughness:.55,envMapIntensity:.45}),plate=glow('#28343a','#2b373c'),W='#d9dee0';
 /* housing: side walls in the blue of the ears, steel top and bottom */
 const bd=new T.Group;k.put(bd,k.box(441*S,42*S,(D-6)*S,ear),0,0,(-3-(D-6)/2)*S);for(const y of [21.25,-21.25])k.put(bd,k.box(437*S,.7*S,(D-7)*S,lid),0,y*S,(-3.5-(D-7)/2)*S);k.scene.add(bd);k.part('body',bd,{zoom:14,at:[0,0,0]});
 const f=k.face(null,'left',0,0,0),r=k.face(null,'right',0,0,-D*S),tp=k.face(null,'top',0,21.6*S,0);
 for(const [x,z] of [[-205,12],[-120,12],[0,12],[120,12],[205,12],[-205,66],[-70,66],[70,66],[205,66]])put(tp,R.scw(2.2),[x,z],0);
 {const s=rrs(483,43.8,1.2);for(const x of [-233,233])for(const y of [16.1,-16.1])holeR(s,x,y,11.5,7.2,3.2);put(f,ext(s,3.600,ear,.3),[0,0],-4.200)}
 for(const d of [-1,1]){put(f,rb(4,43.6,4,.4,ear,.6),[d*221.5,0],-3.900);const e=k.face(null,d>0?'rear':'front',d*220.6*S,0,0);for(const [z,y] of [[-20,14],[-20,-14],[-62,14],[-62,-14]])put(e,R.scw(2),[d>0?-z:z,y],0)}
 put(f,rb(439.5,43,2.4,.4,face,.4),[0,0],-2.4);
 const rows=[F(0,90.8)[1],F(0,118)[1],F(0,144.8)[1]],X=x=>F(x,0)[0];
 put(f,flat(k.box((esp?X(1101)-X(126):X(879)-X(126))*S,40*S,.12*S,dk)),[(X(126)+X(esp?1101:879))/2,0],0);
 M.block(f,[[252.3,148.2,355],[504.700,403.300,605.500],[755,654.200,857.200],...(esp?[[1006.500,905.500,1107.500]]:[])].map(q=>q.map(X)),rows,.1);
 if(esp){text(f,'RIEDEL',[X(70),F(0,80)[1]],4.200,{a:'left',c:W,z:.2});text(f,'ESP-2324',[X(60),F(0,162)[1]],3,{a:'left',c:W,z:.2})}
 else{
  /* microphone, headset, lights */
  for(const y of [73.2,112.6])put(f,k.box((X(122)-X(57))*S,.5*S,.1*S,blk),[(X(57)+X(122))/2,F(0,y)[1]],.05);
  const cn=k.mat('#2a2c31',{roughness:.45,metalness:.3,envMapIntensity:.5});k.part('micjack',put(f,(()=>{const g=new T.Group;g.add(lathe([[7,0],[7,.8],[6.500,1.200],[5.400,1.200],[5.200,.2]],cn));g.add(flat(cyl(5.200,.12,blk)));g.add(ring(4.300,3.200,.4,k.mat('#8d9096',{metalness:.6,roughness:.35})));return g})(),F(89.600,90.400),0),{zoom:3});
  M.lamp(f,'leds',F(118.800,73.200),.1,l=>l.mic);M.lamp(f,'leds',F(118.800,112.600),.1,l=>l.hs);
  k.part('xlr',put(f,(()=>{const g=R.xlr4();g.scale.set(.94,.94,1);return g})(),F(87.200,139.600),0),{zoom:3.2});R.goose(f,F(89.600,90.400),1);
  M.enc(f,F(947.800,104),0,8.900,14);
  k.part('usb',put(f,(()=>{const g=R.usbA();g.rotation.z=Math.PI/2;g.scale.set(.95,.95,1);const o=new T.Group;o.add(g);return o})(),F(1008.600,90.400),0),{zoom:3.2});put(f,R.usbSign(),F(1008.600,114),.15);
  [['bank',905,'fbank',l=>l.shift],['menu',947.8,'fmenu',l=>l.menu],['hs',991.4,'fhs',l=>l.hs]].forEach(([ic,x,id,on])=>{k.part(id,put(f,M.fkey(ic),F(x,148.4),0),{zoom:3});M.lamp(f,id,F(x,161.500),.1,on)});put(f,k.box((X(1026)-X(882))*S,.5*S,.1*S,blk),[(X(882)+X(1026))/2,F(0,161.500)[1]],.05);M.lamp(f,'leds',F(1026.2,161.5),.1,l=>l.spk);
  k.part('speaker',put(f,(()=>{const g=new T.Group;g.add(k.rbox(42.9*S,32*S,3*S,1*S,body('#17181b'),.5*S));k.put(g,R.grille(1,1,17,i=>i%2?22:23,null,1.78,1.78,.62),0,0,2.95*S);return g})(),F(1077.2,114.8),0),{zoom:4});
  text(f,'RSP-2318',F(1128,160.8),2.5,{a:'right',c:W,z:.15});
 }
 /* ---- rear ---- */
 put(r,rb(437,42.6,.8,.3,lid,.1),[0,0],-.6);put(r,rb(433,37.6,.5,.2,plate,.05),[0,0],.1);const z=.7,rt=(t,x,y,h=2.300,o={})=>text(r,t,Q(x,y),h,{z:z+.05,c:W,...o});
 for(const d of [-1,1])put(r,rb(2.6,42.8,5,.3,ear,.3),[d*221.4,0],-3);
 k.part('acin',put(r,M.inlet(22.6,30.4),Q(51.5,123),z),{zoom:3.6});rt('INPUT',56,80);k.part('acout',put(r,M.outlet(),Q(121,123),z),{zoom:3.6});rt('OUTPUT',127,80);
 rt('INPUT\n100-240 V AC;\n50-60 Hz; 7 A',167,104.500,1.900,{a:'left'});rt('OUTPUT\n100-240 V AC;\n50-60 Hz; 6 A',167,139,1.900,{a:'left'});rt('RIEDEL',290,82,3.600);
 rt('CAUTION\nRISK OF ELECTRIC SHOCK\nDO NOT OPEN',243,88,1.250);rt('Made in Germany',250,150,1.900);{const q=Q(341,91.500);put(r,k.frame(14.500*S,12.500*S,.1*S,.35*S,.1*S,W),q,z);rt('MADE\nIN EEC',341,91.500,2.900)}
 if(esp){const LE=['#c9b018','#1f9a5a'];for(const [y,u] of [[92,1],[119,0]])k.part(u?'expout':'expin',put(r,(()=>{const g=R.rj(16.8,13,u,u?LE:[LE[1],LE[0]]);return g})(),Q(585.6,y+7.500),z),{zoom:3});rt('Exp. Out',585.600,76.500);rt('Exp. In',585.600,149.500);return}
 k.part('gpiin',put(r,(()=>{const g=R.dsub(false);g.scale.set(.88,.88,1);return g})(),Q(404.800,96.300),z),{zoom:3.2});rt('GPI-IN',404.800,76.300);k.part('gpiout',put(r,(()=>{const g=R.dsub(true);g.scale.set(.88,.88,1);return g})(),Q(404.800,135.500),z),{zoom:3.2});rt('GPI-OUT',404.800,154);
 k.part('exp',put(r,R.rj(17.3,14,1,['#c9801f','#c9b018']),Q(474.4,114),z),{zoom:3});k.part('usb2',put(r,M.usb(),Q(474.4,141),z),{zoom:3});rt('EXPANSION',474.4,92.300);rt('USB 2',474.4,156);
 k.part('hdmi',put(r,M.hdmi(),Q(529.3,142.6),z),{zoom:3});rt('HDMI',529.6,106);rt('(future option)',529.6,119);
 k.part('eth1',put(r,R.rj(17.5,14.5,1,R.LED),Q(584.4,99),z),{zoom:3});k.part('eth2',put(r,R.rj(17.5,14.5,0,R.LED),Q(584.4,135),z),{zoom:3});rt('ETH 1',584.4,76.700);rt('ETH 2',584.4,156);{const t=k.text('10/100/1000',{h:1.900*S,color:W});t.rotation.z=Math.PI/2;put(r,t,Q(557.800,117),z+.05)}
 {const g=new T.Group;g.add(rb(108,25.300,.7,1.200,glow('#2b3a41','#30414a'),.2));for(const x of [-49.200,48.700])k.put(g,b.screw(6,0),x*S,-1*S,.7*S);k.part('slot',put(r,g,Q(741.900,104),z),{zoom:5});k.part('slot',put(r,R.rj(16,12.500,1,0),Q(703.700,106.300),z+.7),{zoom:5});k.part('slot',put(r,b.bncs([[0,0]],.8),Q(780.700,108.900),z+.7),{zoom:5});for(const [t,x] of [['MATRIX 1',703.700],['MATRIX 2',780.700]])rt(t,x,87.400,2.300,{z:z+.8})}
 for(const [t,x] of [['S 1',665.200],['S 2',688.900]]){rt(t,x,147);put(r,cyl(.9,.15,body('#1d3a30')),Q(x,155.600),z)}
 k.part('sd',put(r,M.sd(),Q(742,157.4),z),{zoom:3});rt('SDHC',743.500,148);M.cable(r,Q(786.3,151),z+.05);
 for(const [x,a,c,i,j] of [[900,'AUDIO A','AUDIO B','audioa','audiob'],[1040.7,'HEADSET A','HEADSET B','hsa','hsb']]){k.part(i,put(r,R.rj(17,14,1,0),Q(x,104),z),{zoom:3});k.part(j,put(r,R.rj(17,14,0,0),Q(x,136.500),z),{zoom:3});rt(a,x,81);rt(c,x,156)}
 {const g=new T.Group,s=rrs(33.3,29.5,.3);for(let i=-5;i<=5;i++)for(let j=-6;j<=6;j++){const x=j*3.05+(i%2?1.525:0),y=i*2.650;if(Math.abs(x)>15.400||Math.abs(y)>13.600)continue;const p=new T.Path;for(let a=0;a<6;a++){const t=a*Math.PI/3+Math.PI/6;p[a?'lineTo':'moveTo']((x+Math.cos(t)*1.500)*S,(y+Math.sin(t)*1.500)*S)}p.closePath();s.holes.push(p)}g.add(flat(k.box(33*S,29*S,.08*S,blk)));const m=ext(s,.35,k.mat('#7c868a',{metalness:.5,roughness:.45}),.03);k.put(g,m,0,0,.1*S);k.part('vent',put(r,g,Q(971,116),z-.1),{zoom:3.6})}
};
