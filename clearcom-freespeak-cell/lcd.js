/* The beltpack's own colour display, drawn on a 256 x 67 raster. Only the main screen is drawn, as in Clear-Com's product picture of the FreeSpeak Cell.
   No document shows another screen, so with s.none nothing is drawn. Used by the 3D model and by menu.html. */
function cellLcd(g,w,h,s={}){
 const z=w/256;g.setTransform(1,0,0,1,0,0);g.fillStyle='#030406';g.fillRect(0,0,w,h);if(s.on===false||s.none)return;g.setTransform(z,0,0,z,0,0);
 const R=(x,y,a,b,c)=>{g.fillStyle=c;g.fillRect(x,y,a,b)},T=(t,x,y,q,al='left',c='#e9ecef',mw=200)=>{g.fillStyle=c;g.font='400 '+q+'px Roboto,Arial,sans-serif';g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y,mw)};
 const rr=(x,y,a,b,r,c,st)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+a,y,x+a,y+b,r);g.arcTo(x+a,y+b,x,y+b,r);g.arcTo(x,y+b,x,y,r);g.arcTo(x,y,x+a,y,r);g.closePath();if(c){g.fillStyle=c;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=1.1;g.stroke()}};
 const v=s.v||{},V=(c,d)=>v[c]??d,bar=(x,y,a,q,b,c)=>{R(x,y,a,b,'#5a6a76');R(x,y,a*q,b,c)};
 g.strokeStyle='#7d8a94';g.lineWidth=1;g.strokeRect(7,6.5,13,6.5);R(20.5,8.3,1.6,3,'#7d8a94');R(8.6,8.1,5,3.4,'#eef3f5');
 [[1,'Engineer','#f0624a',53],[2,'Director','#f0624a',103],[3,'PGM','#f3b740',152.5],[4,'Cameras','#f3b740',202.5]].forEach(([n,t,c,x])=>{rr(x-13,5.5,26,7,2,c);for(let i=0;i<n;i++){g.fillStyle='#17120e';g.beginPath();g.arc(x+(i-(n-1)/2)*5,9,1.25,0,7);g.fill()}T(t,x,17,6.9,'center','#f0624a');bar(x-20.5,21.6,41,V(n,.52),1.1,'#8fa0aa')});
 rr(220,5.4,13.8,7.2,1.6,null,'#a9b6be');T('HS',226.9,9.3,5.4,'center','#f0624a');T('LTE',241.2,9,5.4,'center','#eef3f5');for(let i=0;i<5;i++)R(236.5+i*2.5,16-(i+1)*1.15,1.8,(i+1)*1.15,i<3?'#6fd36a':'#4d5a62');
 for(const [c,t,x,y,q,d] of [['A','Production',9,31.6,'#f0624a',.53],['C','Lighting',9,51.6,'#a8f05a',.13],['B','Audio',175.5,31.6,'#a8f05a',.53],['D','Video',175.5,52.2,'#a8f05a',.33]]){T(t,x,y,10.8,'left',q);bar(x,y+7,72.5,V(c,d),2,'#b9f08e')}
 rr(93.5,26.6,69.5,20.6,3,'#2c3a44');rr(95.5,28.4,65.5,17,2.5,s.reply?'#dfe9ee':'#75899a');T('REPLY',128.4,37.3,11,'center','#1a2228');T('Stage MGR',128,55.4,7.8,'center','#f0624a');
}
