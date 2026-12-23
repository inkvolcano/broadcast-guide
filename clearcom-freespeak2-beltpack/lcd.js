/* The beltpack's own display on a 128 x 64 raster. It draws only the screens that Clear-Com's documents show:
   the two main screens (user guide, pages 27 and 28), Volume Settings (page 44) and the menu pictures in the Bluetooth guide (pages 2 and 3).
   s.none = the documents do not show this screen, so nothing is drawn. Used by the 3D model and by menu.html. */
function fs2Lcd(g,w,h,s={}){
 const z=w/128,Yl='#ffee12',Bk='#05060a';g.setTransform(1,0,0,1,0,0);g.fillStyle=Bk;g.fillRect(0,0,w,h);if(s.on===false||s.none)return;g.setTransform(z,0,0,z,0,0);
 const R=(x,y,a,b,c=Yl)=>{g.fillStyle=c;g.fillRect(x,y,a,b)},T=(t,x,y,q=11,al='left',c=Yl,mw=200)=>{g.fillStyle=c;g.font='600 '+q+'px "Barlow Semi Condensed","Arial Narrow",Arial,sans-serif';g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y,mw)};
 const box=(x,y,a,b)=>{g.strokeStyle=Yl;g.lineWidth=1;g.strokeRect(x+.5,y+.5,a-1,b-1)};
 const vol=(x,y,b,v,mark=.3)=>{R(x,y,7,1);for(let i=0;i<b;i+=2){R(x,y+i,1,1);R(x+6,y+i,1,1)}if(mark)for(let i=1;i<6;i+=2)R(x+i,y+Math.round(b*mark),1,1);const q=Math.round((b-1)*Math.max(.04,Math.min(1,v)));R(x,y+b-q,7,q)};
 const ant=(x,y,q=1)=>{g.strokeStyle=Yl;g.lineWidth=1.2*q;for(const r of [3,5.5])for(const d of [0,Math.PI]){g.beginPath();g.arc(x,y,r*q,d-.8,d+.8);g.stroke()}R(x-.8*q,y-1*q,1.6*q,7*q)};
 const bars=(x,y,n,bw,mh)=>{for(let i=0;i<n;i++){const b=mh*(i+1)/n;R(x+i*(bw+1),y-b,bw,b)}};
 const V=s.v||{A:.5,B:.5};
 if(s.vol){T('Volume Settings',62,6.5,11.5,'center');R(0,12,128,1);const q=['A','B','C','D','M'],X=[2,29,57,83,108];q.forEach((c,i)=>{const x=X[i],w=i==4?19:20;if(i==2)R(x,14,19,20);else box(x,14,w,19);T(c,x+w/2,24,14,'center',i==2?Bk:Yl);vol(x+7,35,17,.47,0)});for(let i=5;i<126;i+=2)R(i,39,1,1);R(0,53,128,1);R(0,54,67,10);T('LABEL C',6,59,10,'left',Bk,60);T('-35dB',97,59,11,'center');return}
 if(s.menu){const m=s.menu;if(m.big){m.big.forEach((r,i)=>T(r,64,24+i*13,12,'center'));return}T(m.t,64,6.5,11.5,'center');m.rows.forEach((r,i)=>{const y=13+i*12.7;if(i==m.i)R(0,y,128,12.7);T(r,m.mid?64:6,y+6.8,11.5,m.mid?'center':'left',i==m.i?Bk:Yl,116)});T(m.f||'',68,13+m.rows.length*12.7+6.6,11.5,'center');return}
 if(s.mode=='party'){vol(2,0,41,V.A,.2);vol(119,0,41,V.B,.2);R(12,0,1,43);R(115,0,1,43);R(12,0,104,1);ant(34,10,1.4);bars(55,21,8,3.4,13);R(12,23,104,1);T('3Hr',21,34,14);box(55,30,47,11);R(102,33,2,5);R(56,31,23,9);for(const [x,b,c] of [[55,24,Bk],[79,23,Yl]]){g.save();g.beginPath();g.rect(x,29,b,13);g.clip();T('50%',78,36,9,'center',c);g.restore()}R(0,43,128,1);T('Role Name',64,54,12,'center');return}
 T('LABEL',5,5.5,9.5);T('A-123',5,15.5,9.5);T('LABEL',69,5.5,9.5);T('B-123',69,15.5,9.5);vol(55,1,19,V.A);vol(120,1,19,V.B);T('CALL',31,32,12,'center');T('CALL',98,32,12,'center');
 R(63,0,1,44);R(0,21,128,1);R(0,43,128,1);if(s.bt){g.beginPath();g.arc(5,49,2.6,0,7);g.strokeStyle=g.fillStyle=Yl;g.lineWidth=1;g.stroke();if(s.bt==2)g.fill()}else ant(8,50,.8);bars(2,63,6,2,8);R(22,44,1,20);R(106,44,1,20);T('Role Name',64.5,54,12,'center',Yl,80);T('3Hr',117,49.5,9,'center');box(109,55,15,7);R(124,57,1.5,3);R(110,56,8,5)}
