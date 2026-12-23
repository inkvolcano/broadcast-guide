/* The menu on the small display at the front of the Ultra 60. Screens, texts and values: the pictures on pages 28 and 29 of the User Manual (v12.20);
   the start screen: Ross's product photo. Used by the 3D display (model.js) and by the working copy (menu.js). */
const U6F=(()=>{
const start=()=>({s:'home',i:0,d:0,ip:'192168000123',t:''});
/* buttons per screen: [text, x, y, w, h, green] in a picture of 194 x 147 units; the start screen has the shape of the photo */
const B2=(a,b)=>[[a,11,119,85,18],[b,102,119,83,18]],BT={home:[['System',3,53,93,40],['Updates\nand Logs',98,53,93,40],['Network',3,99,93,43,1],['Hardware',98,99,93,43,1]],net:B2('Edit','Done'),conf:B2('Cancel','Confirm'),hw:[['Done',11,119,174,18]],sys:B2('Shutdown','Done'),shut:B2('Cancel','Confirm'),upg:[['Upgrade\nfrom USB',11,70,84,45],['Copy Logs\nto USB',102,70,83,45],['Done',11,120,174,18]],cupg:B2('Cancel','Confirm'),edit:[]};
/* which button is marked when a screen opens: as in the pictures */
const S0={upg:2},NAME={home:'Start screen',net:'Network',edit:'Edit Network',conf:'Confirm',hw:'Hardware',sys:'System',shut:'Confirm Shutdown?',upg:'Upgrade & Logs',cupg:'Confirm Upgrade?'},PAGE={home:28,net:28,edit:28,conf:28,hw:28,sys:28,shut:29,upg:29,cupg:29};
const addr=S=>S.ip.match(/.../g).map(Number).join('.');
const go=(S,s,t='')=>{S.s=s;S.i=S0[s]||0;S.d=0;S.t=t;return S};
function step(S,k){const n=BT[S.s].length;S.t='';
 if(S.s=='edit'){if(k=='left')S.d=Math.max(0,S.d-1);if(k=='right')S.d=Math.min(11,S.d+1);
  if(k=='up'||k=='down'){const v=(+S.ip[S.d]+(k=='up'?1:9))%10;S.ip=S.ip.slice(0,S.d)+v+S.ip.slice(S.d+1)}
  if(k=='press')go(S,'conf','The frame first asks for the subnet mask and the gateway in the same way. The manual has no picture of those two screens, so this copy goes straight on.');return S}
 if(k=='left')S.i=(S.i+n-1)%n;if(k=='right')S.i=(S.i+1)%n;
 if(k=='press'){const b=S.s+S.i,M='The manual does not show what comes next, so this copy goes back to the start screen.';
  ({home0:()=>go(S,'sys'),home1:()=>go(S,'upg'),home2:()=>go(S,'net'),home3:()=>go(S,'hw'),net0:()=>go(S,'edit'),net1:()=>go(S,'home'),conf0:()=>{S.ip='192168000123';go(S,'net')},conf1:()=>go(S,'home','The frame now uses the new address. '+M),hw0:()=>go(S,'home'),sys0:()=>go(S,'shut'),sys1:()=>go(S,'home'),shut0:()=>go(S,'sys'),shut1:()=>go(S,'home','The switcher stops its software safely. Wait 20 seconds before you take off the front and switch the power off. '+M),
   upg0:()=>go(S,'cupg'),upg1:()=>go(S,'upg','The logs are now in the folder switcher on the USB drive.'),upg2:()=>go(S,'home'),cupg0:()=>go(S,'upg'),cupg1:()=>go(S,'home','The switcher starts the update from the USB drive. The light on the front changes and the display shows the progress. '+M)})[b]?.()}
 return S}
function draw(c,W,H,S){S=S||start();const k=W/194,y0=0,V=H/k/147;c.setTransform(1,0,0,1,0,0);c.fillStyle='#000';c.fillRect(0,0,W,H);c.scale(k,k*V);
 const F=(s,w=700)=>c.font=`${w} ${s}px "Noto Sans","Open Sans",Arial,sans-serif`,T=(t,x,y,s,a='left',col='#fff',w)=>{F(s,w);c.fillStyle=col;c.textAlign=a;c.textBaseline='middle';c.fillText(t,x,y)};
 const ok=(x,y,r)=>{c.fillStyle='#9fd41e';c.beginPath();c.arc(x,y,r,0,7);c.fill();c.strokeStyle='#17330a';c.lineWidth=r*.36;c.beginPath();c.moveTo(x-r*.5,y);c.lineTo(x-r*.1,y+r*.42);c.lineTo(x+r*.52,y-r*.4);c.stroke()};
 const box=(x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
 if(S.s=='home'){c.fillStyle='#24112c';c.fillRect(0,2,194,47);c.fillStyle='#8b4fc0';c.fillRect(0,3,194,2);T(addr(S),190,18,10.5,'right');T('Ultra60-12',190,34,16,'right')}
 else{c.fillStyle='#7a1fa0';c.fillRect(0,0,194,17);T(S.s=='shut'||S.s=='cupg'?'Confirm':NAME[S.s],4,9,10.5)}
 const L=(l,x,y,g)=>l.forEach(([a,b,o],i)=>{T(a,x-3,y+i*g,11.6,'right');if(o){ok(x+7,y+i*g,4.6);T(b,x+12,y+i*g,11.6)}else T(b,x+2,y+i*g,11.6)});
 if(S.s=='net')L([['MAC Addr:','00:00:00:00:00:00'],['IP Addr:',addr(S)],['Subnet:','255:255:255:0'],['Gateway:','0.0.0.0'],['Link:','Good',1]],72,27,20);
 if(S.s=='conf')L([['IP Addr:',addr(S)],['Subnet:','255:255:255:0'],['Gateway:','0.0.0.0']],72,43,20);
 if(S.s=='hw')L([['PSU 1:','Detected, OK',1],['PSU 2:','Detected, OK',1],['I/O 1:','Detected, OK',1],['I/O 2:','Detected, OK',1],['Ref:','Internal',1],['Fans','All Working',1]],72,27,16.6);
 if(S.s=='sys')L([['Serial:','000000'],['SW Ver:','8.0.0.12345'],['OS Ver:','22.04-26-cd4727e'],['Vid Mode:','1080p/59.94'],['Apps:','Running',1]],72,27,20);
 if(S.s=='upg')T('SW Ver: 8.0.0.12345',24,62,11.6);
 if(S.s=='shut'||S.s=='cupg'){T('Confirm',97,49,19,'center');T(S.s=='shut'?'Shutdown?':'Upgrade?',97,72,19,'center')}
 if(S.s=='edit'){T('New IP Address:',97,32,12,'center');const t=S.ip.match(/.../g).join('.');F(20);const w=c.measureText(t).width,x=97-w/2;T(t,x,63,20);const j=S.d+Math.floor(S.d/3),a=x+c.measureText(t.slice(0,j)).width,m=a+c.measureText(t[j]).width/2;c.fillStyle='#2bb1ea';for(const s of [-1,1]){c.beginPath();c.moveTo(m-5.5,63+s*13);c.lineTo(m+5.5,63+s*13);c.lineTo(m,63+s*20);c.fill()}T('Press to accept',97,92,10,'center')}
 BT[S.s].forEach(([t,x,y,w,h,g],i)=>{const on=i==S.i;if(g){c.fillStyle='#1b3505';c.fillRect(x,y,w,h)}box(x,y,w,h,g||S.s=='home'?1:3);c.strokeStyle=on?'#3fb8ee':g?'#7fc31c':S.s=='home'?'#4a4d52':'#c9ccd0';c.lineWidth=on?2.2:1.2;c.stroke();const l=t.split('\n');if(g){ok(x+w/2,y+13,6);T(t,x+w/2,y+31,11.5,'center')}else l.forEach((q,j)=>T(q,x+w/2,y+h/2+(j-(l.length-1)/2)*14,12,'center'))});
 c.setTransform(1,0,0,1,0,0)}
return {start,step,draw,go,BT,NAME,PAGE}})();
