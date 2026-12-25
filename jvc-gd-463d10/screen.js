/* Draws the screen of the GD-463D10. The menus follow the figures of LCT2574-001A-H (pages 13, 14 and 17 to 22). The pictures behind them are examples, drawn for this guide. */
{
const F='"Barlow",Arial,sans-serif',pic={};
/* e: eye, -1 left and 1 right. Things in front shift between the eyes. */
const world=(g,W,H,e=0)=>{const s=g.createLinearGradient(0,0,0,H);s.addColorStop(0,'#5f9fc9');s.addColorStop(.62,'#dbe9e6');g.fillStyle=s;g.fillRect(0,0,W,H);g.fillStyle='#5f8a55';g.fillRect(0,H*.62,W,H);g.fillStyle='#436b45';g.fillRect(0,H*.8,W,H);const u=H/9,a=W*.68+e*u*.06;
 g.fillStyle='#8c6a4c';g.fillRect(a-1.3*u,3.6*u,2.6*u,2.7*u);g.fillStyle='#b5452f';g.beginPath();g.moveTo(a-1.7*u,3.6*u);g.lineTo(a,2*u);g.lineTo(a+1.7*u,3.6*u);g.fill();g.fillStyle='#ece4c4';g.fillRect(a-.9*u,4.2*u,.6*u,.6*u);g.fillRect(a+.3*u,4.2*u,.6*u,.6*u);
 const b=W*.32-e*u*.2;g.fillStyle='#2f4d86';g.beginPath();g.moveTo(b-1.8*u,H);g.lineTo(b-1.8*u,6.6*u);g.quadraticCurveTo(b-1.8*u,5*u,b,5*u);g.quadraticCurveTo(b+1.8*u,5*u,b+1.8*u,6.6*u);g.lineTo(b+1.8*u,H);g.fill();g.fillStyle='#dcae8b';g.beginPath();g.arc(b,3.9*u,.95*u,0,7);g.fill()};
const img=n=>{if(pic[n])return pic[n];const c=document.createElement('canvas'),[W,H]=n=='sd'?[960,720]:[1600,900];c.width=W;c.height=H;const g=c.getContext('2d');
 if(n=='pc'){c.width=1200;g.fillStyle='#2f6f8f';g.fillRect(0,0,1200,900);g.fillStyle='#f4f6f5';g.fillRect(110,100,980,650);g.fillStyle='#24506a';g.fillRect(110,100,980,75);g.fillStyle='#fff';g.font=`600 42px ${F}`;g.textBaseline='middle';g.fillText('Example presentation',140,139);[['#d98b3a',190],['#4f9d69',290],['#b5452f',150],['#3b6ea8',360]].forEach(([q,h],i)=>{g.fillStyle=q;g.fillRect(210+i*205,690-h,138,h)})}
 else if(n=='l'||n=='r')world(g,W,H,n=='l'?-1:1);else world(g,W,H);return pic[n]=c};
function drawScreen(g,cw,ch,v){g.save();g.setTransform(cw/1600,0,0,ch/900,0,0);g.fillStyle=v.off?'#0a0b0c':'#000';g.fillRect(0,0,1600,900);if(v.off||!v.src){g.restore();return}
 const fl=`brightness(${(v.bri??1)*(v.bl??1)}) contrast(${v.con??1}) saturate(${v.sat??1}) hue-rotate(${v.hue||0}deg)`;g.filter=fl;
 if(v.src=='none'){g.filter='none';g.fillStyle=v.blue?'#1c33b0':'#000';g.fillRect(0,0,1600,900)}
 else if(v.src=='sbs'){const L=img('l'),R=img('r');
  if(v.d3=='LINE BY LINE'){g.drawImage(L,0,0,800,900);g.drawImage(R,800,0,800,900)}
  else{const n=100,h=9,two=v.d3=='SIDE BY SIDE 2',x=two?400:0,w=two?800:1600;for(let i=0;i<n;i++)g.drawImage(i%2?R:L,0,i*h,1600,h,x,i*h,w,h)}}
 else if(v.src=='pc'){g.drawImage(img('pc'),200+(v.px||0)*6,-(v.py||0)*6,1200,900)}
 else{const I=img('sd'),z=v.zoom,d=(w,h)=>g.drawImage(I,800-w/2,450-h/2-(v.move||0)*6,w,h);
  if(z=='Panoramic'){const u=t=>{const q=2*t-1;return .5+.5*(q*.72+q*q*q*.28)};for(let i=0;i<120;i++)g.drawImage(I,i*8,0,8,720,1600*u(i/120),0,1600*(u((i+1)/120)-u(i/120))+1,900)}
  else if(z=='14:9 Zoom')d(1400,1050),g.filter='none',g.fillStyle='#000',g.fillRect(0,0,100,900),g.fillRect(1500,0,100,900);else if(z=='16:9 Zoom')d(1600,1200);else if(z=='Full')g.drawImage(I,0,0,1600,900);else d(1200,900)}
 g.filter='none';
 const T=(s,x,y,z=26,al='left',c='#fff')=>{g.font=`700 ${z}px ${F}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y)},B=(x,y,w,h,c,st)=>{g.fillStyle=c;g.fillRect(x,y,w,h);if(st){g.strokeStyle=st;g.lineWidth=3;g.strokeRect(x,y,w,h)}},G='#a5a5a5',K='#4d4d4d',D='#595959',W='#e5e5e5',tri=(x,y,s,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x-s*6,y-9);g.lineTo(x+s*6,y);g.lineTo(x-s*6,y+9);g.fill()};
 const icon=(n,x,y,s,dark)=>{g.save();g.translate(x,y);g.scale(s,s);const c=dark?'#747474':'#fff';g.fillStyle=g.strokeStyle=c;
  if(n=='Picture'){g.fillStyle=dark?'#a5a5a5':'#fff';g.fillRect(-28,-19,56,38);g.fillStyle='#a5a5a5';g.fillRect(-23,-14,46,28);g.strokeStyle=K;g.lineWidth=2;g.strokeRect(-23,-14,46,28);g.fillStyle=K;for(let j=0;j<6;j++)for(let i=0;i<9-j*1.5;i++)if((i+j)%2)g.fillRect(-22+i*4,-13+j*4,4,4)}
  else if(n=='Sound'){g.lineWidth=5;g.beginPath();g.moveTo(-10,14);g.lineTo(-10,-16);g.lineTo(18,-21);g.lineTo(18,8);g.stroke();for(const [a,b] of [[-16,14],[12,8]]){g.beginPath();g.ellipse(a,b,8,6,0,0,7);g.fill()}}
  else if(n=='Features'){g.fillRect(-4,-6,8,28);g.beginPath();g.moveTo(-10,-20);g.lineTo(-10,-8);g.lineTo(0,0);g.lineTo(10,-8);g.lineTo(10,-20);g.lineTo(4,-20);g.lineTo(4,-11);g.lineTo(-4,-11);g.lineTo(-4,-20);g.fill()}
  else{g.fillRect(-17,0,34,18);g.lineWidth=5;g.beginPath();g.moveTo(-17,2);g.lineTo(-27,-9);g.moveTo(17,2);g.lineTo(27,-9);g.stroke();g.beginPath();g.moveTo(0,-20);g.lineTo(17,-11);g.lineTo(7,-11);g.lineTo(7,-4);g.lineTo(-7,-4);g.lineTo(-7,-11);g.lineTo(-17,-11);g.fill()}g.restore()};
 const bar=(x,y,w,h,q)=>{B(x,y,w,h,D);g.fillStyle='#fff';for(const p of [.045,.5,.955])g.fillRect(x+w*p-1,y+2,2,5);const c=x+w*(.045+.91*q);g.fillStyle='#b9b9b9';g.fillRect(c-6,y+4,4,h-6);g.fillRect(c+2,y+4,4,h-6)};
 const hand=(x,y)=>{g.fillStyle='#d9d9d9';g.strokeStyle='#7a7a7a';g.lineWidth=4;g.beginPath();g.moveTo(x,y);g.lineTo(x+18,y+50);g.lineTo(x+34,y+26);g.lineTo(x+62,y+17);g.closePath();g.fill();g.stroke()};
 const head=(ic,lv,t,x,y,z=32)=>{icon(ic,x+30,y,1.1);let q=x+76;g.strokeStyle='#fff';g.lineWidth=5;for(let i=0;i<lv;i++){g.beginPath();g.moveTo(q,y-14);g.lineTo(q+14,y);g.lineTo(q,y+14);g.stroke();q+=18}T(t,q+(lv?14:0),y+1,z)};
 const m=v.menu;
 if(m){const X=300,Y=170;
  if(m.k=='bar'){B(X,Y,1000,560,K);B(X,Y,160,560,G);MENU.forEach((t,i)=>{const y=Y+90+i*105;if(i==m.cur){B(X,y-50,810,100,W);T(t.n,X+490,y+1,46,'center',K);hand(X+800,y+30)}icon(t.n,X+80,y,1.55,1)})}
  if(m.k=='list'){const n=m.rows.length,h=42;B(X,Y,1000,Math.max(480,84+n*h),G,K);head(m.icon,m.lv,m.title,X+26,Y+40);m.rows.forEach((r,i)=>{const y=Y+66+i*h,on=i==m.cur,c=r.dead?'#1c1c1c':on?K:'#fff';if(on)B(X+38,y+2,900,h-4,W,K);T(r.n,X+56,y+h/2+1,31,'left',c);const x=X+520,w=390;if(r.q!=null)bar(x,y+4,w,h-8,r.q);else if(r.v!=null){B(x,y+4,w,h-8,D);T(r.v,x+w/2,y+h/2+1,31,'center',r.dead?'#1c1c1c':'#fff')}
    if(r.sub)tri(X+490,y+h/2,1,on?K:'#fff');else if(on){tri(x-20,y+h/2,-1,K);tri(x+w+14,y+h/2,1,K)}if(on)hand(X+942,y+h-12)})}
  if(m.k=='color'){B(X,Y,1000,400,G,K);head('Picture',2,'Color System',X+66,Y+56,44);B(X+58,Y+150,884,56,W,'#222');T(m.v,X+500,Y+179,46,'center',K);tri(X+90,Y+178,-1.3,K);tri(X+912,Y+178,1.3,K)}
  if(m.k=='zoom'){B(X,Y,1000,590,G,K);T('Zoom',X+56,Y+42,38);m.rows.forEach((r,i)=>{const y=Y+92+i*48,on=i==m.cur;if(on)B(X+66,y+3,864,42,W,K);T(r,X+76,y+25,38,'left',on?K:'#fff');if(!i){B(X+524,y+8,380,32,D);T(m.v,X+714,y+25,36,'center')}if(on)hand(X+930,y+38)})}
  if(m.k=='hdmi'){B(X,Y,1000,600,G);head('Set Up',1,'HDMI Mode Setting',X+66,Y+56,44);m.rows.forEach((r,i)=>{const y=Y+200+i*112,on=i==m.cur;T(r.n,X+56,y,44);B(X+56,y+30,884,48,on?W:'#666');T('Mode',X+114,y+55,44,'left',on?K:'#fff');if(on){B(X+572,y+38,286,32,D);tri(X+548,y+54,-1.3,K);tri(X+888,y+54,1.3,K);hand(X+934,y+64)}T(r.v,X+714,y+55,44,'center')})}
  if(m.k=='pos'){B(X,Y,1000,600,G,K);head('Set Up',2,'PC Position',X+90,Y+64,54);B(X+376,Y+300,246,156,W,K);for(const [x,y,a] of [[500,330,-1.57],[500,428,1.57],[440,378,3.14],[560,378,0]]){g.save();g.translate(X+x,Y+y);g.rotate(a);tri(0,0,1.6,K);g.restore()}}
  if(m.k=='video'){B(X,Y,1000,600,G);head('Set Up',1,'VIDEO Setting',X+30,Y+70,56);[['VIDEO-1','DVD'],['VIDEO-2','SAT']].forEach((r,i)=>{const y=Y+140+i*200,on=i==m.cur,c=on?K:'#fff';B(X+118,y,766,162,on?W:'#666',on?'#222':0);T(r[0],X+334,y+44,58,'left',c);T(r[1],X+334,y+118,58,'left',c);
    if(!i){g.save();g.translate(X+218,y+82);g.rotate(-.5);g.fillStyle='#b0b0b0';g.beginPath();g.ellipse(0,0,64,30,0,0,7);g.fill();g.fillStyle=on?W:'#666';g.beginPath();g.ellipse(0,0,20,9,0,0,7);g.fill();g.restore();for(const [a,b] of [...(m.v=='Component'?[[0,0],[1,0],[2,0]]:[[2,0]]),[1,1],[2,1]])for(const [q,f] of [[27,'#222'],[24,'#fff'],[19,'#777'],[6,'#222']]){g.fillStyle=f;g.beginPath();g.arc(X+704+a*61,y+52+b*58,q,0,7);g.fill()}}
    else{g.fillStyle='#8a8a8a';g.fillRect(X+214,y+66,32,72);g.save();g.translate(X+224,y+52);g.rotate(-.55);g.fillStyle='#dcdcdc';g.beginPath();g.ellipse(0,0,52,28,0,0,7);g.fill();g.restore()}})}
  if(m.k=='av'){B(120,120,420,530,G,K);T('AV Select',168,155,40);['VIDEO-1','VIDEO-2','HDMI1','HDMI2','HDMI3','PC'].forEach((r,i)=>{const y=234+i*50,on=i==m.cur;if(on)B(194,y-23,274,46,W,K);T((i+1)+'  '+r,228,y+1,40,'left',on?K:'#fff');if(on)hand(470,y+16)})}
  if(m.k=='snd'){B(X,Y,1000,560,'#b1b1b1');T('Sound Effect',X+30,Y+60,48);m.rows.forEach((r,i)=>{const y=Y+178+i*162;B(X+30,y,942,68,'#808080');T(r[0],X+50,y+35,48);if(i==m.cur){B(X+590,y+12,326,44,D);tri(X+548,y+34,-1.4,'#666');tri(X+952,y+34,1.4,'#666')}T(r[1],X+752,y+35,48,'center')})}}
 if(v.strip){B(420,790,760,58,'#4d4d4d');T(v.strip,800,820,42,'center');g.fillStyle='#fff';g.beginPath();g.moveTo(436,816);g.lineTo(446,800);g.lineTo(456,816);g.moveTo(436,823);g.lineTo(446,839);g.lineTo(456,823);g.fill()}
 g.restore()}
window.drawScreen=drawScreen;
}
