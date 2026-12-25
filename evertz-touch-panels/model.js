/* Evertz CP-2232E and CP-2116E in mm. Fronts after figure 2-2, backs after figure 2-1, wide front after figure 2-4 of the CP-2116E, colours and knobs after the photos in chapter 7.
   Depth 32 mm after the specifications. Positions: drawing pixels at 170 dpi. */
function EVTModel(k,id){
 const s=.0235,P=AJAParts(k,s),{u,put,rb,cy,bx,rg,flat,NI,NI2,HOLE,BLK,GOLD}=P,T=k.T,G=()=>new T.Group,a=id=='a',c=id=='c',H=88.1,D=32,W=a?482.6:241.3,root=k.group(null,0,0,0),ox=c?6:0;
 const AL=P.paint(a?'#3b3d44':'#2c2d30',.5),TOP=P.paint(a?'#34353a':'#26272a',.5),PLT=P.paint('#8f9294',.5),BZ=P.dk('#1b1c1f',.5),SV=k.mat('#9a9ca0',{metalness:.7,roughness:.4}),KN=P.dk('#121315',.55),YL='#d9cf1a',FN='"Barlow Semi Condensed",Barlow,Arial,sans-serif',z=mm=>({zoom:mm*s*2.2});
 const f=k.face(root,'left',0,0,u(D/2)),r=k.face(root,'right',0,0,-u(D/2)),part=(i,g,o,x,y,zz,opt)=>(put(g,o,x,y,zz),k.part(i,o,opt)),ST=st=>st&&st.m==(a?'a':'b')?st:CPT.start[a?'a':'b'];
 const print=(w,h,px,draw)=>{const e=document.createElement('canvas');e.width=Math.round(w*px);e.height=Math.round(h*px);const x=e.getContext('2d');x.scale(px,px);x.textAlign='center';x.textBaseline='middle';draw(x);const t=new T.CanvasTexture(e);t.encoding=T.sRGBEncoding;t.anisotropy=8;return flat(new T.Mesh(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})))};
 const F=(x,h,w=600)=>x.font=`${w} ${h}px ${FN}`,logo=(x,X,Y,h,col)=>{x.fillStyle=col;x.font=`italic 800 ${h}px ${FN}`;x.fillText('evertz',X,Y)};
 /* front position from the drawing */
 const X=a?p=>(p-758)*.4002:p=>(p-481)*.3305+ox,Y=a?p=>(146.5-p)*.4023:p=>(396.5-p)*.309;
 {const g=G();put(g,rb((a?444:241.3)-3,H-2,D-4,.8,TOP,.3),ox,0,-D+.6);if(c)put(g,rb(436,H-2,D-6,.8,TOP,.3),0,0,-D+2.4);put(f,g,0,0,0);k.part('case',g,z(520))}
 {const slot=(x,y)=>P.rr(10.3,6.8,3.3,x,y),g=G(),wide=a||c;if(wide)g.add(P.holed(P.rr(482.6,H,1),[[-1,1],[-1,-1],[1,1],[1,-1]].map(([p,q])=>slot(p*233.2,q*37.6)),4,AL,.4));else g.add(rb(W,H,4,1,AL,.4));put(f,g,0,0,-4);k.part('plate',g,z(a||c?560:300));
  if(wide)for(const q of[-1,1])for(const v of[-1,1])part('ears',f,P.fr(11.6,8.1,.25,.6,3.8,NI2),q*233.2,v*37.6,0,z(70))}
 /* touch screens */
 const scr=(n,x,y,w,h,iw,ih)=>{const g=G();g.add(rb(w,h,1.8,5,BZ,.7));put(g,P.fr(w+1.4,h+1.4,1,1,5.4,SV),0,0,-.1);put(g,k.screen(u(iw),u(ih),900,(x,W0,H0,st)=>{const v=ST(st);CPT.draw(x,W0,H0,v?.D?.[n]||null)}),0,0,1.86);part('d'+(n+1),f,g,x,y,0,z(135))};
 if(a){scr(0,X(396.5),Y(124),103.6,64.4,97.6,57.2);scr(1,X(1120),Y(124),103.6,64.4,97.6,57.2)}else scr(0,X(340.5),Y(366),111.6,62.8,104.8,57);
 /* LCD buttons */
 const wrap=(x,t,w,h)=>{const L=String(t).split('\n'),n=L.length,m=Math.min(h/(n+.35),w/(Math.max(...L.map(l=>l.length),2)*.66));x.font=`700 ${m}px "DejaVu Sans Mono",Menlo,Consolas,monospace`;x.textAlign='center';x.textBaseline='middle';L.forEach((l,i)=>x.fillText(l,w/2,h/2+(i-(n-1)/2)*m*1.03,w*.97))};
 const key=(i,cw,ch)=>{const g=G();g.add(rb(cw-.8,ch-.8,5,.8,P.paint('#34373c',.45),.9));put(g,rb(cw*.72,ch*.74,.3,.4,BLK,.1),0,0,4.95);put(g,k.screen(u(cw*.655),u(ch*.655),110,(x,W0,H0,st)=>{const v=ST(st)?.K?.[i];x.fillStyle=v?.[1]||'#4a4745';x.fillRect(0,0,W0,H0);if(v?.[0]){x.fillStyle=v[2]||'#111';wrap(x,v[0],W0,H0)}}),0,0,5.3);return g};
 const n=a?32:16,cl=a?8:4,cw=a?20.45:22.2,ch=a?18.75:18.7,kx=a?X(757.5):X(689.5),ky=a?Y(149):Y(398),SP=a?{26:'kSrc',27:'kDst',28:'kDn',29:'kUp',30:'kClr',31:'kTake',15:'kLev',23:'kMore'}:{0:'kSrc',1:'kDst',2:'kTie',4:'kLev',5:'kInfo',10:'kClr',11:'kMore',12:'kDn',13:'kUp',15:'kTake'};
 put(f,rb(cw*cl+2,ch*4+2,1.6,.8,BLK,.2),kx,ky,0);
 for(let i=0;i<n;i++)part(SP[i]||'keys',f,key(i,cw,ch),kx+(i%cl-(cl-1)/2)*cw,ky+(1.5-(i/cl|0))*ch,1,{press:1.1*s,...z(SP[i]?85:190)});
 /* knobs */
 const knob=()=>{const g=G();g.add(cy(7,1.2,KN,{top:6.7}));put(g,cy(6.6,4,KN,{top:6.2}),0,0,1.2);const q=G();for(let i=0;i<18;i++){const t=i*Math.PI/9;put(q,rb(1.2,1.2,10,.3,KN,.1),Math.cos(t)*5,Math.sin(t)*5,0)}q.add(cy(5.1,10,KN,{top:4.8}));put(g,q,0,0,5);put(g,cy(4.4,.4,P.dk('#1d1f22',.4),{top:4}),0,0,15);return g};
 (a?[295,361,428,494,1022,1088,1155,1221]:[213,299,387,473]).forEach((p,i)=>part(i==0?'s1':i==3?'s4':i==4?'s5':'sk',f,knob(),X(p),a?Y(234):Y(506),0,{press:.8*s,...z(75)}));
 /* USB on the front */
 for(const[i,p,q]of a?[['usbf',221,85],['usbf',221,164],['usbf',1291,85],['usbf',1291,164]]:[['usbf',145,360],['usbf',145,446]]){const g=P.usba(0,'#1b1c1e');g.rotation.z=Math.PI/2;part(i,f,g,X(p),Y(q),0,z(62))}
 part('hole',f,flat(cy(.8,.1,HOLE)),a?X(974):X(528),a?Y(239):Y(434),.02,z(60));
 {const PW=a||c?482.6:W;put(f,print(PW,H,7,x=>{const t=(v,X0,Y0)=>x.fillText(v,X0+PW/2,H/2-Y0),q=(p,v,n,h1,h2)=>{x.fillStyle='#e8eaec';F(x,h1,500);t('Quartz',X(p),Y(v));x.fillRect(X(p)+PW/2-h1*1.45,H/2-Y(v)+h1*.52,h1*2.9,.35);F(x,h2);t(n,X(p),Y(v)-h1*.95)};if(c)logo(x,-221.5+PW/2,H/2+27,6.6,YL);else a?logo(x,X(196)+PW/2,H/2-Y(219),6.6,YL):logo(x,X(208)+PW/2,H/2-Y(480),6,YL);a?q(1335,211,'CP-2232E',5.2,2.7):q(511,481,'CP-2116E',4.8,2.6)}),0,0,.06)}
 /* back */
 const BW=a?444:236,BH=80,xs=a?444/1227:236/505,ys=a?80/219:80/172,Q=a?p=>(717.5-p)*-xs:p=>(p-341.5)*xs-ox,R=a?v=>(404.5-v)*ys:v=>(290-v)*ys;
 {const g=rb(BW,BH,1.4,.4,PLT,.2);put(r,g,a?0:-ox,0,-1);k.part('plateb',g,z(a?460:260))}
 const L=a?{sa:1027,sb:1136,joy:1248,sy:331,ea:959,eb:1029,ey:476,u:1115,uy:[463,491],d1:1192,d2:1247,dy:485,g:1275,h:1220,lg:[171,500],sc:[[121,308],[422,308],[1316,308],[121,501],[407,501],[1316,501]]}:{sa:372,sb:451,joy:530,sy:228,ea:360,eb:410,ey:349,u:470,uy:[338,359],d1:522,d2:561,dy:347,g:580,h:541,lg:[137,365],sc:[[101,214],[581,214],[101,366],[581,366]]};
 const ds=(i,p,male)=>{const g=P.dsub(9,17.5,12.6);if(male)for(let n=0;n<9;n++)put(g,cy(.5,3.4,GOLD,{seg:12}),(n<5?n-2:n-6.5)*2.77,n<5?1.42:-1.42,.4);part(i,r,g,Q(p),R(L.sy),.4,z(75))};ds('serA',L.sa);ds('serB',L.sb);ds('joy',L.joy,1);
 for(const[i,p]of[['ethA',L.ea],['ethB',L.eb]])part(i,r,P.rj45(16.6,14.2,'#8a5a1c','#3f7a2a'),Q(p),R(L.ey),.4,z(70));for(const v of L.uy)part('usbr',r,P.usba(0,'#1b1c1e'),Q(L.u),R(v),.4,z(60));
 for(const p of[L.d1,L.d2]){const g=G();g.add(cy(5.9,1.4,NI2,{seg:32}));put(g,rg(5,3.2,6.4,NI),0,0,1.2);put(g,cy(3.2,.1,HOLE),0,0,1.6);put(g,cy(1.1,5,NI,{seg:16}),0,0,1.6);part('dc',r,g,Q(p),R(L.dy),.4,z(70))}
 for(const[p,v]of L.sc)put(r,P.screw(2.1,.8,'#a9acae'),Q(p),R(v),.4);put(r,P.screw(1.9,.8,'#a9acae'),Q(L.h),R(L.dy),.4);
 put(r,print(500,BH,7,x=>{const col='#14171a';x.fillStyle=col;const o=250,t=(v,p,y,h=2.3)=>{F(x,h);x.fillText(v,p+o,BH/2-y)};const sy=R(L.sy)+8.4;t('SERIAL A',Q(L.sa),sy);t('SERIAL B',Q(L.sb),sy);t('JOYSTICK/GPIO',Q(L.joy),sy);const ey=R(L.ey);t('ETHERNET A',Q(L.ea),ey+12,2);t('10/100/1000',Q(L.ea),ey+9.6,1.9);t('ETHERNET B',Q(L.eb),ey+12,2);t('10/100',Q(L.eb),ey+9.6,1.9);for(const p of[L.ea,L.eb]){t('ACT',Q(p)-5.6,ey-9,1.8);t('LINK',Q(p)+5.6,ey-9,1.8)}t('USB',Q(L.u),R(L.uy[0])+5,2.3);t('12VDC',Q(L.h),R(L.dy)+10.2,2.3);
  x.strokeStyle=col;x.lineWidth=.35;for(const[p,q]of[[L.d1,1],[L.d2,-1]]){x.beginPath();x.moveTo(Q(p)+o,BH/2-R(L.dy)-7.2);x.lineTo(Q(p)+o,BH/2-R(L.dy)-10.2);x.lineTo(Q(L.h)+o-q*4,BH/2-R(L.dy)-10.2);x.stroke()}const A=Q(L.g)+o+1,B=BH/2-R(L.dy)+1;[2.2,1.4,.7].forEach((w,i)=>{x.beginPath();x.moveTo(A-w,B+i);x.lineTo(A+w,B+i);x.stroke()});x.beginPath();x.moveTo(A,B);x.lineTo(A,B-2);x.stroke();logo(x,Q(L.lg[0])+o+2,BH/2-R(L.lg[1]),5.6,col)}),0,0,.45);
}
