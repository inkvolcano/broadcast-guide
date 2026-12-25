/* One mix effects block of the first ATEM switchers, used by the software copy and by the Broadcast Panel copy.
   Rules from the ATEM Operation Manual of November 2013, pp. 30-33, 48-50, 62-79, 92-95. No drawing of buttons here. */
window.ATEM_N={blk:'Black',bars:'Color Bars',c1:'Color 1',c2:'Color 2',m1:'Media Player 1',m1k:'Media Player 1 Key',m2:'Media Player 2',m2k:'Media Player 2 Key',ss:'SuperSource',pgm:'Program',pvw:'Preview',cf1:'Clean Feed 1',cf2:'Clean Feed 2'};
window.ATEM_NAME=s=>ATEM_N[s]||'Camera '+s.slice(2);
window.ATEM_R=f=>Math.floor(f/30)+':'+String(Math.round(f%30)).padStart(2,'0');/* 1080i59.94 counts 30 frames a second */
window.ATEMCORE=(o={})=>{
 const S={pgm:'in1',pvw:'in2',style:'mix',next:{b:1,k:[0,0,0,0]},air:[0,0,0,0],tie:[0,0],dsk:[0,0],dt:[0,0],prev:0,t:0,run:0,home:0,ftb:0,ft:0,rate:{mix:30,dip:30,wipe:30,dve:30,sting:30},dr:[30,30],fr:30,dip:'c1',pat:0,rev:0,flip:0,px:0,py:0,...o},M={S};
 const swap=()=>{if(S.next.b)[S.pgm,S.pvw]=[S.pvw,S.pgm];S.next.k.forEach((k,i)=>{if(k)S.air[i]^=1});S.tie.forEach((k,i)=>{if(k)S.dsk[i]^=1});if(S.flip)S.rev^=1;S.t=0;S.run=0};
 M.cut=()=>{if(S.prev)return'prev';swap();return 1};
 M.auto=()=>{if(S.run||S.t)return 0;S.run=1;return 1};
 /* physical place of the bar, 0 or 1 at the ends */
 M.bar=p=>{if(S.style=='sting'&&!S.prev)return'sting';if(S.run)return 0;S.t=Math.abs(p-S.home);if(S.prev){if(S.t<.01){S.prev=0;S.t=0;return'prevoff'}return 1}if(S.t>.99){S.home=p>.5?1:0;swap();return'done'}return 1};
 M.pos=()=>S.home?1-S.t:S.t;
 M.preview=()=>{S.prev^=1;S.t=0;return S.prev};
 M.dskAuto=i=>{if(!S.dt[i])S.dt[i]=.001};
 M.fade=()=>{if(!S.ft)S.ft=.001};
 /* n frames later. returns true while something moves */
 M.tick=n=>{let m=0;if(S.run){S.t+=n/S.rate[S.style];m=1;if(S.t>=1){if(S.prev){S.t=0;S.run=0}else{swap()}}}S.dt.forEach((d,i)=>{if(d){S.dt[i]+=n/S.dr[i];m=1;if(S.dt[i]>=1){S.dt[i]=0;S.dsk[i]^=1}}});if(S.ft){S.ft+=n/S.fr;m=1;if(S.ft>=1){S.ft=0;S.ftb^=1}}return m};
 M.left=()=>S.t?Math.max(0,Math.ceil(S.rate[S.style]*(1-S.t))):S.rate[S.style];
 M.busy=()=>S.run||S.ft||S.dt.some(Boolean);
 M.live=()=>S.t>0&&!S.prev;/* both buses are on air */
 return M};
/* stand-in pictures: a plain color with the name of the source */
{const HU={in1:205,in2:28,in3:140,in4:285,in5:50,in6:0,in7:180,in8:325,in9:95,in10:240};
const card=(c,s,x,y,w,h)=>{const n=ATEM_NAME(s);if(s=='bars'){['#c0c0c0','#c0c000','#00c0c0','#00c000','#c000c0','#c00000','#0000c0'].forEach((q,i)=>{c.fillStyle=q;c.fillRect(x+i*w/7,y,w/7+1,h)});return}
 const u=HU[s]??(s.startsWith('in')?+s.slice(2)*47%360:0);c.fillStyle=s=='blk'?'#000':s=='c1'?'#d6b21c':s=='c2'?'#1c62d6':s.startsWith('m')?(s.endsWith('k')?'#777':'#3b4b52'):s=='ss'?'#3a3150':`hsl(${u} 48% 34%)`;c.fillRect(x,y,w,h);if(s=='blk')return;
 c.fillStyle='#fff';c.textAlign='center';c.textBaseline='middle';c.font=`600 ${h*.17}px "Barlow Semi Condensed",sans-serif`;c.fillText(n,x+w/2,y+h/2)};
/* ox, oy: how far the middle of a box, diamond or circle has moved, as part of the picture */
const clip=(c,p,t,x,y,w,h,ox=0,oy=0)=>{if(p>4&&p<8&&(ox||oy)){x+=ox*w;y+=oy*h;t*=1+2*Math.max(Math.abs(ox),Math.abs(oy))}const B=(a,b,q,r)=>c.rect(x+a*w,y+b*h,q*w,r*h);c.beginPath();if(p==0)B(1-t,0,t,1);else if(p==1)B(0,1-t,1,t);else if(p==2){B(0,0,t/2,1);B(1-t/2,0,t/2,1)}else if(p==3){B(0,0,1,t/2);B(0,1-t/2,1,t/2)}else if(p==4)for(const a of [0,1-t/2])for(const b of [0,1-t/2])B(a,b,t/2,t/2);else if(p==5)B(.5-t/2,.5-t/2,t,t);else if(p==6){const X=x+w/2,Y=y+h/2;c.moveTo(X,Y-h*t);c.lineTo(X+w*t,Y);c.lineTo(X,Y+h*t);c.lineTo(X-w*t,Y);c.closePath()}else if(p==7)c.arc(x+w/2,y+h/2,Math.hypot(w,h)/2*t,0,7);else if(p<12)B([0,1-t,1-t,0][p-8],[0,0,1-t,1-t][p-8],t,t);else if(p<16){const [a,b]=[[.5-t/2,0],[1-t,.5-t/2],[.5-t/2,1-t],[0,.5-t/2]][p-12];B(a,b,t,t)}else if(p==16){c.moveTo(x,y);c.lineTo(x+2*w*t,y);c.lineTo(x,y+2*h*t);c.closePath()}else{c.moveTo(x+w,y);c.lineTo(x+w-2*w*t,y);c.lineTo(x+w,y+2*h*t);c.closePath()}c.clip()};
const labels=(c,l,x,y,w,h)=>{l.forEach(([n,a],i)=>{c.save();c.globalAlpha=a;const W=w*.22,H=h*.14,X=x+w*.05+(i%4)*W*1.04,Y=y+h*(i<4?.8:.06);c.fillStyle=i<4?'#fff':'#ffe24a';c.fillRect(X,Y,W,H);c.fillStyle='#111';c.font=`700 ${H*.72}px "Barlow Semi Condensed",sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText(n,X+W/2,Y+H*.54);c.restore()})};
/* composite: out = 'pgm' or 'pvw' */
window.ATEM_PIX=(c,M,out,x,y,w,h)=>{const S=M.S,pv=out=='pvw',show=!pv||S.prev,t=show&&(S.prev?pv:1)?S.t:0,A=pv&&!S.prev?(S.next.b?S.pvw:S.pgm):S.pgm,B=S.pvw,k=i=>{const on=S.air[i],nx=S.next.k[i];if(pv&&!S.prev)return on^nx?1:0;return nx?(on?1-t:t):on},d=i=>{const on=S.dsk[i],ti=S.tie[i];if(S.dt[i]&&!pv)return on?1-S.dt[i]:S.dt[i];if(pv&&!S.prev)return on^ti?1:0;if(pv)return on;return ti?(on?1-t:t):on};
 c.save();c.beginPath();c.rect(x,y,w,h);c.clip();
 if(t&&S.next.b){const s=S.style;if(s=='dip'){card(c,t<.5?A:B,x,y,w,h);c.globalAlpha=1-Math.abs(t-.5)*2;card(c,S.dip,x,y,w,h);c.globalAlpha=1}else if(s=='wipe'){const r=S.rev;card(c,r?B:A,x,y,w,h);c.save();clip(c,S.pat,r?1-t:t,x,y,w,h,S.px,S.py);card(c,r?A:B,x,y,w,h);c.restore()}else if(s=='dve'){card(c,A,x,y,w,h);card(c,B,x+w*(1-t),y,w,h)}else{card(c,A,x,y,w,h);c.globalAlpha=t;card(c,B,x,y,w,h);c.globalAlpha=1}}else card(c,A,x,y,w,h);
 labels(c,[...[0,1,2,3].map(i=>['KEY '+(i+1),k(i)]),...[0,1].map(i=>['DSK '+(i+1),d(i)])].map(q=>[q[0],+q[1]]),x,y,w,h);
 if(!pv){const f=S.ft?(S.ftb?1-S.ft:S.ft):S.ftb;if(f){c.globalAlpha=f;c.fillStyle='#000';c.fillRect(x,y,w,h)}}c.restore()};
/* Multi View: preview left, program right, eight sources below (manual pp. 11 and 43) */
window.ATEM_MV=(cv,M,src,opt={})=>{const W=1280,H=720,c=cv.getContext('2d');if(cv.width!=W){cv.width=W;cv.height=H}c.fillStyle='#000';c.fillRect(0,0,W,H);const S=M.S,up=opt.up?360:0,cell=(x,y,w,h,col,l)=>{c.strokeStyle=col;c.lineWidth=5;c.strokeRect(x+2.5,y+2.5,w-5,h-5);c.font='600 22px "Barlow Semi Condensed",sans-serif';c.textAlign='center';c.textBaseline='middle';const q=c.measureText(l).width+22;c.fillStyle='rgba(0,0,0,.72)';c.fillRect(x+w/2-q/2,y+h-38,q,29);c.fillStyle='#fff';c.fillText(l,x+w/2,y+h-23)},sw=opt.sw;
 [['pvw',sw?640:0],['pgm',sw?0:640]].forEach(([o,x])=>{ATEM_PIX(c,M,o,x,up,640,360);cell(x,up,640,360,'#fff',o=='pgm'?'Program':'Preview')});
 const L=M.live();src.slice(0,8).forEach((s,i)=>{const x=i%4*320,y=(up?0:360)+(i>>2)*180;card(c,s,x,y,320,180);cell(x,y,320,180,s==S.pgm||(L&&s==S.pvw)?'#ff2a20':s==S.pvw?'#25d63c':'#fff',ATEM_NAME(s))})}}
