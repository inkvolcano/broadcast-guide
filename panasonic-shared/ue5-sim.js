/* Panasonic AW-UE5 and AW-UE4: practice copy of the camera menu. The look follows the pictures in the manuals: AW-UE5 pages 33 to 52, AW-UE4 pages 37 to 48.
   UE5 is drawn at 1366 x 768 (the pictures show the left 1024 of it), UE4 at 1920 x 1080. */
(()=>{
const u4=!!window.UE5_IS4,M=UE5_MENU(u4),$=q=>document.querySelector(q),cv=$('canvas'),c=cv.getContext('2d'),CW=u4?1920:1366,F='Arial,"Liberation Sans",Helvetica,sans-serif';
const PW=['PoE','USB, computer','USB, AC adapter'],RET=[{n:u4?'------------':'----------',rule:1},{n:'Return',ret:1}],T=M.map(t=>[...t.l,...RET]),PG=T.map(l=>{const p=[[]];for(const x of l){if(x.pg||(u4&&p.at(-1).length==10))p.push([]);p.at(-1).push(x)}return p});
const V={},S={on:false,tab:0,lv:0,i:0,j:0,done:false,ask:null,key:null,typed:'',say:'',pw:0};
const find=n=>{for(const t of M)for(const x of t.l)if(x.n===n)return x;throw Error('no line '+n)};
const F1=x=>typeof x=='function'?x(get):x,vals=x=>x.info!=null?[x.info]:F1(x.v);
function get(n){const x=typeof n=='string'?find(n):n;if(x.info!=null)return x.info;const v=V[x.n];return v!=null&&vals(x).includes(v)&&!x.bar?.(v,get)?v:F1(x.d)}
get.power=()=>PW[S.pw];
const live=x=>!x.dim||x.dim(get),stop=x=>!x.head&&!x.rule&&(x.ret||live(x)),L=()=>T[S.tab],cur=()=>L()[S.i],page=()=>PG[S.tab].findIndex(p=>p.includes(cur()));
let hit=[];
const tx=(s,x,y,col,o={})=>{c.font=`${o.b||400} ${o.s||40}px ${F}`;c.letterSpacing=(o.ls||0)+'px';c.textAlign=o.a||'left';c.textBaseline='middle';if(o.sh){c.fillStyle='#000';c.fillText(s,x+2,y+2)}c.fillStyle=col;c.fillText(s,x,y);c.letterSpacing='0px'};
function scene(){c.save();c.scale(CW/1920,CW/1920);const g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#8d9aa3');g.addColorStop(.62,'#6d767c');g.addColorStop(.63,'#5a4a3d');g.addColorStop(1,'#3e332b');
 const m=get('Scene')=='Manual',b=1+(m?parseInt(get('Gain'))/30:+get('Picture Level')*.09);
 if(get('Install Position')=='Hanging'){if(u4){c.translate(1920,1080);c.rotate(Math.PI)}else{c.translate(0,1080);c.scale(1,-1)}}
 if(get('Mirror')=='On'){c.translate(1920,0);c.scale(-1,1)}
 c.filter=`brightness(${Math.min(3,b)}) saturate(${+get('Chroma Level')/5}) contrast(${1+(+get('Contrast')-2)*.12})`;c.fillStyle=g;c.fillRect(0,0,1920,1080);
 c.fillStyle='#c9d6de';c.fillRect(960,120,330,380);c.fillStyle='#4b6b50';c.fillRect(1400,150,420,520);['#c9583c','#d9b04a','#3f6fa8','#7a4c86'].forEach((k,i)=>{c.fillStyle=k;c.fillRect(1430,185+i*120,360,70)});
 [[1230,560,'#28457a','#c78d6b','#d79f7d','#35241b'],[1640,640,'#7a3a34','#8a5a40','#9a6a4c','#17110d']].forEach(([x,y,a,n,f,h])=>{c.fillStyle=a;c.beginPath();c.ellipse(x,y+560,300,380,0,0,7);c.fill();c.fillStyle=n;c.fillRect(x-50,y+90,100,140);c.fillStyle=f;c.beginPath();c.ellipse(x,y,115,148,0,0,7);c.fill();c.fillStyle=h;c.beginPath();c.ellipse(x,y-64,130,102,0,Math.PI,0);c.fill()});c.filter='none';c.restore()}
/* AW-UE5 page 97, AW-UE4 page 87: SMPTE bars at 59.94 and 60 Hz, full bars at 50 Hz */
function bars(){c.save();c.scale(CW/1920,CW/1920);const w=1920/7;['#b4b0b8','#b4b414','#1cc0c0','#1ecc1e','#b400b4','#b4001c','#1400b4'].forEach((k,i)=>{c.fillStyle=k;c.fillRect(i*w,0,w+1,get('Frequency')=='50Hz'?1080:725)});if(get('Frequency')=='50Hz'){c.restore();return}
 ['#1400b4','#120a14','#b400b4','#120a14','#1cc0c0','#120a14','#b4b0b8'].forEach((k,i)=>{c.fillStyle=k;c.fillRect(i*w,725,w+1,88)});c.fillStyle='#120a14';c.fillRect(0,812,1920,268);[['#1a4872',0,342],['#efe8f2',342,342],['#4c0480',684,342],['#060206',1368,92],['#1c141e',1550,92]].forEach(([k,x,d])=>{c.fillStyle=k;c.fillRect(x,812,d,268)});c.restore()}
const pick=(p,r)=>()=>{const x=PG[S.tab][p][r];if(!stop(x)){S.say=x.head||x.rule?'This line is only a title.':x.why;return}S.key=null;S.lv=1;S.i=L().indexOf(x);act('ok')};
const pickV=j=>()=>{const x=cur(),o=vals(x)[j];if(x.bar?.(o,get)){S.say=blocked(x);return}S.j=j;act('ok')},pickT=i=>()=>{S.tab=i;S.lv=0;S.key=null;act('ok')};
/* ---------- AW-UE5: light panels ---------- */
const box=(x,y,w,h,f)=>{c.fillStyle='#55545a';c.fillRect(x-1,y-1,w+2,h+2);c.fillStyle=f;c.beginPath();c.roundRect(x,y,w,h,3);c.fill()};
function light(){const R=53.5,H=51;c.fillStyle='#48472f';c.beginPath();c.roundRect(0,0,229,768,[0,0,6,6]);c.fill();
 M.forEach((t,i)=>{const y=8+i*R,on=i==S.tab;box(8,y,212,H,on?'#e6ffff':'#e9e6ea');if(on){c.fillStyle='#0a7cf0';c.fillRect(8,y,16,H)}tx(t.n,52,y+H/2+1,'#1a1a1c',{s:20});hit.push([8,y,212,H,pickT(i)])});
 if(!S.lv)return;const p=page(),l=PG[S.tab][p],y0=35+S.tab*R;tx(`${p+1}/${PG[S.tab].length}`,464,y0-18,'#fff',{s:20,a:'center'});
 l.forEach((x,r)=>{const y=y0+r*R,on=x==cur(),off=!x.head&&!x.rule&&!x.ret&&!live(x);box(222,y,279,H,on?'#e6ffff':off?'#b8b6b8':'#e9e6ea');if(on){c.fillStyle='#0a7cf0';c.fillRect(222,y,16,H)}
  tx(x.n+(x.head?' -----':''),x.in?265:248,y+H/2+1,'#1a1a1c',{s:20});if(!x.head&&!x.rule&&!x.ret)tx('>',488,y+H/2+1,on?'#1e90ff':'#1a1a1c',{s:18,a:'right'});hit.push([222,y,279,H,pick(p,r)])});
 if(S.lv<2)return;const x=cur(),vy=y0+R,now=get(x);
 if(x.num||x.info!=null){box(502,vy,247,H,'#ffec89');c.fillStyle='#ff7a14';c.fillRect(502,vy,16,H);tx(now,546,vy+H/2+1,'#1a1a1c',{s:17});if(x.num)pad();return}
 const v=vals(x),n=Math.floor((768-vy)/R),top=Math.max(0,Math.min(S.j-n+1,v.length-1)); /* long lists: the manual shows the first rows only; here the list follows the cursor */
 v.slice(top,top+n+1).forEach((o,r)=>{const j=top+r,y=vy+r*R,on=j==S.j,off=x.bar?.(o,get);box(502,y,247,H,on?'#ffec89':off?'#b8b6b8':'#e9e6ea');if(on){c.fillStyle='#ff7a14';c.fillRect(502,y,16,H)}tx(o,546,y+H/2+1,'#1a1a1c',{s:17});if(!x.run&&o==now)tx('✓',738,y+H/2+1,'#ff7a14',{s:24,b:700,a:'right'});hit.push([502,y,247,H,pickV(j)])})}
const KEYS=['1','2','3','4','5','6','7','8','9','Return','0','↵'];
function pad(){c.fillStyle='#48472f';c.strokeStyle='#b9b36a';c.lineWidth=2;c.beginPath();c.roundRect(708,287,275,359,6);c.fill();c.stroke();c.fillStyle='#fff';c.fillRect(720,300,250,54);tx(S.typed||'1~100',960,328,S.typed?'#1a1a1c':'#b5b5b5',{s:22,a:'right'});c.fillStyle='#fff';c.beginPath();c.roundRect(720,367,250,267,8);c.fill();
 KEYS.forEach((k,i)=>{const x=732+i%3*77,y=382+Math.floor(i/3)*61.4;c.fillStyle=i==S.key?'#ffec89':'#e9e6ea';c.strokeStyle='#a9a7ab';c.lineWidth=1;c.beginPath();c.roundRect(x,y,71,55,4);c.fill();c.stroke();tx(k,x+35.5,y+28,'#1a1a1c',{s:19,a:'center'});hit.push([x,y,71,55,()=>{S.key=i;act('ok')}])})}
/* ---------- AW-UE4: dark panels ---------- */
const W={x0:80,x1:568,x2:1200,x3:1830,y:84,h:98.8};
const hl=(x,y,w)=>{c.fillStyle='#47504a';c.fillRect(x,y,w,W.h);c.fillStyle='#2fd6ec';c.fillRect(x-2,y,14,W.h)};
const col=(x,x2,rows,cu,pg,main)=>{c.fillStyle='rgba(38,39,40,.95)';c.fillRect(x,W.y,x2-x,rows.length*W.h);rows.forEach((r,i)=>{const y=W.y+i*W.h;if(i==cu)hl(x,y,x2-x);tx(r.t,x+38+(r.in?40:0),y+W.h/2+2,i==cu?'#fff':r.dim?'#5b5e5f':main?'#f4f4f4':'#c9c9c9',{ls:r.t.length>17?2:4,sh:1});if(r.tick)tx('v',x2-66,y+W.h/2+4,'#fff',{s:36,sh:1});hit.push([x,y,x2-x,W.h,r.f])});if(pg)tx(pg,x2-8,W.y+20,'#fff',{a:'right',s:36,ls:1,sh:1})};
function dark(){col(W.x0,W.x1,M.map((t,i)=>({t:t.n,f:pickT(i)})),S.tab,'',1);if(S.lv){const p=page();
  col(W.x1,W.x2,PG[S.tab][p].map((x,r)=>({t:x.n,in:x.in,dim:S.lv==2&&!S.ask||!x.rule&&!x.head&&!x.ret&&!live(x),f:pick(p,r)})),PG[S.tab][p].indexOf(cur()),`${p+1}/${PG[S.tab].length}`);
  if(S.lv==2&&!S.ask){const x=cur(),v=vals(x),q=Math.floor(S.j/10),now=get(x);col(W.x2,W.x3,v.slice(q*10,q*10+10).map((o,r)=>({t:o,dim:x.bar?.(o,get),tick:!x.run&&o==now,f:pickV(q*10+r)})),S.j%10,`${q+1}/${Math.ceil(v.length/10)}`)}}
 if(S.ask){const a=S.ask;c.fillStyle='#262728';c.fillRect(590,418,1260,640);c.strokeStyle='#d8d8d8';c.lineWidth=3;c.strokeRect(590,418,1260,640);const t=(s,y)=>tx(s,694,y,'#fff',{s:38,ls:3,sh:1});t(`### ${a.t} ###`,484);if(a.step==2)t('Are you O.K.?',650);else{t('Do you want to set',650);t(a.q,712)}hit=[];(a.step==2?['NO','YES']:['CANCEL','O.K.']).forEach((s,i)=>{const y=810+i*W.h*.85;if(i==a.c){c.fillStyle='#47504a';c.fillRect(664,y,372,84);c.fillStyle='#2fd6ec';c.fillRect(662,y,12,84)}tx(s,694,y+44,'#fff',{s:38,ls:3,sh:1});hit.push([664,y,372,84,()=>{a.c=i;act('ok')}])})}}
function draw(){c.setTransform(cv.width/CW,0,0,cv.width/CW,0,0);hit=[];get(u4?'ColorBar':'Color Bars')=='On'?bars():scene();if(S.on)u4?dark():light()}
/* ---------- moving ---------- */
const blocked=x=>x.n=='Format'?'This format does not fit the chosen Frequency and Priority Mode.':'This choice is not available now.';
const here=()=>{const x=cur();S.say=x.ret?'Press 〇 to go back to the main menu.':x.what+(x.warn?' '+x.warn:'')};
function set(x,v){V[x.n]=v;if(x.n=='Frequency')S.say='Format goes to the matching sizes.';
 if(!u4&&(x.n=='Frequency'||x.n=='Format'))S.say+=' The real camera first asks you to confirm with OK. The manual does not show that question, so it is left out here.';
 if(x.n=='Priority Mode')S.say=`${x.n} is now ${v}. `+(u4?'Format follows the table on pages 24 to 27.':v=='ePTZ/AI'?'Digital pan, tilt and zoom and the AI functions are available.':'The AI functions and digital pan, tilt and zoom are off. Format goes to 2160 at the high frame rate.')}
function move(d){if(S.ask){S.ask.c=1-S.ask.c;return}if(!S.lv){S.tab=Math.max(0,Math.min(M.length-1,S.tab+d));S.say=M[S.tab].what;return}
 if(S.lv==1){let i=S.i+d;while(L()[i]&&!stop(L()[i]))i+=d;if(L()[i])S.i=i;here();return}
 const x=cur(),v=vals(x);if(x.info!=null)return;let j=S.j+d;while(v[j]!=null&&x.bar?.(v[j],get))j+=d;if(v[j]!=null)S.j=j;S.done=false}
function padKey(){const x=cur(),k=KEYS[S.key];if(k=='Return'){S.key=null;S.lv=1;S.typed='';here();return}
 if(k!='↵'){if(S.typed.length<3)S.typed=String(+(S.typed+k));S.say='Choose ↵ to store the number.';return}
 const n=+S.typed;S.typed='';if(n>=x.num[0]&&n<=x.num[1]){V[x.n]='Preset'+n;S.say=`P. ON Preset No. is now Preset${n}.`}else S.say='Type a number from 1 to 100 first.'}
function ok(){if(S.ask){const a=S.ask;if(!a.c){S.ask=null;S.lv=1;S.say='Nothing is changed.'}else if(a.step<a.of){a.step++;a.c=0}else{S.ask=null;S.lv=1;a.f()}return}
 if(S.key!=null)return padKey();
 if(!S.lv){S.lv=1;S.i=L().findIndex(stop);here();return}const x=cur();
 if(S.lv==1){if(x.ret){S.lv=0;S.say=M[S.tab].what;return}S.lv=2;S.typed='';S.done=x.info!=null;if(x.num)S.key=0;S.j=x.run||x.info!=null?0:Math.max(0,vals(x).indexOf(get(x)));here();if(x.n=='FW Version')S.say+=u4?' The manual prints no number we can show as real, so it is empty.':' This number is the example from the manual.';return}
 if(x.info!=null){S.lv=1;return}const v=vals(x)[S.j];
 if(x.run){S.lv=1;if(S.j==0){for(const k in V)delete V[k];S.say='The menu is back at the factory settings.'}else S.say='Nothing is changed.';return}
 if(x.ask&&v!=get(x)){const [t,q,of=1]=x.ask(v);S.ask={t,q,of,step:1,c:0,f:()=>set(x,v)};S.say='Choose and press 〇 to confirm.';return}
 S.done=true;S.say=`${x.n} is now ${v}. Press ◀ to leave this list.`;set(x,v)}
function act(a){if(a=='hold'){S.on=!S.on;S.lv=0;S.ask=S.key=null;S.say=S.on?M[S.tab].what:'The menu is closed.'}
 else if(!S.on)S.say='The menu is closed. Hold MENU for 2 seconds to open it.';
 else if(a=='menu'){if(S.ask||S.lv==2){S.ask=S.key=null;S.lv=1;S.say='The change is cancelled.'}else S.say='A short press only cancels a change. Hold MENU to close the menu.'}
 else if(S.key!=null&&a!='ok'){const d={up:-3,down:3,left:-1,right:1}[a],k=S.key+d;if(k>=0&&k<12)S.key=k}
 else if(a=='left'&&S.lv==2&&S.done){S.lv=1;here()}
 else if(a=='ok'||a=='right'&&!S.ask&&S.lv<2)ok();else move(a=='up'||a=='left'?-1:1);paint()}
/* open one line: "TAB|name". A line that needs another scene first gets it. */
function go(g){const [t,n]=g.split('|');S.on=true;S.ask=S.key=null;S.tab=M.findIndex(m=>m.n==t);S.lv=1;const i=L().findIndex(x=>x.n==n),x=L()[i];let note='';
 if(!live(x)){for(const v of vals(find('Scene'))){V.Scene=v;if(live(x)){note=`To reach this line, Scene was set to ${v}. `;break}}}S.i=i;here();S.say=note+S.say;paint()}
$('#b').innerHTML=[['hold','Hold MENU'],['menu','Press MENU'],['up','▲','Up'],['down','▼','Down'],['left','◀','Left'],['right','▶','Right'],['ok','〇','Centre button']].map(([a,n,l])=>`<button type="button" data-a="${a}"${l?` aria-label="${l}"`:''}>${n}</button>`).join('')+(u4?`<label>Power from <select id="pw">${PW.map((p,i)=>`<option value="${i}">${p}</option>`).join('')}</select></label>`:'');
if(u4)$('#pw').onchange=e=>{S.pw=+e.target.value;S.ask=null;if(S.lv==2)S.lv=1;S.say=`Power now comes from ${PW[S.pw]}. That changes the choices under Priority Mode.`;paint()};
function paint(){draw();const x=S.on&&S.lv?cur():null;$('#s').innerHTML='<b></b><span></span>';$('#s b').textContent=x?M[S.tab].n+(x.ret?'':', '+x.n):S.on?M[S.tab].n:'Menu closed';$('#s span').textContent=S.say;$('[data-a=hold]').setAttribute('aria-pressed',S.on);
 try{parent.postMessage({sim:{h:document.documentElement.offsetHeight,state:{on:S.on}}},'*')}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
document.addEventListener('keydown',e=>{if(e.target.tagName=='SELECT')return;const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key];if(a){e.preventDefault();act(a)}});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*CW,y=(e.clientY-r.top)/r.height*CW*9/16,h=hit.findLast(([a,b,w,q])=>x>=a&&x<a+w&&y>=b&&y<b+q);if(h){h[4]();paint()}});
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});addEventListener('resize',paint);
window.UE5_SIM={act,go,S,V,get,M,T,live,vals};act('hold');
})();
