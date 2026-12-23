/* Panasonic AW-UE20 and AW-HE20: practice copy of the camera menu. The look follows the pictures on pages 39 to 65 of the operations manual. Drawn at 1920 x 1080. */
(()=>{
const M=UE20_MENU(!!window.UE20_HE),$=q=>document.querySelector(q),cv=$('canvas'),c=cv.getContext('2d'),F='Arial,"Liberation Sans",Helvetica,sans-serif';
const RET=[{n:'------------',rule:1},{n:'Return',ret:1}],T=M.map(t=>[...t.l,...RET]);
const V={},S={on:false,tab:0,lv:0,i:0,j:0,pend:null,done:false,ask:null,say:''};
const find=n=>{for(const t of M)for(const x of t.l)if(x.n===n)return x;throw Error('no line '+n)};
const F1=x=>typeof x=='function'?x(get):x,key=x=>x.scene?x.n+'@'+(V.Scene??'Full Auto'):x.n,vals=x=>x.info!=null?[x.info]:F1(x.v);
function get(n){const x=typeof n=='string'?find(n):n,l=vals(x),v=V[key(x)],d=F1(x.d);return x.info!=null?x.info:l.includes(v)&&!x.bar?.(v,get)?v:d}
const live=x=>!(x.dash&&!x.dash(get))&&!(x.dim&&!x.dim(get)),stop=x=>!x.head&&!x.rule&&(x.ret||live(x));
const W={x0:80,x1:568,x2:1292,x3:1900,y:84,h:98.8};let hit=[];
const tx=(s,x,y,col,o={})=>{c.font=`${o.b||400} ${o.s||40}px ${F}`;c.letterSpacing=(o.ls??4)+'px';c.textAlign=o.a||'left';c.textBaseline='middle';c.fillStyle='#000';c.fillText(s,x+2,y+2);c.fillStyle=col;c.fillText(s,x,y)};
const bar=(x,y,w)=>{c.fillStyle='#46474a';c.fillRect(x,y,w,W.h);c.fillStyle='#2fd6ec';c.fillRect(x-2,y,14,W.h)};
const col=(x,x2,rows,cur,page,o={})=>{c.fillStyle='rgba(36,36,38,.93)';c.fillRect(x,W.y,x2-x,rows.length*W.h);rows.forEach((r,i)=>{const y=W.y+i*W.h;if(i==cur)bar(x,y,x2-x);tx(r.t,x+38+(r.in||0)*40,y+W.h/2+2,i==cur?'#fff':r.dim?'#55565a':o.main?'#f4f4f4':'#c9c9c9',{ls:r.t.length>21?1:4});if(r.tick)tx('v',x2-66,y+W.h/2+4,'#fff',{s:36});hit.push([x,y,x2-x,W.h,r.f])});if(page)tx(page,x2-8,W.y+20,'#fff',{a:'right',s:38,ls:1})};
function scene(){const g=c.createLinearGradient(0,0,0,1080);g.addColorStop(0,'#8d9aa3');g.addColorStop(.62,'#6d767c');g.addColorStop(.63,'#5a4a3d');g.addColorStop(1,'#3e332b');
 const pl=+get('Picture Level'),a=get('Scene')=='Full Auto',gn=a||get('Gain')=='Auto'?0:parseInt(get('Gain'));let b=1+pl*.09+gn/30+(a?0:get('Frame Mix')=='Auto'||get('Frame Mix')=='Off'?0:parseInt(get('Frame Mix'))/30);
 c.save();if(get('Install Position')=='Hanging'){c.translate(1920,1080);c.rotate(Math.PI)}
 const wb=get('White Balance Mode'),R=/AWB/.test(wb)?+get('R Gain'):0,B=/AWB/.test(wb)?+get('B Gain'):0;
 c.filter=`brightness(${Math.max(.2,Math.min(3,b))}) saturate(${+get('Chroma Level')/5}) contrast(${1+(+get('Contrast')-2)*.12})`;c.fillStyle=g;c.fillRect(0,0,1920,1080);
 c.fillStyle='#c9d6de';c.fillRect(240,120,460,420);c.fillStyle='#4b6b50';c.fillRect(1250,150,420,520);['#c9583c','#d9b04a','#3f6fa8','#7a4c86'].forEach((k,i)=>{c.fillStyle=k;c.fillRect(1280,185+i*120,360,70)});
 c.fillStyle='#28457a';c.beginPath();c.ellipse(960,1100,330,380,0,0,7);c.fill();c.fillStyle='#c78d6b';c.fillRect(905,620,110,150);c.fillStyle='#d79f7d';c.beginPath();c.ellipse(960,540,125,160,0,0,7);c.fill();c.fillStyle='#35241b';c.beginPath();c.ellipse(960,470,140,110,0,Math.PI,0);c.fill();
 c.filter='none';c.restore();if(R||B){c.globalAlpha=.25;c.fillStyle=`rgb(${128+R*4},128,${128+B*4})`;c.globalCompositeOperation='overlay';c.fillRect(0,0,1920,1080);c.globalAlpha=1;c.globalCompositeOperation='source-over'}}
/* page 60 and 120: SMPTE bars at 59.94 and 60 Hz, full bars at 50 Hz */
function bars(){const w=1920/7;['#b4b0b8','#b4b414','#1cc0c0','#1ecc1e','#b400b4','#b4001c','#1400b4'].forEach((k,i)=>{c.fillStyle=k;c.fillRect(i*w,0,w+1,get('Frequency')=='50Hz'?1080:725)});if(get('Frequency')=='50Hz')return;
 ['#1400b4','#120a14','#b400b4','#120a14','#1cc0c0','#120a14','#b4b0b8'].forEach((k,i)=>{c.fillStyle=k;c.fillRect(i*w,725,w+1,88)});c.fillStyle='#120a14';c.fillRect(0,812,1920,268);[['#1a4872',0,342],['#efe8f2',342,342],['#4c0480',684,342],['#060206',1368,92],['#1c141e',1550,92]].forEach(([k,x,d])=>{c.fillStyle=k;c.fillRect(x,812,d,268)})}
const L=()=>T[S.tab],cur=()=>L()[S.i];
function draw(){c.setTransform(cv.width/1920,0,0,cv.width/1920,0,0);hit=[];get('Color Bar')=='On'?bars():scene();if(!S.on)return;
 col(W.x0,W.x1,M.map((t,i)=>({t:t.n,f:()=>{S.tab=i;S.lv=0;S.pend=null;act('ok')}})),S.tab,'',{main:1});
 if(S.lv){const l=L(),p=Math.floor(S.i/10),n=Math.ceil(l.length/10);
  col(W.x1,W.x2,l.slice(p*10,p*10+10).map((x,r)=>({t:x.dash&&!x.dash(get)?'----':x.n.trimEnd(),in:x.in,dim:S.lv==2||!x.rule&&!x.head&&!x.ret&&!live(x),f:()=>{if(!stop(x)){S.say=x.head||x.rule?'This line is only a title.':x.why;return}S.pend=null;S.lv=1;S.i=p*10+r;act('ok')}})),S.i%10,`${p+1}/${n}`);
  if(S.lv==2){const x=cur(),v=vals(x),q=Math.floor(S.j/10),now=get(x);col(W.x2,W.x3,v.slice(q*10,q*10+10).map((o,r)=>({t:o.trimEnd(),dim:x.bar?.(o,get),tick:!x.run&&o==now,f:()=>{if(x.bar?.(o,get)){S.say=blocked(x,o);return}S.j=q*10+r;act('ok')}})),S.j%10,`${q+1}/${Math.ceil(v.length/10)}`)}}
 if(S.ask){c.fillStyle='#242426';c.fillRect(590,418,1310,650);c.strokeStyle='#d8d8d8';c.lineWidth=4;c.strokeRect(590,418,1310,650);tx(`### ${S.ask.t} ###`,694,484,'#fff',{s:38});tx('Do you want to set',694,650,'#fff',{s:38});tx(S.ask.q,694,712,'#fff',{s:38});hit=[];['CANCEL','O.K.'].forEach((t,i)=>{const y=810+i*W.h;if(i==S.ask.c)bar(664,y,372);tx(t,694,y+W.h/2+2,'#fff',{s:38});hit.push([664,y,372,W.h,()=>{S.ask.c=i;act('ok')}])})}}
const blocked=(x,o)=>/^-/.test(o)?'This choice does not exist here, so the camera shows ----.':x.n=='Format'?'This format does not fit the chosen Frequency and Priority Mode.':'The manual pictures this choice greyed out and does not say when it opens, so you cannot choose it here.';
const here=()=>{const x=cur();S.say=x.ret?'Press 〇 to go back to the main menu.':x.what};
function set(x,v){V[key(x)]=v;if(x.n=='Frequency')S.say='The camera restarts after this change. Format goes to the matching size.';if(x.n=='Priority Mode')S.say='Format follows the priority mode, as in the table on pages 37 and 38.'}
function move(d){if(S.ask){S.ask.c=S.ask.c?0:1;return}if(!S.lv){S.tab=Math.max(0,Math.min(2,S.tab+d));S.say=M[S.tab].what;return}
 if(S.lv==1){let i=S.i+d;while(L()[i]&&!stop(L()[i]))i+=d;if(L()[i])S.i=i;here();return}
 const x=cur(),v=vals(x);let j=S.j+d;while(v[j]!=null&&x.bar?.(v[j],get))j+=d;if(v[j]!=null)S.j=j;S.done=false}
function ok(){if(S.ask){const a=S.ask;S.ask=null;S.lv=1;if(a.c)a.f();else S.say='Nothing is changed.';return}
 if(!S.lv){S.lv=1;S.i=L().findIndex(stop);here();return}const x=cur();if(S.lv==1){if(x.ret){S.lv=0;S.say=M[S.tab].what;return}
  if(x.info!=null){S.lv=2;S.j=0;S.done=true;S.say=x.what+(/version/.test(x.what)?' This number is the example from the manual.':'');return}S.lv=2;S.j=x.run?0:Math.max(0,vals(x).indexOf(get(x)));S.done=false;S.say=x.what;return}
 if(x.info!=null)return;const v=vals(x)[S.j];if(x.run){S.lv=1;if(S.j==0){const keep={};['Priority Mode','Frequency','Format'].forEach(k=>keep[k]=V[k]);for(const k in V)delete V[k];Object.assign(V,keep);S.say='The menu is back at the factory settings. Priority Mode, Frequency and Format did not change.'}else S.say='Nothing is changed.';return}
 if(x.ask&&v!=get(x)){const [t,q]=x.ask(v);S.ask={t,q,c:0,f:()=>set(x,v)};S.say='Choose O.K. and press 〇 to confirm.';return}
 S.done=true;S.say=`${(x.as||x.n).trim()} is now ${v}. Press ◀ to leave this list.`;set(x,v)}
function act(a){if(a=='hold'){S.on=!S.on;S.lv=0;S.ask=null;S.say=S.on?M[S.tab].what:'The menu is closed.'}
 else if(!S.on)S.say='The menu is closed. Hold MENU for 2 seconds to open it.';
 else if(a=='menu'){if(S.ask){S.ask=null;S.lv=1;S.say='The change is cancelled.'}else if(S.lv==2){S.lv=1;S.say='The change is cancelled.'}else S.say='A short press only cancels a change. Hold MENU to close the menu.'}
 else if(a=='left'&&S.lv==2&&S.done){S.lv=1;here()}
 else if(a=='ok')ok();else move(a=='up'||a=='left'?-1:1);paint()}
/* open one line: "TAB|name". Lines that need another setting first get it. */
function go(g){const [t,n]=g.split('|');S.on=true;S.ask=null;S.tab=M.findIndex(m=>m.n==t);S.lv=1;const i=L().findIndex(x=>x.n==n),x=L()[i];let note='';
 if(!live(x)){const tr=[['Scene','Full Auto'],['Scene','Scene1'],['Shutter Mode','Off'],['Shutter Mode','Step'],['Shutter Mode','Synchro'],['Gain','Auto'],['Frame Mix','Auto'],['White Balance Mode','AWB A'],['Focus Mode','Manual'],['Zoom Mode','D.Zoom'],['Zoom Mode','Opt.Zoom'],['Audio','On'],['Input Type','Mic'],['Serial Com. Protocol','Standard'],['Connector Select','RS232C']],keep={...V};
  const sets=[];for(const a of [0,1])for(const b of tr)for(const d of [null,...tr])sets.push([...(a?[['Scene','Scene1']]:[]),b,...(d?[d]:[])]);
  sets.sort((a,b)=>a.length-b.length);for(const s of sets){for(const [k,v] of s)V[key(find(k))]=v;if(live(x)){note='To reach this line, '+s.map(([k,v])=>`${k} was set to ${v}`).join(' and ')+'. ';break}for(const k in V)delete V[k];Object.assign(V,keep)}}
 S.i=i;here();S.say=note+S.say;paint()}
$('#b').innerHTML=[['hold','Hold MENU'],['menu','Press MENU'],['up','▲','Up'],['down','▼','Down'],['left','◀','Left'],['right','▶','Right'],['ok','〇','Centre button']].map(([a,n,l])=>`<button type="button" data-a="${a}"${l?` aria-label="${l}"`:''}>${n}</button>`).join('');
function paint(){draw();const x=S.on&&S.lv?cur():null;$('#s').innerHTML='<b></b><span></span>';$('#s b').textContent=x?M[S.tab].n+(x.ret?'':', '+(x.as||x.n).trim()):S.on?M[S.tab].n:'Menu closed';$('#s span').textContent=S.say;$('[data-a=hold]').setAttribute('aria-pressed',S.on);
 try{parent.postMessage({sim:{h:document.documentElement.offsetHeight,state:{on:S.on,tally:0}}},'*')}catch(e){}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
document.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right'}[e.key];if(a){e.preventDefault();act(a)}});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*1920,y=(e.clientY-r.top)/r.height*1080,h=hit.findLast(([a,b,w,q])=>x>=a&&x<a+w&&y>=b&&y<b+q);if(h){h[4]();paint()}});
addEventListener('message',e=>{if(e.source!=parent)return;const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});addEventListener('resize',paint);
S.say='Hold MENU for 2 seconds on the wireless remote to open the menu.';window.UE20_SIM={act,go,S,V,get,M,live};act('hold');
})();
