/* Draws the screen of the VF-HP900G. The menu follows the picture on page 23 of B5A-3500-20. The scene behind it is an example, drawn for this guide. */
{
const F='"Barlow",Arial,sans-serif';let pic;
const scene=()=>{if(pic)return pic;const c=pic=document.createElement('canvas'),W=c.width=1600,H=c.height=900,g=c.getContext('2d');let s=g.createLinearGradient(0,0,0,H);s.addColorStop(0,'#27404f');s.addColorStop(1,'#52707c');g.fillStyle=s;g.fillRect(0,0,W,H);
 g.fillStyle='#d9e4e2';g.fillRect(930,130,480,290);[['#d98b3a',150],['#4f9d69',200],['#b5452f',110],['#e8c94f',230]].forEach(([q,h],i)=>{g.fillStyle=q;g.fillRect(975+i*105,400-h,75,h)});
 g.fillStyle='#8a2f3a';g.beginPath();g.moveTo(330,760);g.quadraticCurveTo(330,500,560,500);g.quadraticCurveTo(790,500,790,760);g.fill();g.fillStyle='#d8a884';g.beginPath();g.ellipse(560,350,95,120,0,0,7);g.fill();g.fillRect(520,440,80,80);g.fillStyle='#3a2a22';g.beginPath();g.ellipse(560,275,108,70,0,Math.PI,7);g.fill();
 g.fillStyle='#9c7a55';g.fillRect(0,740,W,40);g.fillStyle='#6d5138';g.fillRect(0,780,W,120);g.fillStyle='#fafcfb';g.fillRect(860,700,130,40);return c};
const bars=(g,x,y,w,h,a)=>{const n=Math.round(255*a);[[n,n,n],[n,n,0],[0,n,n],[0,n,0],[n,0,n],[n,0,0],[0,0,n],[0,0,0]].forEach((c,i)=>{g.fillStyle=`rgb(${c})`;g.fillRect(x+w*i/8,y,w/8+1,h)})};
const AR={'16:9':16/9,'1.85:1':1.85,'2.35:1':2.35,'4:3':4/3,'3:2':1.5},COL={White:'#fff',Black:'#000',Red:'#f02a2a',Green:'#23d24a',Blue:'#2e55ff'};
const fit=(r,W=1600,H=1000)=>{const w=Math.min(W,H*r);return [w,w/r]};
const icon=(g,n,x,y,on)=>{g.save();g.translate(x,y);g.lineWidth=4;g.strokeStyle=on?'#fff':'#4a4a4a';g.fillStyle=on?'#fff':'#4a4a4a';g.lineJoin='round';if(on){g.save();g.shadowColor='#fff';g.shadowBlur=6;g.strokeRect(-40,-40,80,80);g.restore()}else g.strokeRect(-40,-40,80,80);
 if(n==0){g.strokeRect(-16,-27,44,40);g.fillRect(-27,-16,44,42);g.fillStyle=on?'#8e8e8e':'#b5b5b5';g.beginPath();g.moveTo(-22,20);g.lineTo(-8,2);g.lineTo(0,10);g.lineTo(6,4);g.lineTo(13,20);g.fill()}
 else if(n==1){g.beginPath();for(const [a,b] of [[-1,-1],[1,-1],[1,1],[-1,1]]){g.moveTo(a*28,b*14);g.lineTo(a*28,b*28);g.lineTo(a*14,b*28)}g.moveTo(-19,0);g.lineTo(19,0);g.moveTo(0,-19);g.lineTo(0,19);g.stroke()}
 else if(n==2){g.strokeRect(-28,-24,46,36);g.beginPath();g.moveTo(26,-10);g.lineTo(26,22);g.lineTo(-6,22);g.stroke();g.font=`700 24px ${F}`;g.textAlign='center';g.textBaseline='middle';g.fillText('FN',-5,-5)}
 else if(n==3){g.beginPath();[[-32,8],[-24,-4],[-18,10],[-10,-18],[-4,14],[4,-14],[10,24],[16,-26],[24,10],[32,2]].forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.stroke()}
 else if(n==4){g.fillRect(-26,-12,12,24);g.beginPath();g.moveTo(-14,-12);g.lineTo(2,-26);g.lineTo(2,26);g.lineTo(-14,12);g.fill();g.lineWidth=3;g.beginPath();for(const a of [-.5,-.15,.15,.5]){g.moveTo(9,a*30);g.lineTo(28,a*56)}g.stroke()}
 else for(const [a,b,r] of [[-7,-7,13],[17,17,7]]){g.lineWidth=r*.55;for(let i=0;i<8;i++){const t=i*Math.PI/4;g.beginPath();g.moveTo(a+Math.cos(t)*r*.8,b+Math.sin(t)*r*.8);g.lineTo(a+Math.cos(t)*r*1.4,b+Math.sin(t)*r*1.4);g.stroke()}g.beginPath();g.arc(a,b,r*.75,0,7);g.stroke()}
 g.restore()};
function drawScreen(g,cw,ch,v){g.save();g.setTransform(cw/1600,0,0,ch/1000,0,0);g.fillStyle='#050607';g.fillRect(0,0,1600,1000);if(!v||v.off||!v.src){g.restore();return}
 const full=v.scan=='Aspect'&&v.aspect=='Full',[w,h]=full?[1600,1000]:fit(v.scan=='Aspect'?AR[v.aspect]:16/9),x=(1600-w)/2,y=(1000-h)/2;
 g.save();g.beginPath();g.rect(x,y,w,h);g.clip();const f=v.field;
 g.filter=`brightness(${v.bl}) contrast(${v.con}) saturate(${f=='Mono'?0:v.sat}) hue-rotate(${v.hue}deg)`;
 g.translate(800,500);g.scale(/H/.test(v.flip)?-1:1,/V/.test(v.flip)?-1:1);
 if(v.scan=='Zoom'){const q=v.zoom;g.translate(-v.px*w*(q-1)/2,-v.py*h*(q-1)/2);g.scale(q,q)}
 if(v.bar)bars(g,-w/2,-h/2,w,h,v.bar);else g.drawImage(scene(),-w/2,-h/2,w,h);
 g.restore();
 if(v.bri){g.fillStyle=v.bri>0?`rgba(255,255,255,${v.bri*.3})`:`rgba(0,0,0,${-v.bri*.6})`;g.fillRect(x,y,w,h)}
 if(/Red|Green|Blue/.test(f)){g.save();g.globalCompositeOperation='multiply';g.fillStyle={Red:'#f00',Green:'#0f0',Blue:'#00f'}[f];g.fillRect(x,y,w,h);g.restore()}
 g.strokeStyle=COL[v.mc];g.lineWidth=v.th*1.5;
 let mw=w,mh=h;if(v.ma!='Off'){const [a,b]=fit(AR[v.ma],w,h);mw=a;mh=b;if(v.mat!='Off'){g.fillStyle=`rgba(0,0,0,${v.mat/7*.95})`;g.beginPath();g.rect(x,y,w,h);g.rect(800-a/2,500-b/2,a,b);g.fill('evenodd')}if(a<w-1){for(const s of [-1,1]){g.beginPath();g.moveTo(800+s*a/2,y);g.lineTo(800+s*a/2,y+h);g.stroke()}}else if(b<h-1)for(const s of [-1,1]){g.beginPath();g.moveTo(x,500+s*b/2);g.lineTo(x+w,500+s*b/2);g.stroke()}}
 if(v.sm!='Off'){const q=parseInt(v.sm)/100;g.strokeRect(800-mw*q/2,500-mh*q/2,mw*q,mh*q)}
 const m=v.menu;if(m){const S=1.02,X=90,Y=170;g.translate(X,Y);g.scale(S,S);g.textBaseline='middle';
  g.fillStyle='#0a0a0a';g.fillRect(0,0,800,670);g.fillStyle='#b9b9b9';g.fillRect(5,84,790,581);g.fillStyle='#fff';g.font=`700 48px ${F}`;g.fillText(m.title,28,47);
  g.strokeStyle='#333';g.lineWidth=2;g.beginPath();g.moveTo(148,86);g.lineTo(148,664);g.moveTo(148,608);g.lineTo(795,608);g.stroke();
  for(let i=0;i<6;i++)icon(g,i,75,134+i*96,i==m.tab);
  m.rows.forEach((r,i)=>{const q=115+i*61.5;if(r.cur){g.fillStyle=m.edit?'#5a5a5a':'#e9e9e9';g.fillRect(154,q-28,636,56)}g.fillStyle=r.cur&&m.edit?'#fff':'#141414';g.font=`500 34px ${F}`;g.textAlign='left';g.fillText(r.n,166,q);g.textAlign='right';g.fillText(r.v,776,q)});
  if(m.more){g.fillStyle='#141414';for(const [a,d] of [[722,1],[750,-1]]){g.beginPath();g.moveTo(a-13,586-9*d);g.lineTo(a+13,586-9*d);g.lineTo(a,586+9*d);g.fill()}}
  g.fillStyle='#141414';g.font=`500 32px ${F}`;g.textAlign='left';g.fillText(m.st[0],168,638);g.fillText(m.st[1],244,638);g.textAlign='right';g.fillText(m.st[2],776,638)}
 g.restore()}
globalThis.drawScreen=drawScreen}
