/* P-20HD: the display and the lights of the buttons. Used by the 3D model and the practice panel. Everything in S is plain data.
   Main screen: Reference Manual pages 5 to 7, 16, 22 and 26. Menu, lists and questions: the pictures on pages 9 to 57. Button colours: the coloured buttons in the steps of the manual and Roland's product photos. */
{
const C={off:'#c9cccd',dark:'#a9adae',Red:'#ff3b2f',Green:'#1fd65f',Blue:'#2f7bff',Magenta:'#ff4fd8',Yellow:'#ffd52b',Orange:'#ff8a1f',white:'#ffffff'};
/* a source: k = i1, i2, pip or spl. w = the clock of the picture, so that slow motion and reverse can be seen */
const start=()=>({pw:1,lk:0,prj:'',hz:'59.94Hz',now:0,inp:'i1',pip:null,spl:null,out:'L',tr:null,rec:0,rt:'--:--:--:--',len:0,free:'12H47M',lv:null,rv:null,spd:'0%',ic:'',pt:'--:--:--:--',left:'',lf:'',q:0,q2:null,bm:[],in:null,mk:null,ml:0,bar:'g',jog:0,shu:0,sr:0,lev:0,sh:0,dl:0,ao:0,tab:'clip',pal:0,cur:0,num:'',cells:[],tl:null,tr2:null,st:[],clock:'',mn:null,dlg:null,L:{},pc:['Blue','Magenta','Blue','Magenta','Blue','Magenta','Blue','Magenta'],tb:0});
const HUE={i1:8,i2:205},nm={i1:'LIVE IN 1',i2:'LIVE IN 2'},MF='"Noto Sans Mono","DejaVu Sans Mono",Menlo,Consolas,monospace';
/* a plain tile with a ball that goes round stands in for the camera picture. The number is the clock of the picture, in seconds */
function tile(g,x,y,w,h,k,t,col){g.save();g.beginPath();g.rect(x,y,w,h);g.clip();if(col){g.fillStyle=col;g.fillRect(x,y,w,h);g.restore();return}const c=HUE[k];g.fillStyle=`hsl(${c} 34% 34%)`;g.fillRect(x,y,w,h);g.fillStyle=`hsl(${c} 30% 27%)`;g.fillRect(x,y+h*.72,w,h*.28);
 const a=t*Math.PI/2,bx=x+w*(.5+.36*Math.cos(a)),by=y+h*(.62-.34*Math.abs(Math.sin(a*2)));g.fillStyle='rgba(0,0,0,.3)';g.beginPath();g.ellipse(bx,y+h*.86,h*.075,h*.022,0,0,7);g.fill();g.fillStyle='#ffb04a';g.beginPath();g.arc(bx,by+h*.16,h*.075,0,7);g.fill();
 g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font=`600 ${h*.105}px Barlow,Arial,sans-serif`;g.fillText(nm[k],x+w/2,y+h*.24);g.font=`500 ${h*.085}px ${MF}`;g.fillText((((t%1000)+1000)%1000).toFixed(1),x+w/2,y+h*.37);g.restore()}
const box=(g,x,y,w,h,f)=>{g.fillStyle=f;g.fillRect(x,y,w,h)};
/* v = {k, w, pip, spl, col}: one whole picture */
function pic(g,x,y,w,h,v){if(!v)return box(g,x,y,w,h,'#000');const co=v.col||{};if(v.k[0]=='i')return tile(g,x,y,w,h,v.k,v.w,co[v.k]);g.save();g.beginPath();g.rect(x,y,w,h);g.clip();box(g,x,y,w,h,'#000');
 if(v.k=='pip'){const p=v.pip;tile(g,x,y,w,h,p.bg,v.w,co[p.bg]);const ar={'1:1':9/16,'4:3':3/4,'3:2':27/32,'16:9':1}[p.ar],s=p.s/100,W=s*ar*w*(1-p.ch/100),H=s*h*(1-p.cv/100),X=x+w*(.5+p.h/100)-W/2,Y=y+h*(.5+p.v/100)-H/2;if(W>0&&H>0){if(p.bw){const b=p.bw*w/500;box(g,X-b,Y-b,W+2*b,H+2*b,p.bc)}g.save();g.beginPath();g.rect(X,Y,W,H);g.clip();const z=s*p.z/100;tile(g,X+W/2-z*w/2+z*w*p.vh/100,Y+H/2-z*h/2+z*h*p.vv/100,z*w,z*h,p.k,v.w,co[p.k]);g.restore()}}
 else{const p=v.spl,c=p.c/100,V=p.pt[0]=='V',st=/Stretch/.test(p.pt);[[p.a,p.da,0,c],[p.b,p.db,c,1-c]].forEach(([k,d,o,n])=>{if(n<=0)return;const R=V?[x+o*w,y,n*w,h]:[x,y+o*h,w,n*h];g.save();g.beginPath();g.rect(...R);g.clip();box(g,...R,'#000');st?tile(g,...R,k,v.w,co[k]):V?tile(g,R[0]+R[2]/2-w/2+w*d/100,y,w,h,k,v.w,co[k]):tile(g,x,R[1]+R[3]/2-h/2+h*d/100,w,h,k,v.w,co[k]);g.restore()});if(p.bw){const b=p.bw*w/500;V?box(g,x+c*w-b/2,y,b,h,p.bc):box(g,x,y+c*h-b/2,w,b,p.bc)}}g.restore()}
/* text on a fixed grid, as on the unit */
const put=(g,s,x,y,sz,f,a='left',cw=sz*.6)=>{g.fillStyle=f;g.textBaseline='middle';g.textAlign='center';g.font=`400 ${sz}px ${MF}`;const c=[...String(s)];if(a=='right')x-=c.length*cw;if(a=='center')x-=c.length*cw/2;c.forEach((q,i)=>{if(q==' ')return;const m=g.measureText(q).width;g.save();g.translate(x+(i+.5)*cw,y);if(m>cw*1.02)g.scale(cw/m,1);g.fillText(q,0,0);g.restore()})};
function title(g,x,y,w,h,t){if(!t||!t.t)return;const r=t.pos[0]=='R',b=/Bottom/.test(t.pos),H=h*.06,s=t.t;g.save();g.beginPath();g.rect(x,y,w,h);g.clip();g.font=`italic 700 ${H}px Barlow,Arial,sans-serif`;g.textBaseline='middle';g.textAlign=r?'right':'left';const X=x+(r?w-w*.022:w*.022)+(t.h||0)*w/1920*(r?-1:1),Y=y+(b?h-h*.06:h*.06)+(t.v||0)*h/1080*(b?-1:1);g.fillStyle='#fff';g.shadowColor='#000';g.shadowBlur=4;g.fillText(s,X,Y);g.restore()}
/* the picture that goes on air, with titles and stills. Used by the practice panel only */
function main(g,w,h,S){box(g,0,0,w,h,'#000');if(!S.pw||!S.lv)return;const A=q=>{q=='L'?pic(g,0,0,w,h,S.lv):pic(g,0,0,w,h,S.rv);title(g,0,0,w,h,q=='L'?S.tl:S.tr2);if(q=='R'&&S.dk){g.globalAlpha=S.dk;box(g,0,0,w,h,S.dc);g.globalAlpha=1}},T=S.tr;
 if(!T)A(S.out);else{const from=T.to=='L'?'R':'L';A(from);g.save();if(T.ty=='Mix')g.globalAlpha=T.q;else{const q=T.rev?1-T.q:T.q,R=(a,b,c,d)=>{if(T.rev){g.rect(0,0,w,h);g.rect(a+c,b,-c,d)}else g.rect(a,b,c,d)};g.beginPath();({Horizontal:()=>R(0,0,w*q,h),Vertical:()=>R(0,0,w,h*q),'Upper Left':()=>R(0,0,w*q,h*q),'Upper Right':()=>R(w*(1-q),0,w*q,h*q),'Lower Left':()=>R(0,h*(1-q),w*q,h*q),'Lower Right':()=>R(w*(1-q),h*(1-q),w*q,h*q),'H-Center':()=>R(w*(1-q)/2,0,w*q,h),'V-Center':()=>R(0,h*(1-q)/2,w,h*q)})[T.pat]();g.clip('evenodd')}
  if(T.ty=='Mix'){const c=document.createElement('canvas');c.width=w;c.height=h;const q=c.getContext('2d'),o=g;g=q;A(T.to);g=o;g.drawImage(c,0,0)}else A(T.to);g.restore()}
 for(const s of S.st){g.save();g.beginPath();g.rect(0,0,w,h);g.clip();const m=1-s.q,D={Left:[1,0],Right:[-1,0],Up:[0,1],Down:[0,-1]}[s.d];if(s.ty=='Fade')g.globalAlpha=s.q;if(s.ty=='Slide')g.translate(m*w*D[0]*(s.o?-1:1),m*h*D[1]*(s.o?-1:1));if(s.ty=='Wipe'){g.beginPath();const a=D[0]*(s.o?-1:1),b=D[1]*(s.o?-1:1);g.rect(a>0?w*m:0,b>0?h*m:0,a?w*s.q:w,b?h*s.q:h);g.clip()}
  box(g,w*.2,h*.34,w*.6,h*.32,`hsl(${s.h} 45% 30%)`);put(g,s.n,w/2,h*.47,h*.09,'#fff','center');put(g,'your still image',w/2,h*.58,h*.045,'#dfe3e3','center');g.restore()}
 if(S.tp)testp(g,w,h,S.tp)}
/* the test pattern menu names these; only colour bars, ramp and hatch have a shape that the name itself tells */
function testp(g,w,h,t){put(g,'Test Pattern: '+t,w/2,h*.92,h*.06,'#fff','center')}
const G='#4a4a4a',LN='#9fa1a2',LAB={Red:'#e0433c',Orange:'#ee8a2a',Yellow:'#e8d43a',Lime:'#a4e04a',Green:'#3f9a3f',Blue:'#3f74d8',Navy:'#25357e',Violet:'#8a55c8'};
const meter=(g,x,y,w)=>{for(const d of [0,9])box(g,x,y+d,w,7,'#353535')};
const play=(g,x,y,s,l)=>{g.fillStyle='#fff';const d=l?-1:1;g.beginPath();g.moveTo(x-d*s*.45,y-s*.5);g.lineTo(x+d*s*.5,y);g.lineTo(x-d*s*.45,y+s*.5);g.fill()};
function icon(g,k,x,y){if(!k)return;if(k=='pause'){box(g,x-7,y-9,5,18,'#fff');box(g,x+3,y-9,5,18,'#fff')}else if(k=='ff'||k=='rr'){const l=k=='rr';play(g,x-6,y,15,l);play(g,x+7,y,15,l)}else play(g,x,y,20,k=='rev')}
function cell(g,c,x,y,w,h,t){const sel=c.sel,F=sel?'#ececea':'#8b8b89';if(c.on&&t=='still')box(g,x,y,w,h,'#8a8436');if(c.q!=null)box(g,x,y,w*c.q,h,t=='audio'?'#b5702a':'#3f6db0');
 g.strokeStyle=sel?'#e8e8e6':'#777977';g.lineWidth=sel?2.4:1.3;g.strokeRect(x+1,y+1,w-2,h-2);put(g,c.no,x+6,y+15,21,F,'left',12.6);if(c.c)box(g,x+12+[...c.no].length*12.6,y+5,8,20,LAB[c.c]);if(c.n)put(g,c.n,x+w-5,y+15,21,F,'right',12.4);if(!c.n)return;
 const tx=x+6,ty=y+29,tw=104,th=56;if(t=='audio'){box(g,tx,ty,tw,th,'#6d7071');put(g,'♪',tx+tw/2,ty+th/2,34,'#e6e6e4','center')}else if(t=='still'){box(g,tx,ty,tw,th,`hsl(${c.h} 45% 30%)`)}else if(c.th)tile(g,tx,ty,tw,th,c.th.k[0]=='i'?c.th.k:c.th.k=='pip'?c.th.pip.bg:c.th.spl.a,c.th.w);else box(g,tx,ty,tw,th,'#2b2b2b');
 if(!sel){g.globalAlpha=.35;box(g,tx,ty,tw,th,G);g.globalAlpha=1}if(c.rem){box(g,tx+4,ty+th-18,tw-8,16,'#0c0c0c');put(g,c.rem,tx+tw/2,ty+th-9,14.5,'#fff','center',8.4)}
 if(t=='still')put(g,c.m,x+w-6,y+h-15,18,F,'right',11);else if(t=='audio'){put(g,c.d,x+w-6,y+45,17,F,'right',10);put(g,c.m,x+w-6,y+h-15,17,F,'right',10)}else{put(g,'D '+c.d,x+w-5,y+45,18,F,'right',10.6);put(g,'I '+c.i,x+w-5,y+h-17,18,F,'right',10.6)}}
function base(g,S){box(g,0,298,1059,298,G);g.fillStyle=LN;g.fillRect(0,298,1059,1.4);
 const Y=314,W='#efefed';g.fillStyle=S.sd==0?'#777':S.fc||'#fff';g.beginPath();for(const [a,b] of [[18,304],[27,304],[34,311],[34,325],[18,325]])g.lineTo(a,b);g.fill();put(g,S.free,48,Y,22,W,'left',12.6);meter(g,146,306,152);if(S.rec){g.fillStyle='#e8353a';g.beginPath();g.arc(334,Y,8.5,0,7);g.fill()}put(g,S.rt,512,Y,24,W,'right',14.6);
 put(g,S.spd,541,Y,22,W,'left',12.6);meter(g,686,306,152);icon(g,S.ic,867,Y);put(g,S.pt,1046,Y,24,W,'right',14.6);
 /* timeline */
 const x0=531,w0=525;box(g,x0,332,w0,14,'#1a1a1a');if(S.len){box(g,x0+1,333,(w0-2)*S.q,12,S.bar=='b'?'#63c8f0':'#c9c9c7');if(S.bar=='g'){for(const b of S.bm)box(g,x0+(w0-4)*b,333,5,12,'#0f7f1f');if(S.in!=null)box(g,x0+(w0-4)*S.in,333,5,12,'#5ed0ff');if(S.mk!=null)box(g,x0+(w0-5)*S.mk,333,6,12,'#6cf04e')}}g.strokeStyle='#dededc';g.lineWidth=1.4;g.strokeRect(x0,332,w0,14);if(S.lf)put(g,S.lf,1052,339,13,'#e9f7ff','right',7.6);
 /* tabs */
 const T=[['still','STILL'],['audio','AUDIO'],['clip','CLIP LIST'],['pal','PALETTE '+(S.pal+1)]];g.lineWidth=1.6;g.fillStyle=LN;g.fillRect(0,379,1059,1.4);T.forEach(([k,t],i)=>{const x=i*176.5,on=S.tab==k;if(on&&S.tq!=null)box(g,x+2,353,172*S.tq,26,'#3f6db0');g.strokeStyle=on?'#efefed':'#7d7f7e';g.beginPath();g.moveTo(x+1,380);g.lineTo(x+1,356);g.lineTo(x+5,352);g.lineTo(x+171,352);g.lineTo(x+176,380);g.stroke();put(g,t,x+88,366,22,on?'#fff':'#8b8b89','center',13)});put(g,S.num,1053,366,21,W,'right',12.6);
 S.cells.forEach((c,i)=>c&&cell(g,c,(i%4)*264.75,380+(i>3?90:0),264.75,90,S.tab));
 g.fillStyle=LN;g.fillRect(0,563,1059,1.4);put(g,S.prj,12,580,22,W,'left',13.2);put(g,'MAIN',527,580,22,W,'left',15);meter(g,597,572,152);put(g,S.clock,1048,580,22,W,'right',13.2)}
/* the menu window: 63 characters wide, a title and seven lines. The chosen line or value is inverted.
   M = {title, th, pad, page, top, rows:[{t, v, cur, ed, wd, dim, c}], none, foot:[words], fi} */
const MX=25,MY=311,MW=1011,RH=33,FG='#dcdcd9';
const pads=(g,i,x,y)=>{for(let j=0;j<8;j++)box(g,x+(j%4)*14,y+(j>3?14:0),11,11,j==i?'#d8d8d6':'#5a5b5c')};
function menu(g,M){box(g,MX,MY,MW,RH*8,'#3c3c3d');g.strokeStyle='#e4e4e4';g.lineWidth=2;g.strokeRect(MX,MY,MW,RH*8);const cw=15.87,T=(s,x,y,f,a)=>put(g,s,x,y+1,25.5,f,a,cw),R=MX+MW-5;
 T(M.title,MX+6,MY+RH/2,FG);if(M.th){const x=MX+22+[...M.title].length*cw;M.th=='a'?(box(g,x,MY+4,44,25,'#8b8e8f'),put(g,'♪',x+22,MY+17,18,'#fff','center')):M.th.h!=null?box(g,x,MY+4,44,25,`hsl(${M.th.h} 45% 30%)`):pic(g,x,MY+4,44,25,M.th)}
 if(M.pad!=null)pads(g,M.pad,R-6.6*cw-62,MY+4);if(M.page)T(`${M.top?M.top+' ':''}(${M.page})`,R,MY+RH/2,FG,'right');box(g,MX,MY+RH-1,MW,1.6,'#e4e4e4');
 M.rows.forEach((r,i)=>{const y=MY+RH*(i+1),v=r.v??'';if(r.cur&&!r.ed)box(g,MX+3,y+1,MW-6,RH-2,FG);if(r.cur&&r.ed){const n=Math.max(r.wd||0,[...v].length)+.3;box(g,R-n*cw,y+1,n*cw+2,RH-2,FG)}const f=r.cur&&!r.ed?'#4a4a4a':r.dim?'#6d6d6d':FG;T(r.t,MX+22,y+RH/2,f);
  if(r.c){let x=R-12;[...r.c].reverse().forEach(s=>{put(g,s,x,y+RH/2+2,21,f,'right',12.8);x-=[...s].length*12.8+24})}else T(v,R,y+RH/2,r.cur?'#4a4a4a':r.dim?'#6d6d6d':FG,'right')});
 if(M.foot){const y=MY+RH*7;box(g,MX,y,MW,1.4,'#e4e4e4');let X=R-cw;[...M.foot].reverse().forEach((s,j)=>{const i=M.foot.length-1-j,w=s.length*cw;if(M.fi==i)box(g,X-w-4,y+3,w+8,RH-6,FG);T(s,X,y+RH/2,M.fi==i?'#4a4a4a':FG,'right');X-=w+2*cw})}
 if(M.mv)move(g,M.mv);
 if(M.none){put(g,'The manual does not picture this page.',529,MY+126,25,'#c3c7c8','center',15);put(g,'See the list beside it.',529,MY+162,25,'#c3c7c8','center',15)}}
/* "Move to" (page 25): the clips in small boxes, a green line where the clip will go, and that place at the right */
function move(g,V){V.c.forEach((c,i)=>{const x=MX+24+(i%4)*200,y=MY+54+(i>3?78:0),f=c.sel?'#efefed':'#8b8b89';g.strokeStyle=f;g.lineWidth=1.5;g.strokeRect(x,y,192,62);put(g,c.no,x+6,y+12,16,f,'left',10);put(g,c.n,x+187,y+12,16,f,'right',9.8);if(c.th)pic(g,x+5,y+24,64,34,c.th);else box(g,x+5,y+24,64,34,'#2b2b2b');put(g,'DUR '+c.d,x+187,y+32,14,f,'right',8.6);put(g,'IN '+c.i,x+187,y+50,14,f,'right',8.6)});
 const j=V.at-V.p*8;if(j>=0&&j<=8){const q=j==8?7:j,x=MX+24+(q%4)*200-6+(j==8?200:0),y=MY+48+(q>3?78:0);box(g,x,y,5,74,'#7be03a')}
 g.fillStyle='#bdbdbb';g.fillRect(MX+845,MY+44,1.4,176);put(g,V.n,MX+928,MY+54,17,FG,'center',10);if(V.th)pic(g,MX+874,MY+66,108,60,V.th);else box(g,MX+874,MY+66,108,60,'#2b2b2b');g.fillStyle=FG;g.beginPath();g.moveTo(MX+916,MY+142);g.lineTo(MX+940,MY+142);g.lineTo(MX+928,MY+154);g.fill();put(g,V.l,MX+928,MY+186,25,FG,'center',15.4)}
/* a question: D = {r: lines, o: choices, i: chosen}. D.e = text entry: {l, s, n, end, k: place, on} */
function dlg(g,D){const W=D.e?1005:857,H=D.e?146:D.r.length>1?190:134,x=529-W/2,y=443-H/2,cw=D.e?20.4:18.9;box(g,x,y,W,H,'#3c3c3d');g.strokeStyle='#e4e4e4';g.lineWidth=2;g.strokeRect(x,y,W,H);const T=(s,X,Y,f,a)=>put(g,s,X,Y,32,f,a,cw),Y=y+H-28,sel=(s,X)=>box(g,X-4,Y-18,s.length*cw+8,36,FG);
 if(D.e){const e=D.e,n=e.n,X=x+W-24-(n+2+e.end.length)*cw;T(e.l,x+30,y+30,FG);T('"',X,y+30,FG);T('"'+e.end,X+(n+1)*cw,y+30,FG);for(let i=0;i<n;i++){const c=e.s[i]||' ',at=D.i==i;if(at&&(!e.on||!D.bl))box(g,X+(i+1)*cw,y+11,cw,38,FG);T(c,X+(i+1)*cw,y+30,at&&(!e.on||!D.bl)?'#3a3a3a':FG)}
  T(e.on?'[MENU]+[ENTER]:Ins [EXIT]:Del':'[ENTER]:Edit',x+30,Y,FG);let q=x+W-28-2*cw;for(const [s,i] of [['OK',n+1],['Cancel',n]]){if(D.i==i)sel(s,q);T(s,q,Y,D.i==i?'#4a4a4a':FG);q-=8*cw}return}
 D.r.forEach((t,i)=>T(t,529,y+32+i*38,FG,'center'));const o=D.o,w=o.join(' ').length*cw;let X=529-w/2;o.forEach((s,i)=>{if(D.i==i)sel(s,X);T(s,X,Y,D.i==i?'#4a4a4a':FG);X+=(s.length+1)*cw})}
const tally=(g,x)=>{g.strokeStyle='#ee3338';g.lineWidth=8;g.strokeRect(x+4,4,521,290)};
function draw(g,w,h,S){if(!S||!S.cells)S=start();g.save();g.scale(w/1059,h/596);box(g,0,0,1059,596,'#000');if(S.pw){pic(g,0,0,529,298,S.lv);pic(g,530,0,529,298,S.rv);title(g,0,0,529,298,S.tl);title(g,530,0,529,298,S.tr2);if(S.dk){g.globalAlpha=S.dk;box(g,530,0,529,298,S.dc);g.globalAlpha=1}
  if(S.left){box(g,694,253,202,34,'#101010');put(g,S.left,795,271,30,'#fff','center',17.6)}if(S.out=='L'||S.tr)tally(g,0);if(S.out=='R'||S.tr)tally(g,530);base(g,S);if(S.mn)menu(g,S.mn);if(S.dlg)dlg(g,S.dlg)}g.restore()}
/* colour of every button and light: S.L holds names of colours, an array blinks between its two */
function lights(S){const L={},q=c=>!c?C.off:C[c]||C.off;for(const k in (S&&S.L)||{}){const v=S.L[k];L[k]=!S.pw?C.dark:Array.isArray(v)?v.map(q):q(v)}return L}
window.P20={start,draw,main,lights,C,nm,LAB};
}
