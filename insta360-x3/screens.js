/* The three X3 screens that the manual shows: shooting screen and Shortcut Menu (page "Basic Operation") and Camera Info (page "Firmware update").
   Drawn on the 344 x 476 display, in the grey of the manual's drawings. `spots` are the places you can tap: [id, x, y, w, h]. Screens without an official picture are not drawn. */
const X3S={W:344,H:476,
spots:{
 shoot:[['storage',8,8,96,44],['preset',170,8,38,44],['dive',210,8,36,44],['airpods',248,8,44,44],['battery',293,8,46,44],['mode',12,386,82,76],['spec',96,386,152,76],['lens',262,386,74,76]],
 sc:[['sound',38,38,72,70],['light',126,38,72,70],['vibration',38,125,72,70],['quickcap',126,125,72,70],['audio',234,18,92,90],['airpods',234,125,92,90],['dive',18,231,92,90],['brightness',126,231,92,90],['remote',234,231,92,90],['guards',18,338,92,90],['settings',126,338,92,90]],
 info:[['back',12,6,50,42],['type',24,60,296,50],['serial',24,114,296,62],['fw',24,180,296,64],['voice',24,250,296,56],['hw',24,310,296,66],['log',22,394,300,62]]},
draw(g,w,h,st){const T=X3S,W=T.W,H=T.H,scr=st?.screen||'shoot',PI=Math.PI;g.save();g.fillStyle='#07080a';g.fillRect(0,0,w,h);if(scr=='none')return g.restore();g.scale(w/W,h/H);g.fillStyle='#a4a4a4';g.fillRect(0,0,W,H);
 const F='"Barlow Semi Condensed",Barlow,Arial,sans-serif',t=(s,x,y,z,a='left',c='#fff',b=500,mw)=>{g.font=`${b} ${z}px ${F}`;g.fillStyle=c;g.textAlign=a;g.textBaseline='middle';g.fillText(s,x,y,mw)};
 const rr=(x,y,a,b,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+a,y,x+a,y+b,r);g.arcTo(x+a,y+b,x,y+b,r);g.arcTo(x,y+b,x,y,r);g.arcTo(x,y,x+a,y,r);g.closePath()},box=(x,y,a,b,r,c='#fff')=>{g.fillStyle=c;rr(x,y,a,b,r);g.fill()},disc=(x,y,r,c='#fff')=>{g.fillStyle=c;g.beginPath();g.arc(x,y,r,0,7);g.fill()},el=(x,y,a,b,c='#fff',r=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,r,0,7);g.fill()};
 const poly=(p,z,c='#fff',open)=>{g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));if(!open)g.closePath();if(z){g.strokeStyle=c;g.lineWidth=z;g.lineJoin=g.lineCap='round';g.stroke()}else{g.fillStyle=c;g.fill()}},arc=(x,y,r,a,b,z,c='#fff')=>{g.beginPath();g.arc(x,y,r,a,b);g.strokeStyle=c;g.lineWidth=z;g.lineCap='round';g.stroke()};
 const D='#444446',L='#a4a4a4',shade=()=>{const l=g.createLinearGradient(0,0,0,60);l.addColorStop(0,'#7d7d7d');l.addColorStop(1,L);g.fillStyle=l;g.fillRect(0,0,W,60)};
 const pods=(x,y,k)=>{for(const q of [-1,1]){el(x+q*10.5*k,y-9*k,8.5*k,8*k);box(x+q*6*k-3*k,y-8*k,6*k,25*k,2.5*k);el(x+q*11*k,y-13.5*k,2*k,1.4*k,D,q*.5)}};
 const lampIc=(x,y,k)=>{g.fillStyle='#fff';g.beginPath();g.arc(x,y,8.5*k,PI,0);g.lineTo(x+8.5*k,y+8*k);g.lineTo(x-8.5*k,y+8*k);g.fill();box(x-10.5*k,y+7.5*k,21*k,3.6*k,1.2*k);for(const a of [-PI/2,-2.25,-.89])poly([[x+12.5*k*Math.cos(a),y+12.5*k*Math.sin(a)],[x+15*k*Math.cos(a),y+15*k*Math.sin(a)]],2.6*k,'#fff',1);for(const q of [-1,1])poly([[x+q*13*k,y+1*k],[x+q*15.5*k,y+1*k]],2.6*k,'#fff',1)};
 if(scr=='shoot'){shade();
  poly([[14,20],[32,18],[45,24],[45,40],[14,40]],0);g.save();g.lineJoin='round';poly([[15,19],[32,18.5],[45,25],[45,40],[15,40]],1.5);g.restore();for(const y of [27,31.5,36])box(37,y,7.5,2,1,L);t('2.5h',55,30,24,'left','#fff',500);
  /* figure with a paddle: the example preset */disc(188.5,17,3.4);poly([[182,20],[188,20.5],[191,27],[194,31],[191,34],[186,30],[181,28]],0);poly([[186,30],[184,37],[181,43]],3.4,'#fff',1);poly([[189,31],[191,37],[190,43]],3.4,'#fff',1);poly([[194,27],[186,44]],1.6,'#fff',1);poly([[177,45.5],[200,38],[200,45.5]],0);
  arc(230,22,5.5,PI,0,3.4);box(219.5,25,21,17.5,3);disc(230,32,2.6,L);
  pods(272.5,27,.95);rr(299,20,30,19,4);g.strokeStyle='#fff';g.lineWidth=2.6;g.stroke();box(303,24,18,11,1.5);box(330,25.5,2.4,8,1);
  box(12,390,236,67,33.5,D);box(264,390,68,67,33.5,D);g.fillStyle='#6d6d6f';g.fillRect(91,412,1.8,24);
  box(37,411.5,28,24.5,4);poly([[66,421],[72,415],[72,433],[66,427]],1.6);poly([[66,421],[72,415],[72,433],[66,427]],0);disc(43,417,2.5,D);t('5.7K/30',168,424.5,25,'center','#fff',600);
  box(281,414,34,24,4);poly([[290,414.5],[293,409.5],[303,409.5],[306,414.5]],1.5);poly([[290,414.5],[293,409.5],[303,409.5],[306,414.5]],0);arc(298,425.5,7,-2.9,-.6,2.4,D);arc(298,425.5,7,.25,2.55,2.4,D);poly([[307.5,419],[307.5,425],[301.5,423]],0,D);poly([[288.5,432],[288.5,426],[294.5,428]],0,D)}
 if(scr=='sc'){box(20,20,196,193,19,D);for(const [x,y] of [[74,73],[162,73],[74,160],[162,160]])disc(x,y,33.5,L);for(const [x,y] of [[280,63],[280,169.5],[64,276],[172,276],[280,276],[64,382],[172,382]])box(x-44,y-43.5,88,87,19,D);
  poly([[59,69],[64,69],[71,63.5],[71,81.5],[64,76],[59,76]],1.4);poly([[59,69],[64,69],[71,63.5],[71,81.5],[64,76],[59,76]],0);poly([[78,68],[87,77]],2.8,'#fff',1);poly([[87,68],[78,77]],2.8,'#fff',1);lampIc(162,73,1);
  box(66,144.5,16,30,3.5);disc(74,152,3.4,L);disc(74,152,1.9);for(const q of [-1,1])poly([[74+q*14.5,153],[74+q*12,156],[74+q*14.5,159.5],[74+q*12,163],[74+q*14.5,166]],2.2,'#fff',1);
  g.save();g.translate(163,158);g.rotate(PI/4);g.fillStyle='#fff';g.beginPath();g.moveTo(0,-17);g.quadraticCurveTo(9,-7,6.5,7);g.lineTo(-6.5,7);g.quadraticCurveTo(-9,-7,0,-17);g.fill();poly([[-6.5,-1],[-12,9],[-5.5,7]],0);poly([[6.5,-1],[12,9],[5.5,7]],0);el(0,14,3.4,4.2);disc(0,-5,3,L);g.restore();
  box(276.4,52,7.2,14,3.6);arc(280,63,7,0,PI,2.2);poly([[280,70],[280,74]],2.4,'#fff',1);poly([[276.5,74.5],[283.5,74.5]],2.2,'#fff',1);for(const s of [0,PI]){arc(280,63,14.5,s-.62,s+.62,2.6);arc(280,63,22,s-.62,s+.62,2.8)}arc(280,63,22,-PI/2-.55,-PI/2+.55,2.4,'#747476');arc(280,63,22,PI/2-.55,PI/2+.55,2.4,'#747476');pods(280,169,1);
  arc(64,268,13.8,PI*.83,PI*2.17,2.9);poly([[52.5,276],[52.8,292],[56,297],[72,297],[75.2,292],[75.5,276]],2.9,'#fff',1);box(57,261,14,32,3);disc(64,268,4,D);
  disc(172,276,9.8);for(let i=0;i<8;i++){const a=i*PI/4;poly([[172+16*Math.cos(a),276+16*Math.sin(a)],[172+19.3*Math.cos(a),276+19.3*Math.sin(a)]],3.4,'#fff',1)}
  g.save();g.translate(285.5,281);g.rotate(-PI/4);box(-9.5,-13,19,26,3.5);disc(0,-5.5,3,D);disc(0,5,3,D);g.restore();arc(279,274,11,PI*1.02,PI*1.42,2.6);arc(279,274,19.5,PI*1.02,PI*1.45,2.6);
  box(57,362,14,40,3);for(const q of [0,PI]){g.fillStyle='#fff';g.beginPath();g.arc(64+(q?-5:5),382,10,q-1.05,q+1.05);g.fill();arc(64,382,20,q-.85,q+.85,2.6,'#8d8d8f')}box(55.5,360.5,17,43,3.5,D);box(57,362,14,40,3);
  poly([...Array(72)].map((_,i)=>{const a=i*PI/36,r=17.6+2*Math.tanh(2.5*Math.cos(a*6));return [172+r*Math.cos(a),382+r*Math.sin(a)]}),0);disc(172,382,7.8,D);box(132,451,80,6,3,'#e4e4e4')}
 if(scr=='info'){shade();poly([[45,17],[35,27],[45,37]],2.6,'#fff',1);t('Camera Info',172,27.5,21,'center');box(23,57,297,322,10,'#828282');const S=y=>{g.fillStyle='#4c4c4c';g.fillRect(49,y,245,1.2)};
  [[89,'Device Type','X3'],[147,'S/N','1234512XXXXXX'],[213,'Firmware Version','v1.0.23'],[281,'Voice control','Authorized'],[343,'Hardware Version','006']].forEach(([y,a,b])=>{t(a,49,y,21);t(b,294,y,21,'right','#cbcbcb',400)});for(const y of [115,180,247,311])S(y);box(23,396,297,57,13,'#828282');t('EXPORT CAMERA LOG',171.5,425,21,'center')}
 const b=T.spots[scr]?.find(q=>q[0]==st?.pick);if(b){g.strokeStyle='#ff4b57';g.lineWidth=4;rr(b[1]+2,b[2]+2,b[3]-4,b[4]-4,10);g.stroke()}
 g.restore()}};
