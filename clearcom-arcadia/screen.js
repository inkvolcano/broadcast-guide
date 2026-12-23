/* The two touchscreens (480 x 128 dots). i = 0 left, 1 right.
   s.mode 'key'  = intercom view, as pictured on pages 29 (left) and 30 (right) of the user guide
   s.mode 'menu' = s.pic, one of the four menu drawings in the guide (ARF), or null for a screen that no picture shows */
function arcScreen(g,w,h,s,i){
 const Z=w/480,Y=h/128;g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,w,h);g.setTransform(Z,0,0,Y,0,0);
 const F='Barlow,"Segoe UI",Arial,sans-serif',T=(t,x,y,q,o={})=>{g.fillStyle=o.c||'#fff';g.font=(o.w||500)+' '+q+'px '+F;g.textAlign=o.al||'center';g.textBaseline='middle';g.fillText(t,x,y,o.mw||400)},
  B=(x,y,a,b,r,c,st)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+a,y,x+a,y+b,r);g.arcTo(x+a,y+b,x,y+b,r);g.arcTo(x,y+b,x,y,r);g.arcTo(x,y,x+a,y,r);g.closePath();if(c){g.fillStyle=c;g.fill()}if(st){g.strokeStyle=st;g.lineWidth=1.6;g.stroke()}};
 if(s.mode=='menu'){const p=s.pic&&ARF.find(f=>f.id==s.pic);if(!p)return;const cs=p.s[i],sp=i?.512*480:.537*480,un=Math.max(5,...cs.map(c=>c.reduce((a,r)=>a+(r[1]||1),0))),u=128/un,q=Math.min(17,u*.8);
  cs.forEach((c,n)=>{const x=n?sp:0,W=n?480-sp:sp;let y=0;c.forEach(([t,l=1,on])=>{if(on){g.fillStyle='#4472c4';g.fillRect(x,y,W+.5,u*l)}String(t).split('\n').forEach((e,j)=>T(e,x+12,y+u*(j+.5)+.5,q,{al:'left',w:600}));y+=u*l})});return}
 const mic=(x,y,c='#fff')=>{g.strokeStyle=c;g.lineWidth=1.5;B(x-3,y-10,6,12,3,null,c);g.beginPath();g.arc(x,y-1,6.5,0,Math.PI);g.moveTo(x,y+5.5);g.lineTo(x,y+10);g.stroke()},
  bell=(x,y)=>{g.strokeStyle='#111';g.lineWidth=1.5;g.beginPath();g.moveTo(x-7,y+5);g.quadraticCurveTo(x-4,y+2,x-4,y-2);g.arc(x,y-3,4,Math.PI,0);g.quadraticCurveTo(x+4,y+2,x+7,y+5);g.closePath();g.moveTo(x-2,y+8);g.lineTo(x+2,y+8);g.moveTo(x-9,y-2);g.quadraticCurveTo(x-9,y-6,x-7,y-8);g.moveTo(x+9,y-2);g.quadraticCurveTo(x+9,y-6,x+7,y-8);g.stroke()};
 const P=[[{n:'Director',t:'#bd4244',c:'#b9b957'},{n:'Producer',t:'#ee1414',c:'#ffff0c'}],[{n:'Lighting',t:'#ee1414',c:'#ffff0c'},{n:'Sound',t:'#7f7f7f',c:'#b9b957'}]][i];
 P.forEach((p,n)=>{const x=n?329:6,cx=n?289:151,v=s.v[i*2+n];g.fillStyle='#2c2c2c';g.beginPath();g.arc(n?320:155,50,9,0,7);g.fill();
  B(x,6,144,113,4,'#424242');if(i){B(x+34,0,76,14,4,'#fff');T('CHANNEL',x+72,7.5,10,{c:'#111'})}
  T(p.n,x+72,i?29:27,17);B(x+10,42,18,15,3,'#42ef80');g.strokeStyle='#0d5a2c';g.lineWidth=1.3;g.beginPath();g.moveTo(x+14,47.5);g.lineTo(x+17,47.5);g.lineTo(x+20,45);g.lineTo(x+20,54);g.lineTo(x+17,51.5);g.lineTo(x+14,51.5);g.closePath();g.moveTo(x+23,46.5);g.quadraticCurveTo(x+25.5,49.5,x+23,52.5);g.stroke();
  g.fillStyle='#8c8c8c';g.fillRect(x+33,42,100,15);g.fillStyle='#42ef80';g.fillRect(x+33,42,100*v,15);
  B(x+10,68,124,41,8,p.t,'rgba(255,255,255,.18)');mic(x+72,88);
  B(cx,68,40,43,5,p.c);g.beginPath();const e=n?cx+39:cx+1,d=n?7:-7;g.moveTo(e,82);g.lineTo(e+d,89.5);g.lineTo(e,97);g.fill();bell(cx+20,88)});
 if(!i){B(206,49,68,49,9,'#5b5b5b','#777');g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(240,73.5,14,0,7);g.stroke();for(const y of [-5,0,5]){g.beginPath();g.moveTo(233,73.5+y);g.lineTo(247,73.5+y);g.stroke()}}
 else{B(200,32,79,61,9,'#fd0505','rgba(255,255,255,.25)');T('Grip',239.5,63,19,{w:600});B(200,97,79,17,8.5,'#4c4c4c');T('CLEAR',239.5,106,11,{w:600});if(s.reg){B(160,-6,160,28,6,'#4aa0ff');T('Beltpack [ID] is now registered',240,11,11.5,{c:'#06121f',w:600,mw:154})}}
}
