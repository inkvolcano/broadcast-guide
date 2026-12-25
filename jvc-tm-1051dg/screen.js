/* Draws the monitor's screen. The menus follow the figures on pages 9 to 13 (TM-1011G) and 10 to 16 (TM-1051DG), the status reading page 5, the level meter page 16.
   v: state from sim.js. The picture itself is an example made for this guide. The tube is 4:3, so a 16:9 picture leaves a black band above and below it. */
{
const F='"Barlow",Arial,sans-serif',pic=document.createElement('canvas');pic.width=800;pic.height=450;let picKey='';
const sceneOf=v=>{const key=[v.mono,v.check,v.sat,v.bri,v.con,v.hue,v.nopic].join();if(key==picKey)return;picKey=key;const g=pic.getContext('2d',{willReadFrequently:true});g.filter='none';
 const s=g.createLinearGradient(0,0,0,290);s.addColorStop(0,'#5f9fc9');s.addColorStop(1,'#dbe9e6');g.fillStyle=s;g.fillRect(0,0,800,290);g.fillStyle='#5f8a55';g.fillRect(0,280,800,170);g.fillStyle='#436b45';g.fillRect(0,350,800,100);
 g.fillStyle='#8c6a4c';g.fillRect(500,175,170,135);g.fillStyle='#b5452f';g.beginPath();g.moveTo(480,175);g.lineTo(585,95);g.lineTo(690,175);g.fill();g.fillStyle='#ece4c4';g.fillRect(530,205,36,36);g.fillRect(604,205,36,36);
 g.fillStyle='#2f4d86';g.beginPath();g.moveTo(205,450);g.lineTo(205,310);g.quadraticCurveTo(205,235,297,235);g.quadraticCurveTo(390,235,390,310);g.lineTo(390,450);g.fill();g.fillStyle='#dcae8b';g.beginPath();g.arc(297,185,48,0,7);g.fill();g.fillStyle='#f4f4ee';g.fillRect(60,60,70,26);
 const D=g.getImageData(0,0,800,450),d=D.data,c=Math.cos(v.hue||0),n=Math.sin(v.hue||0),sat=v.mono?0:v.sat??1;
 for(let i=0;i<d.length;i+=4){let r=d[i],G=d[i+1],b=d[i+2];if(v.check){const q=v.check=='R'?r:v.check=='G'?G:b;d[i]=v.check=='R'?q:0;d[i+1]=v.check=='G'?q:0;d[i+2]=v.check=='B'?q:0;continue}
  const y=.2126*r+.7152*G+.0722*b;let cb=(b-y)/1.8556*sat,cr=(r-y)/1.5748*sat;[cb,cr]=[cb*c-cr*n,cb*n+cr*c];const Y=y*(v.con??1)+(v.bri||0);d[i]=Y+1.5748*cr;d[i+1]=Y-.1873*cb-.4681*cr;d[i+2]=Y+1.8556*cb}
 g.putImageData(D,0,0)};
const LV=[-22,-9,-46,-17,-14,-30,-24,-3];/* bar lengths of the example meter, chosen for this guide */
function box(g,x,y,w,h,s,W,X0,Y0,X1,Y1){const st=/LINE|\+L/.test(s);if(/HALF|BLK/.test(s)){g.fillStyle=/BLK/.test(s)?'#000':'rgba(0,0,0,.5)';g.beginPath();g.rect(X0,Y0,X1-X0,Y1-Y0);g.rect(x,y,w,h);g.fill('evenodd')}if(st){g.strokeStyle=W;g.lineWidth=2;g.strokeRect(x,y,w,h)}}
const H=600;
function drawScreen(g,cw,ch,v){const k=cw/800;g.save();g.setTransform(k,0,0,ch/H,0,0);g.fillStyle='#000';g.fillRect(0,0,800,H);if(v.off){g.fillStyle='#0b0d0e';g.fillRect(0,0,800,H);g.restore();return}
 /* normal scan runs a little past the edge of the tube, under scan shows the whole picture (page 5). The amounts are examples */
 const q=v.under?.92:1.05,a=v.adj||{},w=800*q*(1+(a.hs||0)/200),h=(v.wide?450:600)*q*(1+(a.vs||0)/200),x=400-w/2+(a.hp||0)*1.6,y=H/2-h/2-(a.vp||0)*1.6;
 const T=(s,X,Y,z=24,al='left',c='#fff')=>{g.font=`500 ${z}px ${F}`;g.textAlign=al;g.textBaseline='middle';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.85)';g.lineJoin='round';g.strokeText(s,X,Y);g.fillStyle=c;g.fillText(s,X,Y)};
 if(v.sync){sceneOf(v);g.save();if(a.rot){g.translate(400,H/2);g.rotate(-a.rot/500);g.translate(-400,-H/2)}const [sx,sw]=v.four?[100,600]:[0,800],n=a.par||a.trap?90:1;
  /* parallelogram and trapezoid, drawn in strips */
  for(let i=0;i<n;i++){const t=n>1?(i+.5)/n:.5,f=n>1?1-(a.trap||0)*.004*(1-t):1,d=n>1?(a.par||0)*2.2*(t-.5):0;g.drawImage(pic,sx,i*450/n,sw,450/n,x+w/2-w*f/2+d,y+i*h/n,w*f,h/n+(n>1?.8:0))}
  /* markers, page 14 */
  if(v.marks){let mw=w,mh=h;const M=v.marks;if(!v.four&&M.sel!='OFF'){const [p,r]=M.asp.split(':').map(Number);mw=w*(p/r)/(16/9);box(g,400-mw/2+(x+w/2-400),y,mw,h,M.sel,'#fff',x,y,x+w,y+h)}
   if(M.safe!='OFF'){const s=parseInt(M.safe)/100;g.strokeStyle='#fff';g.lineWidth=2;g.setLineDash([5,6]);g.strokeRect(x+w/2-mw*s/2,y+h/2-mh*s/2,mw*s,mh*s);g.setLineDash([])}}
  g.restore()}
 if(v.meter&&v.sync&&!v.menu&&!v.status){const m=v.meter,len=430,b=18,col=d=>m.white||(d>=m.over?'#e23b3b':d>=m.ref?'#e6c93a':'#38b24a');
  [[m.l,8],[m.r,792-m.r.length*b-8]].forEach(([l,X])=>{const W=l.length*b+8,y0=H-30;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(X-4,y0-len-6,W,len+12);g.globalAlpha=(m.high?1:.65)*(m.half?.5:1);
   l.forEach((c,i)=>{const d=LV[c-1];for(const [p,r] of [[-60,m.ref],[m.ref,m.over],[m.over,0]]){const e=Math.min(r,d);if(e>p){g.fillStyle=col((p+e)/2);g.fillRect(X+i*b+2,y0-(e+60)/60*len,b-5,(e-p)/60*len)}}});g.globalAlpha=1;if(m.white){g.fillStyle='#fff';g.fillRect(X-4,y0-(m.ref+60)/60*len,W,2)}})}
 if(v.status)v.status.forEach((s,i)=>T(s,34,46+i*34,28));
 if(v.msg)T(v.msg,400,H/2,30,'center');
 if(v.menu){const m=v.menu,rh=46;T('<'+m.title+'>',400,60,29,'center');m.rows.forEach((r,i)=>{const Y=152+i*rh;if(i==m.cur)T('▶',72,Y,20);icon(g,r.ic,106,Y);T(r.n,r.ic?122:98,Y,29);if(r.v!=null)T(': '+r.v,m.vx,Y,29)});
  /* the line with the keys at the bottom of every menu figure */
  let X=130;const Y=551;for(const s of m.guide){if(s[0]=='['){const t=s.slice(1),W=t=='MENU'?84:28;g.fillStyle='rgba(0,0,0,.6)';g.fillRect(X,Y-14,W,28);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(X,Y-14,W,28);if(t=='UD'){T('▲',X+14,Y-6,11,'center');T('▼',X+14,Y+7,11,'center')}else T({L:'◀',R:'▶'}[t]||t,X+W/2,Y+1,t=='MENU'?24:15,'center');X+=W+(t=='L'?2:14)}else{T(s,X,Y,24);g.font='500 24px '+F;X+=g.measureText(s).width+8}}}
 /* sub menu: the name, the value and a bar */
 if(v.sub){const u=v.sub,Y=u.up?48:u.bar!=null?505:545;T(u.n,56,Y,29);T(': '+(u.v??''),590,Y,29);if(u.bar!=null){const y1=Y+38;T('-',140,y1,30);T('+',700,y1,30);for(const [X,s] of [[172,'◀'],[636,'▶']]){g.fillStyle='rgba(0,0,0,.6)';g.fillRect(X,y1-13,30,26);g.strokeStyle='#fff';g.lineWidth=2;g.strokeRect(X,y1-13,30,26);T(s,X+15,y1+1,15,'center')}g.fillStyle='#fff';g.strokeStyle='rgba(0,0,0,.7)';g.lineWidth=2;g.strokeRect(222,y1-5,394,10);g.fillRect(222,y1-5,394,10);const p=222+394*u.bar;g.strokeRect(p-5,y1-18,10,36);g.fillRect(p-5,y1-18,10,36)}}
 g.restore()}
/* signs before the sub menu and the reset items */
function icon(g,k,x,y){if(!k)return;g.save();g.translate(x,y);g.strokeStyle=g.fillStyle='#fff';g.lineWidth=2.4;g.beginPath();if(k=='sub'){g.moveTo(-10,2);g.lineTo(9,2);g.stroke();g.beginPath();g.moveTo(-3,-6);g.lineTo(-3,8);g.stroke()}else{g.moveTo(0,-9);g.lineTo(9,8);g.lineTo(-9,8);g.closePath();g.stroke();g.fillRect(-1,-3,2,6)}g.restore()}
window.drawScreen=drawScreen;
}
