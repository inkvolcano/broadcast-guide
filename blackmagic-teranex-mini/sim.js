/* Practice switches and Smart Panel. Meanings and menus come from models.js. */
{
const $=q=>document.querySelector(q),m=TERA.find(x=>x.id==decodeURIComponent(location.hash.slice(1)))||TERA[0],K=!!m.k8,TB=m.tabs,sw=[0,0,0,0,0,0,0,0];
const cap=t=>t[0].toUpperCase()+t.slice(1),up=n=>n.replace(/^(\d+)-(\d+)$/,'$1 and $2'),nice=n=>/^\d/.test(n)?n:cap(n.toLowerCase()).replace(/hd\b/g,'HD').replace(/xlr/i,'XLR').replace(/rca/i,'RCA').replace(/aes\/ebu/i,'AES/EBU');
let tab=K||m.nosw?'sp':'sw';
/* ---- switches ---- */
if(!K){$('#t').textContent='Teranex Mini '+m.n;$('#s').innerHTML=[1,2,3,4,5,6,7,8].map(i=>`<button class="sw" data-i="${i}" role="switch"><span class="tr"><i></i></span><b>${i}</b></button>`).join('');
 $('#p').innerHTML=TB.map((T,j)=>`<label>Set the switches for <select data-j="${j}"><option value="">choose ${T.say}</option>${T.rows.map((r,i)=>`<option value="${i}">${r[2]!=null?'analog '+up(r[0])+(r[2]?', or AES/EBU '+r[2]:''):nice(r[0])}</option>`).join('')}</select></label>`).join('')}
const digital=()=>/^(audio)/.test(m.id)?(sw[7]?null:!!sw[6]):!!sw[7];
function drawSw(){if(K)return;document.querySelectorAll('.sw').forEach(b=>{const i=+b.dataset.i;b.setAttribute('aria-checked',!!sw[i-1]);b.setAttribute('aria-label',`Switch ${i}, ${sw[i-1]?'on':'off'}`)});const l=[];
 TB.forEach((T,j)=>{const h=T.rows.find(r=>T.sw.every(i=>(r[1][i]||0)==sw[i-1]));let v=h?nice(h[0]):'This combination is not in the manual';if(h&&h[2]!=null){const d=digital();v=d&&!h[2]?'Not in the manual for AES/EBU':d?'Channels '+h[2]:'Channels '+up(h[0])}l.push([T.sw.slice().reverse().join(', '),cap(T.say),v]);$(`select[data-j="${j}"]`).value=h?T.rows.indexOf(h):''});
 for(let i=8;i;i--){const w=m.w?.[i];if(w)l.push([i,sw[i-1]?'ON':'OFF',w[sw[i-1]]])}
 $('#o').innerHTML=l.map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td><td>${r[2]}</td></tr>`).join('');const un=[1,2,3,4,5,6,7,8].filter(i=>!m.w?.[i]&&!TB.some(T=>T.sw.includes(i)));$('#u').textContent=m.nosw?'The manual says this converter needs no settings.':un.length?`The manual gives no function for switch ${un.join(', ')}.`:''}
$('#s').onclick=e=>{const b=e.target.closest('.sw');if(b){sw[b.dataset.i-1]^=1;draw()}};$('#p').onchange=e=>{const r=TB[e.target.dataset.j].rows[e.target.value];if(!r)return;for(let i=1;i<9;i++)if(r[1][i]!=null)sw[i-1]=r[1][i];draw()};$('#r').onclick=()=>{sw.fill(0);draw()};
/* ---- Smart Panel ---- */
$('#t2').textContent=K?'Front panel of the '+m.t:'Smart Panel on '+m.n;$('#ks').innerHTML=[['1','1'],['MENU','MENU'],['2','2'],['VIDEO','VIDEO'],['SET','SET'],['AUDIO','AUDIO'],['knob-','Knob left'],['knob+','Knob right']].map(([a,t])=>`<button data-a="${a}">${t}</button>`).join('');
const main=TERA_MENU(m),root=m.ip?{...main[0]}:{t:'Main menu',txt:1,r:main.map(M=>[M.t,0,M.txt?'The manual describes this page but does not show it.':'The manual shows this page.',{sub:M.r,t:M.t,txt:M.txt,ic:M.ic}])},val=new Map;
/* the value of a row: pages are arrays that are shared, so each row keeps its own index here */
const vs=r=>{if(!val.has(r)){const o=r[3]||{};val.set(r,{i:o.d||0,ip:o.ip&&[...o.ip]})}return val.get(r)};
const HOW='The manual does not show this screen, so it is not drawn. What the manual says about it is in the list below.';
const home=()=>({page:null,say:K||m.ip?'Press MENU to open the settings.':'Press MENU, VIDEO or AUDIO to open the settings.'});let S={stack:[],i:0,edit:null,pick:null,lut:0,src:0,cal:null,hot:null,...home()};
const P=()=>S.stack[S.stack.length-1],row=()=>P()?.r[S.i],idx=p=>p.r.map(r=>r&&!r.h?vs(r).i:0),grey=(p,r)=>!!(r[3]?.g&&!r[3].g(idx(p))),opts=(p,r)=>r[3]?.aes&&vs(p.r[0]).i==1?r[3].aes:r[1],ok=r=>r&&!r.h;
const show=(p,r)=>{const o=r[3]||{},v=vs(r);if(o.db)return'0.00 dB';if(o.fix)return o.fix;if(o.ip)return v.ip.join('.');if(o.src!=null)return'Input '+(o.src+1);if(Array.isArray(r[1]))return opts(p,r)[Math.min(v.i,opts(p,r).length-1)];return''};
const first=p=>Math.max(0,p.r.findIndex(ok));
const open=r=>{const o=r[3];S.stack.push({t:o.t||r[0],r:o.sub,txt:o.txt,ic:o.ic,from:S.i});S.i=o.txt?0:first(P());S.edit=S.pick=null;tell()};
const tell=()=>{const p=P(),r=row();if(!p)return Object.assign(S,home());if(p.txt){S.say=HOW;return}if(!ok(r))return;S.say=(K?r[0]+': ':'')+r[2]+(grey(p,r)?' It has no effect with the settings above it.':'')};
function move(d){const p=P();let n=S.i;do n+=d;while(p.r[n]&&!ok(p.r[n])||p.r[n]===null);if(n>=0&&n<p.r.length)S.i=n;tell()}
function turn(d){if(S.cal!=null){if((CAL[S.cal].b||[]).length>1)S.calI=S.calI?0:1;return}const p=P(),r=row();if(!p){S.say='The home screen has nothing to choose. Press MENU first.';return}
 if(S.pick){const o=S.pick.r[3];if(o.pick!='txt'){S.pick.i=Math.max(0,Math.min(S.pick.r[1].length-1,S.pick.i+d));S.say=S.pick.r[1][S.pick.i]+'. Press SET to choose it.'}return}
 if(p.txt){S.say=HOW;return}if(S.edit==null)return move(d);const o=r[3]||{},v=vs(r);if(o.ip){v.ip[S.edit]=(v.ip[S.edit]+d+256)%256;S.say=`Number ${S.edit+1} of 4. Press SET for the next one.`;return}const n=opts(p,r).length;v.i=(v.i+d+n)%n}
/* the calibration, manual pages 20 to 23 (DisplayPort) and 32 to 34 (HDMI). The words on the pictured screens are those of the unit. */
const Mo=m.dp?'your monitor':'your HDMI monitor',CAL=[
 {t:'Step 1',l:['Please follow the instructions',`on ${Mo} to set Brightness`,'Level correctly and then press Next.'],b:['Back','Next'],dot:0,s:'Raise the brightness of your monitor until all dark squares are visible. Then lower it until the square with the arrow just disappears.'},
 {t:'Step 2',l:['Please follow the instructions',`on ${Mo} to set Contrast`,'Level correctly and then press Next.'],b:['Back','Next'],dot:1,s:'Raise the contrast until all light squares are visible. Then lower it until the square with the arrow just disappears.'},
 {t:'Repeat both steps',txt:1,b:['Next'],s:'The unit now asks for both steps again, to check them. The manual does not show those screens. Press SET to go on.'},
 {t:'Calibration Probe Detected',ic:1,l:[`Please place on ${Mo}`,'and choose Spectral Profile'],b:['Back','Choose'],s:'Put the probe against the middle of the white square on your monitor.'},
 {t:'Spectral profile',txt:1,b:['Next'],s:'The unit shows a list of types of screen. Choose yours, or generic if you are not sure. The manual does not show the list. Press SET to go on.'},
 {t:'Color temperature',txt:1,b:['Next'],s:'Set the color temperature of your monitor as close as possible to 6500K. The manual does not show this screen. Press SET to go on.'},
 {t:'Set Backlight',l:['Adjust the Backlight of',(m.dp?'your Monitor':'your HDMI Monitor')+' to 100 nits.'],b:['Back','Next'],dot:1,n:2,s:'Aim for 100 nits for SDR or 400 nits for HDR.'},
 {t:'Calibration Probe Ready',ic:1,l:['Begin Calibration?'],b:['Back','Calibrate'],s:'The measurement takes 10 to 15 minutes on the real unit.'},
 {t:'Calibration Complete',ic:1,l:['A LUT has been created and','applied to the video feed.'],b:['Ok'],ok:1,s:'The new LUT is always stored as 3D LUT 1. Save it to your computer with Teranex Setup.'}];
const calGo=n=>{S.cal=n;S.calI=CAL[n].b.length-1;S.say=CAL[n].s};
function set(){if(S.cal!=null){const c=CAL[S.cal];if(c.ok){S.cal=null;S.lut=1;tell()}else if(c.b.length>1&&!S.calI){let n=S.cal-1;while(n>=0&&CAL[n].txt)n--;if(n<0){S.cal=null;tell()}else calGo(n)}else calGo(S.cal+1);return}
 const p=P(),r=row();if(!p){S.say='SET works inside the menu. Press MENU first.';return}
 if(S.pick){if(S.pick.r[3].pick=='txt')return;choose(S.pick.i);return}
 if(p.txt){S.say=HOW;return}const o=r[3]||{},v=vs(r);
 if(S.edit!=null){if(o.ip&&S.edit<3){S.edit++;S.say=`Number ${S.edit+1} of 4. Turn the knob to change it.`;return}S.edit=null;S.say='Saved: '+r[0]+', '+show(p,r)+'.'+(m.ip&&r[0]=='Direction'?' The real unit restarts now.':'');return}
 if(grey(p,r)){tell();return}if(o.sub)return open(r);if(o.pick)return pickOf(r);if(o.cal)return calGo(0);if(o.src!=null){S.src=o.src;S.say='The unit now shows Input '+(o.src+1)+'. Press MENU twice to see it on the home screen.';return}
 if(o.fix){S.say='The manual shows '+o.fix+' here but not how far you can go, so it stays the same in this practice panel.';return}if(o.db){S.say='On the real unit you change the level here. The manual shows only 0.00 dB and gives no range, so it stays the same in this practice panel.';return}
 if(o.reset!=null){S.say='This puts the levels back to 0.00 dB.';return}if(Array.isArray(r[1])&&r[1].length<2){tell();return}
 S.edit=0;S.say=o.ip?'Number 1 of 4. Turn the knob to change it, then press SET.':'Turn the knob or use 1 and 2 to change it, then press SET.'}
const pickOf=r=>{S.pick={r,i:vs(r).i};S.say=r[3].pick=='txt'?'The manual names these choices but does not show the screen. Choose one in the list below.':r[3].pick=='big'?'Turn the knob to change the number, then press SET.':'Turn the knob to a line in the list, then press SET.'};
const choose=i=>{const r=S.pick.r;vs(r).i=i;S.pick=null;S.say=r[0]+' is now '+r[1][i]+'.'};
function act(a){tab='sp';S.hot=null;if(a=='reset'){S={stack:[],i:0,edit:null,pick:null,lut:0,src:0,cal:null,hot:null,...home()}}
 else if(a=='MENU'){if(S.cal!=null){S.cal=null;tell()}else if(S.pick){S.pick=null;tell()}else if(S.edit!=null){S.edit=null;tell()}else if(P()){S.i=S.stack.pop().from||0;tell()}else{S.stack=[{...root}];S.i=root.txt?0:first(root);tell()}}
 else if(a=='VIDEO'||a=='AUDIO'){if(m.ip)S.say='The VIDEO and AUDIO buttons have no function on this model.';else{const j=root.r.findIndex(r=>r[0].startsWith(cap(a.toLowerCase())));if(j<0)S.say=`The manual lists no ${a.toLowerCase()} menu for this model.`;else{S.cal=null;S.stack=[{...root}];S.i=j;open(root.r[j])}}}
 else if(a=='SET')set();else if(a=='knob+')turn(1);else if(a=='knob-')turn(-1);
 else if(a=='1'||a=='2'){if(P()||S.cal!=null)turn(S.edit!=null?(a=='1'?1:-1):a=='1'?-1:1);else if(m.lut){S.lut=S.lut==+a?0:+a;S.say=S.lut?`3D LUT ${a} is on. Press ${a} again to switch it off. The manual does not show how the screen tells you.`:'No 3D LUT is active.'}else S.say='The manual gives no function for the buttons 1 and 2 on the home screen of this model.'}
 draw()}
const lcd=()=>{const p=P();if(S.cal!=null){const c=CAL[S.cal];if(c.txt)return{page:1,rows:[],txt:1,t:c.t};return{page:1,rows:[],i:c.b.length>1?S.calI:0,msg:{t:c.t,l:c.l,b:c.b,dot:c.dot,n:c.n,ic:c.ic,ok:c.ok}}}if(!p)return{k8:K,name:m.ip?'IP Video 12G':K?'Studio 1':m.n};
 if(S.pick){const{r,i}=S.pick,k=r[3].pick;return k=='txt'?{page:1,rows:[],txt:1,t:r[0]}:k=='big'?{page:1,rows:[],big:r[1][i],t:r[0]}:{page:1,k8:1,list:1,t:r[0],i,rows:r[1].map((n,j)=>({n,on:j==vs(r).i}))}}
 if(p.txt)return{page:1,rows:[],txt:1,t:p.t};
 return{page:1,k8:K,ic:p.ic,t:p.t,back:!(m.ip&&(S.stack.length==1||p.t=='Source List')),i:S.i,rows:p.r.map((r,i)=>r&&(r.h?{h:r.h}:{n:r[0],v:show(p,r),src:r[3]?.src!=null,on:r[3]?.src===S.src&&r[3]?.src!=null,g:grey(p,r),sub:!!r[3]?.sub,...(r[3]?.ip?{ip:vs(r).ip,oct:S.edit!=null&&i==S.i?S.edit:-1}:{})}))}};
/* plain text for everything that has no picture in the manual */
const DOC='https://documents.blackmagicdesign.com/UserManuals/'+(m.ip?'TeranexMiniIPVideo12G.pdf':'TeranexMiniConvertersManual.pdf'),LK=l=>l.map(n=>`<a href="${DOC}#page=${n}" target="_blank" rel="noopener">Manual page ${n}</a>`).join(' ');
function notes(){const p=P(),E=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');let h='';
 if(S.cal!=null){}else if(S.pick?.r[3].pick=='txt')h=`<h3>${E(S.pick.r[0])}</h3>`+S.pick.r[1].map((o,i)=>`<button data-c="${i}" aria-pressed="${i==S.pick.i}">${E(o)}</button>`).join('');
 else if(p?.txt&&!S.pick){const top=S.stack.find(x=>x!==S.stack[0])||p;h=`<h3>${E(p.t)}</h3>`+p.r.map((r,i)=>{const o=r[3]||{},b=o.sub||o.pick;return`<div class="${S.hot==r[0]?'hot':''}">${b?`<button data-o="${i}">${E(r[0])}</button>`:`<b>${E(r[0])}</b>`}<p>${E(r[2])}${Array.isArray(r[1])&&!b?' Choices: '+E(r[1].join(', '))+'.':''}</p></div>`}).join('')+`<p>${LK(TERA_P(m,top.t).slice(0,3))}</p>`}
 $('#ml').innerHTML=h;$('#ml').hidden=!h}
$('#ml').onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.c)choose(+b.dataset.c);else{const r=P().r[S.i=+b.dataset.o];r[3].sub?open(r):pickOf(r)}draw()};
function draw(){document.querySelectorAll('[data-tab]').forEach(b=>{b.setAttribute('aria-pressed',b.dataset.tab==tab);if(K&&b.dataset.tab=='sw')b.hidden=true;if(K&&b.dataset.tab=='sp')b.textContent='Front panel'});$('#C').hidden=tab!='win';$('#A').hidden=tab!='sw';$('#B').hidden=tab!='sp';drawSw();const v=$('#lcd');TERA_LCD(v.getContext('2d'),v.width,v.height,lcd());$('#say').textContent=S.say;notes();post()}
const post=()=>parent.postMessage({sim:{h:Math.ceil($('main').getBoundingClientRect().height)+36,state:{sw:[...sw],lcd:lcd()}}},'*');
$('#tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b){tab=b.dataset.tab;draw()}};$('#ks').onclick=e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)};
/* jump from the settings list: 'Video>Levels>Gain' */
const W=SETUP_WIN($('#C'),TERA_WIN(m),()=>post());
function go(path){if(path.startsWith('setup:')){const ok=W.go(path.slice(6));if(ok)tab='win';draw();return ok}const q=path.split('>'),last=q.pop();act('reset');S.stack=[{...root}];if(q[0]==root.t)q.shift();for(const n of [...q]){const i=P().r.findIndex(r=>r?.[0]==n&&r[3]?.sub);if(i<0)break;S.i=i;open(P().r[i])}const i=P().r.findIndex(r=>r?.[0]==last);if(i>=0)S.i=i;S.hot=last;tell();draw();return i>=0}
addEventListener('message',e=>{const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});draw();addEventListener('resize',post);document.fonts?.ready.then(draw);window.__sim={W,act,go,S:()=>S,sw,lcd,m};
}
