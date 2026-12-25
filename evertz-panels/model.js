/* Evertz CP-1024E, CP-2272E, CP-1040E in mm. Fronts after figure 4-1 of each manual, backs after figure 2-1, colours, ears and knobs after the photo in figure 1-1.
   Drawing pixels: CP-1024E .228 mm wide and .2046 high (front), .228 (back); CP-2272E .232 (front), .2175 (back); CP-1040E .2413 (front), .219 (back). */
function EVPModel(k,id){
 const s=.0235,P=AJAParts(k,s),{u,put,rb,cy,bx,rg,flat,NI,NI2,HOLE,BLK,GOLD}=P,T=k.T,G=()=>new T.Group,a=id=='a',b=id=='b',c=id=='c',H=b?88.1:44.4,D=a?89:b?99.3:62,W=a?456:b?435:439,root=k.group(null,0,0,0);
 const AL=P.paint(c?'#2c2e2d':'#4a4b4e',.5),TOP=P.paint(c?'#2a2c2b':'#5d5f61',.45),PLT=P.paint('#8f9294',.5),BZ=P.dk(c?'#151617':'#26282a',.55),KN=P.dk('#17181a',.5),YL='#e8da1c',FN='"Barlow Semi Condensed",Barlow,Arial,sans-serif',z=mm=>({zoom:mm*s*2.2});
 const f=k.face(root,'left',0,0,u(D/2)),r=k.face(root,'right',0,0,-u(D/2)),part=(i,g,o,x,y,zz,opt)=>(put(g,o,x,y,zz),k.part(i,o,opt));
 const print=(w,h,px,draw)=>{const e=document.createElement('canvas');e.width=Math.round(w*px);e.height=Math.round(h*px);const x=e.getContext('2d');x.scale(px,px);x.textAlign='center';x.textBaseline='middle';draw(x);const t=new T.CanvasTexture(e);t.encoding=T.sRGBEncoding;t.anisotropy=8;return flat(new T.Mesh(new T.PlaneGeometry(u(w),u(h)),new T.MeshBasicMaterial({map:t,transparent:true,toneMapped:false,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-2})))};
 const F=(x,h,w=600)=>x.font=`${w} ${h}px ${FN}`,logo=(x,X,Y,h,col)=>{x.fillStyle=col;x.font=`italic 800 ${h}px ${FN}`;x.fillText('evertz',X,Y)};
 const ST=(st)=>st&&st.m==id?st:null;
 /* ---- case, ears ---- */
 {const g=G();put(g,rb(c?430:b?430:445,H-1.6,D-4,.8,TOP,.3),0,0,-D+1);if(c){const h=print(400,D-16,5,x=>{x.fillStyle='#050606';for(let i=0;i*5<398;i++)for(let j=0;j*4.4<D-18;j++){x.beginPath();x.arc(2.5+i*5+(j%2)*2.5,2.4+j*4.4,1.1,0,7);x.fill()}});h.rotation.x=-Math.PI/2;put(g,h,0,H/2-.75,-D/2)}put(f,g,0,0,0);k.part('case',g,z(620))}
 const ear=(w,x0,hs,y)=>{for(const q of[-1,1]){const e=P.holed(P.rr(w,H-(b?1:2),1.2),hs.map(v=>P.rr(b?9:10.5,6.8,3.3,0,v)),2.6,c?AL:P.paint('#5e6063',.45),.2);part('ears',f,e,q*x0,0,-2.8,z(90))}};
 if(a)ear(20,W/2+7,[15.6,-15.6]);if(b)ear(26,W/2+12,[38,-38]);
 /* ---- front plate ---- */
 {const g=G();if(c)g.add(P.holed(P.rr(482.6,H,1.5),[[-1,1],[-1,-1],[1,1],[1,-1]].map(([p,q])=>P.rr(9.8,6.8,3.3,p*232.6,q*16)),3,AL,.2));else g.add(rb(W,H,3,.8,AL,.25));
  if(b){for(const q of[-1,1]){put(g,rb(W-2,6.4,2.4,1,P.paint('#74777a',.4),.3),0,q*40.4,2.4);put(g,rb(4,H-1,8,.8,P.paint('#5f452a',.5),.3),q*(W/2+.2),0,-3)}}
  if(a){const n=[78,136,194,775,891,1008,1124,1240,1357,1473,1589];for(const p of n)for(const q of[-1,1])put(g,flat(rb(8.4,1.7,.1,.8,HOLE)),(p-1000)*.228,q*20.9,3)}
  put(f,g,0,0,-3);k.part('plate',g,z(520))}
 /* ---- lit key: black surround, lens that shows text ---- */
 const wrap=(x,t,w,h)=>{const L=String(t).split('\n'),n=L.length,m=Math.min(h/(n+.35),w/(Math.max(...L.map(l=>l.length),3)*.56));x.font=`700 ${m}px Arial,Helvetica,sans-serif`;x.textAlign='center';x.textBaseline='middle';L.forEach((l,i)=>x.fillText(l,w/2,h/2+(i-(n-1)/2)*m*1.02,w*.96))};
 const lens=(w,h,i,col)=>k.screen(u(w),u(h),Math.round(w*7),(x,W0,H0,st)=>{const v=ST(st);x.globalAlpha=1;const q=v?v.col?.[i]||(v.blank??'#23262a'):col;x.fillStyle=q;x.fillRect(0,0,W0,H0);const t=v?.lab?.[i];if(t){x.fillStyle=v.ink?.[i]||(/^#(2|1|0)/.test(q)?'#f3f5f6':'#0c0e10');wrap(x,t,W0,H0)}});
 const key=(i,cw,ch,lw,lh,col,soft)=>{const g=G();g.add(rb(cw-.7,ch-.7,3,soft?1.8:.7,BZ,.5));if(soft){put(g,rb(lw+1.6,lh+1.6,3.4,1.2,P.paint('#c9d3cc',.35),.4),0,0,1.2);put(g,lens(lw,lh,i,col),0,0,4.68)}else{put(g,P.fr(lw+1.8,lh+1.8,.9,1,.6,P.dk('#0b0c0d',.5)),0,0,3);put(g,lens(lw,lh,i,col),0,0,3.06)}return g};
 const knob=(R,h,mk)=>{const g=G();g.add(cy(R*1.06,1.6,KN));put(g,cy(R,h*.42,KN,{top:R*.94}),0,0,1.6);const n=G();for(let i=0;i<20;i++){const t=i*Math.PI/10,q=rb(1.1,1.1,h*.56,.3,KN,.1);put(n,q,Math.cos(t)*R*.8,Math.sin(t)*R*.8,0)}n.add(cy(R*.82,h*.56,KN,{top:R*.78}));put(g,n,0,0,1.6+h*.4);if(mk)put(g,flat(bx(.7,R*.5,.1,P.ink('#d5d8d9'))),0,R*.45,1.7+h*.96);return g};
 const win=(i,w,h)=>{const g=G();g.add(P.fr(w+2.2,h+2.2,1.2,1.2,.8,P.paint(b?'#26282a':'#6b6e70',.4)));put(g,k.screen(u(w),u(h),420,(x,W0,H0,st)=>{x.fillStyle='#050608';x.fillRect(0,0,W0,H0);const v=ST(st),L=v?.win?.[i];if(!L)return;const n=Math.max(9,L.length+1),q=H0/n;x.font=`600 ${q*.72}px ui-monospace,Menlo,Consolas,monospace`;x.textAlign='left';x.textBaseline='middle';L.forEach((l,j)=>{const on=l[0]=='>',t=l.replace(/^>/,'');if(on){x.fillStyle='#2f6fd0';x.fillRect(0,j*q+q*.35,W0,q)}x.fillStyle=on?'#fff':'#dfe6ea';x.fillText(t,W0*.03,(j+.88)*q,W0*.95)})}),0,0,.25);return g};
 if(a){
  const X=p=>(p-1000)*.228,Y=p=>(108.5-p)*.2046,GR=['#8fd394','#8fd394','#8fd394','#8fd394'],TP=['#33f32a','#86d98a','#7ed283','#86d98a','#86d98a','#33f32a','#33f32a','#33f32a','#4ff047','#4ff047','#86d98a','#7ed283','#33f32a','#33f32a','#33f32a','#4ff047','#33f32a','#33f32a','#4ff047','#86d98a'];
  put(f,print(W,H,8,x=>{x.fillStyle='#f0f2f2';F(x,2.3);const t=(v,p,q)=>x.fillText(v,X(p)+W/2,H/2-Y(q));t('USB',71,63);F(x,1.9);t('PSU',124,31);t('FAULT',112,95);t('WARNING',113,126);t('COMM',112,157);F(x,2.4);t('MENU',1006,57);logo(x,X(275)+W/2,H/2-Y(188),6.4,YL);x.fillStyle='#f0f2f2';F(x,5,500);t('Quartz',1006,166);x.fillRect(X(975)+W/2,H/2-Y(182),X(1037)-X(975),.4);F(x,2.4);t('CP-1024E',1006,193);
   x.strokeStyle='#e4e7e8';x.lineWidth=.55;for(const L of[[[208,55],[242,55]],[[205,143],[228,130],[242,130]],[[681,55],[716,55]],[[681,130],[694,130],[718,143]]]){x.beginPath();L.forEach(([p,q],i)=>x[i?'lineTo':'moveTo'](X(p)+W/2,H/2-Y(q)));x.stroke()}}),0,0,.06);
  {const g=P.usba(0,'#1b1c1e');g.rotation.z=Math.PI/2;part('usb',f,g,X(71),Y(107),0,z(70))}
  const L=(i,p,q,on)=>{const g=G();g.add(rb(4.4,2.4,.5,.4,HOLE));put(g,k.screen(u(3.8),u(1.8),40,(x,w,h,st)=>{const v=ST(st)?.led?.[on];x.fillStyle=v||'#1c2022';x.fillRect(0,0,w,h)}),0,0,.55);part(i,f,g,X(p),Y(q),0,z(45))};
  L('psuL',112,45,0);L('psuL',136,45,1);L('fanL',112,77,2);L('fanL',136,77,3);L('fltL',112,109,4);L('wrnL',112,140,5);L('comL',112,170,6);
  part('tl',f,knob(6.6,15,1),X(189),Y(55),0,z(70));part('bl',f,knob(6.6,15,1),X(189),Y(150),0,z(70));part('tr',f,knob(6.6,15,1),X(734),Y(55),0,z(70));part('br',f,knob(6.6,15,1),X(734),Y(150),0,z(70));part('menu',f,knob(6.6,15,1),X(1006),Y(103),0,z(80));
  [307,461,616].forEach((p,i)=>part('w'+(i+1),f,win(i,29.4,29.2),X(p),Y(95),0,z(90)));
  [[815,64],[903,64],[815,156],[903,156]].forEach(([p,q],i)=>part(['b1','b2','b3','b4'][i],f,key(i,16.4,16.4,11.8,11.8,GR[i],1),X(p),Y(q),0,{press:1.2*s,...z(80)}));
  for(let i=0;i<20;i++)part('keys',f,key(4+i,16.4,16.4,11.8,11.8,TP[i],1),X(1108+88.3*(i%10)),Y(i<10?64:156),0,{press:1.2*s,...z(150)});
 }
 if(b){
  const X=p=>(p-945)*.232,Y=p=>(230-p)*.227;put(f,rb(361.5,75.5,1.2,1,BLK,.2),X(812.8),Y(230),0);
  for(let i=0;i<72;i++)part('keys',f,key(i,20,18.6,13.6,11.6,'#fdf52a'),X(81+86.1*(i%18)),Y([107,189,271,353][i/18|0]),1,{press:1*s,...z(170)});
  part('w1',f,win(0,31,28.6),X(1694),Y(156),0,z(95));part('w2',f,win(1,31,28.6),X(1694),Y(303),0,z(95));
  ['t1','m2','m3','b4'].forEach((i,n)=>part(i,f,knob(6.8,14,1),X(1827),Y([107,188,270,352][n]),0,z(80)));
  put(f,print(70,80,8,x=>{const t=(v,p,q)=>x.fillText(v,(p-1744)*.232+35,40+(q-230)*.227);logo(x,(1750-1744)*.232+35,40+(80-230)*.227,5,YL);x.fillStyle='#f0f2f2';F(x,4.4,500);t('Quartz',1748,380);x.fillRect((1720-1744)*.232+35,40+(392-230)*.227,14,.35);F(x,2.1);t('CP-2272E',1806,391)}),X(1744),0,.06);
 }
 if(c){
  const X=p=>(p-1000)*.2413,Y=p=>(250-p)*.2413,C4=['#33e79a','#ff4a34','#0b8dff','#ffffff'];
  for(let g=0;g<4;g++)put(f,rb(99,38,1,.8,BLK,.2),X([165,612,1059,1506][g]+163),0,0);
  for(let i=0;i<40;i++){const q=i%20,g=q/5|0;part(i==19?'k20':i==39?'k40':'keys',f,key(i,19.6,18.7,13.4,11.4,C4[g]),X([165,612,1059,1506][g]+81.5*(q%5)),Y(i<20?211:289),.8,{press:1*s,...z(i%20==19?90:160)})}
  part('hole',f,flat(cy(.8,.1,HOLE)),X(1446),Y(295),.05,z(60));
  put(f,print(482,44,8,x=>{logo(x,241+X(66),22-Y(247),6.6,YL);x.fillStyle='#e9ebea';F(x,4.8,500);x.fillText('Quartz',241+X(1938),22-Y(236));x.fillRect(241+X(1905),22-Y(247),16.4,.35);F(x,2.6);x.fillText('CP-1040E',241+X(1938),22-Y(260))}),0,0,.06);
 }
 /* ---- back ---- */
 const q=a?.228:b?.2175:.219,yc=a?98:b?759:454,X=p=>(p-1000)*q,Y=p=>(yc-p)*q,BW=a?454:b?433:437;put(r,rb(BW,H-1.6,1.6,.4,PLT,.2),0,0,-1);
 const scr=(p,v)=>put(r,P.screw(2.2,.9,'#a9acae'),X(p),Y(v),.6);
 const iec=(rot,fu)=>{const g=G(),o=[[-10,7.5],[-12,5.5],[-12,-7.5],[12,-7.5],[12,5.5],[10,7.5]].reverse();g.add(rb(fu?31:34.5,fu?35:33.5,1.8,1.4,BLK,.3));const e=G();e.add(P.holed(P.rr(27.5,fu?20:22,1.6),[o],3,BLK,.3));put(e,bx(23,14,.1,HOLE),0,0,.4);for(const[x,y]of[[-6.2,1.6],[6.2,1.6],[0,-3.6]])put(e,bx(1.8,4.4,3.2,NI),x,y,.3);put(g,e,0,fu?-6:0,1.2);if(fu){const d=G();d.add(rb(27,10,1.4,.8,BZ,.3));put(d,P.text('FUSE',3,{color:'#d8d8d4'}),0,0,1.5);put(g,d,0,10.4,1.6)}g.rotation.z=rot;const w=G();w.add(g);return w};
 const col='#14171a',lab=(x,t,p,v,h=2.1)=>{F(x,h);x.fillText(t,X(p)+BW/2,H/2-Y(v))};
 put(r,print(BW,H,8,x=>{x.fillStyle=col;const L=(...n)=>lab(x,...n),E=(p,v,p2,v2)=>{logo(x,X(p)+BW/2,H/2-Y(v),5.6,col);L('MICROSYSTEMS LTD.',p2,v,2.7);L('MADE IN CANADA',p2-8,v2,1.8)};
  const tri=(p,v)=>{x.strokeStyle=col;x.lineWidth=.3;const A=X(p)+BW/2,B=H/2-Y(v);x.beginPath();x.moveTo(A-4,B+3.4);x.lineTo(A+4,B+3.4);x.lineTo(A,B-3.6);x.closePath();x.stroke();x.strokeRect(A-1.7,B+.4,3.4,1.5);x.beginPath();x.moveTo(A-2.4,B+1.15);x.lineTo(A+2.4,B+1.15);x.stroke()},gnd=(p,v)=>{x.strokeStyle=col;x.lineWidth=.45;const A=X(p)+BW/2,B=H/2-Y(v);[2.6,1.7,.8].forEach((w,i)=>{x.beginPath();x.moveTo(A-w/1.2,B+i*1);x.lineTo(A+w/1.2,B+i*1);x.stroke()})};
  if(a){E(106,40,245,57);[['SERIAL C',138,103],['SERIAL B',290,103],['SERIAL A',443,103],['SETUP',676,97],['ETHERNET A',761,87],['ETHERNET B',850,87],['JOYSTICK',1051,103],['12VDC',1211,170]].forEach(n=>L(...n));for(const p of[738,826])L('COL',p,172,1.8);for(const p of[785,873])L('LN/ACT',p,172,1.8);tri(1699,66);L('FUSE T1AL250V',1699,89);['For continued','protection against','risk of fire only replace','with correct fuse type'].forEach((t,i)=>L(t,1699,107+i*12,1.6));gnd(1245,134);F(x,7);x.font='600 7.4px Arial';x.fillText('CE',X(33)+BW/2,H/2-Y(98))}
  if(b){E(447,622,586,638);L('MODEL CP-2272E',777,625,2.7);[['Q-LINK 1',917,827],['Q-LINK 2',1005,827],['ETHERNET A',1115,822],['ETHERNET B',1239,822],['SERIAL',1404,841],['JOYSTICK',1574,841],['USB',1739,822],['Terminate end of line in 75\u03A9',961,918]].forEach(n=>L(...n));tri(315,744);L('FUSES TA5L250V',315,767);['For continued','protection against','risk of fire only replace','with correct fuse type'].forEach((t,i)=>L(t,315,785+i*12,1.6));x.font='600 7.4px Arial';x.fillText('CE',X(284)+BW/2,H/2-Y(926))}
  if(c){E(166,382,300,398);L('model CP-1040E',452,384,2.4);[['12VDC',226,438],['ETHERNET A',1068,451,1.9],['ETHERNET B',1159,451,1.9],['SERIAL',1435,463],['JOYSTICK',1587,463],['USB',1724,457]].forEach(n=>L(...n));for(const p of[1046,1137])L('10/100',p,542,1.6);for(const p of[1094,1184])L('LINK',p,542,1.6);x.strokeStyle=col;x.lineWidth=.35;for(const[p,g]of[[183,205],[268,247]]){x.beginPath();x.moveTo(X(p)+BW/2,H/2-Y(451));x.lineTo(X(p)+BW/2,H/2-Y(440));x.lineTo(X(g)+BW/2,H/2-Y(440));x.stroke()}gnd(143,488);gnd(309,488);x.font='600 7.4px Arial';x.fillText('CE',X(78)+BW/2,H/2-Y(438))}
 }),0,0,.7);
 const ds=(i,p,v,male)=>{const g=P.dsub(9,17.5,12.6);if(male)for(let n=0;n<9;n++)put(g,cy(.5,3.4,GOLD,{seg:12}),(n<5?n-2:n-6.5)*2.77,n<5?1.42:-1.42,.4);part(i,r,g,X(p),Y(v),.7,z(75))},rj=(i,p,v)=>part(i,r,P.rj45(16.6,14.2,'#8a5a1c','#3f7a2a'),X(p),Y(v),.7,z(70)),dc=(p,v)=>{const g=G();g.add(cy(5.9,1.6,NI2,{seg:32}));const n=cy(5,2.4,NI,{seg:6});put(g,n,0,0,1.4);put(g,rg(4,2.8,6,NI),0,0,3);put(g,cy(2.8,.1,HOLE),0,0,3.9);put(g,cy(1,3.6,NI,{seg:16}),0,0,3.9);part('dc',r,g,X(p),Y(v),.7,z(70))},usb=(p,v)=>{const g=P.usba(0,'#1b1c1e');g.rotation.z=Math.PI/2;part('usb',r,g,X(p),Y(v),.7,z(60))};
 if(a){ds('serC',138,142);ds('serB',290,142);ds('serA',443,142);ds('joy',1051,142,1);
  {const g=G();g.add(rb(20,5.6,2.4,.3,BLK,.1));for(let i=0;i<4;i++)put(g,P.text('1024'[i],3.3,{color:'#ff4434',w:500}),(i-1.5)*4.8,0,2.5);part('num',r,g,X(587),Y(140),.7,z(65))}
  {const g=G();g.add(cy(6.4,2,NI2,{seg:6}));put(g,cy(4.4,3,NI,{seg:32}),0,0,2);put(g,cy(3,5,NI2,{seg:24}),0,0,5);put(g,bx(3.6,.6,.1,HOLE),0,0,10);put(g,bx(.6,3.6,.1,HOLE),0,0,10);part('setup',r,g,X(676),Y(133),.7,z(60))}
  rj('eth',761,131);rj('eth',850,131);dc(1211,125);part('ac',r,iec(0,1),X(1857),Y(98),.7,z(95));for(const p of[30,1970])for(const v of[40,157])scr(p,v)}
 if(b){for(const v of[687,863])part('ac',r,iec(-Math.PI/2),X(147),Y(v),.7,z(110));part('ql',r,P.bnc(14),X(916),Y(871),.7,z(80));part('ql',r,P.bnc(14),X(1004),Y(871),.7,z(80));rj('eth',1116,870);rj('eth',1239,870);ds('ser',1404,881);ds('joy',1574,881,1);usb(1739,870);for(const p of[30,1970])for(const v of[624,900])scr(p,v);scr(230,604);scr(65,770)}
 if(c){dc(183,484);dc(268,484);rj('eth',1068,497);rj('eth',1159,497);ds('ser',1435,497);ds('joy',1587,497,1);usb(1724,497);for(const p of[30,95,1000,1904,1970])for(const v of[382,526])scr(p,v)}
}
