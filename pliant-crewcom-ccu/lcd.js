/* Display of the Pliant CrewCom CCU-22 and CCU-44, 512 x 128 dots. Drawn after figures 4 to 32 of the manual.
   CCULCD(g, w, h, s): s is the state from sim.js; without a state the home screen of figure 4 shows. */
const CCUPK=[['900','Director','Celeste','RT900-1','Pack 903'],['900','LITES 2','Cliff','RT900-1','Pack 902'],0,['2.4','Prod 1','Rebecca','RT2400-1','Pack 2404'],['900','Front','Howard','RT900-2','Pack 901',1],['900','LITES 3','Martin','RT900-1','Pack 910'],['2.4','Audio','Ziggy','RT2400-1','Pack 2413'],['2.4','Prod 2','Roz','RT2400-1','Pack 2427'],0,
 0,['900','LITES 1','Nathan','RT900-2','Pack 905'],['900','Prod 3','Jack','RT900-3','Pack 917'],['900','PrdMgr','Moira','RT900-3','Pack 919'],0,['900','CstmDsgn','Norman','RT900-2','Pack 909'],['900','A. Director','Kenneth','RT900-2','Pack 906'],['900','Tech','Richie','RT900-3','Pack 908',1],['2.4','STGMGR','Madeline','RT2400-1','Pack 2426']];
function CCULCD(g,W,H,s={}){
 const BG='#b5d2ef',K='#000',F='"Nunito","Varela Round",Barlow,Arial,sans-serif';g.save();g.setTransform(W/512,0,0,H/128,0,0);
 const box=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(x,y,w,h)},t=(q,x,y,z=18,c=K,a='left',w=700,mx)=>{g.fillStyle=c;g.textAlign=a;g.textBaseline='middle';g.font=`${w} ${z}px ${F}`;g.fillText(q,x,y,mx)},
 rr=(x,y,w,h,r,c,st)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);if(c){g.fillStyle=c;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=1.6;g.stroke()}},
 tick=(x,y)=>{g.strokeStyle=K;g.lineWidth=1.8;g.beginPath();g.moveTo(x,y);g.lineTo(x+3.5,y+5);g.lineTo(x+11,y-6);g.stroke()},
 head=q=>{box(0,0,512,27,K);t(q,4,14,21.5,BG,'left',700,500)};
 box(0,0,512,128,s.off?'#26333f':BG);if(s.off){g.restore();return}
 const v=s.v||{t:'home',n:1},Y=[39,65,90,114];
 if(v.t=='home'){const w=512/9;CCUPK.forEach((p,i)=>{const x=(i%9)*w,y=i<9?0:64;if(p&&p[5])box(x,y,w,64,K);const c=p&&p[5]?BG:K;if(!p){box(x+2,y+32,w-5,2.4,K)}else{t('99',x+1,y+6,10,c,'left',500);[4,7,11,15,19].forEach((h,j)=>box(x+2+j*4,y+21-(j?h:3),3,j?h:3,c));
   if(v.n==1){box(x+27,y+7.5,26,11,c);box(x+28.2,y+8.7,23.6,8.6,p[5]?K:BG);for(let j=0;j<5;j++)box(x+30+j*4.2,y+10,3.4,6,c);box(x+53,y+10.5,2,5,c);t(p[0],x+w/2,y+27,12,c,'center',800);t(p[1],x+3,y+42,12,c,'left',500,w-5);t(p[2],x+3,y+55,12,c,'left',500,w-5)}
   else{g.strokeStyle=c;g.lineWidth=1;g.strokeRect(x+25.5,y+6.5,27,12);t('9:50',x+39,y+13,11,c,'center',500);t('-36 dBm',x+w/2,y+29,10.5,c,'center',500);t(p[3],x+w/2,y+44,11.5,c,'center',500,w-5);t(p[4],x+2,y+56.5,10.5,c,'left',600,w-4)}}});
  for(let i=1;i<9;i++)box(i*w-.5,0,1,128,'#5b7186');box(0,63.5,512,1,'#5b7186')}
 else if(v.t=='none'){head(v.h);t(v.m||'The manual does not picture this page.',256,62,15,K,'center',600,500);t('See the list below the display.',256,86,15,K,'center',600)}
 else if(v.t=='msg'){head(v.h);v.l.forEach((q,i)=>t(q,6,40+i*19.5,v.z||12.5,K,'left',700,500))}
 else if(v.t=='list'){head(v.h);const n=v.i;[-1,0,1,2].forEach((d,r)=>{const q=v.l[n+d];if(!q)return;if(!d)rr(3.5,53.5,Math.min(330,g.measureText('').width+q.length*10.4+24),23,5,K);t(q,10,Y[r],17.5,d?K:BG,'left',700,480)});box(506,31,1,90,K);box(505,31+75*n/Math.max(1,v.l.length-1),3,15,K)}
 else if(v.t=='files'){head(v.h);v.l.forEach((q,i)=>{if(i==v.i)rr(4,29,190,23,5,K);t(q,8,41+i*24,17.5,i==v.i?BG:K)});box(196.5,31,1.2,89,K);box(195.6,31,3,30,K)}
 else if(v.t=='menu'){head(v.h);box(196.5,31,1.2,90,K);box(195.6,31+60*v.i/Math.max(1,v.l.length-1),3,30,K);
  if(!v.ed){[-1,0,1,2].forEach((d,r)=>{const q=v.l[v.i+d];if(!q)return;if(!d)rr(4,53.5,190,23,5,K);t(q[0],8,Y[r],17,d?K:BG,'left',700,184);t(q[1]??'',206,Y[r],17,K,'left',700,300)})}
  else{box(0,53.5,194,23,K);t(v.l[v.i][0],8,65,17.5,BG,'left',700,184);const e=v.ed;
   if(e.o){const st=e.st||0;e.o.forEach((q,i)=>{const y=Y[i+st];if(i==e.i){rr(222,y-11.5,Math.min(284,q.length*10.4+30),23,5,K)}t(q,226,y,17.5,i==e.i?BG:K,'left',700,278);if(i==e.on)tick(207,y)})}
   if(e.b){const f=(e.x-e.b[0])/(e.b[1]-e.b[0]);t(e.sv,222,65,19);rr(237.5,86,226,22,3,0,K);if(e.x!=='OFF'&&f>0)box(237.5,86,226*f,22,K);t(e.x,478,97,18)}
   if(e.ip){const f='19px "Courier New",monospace';[...e.ip].forEach((c,i)=>{g.font=f;g.textAlign='center';g.fillStyle=K;const x=213+i*14.3;g.fillText(c,x,64);box(x-6,76,12,1,K);if(i==e.i)for(const d of [-1,1]){g.beginPath();g.moveTo(x-6,65+d*13+(d>0?2:0));g.lineTo(x+6,65+d*13+(d>0?2:0));g.lineTo(x,65+d*19+(d>0?2:0));g.fill()}})}}}
 else if(v.t=='ports'){head(v.h);const X=[0,64,111,159,232,280,339,423,512],hd=['DEVICE','PORT','TYPE','CALL','MK','ECAN','IN','OUT'];hd.forEach((q,i)=>t(q,i?(X[i]+X[i+1])/2:4,36,13.5,K,i?'center':'left',700,X[i+1]-X[i]-4));box(0,44.5,512,1.2,K);for(let i=1;i<8;i++)box(X[i],28,1.2,100,K);
  const top=Math.max(0,Math.min(v.r-1,v.d.length-4));box(2,48,60,14,K);t('MAIN CU',5,55,11.5,BG,'left',700,56);
  v.d.slice(top,top+4).forEach((p,k)=>{const y=55+k*20.5,cell=(c,q)=>{const on=k+top==v.r&&c==v.c;if(on)box(X[c+1]+3,y-7.5,X[c+2]-X[c+1]-5,15,K);t(q,(X[c+1]+X[c+2])/2,y,12.5,on?BG:K,'center',700,X[c+2]-X[c+1]-6)};t(p.n+':',87.5,y,12.5,K,'center');cell(1,p.type);cell(2,p.call);cell(3,p.mk);cell(4,p.ec);
   for(const [c,q] of [[5,p.in],[6,p.out]]){const on=k+top==v.r&&c==v.c,f=on?BG:K,x=X[c+1]+2;if(on)box(x+1,y-8,X[c+2]-x-3,16,K);const bx=c==5?x+25:x+5,tx=c==5?x+13:x+74;t((q<0?'- ':'+ ')+Math.abs(q),tx,y,10.5,f,'center',600);rr(bx,y-4,50,8,3,0,f);box(bx+24.5,y-4,1.2,8,f);if(q)box(q>0?bx+25:bx+25+q*2.5,y-4,Math.abs(q)*2.5,8,f)}});
  if(v.p){const w=v.p.w||118,x=Math.min(388,X[v.c+2]-4);const h=v.p.o.length*18+8;g.fillStyle=BG;rr(x,32,w,h,6,BG,K);v.p.o.forEach((q,i)=>{const y=45+i*18;if(i==v.p.i){box(x+8,y-8,w-13,16,K);g.fillStyle=K;g.beginPath();g.moveTo(x+2,y-5);g.lineTo(x+7,y);g.lineTo(x+2,y+5);g.fill()}t(q,x+11,y,12,i==v.p.i?BG:K,'left',700,w-17)})}}
 else if(v.t=='null'){head(v.h);const X=[0,64,116,159,204,245,340],hd=['DEVICE','PORT','R','L','C','Amplitude'];hd.forEach((q,i)=>t(q,(X[i]+X[i+1])/2,36,13.5,K,'center',700,X[i+1]-X[i]-4));box(0,44.5,340,1.2,K);for(let i=1;i<7;i++)box(X[i],28,1.2,100,K);box(1,49,61,13,K);t('CD000001',31.5,55.5,11.5,BG,'center',700,58);
  v.d.forEach((r,i)=>{const y=55.5+i*20,on=i==v.i;if(on)box(66.5,y-6.5,47,13,K);r.forEach((q,j)=>t(q,(X[j+1]+X[j+2])/2,y,12.5,on&&!j?BG:K,'center'))});if(v.done){t('Auto Null',433,71.5,14,K,'center');t('Completed',433,88,14,K,'center')}}
 else if(v.t=='ccf'){head(v.h);[[['Version: 3',6],['Flags: 02',78],['Length:',150],['3,936',258],['Number of Devices: 7',330]],[['Device Connection: 6',6],['Control Unit: 1',150],['Expansion: 0',276],['Hub: 0',402]],[['Radio Transceiver: 6',6],['Radio Pack: 11',147],['Radio Pack Profile: 2',270]],[['Conference: 8',6],['Relay Assignment: 0',114],['Aux Audio Assignment: 0',270]],[['User Info Record: 0',6],['Access Rights:',156],['0',270],['UI Data: 0',303]]].forEach((r,i)=>r.forEach(([q,x])=>t(q,x,41+i*19.4,12.2)))}
 g.restore()}
