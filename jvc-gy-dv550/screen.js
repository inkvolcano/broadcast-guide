/* What the viewfinder and the side display show on the GY-DV550. Shared by the 3D model and the working menu.
   Positions follow the figures in JVC's instructions SC96999-002: side display pages 16 and 24, status screens pages 27 to 30, safety zone, white balance and
   shutter page 31, camera menu pages 76 to 85, VCR setup menu pages 72, 73 and 102. The picture itself is a plain drawing, not from the manual. */
function drawScreen(g,W,H,s){
 const w=640,h=480,P=20.4,F='"Barlow Semi Condensed",Barlow,Arial,sans-serif';g.setTransform(W/w,0,0,H/h,0,0);
 const T=(t,x,y,z=27,c='#fff',a='left',o=1)=>{g.font='600 '+z+'px '+F;g.textAlign=a;g.textBaseline='middle';g.lineWidth=5;g.lineJoin='round';g.strokeStyle='rgba(0,0,0,.65)';if(o)g.strokeText(t,x,y);g.fillStyle=c;g.fillText(t,x,y)};
 /* spaced characters, as in the figures */
 const G=(t,x,y,p=P)=>[...String(t)].forEach((q,i)=>{if(q!=' ')T(q,x+(i+.5)*p,y,27,'#fff','center')}),GC=(t,y)=>G(t,320-t.length*P/2,y),GR=(t,x,y)=>G(t,x-t.length*17,y,17);
 g.clearRect(0,0,w,h);
 if(s.off){g.fillStyle='#050606';g.fillRect(0,0,w,h);return}
 const m=s.menu,v=s.vmenu,Y=k=>28+33.4*k;
 if(m&&!m.box||v){g.fillStyle='#0c0e10';g.fillRect(0,0,w,h)}else picture();
 if(v)vcr();else if(m)menu();else if(s.shut)GC(s.shut,h/2);else status();
 function picture(){g.fillStyle='#000';g.fillRect(0,0,w,h);if(s.black)return;
  g.save();if(s.wide){g.beginPath();g.rect(0,60,w,360);g.clip()}g.translate(-107,0);g.scale(480/450,480/450);scene(800,450);g.restore();zone()}
 /* the VF-P115B is a black and white viewfinder */
 function scene(w,h){
  if(s.bars){['#c0c0c0','#aaa','#878787','#717171','#4f4f4f','#3a3a3a','#161616'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(100+i*600/7,0,600/7+1,h*.67)});['#161616','#111','#4f4f4f','#111','#878787','#111','#c0c0c0'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(100+i*600/7,h*.67,600/7+1,h*.08)});[['#222',107],['#fff',107],['#2a2a2a',107],['#111',279]].reduce((x,[c,b])=>{g.fillStyle=c;g.fillRect(x,h*.75,b+1,h*.25);return x+b},100);if(s.zebra)zeb(w,h);return}
  const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#a3a3a3');q.addColorStop(.62,'#e4e4e4');q.addColorStop(.63,'#7d7d7d');q.addColorStop(1,'#505050');g.fillStyle=q;g.fillRect(0,0,w,h);
  g.fillStyle='#757575';g.fillRect(500,170,170,140);g.fillStyle='#666';g.beginPath();g.moveTo(480,175);g.lineTo(585,95);g.lineTo(690,175);g.fill();g.fillStyle='#dfdfdf';g.fillRect(530,205,36,40);g.fillRect(605,205,36,40);
  const cx=m&&m.box?408:300;g.fillStyle='#bdbdbd';g.beginPath();g.arc(cx,190,48,0,7);g.fill();g.fillStyle='#484848';g.beginPath();g.ellipse(cx,345,92,112,0,Math.PI,0);g.fill();g.fillRect(cx-92,343,184,110);
  const e=s.ev||0;if(e){g.fillStyle=e>0?`rgba(255,255,255,${Math.min(.85,e*.17)})`:`rgba(0,0,0,${Math.min(.9,-e*.17)})`;g.fillRect(0,0,w,h)}
  if(s.zebra)zeb(w,h);
  if(s.skin||m&&m.box){g.save();g.beginPath();g.arc(cx,190,48,0,7);g.clip();g.strokeStyle='rgba(20,20,20,.6)';g.lineWidth=3;for(let x=cx-160;x<cx+60;x+=12){g.beginPath();g.moveTo(x,250);g.lineTo(x+130,120);g.stroke()}g.restore()}}
 function zeb(w,h){g.save();g.beginPath();g.rect(0,140,w,142);g.clip();g.strokeStyle='rgba(20,20,20,.55)';g.lineWidth=3;for(let x=-200;x<w;x+=14){g.beginPath();g.moveTo(x,310);g.lineTo(x+190,120);g.stroke()}g.restore()}
 function zone(){if(!s.zone||m)return;const n=s.zone=='NORMAL',x=n?28:32,X=w-x,y0=n?28:82,y1=h-y0,k=n?70:26;g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();
  for(const [p,q,i,j] of [[x,y0,1,1],[X,y0,-1,1],[x,y1,1,-1],[X,y1,-1,-1]]){g.moveTo(p+i*k,q);g.lineTo(p,q);g.lineTo(p,q+j*k*.8)}
  for(const [q,i] of [[y0,1],[y1,-1]]){g.moveTo(w/2,q);g.lineTo(w/2,q+i*26)}for(const [p,i] of [[x,1],[X,-1]]){g.moveTo(p,h/2);g.lineTo(p+i*26,h/2)}
  if(s.centre){g.moveTo(w/2-34,h/2);g.lineTo(w/2+34,h/2);g.moveTo(w/2,h/2-34);g.lineTo(w/2,h/2+34)}g.stroke()}
 function meters(){for(let c=0;c<2;c++){const y=384+c*31;T('CH'+(c+1),200,y,25);for(let n=0;n<8;n++){g.fillStyle='rgba(0,0,0,.6)';const x=246+n*22,on=n<5;g.fillRect(x-2,y-(on?10:3.5),21,on?20:7);g.fillStyle='#fff';g.fillRect(x,y-(on?8:1.5),17,on?16:3)}}}
 function status(){
  if(s.date)G(s.date,16,22,17);if(s.time)G(s.time,16,s.date?56:22,17);
  if(s.st==2){g.fillStyle='rgba(0,0,0,.45)';g.fillRect(0,64,w,356);s.rows.forEach(([a,b],i)=>{G(a,36,84+38*i,19);G(b,318,84+38*i,19)});return}
  if(s.fn&&!(s.fnb&&s.bl))GR(s.fn,594,22);[[s.gain,100],[s.faw,180],[s.ae,250],[s.sd,291],[s.blk,331]].forEach(([t,y])=>t&&T(t,590,y,27,'#fff','right'));
  if(s.awb){if(!(s.awb[2]&&s.bl)){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(152,170,336,132);if(s.awb[1]=='OPERATION'){g.strokeStyle='#fff';g.lineWidth=3;g.setLineDash([40,12]);g.strokeRect(152,170,336,132);g.setLineDash([])}GC(s.awb[0],218);GC(s.awb[1],254)}}
  else{if(s.alarm1)GC(s.alarm1,214);if(s.alarm2)GC(s.alarm2,284);else if(s.event)GC(s.event,284)}
  if(s.st==1){if(s.rec2)G(s.rec2,36,350,17);if(s.sel)G(s.sel,36,384,17);if(s.iris)G(s.iris,36,415,17);G(s.mode,36,450,17);if(s.meter)meters();if(s.remain)T(s.remain,344,450,27,'#fff','center');GR(s.batt,594,450)}
  if(s.ssf)GR(s.ssf,594,415)}
 function menu(){GC(m.title,24);if(m.sub)GC(m.sub,85);if(m.box){g.strokeStyle='#fff';g.lineWidth=3;g.setLineDash([22,9]);g.strokeRect(237,134,196,162);g.setLineDash([])}
  const y0=m.box?326:m.sub?118:84;m.rows.forEach((r,i)=>{const y=y0+34*i;if(r.cur){g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(9,y-10);g.lineTo(27,y);g.lineTo(9,y+10);g.closePath();g.stroke()}
   G(r.t,34,y);if(r.v!=null){const x=19.2*P+16;G(':',x,y);if(!(r.ed&&s.bl))G(r.v,x+P,y,r.v.length>8?17.4:P)}});if(m.msg)GC(m.msg,y0+34*m.rows.length)}
 function vcr(){
  if(v.set){GC('DATA SET',220);return}
  if(v.hour){GC('(HOUR METER)',44);if(!s.bl)G('DH',32,104);G(':DRUM HOUR METER',73,104);G('000200H',503-7*P,142);return}
  if(!v.items){v.groups.forEach(([a,b],i)=>{const y=87+33*i;if(!(i==v.at&&s.bl))G(a,32,y);G(':'+b,32+4.2*P,y)});return}
  v.items.forEach(([a,b,c],i)=>{const y=87+72*i;if(!(i==v.at&&s.bl))G(a,32,y);G(':'+b,32+3*P,y,Math.min(P,570/(b.length+4)));G(c,560-c.length*P,y+33)})}
}
/* ---------- side display (61.6 x 32 mm on the model): seven-segment figures and the marks printed around them ---------- */
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'fabc',8:'abcdefg',9:'abcdfg','-':'g',A:'abcefg',a:'abcdeg',b:'fgedc',B:'fgedc',C:'afed',c:'ged',D:'bcdeg',d:'bcdeg',E:'afged',e:'afged',F:'afge',f:'afge',G:'afedc',g:'afedc',H:'fbgec',h:'fgec',I:'bc',i:'c',K:'fgec',L:'fed',M:'efabc',m:'efabc',n:'egc',N:'egc',o:'egcd',O:'abcdef',P:'fabge',p:'fabge',r:'eg',R:'eg',S:'afgcd',s:'afgcd',t:'fged',T:'abc',U:'fedcb',u:'edc',v:'edc',V:'fedcb',Y:'fgbcd'};
function drawCounter(g,W,H,s){
 const w=1000,h=520,F='"Barlow Semi Condensed",Barlow,Arial,sans-serif';g.setTransform(W/w,0,0,H/h,0,0);
 const lit=s.light,bg=lit?'#b9d8a6':'#a3ab9b',ink='#141a16',ghost='rgba(20,26,22,.055)';g.fillStyle=s.off?'#8c9387':bg;g.fillRect(0,0,w,h);if(s.off)return;const d=s.dsp||{};
 const T=(t,x,y,z,a='left',c=ink)=>{g.font='600 '+z+'px '+F;g.textAlign=a;g.textBaseline='middle';g.fillStyle=c;g.fillText(t,x,y)};
 /* a digit in a slanted box */
 const dig=(ch,x,y,a,b,t)=>{const on=SEG[ch]||'',k=b*.14,X=(u,v)=>[x+u*a+k*(1-v)*1,y+v*b],bar=(p,q)=>{g.beginPath();g.moveTo(...p);g.lineTo(...q);g.stroke()},m=.07;g.lineWidth=t;g.lineCap='butt';
  for(const [n,p,q] of [['a',[.12,0],[.88,0]],['b',[1,m],[1,.5-m]],['c',[1,.5+m],[1,1-m]],['d',[.12,1],[.88,1]],['e',[0,.5+m],[0,1-m]],['f',[0,m],[0,.5-m]],['g',[.12,.5],[.88,.5]]]){g.strokeStyle=on.includes(n)?ink:ghost;bar(X(...p),X(...q))}};
 g.strokeStyle=ink;g.lineWidth=5;for(const [x0,y,x1] of [[14,152,986],[330,322,986]]){g.beginPath();g.moveTo(x0,y);g.lineTo(x1,y);g.stroke()}
 /* level meters */
 for(let c=0;c<2;c++){const y=c?118:44;T('CH '+(c+1),18,y,34);const lv=(d.lv||[0,0])[c];for(let i=0;i<17;i++){g.fillStyle=i<lv?ink:ghost;g.fillRect(163+i*25,y-15,19,30)}if(d.over){g.fillStyle=ink;g.fillRect(592,y-16,74,32);T('OVER',629,y+1,28,'center',bg)}}
 [['-∞',165],['40',223],['30',273],['20',373],['10',473],['0',573],['dB',620]].forEach(([t,x])=>T(t,x,81,26,'center'));
 const on=(k,t,x,y,z,a)=>T(t,x,y,z,a,d[k]?ink:ghost);
 on('autooff','AUTO OFF',704,44,34);on('dew','DEW',910,44,34);on('servo','SERVO',704,118,34);on('rf','RF',846,118,34);on('li','Li',934,118,34);
 on('k32','32k',18,186,33);on('k48','48k',250,186,33);on('slave','SLAVE',392,186,33);on('pb','PB',590,186,33);T('N',738,186,33,'left',d.ndf?ink:ghost);T('DF',757,186,33,'left',d.ndf||d.df?ink:ghost);on('hold','HOLD',884,186,33);
 on('lock','AUD LOCK',18,246,34);on('sp','SP',234,240,38);on('wide','WIDE',210,298,37);if(d.menu){g.fillStyle=ink;g.fillRect(14,290,82,38);T('MENU',55,310,32,'center',bg)}
 /* counter: eight digits in pairs */
 const t=[...(d.txt||'        ')],px=i=>334+(i%2)*70+(i>>1)*162;for(let i=0;i<8;i++)if(!(s.bl&&d.blink==i))dig(t[i],px(i),216,54,92,11);
 (d.colon||[]).forEach(i=>{const x=482+i*162;for(const y of [242,282]){g.fillStyle=ink;g.fillRect(x-(y-242)*.12,y,10,10)}});[...(d.unit||'')].forEach((u,i)=>u!=' '&&T(u,474+i*162,309,24));
 /* tape, battery */
 g.strokeStyle=d.tape?ink:ghost;g.lineWidth=5;g.strokeRect(18,414,122,62);for(const x of [52,106]){g.beginPath();g.arc(x,445,23,0,7);g.stroke()}
 on('remain','REMAIN',128,362,35);{const r=d.remain||'---';[0,1,2].forEach(i=>dig(r[i],[286,374,448][i],354,48,88,7));if(d.remain){g.fillStyle=ink;g.fillRect(356,378,9,9);g.fillRect(352,412,9,9)}T('H',340,444,26,'left',d.remain?ink:ghost);T('M',508,444,26,'left',d.remain?ink:ghost)}
 on('rev','REV',556,382,34);on('fwd','FWD',664,382,34);g.lineWidth=6;for(const [k,x0,x1,dx] of [['rev',560,636,1],['fwd',734,658,-1]]){g.fillStyle=g.strokeStyle=d[k]?ink:ghost;g.beginPath();g.moveTo(x0,434);g.lineTo(x1,434);g.stroke();g.beginPath();g.moveTo(x0-4*dx,437);g.lineTo(x0+24*dx,437);g.lineTo(x0+24*dx,408);g.fill()}
 T('E',776,360,33);on('batt','BATT',870,360,33,'center');T('F',958,360,33);g.strokeStyle=ink;g.lineWidth=5;g.strokeRect(774,396,196,48);g.fillStyle=ink;g.fillRect(972,408,12,24);for(let i=0;i<7;i++){g.fillStyle=i<(d.bars||0)?ink:ghost;g.fillRect(783+i*26.5,404,20,32)}
}
