/* Screens of the Insta360 Snap, redrawn from the manual's own drawings.
   Selfie screen (480 x 800): preview and full = Connecting to Phone, info = Check Serial Number.
   Update program on the computer (1300 x 934): u1 to u5 = Firmware Update. The camera picture is left out, as in the manual. */
const SNS=(()=>{const F='"Barlow","Noto Sans",Arial,sans-serif';let g;
const path=(x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()},box=(x,y,w,h,r,c)=>{path(x,y,w,h,r);g.fillStyle=c;g.fill()},cir=(x,y,r,c,l)=>{g.beginPath();g.arc(x,y,r,0,7);if(l){g.strokeStyle=c;g.lineWidth=l;g.stroke()}else{g.fillStyle=c;g.fill()}},ln=(p,c,l)=>{g.beginPath();p.forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.strokeStyle=c;g.lineWidth=l;g.stroke()};
const tx=(t,x,y,s,al='left',b=400,c='#fff',mw)=>{g.font=`${b} ${s}px ${F}`;g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y,mw)};
const K='#161616',brk=(x0,y0,x1,y1,l)=>{for(const [x,y,a,b] of [[x0,y0,1,1],[x1,y0,-1,1],[x0,y1,1,-1],[x1,y1,-1,-1]])ln([[x+a*l,y],[x,y],[x,y+b*l]],K,6)},plus=(x,y,s)=>{ln([[x-s,y],[x+s,y]],K,5);ln([[x,y-s],[x,y+s]],K,5)},dots=(x,y,d)=>{cir(x-d,y,17,K);cir(x,y,23,K);cir(x+d,y,17,K);cir(x-d,y,4,'#b4b4b4');cir(x+d,y,4,'#b4b4b4');tx('1x',x,y+1,20,'center',600,'#b4b4b4')};
const S={
off(){g.fillStyle='#050506';g.fillRect(0,0,480,800)},
preview(){g.fillStyle='#b0b0b0';g.fillRect(0,0,480,800);brk(24,22,459,668,82);plus(234,338,43);dots(234,634,58);cir(240,730,47,K,5)},
full(){g.fillStyle='#fff';g.fillRect(0,0,480,800);g.fillStyle='#b0b0b0';g.fillRect(40,0,406,800);
 g.beginPath();[[78,16],[60,38],[72,38],[66,54],[88,30],[75,30],[84,16]].forEach((q,i)=>i?g.lineTo(...q):g.moveTo(...q));g.closePath();g.fillStyle=K;g.fill();
 cir(410,35,11,K,7);for(let i=0;i<8;i++){const a=i*Math.PI/4;ln([[410+12*Math.cos(a),35+12*Math.sin(a)],[410+19*Math.cos(a),35+19*Math.sin(a)]],K,6)}
 brk(52,90,425,600,58);plus(243,363,34);dots(243,563,58);cir(246,665,47,K,5);g.strokeStyle=K;g.lineWidth=5;g.strokeRect(57,714,62,62);cir(395,748,28,K,5);g.beginPath();g.arc(395,748,14,.5,2.9);g.moveTo(381,744);g.arc(395,748,14,3.6,6);g.stroke();
 g.beginPath();g.moveTo(375,744);g.lineTo(388,744);g.lineTo(381,754);g.closePath();g.fillStyle=K;g.fill();g.beginPath();g.moveTo(402,752);g.lineTo(415,752);g.lineTo(409,742);g.closePath();g.fill()},
info(){g.fillStyle='#000';g.fillRect(0,0,480,800);g.setLineDash([6,6]);path(40,452,330,42,6);g.strokeStyle='#8a8f93';g.lineWidth=2;g.stroke();g.setLineDash([]);tx('approval marks',205,474,20,'center',400,'#b9bec2');
 const l=['产品名称：磁吸手机自拍屏','产品序列号：','Input/輸入/输入：5V ⎓ 1A','Model/型号/型號：CINSFAVE','Made in China','Arashi Vision Inc.','R-R-Y8S-CINSFAVE','CAN ICES (B)/NMB (B)'];l.forEach((t,i)=>tx(t,41,512+i*16,14.5,'left',500,'#fff',390));box(128,520,78,15,2,'#33363a')}};
const st=['Connect the selfie screen to the computer','Select version','Run update','Update completed'];
const U=(n,run,txt,v,prog,b1,off)=>()=>{g.fillStyle='#fff';g.fillRect(0,0,1300,934);const M='#babec1',L='#e0e2e2',T='#25282b';box(48,32,1222,56,12,M);ln([[1223,45],[1252,75]],'#000',3);ln([[1252,45],[1223,75]],'#000',3);tx('Process',99,164,24,'left',400,T);
 st.forEach((s,i)=>{const y=193+i*120;box(99,y,488,89,12,i<=n?M:L);if(i<n)ln([[121,y+44],[133,y+57],[157,y+32]],'#000',3);else if(i==n){if(run)cir(140,y+44,12,'#33373a',2.5);else{g.beginPath();g.moveTo(130,y+30);g.lineTo(151,y+45);g.lineTo(130,y+60);g.closePath();g.fillStyle='#000';g.fill()}}tx(s,184,y+44,24,'left',400,T,390)});
 box(607,130,636,512,12,'#e9eaea');txt.forEach((t,i)=>tx(t,631,184+i*30,24,'left',400,T,590));box(607,672,636,39,12,M);if(prog)box(607,672,636*prog,39,12,'#549b63');
 tx('Update information',99,713,24,'left',400,T);tx('Current version',99,793,24,'left',400,T);tx('Version after update',99,873,24,'left',400,T);if(v){tx('Ver：X.X.X.X',581,759,32,'right',400,T);tx('Ver：X.X.X.X',581,839,32,'right',400,T)}
 box(909,804,143,82,12,off>0?'#e4e6e6':M);tx(b1,980,846,24,'center',400,off>0?'#b5b9bb':T);box(1100,804,143,82,12,off>1?'#e4e6e6':M);tx('Completed',1171,846,24,'center',400,off>1?'#b5b9bb':T)};
Object.assign(S,{u1:U(0,0,['Follow the steps below to connect the selfie screen to the','computer using a Type-C cable.','After connecting, click the [Next] button.'],0,0,'Next',0),u2:U(1,0,['File opened successfully!','After confirming the version is correct, click the [Next] button.'],1,0,'Next',0),u3:U(2,0,['Click the [Run] button to start the update.','From this point on, the update cannot be canceled.'],1,0,'Run',0),u4:U(2,1,['Updating in progress.','Do not unplug the Type-C cable or close the update program.'],1,.35,'Run',2),u5:U(3,0,['The update has been completed.'],1,1,'Run',1)});
const N=[['next',909,804,143,82],['done',1100,804,143,82],['steps',99,193,488,449],['text',607,130,636,512],['bar',607,672,636,39],['ver',99,690,488,200]];
const spots={off:[],preview:[['picture',10,10,460,560],['zoom',145,600,180,66],['shutter',188,678,104,104]],full:[['flash',50,8,50,54],['gear',384,8,52,54],['picture',50,80,380,440],['zoom',152,530,182,64],['shutter',194,613,104,104],['square',50,707,76,76],['switch',360,713,70,70]],info:[['marks',34,446,342,54],['serial',36,516,176,24],['rest',36,542,400,96]],u1:N,u2:N,u3:N,u4:N,u5:N};
const size=n=>n[0]=='u'?[1300,934]:[480,800];
return {spots,size,draw(c,w,h,s){g=c;const n=S[s&&s.screen]?s.screen:'preview',[a,b]=size(n);g.save();g.setTransform(w/a,0,0,h/b,0,0);if(s&&s.mirror&&n[0]!='u'&&n!='info'){g.translate(a,0);g.scale(-1,1)}S[n]();g.restore()}}})();
