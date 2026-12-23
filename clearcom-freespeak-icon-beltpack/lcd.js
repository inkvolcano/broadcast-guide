/* The beltpack's own colour display, drawn on a 256 x 64 raster (the datasheet gives 480 x 120). Only screens that Clear-Com shows are drawn:
   the main screen (user guide page 7) and the menu of a beltpack without a connection (product picture "Top menu screen").
   s.none = Clear-Com does not show this screen, so nothing is drawn. Used by the 3D model and by menu.html. */
function iconLcd(g,w,h,s={}){
 const z=w/256;g.setTransform(1,0,0,1,0,0);g.fillStyle='#04050b';g.fillRect(0,0,w,h);if(s.on===false||s.none)return;g.setTransform(z,0,0,z,0,0);
 const R=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)},T=(t,x,y,q,al='left',c='#f2f3f4',mw=200)=>{g.fillStyle=c;g.font='500 '+q+'px "Barlow Semi Condensed","Arial Narrow",Arial,sans-serif';g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y,mw)};
 const rr=(x,y,a,b,r,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+a,y,x+a,y+b,r);g.arcTo(x+a,y+b,x,y+b,r);g.arcTo(x,y+b,x,y,r);g.arcTo(x,y,x+a,y,r);g.closePath();g.fill()},L=(p,c,q)=>{g.strokeStyle=c;g.lineWidth=q;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
 if(s.menu!=null){ /* picture: battery, Bluetooth sign, list, crossed-out signal, bar with two arrows */
  g.strokeStyle='#8d93bb';g.lineWidth=1;g.strokeRect(1.5,1.5,14.6,6.4);R(17,3.4,1.2,2.6,'#8d93bb');R(2.6,2.4,7.6,4.6,'#f4f5f6');L([[21,3.6],[27,9],[24,11.4],[24,1],[27,3.4],[21,9]],'#a9aed0',.9);
  ['Bluetooth Settings','System','Administration','Diagnostics'].forEach((t,i)=>{const y=8.6+i*13.2;if(i==s.menu)rr(32,y-7,127,13.6,2,'#62c6ee');T(t,35.5,y,10.6,'left',i==s.menu?'#0c1c3a':'#f2f3f4')});
  R(0,48.6,256,15.4,'#04050b');R(0,46.6,256,13.6,'#7f8fa6');R(0,46.6,23,13.6,'#4db8e6');R(233,46.6,23,13.6,'#4db8e6');g.fillStyle='#fff';for(const [a,b] of [[16,7],[240,249]]){g.beginPath();g.moveTo(a,49.4);g.lineTo(a,57.4);g.lineTo(b,53.4);g.closePath();g.fill()}
  for(let i=0;i<5;i++)R(242+i*2.8,11-(i+1.5)*1.55,1.7,(i+1.5)*1.55,'#8d93bb');L([[241,11.4],[256,1.4]],'#e8453a',1);L([[241,1.4],[256,11.4]],'#e8453a',1);return}
 /* main screen, names, colours and levels as on page 7 of the user guide */
 const v=s.v||{},V=(c,d)=>v[c]??d,bar=(x,y,a,q,b,c)=>{R(x,y,a,b,'#33506e');R(x,y,a*q,b,c)},tag=(x,n,c)=>{rr(x-13,1.6,26,7.6,1.8,c);for(let i=0;i<n;i++){g.fillStyle=c=='#0f1a26'?'#04070b':'#151515';g.beginPath();g.arc(x+(i-(n-1)/2)*4.8,5.4,1.3,0,7);g.fill()}};
 g.strokeStyle='#5f7f9b';g.lineWidth=.9;g.strokeRect(2,2,12.6,5.6);R(15.4,3.6,1.4,2.4,'#5f7f9b');R(3,3,8,3.6,'#a9c9de');
 [[1,'Engineer','#ff4a3a','#ff3b4a',48],[2,'Director','#0f1a26','#eef3f6',98],[3,'PGM','#8ff04a','#7cf04a',148],[4,'Cameras','#ffb33a','#ff3b4a',198]].forEach(([n,t,c,tc,x])=>{tag(x,n,c);T(t,x,13.6,8,'center',tc);bar(x-21,18.6,42,V(n,.52),1.2,'#5b8bb5')});
 g.strokeStyle='#7fa3bd';g.strokeRect(217.5,2,14,6.6);T('HS',224.5,5.6,6.4,'center','#ff3b4a');for(let i=0;i<5;i++)R(233+i*2.7,14-(i+2)*1.7,1.9,(i+2)*1.7,'#4bd86a');
 for(const [c,t,x,y,d,q] of [['A','Production',3,28,.54,'#ff3b4a'],['C','Lighting',3,48,1,'#7cf04a'],['B','Audio',171,28.6,.54,'#7cf04a'],['D','Video',171,48.6,.54,'#7cf04a']]){T(t,x,y,12,'left',q);bar(x,y+6.8,73,V(c,d),2.4,'#4be06a')}
 rr(90,24,68,19,2.4,s.reply?'#dfe8ee':'#4f7493');T('REPLY',124,33.8,11.4,'center','#101c28');T('Stage MGR',124,53,9,'center','#ff3b4a');
}
