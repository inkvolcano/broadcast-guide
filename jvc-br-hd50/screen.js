/* The monitor picture of the BR-HD50: status text, menus and messages. Positions follow the figures of LLT0088-001C, printed pages 21 to 29, 56 and 66.
   The picture behind the text is our own drawing. s: state from sim.js */
function drawScreen(g,W,H,s){
 const w=640,h=480,P=22,F='"Barlow Semi Condensed",Barlow,Arial,sans-serif';g.setTransform(W/w,0,0,H/h,0,0);
 const T=(t,x,y,a='left',z=28,o=1)=>{g.font=`600 ${z}px ${F}`;g.textAlign=a;g.textBaseline='middle';if(o){g.lineWidth=5;g.lineJoin='round';g.strokeStyle='rgba(0,0,0,.7)';g.strokeText(t,x,y)}g.fillStyle='#fff';g.fillText(t,x,y)};
 const G=(t,x,y,p=P)=>[...String(t)].forEach((c,i)=>c!=' '&&T(c,x+(i+.5)*p,y,'center')),R=(t,y)=>G(t,612-t.length*17.5,y,17.5),L=(t,y)=>G(t,30,y,17.5),C=(t,y)=>G(t,320-t.length*8.75,y,17.5);
 g.fillStyle='#07090b';g.fillRect(0,0,w,h);if(s.off)return;
 if(s.pic=='bars')['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*w/7,0,w/7+1,h)});
 else if(s.pic){const wide=s.pic=='wide',m=wide?s.down:'';g.save();if(m=='LETTER'){g.beginPath();g.rect(0,60,w,360);g.clip();g.translate(0,60);g.scale(.8,.8)}else if(m=='SQUEEZE')g.scale(.8,480/450);else if(m=='SIDE CUT'){g.translate(-107,0);g.scale(480/450,480/450)}else{g.translate(-40,0);g.scale(480/450,480/450)}scene(g,s.t||0);g.restore();if(s.srch){g.fillStyle='rgba(230,235,240,.55)';for(let i=0;i<3;i++)g.fillRect(0,(90+i*150+s.t*230)%480,w,7)}}
 if(s.menu){const m=s.menu;g.fillStyle=s.pic?'rgba(0,0,0,.62)':'rgba(0,0,0,0)';g.fillRect(0,0,w,h);const t='–––'+m.title+'–––';G(t,320-t.length*P/2,39);
  m.rows.forEach((r,i)=>{const y=85+i*33.5;if(r.cur){g.strokeStyle='#fff';g.lineWidth=2.6;g.beginPath();g.moveTo(12,y-9);g.lineTo(28,y);g.lineTo(12,y+9);g.closePath();g.stroke()}
   G(r.t,32,y,r.t.length*P>(m.vx||30)*P-4&&r.v!=null?(m.vx*P-6)/r.t.length:P);if(r.v!=null){const x=32+m.vx*P;if(r.dig)r.dig.forEach(([q,on],j)=>{const n=r.dig.slice(0,j).reduce((a,b)=>a+b[0].length,0);if(!(on&&s.bl))G(q,x+n*P,y)});else if(!(r.ed&&s.bl)){const k=Math.min(P,(632-x)/r.v.length);G(r.v,x,y,k)}}});return}
 const Y=[42,414,446];
 for(const [t,pos] of s.txt||[]){if(pos=='ul')L(t,Y[0]);if(pos=='ur')R(t,Y[0]);if(pos=='l1')L(t,Y[1]);if(pos=='l2')L(t,Y[2]);if(pos=='r1')R(t,Y[1]);if(pos=='r2')R(t,Y[2]);if(pos=='c')C(t,240)}
 if(s.sp){const x=612-s.sp.length*17.5-52;g.strokeStyle='#fff';g.lineWidth=2.5;g.strokeRect(x,24,42,35);T('SP',x+21,43,'center',28,0)}
 if(s.a)C(s.a,170);if(s.b)C(s.b,204);
 function scene(g,t){const w=800,h=450,q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#7fb3c9');q.addColorStop(.62,'#dfe9e4');q.addColorStop(.63,'#6c8a6a');q.addColorStop(1,'#3f5a45');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#8a6f57';g.fillRect(500,170,170,140);g.fillStyle='#b5483c';g.beginPath();g.moveTo(480,175);g.lineTo(585,95);g.lineTo(690,175);g.fill();g.fillStyle='#e9e2c8';g.fillRect(530,205,36,40);g.fillRect(605,205,36,40);
  const cx=300+Math.sin(t*6.283)*70;g.fillStyle='#e6b48e';g.beginPath();g.arc(cx,190,48,0,7);g.fill();g.fillStyle='#2d4a78';g.beginPath();g.ellipse(cx,345,92,112,0,Math.PI,0);g.fill();g.fillRect(cx-92,343,184,110)}
}
