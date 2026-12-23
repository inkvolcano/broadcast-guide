/* The beltpack's own colour display, drawn on a 256 x 63 raster. Only screens that Clear-Com's documents show are drawn:
   the main screen (product picture), the channel scan as a diagram (user guide page 24, RF guide page 6) and as a list (RF guide page 6).
   s.none = the documents do not show this screen, so nothing is drawn. Used by the 3D model and by menu.html. */
function edgeLcd(g,w,h,s={}){
 const z=w/256;g.setTransform(1,0,0,1,0,0);g.fillStyle='#04050b';g.fillRect(0,0,w,h);if(s.on===false||s.none)return;g.setTransform(z,0,0,z,0,0);
 const R=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)},T=(t,x,y,q,al='left',c='#e9ecef',mw=200)=>{g.fillStyle=c;g.font='500 '+q+'px "Barlow Semi Condensed","Arial Narrow",Arial,sans-serif';g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y,mw)};
 const rr=(x,y,a,b,r,c)=>{g.fillStyle=c;g.beginPath();g.moveTo(x+r,y);g.arcTo(x+a,y,x+a,y+b,r);g.arcTo(x+a,y+b,x,y+b,r);g.arcTo(x,y+b,x,y,r);g.arcTo(x,y,x+a,y,r);g.closePath();g.fill()};
 const bat=(x,y)=>{g.strokeStyle='#5d6f9b';g.lineWidth=1;g.strokeRect(x+.5,y+.5,14,8);R(x+15,y+3,2,3,'#5d6f9b');R(x+2,y+2,10,5,'#d5dcec')},tag=(x,y,n,c,on)=>{rr(x-11.5,y,23,7,1.6,c);for(let i=0;i<n;i++){g.fillStyle=on||c[1]!='3'?'#141414':'#0b0f1c';g.beginPath();g.arc(x+(i-(n-1)/2)*4.6,y+3.5,1.35,0,7);g.fill()}};
 const bar=(x,y,a,v,b,c)=>{R(x,y,a,b,'#4f6090');R(x,y,a*v,b,c)};
 if(s.scan){bat(6,3);[['Exit',50,1],['Clear',99,2],['List',148,3],['Diagram',197,4]].forEach(([t,x,n])=>{const on=t==(s.scan=='list'?'List':'Diagram');tag(x,2,n,on?'#4fd36b':'#33416b',on);T(t,x,14.5,9,'center')});T(s.region||'ALL',233,8.5,10,'center');R(4,20,248,.8,'#4f6090');
  if(s.scan=='list'){R(4,22,4,40,'#33416b');R(4,22,4,6,'#d5dcec');const X=[28,56,82,108,131,196];['Channel','Score','RSSI','Usage','#AP','SSID'].forEach((t,i)=>T(t,X[i],26,8.6,'center'));[[32],[36],[40],[52]].forEach(([c],i)=>{const y=35+i*8;if(!i)rr(11,y-4,240,8.2,1.4,'#4aa3f5');[c,'99%','0%','0%','0','---'].forEach((t,j)=>T(String(t),X[j],y+.4,8.4,'center',i?'#e9ecef':'#0c2240'))});return}
  /* one column for each bar in the pictures: RF guide page 6 (all regions) and user guide page 24 (US). g green, y yellow, r red with a height, b = not available in this region, m = the same with a purple foot */
  const us=s.region=='US',B=us?['b','g','y2','g','r7','r6','r5','r4','g','b','b','y','r6','y','g','g','r3','g','r4','g','g','g','y','m','m','m','m','y','b','b2']:['g','g','g','r1','r3','g','g','y','r3','g','g','r1','g','r1','r3','r6','r3','y','r3','y','r3','r2','g','r1','r6','r2','g','g','g','g'],bw=8.2,sel=us?8:0;
  B.forEach((b,i)=>{const x=5+i*bw,q=b[0]=='r'?+b[1]*1.1:b=='y'?(us?11:14):b=='y2'?18:b=='b2'?18:28;R(x,50-q,bw-.6,q,{g:'#18a02c',y:'#e2c421',r:'#c02a24',b:'#4a5a80',m:'#4a5a80'}[b[0]]);if(b=='m')R(x,44.5,bw,5.5,'#b04aa8')});g.strokeStyle='#fff';g.lineWidth=1.2;g.strokeRect(5+sel*bw-.2,21.6,bw-.2,28.6);
  T('Ch: '+(us?64:32)+'   Score:99%   RSSI: 0%   Usage: 0%   #AP:0   SSID: ---',5,56.5,8.6,'left','#e9ecef',246);return}
 /* main screen, names and levels as in the product picture */
 const v=s.v||{},V=(c,d)=>v[c]??d;bat(1,2);[[1,'Engineer','#e21c1c',49],[2,'Director','#e21c1c',99],[3,'PGM','#4fc21c',150],[4,'Cameras','#e2a012',200]].forEach(([n,t,c,x])=>{tag(x,1,n,c);T(t,x,13.6,8.6,'center');bar(x-20,20,40,V(n,.52),1.6,'#c9d3ea')});for(let i=0;i<5;i++)R(240+i*2.9,14-(i+1)*2.4,2,(i+1)*2.4,i<4?'#35c48a':'#5d6f9b');
 for(const [c,t,x,y] of [['A','Production',2,31],['C','Lighting',2,52],['B','Audio',180,31],['D','Video',180,52]]){T(t,x,y,13.5);bar(x,y+7.4,72,V(c,.82),2.6,'#2fc58c')}
 rr(94,25,68,25,4,'#33416b');rr(97.5,28,61,19,2.5,s.reply?'#e9ecef':'#7f8fbe');T('REPLY',128,38,13,'center','#0c1020');T('Stage MGR',128,57,9.6,'center','#e0283c');
}
