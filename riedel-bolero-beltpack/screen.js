/* The display of the Bolero beltpack, 400 x 240 dots, drawn after the pictures in manual 3.1. Only screens with a picture are drawn:
   main view (p. 128, 129, 156), headset volume, channel volume and mute (p. 131, 132), Quick Menu (p. 133), main menu (p. 130), and the menu pages in BLS.PAGES (page in p).
   State: v = view, sel = chosen row, on = active keys, vol = channel levels 0..1, mute, pair = keys being adjusted (0, 2 or 4), head = headset volume in dB. */
window.BLS={W:400,H:240,NAMES:['Stage','Studio','Light','Production','Sound','GPO Signal'],
 init:()=>({v:'main',sel:0,on:[0,0,0,0,0,0],vol:[.66,.61,.5,.73,.65,.5],mute:[0,0,0,0,0,0],head:-12,bt:0,share:0,del:0,pin:[0,0,0,0],pd:0}),
 PAGES:{
  menu:{path:['Menu'],rows:[['Audio'],['Brightness'],['General Settings'],['Bluetooth'],['Registration'],['Admin'],['Service']],n:6,foot:'bs',p:130},
  bt:{path:['Menu','Bluetooth'],rows:[['Bluetooth State','Connect to Mobile/PC'],['Connect','None paired'],['Pair'],['Share to net','Privat'],['Dim level','-20 dB']],foot:'bs',bar:.55,p:146},
  btstate:{path:['Menu','Bluetooth'],sub:'Bluetooth State',rows:[['Off'],['Connect to Headset'],['Connect to Mobile/PC']],radio:'bt',foot:'bs',bar:.55,p:147},
  pair:{path:['Bluetooth','Pair'],sub:'Discoverable',text:['“Bolero 1234“','Beltpack is visible for other','Bluetooth devices.'],foot:'c',p:148},
  confirm:{path:['Bluetooth','Pair'],sub:'Confirm PIN',big:'123456',foot:'bs',p:148},
  share:{path:['Menu','Bluetooth'],sub:'Share to net',rows:[['Local'],['Public']],radio:'share',foot:'bs',bar:.55,p:148},
  reg:{path:['Menu','Registration'],rows:[['Register to net'],['Connect to pre-registered net'],['Delete pre-registered net']],foot:'bs',bar:1,p:152},
  search:{path:['Menu','Registration'],sub:'Register to net',big:'Searching...',foot:'b',p:150},
  found:{path:['Menu','Registration'],sub:'Register to net',big:'Net Name',small:'ID: 1234567890',foot:'bns',p:150},
  del:{path:['Menu','Registration'],sub:'Delete pre-registered net',rows:[['Bolero-Net'],['Studio-1'],['Studio-2']],radio:'del',foot:'bd',bar:1,p:152},
  pin:{path:['Menu','Admin'],sub:'Please Enter Admin PIN',pin:1,foot:'bs',p:151},
  nfc:{path:['Admin','Registration Mode'],sub:'Local Beltpack NFC',big:'Active',foot:'b',p:151},
  note:{path:['General Settings','Notification'],rows:[['Call'],['Notification/Beep'],['Info/Low Battery'],['Out of Range'],['Volume Keys']],icons:[[1,0,0,-1],[1,1,1,-1],[1,1,0,1],[-1,1,0,1],[-1,0,1,0]],foot:'bs',bar:.55,p:144},
  walk:{path:['Service','Walk Test'],walk:1,foot:'r',p:153},
  walk24:{path:['Service','Walk Test'],walk:2,foot:'r',p:153},
  walkpro:{path:['Service','Walk Test Pro'],table:[['ANT','RPN','Signal','Busy','Err ↓','Err ↑'],['1','0','-38','ok','0','0'],['2','1','-56','ok','1','2']],foot:'r',note:'Available: 10 Channels / 101 Slots',p:154},
  reset:{path:['Service','Reset'],rows:[['Profile Defaults'],['Factory Reset']],foot:'bs',bar:1,p:155},
  batt:{path:['Service','Information'],sub:'Battery',rows:[['Charge Status','39% 1819 mAh'],['Charge Mode','500 mA'],['Temperature','Normal'],['Battery Health','100 %']],foot:'b',bar:.55,p:156}},
 draw(x,W,H,s){
  const D=BLS,I=D.init();s={...I,...s};x.setTransform(W/400,0,0,W/400,0,0);x.fillStyle='#000';x.fillRect(0,0,400,240);x.textBaseline='middle';x.lineJoin='round';
  const F='"Open Sans","Noto Sans",Arial,sans-serif',t=(q,X,Y,z=18,c='#fff',a='left',max)=>{x.fillStyle=c;x.font=`400 ${z}px ${F}`;x.textAlign=a;x.fillText(q,X,Y,max)},r=(X,Y,w,h,c)=>{x.fillStyle=c;x.fillRect(X,Y,w,h)},rr=(X,Y,w,h,q,c)=>{x.fillStyle=c;x.beginPath();x.moveTo(X+q,Y);x.arcTo(X+w,Y,X+w,Y+h,q);x.arcTo(X+w,Y+h,X,Y+h,q);x.arcTo(X,Y+h,X,Y,q);x.arcTo(X,Y,X+w,Y,q);x.fill()};
  const batt=(X,Y,q)=>{x.strokeStyle='#fff';x.lineWidth=2;x.strokeRect(X+1,Y+1,41,18);r(X+43,Y+6,4,8,'#fff');r(X+1,Y+1,41*q,18,'#fff')},radio=(X,Y)=>{for(let i=0;i<5;i++)r(X+i*5.4,Y+20-(8+i*3),3.6,8+i*3,'#fff')};
  const pill=(X,g,w=27)=>{rr(X,217,w,19,9.5,'#fff');if(g=='R'){x.fillStyle='#b5211c';x.beginPath();x.arc(X+w/2,226.5,7.5,0,7);x.fill()}else t(g,X+w/2,227,16,'#000','center')};
  if(['main','head','chan'].includes(s.v)){
   r(0,0,400,40,'#3d4147');if(s.v=='head'){t('Headset',5,20,19);const p=(s.head+60)/72;r(105,14,150*p,11,'#fff');r(105,18.5,150,2,'#fff');r(105+150*p-6,14,13,11,'#e01b1b');t(s.head+'dB',395,24,20,'#fff','right')}
   else{t('Alexander',5,17,23);t('24',200,21,36,'#fff','center');batt(321,10,.28);radio(372,9)}
   for(let i=0;i<6;i++){const R=i%2,y=52+(i>>1)*73.2,X=R?205:13,w=182,on=s.on[i],adj=s.v=='chan'&&s.pair>>1==i>>1,c=on?'#0aa20a':'#50545a',k=X+w*s.vol[i];
    if(i==5){r(X,y-5,w,11,on?'#0aa20a':'#50545a')}else{r(X,y-(adj?3:1),w,adj?6:2.6,adj?'#fff':c);r(X,y-5,k-X,11,c);r(k-9,y-5,18,11,on?'#e01b1b':'#fbf000')}
    t(String(i+1),R?389:2,y+1,13.5);const big=i<4,nm=D.NAMES[i],Y=big?y+32:y+27;if(s.mute[i]){const mx=R?0:13;if(!R){spk(18,Y,1);t(nm,46,Y,big?31:22)}else{t(nm,387,Y,big?33:23,'#fff','right');x.font=`400 ${big?33:23}px ${F}`;spk(387-x.measureText(nm).width-28,Y,1)}}else t(nm,R?387:13,Y,big?33:23,'#fff',R?'right':'left')}
   function spk(X,Y,m){x.fillStyle='#fff';x.beginPath();x.moveTo(X,Y-4);x.lineTo(X+6,Y-4);x.lineTo(X+14,Y-11);x.lineTo(X+14,Y+11);x.lineTo(X+6,Y+4);x.lineTo(X,Y+4);x.fill();if(m){x.strokeStyle='#e01b1b';x.lineWidth=3;x.beginPath();x.moveTo(X-2,Y-11);x.lineTo(X+18,Y+11);x.stroke()}}
   return}
  if(s.v=='quick'){r(0,0,400,52,'#000');t('Quick Menu',5,14,19);t('14:43',205,15,20,'#fff','center');batt(318,5,.28);radio(371,4);t('Bolero-Net / 2',5,39,15);t('E-Mic',205,39,15);t('12h30m',258,39,15);t('-58 dBm',396,39,15,'#fff','right');r(0,53,400,152,'#2a2a2a');r(0,51,400,5,'#3d4147');
   [['Brightness Mode','Medium'],['Lock Keys',''],['Headset Type','Auto Detect'],['Side Tone','-12 dB'],['Silent Mode','Off']].forEach(([a,b],i)=>{const y=57+i*29.5,k=i==s.sel;if(k)r(0,y,391,28,'#f0f0f0');else r(0,y+28.5,391,1,'#444');t(a,14,y+15,18,k?'#000':'#fff');t(b,386,y+15,18,k?'#000':'#fff','right')});r(393,57,7,141,'#fff');r(0,205,400,4,'#3d4147');
   pill(4,'R');t('Back',36,227,18);pill(98,'1');t('Del',130,227,18);pill(200,'2');t('Add',232,227,18);pill(292,'M');t('Select',324,227,18);return}
  const P=D.PAGES[s.v];if(!P)return;let X=15;P.path.forEach((q,i)=>{if(i){x.fillStyle='#c0231d';x.beginPath();x.moveTo(X+1,8);x.lineTo(X+8,15);x.lineTo(X+1,22);x.fill();X+=9}t(q,X,15,18);X+=x.measureText(q).width});
  r(0,29,400,181,'#2a2a2a');r(0,29,400,7,'#3d4147');r(0,205,400,5,'#3d4147');let y0=37;if(P.sub){x.fillStyle='#c0231d';x.beginPath();x.moveTo(17,47);x.lineTo(24,53);x.lineTo(17,59);x.fill();t(P.sub,27,53,18);y0=93}
  const step=28.3;if(P.rows){const rows=s.m24&&s.v=='menu'?P.rows.filter(q=>q[0]!='Bluetooth'):P.rows,n=P.n||rows.length,a=Math.max(0,s.sel-n+1);rows.slice(a,a+n).forEach(([q,v],i)=>{const y=y0+i*step,k=i+a==s.sel,c=k?'#000':'#fff';if(k)r(0,y,391,27.6,'#f0f0f0');else r(0,y+27.6,391,1,'#444');t(q,14,y+14.5,18,c);if(s.v=='bt'&&!i)v=['Off','Connect to Headset','Connect to Mobile/PC'][s.bt];if(s.v=='bt'&&i==3)v=s.share?'Public':P.rows[3][1];if(v)t(v,386,y+14.5,18,c,'right');if(s.v=='menu'&&k){x.fillStyle='#c0231d';x.beginPath();x.moveTo(376,y+8);x.lineTo(383,y+14);x.lineTo(376,y+20);x.fill()}
    if(P.radio){x.strokeStyle=c;x.lineWidth=2;x.beginPath();x.arc(369,y+14,9.5,0,7);x.stroke();if(s[P.radio]==i+a){x.fillStyle=c;x.beginPath();x.arc(369,y+14,5.8,0,7);x.fill()}}
    if(P.icons)P.icons[i].forEach((o,j)=>{if(o<0)return;const X=[259,295,329,362][j],Y=y+14,col=o?c:'#707070';x.strokeStyle=x.fillStyle=col;x.lineWidth=2;x.beginPath();if(j==0){for(const d of [-1,-.5,0,.5,1]){x.moveTo(X+Math.sin(d*1.5)*4,Y+4-Math.cos(d*1.5)*4);x.lineTo(X+Math.sin(d*1.5)*10,Y+4-Math.cos(d*1.5)*10)}x.stroke();r(X-3,Y+3,6,6,col)}else if(j==1){x.strokeRect(X-5,Y-8,10,16);x.moveTo(X-9,Y-5);x.lineTo(X-9,Y+5);x.moveTo(X+9,Y-5);x.lineTo(X+9,Y+5);x.stroke()}else if(j==2){x.moveTo(X-9,Y-4);x.lineTo(X-3,Y-4);x.lineTo(X+5,Y-10);x.lineTo(X+5,Y+10);x.lineTo(X-3,Y+4);x.lineTo(X-9,Y+4);x.fill()}else{x.arc(X+4,Y,6,2,4.4);x.moveTo(X+9,Y-9);x.arc(X+4,Y,10,-1.1,1.1);x.stroke()}})});
   const h=168;if(P.bar)r(393,37,7,h*P.bar,'#fff');else if(P.n){const m=rows.length;r(393,37+h*a/m,7,h*n/m,'#fff')}}
  if(P.big)t(P.big,200,123,28,'#fff','center');if(P.small)t(P.small,200,175,18,'#fff','center');if(P.text)P.text.forEach((q,i)=>t(q,200,112+i*21,17,'#fff','center'));
  if(P.pin)for(let i=0;i<4;i++){const X=153+i*32,k=i==s.pd;if(k){r(X-17,99,33,53,'#f0f0f0');x.fillStyle='#fff';x.beginPath();x.moveTo(X-7,96);x.lineTo(X,87);x.lineTo(X+7,96);x.moveTo(X-7,155);x.lineTo(X,164);x.lineTo(X+7,155);x.fill()}t(String(s.pin[i]),X,127,56,k?'#000':'#fff','center')}
  if(P.walk==1){t('ANT ID: 1',15,53,18);t('RPN: 0',384,53,18,'#fff','right');r(0,64,400,1,'#444');t('Signal Strength:',15,87,18);t('-38 dBm',383,87,18,'#fff','right');r(97,110,185,9,'#fff');r(282,110,13,9,'#e01b1b');r(0,132,400,1,'#444');t('Signal Quality:',15,153,18);t('0 FER',383,157,18,'#fff','right');r(97,180,185,9,'#fff');r(282,180,13,9,'#e01b1b')}
  if(P.walk==2){t('ANT:  12',26,53,18);t('Available Channels:  35',376,53,18,'#fff','right');for(let i=0;i<39;i++)r(25+i*9,69,8,20,[3,7,12,26].includes(i)?'#ff2020':'#0be00b');t('Down',277,105,18,'#fff','center');t('Up',349,105,18,'#fff','center');[['Radio Error Rate:','0.3%','0.7%'],['Audio Error Rate:','0.0%','0.8%'],['Retransmit Load:','1.6%','']].forEach(([a,b,c],i)=>{const y=132+i*28;t(a,25,y,18);t(b,277,y,18,'#fff','center');t(c,349,y,18,'#fff','center')})}
  if(P.table)P.table.forEach((q,i)=>{const y=51+i*28;q.forEach((v,j)=>t(v,[32,102,174,250,313,366][j]-0,y,17,'#fff','center'));if(i)r(0,y+14,400,1,'#444')});
  if(P.foot[0]=='r'){pill(4,'R');t('Back',37,227,18);if(P.note)t(P.note,396,229,12.5,'#fff','right')}else{pill(4,'3');pill(35,'R');t(P.foot=='c'?'Cancel':'Back',67,227,18);if(P.foot.includes('n')){pill(141,'2');t('Next',175,227,18)}if(/[sd]$/.test(P.foot)){pill(261,'4');pill(292,'M');t(P.foot.endsWith('d')?'Delete':'Select',325,227,18)}}
 }};
