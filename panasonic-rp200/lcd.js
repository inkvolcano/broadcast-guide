/* Draws the touch panel of the AW-RP200 as pictured in the operating instructions (pages 27 to 32, 38 to 47, 60 to 64, 69, 84, 106, 108).
   RP2_LCD.draw(ctx, w, h, state) serves the practice screen and the screen on the 3D model.
   RP2_LCD.hits(state) lists the places that react to touch, on the same 1000 x 600 grid: [x, y, w, h, action, name]. */
window.RP2_LCD=(()=>{
const W=1000,H=600,TILE='#2c2d30',GREY='#808488',YEL='#efcf26',GRN='#5fc463',LINE='#4c4e52',GS=['PAINT','CAMERA SETTING','RP MENU','PMEM/TMEM/MACRO','CONNECT'];
const SC={'WHITE BALANCE':['W. BAL MODE','COLOR TEMP'],GAIN:['MASTER GAIN','R GAIN','G GAIN','B GAIN'],'SHUTTER/ND':['SHUTTER SW','SHUTTER MODE','SHUTTER SPEED','ND'],PED:['MASTER PED','R PED','G PED','B PED'],'DTL/DNR':['DETAIL SW','MASTER DETAIL','PEAK(DTL) FREQ','DNR'],'ZOOM/OIS':['ZOOM MODE','DIGITAL EXT','O.I.S. SW','O.I.S. MODE'],'PAN/TILT':['P/T SPEED MODE','SPEED w/ ZOOM','FOCUS ADJ w PTZ'],PMEM:['OPERATION MODE','RECALL SPEED SEL','SPEED TABLE','PMEM SPEED/TIME']};
const S0=()=>({on:true,scr:'status',pg:1,view:'status',vp:1,wfm:'RGB',g:0,m:0,row:0,rp:0,tp:0,v:{},sc:'',cam:1,pre:1,preReg:[1,2],mac:0,macReg:[1,2],op:'RECALL',lay:20,p:{cam:0,pre:0,mac:0},pop:null});
const menu=s=>RP2[GS[s.g]].m[s.m],key=(g,m,i)=>g+'|'+m+'|'+i,item=(g,m,i)=>RP2[GS[g]].m[m][2][i],val=(s,i,g=s.g,m=s.m)=>s.v[key(g,m,i)]??item(g,m,i)[1];
const find=(g,m,n)=>RP2[GS[g]].m[m][2].findIndex(x=>x[0]==n);
const kind=s=>s.scr=='menu'?(s.g==3&&s.m==0?'pre':s.g==3&&s.m==2?'mac':''):s.scr=='status'&&s.view!='status'?s.view:'';
const cnt=k=>k=='cam'?200:100,pages=(s,k)=>cnt(k)/s.lay;
const rows=s=>menu(s)[3],rpages=s=>rows(s)?(menu(s)[4]||Math.ceil(rows(s).length/5)):1;
const con=(s,n)=>n<=16?s.v[key(4,0,n+1)]??item(4,0,n+1)[1]:s.v['cam'+n]??'NO ASSIGN';
/* what stands under a function dial: [value, group, menu, item] */
function bar(s){const names=s.sc?SC[s.sc]:[11,12,13,14].map(i=>val(s,i,2,1));return [0,1,2,3].map(c=>{const n=names[c];if(!n)return ['',''];
 if(n=='PAGE SWITCHING')return [n,'PREV/NEXT'];if(n=='SCENE')return [n,val(s,0,0,0),0,0,0];
 if(n=='OPERATION MODE'||n=='PMEM OP MODE')return [n,s.op];
 const own={'L-ROCKER':[2,2,0],'R-ROCKER':[2,2,1],'L-STICK':[2,2,9],'2nd CAM NUM':[2,2,10],'L-STICK SPEED':[2,2,11],'RECALL SPEED SEL':[3,3,1],'PMEM SPEED SEL':[3,3,1]}[n];
 if(own)return [n,val(s,own[2],own[0],own[1]),...own];return [n,'–']})}
const TX=i=>85+(i%5)*168.7,TY=i=>i%10<5?40:126,CX=c=>84+c*209.8,RY=r=>224+r*74.6;
function draw(c,w,h,st){const s={...S0(),...st};c.save();c.setTransform(w/W,0,0,h/H,0,0);
 const box=(x,y,a,b,f)=>{c.fillStyle=f;c.fillRect(x,y,a,b)},rr=(x,y,a,b,r,f,l)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+a,y,x+a,y+b,r);c.arcTo(x+a,y+b,x,y+b,r);c.arcTo(x,y+b,x,y,r);c.arcTo(x,y,x+a,y,r);if(f){c.fillStyle=f;c.fill()}if(l){c.strokeStyle=l;c.lineWidth=2;c.stroke()}},
 t=(q,x,y,z,f='#fff',al='center',max)=>{c.font=`500 ${z}px "Barlow Semi Condensed","Barlow Condensed",Barlow,"Arial Narrow",Arial,sans-serif`;c.fillStyle=f;c.textAlign=al;c.textBaseline='middle';c.fillText(q,x,y,max)},
 chev=(x,y,d,on=1)=>{c.strokeStyle=on?'#fff':'#4a4c50';c.lineWidth=2.4;c.beginPath();const p=d=='l'?[5,-10,-5,0,5,10]:d=='r'?[-5,-10,5,0,-5,10]:d=='u'?[-10,5,0,-5,10,5]:[-10,-5,0,5,10,-5];c.moveTo(x+p[0],y+p[1]);c.lineTo(x+p[2],y+p[3]);c.lineTo(x+p[4],y+p[5]);c.stroke()};
 box(0,0,W,H,'#0b0c0d');if(!s.on){c.restore();return}
 if(s.scr=='menu')menus();else if(s.scr=='video'&&s.vp==1)full();else{lens();s.scr=='video'?video():status()}
 if(s.pop)popup();c.restore();
 function tally(x){t('TALLY:',x,20,25,'#fff','left');for(let i=0;i<3;i++){c.strokeStyle='#fff';c.lineWidth=2;c.strokeRect(x+82+i*25,12,15,15)}}
 function lens(){t('CAM'+s.cam,8,20,25,'#fff','left');t('AW-UE160',188,20,25,'#fff','left');tally(410);
  if(val(s,7,2,0)=='LOCK'){c.strokeStyle='#2f9a46';c.lineWidth=2.5;c.beginPath();c.arc(384,14,5,Math.PI,0);c.stroke();rr(376,15,16,13,2,'#2f9a46')}
  t((s.scr=='video'?s.vp-1:s.pg)+'/4',994,20,25,'#fff','right');box(8,34,178,164,TILE);box(192,34,800,164,TILE);t(s.cam,97,82,62);t('[AW-UE160]',97,134,25,'#fff','center',168);t('GROUP'+Math.ceil(s.cam/10),97,170,25);
  [['IRIS','CLOSE',.55,'OPEN','F6.9'],['ZOOM','WIDE',.015,'TELE','1'],['FOCUS','NEAR',.48,'FAR','48']].forEach(([a,b,f,d,e],i)=>{const y=70+i*46;t(a,210,y,25,'#fff','left');t(':',302,y,25);t(b,392,y,25,'#fff','right');box(400,y-12,200,24,'#0b0c0d');c.strokeStyle=LINE;c.lineWidth=1.5;c.strokeRect(400,y-12,200,24);box(402,y-10,196*f,20,GRN);t(d,612,y,25,'#fff','left');t(e,688,y,25,GRN,'left')});
  t('PAN : ←',786,70,25,'#fff','left');t('111.0°',972,70,25,'#fff','right');t('TILT : ↑',786,116,25,'#fff','left');t('25.0°',972,116,25,'#fff','right');t('NO ALARM',786,162,25,'#fff','left')}
 function pgbtns(n,on,y,first=0){const hs=pbx(n);for(const [x,wd,k] of hs){const sel=k===on;rr(x,y,wd,26,2,sel?'#e9eaea':'#0b0c0d',LINE);k=='<'?chev(x+wd/2,y+13,'l'):k=='>'?chev(x+wd/2,y+13,'r'):t(k,x+wd/2,y+14,22,sel?'#111':'#fff')}}
 function fbar(y=512){bar(s).forEach(([n,v],i)=>{const x=8+i*245;box(x,y,242,28,n?GREY:TILE);box(x,y+30,242,54,TILE);t(n,x+121,y+15,24,'#fff','center',232);t(v,x+121,y+58,n&&v.length>9?31:38,'#fff','center',232)})}
 function pair(x,y,a,h1,h2,q,v,col='#a4a7aa'){rr(x,y,a,h1+h2,3,TILE,TILE);box(x+2,y+h1,a-4,h2-2,'#0b0c0d');t(q,x+a/2,y+h1/2+1,24,col,'center',a-8);t(v,x+a/2,y+h1+h2/2,24,'#fff','center',a-8)}
 function status(){if(s.view!='status'){grid(s.view,212,250,556);return}
  pgbtns(4,s.pg,213);
  if(s.pg<4){t('STATUS',500,257,24);[['M.GAIN','0dB'],['SHUTTER','OFF'],['COLOR TEMP','3200K'],['ND','THROUGH'],['M.PED','0'],['–','–']].forEach(([a,b],i)=>pair(12+i*163,272,157,32,46,a,b));
   if(s.pg==1)[['GAIN',12],['PED',501]].forEach(([q,x])=>{box(x,356,483,126,TILE);t(q,x+241,376,24,'#a4a7aa');[['R','#8a2529'],['G','#28603a'],['B','#2f3f94']].forEach(([l,f],i)=>{const X=x+24+i*153;box(X,402,132,58,f);box(X+2,428,128,30,'#0b0c0d');t(l,X+66,416,24);t('0',X+66,444,24)})});
   else{const a=s.pg==2?[['L-STICK',val(s,9,2,2)],['L-ROCKER',val(s,0,2,2)],['R-ROCKER',val(s,1,2,2)],['IRIS DIAL',val(s,3,2,2)],['FOCUS DIAL',val(s,2,2,2)],['STICK BTN',short(val(s,10,2,1))]]:[['L-STICK',val(s,9,2,2)],['L-ROCKER',val(s,0,2,2)],['STICK BTN',short(val(s,10,2,1))],['MODE','–'],['STATUS','–'],['–','–']];
    if(s.pg==2)t('ASSIGN',500,372,24);else{t('ASSIGN',256,372,24);t('TRACKING',745,372,24)}a.forEach(([q,v],i)=>pair(12+i*163,392,157,32,46,q,v))}}
  else{t('USER BUTTON',500,257,24);for(let i=0;i<12;i++){const [x,y]=ub(i),e=i==11;if(e){rr(x,y,157,92,4,TILE);t('ENABLE',x+78,y+62,24,YEL);t('STICK/BTN',x+78,y+28,22,YEL);continue}rr(x,y,157,92,4,s.usr===i?YEL:TILE);t(i==10?'STICK BTN':'USER '+(i+1),x+78,y+28,22,s.usr===i?'#111':'#a4a7aa');t(short(val(s,i,2,1)),x+78,y+62,24,s.usr===i?'#111':'#fff','center',150)}}
  fbar()}
 function grid(k,y0,y1,yb){const ly=s.lay,P=s.p[k],n0=P*ly;[20,50].forEach((n,i)=>{rr(12+i*140,y0+1,136,26,2,ly==n?'#e9eaea':'#0b0c0d',LINE);t(n,80+i*140,y0+15,22,ly==n?'#111':'#fff')});
  const np=pages(s,k),win=np>5?Math.min(np-5,Math.max(0,P-2)):0;for(const [x,wd,q] of pbx(Math.min(5,np))){const l=typeof q=='number'?q+win:q,sel=l===P+1;rr(x,y0+1,wd,26,2,sel?'#e9eaea':'#0b0c0d',LINE);q=='<'?chev(x+wd/2,y0+14,'l'):q=='>'?chev(x+wd/2,y0+14,'r'):t(l,x+wd/2,y0+15,22,sel?'#111':'#fff')}
  for(let i=0;i<ly;i++){const n=n0+i+1,[x,y,a,b]=gc(ly,i,y1,yb),lit=k=='cam'?con(s,n)!='NO ASSIGN':(k=='pre'?s.preReg:s.macReg).includes(n),sel=(k=='cam'?s.cam:k=='pre'?s.pre:s.mac)==n;
   rr(x,y,a,b,5,sel?(k=='cam'?'#ea7125':YEL):lit?'#36373b':'#18191b');const f=sel?'#161616':lit?'#fff':'#4b4d50',nm=k=='cam'?'CAM ':k=='pre'?'PRESET':'MACRO';
   if(ly==50)t('CPM'[['cam','pre','mac'].indexOf(k)]+' '+n,x+a/2,y+b/2+1,22,f);else if(k=='cam')t(nm+n,x+a/2,y+b/2+1,26,f);else{t(n,x+a/2,y+b*.27,21,f);t(nm+String(n).padStart(3,0),x+a/2,y+b*.68,24,f,'center',a-6)}}
  const r=`${n0+1}-${n0+ly}`,B=k=='cam'?['','','','CAM '+r]:k=='pre'?['MODE:'+val(s,1,3,3),'SPEED UNIT:'+(s.su||'STEP'),'SPEED:20','PMEM '+r]:['–','CANCEL','','MACRO '+r];
  B.forEach((q,i)=>{const x=8+i*245;box(x,yb+4,242,H-yb-14,TILE);t(q,x+121,(yb+4+H-10)/2+1,24,'#fff','center',236)})}
 function menus(){const G=RP2[GS[s.g]].m,np=Math.ceil(G.length/10),n0=s.tp*10;t('CAM'+s.cam,8,20,25,'#fff','left');tally(410);t(`${s.tp+1}/${np}`,994,20,25,'#fff','right');
  for(let i=0;i<10;i++){const M=G[n0+i],x=TX(i),y=TY(i),sel=n0+i==s.m;if(s.g==3&&s.m==0&&i>=7){if(i==7){rr(x,y,500.4,82,7,TILE);t('STORE:Push F1 + PMEM No.',x+250,y+24,24);t('DELETE:Push F4 + PMEM No.',x+250,y+58,24)}continue}
   rr(x,y,163,82,7,sel?YEL:TILE);if(!M)continue;const f=sel?'#161616':'#fff',l=M[0].split('\n');t(n0+i+1,x+81,y+13,22,f);l.length==1?t(l[0],x+81,y+51,25,f,'center',156):l.forEach((q,j)=>t(q,x+81,y+37+j*26,25,f,'center',156))}
  rr(18,72,48,102,3,'#0b0c0d',LINE);chev(42,123,'l',np>1);rr(941,72,48,102,3,'#0b0c0d',LINE);chev(965,123,'r',np>1);
  const k=kind(s);if(k){grid(k,212,250,556);return}
  const R=rows(s),rp=rpages(s);
  for(let r=0;r<5;r++){const y=RY(r),ri=s.rp*5+r,row=(R||[])[ri]||[],on=R&&(R[ri]||(s.m==0&&s.g==4)),sel=R&&row.length&&ri==s.row;rr(18,y,906,68,5,sel?YEL:TILE);on||!R?t(ri+1,52,y+34,25,sel?'#161616':'#fff'):0;
   for(let q=0;q<4;q++){box(CX(q)+1,y+3,206,30,sel?'#83782c':GREY);box(CX(q)+1,y+33,206,32,'#0b0c0d')}
   const lf=sel?'#fff':'#111';
   if(s.g==4&&s.m==0&&ri>4){for(let q=0;q<4;q++){const n=(ri-1)*4+q+1;if(n>200)break;t('CAM'+n,CX(q)+104,y+19,23,lf);t(con(s,n),CX(q)+104,y+50,24)}}
   for(const [i,col,sp] of row){const it=menu(s)[2][i],v=val(s,i);if(sp>1&&it[3]!='ip'){box(CX(col)+1,y+3,206+209.8*(sp-1),30,sel?'#83782c':GREY);box(CX(col)+1,y+33,206+209.8*(sp-1),32,'#0b0c0d');t(it[0],CX(col)+104.9*sp,y+19,23,lf);t(v,CX(col)+104.9*sp,y+50,24);continue}
    t(it[0],CX(col)+104,y+19,23,lf,'center',200);if(it[3]=='ip')v.split('.').forEach((o,q)=>t(o,CX(q)+104,y+50,24));else t(v,CX(col)+104,y+50,24,'#fff','center',200)}}
  rr(941,243,48,102,3,'#0b0c0d',TILE);chev(965,294,'u',rp>1);rr(941,466,48,102,3,'#0b0c0d',TILE);chev(965,517,'d',rp>1);t(`${s.rp+1}/${rp}`,964,405,25,'#fff')}
 function wave(x,y,a,b){box(x,y,a,b,'#0b0c0d');['100','80','60','40','20','0'].forEach((q,i)=>{const Y=y+14+i*(b-44)/5;t(q,x+30,Y,15,'#8a7a5a','right');box(x+36,Y,a-44,1,'#4a4334')});t(s.wfm,x+8,y+b-12,16,'#8a7a5a','left')}
 function scope(x,y,a,b){box(x,y,a,b,'#0b0c0d');[['R',.42,.06],['Mg',.68,.08],['Yl',.2,.38],['B',.82,.46],['G',.26,.8],['Cy',.62,.84]].forEach(([q,X,Y])=>{t(q,x+a*X+10,y+10+b*Y-6,16,'#8a7a5a');box(x+a*X,y+10+b*Y,5,5,'#6d5236')})}
 function pic(x,y,a,b){box(x,y,a,b,'#bfe8f2');t('Video Input Display Area',x+a/2,y+b/2,Math.min(30,a/14),'#111','center',a-20)}
 function video(){const y=206,b=300;if(s.vp==2){pic(8,y,486,b);wave(498,y,494,b)}else if(s.vp==3)wave(8,y,984,b);else if(s.vp==4){pic(8,y,486,b);scope(498,y,494,b)}else{wave(8,y,486,b);scope(498,y,494,b)}fbar()}
 function full(){pic(0,0,W,556);const q=i=>val(s,i,1,4)||['OFF','YL','','','YL'][i];['CROP SW:'+q(0),'CROP ADJUST:'+q(1),'CROP OUT:'+q(4),''].forEach((v,i)=>{box(4+i*249,560,245,36,TILE);t(v,126+i*249,579,24)})}
 function popup(){box(170,170,660,240,'#d8d9da');s.pop.q.split('\n').forEach((q,i)=>t(q,500,230+i*34,28,'#111','center',620));pops(s).forEach(([x,y,a,b,k,n])=>{rr(x,y,a,b,4,'#2c2d30');t(n,x+a/2,y+b/2+1,26)})}
}
const short=v=>({'ONE TOUCH AF':'OTAF'}[v]||v),ub=i=>[12+(i%6)*163,272+Math.floor(i/6)*106];
const pbx=n=>{const o=[[948,44,'>']];for(let i=n;i>0;i--)o.unshift([948-86-(n-i)*77,68,i]);o.unshift([948-86-(n-1)*77-63,48,'<']);return o};
const gc=(ly,i,y0,yb)=>{const co=ly==20?5:10,ro=ly/co,a=984/co,b=(yb-y0-2)/ro;return [8+(i%co)*a,y0+Math.floor(i/co)*b,a-5,b-5]};
const pops=s=>s.pop.b.map((n,i)=>[s.pop.b.length==1?400:270+i*260,330,200,56,'pop:'+i,n]);
function hits(s){const o=[],add=(x,y,a,b,k,n)=>o.push([x,y,a,b,k,n]);if(!s.on)return o;if(s.pop)return pops(s);
 const gr=(k,y0,y1,yb)=>{[20,50].forEach((n,i)=>add(12+i*140,y0,136,28,'lay:'+n,`Show ${n} at once`));const np=pages(s,k),P=s.p[k],win=np>5?Math.min(np-5,Math.max(0,P-2)):0;for(const [x,wd,q] of pbx(Math.min(5,np)))add(x,y0,wd,28,typeof q=='number'?'gp:'+(q+win-1):q=='<'?'gp-':'gp+',typeof q=='number'?'Page '+(q+win):q=='<'?'Previous page':'Next page');
  for(let i=0;i<s.lay;i++){const n=P*s.lay+i+1;add(...gc(s.lay,i,y1,yb),`${k}:${n}`,(k=='cam'?'Camera ':k=='pre'?'Preset ':'Macro ')+n)}};
 if(s.scr=='menu'){const G=RP2[GS[s.g]].m,k=kind(s);for(let i=0;i<10;i++){const M=G[s.tp*10+i];if(M)add(TX(i),TY(i),163,82,'m:'+(s.tp*10+i),M[0].replace('\n',' '))}add(18,72,48,102,'tp-','Previous menu page');add(941,72,48,102,'tp+','Next menu page');
  if(k){gr(k,212,250,556);return o}
  if(rows(s))for(let r=0;r<5;r++){const ri=s.rp*5+r;for(const [i,c,sp] of rows(s)[ri]||[])add(CX(c),RY(r),206+209.8*(sp-1),68,'r:'+ri+':'+i,menu(s)[2][i][0])}
  add(941,243,48,102,'rp-','Previous page of settings');add(941,466,48,102,'rp+','Next page of settings')}
 else if(s.scr=='status'){if(s.view!='status')gr(s.view,212,250,556);else{for(const [x,wd,q] of pbx(4))add(x,213,wd,28,typeof q=='number'?'pg:'+q:q=='<'?'pg-':'pg+',typeof q=='number'?'Page '+q:q=='<'?'Previous page':'Next page');if(s.pg==4)for(let i=0;i<11;i++)add(...ub(i),157,92,'u:'+i,i==10?'STICK BTN':'USER '+(i+1))}}
 else if(s.vp==1)add(0,0,W,556,'otaf','Focus here');else if([2,3,5].includes(s.vp))add(...(s.vp==2?[498,206,494,300]:s.vp==3?[8,206,984,300]:[8,206,486,300]),'wfm','Waveform: RGB or YCbCr');
 return o}
return {W,H,GS,SC,S0,draw,hits,menu,key,item,val,find,kind,pages,cnt,rows,rpages,con,bar,short};
})();
