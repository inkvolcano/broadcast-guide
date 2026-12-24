/* Working copy of the RM-LP55: the LCD enlarged on top, the front of the remote below. */
{
const $=i=>document.getElementById(i),PDF='https://manuals.jvckenwood.com/download/files/LST0301-001A.pdf#page=',esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c])),ver=/m=e/.test(location.hash)?'e':'u';
let s=lpStart(ver),tip=null,sel='',tm=0;const K=1.25,X0=20,Y0=490,W=724,H=1462;
const dot=(g,x,y,r,f)=>{g.fillStyle=f;g.beginPath();g.arc(x,y,r,0,7);g.fill()},fr=(g,x0,y0,x1,y1,r,f)=>{lpRR(g,x0,y0,x1,y1,r);g.fillStyle=f;g.fill()};
const arrow=(g,x,y,u,k)=>{g.beginPath();[[0,-20],[19,-5],[19,18],[-19,18],[-19,-5]].forEach(([a,b],i)=>i?g.lineTo(x+a*k,y+b*k*u):g.moveTo(x+a*k,y+b*k*u));g.closePath()};
function front(){const c=$('cv');c.width=W*K;c.height=H*K;const g=c.getContext('2d');g.setTransform(K,0,0,K,-X0*K,-Y0*K);
 g.beginPath();[[62,525],[702,525],[733,556],[733,905],[640,1020],[640,1880],[580,1941],[184,1941],[124,1880],[124,1020],[31,905],[31,556]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle='#d9d3bf';g.fill();
 g.beginPath();[[86,501],[678,501],[697,520],[697,842],[612,937],[596,945],[168,945],[152,937],[67,842],[67,520]].forEach((p,i)=>i?g.lineTo(...p):g.moveTo(...p));g.closePath();g.fillStyle='#e4dfcd';g.fill();
 lpPlate(g);lpDisp(g);lpStrip(g);fr(g,156,657,608,767,6,'#33363a');lpLcd(g,...LP.lcd.slice(0,2),415,87,s);
 for(const k in LP.led)fr(g,LP.led[k]-18,904,LP.led[k]+18,920,8,led(s,k)?(k=='op'?'#24d64a':'#ff9d1c'):'#8f8a7c');
 for(const k in LP.arrow){const [x,y,u]=LP.arrow[k];arrow(g,x,y,u,1.45);g.fillStyle='#e9e4d2';g.fill();arrow(g,x,y,u,1);g.fillStyle='#46423f';g.fill()}
 for(const k in LP.sq){const [x,y,w,h]=LP.sq[k];fr(g,x-w/2-9,y-h/2-9,x+w/2+9,y+h/2+9,10,'#e9e4d2');fr(g,x-w/2,y-h/2,x+w/2,y+h/2,6,s.move==k?'#7a7470':'#46423f')}
 for(const k in LP.kn){const [x,y]=LP.kn[k],a=(s.rot[k]||0)*.5;dot(g,x,y,38,'#e9e4d2');dot(g,x,y,34,'#2f3032');dot(g,x,y,24,'#48494c');g.strokeStyle=k=='kR'?'#e0483c':k=='kB'?'#4a63c8':'#f1f1ee';g.lineWidth=5;g.beginPath();g.moveTo(x,y);g.lineTo(x+32*Math.sin(a),y-32*Math.cos(a));g.stroke()}
 const e=LP.arrow[sel]||LP.sq[sel]||LP.kn[sel];if(e){g.strokeStyle='#b4142a';g.lineWidth=5;g.beginPath();g.arc(e[0],e[1],48,0,7);g.stroke()}}
/* the monitor with the title, as pictured on pages 9 and 10 */
function tv(){const on=s.pw&&(s.ed||(s.scr=='menu'&&s.i==7&&s.sub&&s.v.ts==2));$('tvb').hidden=!on;if(!on)return;const c=$('tv'),g=c.getContext('2d'),w=c.width,h=c.height;g.fillStyle='#0e1012';g.fillRect(0,0,w,h);g.font='600 30px "Courier New",Courier,monospace';g.textAlign='center';g.textBaseline='middle';
 const row=(t,y,bl)=>[...t].forEach((q,i)=>{const x=w/2+(i-t.length/2+.5)*30;if(bl===i){g.fillStyle='#fff';g.fillRect(x-14,y-18,28,36);g.fillStyle='#0e1012'}else g.fillStyle='#fff';g.fillText(q==' '&&bl===i?'':q,x,y)});
 row(s.ed?'TITLE EDIT':'TITLE CLEAR',42);if(s.ed)CHARS.forEach((r,y)=>row(r,100+y*40,s.ch[0]==y?s.ch[1]:-1));s.t.forEach((r,y)=>row(r,262+y*40,s.ed&&Math.floor(s.tx/18)==y?s.tx%18:-1))}
function draw(){front();tv();{const c=$('lcd');lpLcd(c.getContext('2d'),0,0,c.width,c.height,s)}
 const f=tip||['The remote is ready','Tap a button on the picture. On a knob, tap the left or right half to turn it.',4];
 $('tip').innerHTML=`<b>${esc(f[0])}</b><p>${esc(f[1])}</p><p>${[f[2]].flat().map(p=>`<a href="${PDF+p}" target="_blank" rel="noopener">Manual, page ${p}</a>`).join(', ')}</p>`;$('pw').textContent='OPERATE: '+(s.pw?'ON':'OFF');
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{lp:s}}},'*')}
const later=()=>{clearTimeout(tm);if(s.tr)tm=setTimeout(()=>{after(s);later();draw()},s.ms||2000)};
function act(a){if(a=='home'){s=lpStart(ver);tip=null;sel=''}else{tip=lpAct(s,a);sel=a.replace(/x([+-])/,'$1').replace(/r[+-]$/,'+');if(LP.kn[sel.replace(/[+-]$/,'')])sel=sel.slice(0,-1)}later();draw()}
function go(k){[s,tip]=lpGo(ver,k);sel='';later();draw()}
const hit=(x,y)=>{let b=null,m=99;const t=(k,e,r,f)=>{const d=Math.hypot(x-e[0],y-e[1]);if(d<r&&d<m){m=d;b=f?k+(x<e[0]?'-':'+'):k}};for(const k in LP.arrow)t(k,LP.arrow[k],50);for(const k in LP.sq)t(k,LP.sq[k],50);for(const k in LP.kn)t(k,LP.kn[k],56,1);return b};
const at=e=>{const r=$('cv').getBoundingClientRect();return hit(X0+(e.clientX-r.left)/r.width*W,Y0+(e.clientY-r.top)/r.height*H)};
let rep=0,held=false;const stop=()=>clearInterval(rep);$('cv').addEventListener('pointerdown',e=>{const k=at(e);held=false;stop();if(/^f1[+-]$/.test(k||''))rep=setInterval(()=>{held=true;act(k.replace(/([+-])/,'x$1'))},600);else if(/^menu/.test(k||''))rep=setInterval(()=>{held=true;act(k)},600)});addEventListener('pointerup',stop);addEventListener('pointercancel',stop);
$('cv').addEventListener('click',e=>{if(held){held=false;return}const k=at(e);if(k)act(k)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});addEventListener('resize',draw);document.fonts?.load?.('600 30px "Barlow Semi Condensed"').then(draw);
draw();window.__sim={act,go,hit,ALL:GOS,get s(){return s},get tip(){return tip}};
}
