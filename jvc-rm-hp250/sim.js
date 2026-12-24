/* Working copy of the RM-HP250 front panel: the LCD enlarged on top, the panel in strips below. */
{
const $=i=>document.getElementById(i),PDF='https://manuals.jvckenwood.com/download/files/LST0610-001A.pdf#page=',esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const de=/m=de/.test(location.hash);let s=hpStart(de),tip=null,sel='',tm=0,cuts=[],bg=null;
const CW=[[-206,-14.9],[-14.9,206]],CN=[[-206,-124.7],[-125.5,-14.9],[-14.9,105.9],[106,206]],PX=8;
const mk=()=>{bg=document.createElement('canvas');bg.width=483*PX;bg.height=44*PX;const g=bg.getContext('2d');g.scale(PX,PX);g.fillStyle='#17191b';g.fillRect(0,0,483,44);hpPrint(g)};
const Y=y=>44-y,rr=(g,x,y,w,h,r)=>{g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.closePath()};
function strip(c,[a,b]){c.width=Math.round((b-a)*PX);c.height=44*PX;const g=c.getContext('2d');g.drawImage(bg,Math.round((a+241.5)*PX),0,c.width,c.height,0,0,c.width,c.height);g.setTransform(PX,0,0,PX,-a*PX,0);
 const dot=(x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,Y(y),r,0,7);g.fill()},line=(x,y,a,r0,r1,w)=>{g.strokeStyle='#eef2f3';g.lineWidth=w;g.lineCap='round';g.beginPath();g.moveTo(x+r0*Math.sin(a),Y(y)-r0*Math.cos(a));g.lineTo(x+r1*Math.sin(a),Y(y)-r1*Math.cos(a));g.stroke()};
 for(const k in HP.btn){const [x,y]=HP.btn[k],l=lit(s,k);g.fillStyle='#050606';g.fillRect(x-4.2,Y(y)-4.2,8.4,8.4);if(l){g.shadowColor='#fff';g.shadowBlur=22}g.fillStyle=l?'#ffffff':'#7e8890';rr(g,x-3.5,Y(y)-3.5,7,7,.6);g.fill();g.shadowBlur=0}
 {const [x,y,w]=HP.tally;g.fillStyle='#050606';g.fillRect(x-w/2-.3,Y(y)-w/2-.3,w+.6,w+.6);g.fillStyle=!s.pw||!s.tally?'#7e8890':s.tally==1?'#ff2d3f':'#36dd58';rr(g,x-w/2+.4,Y(y)-w/2+.4,w-.8,w-.8,.6);g.fill()}
 for(const k in HP.lamp){const [x,y]=HP.lamp[k];dot(x,y,2.8,'#050606');dot(x,y,1.8,lit(s,k)?'#5dff7a':'#2b3a2e')}
 for(const k in HP.kn){const [x,y,r]=HP.kn[k];dot(x,y,r,'#3b3f43');dot(x,y,r*.72,'#54595e');line(x,y,(s.rot[k]||0)*.5,r*.1,r*.92,k=='kiris'?1:.7)}
 for(const k in HP.enc){const [x,y,r]=HP.enc[k];dot(x,y,r,'#3b3f43');dot(x,y,r*.7,'#54595e');for(let i=0;i<12;i++){const t=i*Math.PI/6+(s.rot[k]||0)*.35;dot(x+r*.86*Math.sin(t),y+r*.86*Math.cos(t),.25,'#aeb6bb')}}
 for(const k in HP.sw){const [x,y]=HP.sw[k],q=k=='step'?(s.gs-1)*1.7:(1-s.wb)*1.7;g.fillStyle='#050606';g.fillRect(x-2.6,Y(y)-3.15,5.2,6.3);dot(x,y+q,1.35,'#eef2f3')}
 {const [x,y,w,h]=HP.pw,[,,a,b]=HP.rock;g.fillStyle='#060707';g.fillRect(x-w/2,Y(y)-h/2,w,h);g.fillStyle='#2d3134';rr(g,x-a/2,Y(y)-b/2,a,b,.6);g.fill();g.fillStyle='#4a5055';g.fillRect(x-a/2,s.pw?Y(y):Y(y)-b/2,a,b/2);dot(x,y+7,1.6,s.pw?'#e8ecee':'#8b9297')}
 {const [x,y,w,h]=HP.lcd;g.fillStyle='#050606';rr(g,x-36.2,Y(34.5),72.4,24.9,1.4);g.fill();g.strokeStyle='#2b2f32';g.lineWidth=.5;rr(g,x-32.7,Y(33),65.4,22,1);g.stroke();g.save();g.translate(-241.5,0);hpFrame(g);g.restore();hpLcd(g,x-w/2,Y(y)-h/2,w,h,s)}
 {const [x,y,w,h]=HP.xlr;g.fillStyle='#b4babd';rr(g,x-w/2,Y(y)-h/2,w,h,1);g.fill();dot(x,y,8.6,'#d3d8da');dot(x,y,7,'#101213');for(const [a,b] of [[-3.8,0],[3.8,0],[-2.7,-2.8],[2.7,-2.8],[0,-3.9]])dot(x+a,y+b,.75,'#8b9297');g.fillStyle='#3a3e42';rr(g,x-4.3,Y(33.5),8.6,4.8,.8);g.fill();for(const [a,b] of [[-7.9,10],[7.9,-10]])dot(x+a,y+b,2,'#7b8387')}
 const e=HP.btn[sel]||HP.kn[sel]||HP.enc[sel]||HP.sw[sel]||{tally:HP.tally,power:HP.pw}[sel];if(e){g.strokeStyle='#ffd24a';g.lineWidth=.7;g.beginPath();g.arc(e[0],Y(e[1]),sel=='kiris'?13:sel=='power'?16:8,0,7);g.stroke()}}
function draw(){const w=$('wrap').clientWidth-28,want=w<560?CN:CW;if(cuts!=want){cuts=want;$('cv').innerHTML=want.map((c,i)=>`<canvas data-i="${i}" role="img" aria-label="Front panel, part ${i+1} of ${want.length} from left to right"></canvas>`).join('')}
 [...$('cv').children].forEach((c,i)=>strip(c,cuts[i]));{const c=$('lcd'),g=c.getContext('2d');hpLcd(g,0,0,c.width,c.height,s)}
 const f=tip||['Front panel','Hold MENU to open the menu, then turn and press the SHUTTER knob. Tap any control. On a knob, tap the left or right half to turn it.',[14,20]].map((x,i)=>i==2?[4,20]:x);
 $('tip').innerHTML=`<b>${esc(f[0])}</b><p>${esc(f[1])}</p><p>${[f[2]].flat().map(p=>`<a href="${PDF+(p+10)}" target="_blank" rel="noopener">Manual, page ${p}</a>`).join(', ')}</p>`;$('sd').setAttribute('aria-pressed',!!s.sd);$('al').setAttribute('aria-pressed',!!s.all);
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{hp:s}}},'*')}
const after=()=>{clearTimeout(tm);if(s.tr)tm=setTimeout(()=>{s.tr=null;s.ok=0;draw()},s.ms||2000)};
const SEL={press:'shutter',hold:'menu',vpress:'variable',aset:'awb'};
function act(a){if(a=='home'){s=hpStart(de);tip=null;sel=''}else if(a=='all'){s.all=s.all?0:1;s.m=null;s.vg=0;tip=['All menu items',s.all?'The menu shows every item in the instructions, also those that the GY-HD250 and GY-HD251 do not have.':'The menu shows what a GY-HD250 or GY-HD251 offers. Items a camera does not have stay hidden.',[19,29]]}
 else if(a=='sd'){s.sd=s.sd?0:1;s.m=null;tip=['Video format of the camera',s.sd?'SD: menu 1 has SD H PHASE, SC COARSE and SC FINE.':'HD: menu 1 has HD H PHASE.',21]}
 else{tip=hpAct(s,a);sel=a.replace(/[+-]$/,'');sel=SEL[sel]||sel}after();draw()}
function go(k){[s,tip]=hpGo(s,k);sel='';after();draw()}
const hit=(x,y)=>{let b=null,m=99;const t=(k,e,r,f)=>{const d=Math.hypot(x-e[0],y-e[1]);if(d<r&&d<m){m=d;b=f?f(k,e):k}},lr=(k,e)=>k+(x<e[0]?'-':'+');for(const k in HP.btn)t(k,HP.btn[k],7.5);for(const k in HP.kn)t(k,HP.kn[k],k=='kiris'?12:7.5,lr);for(const k in HP.enc)t(k,HP.enc[k],7.5,lr);for(const k in HP.sw)t(k,HP.sw[k],6);t('tally',HP.tally,7.5);t('power',HP.pw,14);return b};
let hold=0,held=false;$('cv').addEventListener('pointerdown',e=>{const k=at(e);held=false;clearTimeout(hold);if(k=='menu'||k=='awb')hold=setTimeout(()=>{held=true;act(k=='menu'?(s.m?'menu':'hold'):'aset')},900)});addEventListener('pointerup',()=>clearTimeout(hold));addEventListener('pointercancel',()=>clearTimeout(hold));
const at=e=>{const c=e.target.closest('canvas');if(!c)return;const r=c.getBoundingClientRect(),[a,b]=cuts[c.dataset.i];return hit(a+(e.clientX-r.left)/r.width*(b-a),44-(e.clientY-r.top)/r.height*44)};
$('cv').addEventListener('click',e=>{if(held){held=false;return}const k=at(e);if(k)act(k)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});addEventListener('resize',draw);document.fonts?.load?.('600 30px "Barlow Semi Condensed"').then(()=>{mk();draw()});
mk();draw();window.__sim={act,go,hit,get s(){return s},get tip(){return tip}};
}
