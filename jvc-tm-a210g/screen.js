/* Draws the tube of the TM-A monitors. The menus follow the figures of the manuals (LCT1357-002A-H pages 7 to 9 and 11, LCT1422-002A-H 7 to 9 and 11, LCT1024-001C-H 7 to 9 and 11, LCT2141-002A-H 6 to 8 and 10).
   v: state from sim.js. The picture and the colour bars are drawn for this guide. The tube is 4:3. */
{
const F='"Barlow",Arial,sans-serif',pic=document.createElement('canvas');pic.width=640;pic.height=480;let picKey='';
const BARS=['#bfbfbf','#bfbf00','#00bfbf','#00bf00','#bf00bf','#bf0000','#0000bf'];
const picture=v=>{const K=[v.bars,v.mono,v.blue,v.sat,v.hue,v.bri,v.con,v.warm,v.sharp,(v.wb||[]).join('/')].join();if(K==picKey)return;picKey=K;const g=pic.getContext('2d',{willReadFrequently:true});
 if(v.bars)BARS.forEach((c,i)=>{g.fillStyle=c;g.fillRect(Math.round(i*640/7),0,93,480)});
 else{const s=g.createLinearGradient(0,0,0,310);s.addColorStop(0,'#5f9fc9');s.addColorStop(1,'#dbe9e6');g.fillStyle=s;g.fillRect(0,0,640,310);g.fillStyle='#5f8a55';g.fillRect(0,300,640,180);g.fillStyle='#436b45';g.fillRect(0,372,640,108);
  g.fillStyle='#8c6a4c';g.fillRect(400,190,150,140);g.fillStyle='#b5452f';g.beginPath();g.moveTo(382,190);g.lineTo(475,110);g.lineTo(568,190);g.fill();g.fillStyle='#ece4c4';g.fillRect(426,222,34,34);g.fillRect(492,222,34,34);
  g.fillStyle='#2f4d86';g.beginPath();g.moveTo(130,480);g.lineTo(130,330);g.quadraticCurveTo(130,252,222,252);g.quadraticCurveTo(315,252,315,330);g.lineTo(315,480);g.fill();g.fillStyle='#dcae8b';g.beginPath();g.arc(222,200,48,0,7);g.fill()}
 const D=g.getImageData(0,0,640,480),d=D.data,c=Math.cos(v.hue||0),n=Math.sin(v.hue||0),sat=v.mono?0:v.sat??1,[rd,bd,rc,gc,bc]=v.wb||[0,0,0,0,0],kr=(v.warm?1:.93)*(1+rd/100),kb=(v.warm?.9:1)*(1+bd/100);
 for(let i=0;i<d.length;i+=4){const r=d[i],G=d[i+1],b=d[i+2],y=.299*r+.587*G+.114*b;let cb=(b-y)/1.772*sat,cr=(r-y)/1.402*sat;[cb,cr]=[cb*c-cr*n,cb*n+cr*c];const Y=y*(v.con??1)+(v.bri||0);
  const R=Y+1.402*cr,Q=Y-.3441*cb-.7141*cr,B=Y+1.772*cb;if(v.blue){d[i]=d[i+1]=0;d[i+2]=B}else{d[i]=R*kr+rc;d[i+1]=Q+gc;d[i+2]=B*kb+bc}}
 g.putImageData(D,0,0)};
const H=600;
function drawScreen(g,cw,ch,v){g.save();g.setTransform(cw/800,0,0,ch/H,0,0);g.fillStyle=v.off?'#0d1011':'#000';g.fillRect(0,0,800,H);if(v.off){g.restore();return}
 const T=(s,X,Y,z=27,al='left')=>{g.font=`500 ${z}px ${F}`;g.textAlign=al;g.textBaseline='middle';g.lineWidth=5;g.strokeStyle='rgba(0,0,0,.85)';g.lineJoin='round';g.strokeText(s,X,Y);g.fillStyle='#fff';g.fillText(s,X,Y)};
 /* the picture runs a little past the edge of the tube. The amount is an example */
 if(v.sync){picture(v);const w=840,h=(v.wide?450:600)*1.05;g.drawImage(pic,400-w/2+(v.hp||0)*4,H/2-h/2-(v.vp||0)*4,w,h)}
 /* the boxed signs above the buttons. A null leaves a gap, an empty text an empty box */
 const row=(l,x,y)=>{let X=x;for(const s of l){if(s===null){X+=34;continue}const z=s.length>1?15:22,W=s.length>1?48:36;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(X,y-17,W,34);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(X,y-17,W,34);T(s,X+W/2,y+1,z,'center');X+=W}};
 if(v.status)T(v.status,60,64,34);
 if(v.msg)T(v.msg,400,H/2,34,'center');
 const bar=(x,y,w,p,s)=>{g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.8)';g.lineWidth=2;g.strokeRect(x,y-4,w,8);g.fillRect(x,y-4,w,8);const X=x+w*p;g.strokeRect(X-4,y-15,8,30);g.fillRect(X-4,y-15,8,30);if(s){T('-',x-22,y,34,'center');T('+',x+w+24,y,34,'center')}};
 if(v.bar){T(v.bar.n+' : '+v.bar.v,70,H-104,30);bar(400,H-104,300,v.bar.p)}
 if(v.menu){const m=v.menu,rh=37;if(m.title)T('<'+m.title+'>',400,72,29,'center');m.rows.forEach((r,i)=>{const Y=122+i*rh;if(i==m.cur)T('▶',118,Y,22);T(r.n,146,Y,28);if(r.v!=null)T(':  '+r.v,510,Y,28)});row(m.row,v.menu.mid?270:150,H-(v.menu.mid?118:62))}
 /* no manual pictures the white balance screens, so they are a plain list in another style */
 if(v.wbal){const w=v.wbal;g.fillStyle='#eef2f1';g.fillRect(90,120,620,80+w.rows.length*44);const t=(s,x,y,z,b)=>{g.font=`${b?700:500} ${z}px ${F}`;g.textAlign='left';g.textBaseline='middle';g.fillStyle='#17191a';g.fillText(s,x,y)};t(w.title+' (not pictured in the manual)',116,152,24,1);w.rows.forEach((r,i)=>{const y=204+i*44;if(i==w.cur){g.fillStyle='#bfe3e2';g.fillRect(100,y-21,600,42)}t(r.n,116,y,26,i==w.cur);t(r.v,480,y,26,i==w.cur)})}
 if(v.ask){T('<SET-UP MENU> RESET',400,190,31,'center');T('Are you sure ?',400,260,29,'center');T('"Yes" then <'+v.ask[0]+'>',400,320,29,'center');T('"No" then '+v.ask[1],400,364,29,'center')}
 g.restore()}
window.drawScreen=drawScreen;
}
