/* Draws the screen of the GM-F monitors. The menus, the bar, the messages, the password, clock and timer screens follow the figures of LCT2505-002A-H (pages 11, 12, 17 and 19).
   v: state from sim.js. The two example pictures are drawn for this guide. */
{
const F='"Barlow",Arial,sans-serif',pic={};
const scene=kind=>{if(pic[kind])return pic[kind];const c=document.createElement('canvas');c.width=960;c.height=720;const g=c.getContext('2d');
 if(kind=='VIDEO'){const s=g.createLinearGradient(0,0,0,460);s.addColorStop(0,'#5f9fc9');s.addColorStop(1,'#dbe9e6');g.fillStyle=s;g.fillRect(0,0,960,460);g.fillStyle='#5f8a55';g.fillRect(0,450,960,270);g.fillStyle='#436b45';g.fillRect(0,560,960,160);
  g.fillStyle='#8c6a4c';g.fillRect(600,285,225,210);g.fillStyle='#b5452f';g.beginPath();g.moveTo(573,285);g.lineTo(712,165);g.lineTo(852,285);g.fill();g.fillStyle='#ece4c4';g.fillRect(640,333,50,50);g.fillRect(738,333,50,50);
  g.fillStyle='#2f4d86';g.beginPath();g.moveTo(195,720);g.lineTo(195,495);g.quadraticCurveTo(195,378,333,378);g.quadraticCurveTo(472,378,472,495);g.lineTo(472,720);g.fill();g.fillStyle='#dcae8b';g.beginPath();g.arc(333,300,72,0,7);g.fill()}
 else{g.fillStyle='#2f6f8f';g.fillRect(0,0,960,720);g.fillStyle='#f4f6f5';g.fillRect(90,80,780,520);g.fillStyle='#24506a';g.fillRect(90,80,780,60);g.fillStyle='#fff';g.font=`600 34px ${F}`;g.textBaseline='middle';g.fillText('Example presentation',114,111);
  [['#d98b3a',150],['#4f9d69',230],['#b5452f',120],['#3b6ea8',290]].forEach(([q,h],i)=>{g.fillStyle=q;g.fillRect(170+i*165,550-h,110,h)});g.fillStyle='#24506a';g.fillRect(140,550,680,5)}
 return pic[kind]=c};
function drawScreen(g,cw,ch,v){g.save();g.setTransform(cw/1600,0,0,ch/900,0,0);g.fillStyle=v.off?'#0b0d0e':'#000';g.fillRect(0,0,1600,900);if(v.off){g.restore();return}
 const T=(s,x,y,z=26,al='left',c='#111',w=500)=>{g.font=`${w} ${z}px ${F}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y)};
 const show=(src,x,y,w,h,asp)=>{g.fillStyle='#000';g.fillRect(x,y,w,h);if(!src||src=='RGB'){if(v.back&&!v.sub){g.fillStyle=v.back;g.fillRect(x,y,w,h)}else if(!v.sub){T('NO SYNC',x+w/2,y+h/2,40,'center','#dfe6e5')}return}
  g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const I=scene(src);g.filter=`brightness(${(v.bri??1)*(v.bl??1)}) contrast(${v.con??1}) saturate(${src=='VIDEO'?v.sat??1:1}) hue-rotate(${src=='VIDEO'?v.hue||0:0}deg)${v.rev?' invert(1)':''}`;
  if(v.multi){const [a,b,n]=v.multi,i=(n-1)%a,j=Math.floor((n-1)/a)%b,q=v.seam?.02:0;g.drawImage(I,(i+q)*960/a,(j+q)*720/b,(1-2*q)*960/a,(1-2*q)*720/b,x,y,w,h)}
  else if(asp=='FULL')g.drawImage(I,x,y,w,h);else if(asp=='ZOOM')g.drawImage(I,x,y+h/2-w*3/8,w,w*3/4);
  else if(asp=='PANORAMIC'){for(let i=0;i<120;i++){const u=t=>{const q=2*t-1;return .5+.5*(q*.72+q*q*q*.28)};g.drawImage(I,i*8,0,8,720,x+w*(1-1)+w*u(i/120),y,w*(u((i+1)/120)-u(i/120))+1,h)}}
  else{const H=asp=='REAL DOT'?h*.97:h,W=H*4/3;g.drawImage(I,x+w/2-W/2,y+h/2-H/2,W,H)}g.restore()};
 if(v.dual=='PIP'){show(v.src,0,0,1600,900,v.aspect);const k={'SMALL-2':.34,'SMALL-1':.4,'LARGE-1':.47,'LARGE-2':.54}[v.size]||.47,w=1600*k,h=900*k,x=1550-w+(v.hp||0)*6,y=860-h-(v.vp||0)*6,s=v.sub;v={...v,sub:0};show(s,x,y,w,h,'REGULAR');g.strokeStyle='#000';g.lineWidth=3;g.strokeRect(x,y,w,h)}
 else if(v.dual=='PBP'){const w=1170+((v.split||3)-3)*110,s=v.sub;v={...v,sub:0};show(v.src,0,450-w*.36,w,w*.72,v.aspect);const q=1600-w;show(s,w,450-q*.33,q,q*.66,'FULL')}
 else show(v.src,0,0,1600,900,v.aspect);
 const G='#b3b3b3',D2='#4c4c4c',raised=(x,y,w,h,on)=>{g.fillStyle=G;g.fillRect(x,y,w,h);if(on){g.fillStyle='#4c4c4c';g.fillRect(x,y,w,4);g.fillRect(x,y,4,h);g.fillStyle='#d8d8d8';g.fillRect(x,y+h-3,w,3);g.fillRect(x+w-3,y,3,h)}else{g.fillStyle=D2;g.fillRect(x,y+h-6,w,6);g.fillRect(x+w-6,y,6,h);g.fillStyle='#fff';g.fillRect(x+3,y+2,w-9,4);g.fillRect(x,y+2,4,h-8)}};
 const box=(x,y,w,h,r=8)=>{g.fillStyle=G;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.fill()};
 if(v.id){box(720,90,170,62,14);T('ID : '+v.id,805,122,30,'center')}
 if(v.status){box(60,60,300,92,16);T(v.status[0],210,88,28,'center');T(v.status[1],210,124,28,'center')}
 const fit=(s,x,y,w,z)=>{g.font=`500 ${z}px ${F}`;const q=g.measureText(s).width;T(s,x,y,q>w?z*w/q:z)};
 if(v.menu){const m=v.menu,x=150,y=70,W=1300,N=m.rows.length,rh=Math.min(81,570/N),bot=y+46+Math.max(7,N)*Math.min(81,570/Math.max(7,N))+70;
  g.fillStyle=G;g.beginPath();g.moveTo(x,bot);g.lineTo(x,y+6);g.arcTo(x,y,x+6,y,6);g.lineTo(x+222,y);g.lineTo(x+258,y+32);g.lineTo(x+W-6,y+32);g.arcTo(x+W,y+32,x+W,y+38,6);g.lineTo(x+W,bot);g.fill();T(m.title,x+17,y+24,26);
  m.rows.forEach((r,i)=>{const Y=y+46+i*rh;raised(x+3,Y,302,rh-1,i==m.cur);fit(r,x+22,Y+rh/2,272,Math.min(29,rh*.62))});
  let X=x+311;m.cols.forEach((c,ci)=>{const w=c.wide||362,n=c.rows.length,h=Math.min(52.5,(bot-y-116)/n),y0=y+46;c.rows.forEach((r,i)=>{raised(X,y0+i*h,w,h-1,i==c.cur&&c.on);const z=Math.min(28,h*.62);if(r[1]!=null){const q=c.at||194;fit(r[0],X+16,y0+i*h+h/2,q-16,z);T(': ',X+q+4,y0+i*h+h/2,z);fit(r[1],X+q+18,y0+i*h+h/2,w-q-26,z)}else fit(r[0],X+16,y0+i*h+h/2,w-26,z)});X+=w+14;
   if(c.opts&&c.on){const oh=Math.min(52,(bot-y-116)/c.opts.length),oy=Math.max(y0,Math.min(y0+c.cur*h,bot-70-oh*c.opts.length)),ow=Math.min(230,x+W-X-8);g.fillStyle=G;g.fillRect(X,oy,ow,oh*c.opts.length);g.strokeStyle='#8a8a8a';g.lineWidth=2;g.strokeRect(X,oy,ow,oh*c.opts.length);c.opts.forEach((o,i)=>{if(o==c.val){g.strokeStyle='#111';g.lineWidth=4;g.beginPath();const cy=oy+oh*(i+.5);g.moveTo(X+7,cy);g.lineTo(X+13,cy+8);g.lineTo(X+24,cy-11);g.stroke()}fit(o,X+30,oy+oh*(i+.5),ow-36,Math.min(27,oh*.7))})}});
  raised(x+3,bot-62,668,58);T('SELECT : ▲ ▼    ADJUST : ◀ ▶    EXIT : MENU',x+48,bot-33,27)}
 if(v.bar){const b=v.bar,Y=790;box(230,Y,800,76,14);fit(b.n,250,Y+38,190,30);T(':',446,Y+38,30);T(b.v,500,Y+38,30,'right');T('◀',522,Y+38,30);T('▶',990,Y+38,30);g.fillStyle=D2;g.fillRect(556,Y+18,430,40);if(b.p!=null){g.fillStyle='#fff';g.fillRect(561,Y+23,420*b.p,30)}
  box(1040,Y,264,76,14);T('▲',1056,Y+23,24);T('▼',1056,Y+53,24);fit(b.up,1096,Y+23,196,25);fit(b.dn,1096,Y+53,196,25)}
 if(v.ask){box(520,380,420,170,0.1);T('Are You sure?',556,420,30);T('"YES" then ▶ key.',556,464,30);T('"NO" then ▲, ▼, key.',566,508,30)}
 if(v.pass){const p=v.pass;g.fillStyle=G;g.fillRect(520,330,560,p.rows.length*66+100);g.fillStyle='#8f8f8f';g.fillRect(526,336,548,p.rows.length*66+88);T(p.title,556,372,32);p.rows.forEach((r,j)=>{const Y=432+j*66;for(let i=0;i<4;i++){const c=r[i],on=j==p.row&&i==p.i;if(on){g.fillStyle=G;g.fillRect(570+i*52,Y-26,36,50);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(570+i*52,Y-26,36,50)}T(on?(c??'0'):c==null?'':'*',588+i*52,Y+1,40,'center')}})}
 if(v.note)T(v.note,800,640,40,'center','#fff',600);
 const cell=(s,x,y,w,h,on)=>{g.fillStyle=on?'#fff':'#909090';g.fillRect(x,y-h/2,w,h);g.strokeStyle='#4c4c4c';g.lineWidth=2;g.strokeRect(x,y-h/2,w,h);T(s,x+w/2,y+1,h*.7,'center')};
 if(v.time){const t=v.time;g.fillStyle=G;g.fillRect(480,320,640,240);T('PRESENT TIME',830,362,32,'center');T('DAY',700,410,30,'center');T('TIME',985,410,30,'center');cell(t.day,540,470,320,48,t.i==0);cell(t.h,905,470,56,48,t.i==1);T(':',983,468,34,'center');cell(t.m,1004,470,56,48,t.i==2)}
 if(v.prog){const p=v.prog,x=230;g.fillStyle='#cdcdcd';g.fillRect(x,120,1140,660);T('PROGRAM SET',800,152,32,'center');T('DAY',x+150,206,29,'center');T('CHECK',x+352,206,29,'center');T('ON TIME',x+596,206,29,'center');T('OFF TIME',x+966,206,29,'center');
  p.rows.forEach((r,j)=>{const Y=270+j*74,on=j==p.cur;if(on&&p.i==0){g.fillStyle='#fff';g.fillRect(x+40,Y-26,226,52)}T(r.day,x+150,Y,30,'center');g.strokeStyle='#222';g.lineWidth=3;if(on&&p.i==1){g.fillStyle='#fff';g.fillRect(x+330,Y-22,44,44)}g.strokeRect(x+330,Y-22,44,44);if(r.on){g.beginPath();g.moveTo(x+338,Y);g.lineTo(x+349,Y+13);g.lineTo(x+366,Y-14);g.stroke()}
   T('ON',x+448,Y,29);r.t.forEach((q,i)=>{const X=x+[520,620,882,982][i];cell(q,X,Y-2,56,50,on&&p.i==i+2);if(i%2==0)T(':',X+78,Y-4,30,'center')});T('/',x+752,Y,32,'center','#111',700);T('OFF',x+812,Y,29)})}
 g.restore()}
window.drawScreen=drawScreen;
}
