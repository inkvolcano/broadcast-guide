/* Screen of the Ronin 4D main monitor. Drawn on a board of 1000 x 562, measured from the pictures in the manual (p. 32 and 37 to 59).
 Used on the 3D model and in menu.html. st = {on, view:'live'|'menu', tab: index in MENUS.tabs, sel: id, rec, val:{id:value}} */
const R4D_UI=(()=>{
const TOP=['Recording','Display','User Settings','Storage'],BOT=['System','Lens','Stabilizer','Transmission'],Y='#ffd814',G='#00f08a',W=1000,H=562;
const tabs=MENUS.tabs,by={};tabs.forEach((t,ti)=>t.items.forEach(x=>by[x.id]={...x,ti}));
const first=()=>Object.fromEntries(Object.values(by).map(x=>[x.id,x.d]));
const RR=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const F=(c,t,x,y,z,o={})=>{c.font=`${o.w||600} ${z}px Barlow,Roboto,Arial,sans-serif`;c.textAlign=o.a||'center';c.textBaseline='middle';c.fillStyle=o.c||'#fff';const m=o.max&&c.measureText(t).width;if(m>o.max)c.font=`${o.w||600} ${z*o.max/m}px Barlow,Roboto,Arial,sans-serif`;c.fillText(t,x,y)};
const chev=(c,x,y,s,h,col)=>{c.strokeStyle=col;c.lineWidth=2.6;c.beginPath();c.moveTo(x+s*h/2,y-h);c.lineTo(x-s*h/2,y);c.lineTo(x+s*h/2,y+h);c.stroke()};
const hasSub=t=>!!tabs[t].sub;
const box=(x,t)=>{const [r,cl,w]=x.t,y0=hasSub(t)?103:63;return [65+cl*73.4,y0+r*100,w*73.4-13,87]};
const dim=(x,v)=>x.dim||x.need&&!v[x.need]||x.id=='rs'&&!v.rf||x.id=='rd'&&!v.rf||x.id=='ps'&&!v.pf||x.id=='pd'&&!v.pf||x.id=='ts'&&!v.tf||x.id=='td'&&!v.tf;
const bars=(c,s)=>{c.fillStyle='#000';c.fillRect(0,0,W,38);c.fillRect(0,525,W,37);const T=tabs[s.tab].tab;[...TOP,...BOT].forEach((n,i)=>{const x=65+(i%4)*217,y=i<4?0:525;if(i==T){c.fillStyle='#262b2a';c.fillRect(x,y,217,i<4?38:37)}F(c,n,x+108.5,y+19,22,{c:i==T?Y:'#d2d2d2'})})};
function menu(c,s){const t=tabs[s.tab],v=s.val;c.fillStyle='#181818';c.fillRect(0,0,W,H);bars(c,s);
 const subs=tabs.map((q,i)=>[q,i]).filter(q=>q[0].tab==t.tab&&q[0].sub);
 if(subs.length){let x=65;subs.forEach(([q,i])=>{const on=i==s.tab;F(c,q.sub,x,76,19,{a:'left',w:on?700:400,c:on?'#fff':'#777'});c.font='400 19px Barlow,Roboto,Arial,sans-serif';x+=c.measureText(q.sub).width+38});const k=subs.findIndex(q=>q[1]==s.tab);chev(c,24,281,1,13,k?'#ddd':'#555');chev(c,976,281,-1,13,k<subs.length-1?'#ddd':'#555');subs.forEach((q,i)=>{c.fillStyle=i==k?'#fff':'#777';c.beginPath();c.arc(484+i*15.5,508,4.4,0,7);c.fill()})}
 if(t.n=='Storage'){for(const [x,n] of [[65,'CFexpress'],[505,'No Card']]){c.fillStyle='#272727';c.beginPath();c.moveTo(x,63);c.lineTo(x+250,63);c.lineTo(x+285,98);c.lineTo(x+427,98);c.lineTo(x+427,500);c.lineTo(x,500);c.closePath();c.fill();F(c,n,x+25,90,17,{a:'left',c:n=='No Card'?'#777':'#ddd'})}
  c.lineWidth=13;c.strokeStyle='#555';c.beginPath();c.arc(183,268,88,0,7);c.stroke();c.strokeStyle=Y;c.beginPath();c.arc(183,268,88,-1.57,-.5);c.stroke();F(c,'194GB',183,262,28);F(c,'234GB',183,291,17,{w:400,c:'#aaa'});F(c,'Remaining',314,247,19,{a:'left',w:400,c:'#aaa'});F(c,'26m17s',314,290,42,{a:'left'});
  c.fillStyle='#333';RR(c,85,419,388,58,4);c.fill();c.strokeStyle=Y;c.lineWidth=2.5;c.stroke();F(c,'Format CFexpress Card',279,449,19,{c:'#c8202a'});return}
 for(const x of t.items){if(!x.t)continue;const [X,Yy,w,h]=box(x,s.tab),cx=X+w/2,d=dim(x,v),a=v[x.id];c.globalAlpha=d?.42:1;c.fillStyle=d?'#2b2b2b':'#2d2d2d';RR(c,X,Yy,w,h,5);c.fill();
  if(x.b||x.b2){F(c,x.b2?a:x.n,cx,Yy+h/2+1,22,{max:w-20,c:x.red?'#d2222c':'#fff'})}
  else{F(c,x.n,cx,Yy+22,17,{w:400,c:'#d5d5d5',max:w-12});
   if(typeof a=='boolean'){c.fillStyle=a?G:'#4a4a4a';RR(c,cx-40,Yy+35,81,42,21);c.fill();c.fillStyle='#fff';c.beginPath();c.arc(cx+(a?19:-19),Yy+56,18.5,0,7);c.fill()}
   else if(x.sl){const [lo,hi]=x.sl,q=(a-lo)/(hi-lo),x0=X+42,l=w-146;c.lineWidth=3;c.strokeStyle='#111';c.beginPath();c.moveTo(x0,Yy+60);c.lineTo(x0+l,Yy+60);c.stroke();c.strokeStyle='#fff';c.beginPath();c.moveTo(x0,Yy+60);c.lineTo(x0+l*q,Yy+60);c.stroke();c.fillStyle='#fff';c.beginPath();c.arc(x0+l*q,Yy+60,16,0,7);c.fill();F(c,a+(x.pc?'%':''),X+w-50,Yy+60,19,{w:400})}
   else if(x.meter){for(let i=0;i<46;i++){c.fillStyle=i<2?G:i<26?'#1d6b4c':i<36?'#6b4c1d':'#6b1d1d';c.fillRect(X+30+i*(w-60)/46,Yy+36,(w-60)/46-3,15)}[-36,-30,-24,-18,-12,-6,0].forEach((n,i)=>F(c,String(n),X+42+i*(w-84)/6,Yy+66,15,{w:400,c:'#999'}))}
   else{F(c,a??'',cx,Yy+58,22,{max:w-(x.step||x.arrows?90:14)});if(x.step||x.arrows){chev(c,X+30,Yy+58,1,10,'#fff');chev(c,X+w-20,Yy+58,-1,10,'#fff')}}}
  c.globalAlpha=1;if(s.sel==x.id){c.strokeStyle=Y;c.lineWidth=2.6;RR(c,X+1,Yy+1,w-2,h-2,5);c.stroke()}}
 if(t.n=='Transmission'){F(c,'Connect Monitor A or B to enable Broadcast mode',279,268,17,{w:400,c:'#666'});F(c,'Enabling Mirror Control Mode will not support the Ronin',719,268,17,{w:400,c:'#ccc',max:425});F(c,'4D HDMI output',719,290,17,{w:400,c:'#ccc'})}}
/* camera view: board from the picture on p. 32. The picture itself is a plain gray field. */
const GM={'Lock':'Lock','Pan Follow':'PF','Pan & Tilt Follow':'PT','FPV':'FPV','Custom':'Cust'};
function live(c,s){const v=s.val,r=s.rec;c.fillStyle='#0b0b0b';c.fillRect(0,0,W,H);const g=c.createLinearGradient(0,38,0,525);g.addColorStop(0,'#596066');g.addColorStop(1,'#34393d');c.fillStyle=g;c.fillRect(66,38,868,487);
 c.strokeStyle='#fff';c.lineWidth=2;RR(c,15,9,36,18,3);c.stroke();c.fillStyle='#fff';c.fillRect(52,14,3,8);F(c,'100',33,18.5,15);
 const lab=(l,t,x,y)=>{c.font='400 16px Barlow,Roboto,Arial,sans-serif';const a=c.measureText(l).width;F(c,l,x,y,16,{a:'left',w:400,c:'#888'});F(c,t,x+a+8,y,22,{a:'left',c:l=='TC'&&r?'#ff2a2a':'#fff'})};
 lab('EI',v.ei,144,21);lab('IRIS',v.iris,350,21);lab(v.shutter=='Angle'?'∠':'SS',v.shutter=='Angle'?'':'1/80',570,21);lab('FPS',v.fps,778,21);F(c,'ft',967,18,18);
 lab('ND',v.nd,114,546);lab('W',v.wb,314,546);lab('TC',v.tc,531,546);lab('',v.res,786,546);F(c,'35mm',967,545,15);
 c.fillStyle='#fff';RR(c,17,51,31,24,3);c.fill();F(c,'SSD',32,62,14,{c:'#000'});F(c,'193:32',33,93,16,{w:400});
 const chip=(t,y,h,col)=>{c.fillStyle='#222';RR(c,11,y,44,h,3);c.fill();F(c,t,33,y+h/2+1,14,{c:col||'#bbb',max:42})};chip('FPV'==GM[v.gm]?'FPV':GM[v.gm],119,24);chip({Slow:'Slow',Medium:'Med',Fast:'Fast',Custom:'Cust'}[v.fs],145,24);chip('Z-Axis',175,24);chip({Follow:'Follow',Lock:'Lock','Car Mount':'Car'}[v.zm],201,26);
 chip('',244,31);c.strokeStyle='#fff';c.lineWidth=2.5;c.beginPath();c.arc(33,258,6,0,7);c.stroke();c.fillStyle='#fff';c.fillRect(22,255,3,7);c.fillRect(41,255,3,7);c.fillRect(29,266,8,3);
 chip(v.af,282,31,v.af=='AF'?Y:'#bbb');if(v.af=='AF'){c.strokeStyle=Y;c.lineWidth=2;RR(c,11,282,44,31,3);c.stroke()}if(s.sel=='track'||v.roi=='Smart')chip('Track',319,31,'#fff');
 for(const x of [19,33]){c.fillStyle='#222';c.fillRect(x,370,10,136);c.fillStyle='#ff8a14';c.fillRect(x,390,10,20);c.fillStyle=G;c.fillRect(x,410,10,96)}F(c,'1',24,516,12,{w:400});F(c,'2',38,516,12,{w:400});c.fillStyle='#fff';c.beginPath();c.moveTo(19,540);c.lineTo(25,540);c.lineTo(33,533);c.lineTo(33,555);c.lineTo(25,548);c.lineTo(19,548);c.fill();
 [["30'",72],["20'",102],["15'",128],["12'",155],["10'",181],["8'",218],["7'",244],["6'",276],["5'6",299],["5'",321],["4'6",348],["4'",374],["3'6",414],["3'",463],["2'9",494]].forEach(([t,y])=>{c.fillStyle='#ccc';c.fillRect(935,y-1,12,2);F(c,t,957,y,17,{a:'left',w:400})});c.fillStyle=Y;c.beginPath();c.moveTo(934,170);c.lineTo(951,178);c.lineTo(934,186);c.fill();
 if(v.fguide&&v.fguide!='Off'){const q=v.fguide.split(':'),ra=q[0]/q[1],w=Math.min(868,487*ra),h=w/ra;c.fillStyle=`rgba(0,0,0,${1-v.fgt/100})`;c.fillRect(66,38,868,(487-h)/2);c.fillRect(66,281.5+h/2,868,(487-h)/2);c.strokeStyle='#ddd';c.lineWidth=1.5;c.strokeRect(500-w/2,281.5-h/2,w,h)}
 if(v.safe){const q=v.safer/100;c.strokeStyle='#ddd';c.lineWidth=1.5;c.strokeRect(500-434*q,281.5-243.5*q,868*q,487*q)}
 if(v.cmark!='Off'){const l=v.cmark=='Small'?12:22;c.strokeStyle='#fff';c.lineWidth=2;for(const [a,b] of [[1,0],[-1,0],[0,1],[0,-1]]){c.beginPath();c.moveTo(500+a*l*.3,281+b*l*.3);c.lineTo(500+a*l,281+b*l);c.stroke()}}
 c.fillStyle=r?'#ff1414':G;c.beginPath();c.arc(91,500,8,0,7);c.fill();F(c,r?'REC':'STBY',106,501,21,{a:'left',c:r?'#ff1414':G});if(v.reclut!='D-Log'){c.fillStyle='#fff';RR(c,160,491,54,19,3);c.fill();F(c,v.reclut,187,501,14,{c:'#000',max:50})}F(c,v.reel,920,502,17,{a:'right',w:400,c:'#ccc'});
 if(r){c.strokeStyle='#ff1414';c.lineWidth=4;c.strokeRect(67,40,866,483)}}
const plain=c=>{c.fillStyle='#181818';c.fillRect(0,0,W,H)};
const pages={format(c){plain(c);c.fillStyle='#c8161f';c.beginPath();c.arc(500,190,50,0,7);c.fill();c.strokeStyle='#a00';c.lineWidth=5;c.beginPath();c.arc(500,190,56,-1.5,1.3);c.stroke();c.strokeStyle='#fff';c.lineWidth=3;c.beginPath();c.arc(500,190,15,.3,2.8);c.stroke();c.beginPath();c.arc(500,190,15,3.4,5.9);c.stroke();F(c,'Tap and hold to format DJI PROSSD',500,286,26);c.fillStyle='#3c3c3c';c.beginPath();c.arc(500,439,25,0,7);c.fill();F(c,'✕',500,440,22,{w:400})},
 profile(c){plain(c);c.fillStyle='#0c0c0c';c.fillRect(0,0,W,38);c.fillRect(0,525,W,37);F(c,'Import',173,19,18);F(c,'Export',390,19,18,{w:400,c:'#999'});c.fillStyle='#2d2d2d';RR(c,90,76,402,87,5);c.fill();F(c,'user_1',291,121,24);['Exit','Overwrite','Add','Delete'].forEach((n,i)=>F(c,n,173+i*217,543,18,{w:i%2?400:600,c:i==3?'#7c1218':i==1?'#999':'#fff'}))}};
function draw(c,w,h,s){s={on:true,view:'live',tab:1,val:first(),...s};c.save();c.setTransform(1,0,0,1,0,0);c.scale(w/W,h/H);c.fillStyle='#000';c.fillRect(0,0,W,H);if(s.on){if(s.val.rot){c.translate(W,H);c.rotate(Math.PI)}(pages[s.view]||(s.view=='menu'?menu:s.view=='live'?live:()=>{}))(c,s)}c.restore()}
/* touch areas: id, name, x, y, w, h on the board */
const LH=[['battery',0,0,66,38],['ei',120,0,120,38],['iris',325,0,120,38],['shutter',545,0,130,38],['fps',750,0,140,38],['mf',935,40,65,480],['media',0,44,64,62],['gmode',5,115,56,115],['bal',5,242,56,34],['af',5,280,56,34],['track',5,317,56,34],['vol',5,365,56,160],['stby',72,484,150,34],['reel',780,484,150,34],['nd',95,527,160,35],['wb',300,527,170,35],['tc',515,527,190,35],['res',775,527,130,35]];
function hot(s){if(!s.on)return[];if(s.view=='live')return LH.filter(q=>q[0]!='track'||s.sel=='track'||s.val.roi=='Smart').map(([i,...b])=>[i,by[i].n,...b]);
 if(s.view=='format')return [['x','Close',470,410,60,60]];if(s.view=='profile')return [['x','Exit',65,525,217,37]];if(s.view!='menu')return[];
 const o=[...TOP,...BOT].map((n,i)=>['T'+i,n,65+(i%4)*217,i<4?0:525,217,37]),t=tabs[s.tab],subs=tabs.map((q,i)=>[q,i]).filter(q=>q[0].tab==t.tab&&q[0].sub),k=subs.findIndex(q=>q[1]==s.tab);
 if(k>0)o.push(['S'+subs[k-1][1],'Previous: '+subs[k-1][0].sub,2,240,50,82]);if(k>=0&&k<subs.length-1)o.push(['S'+subs[k+1][1],'Next: '+subs[k+1][0].sub,948,240,50,82]);
 if(subs.length){const m=document.createElement('canvas').getContext('2d');m.font='400 19px Barlow,Roboto,Arial,sans-serif';let x=65;subs.forEach(([q,i])=>{const w=m.measureText(q.sub).width;o.push(['S'+i,q.sub,x-12,56,w+24,40]);x+=w+38})}
 if(t.n=='Storage')o.push(['left',by.left.n,65,100,427,310],['fmt',by.fmt.n,85,419,388,58]);
 t.items.forEach(x=>x.t&&o.push([x.id,x.n,...box(x,s.tab)]));return o}
return {draw,hot,by,first,tabs,TOP,BOT,pages};
})();
