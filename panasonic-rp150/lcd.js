/* Draws the touch screen of the AW-RP150, as pictured in the operating instructions (pages 25 and 40 to 81).
   RP_LCD.draw(ctx, w, h, state) is used by the practice menu and by the screen on the 3D model.
   RP_LCD.hits(state) gives the places that react to touch, in the same 1000 x 588 grid. */
window.RP_LCD=(()=>{
const W=1000,H=588,INK='#231f20',BLUE='#42485c',BAR='#5a6279',GREY='#d1d2d3',YEL='#edd31f',NAVY='#2d4569',NAVY2='#46597d';
const X0=101,CW=199.6,X4=X0+4*CW+4,MW=159.8,ROW=[218,291.6,365.2,438.8,512.4];
const S0=()=>({on:true,scr:'status',page:1,g:'PAINT',m:0,row:0,v:{},hold:0,reg:[1,2,3,4,12,13,14,16],sel:10,type:'',rocker:['ZOOM','ENABLE'],blink:null});
const menu=s=>RP_MENU[s.g].m[s.m],key=(s,r,c)=>[s.g,s.m,r,c].join('|');
const val=(s,r,c)=>{const x=menu(s)[2][r]?.[c];return x?s.v[key(s,r,c)]??x[1]:''};
const per=s=>+(s.v['PMEM/TMEM|5|3|0']||20),pages=s=>{const [,,rows,x={}]=menu(s);return x.list?100/per(s):x.pad?1:Math.max(1,Math.ceil(rows.length/5))};
const mpages=s=>Math.ceil(RP_MENU[s.g].m.length/10),mp=s=>s.mp??Math.floor(s.m/10),pg=s=>s.pg||0;
function draw(c,w,h,st){const s={...S0(),...st};c.save();c.setTransform(w/W,0,0,h/H,0,0);
 const box=(x,y,a,b,f)=>{c.fillStyle=f;c.fillRect(x,y,a,b)},t=(q,x,y,z,f='#fff',al='center',max,b='600')=>{c.font=`${b} ${z}px "Barlow Condensed",Barlow,"Arial Narrow",Arial,sans-serif`;c.fillStyle=f;c.textAlign=al||'center';c.textBaseline='middle';c.fillText(q,x,y,max)},tri=(x,y,d,z)=>{c.fillStyle='#fff';c.beginPath();for(const [a,b] of [[-.62,1],[-.62,-1],[.62,0]]){const p=d=='l'?[x-a*z,y+b*z]:d=='r'?[x+a*z,y+b*z]:d=='u'?[x+b*z,y-a*z]:[x+b*z,y+a*z];c.lineTo(...p)}c.fill()};
 box(0,0,W,H,'#0b0b0c');if(!s.on){c.restore();return}box(0,0,W,H,INK);
 s.scr=='status'?status():menus();c.restore();
 function status(){const g=(q,x,y,z,f,al)=>{c.letterSpacing='2px';t(q,x,y,z,f,al);c.letterSpacing='0px'},line=(x,y,x1)=>box(x,y,x1-x,1.5,'#bbb'),cell=(x,y,a,b,h1,q,v,f,f2,ce)=>{box(x,y,a,h1,f);g(q,x+a/2,y+h1/2+1,24);c.strokeStyle=f;c.lineWidth=2;f2?box(x,y+h1,a,b-h1,f2):c.strokeRect(x+1,y+h1,a-2,b-h1);ce?g(v,x+a/2,y+h1+(b-h1)/2+1,24):t(v,x+a-10,y+h1+(b-h1)/2+1,26,'#fff','right')};
  g('CAM112 :AW-UE150',4,19,26,'#fff','left');g('TALLY :',420,19,26,'#fff','left');box(553,9,20,20,'#e31b23');box(578,9,20,20,'#5cc653');g(s.page+' / 2',995,19,26,'#fff','right');box(0,37,W,3,'#555');
  c.strokeStyle='#ddd';c.lineWidth=2;c.strokeRect(12,56,146,134);t('CAM',85,88,50);t('112',85,147,72);
  [['I R I S','CLOSE','OPEN',75,430,65],['ZOOM','WIDE','TELE',127,430,42],['FOCUS','NEAR','FAR',179,430,136]].forEach(([a,b,d,y,x,l],i)=>{g(a,186,y,25,'#fff','left');g(':',304,y,25);g(b,x-10,y,25,'#fff','right');box(x-4,y-9,l,18,'#5cc653');g(d,572,y,25,'#fff','left');if(i<2)line(186,y+26,770)});g('F 10 . 0',768,75,25,'#6fd0ef','right');
  box(784,47,2,150,'#555');g('NO  ALARM',893,127,25);
  if(s.page==1){const ttl=(q,x,y,a,b)=>{line(a,y,x-60);line(x+60,y,b);g(q,x,y,25)};
   ttl('GAIN',208,248,18,395);cell(14,266,182,74,33,'R','0','#ed1c24');cell(212,266,182,74,33,'B','0','#2f62ae');
   ttl('PED',208,382,18,395);cell(14,398,182,84,37,'R','0','#ed1c24');cell(212,398,182,84,37,'B','0','#2f62ae');cell(408,398,182,84,37,'M.PED','0','#8a8c8e');
   g('TILT :  0000  /  PAN : +0001',705,272,25);line(620,382,710);line(890,382,980);g('ROCKER',800,382,25);
   cell(610,398,182,84,40,'SELECT',s.rocker[0],'#33466f','#0d2342',1);cell(806,398,182,84,40,'MODE',s.rocker[1],'#33466f','#0d2342',1)}
  else for(let i=0;i<10;i++){const u=RP_MENU.FUNCTION.m[0][2][i>>2][i%4],v=s.v[`FUNCTION|0|${i>>2}|${i%4}`]??u[1];cell(12+(i%5)*198,i<5?252:390,184,76,36,'USER'+(i+1),v=='CAM LCK'?'CAM LOCK':v,'#33466f','#0d2342',1)}
  for(let i=0;i<4;i++){const K={'SHTER SPD':'SHTER SPEED'},v=s.v['MAINTENANCE|1|0|'+i]??['GAIN','SHTER SPD','SCENE','COLOR TMP'][i];box(i*250+1,493,248,32,GREY);g(K[v]||v,i*250+125,510,25,'#222');box(i*250,493,1.5,95,'#777');t(knobVal(s,v),i*250+125,558,50)}}
 function menus(){const G=RP_MENU[s.g],M=menu(s),[,,rows,x={}]=M,q=mp(s),P=pg(s);
  t('CAM01 :  AW-UE150',12,18,27,'#fff','left');t(`${q+1}/${mpages(s)}`,985,18,27,'#fff','right');
  box(0,35,92,173,BLUE);tri(46,121,'l',22);box(X4+4,35,W-X4-4,173,BLUE);tri((X4+4+W)/2,121,'r',22);
  for(let i=0;i<10;i++){const e=G.m[q*10+i],px=X0+(i%5)*(MW+1.4),y=i<5?35:123,on=e&&q*10+i==s.m;if(x.list&&i>5)continue;
   box(px,y,MW,85,on?YEL:BLUE);box(px,y,MW,24,on?'#d8b535':BAR);if(!e)continue;t(q*10+i+1,px+MW/2,y+13,28,on?'#222':'#fff');
   const a=e[0],l={'WHITE BALANCE':['WHITE','BALANCE'],'BLACK GAMMA':['BLACK','GAMMA'],'PMEM LIST':['PMEM','LIST'],'CAMERA MENU OP':['CAMERA','MENU OP'],'CONNECT SETTING':['CONNECT','SETTING'],'MANUAL IP SET':['MANUAL','IP SET'],'AUTO IP SET':['AUTO','IP SET'],'RP IP SET':['RP','IP SET'],'GPIO CAM SEL':['GPIO','CAM SEL']}[a]||a.split(' ');
   if(l.length>1){t(l[0],px+MW/2,y+42,32,on?'#222':'#fff',0,MW-8);t(l[1],px+MW/2,y+70,32,on?'#222':'#fff',0,MW-8)}else t(l[0],px+MW/2,y+56,32,on?'#222':'#fff',0,MW-8)}
  if(x.list){t('STORE : Push  F1 + PMEM No.',580,148,34);t('DELETE :  Push F4 + PMEM No.',580,187,34)}
  for(const [y,b] of [[218,75],[296,142],[441,144]])box(X4+4,y,W-X4-4,b,BLUE);tri((X4+4+W)/2,262,'u',18);t(`${P+1}/${pages(s)}`,(X4+4+W)/2,366,28);tri((X4+4+W)/2,505,'d',18);
  if(x.list){const n=per(s),cols=n/5,cw=(4*CW)/cols;for(let r=0;r<5;r++){box(0,ROW[r],92,70,NAVY2);for(let i=0;i<cols;i++){const no=P*n+r*cols+i+1,f=no==s.sel?YEL:s.reg.includes(no)?GREY:NAVY,k=f==NAVY?'#fff':'#222',px=X0+i*cw;box(px,ROW[r],cw-3,70,f);if(n==20){t(no,px+cw/2,ROW[r]+18,34,k);box(px+4,ROW[r]+34,cw-11,1,'#8a8c8e');t('PRE'+no,px+cw/2,ROW[r]+53,34,k)}else t(no,px+cw/2,ROW[r]+36,36,k)}}return}
  for(let r=0;r<5;r++){const i=P*5+r,R=rows[i],y=ROW[r];box(0,y,92,70,BLUE);
   if(x.pad&&r){['123','456','789','C0E'][r-1].split('').forEach((d,j)=>{box(X0+j*CW,y,CW-3,70,GREY);t({C:'CLEAR',E:'EXEC'}[d]||d,X0+j*CW+CW/2,y+36,36,'#222')});continue}
   if(R)t(x.num?x.num[i]:i+1,46,y+31,38);let j=0,k=0;while(j<4){const e=R?.[k],m=e?.[4]||{},w=m.w||1,px=X0+j*CW,cw=w*CW-3;
    box(px,y,cw,35,GREY);box(px,y+35,cw,35,'#231f20');c.strokeStyle='#555a6c';c.lineWidth=1.5;c.strokeRect(px,y,cw,70);
    if(e){const v=val(s,i,k),pre=m.pre,ye=pre&&s.tm?.includes(+e[0]);if(ye){box(px,y,cw,70,YEL)}t(e[0],px+cw/2,y+19,33,'#222',0,cw-6);const right=s.g=='PAINT'&&/^-?[\d.]+%?$/.test(v)&&v!='0.45'||s.g=='FUNCTION'&&s.m==5&&/^\d+$/.test(v);if(s.blink!=`${i}|${k}`||!s.off)t(v,right?px+cw-8:px+cw/2,y+53,34,ye?'#222':'#fff',right?'right':'center',cw-8)}
    j+=w;k++}}}}
const knobVal=(s,v)=>({SCENE:s.v['PAINT|0|0|0']??'SCENE1',GAIN:s.v['PAINT|4|0|1']??'0dB','G PED':s.v['PAINT|2|0|1']??'0','B.GAMMA':'0','M.DTL':'0','DC M.DTL':'0'}[v]??'–');
function hits(st){const s={...S0(),...st},a=[];if(!s.on)return a;
 if(s.scr=='status'){if(s.page==1)a.push(['rock0',610,398,182,84,'ROCKER SELECT'],['rock1',806,398,182,84,'ROCKER MODE']);else for(let i=0;i<10;i++)a.push(['user'+i,12+(i%5)*198,i<5?252:390,184,76,'USER'+(i+1)]);return a}
 const [,,rows,x={}]=menu(s),P=pg(s);a.push(['ml',0,35,92,173,'Previous menu page'],['mr',X4+4,35,W-X4-4,173,'Next menu page'],['pu',X4+4,218,W-X4-4,75,'Previous settings page'],['pd',X4+4,441,W-X4-4,144,'Next settings page']);
 RP_MENU[s.g].m.forEach((e,i)=>{if(Math.floor(i/10)!=mp(s))return;const j=i%10;a.push(['m'+i,X0+(j%5)*(MW+1.4),j<5?35:123,MW,85,'Menu '+e[0]])});
 if(x.list){const n=per(s),cols=n/5,cw=4*CW/cols;for(let i=0;i<n;i++)a.push(['n'+(P*n+i+1),X0+(i%cols)*cw,ROW[Math.floor(i/cols)],cw-3,70,'Preset '+(P*n+i+1)]);return a}
 for(let r=0;r<5;r++){const i=P*5+r;if(x.pad&&r){['123','456','789','C0E'][r-1].split('').forEach((d,j)=>a.push(['k'+d,X0+j*CW,ROW[r],CW-3,70,{C:'CLEAR',E:'EXEC'}[d]||d]));continue}if(!rows[i])continue;if(rows[i].length&&(!x.num||x.num[i]))a.push(['r'+i,0,ROW[r],92,70,'Row '+(i+1)]);
  rows[i].forEach((e,k)=>{if(e?.[4]?.pre)a.push(['t'+e[0],X0+k*CW,ROW[r],CW-3,70,'Tracing memory '+e[0]])})}
 return a}
return {W,H,S0,draw,hits,menu,key,val,pages,mpages,mp,pg,per,ROW,X0,CW}})();
