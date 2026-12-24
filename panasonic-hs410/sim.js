/* Panasonic AV-HS410: practice copy of the built-in 7-inch display. The look follows the pictures in "Basics" (pages 23, 24, 29 to 31),
   "Operations and Settings" (pages 6, 9 and 50) and the photos in the maker's brochure. Drawn at the display's 800 x 480 size. */
(()=>{
const $=q=>document.querySelector(q),cv=$('canvas'),c=cv.getContext('2d'),F='"Noto Sans","Open Sans","Segoe UI",Arial,sans-serif';
const YEL='#e9cf5a',GRID='#0b1118',LAB='#27476a',CELL='#22394f',TXT='#f1f4f6',DIM='#4a6076',TEAL='#2fa3ad',X=[140,301,461,619],CW=[158,157,155,158],RH=53;
/* s.mode: 0 menu only, 1 menu with the small screens, 2 one menu line under the picture, 3 no menu */
const s={m:2,r:0,top:0,sub:{},mode:1,wfm:0,pict:true,hold:false,list:null,num:null,kb:null,pat:null,xpt:null,v:{},say:'',f:0,slot:['',''],pt:{b:['WIPE 2',5],k:['WIPE 2',7]}};
const LOCK=HS4_PATH('Config','System Menu','Lock');
const at=(m,r,i)=>HS4_M[m].c[r].c[i],has=k=>s.v[k];
/* ---- values: Input and Output lines have a value for each input or output ---- */
const inp=()=>s.v['15.0.0']||'SDI IN1',out=()=>s.v['16.0.0']||'SDI OUT1';
const board=n=>{const a=/A(\d)|B(\d)/.exec(n);return a?s.slot[a[1]?0:1]:''},nr=n=>+/(\d)$/.exec(n)?.[1]||1;
const kindIn=n=>n=='DVI IN'?'dvi':/^SDI/.test(n)?'sdi':HS4_BOARDS[board(n)]?.[2].in?.[nr(n)-1],kindOut=n=>n=='DVI OUT'?'dvid':/^SDI/.test(n)?'sdi':HS4_BOARDS[board(n)]?.[2].out?.[nr(n)-1];
const fits=q=>{const I=s.m==15,n=I?inp():out(),k=I?kindIn(n):kindOut(n),b=board(n),L={up:/^SDI IN[5-8]|^IN-/.test(n),ab:!!b,std:/^SDI IN/.test(n),dl:/^SDI IN[78]/.test(n),m3:b=='M3',m7:b=='M7'};return [].concat(q).every(x=>x in L?L[x]:x==k)};
const key=(m,r,i)=>{const x=at(m,r,i),k=[m,r,i].join('.');return x.sel||x.glob||(m!=15&&m!=16)?k:k+'@'+(m==15?inp():out())};
const SRCD={'SDI OUT1':'PGM','SDI OUT2':'PVW','SDI OUT3':'AUX1','SDI OUT4':'AUX2','SDI OUT5':'AUX3','DVI OUT':'MV','OUT-A1':'AUX1','OUT-A2':'AUX2','OUT-B1':'AUX3','OUT-B2':'AUX4'};
const def=x=>x.mode&&/IN[5-8]$/.test(inp())&&s.m==15?'Auto':x.src?SRCD[out()]:x.n=='Copy From'?(inp()=='SDI IN1'?'SDI IN2':'SDI IN1'):x.board?(HS4_BOARDS[s.slot[val(18,13,0)=='SLOT B'?1:0]]?.[0]||'None'):x.d;
const val=(m,r,i)=>s.v[key(m,r,i)]??def(at(m,r,i));
const opts=x=>x.sel=='in'?x.a.filter(n=>!/^IN-/.test(n)||kindIn(n)):x.sel=='out'?x.a.filter(n=>!/^OUT-/.test(n)||kindOut(n)):x.mode?(/IN[1-4]$/.test(inp())&&!board(inp())?x.a.slice(0,2):x.a):x.fpga&&val(18,12,1)=='FPGA'?x.fpga:x.anal&&val(s.m,s.r,0)=='Analog'?x.a.slice(0,x.anal):x.a;
const fmt=()=>s.v['18.0.0']||'1080/59.94i',range=x=>x.hp?HS4_HP[fmt()]:x.a;
/* a place that does nothing now is shown dim, as Lum Key and Direction in the manual's picture */
const dim=(x,r)=>{if(x.q&&!fits(x.q))return true;if(x.sd)return !/^(480|576)/.test(fmt());if(x.n=='Direction')return !/Drop|Shadow/.test(val(s.m,r,0));if(x.need){let [a,b]=x.need,rr=r;const L=HS4_M[s.m].c;if(a.includes('/')){const [p,q]=a.split('/');rr=L.findIndex(y=>y.n==p);a=q}return val(s.m,rr,L[rr].c.findIndex(y=>y?.n==a))!=b}return false};
const locked=()=>s.m==18&&s.v[LOCK]=='On';
const rows=()=>locked()?[]:HS4_M[s.m].c.map((x,i)=>({x,i})).filter(o=>!o.x.q||fits(o.x.q));
const plus=v=>String(v).replace(/^-(?=\d)/,'−'),show=(x,v)=>x.t=='r'?plus(v)+(x.u||''):x.t=='b'||x.t=='l'||x.t=='L'?plus(v):String(v);
const title=()=>{const n=HS4_M[s.m].n,K={sdi:'SDI',ana:'Analog',dvi:'DVI',cmp:'Composite',dvid:'DVI-D',dvii:'DVI-I'};if(s.m==15&&rows()[s.r]?.i)return `Input(${K[kindIn(inp())]})/${inp()}(${name(inp())})`;if(s.m==16&&rows()[s.r]?.i)return `Output(${K[kindOut(out())]})/${out()}`;return n+(s.m==18?(locked()?'/Locked':'/Unlocked'):'')};
const name=n=>{const l=HS4_M[15].c;for(let i=0;i<l.length;i++)if(l[i].n=='Name'&&l[i].q[0]==kindIn(n)){const a=s.v[`15.${i}.0@`+n],b=s.v[`15.${i}.1@`+n];if(a=='User')return b||''}return n};

/* ---- drawing ---- */
let hit=[];
const t=(q,x,y,o={})=>{c.fillStyle=o.c||TXT;c.font=`${o.b||600} ${o.s||16}px ${F}`;c.textAlign=o.a||'left';c.textBaseline='middle';c.fillText(q,x,y,o.w)};
const box=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)},tri=(x,y,f)=>{c.fillStyle=f;c.beginPath();c.moveTo(x,y);c.lineTo(x+11,y);c.lineTo(x+5.5,y+10);c.fill()};
const BARS=['#ffffff','#ffff00','#00ffff','#00ff00','#ff00ff','#ff0000','#0000ff','#000000'],BAR=(x,y,w,h)=>BARS.forEach((b,i)=>box(x+w*i/8,y,w/8+.6,h,b));
const cell=(x,i,r,y,on)=>{const X0=X[i],W=CW[i];box(X0,y+2,W,RH-4,CELL);if(!x)return;const d=dim(x,r),k=d?DIM:TXT,open=on&&s.list?.i==i;let v=val(s.m,r,i);hit.push([X0,y,W,RH,()=>{if(!on)choose(r);press(i+2)}]);
 if(x.hide){t(x.n,X0+3,y+27,{c:k});return}
 if(x.t=='b'||x.t=='x')t(x.n,X0+W/2,y+15,{c:k,a:'center',w:W-4});else t(x.n,X0+3,y+15,{c:k,w:x.t=='r'?W-62:W-6});
 if(x.t=='b'){const w=W/2-9;['Off','On'].forEach((q,j)=>{const y1=v==q;box(X0+4+j*(w+6),y+28,w+4,21,y1?'#080a0c':'#34516b');if(!y1){c.strokeStyle='#5a7690';c.lineWidth=1;c.strokeRect(X0+4.5+j*(w+6),y+28.5,w+3,20)}t(q,X0+6+w/2+j*(w+6),y+39.5,{a:'center',c:d?DIM:y1?TXT:'#6f8ba4'})})}
 else if(x.t=='x'){c.strokeStyle='#6d8296';c.lineWidth=1.5;c.strokeRect(X0+W/2-48,y+28,96,21);t('Execute',X0+W/2,y+39.5,{a:'center',c:k})}
 else if(x.t=='r'){const [a,b]=range(x),e=on&&s.num?.i==i;t(e?plus(s.num.q)+'_':show(x,v),X0+W-4,y+15,{a:'right',c:e?YEL:k});box(X0+3,y+35,W-8,8,'#06090c');const f=Math.max(0,Math.min(1,(v-a)/(b-a)));box(X0+3,y+36,(W-8)*f,6,d?DIM:TEAL)}
 else{box(X0+2,y+27,W-4,22,'#06090c');const q=x.ip!==undefined||x.t=='d'||x.t=='c'?v:show(x,v);if(open&&x.t=='L'&&s.list.l[s.list.k]!=v)t(show(x,s.list.l[s.list.k]),X0+4,y+38.5,{c:YEL,w:W-24});else t(q,X0+4,y+38.5,{c:k,w:W-24});if(x.t=='l'||x.t=='L')tri(X0+W-17,y+33,k)}};
const lines=(y,n)=>{box(0,y,800,480-y,GRID);box(0,y,800,2,'#4a86b8');t('MENU:',10,y+14);t(title(),92,y+14);const L=rows();y+=26;
 if(locked()){box(3,y+2,133,RH-4,YEL);t('System menu is locked',146,y+27);return}
 s.top=Math.max(0,Math.min(s.top,Math.max(0,L.length-n)));if(s.r<s.top)s.top=s.r;if(s.r>=s.top+n)s.top=s.r-n+1;
 L.slice(s.top,s.top+n).forEach((o,j)=>{const yy=y+j*RH,on=s.top+j==s.r;box(3,yy+2,134,RH-4,on?YEL:LAB);hit.push([0,yy,138,RH,()=>choose(o.i)]);const w=o.x.n.split(' '),ink=on?'#3a3209':TXT;c.font=`600 16px ${F}`;
  if(c.measureText(o.x.n).width>126&&w.length>1){const k=w.length>2&&c.measureText(w.slice(0,-1).join(' ')).width<=126?w.length-1:1;t(w.slice(0,k).join(' '),10,yy+17,{c:ink,w:124});t(w.slice(k).join(' '),10,yy+37,{c:ink,w:124})}else t(o.x.n,10,yy+27,{c:ink,w:124});
  o.x.c.forEach((x,i)=>cell(x,i,o.i,yy,on));if(on)box(140,yy+RH-3,637,3,YEL)});
 const h=n*RH-8;box(784,y+4,9,h,'#0a0f15');box(785,y+4+h*s.top/L.length,7,h*Math.min(1,n/L.length),'#4a86b8');
 if(s.list){const j=s.r-s.top,l=s.list.l,x=X[s.list.i],w=CW[s.list.i],m=Math.min(10,l.length),H=25,y0=Math.max(4,Math.min(y+j*RH+50,480-m*H-4)),a=Math.max(0,Math.min(s.list.k-(m>>1),l.length-m));box(x-1,y0-1,w+2,m*H+2,'#7b8b99');l.slice(a,a+m).forEach((q,i)=>{const on=a+i==s.list.k;box(x,y0+i*H,w,H,on?'#c3c7ca':'#2c343c');t(show(x0(),q),x+5,y0+i*H+13,{c:on?'#15181b':TXT,w:w-8});hit.unshift([x,y0+i*H,w,H,()=>{s.list.k=a+i;if(x0().t=='l')s.v[key(s.m,cur().i,s.list.i)]=l[a+i];press(s.list.i+2)}])})}};
const cur=()=>rows()[s.r],x0=()=>at(s.m,cur().i,s.list.i);
/* waveform and vector display of the 100 % colour bars, worked out from the colours (BT.709) */
const RGB=[[1,1,1],[1,1,0],[0,1,1],[0,1,0],[1,0,1],[1,0,0],[0,0,1],[0,0,0]],YC=([r,g,b])=>{const y=.2126*r+.7152*g+.0722*b;return [y,(b-y)/1.8556,(r-y)/1.5748]};
const wave=(x,y,w,h)=>{box(x,y,w,h,'#000');c.strokeStyle='#8d7a35';c.lineWidth=1;for(let i=0;i<=10;i++){c.beginPath();c.moveTo(x+4,y+12+(h-24)*i/10);c.lineTo(x+w-4,y+12+(h-24)*i/10);c.stroke()}
 const md=val(17,5,1),over=val(17,5,0)=='Overlay',tr=md=='Y'?[c=>YC(c)[0]]:md=='RGB'?[0,1,2].map(i=>c=>c[i]):[c=>YC(c)[0],c=>YC(c)[1]+.5,c=>YC(c)[2]+.5],n=over?1:tr.length;c.strokeStyle='#eef3f5';c.lineWidth=2;tr.forEach((f,j)=>{const x1=x+8+(over?0:j*(w-16)/n),W=(w-16)/n-8;RGB.forEach((q,i)=>{const v=y+12+(h-24)*(1-f(q));c.beginPath();c.moveTo(x1+W*i/8,v);c.lineTo(x1+W*(i+.92)/8,v);c.stroke()})})};
const vect=(x,y,w,h)=>{box(x,y,w,h,'#000');const R=h*.86,k=val(17,6,0)=='75%'?.75:1;RGB.slice(1,7).forEach(q=>{const [,b,r]=YC(q),px=x+w/2+b*R,py=y+h/2-r*R;c.strokeStyle='#e9cf5a';c.lineWidth=1.5;c.strokeRect(x+w/2+b*R*k-4,y+h/2-r*R*k-4,8,8);box(px-2,py-2,4,4,'#f2f6f8')});box(x+w/2-2,y+h/2-2,4,4,'#f2f6f8')};
const scope=(...a)=>s.wfm==1?wave(...a):vect(...a);
const stat=(x,y,w,h)=>{box(x,y,w,h,'#5b7fb4');[['-STATUS-',0],['<Format>',44],[({'1080/59.94i':'1080/59i','720/59.94p':'720/59p','1080/23.98PsF':'1080/23PsF','480/59.94i':'480/59i'})[fmt()]||fmt(),68],['<GROUP>',116],['<RATE>',176],['<ACT>',236]].forEach(([q,d])=>t(q,x+w/2,y+18+d,{a:'center'}))};
const PG={'WIPE 1':{7:'q0',8:'t',9:'q1',4:'l',5:'c',6:'r',1:'q2',2:'b',3:'q3'},'WIPE 2':{7:'flower',4:'circle',5:'heart',6:'star',1:'v',2:'h',3:'four'},'SQ 1':{7:'q0',8:'t',9:'q1',4:'l',5:'c',6:'r',1:'q2',2:'b',3:'q3'},'SQ 2':{7:'flower',8:'F',4:'circle',5:'heart',6:'star',1:'v',2:'h'},SL:{7:'q0',8:'t',9:'q1',4:'l',6:'r',1:'q2',2:'b',3:'q3'},'3D 1':{7:'p0',8:'tt',9:'p1',4:'tl',5:'tlr',6:'tr',1:'p2',2:'tb',3:'p3'},'3D 2':{1:'fl',2:'fb',3:'ttb'}};
const icon=(p,k,x,y,w)=>{const g='#959595',f=PG[p][k],P=l=>{c.fillStyle=g;c.beginPath();l.forEach(([a,b],i)=>c[i?'lineTo':'moveTo'](x+a*w,y+b*w));c.fill();c.strokeStyle='#4a4a4a';c.lineWidth=1;c.stroke()},R=(a,b,q,r)=>P([[a,b],[a+q,b],[a+q,b+r],[a,b+r]]),h=.5;box(x,y,w,w,'#fff');
 ({q0:()=>R(0,0,h,h),q1:()=>R(h,0,h,h),q2:()=>R(0,h,h,h),q3:()=>R(h,h,h,h),t:()=>R(0,0,1,h),b:()=>R(0,h,1,h),l:()=>R(0,0,h,1),r:()=>R(h,0,h,1),c:()=>R(.25,.25,h,h),F:()=>{R(.25,.25,h,h);t('F',x+w/2,y+w/2+1,{a:'center',s:w*.36})},v:()=>R(.3,0,.4,1),h:()=>R(0,.3,1,.4),four:()=>[[0,0],[.65,0],[0,.65],[.65,.65]].forEach(([a,b])=>R(a,b,.35,.35)),
 circle:()=>P(Array.from({length:40},(_,i)=>[h+.36*Math.cos(i*Math.PI/20),h+.36*Math.sin(i*Math.PI/20)])),star:()=>P(Array.from({length:10},(_,i)=>{const a=-Math.PI/2+i*Math.PI/5,r=i%2?.17:.42;return [h+Math.cos(a)*r,.53+Math.sin(a)*r]})),heart:()=>P(Array.from({length:40},(_,i)=>{const a=i*Math.PI/20;return [h+.024*16*Math.sin(a)**3,.47-.024*(13*Math.cos(a)-5*Math.cos(2*a)-2*Math.cos(3*a)-Math.cos(4*a))]})),flower:()=>P(Array.from({length:100},(_,i)=>{const a=i*Math.PI/50-Math.PI/2,r=.26+.15*Math.abs(Math.cos(2.5*(a+Math.PI/2)))-.07*Math.pow(Math.abs(Math.cos(2.5*(a+Math.PI/2))),24);return [h+Math.cos(a)*r,h+Math.sin(a)*r]})),
 tt:()=>P([[.05,0],[.95,0],[.68,.45],[.32,.45]]),tb:()=>P([[.05,1],[.95,1],[.68,.55],[.32,.55]]),tl:()=>P([[0,.05],[0,.95],[.45,.68],[.45,.32]]),tr:()=>P([[1,.05],[1,.95],[.55,.68],[.55,.32]]),tlr:()=>{P([[0,0],[0,1],[.34,.8],[.34,.2]]);P([[1,0],[1,1],[.66,.8],[.66,.2]])},ttb:()=>{P([[0,0],[1,0],[.85,.28],[.15,.28]]);P([[0,1],[1,1],[.85,.72],[.15,.72]])},fl:()=>P([[.25,.05],[.8,.28],[.8,.72],[.25,.95]]),fb:()=>P([[.05,.25],[.95,.25],[.72,.8],[.28,.8]]),
 p0:()=>{P([[.42,0],[1,0],[1,1],[0,1],[0,.42]]);c.fillStyle='#d9d9d9';c.beginPath();c.moveTo(x+.42*w,y);c.lineTo(x+.46*w,y+.46*w);c.lineTo(x,y+.42*w);c.fill()},p1:()=>{P([[.58,0],[0,0],[0,1],[1,1],[1,.42]]);c.fillStyle='#d9d9d9';c.beginPath();c.moveTo(x+.58*w,y);c.lineTo(x+.54*w,y+.46*w);c.lineTo(x+w,y+.42*w);c.fill()},p2:()=>{P([[.42,1],[1,1],[1,0],[0,0],[0,.58]]);c.fillStyle='#d9d9d9';c.beginPath();c.moveTo(x+.42*w,y+w);c.lineTo(x+.46*w,y+.54*w);c.lineTo(x,y+.58*w);c.fill()},p3:()=>{P([[.58,1],[0,1],[0,0],[1,0],[1,.58]]);c.fillStyle='#d9d9d9';c.beginPath();c.moveTo(x+.58*w,y+w);c.lineTo(x+.54*w,y+.54*w);c.lineTo(x+w,y+.58*w);c.fill()}})[f]?.();
 if(/^S/.test(p)&&f!='F')t(p.slice(0,2),x+w*(/1|3|^r$/.test(f)?.76:/^(q0|q2|l)$/.test(f)?.26:.5),y+w*(/^(q0|q1|t)$/.test(f)?.27:/^(q2|q3|b)$/.test(f)?.77:.53),{a:'center',s:w*.27,c:'#fff'})};
const PN=Object.keys(PG);
const pats=()=>{box(0,0,800,480,'#191919');PN.forEach((p,i)=>{const x=14+(i%4)*194,y=10+(i>3?226:0),on=s.pat.p==i;box(x-2,y-2,190,220,on?YEL:'#6c6c6c');box(x,y,186,216,'#191919');box(x,y,186,20,on?YEL:'#747474');t(p,x+93,y+10,{a:'center',c:on?'#4a4110':'#e8e8e8'});hit.push([x,y,186,20,()=>{s.pat.p=i}]);
 [7,8,9,4,5,6,1,2,3,10,0,0].forEach((k,j)=>{const a=x+(j%3)*62,b=y+20+(j/3|0)*49;c.strokeStyle='#5c5c5c';c.lineWidth=1;c.strokeRect(a,b,62,49);if(k)t(String(k),a+3,b+10,{s:13});if(PG[p][k]){icon(p,k,a+20,b+6,36);const [q,z]=s.pt[s.pat.w];if(q==p&&z==k){c.strokeStyle=YEL;c.lineWidth=3;c.strokeRect(a+18,b+4,40,40)}hit.push([a,b,62,49,()=>{s.pat.p=i;digit(k)}])}})})};
const SN={'DVI IN':'DVI','IN-A1':'A1','IN-A2':'A2','IN-B1':'B1','IN-B2':'B2',Black:'BLK',CBGD1:'CBD1',CBGD2:'CBD2','MEM-PVW':'MPV',KeyOut:'KOUT'},sn=v=>SN[v]||v.replace('SDI ','').replace('Still','ST').replace('Clip','CL');
const xpts=()=>{box(0,0,800,480,'#000');box(0,0,800,26,'#6f93c8');t('CROSS POINT ASSIGN',6,14);box(0,26,4,454,'#5b7fb4');box(796,26,4,454,'#5b7fb4');const sh=val(13,6,0);[0,1].forEach(r=>{const y=152+r*86;box(12,y,776,72,'#5b7fb4');t('XPT:',22,y+21);t('SIG:',22,y+52);for(let i=0;i<12;i++){const n=r*12+i,x=75+i*59,v=val(13,n/4|0,n%4);box(x,y+5,56,30,'#000');box(x,y+37,56,30,'#000');t(String(n+1),x+28,y+21,{a:'center'});t((sh=='Right'&&i==11)||(sh=='Left'&&i==0)?'SHFT':sn(v),x+28,y+52,{a:'center',w:54});if(n+1==s.xpt){c.strokeStyle='#fff';c.lineWidth=3;c.strokeRect(x-1,y+4,58,64)}}})};
const KB=[[...'1234567890-=','DEL'],[...'qwertyuiop[]'],[...`asdfghjkl;'\\`],[...'zxcvbnm,./'],['Shift','SPACE','Shift']],KX=[0,0,0,1],kx=(r,i)=>r==4?[[1,2],[4,4],[9,2]][i]:[KX[r]+i,1];
const keyb=()=>{const k=s.kb;box(0,0,800,480,'#0c1024');box(110,24,240,30,'#5a7dbc');[...k.v,' '].slice(0,18).forEach((q,i)=>{t(q,122+i*17,39);if(i==k.pos)box(116+i*17,50,14,2,'#fff')});
 KB.forEach((l,r)=>l.forEach((q,i)=>{const [a,w]=kx(r,i),x=72+a*50.7,y=80+r*51,on=k.r==r&&k.c==i,off=/^[\\/]$/.test(q);box(x,y,w*50.7-1.5,49.5,on?YEL:'#4467ac');t(k.up&&/^[a-z]$/.test(q)?q.toUpperCase():q,x+w*25.3,y+25,{a:'center',c:on?'#5b5010':off?'#6f8cc4':TXT,s:q.length>1?14:16});hit.push([x,y,w*50.7,50,()=>{k.r=r;k.c=i;keyIn()}])}));
 [['F1:','CURSOR'],['F2:','UP/DOWN'],['F3:','LEFT/RIGHT'],['F4:','OK'],['F5:','CANCEL']].forEach(([a,b],i)=>{box(8+i*158,428,138,44,'#33548f');t(a,12+i*158,440);t(b,12+i*158,461);if(i>2)hit.push([8+i*158,428,138,44,()=>press(i+1)])})};
const UL=v=>({'KEY PVW':['KEY','PVW'],'PinP PVW':['PinP','PVW'],PinP1PVW:['PinP1','PVW'],PinP2PVW:['PinP2','PVW'],'DSK PVW':['DSK','PVW'],'AUX Trans':['AUX','TRAN'],'PinP Trans':['PinP','TRAN'],'EFF DSLV':['EFF','DSLV'],None:['NONE']})[v]||[v];
const small=()=>{box(0,0,400,238,'#000');box(0,2,100,22,LAB);t('PGM',50,13,{a:'center'});box(4,28,194,22,LAB);t('WIPE PATTERN',100,39,{a:'center'});t('BKGD',58,66,{a:'center'});t('PATT',58,88,{a:'center'});t('KEY',142,66,{a:'center'});t('PATT',142,88,{a:'center'});icon(...s.pt.b,38,102,38);icon(...s.pt.k,124,102,38);
 box(204,2,192,22,LAB);t('TRANSITION TIME',300,13,{a:'center'});['BKGD','KEY','PinP1','PinP2','DSK'].forEach((n,i)=>{t(n,214,42+i*22);const fr=val(17,0,2)=='Frame',a=val(7,i,1),b=val(7,i,2);t(fr?b+'f':String(a).padStart(2,'0')+':'+String(b).padStart(2,'0')+'f',388,42+i*22,{a:'right'})});
 box(4,156,392,22,LAB);t('USER BUTTON',200,167,{a:'center'});for(let i=0;i<8;i++){const v=UL(val(17,7+(i>>2),i%4)),x=28+i*49;t('U'+(i+1),x,188,{a:'center',s:13});box(x-15,196,30,1,TXT);v.forEach((q,j)=>t(q,x,206+j*17,{a:'center',s:13,w:46}))}};
/* list of the stored memories, page 50. It is empty here, because nothing is stored. */
const mems=()=>{const pg=+val(s.m,s.m==11?3:8,0);box(0,0,800,238,'#000');box(4,2,792,38,LAB);t('No.',34,21,{a:'center'});t('Name',130,21,{a:'center'});t('EVENT',244,21,{a:'center'});['BKGD','Key','PinP1','PinP2'].forEach((q,i)=>{const x=350+i*126;t(q,x,12,{a:'center'});t('SEL',x-31,31,{a:'center'});t('XPT',x+31,31,{a:'center'})});for(let i=0;i<10;i++){box(4,41+i*19.6,792,18.6,i%2?'#0b0d10':'#1c2f45');t(`${pg}-${i+1}`,34,51+i*19.6,{a:'center',s:14})}};
function draw(){c.setTransform(cv.width/800,0,0,cv.width/800,0,0);hit=[];box(0,0,800,480,'#000');
 if(s.kb)return keyb();if(s.xpt)return xpts();if(s.pat)return pats();
 if(s.mode==0)lines(0,8);else if(s.mode==1){if(s.wfm)scope(0,0,400,238);else if(s.m==11||s.m==12)mems();else small();if(s.wfm||!(s.m==11||s.m==12))BAR(400,0,400,238);lines(241,4)}
 else{const h=s.mode==2?400:480;if(s.wfm){scope(0,0,640,h);stat(642,0,158,h)}else BAR(0,0,800,h);if(s.mode==2)lines(400,1)}}

/* ---- working it ---- */
const here=i=>{const o=cur();if(!o){s.say=locked()?'The System menu is locked. Set Lock to Off under Config, System Menu.':'';return}const x=i?o.x.c[i-2]:null;s.f=i||0;s.say=x?`F${i}, ${x.n}. ${x.what}${x.warn?' '+x.warn:''}${dim(x,o.i)?' It does nothing with the present settings, so it is dim.':''}`:`Line ${o.x.n}. Turn F1 for another line. F2 to F5 work the settings in the yellow line.`};
const shut=()=>{s.list=s.num=s.kb=s.pat=s.xpt=null};
const choose=i=>{shut();const j=rows().findIndex(o=>o.i==i);if(j>=0)s.r=j;s.sub[s.m]=s.r;here()};
const menu=(m,r=0,i=0)=>{shut();s.m=m;if(s.mode==3)s.mode=1;s.top=0;s.r=0;const j=rows().findIndex(o=>o.i==r);s.r=Math.max(0,j);here(i?i+2:i===0&&r?2:0)};
const clamp=(x,v)=>{const [a,b]=range(x);v=Math.max(a,Math.min(b,v)).toFixed(range(x)==x.a?x.a[2]:0);return +v==0?v.replace('-',''):v};
const PAIR={Left:'Right',Right:'Left',Top:'Bottom',Bottom:'Top'};
const lim=(x,v,r)=>{if(!PAIR[x.n])return v;const o=at(s.m,r,0),L=HS4_M[s.m].c[r].c,j=L.findIndex(y=>y.n==PAIR[x.n]),q=+val(s.m,r,j);return x.n=='Left'||x.n=='Bottom'?Math.min(v,q):Math.max(v,q)};
const put=(i,x,v)=>{const r=cur().i;s.v[key(s.m,r,i)]=v;if(x.n=='Day'||x.n=='Month'||x.n=='Year'){const d=new Date(+val(18,10,0),+val(18,10,1),0).getDate();if(+val(18,10,2)>d)s.v['18.10.2']=String(d)}
 if((s.m==4||s.m==5)&&HS4_M[s.m].c[r].n=='Trim Adjust'&&val(s.m,4,1)=='Pair'&&PAIR[x.n]){const j=HS4_M[s.m].c[r].c.findIndex(y=>y.n==PAIR[x.n]);s.v[key(s.m,r,j)]=(-v).toFixed(2).replace('-0.00','0.00')}};
const gone=(x,o)=>dim(x,o.i);
function turn(f,d){
 if(s.xpt){s.say='Let go of the crosspoint button first.';return}
 if(s.kb){const k=s.kb;if(f==1)k.pos=Math.max(0,Math.min(k.v.length,k.pos+Math.sign(d)));else if(f==2){const [a,w]=kx(k.r,k.c),m=a+w/2;k.r=Math.max(0,Math.min(4,k.r+Math.sign(d)));let b=0,e=99;KB[k.r].forEach((_,i)=>{const [p,q]=kx(k.r,i),z=Math.abs(p+q/2-m);if(z<e){e=z;b=i}});k.c=b}else if(f==3)k.c=Math.max(0,Math.min(KB[k.r].length-1,k.c+Math.sign(d)));return}
 if(s.pat){if(f==1){s.pat.p=Math.max(0,Math.min(6,s.pat.p+Math.sign(d)));s.say=`Page ${PN[s.pat.p]}. Choose a pattern with a number key.`}return}
 if(s.mode==3){s.say='There is no menu on the display. Press MENU MODE.';return}
 if(f==1){if(locked())return here();shut();s.r=Math.max(0,Math.min(rows().length-1,s.r+Math.sign(d)));s.sub[s.m]=s.r;here();return}
 const o=cur(),x=o?.x.c[f-2];if(!o)return here();if(o.x.c[0]?.ip){const k=key(s.m,o.i,0),a=val(s.m,o.i,0).split('.');a[f-2]=Math.max(0,Math.min(255,+a[f-2]+d));s.v[k]=a.join('.');s.f=f;s.say=`Number ${f-1} of the ${o.x.c[0].n}. Press F5 to save.`;return}
 if(!x){s.say=`F${f} does nothing in this line.`;return}if(gone(x,o))return here(f);s.f=f;
 if(s.list){if(s.list.i!=f-2){s.say=`The list of F${s.list.i+2} is open. Press F${s.list.i+2} to close it.`;return}s.list.k=Math.max(0,Math.min(s.list.l.length-1,s.list.k+Math.sign(d)));if(x.t=='l')s.v[key(s.m,o.i,f-2)]=s.list.l[s.list.k];return}
 if(x.t=='r'){s.num=null;const k=x.step||10**-x.a[2];put(f-2,x,clamp(x,lim(x,+val(s.m,o.i,f-2)+d*k,o.i)));here(f);return}
 s.say=x.t=='l'||x.t=='L'?`First press F${f} to open the list. ${x.what}`:x.t=='d'?`${x.n} can only be read. ${x.what}`:`Press F${f}. ${x.what}`}
const EX={'Fader Initial':'The switcher now asks Yes or No. Choose with F3 and press F3. The manual has no picture of that question.',Rec:'rec',Play:'play'};
function press(f){
 if(s.xpt)return;if(s.kb){const k=s.kb;if(f==4){s.v[k.k]=k.v;s.kb=null;s.say=`${k.x.n} is now ${k.v||'empty'}.`}else if(f==5){s.kb=null;s.say='The old name stays.'}else if(f==2||f==3)keyIn();return}
 if(s.pat){if(f==5){s.pat=null;here()}else s.say='Turn F1 for another page, press a number key for a pattern, or press F5 to close this table.';return}
 if(s.mode==3){s.say='There is no menu on the display. Press MENU MODE.';return}
 if(f==1){s.say='Turn F1 to choose a line. The manual gives no use for pressing it here.';return}
 const o=cur();if(!o)return here();const x=o.x.c[f-2];if(o.x.c[0]?.ip){s.say=f==5?`${o.x.c[0].n} saved: ${val(s.m,o.i,0)}. It counts after you switch the switcher off and on.`:'Turn F2 to F5 for the four numbers and press F5 to save.';return}
 if(!x){s.say=`F${f} does nothing in this line.`;return}if(gone(x,o)){here(f);return}const k=key(s.m,o.i,f-2),v=val(s.m,o.i,f-2);s.f=f;
 if(s.list){if(s.list.i!=f-2){s.say=`The list of F${s.list.i+2} is open. Press F${s.list.i+2} to close it.`;return}const n=s.list.l[s.list.k];s.list=null;
  if(x.n=='Mode'&&s.m==10){s.say=n=='No Card'?'No Card.':`${n} needs a memory card in the slot. There is none in this copy, so it stays on No Card. The manual shows a list of files after Load and Delete.`;return}
  if(x.n=='Initial'){s.v={};s.say=`${n}: all settings are back at the factory setting. On the switcher this also erases the video memories, and it restarts by itself.`;return}
  s.v[k]=n;s.say=`${x.n} is now ${show(x,n)}.`;if(x.n=='Load'&&x.t=='L')s.say+=' On the switcher this also sets Hue, Sat and Lum. The manual does not print those numbers, so this copy leaves them as they were.';if(x.n=='CopyTo')s.say=`The memory is copied to ${n}. That place must be empty.`;if(x.n=='Copy From')s.say=`The colour correction is copied (${n}).`;if(x.sel){const j=s.r;s.say+=' The lines below now belong to it.';s.r=j}if(x.hp||x.n=='Format'&&s.m==18){const p=s.v['18.1.1'];if(p)s.v['18.1.1']=clamp(at(18,1,1),+p)}return}
 if(x.t=='l'||x.t=='L'){const l=opts(x);s.num=null;s.list={i:f-2,l,k:Math.max(0,l.indexOf(v))};s.say=`Turn F${f} to a choice${x.t=='L'?' and press F'+f+' to use it':'; it counts at once. Press again to close the list'}. ${x.what}`}
 else if(x.t=='b'){s.v[k]=v=='On'?'Off':'On';here(f);s.say=`${x.n} is now ${s.v[k]}. ${x.what}`;if(x.n=='Rec Lock')s.say=`${x.n} is now ${s.v[k]}. ${s.v[k]=='Off'?'You can record now. After a restart it is On again.':'Recording is blocked.'}`}
 else if(x.t=='r'){s.num={i:f-2,q:''};s.say=`Now type a value with the number keys and press TAKE ENTER. ${x.what}`}
 else if(x.t=='c'){if(s.m==10){s.say='The switcher makes the file name itself, from hs001 on. With a card in the slot F4 opens the keyboard screen.';return}s.kb={x,k,v:v||'',pos:(v||'').length,r:0,c:0,up:false,max:x.a};s.say='F1 moves the cursor. F2 and F3 choose a character; press one of them to type it. F4 keeps the name, F5 cancels.'}
 else if(x.t=='x')s.say=x.n=='Rec'&&val(9,2,3)=='On'?'Recording is blocked while Rec Lock is On. Set it to Off under Video Memory3.':x.n=='Undo'||x.n=='Auto Compute'?x.what+' This copy has no picture to measure.':EX[x.n]?.length>5?EX[x.n]:/^Copy To Key|^Copy To BKGD/.test(x.n)?copyPos(o,x):/^Copy To PinP/.test(x.n)?copyPip(x):x.what+' The switcher does this now.';
 else s.say=`${x.n} can only be read. ${x.what}`}
const copyPos=(o,x)=>{const to=x.n=='Copy To Key'?2:0,j=HS4_M[to].c.findIndex(y=>y.n==o.x.n);[0,1].forEach(i=>s.v[[to,j,i].join('.')]=val(s.m,o.i,i));return `Copied. ${HS4_M[to].n}, ${o.x.n} now has the same values.`};
const copyPip=x=>{const a=s.m,b=a==4?5:4;if(val(a,6,0)!='Off')return 'First set Symmetry to Off.';HS4_M[a].c.forEach((q,r)=>{if(/^Trim$|Sync/.test(q.n))return;q.c.forEach((y,i)=>{if(y&&y.t!='x')s.v[[b,r,i].join('.')]=val(a,r,i)})});return `Copied to ${HS4_M[b].n}. The Trim line is not copied.`};
function keyIn(){const k=s.kb,q=KB[k.r][k.c];if(q=='Shift'){k.up=!k.up;s.say='Shift changes between small letters, capitals and symbols. The manual has no picture of the symbols, so they are left out here.'}
 else if(q=='DEL'){if(k.pos){k.v=k.v.slice(0,k.pos-1)+k.v.slice(k.pos);k.pos--}}
 else if(/^[\\/]$/.test(q))s.say='This key is dim in the manual’s picture.';else if(k.max&&k.v.length>=k.max)s.say=`This name takes at most ${k.max} characters.`;
 else{k.v=k.v.slice(0,k.pos)+(q=='SPACE'?' ':k.up?q.toUpperCase():q)+k.v.slice(k.pos);k.pos++}}
function hold(f){if(s.kb||s.pat||s.mode==3||f==1)return;const o=cur(),x=o?.x.c[f-2];if(x?.t!='r'){s.say='Holding a dial down works on numbers: they go back to the factory setting.';return}s.num=null;s.v[key(s.m,o.i,f-2)]=def(x);s.f=f;s.say=x.nodef||x.norange?`${x.n} is back at its first value. The manual prints no factory setting for it.`:`${x.n} is back at the factory setting, ${show(x,def(x))}.`}
function digit(k){
 if(s.pat){const p=PN[s.pat.p];if(k==0)k=10;if(!PG[p][k]){s.say=`${p} has no pattern ${k}.`;return}if(p=='SQ 2'&&k==8&&s.pat.w=='b'){s.say='SQ2: 8 is the flying key. It works only for the key: press KEY PATT.';return}s.pt[s.pat.w]=[p,k];s.say=`The ${s.pat.w=='b'?'background':'key'} now uses ${p}: ${k}.`;return}
 if(!s.num){s.say='The number keys do nothing in the menu until you press F2 to F5 on a number.';return}
 const n=s.num;if(k=='-')n.q=n.q[0]=='-'?n.q.slice(1):'-'+n.q;else if(k=='.'){if(!n.q.includes('.'))n.q+='.'}else if(n.q.length<8)n.q+=k}
function enter(){if(!s.num){s.say='TAKE ENTER closes a typed number here. Press F2 to F5 on a number first.';return}const o=cur(),i=s.num.i,x=o.x.c[i],q=s.num.q;s.num=null;if(q===''||isNaN(+q)){s.say='Nothing typed, so the old value stays.';return}const [a,b]=range(x);if(+q<a||+q>b){s.say=`${plus(q)} is outside the range ${plus(a)} to ${plus(b)}, so this copy keeps the old value. The manual does not say what the switcher does.`;return}put(i,x,clamp(x,lim(x,+q,o.i)));s.say=`${x.n} is now ${show(x,val(s.m,o.i,i))}.`}
/* pressing a button twice opens its menu, "Basics" page 31 */
const TW={k:['KEY (AUX row)',()=>val(2,0,0)=='Chroma'?[3,1]:[2,1]],p1:['PinP1',()=>[4,3]],p2:['PinP2',()=>[5,3]],d:['DSK',()=>[6,1]],tb:['BKGD',()=>[7,0]],tk:['KEY (transition)',()=>[7,1]],w:['WIPE',()=>[0,0]]};
function act(a){const [h,q]=String(a).split(':');
 if(h=='t'){const [f,d]=q.split(',');turn(+f,+d)}else if(h=='p')press(+q);else if(h=='h')hold(+q);
 else if(h=='n')digit(q=='-'||q=='.'?q:+q);else if(h=='C'){if(s.num){s.num=null;s.say='The value from before is back.'}else s.say='C cancels a number that you are typing.'}else if(h=='ok')enter();
 else if(h=='m'){const B=HS4_B[+q],y=s.m==B[2]&&s.mode!=3&&B[3]!=null&&!s.pat?B[3]:B[2];if(s.hold&&s.mode!=3){s.say='MENU HOLD is lit, so the menu on the display stays. Press MENU HOLD to let go.'}else menu(y)}
 else if(h=='hold'){s.hold=!s.hold;s.say=s.hold?'MENU HOLD is lit. The menu stays, also when you press another menu button.':'MENU HOLD is off.'}
 else if(h=='mode'){shut();s.mode=s.mode==3?1:(s.mode+1)%3;s.say=['Only the menu: eight lines at once.','The menu with the small screens and the picture. The colour bars stand for the picture, as in the manual.','One line of the menu under the full picture.'][s.mode]+' The manual does not give the order in which MENU MODE goes through the displays.'}
 else if(h=='off'){shut();s.mode=3;s.say='The menu is gone and the picture fills the display. MENU MODE or a menu button brings the menu back.'}
 else if(h=='pict'){shut();s.wfm=0;if(s.mode==0)s.mode=1;s.say='The display shows the picture. Here that is always a set of colour bars.'}
 else if(h=='wfm'){shut();s.wfm=s.wfm==1?2:1;if(s.mode==0)s.mode=1;s.say=s.wfm==1?'WFM: the waveform of the picture, here of 100 % colour bars. Its settings are under Config, WFM.':'VECTOR: the vectorscope of the same colour bars. Press WFM/VECT again for the waveform.'}
 else if(h=='bp'||h=='kp'){const w=h[0];if(s.pat?.w==w){s.pat=null;here()}else{shut();s.pat={w,p:PN.indexOf(s.pt[w][0])};s.say=`Patterns for the ${w=='b'?'background':'key'}. Turn F1 for a page and press a number key. F5 closes the table.`}}
 else if(h=='x'){if(s.xpt){s.xpt=null;here()}else{shut();s.xpt=2;s.say='As long as you hold a crosspoint button down, you see which picture is under each button. Press again to let go.'}}
 else if(h=='tw'){if(val(17,0,3)=='Off')s.say='Nothing happens, because Delegation is Off under Config, Operate.';else{menu(...TW[q][1]());s.say=TW[q][0]+' pressed twice opens this menu. '+s.say}}
 paint()}
function go(g){const [m,r,i=0]=String(g).split('.').map(Number),q=HS4_M[m].c[r].q;shut();if(m==18)delete s.v[LOCK];
 if(q){const pq=[].concat(q,HS4_M[m].c[r].c[i]?.q||[]);s.m=m;const inn=m==15,tries=[['',''],...Object.keys(HS4_BOARDS).map(b=>[b,''])],names=HS4_M[m].c[0].c[0].a;s:if(!fits(pq))for(const sl of tries){const old=s.slot;s.slot=sl[0]?[sl[0],old[1]]:old;for(const n of names){if(inn?!kindIn(n):!kindOut(n))continue;s.v[m+'.0.0']=n;if(fits(pq)){$('#sa').value=s.slot[0];break s}}s.slot=old}}
 else if(HS4_M[m].c[r].c[i]?.q){s.m=m}
 menu(m,r,i);if(!i)here(2);paint()}
const B=(id,l)=>{$(id).innerHTML=l.map(([a,n,cl,h])=>`<button type="button" data-a="${a}" class="${cl||''}"${h?` aria-label="${h}"`:''}>${n}</button>`).join('')};
$('#kn').innerHTML=[1,2,3,4,5].map(f=>`<div data-f="${f}"><b>F${f}</b><button type="button" data-a="t:${f},-1" aria-label="Turn F${f} left">◀</button><button type="button" data-a="t:${f},1" aria-label="Turn F${f} right">▶</button>${f>1?`<button type="button" class="w" data-a="p:${f}">Press</button><button type="button" class="w" data-a="h:${f}">Hold down</button>`:'<span class="w">Turn for<br>a line</span>'}</div>`).join('');
B('#db',[['mode','MENU<br>MODE'],['pict','PICT'],['off','MENU<br>OFF'],['wfm','WFM<br>VECT']]);
const mb=i=>['m:'+i,HS4_B[i].slice(0,2).filter(Boolean).join('<br>')];B('#mb',[mb(0),mb(1),mb(2),mb(3),mb(4),mb(5),mb(6),mb(7),mb(8),mb(9),mb(10),['hold','MENU<br>HOLD']]);
B('#np',[['n:7','7'],['n:8','8'],['n:9','9'],['bp','BKGD<br>PATT'],['n:4','4'],['n:5','5'],['n:6','6'],['n:-','−/+','','minus or plus'],['n:1','1'],['n:2','2'],['n:3','3'],['ok','TAKE<br>ENTER'],['n:0','0/10'],['n:.','.','','decimal point'],['C','C'],['kp','KEY<br>PATT']]);
B('#tw',[...Object.entries(TW).map(([a,[n]])=>['tw:'+a,n]),['x','Hold a crosspoint button']]);
for(const [i,id] of ['#sa','#sb'].entries()){$(id).innerHTML='<option value="">no board</option>'+Object.entries(HS4_BOARDS).map(([k,b])=>`<option value="${k}">${b[1]}</option>`).join('');$(id).onchange=e=>{s.slot[i]=e.target.value;shut();if(!kindIn(inp()))delete s.v['15.0.0'];if(!kindOut(out()))delete s.v['16.0.0'];s.r=Math.min(s.r,Math.max(0,rows().length-1));s.say=e.target.value?`${HS4_BOARDS[e.target.value][1]} is now in slot ${'AB'[i]}. Its sockets are in the Input or Output menu.`:`Slot ${'AB'[i]} is empty.`;paint()}}
function paint(){draw();const M=HS4_M[s.m],o=cur(),n=s.kb?'Keyboard screen':s.pat?'Table of wipe patterns':s.xpt?'Crosspoint list':s.mode==3?'Picture only':[M.n,o?.x.n].filter(Boolean).join(' > ');
 $('#s').innerHTML='<b></b><span></span>';$('#s b').textContent=n;$('#s span').textContent=s.say;
 const on=(q,v)=>$(`[data-a="${q}"]`).setAttribute('aria-pressed',!!v);HS4_B.forEach((b,i)=>on('m:'+i,s.mode!=3&&(s.m==b[2]||s.m==b[3])));on('hold',s.hold);on('pict',!s.wfm&&s.mode);on('wfm',s.wfm&&s.mode);on('off',s.mode==3);on('bp',s.pat?.w=='b');on('kp',s.pat?.w=='k');on('x',s.xpt);document.querySelectorAll('#kn div').forEach(d=>d.classList.toggle('on',+d.dataset.f==s.f&&!s.kb&&!s.pat));
 const say=pic=>{try{parent.postMessage({sim:{h:document.documentElement.offsetHeight,state:{menu:M.n,...(pic?{pic}:{})}}},'*')}catch(e){}};say();if(parent!=window&&window.createImageBitmap)createImageBitmap(cv,{resizeWidth:1000,resizeHeight:600,resizeQuality:'medium'}).then(say,()=>0)}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b&&!b.dataset.skip)act(b.dataset.a);if(b)delete b.dataset.skip});
/* keep turning while the arrow is held */
let tm=0;const stop=()=>{clearTimeout(tm);tm=0};document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-a^="t:"]');stop();if(!b)return;const [f,d]=b.dataset.a.slice(2).split(',');let n=0;const run=()=>{b.dataset.skip=1;n++;act(`t:${f},${d*(n>40?50:n>15?10:1)}`);tm=setTimeout(run,60)};tm=setTimeout(run,450)});for(const e of ['pointerup','pointercancel','blur'])addEventListener(e,stop);
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*800,y=(e.clientY-r.top)/r.height*480,h=hit.find(([a,b,w,q])=>x>=a&&x<a+w&&y>=b&&y<b+q);if(h){h[4]();paint()}});
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});addEventListener('resize',paint);document.fonts?.ready.then(paint);
here();window.HS4_SIM={act,go,s,val,cur,rows,opts,dim};paint();
})();
