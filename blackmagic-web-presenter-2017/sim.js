/* Practice switches and Smart Panel of the first Web Presenter. Lists come from data.js. */
{
const $=q=>document.querySelector(q),E=t=>String(t).replace(/&/g,'&amp;').replace(/</g,'&lt;');
const Q0=()=>({vin:0,tr:1,au:WP_AU.map(()=>0)}),Q=Q0(),sw=[0,0,0,0,0,0,0,0],con={sdi:1,hdmi:1,xlr:0,rca:0},fm={SDI:'1080p25',HDMI:'525i59.94 NTSC'};
let tab='sw',S={pg:null,i:0,ed:null,say:'',fade:null},pick=null,air='SDI',raf=0;
const PG={root:{t:'Settings menu',txt:1,rows:[['Video Input',0,'Choose the input.','video'],['Transition',0,'Choose how the picture changes.','trans'],['Audio Mixer',0,'Mix the sound.','audio'],['Setup',0,'Software version and reset.','setup']]},video:{t:'Video Input',ic:'v',list:'vin',rows:WP_IN.map(r=>[r[0],0,r[1]])},trans:{t:'Transition',ic:'t',list:'tr',rows:WP_TR.map(r=>[r[0],0,r[2]])},audio:{t:'Audio Mixer',ic:'a',rows:WP_AU},setup:{t:'Setup',ic:'s',rows:WP_SE},reset:{t:'Factory Default',txt:1,rows:[['Cancel',0,'Goes back without a reset.'],['Confirm',0,'Resets all settings. The unit shows that it is resetting and then goes to the home screen.']]}};
const has=s=>s=='SDI'?con.sdi:con.hdmi,want=v=>v==1?'SDI':v==2?'HDMI':con.sdi||!con.hdmi?'SDI':'HDMI',swv=()=>sw[0]&&sw[1]?null:sw[0]?1:sw[1]?2:0;
const HOME='Press 1 for SDI or 2 for HDMI. Press MENU to open the settings.';
const auI=n=>WP_AU.findIndex(r=>r[0]==n),auV=n=>{const i=auI(n);return WP_AU[i][1][Q.au[i]]};
const heard=()=>{const l=[];for(const s of ['SDI','HDMI']){const v=auV(s+' Input');if(has(s)&&(v=='On'||v=='AFV'&&air==s))l.push(s)}if(con.xlr&&auV('XLR Input')=='On')l.push('XLR');if(con.rca&&auV('RCA Input')=='On')l.push('RCA');return l};
/* change the picture on air, with the chosen transition when it is done with 1 or 2 */
function to(s,live){cancelAnimationFrame(raf);S.fade=null;const from=air;air=s;if(!live||s==from)return;const [n,sec]=WP_TR[Q.tr];if(!sec)return;const t0=performance.now();let last=0;S.fade={from:has(from)?from:0,to:has(s)?s:0,t:0,dip:n[0]=='D'};const st=n=>{const t=(n-t0)/1000/sec;if(t>=1){S.fade=null;draw();return}S.fade.t=Math.max(0,t);if(n-last>60){last=n;paint();post()}raf=requestAnimationFrame(st)};raf=requestAnimationFrame(st)}
const sync=()=>to(pick||want(Q.vin));
const P=()=>PG[S.pg],show=(r,i)=>Array.isArray(r[1])?r[1][S.ed!=null&&i==S.i?S.ed:Q.au[i]]:r[1];
const tell=()=>{const p=P(),r=p?.rows[S.i];S.say=!p?HOME:(p.txt?'The manual does not show this screen. Selected: ':'')+r[0]+(p.txt?'. ':': ')+r[2]};
const open=(pg,i)=>{S.pg=pg;S.ed=null;S.i=i??(P().list?Q[P().list]:0);tell()};
const home=()=>{S.pg=null;S.ed=null;S.i=0;tell()};
function turn(d){const p=P();if(!p){S.say='The home screen has nothing to choose. Press MENU first.';return}const r=p.rows[S.i];
 if(S.ed!=null){if(Array.isArray(r[1])){const n=r[1].length;S.ed=(S.ed+d+n)%n;S.say=r[0]+': '+r[1][S.ed]+'. Press SET to keep it.'}else S.say='On the real unit this changes the level. The manual shows only '+r[1]+' and gives no range, so it stays the same here.';return}
 let n=S.i+d;while(p.rows[n]?.h)n+=d;if(p.rows[n])S.i=n;tell()}
function set(){const p=P();if(!p){S.say='SET works inside the menu. Press MENU first.';return}const r=p.rows[S.i];
 if(S.pg=='root')return open(r[3]);
 if(S.pg=='reset'){if(S.i){Object.assign(Q,Q0());pick=null;sync();home();S.say='All settings are back to their defaults. On the real unit a message first shows that it is resetting. The manual does not list the defaults, except the half second mix; the other values here come from its pictures.'}else open('setup',1);return}
 if(p.list){Q[p.list]=S.i;if(p.list=='vin'){pick=null;sync()}S.say=r[0]+' is chosen. '+r[2];return}
 if(S.pg=='setup'){if(S.i)open('reset',0);else tell();return}
 if(S.ed!=null){if(Array.isArray(r[1]))Q.au[S.i]=S.ed;S.ed=null;S.say=r[0]+' is now '+show(r,S.i)+'.';return}
 S.ed=Array.isArray(r[1])?Q.au[S.i]:0;S.say=r[0]+': turn the knob to change it, then press SET.'}
function act(a){tab='sp';
 if(a=='1'||a=='2'){pick=a=='1'?'SDI':'HDMI';to(pick,1);S.say=pick+' is on air'+(has(pick)?', with '+WP_TR[Q.tr][0]+'.':', but nothing is connected there, so the picture is black.')}
 else if(a=='MENU'){if(S.ed!=null){S.ed=null;tell()}else if(!P())open('root');else if(S.pg=='root')home();else if(S.pg=='reset')open('setup',1);else open('root',PG.root.rows.findIndex(r=>r[3]==S.pg))}
 else if(a=='VIDEO')open('video');else if(a=='AUDIO')open('audio');else if(a=='SET')set();else if(a=='knob+')turn(1);else if(a=='knob-')turn(-1);draw()}
const lcd=()=>{const p=P();if(!p)return{home:1,src:air,fmt:has(air)?fm[air]:'',a:{src:has(air)?air:0},fade:S.fade&&{...S.fade},lev:heard().length?.42:0};if(p.txt)return{txt:1,t:p.t};
 return{t:p.t,ic:p.ic,list:!!p.list,i:S.i,rows:p.rows.map((r,i)=>r.h?{h:r.h}:{n:r[0],on:p.list&&Q[p.list]==i,v:p.list?'':show(r,i)||'',re:r[0]=='Factory Default'})}};
/* ---- page ---- */
$('#s').innerHTML=[1,2,3,4,5,6,7,8].map(i=>`<button class="sw" data-i="${i}" role="switch"><span class="tr"><i></i></span><b>${i}</b></button>`).join('');
$('#ks').innerHTML=[['1','1'],['MENU','MENU'],['2','2'],['VIDEO','VIDEO'],['SET','SET'],['AUDIO','AUDIO'],['knob-','Knob left'],['knob+','Knob right']].map(([a,t])=>`<button data-a="${a}">${t}</button>`).join('');
$('#cn').innerHTML=[['sdi','SDI'],['hdmi','HDMI'],['xlr','XLR'],['rca','RCA']].map(([k,t])=>`<button data-c="${k}">${t}</button>`).join('');
for(const s of ['SDI','HDMI'])$('#f'+s).innerHTML=WP_FMT.map(f=>`<option${f==fm[s]?' selected':''}>${f}</option>`).join('');
const paint=()=>{const v=$('#lcd');WP_LCD(v.getContext('2d'),v.width,v.height,lcd())};
function draw(){document.querySelectorAll('[data-tab]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.tab==tab));$('#A').hidden=tab!='sw';$('#B').hidden=tab!='sp';
 document.querySelectorAll('.sw').forEach(b=>{const i=+b.dataset.i;b.setAttribute('aria-checked',!!sw[i-1]);b.setAttribute('aria-label',`Switch ${i}, ${sw[i-1]?'on':'off'}`)});
 document.querySelectorAll('[data-c]').forEach(b=>b.setAttribute('aria-pressed',!!con[b.dataset.c]));
 const v=swv(),n=v==null?'':WP_IN[v][0].toUpperCase();document.querySelectorAll('[data-w]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.w==n));
 const u=v==null?null:want(v);$('#o').innerHTML=v==null?'<b>Switches 1 and 2 both on:</b> this combination is not in the manual.':`<b>${n}.</b> ${E(WP_IN[v][1])} With your connections it uses <b>${u}</b>${has(u)?'.':', where nothing is connected, so the picture is black.'}`;
 const x=sw.slice(2).some(Boolean);$('#u').textContent=x?'The switch legend gives no function for switches 3 to 8.':'';
 paint();$('#say').textContent=S.say;const h=heard();$('#st').innerHTML=[['On air',`${air}${has(air)?'':' (no signal, black picture)'}`],['Sound in the mix',h.length?h.join(', '):'none'],['Tally',`camera ${air=='SDI'?1:2}`]].map(r=>`<tr><th>${r[0]}</th><td>${r[1]}</td></tr>`).join('');
 const p=P();$('#ml').hidden=!p?.txt;$('#ml').innerHTML=p?.txt?`<h3>${p.t}</h3>`+p.rows.map((r,i)=>`<button data-o="${i}" aria-pressed="${i==S.i}">${r[0]}</button>`).join(''):'';post()}
const post=()=>parent.postMessage({sim:{h:Math.ceil($('main').getBoundingClientRect().height)+36,state:{sw:[...sw],lcd:lcd()}}},'*');
$('#s').onclick=e=>{const b=e.target.closest('.sw');if(b){sw[b.dataset.i-1]^=1;draw()}};$('#w').onclick=e=>{const b=e.target.closest('[data-w]');if(b)go('sw:'+b.dataset.w)};
$('#tabs').onclick=e=>{const b=e.target.closest('[data-tab]');if(b){tab=b.dataset.tab;draw()}};$('#ks').onclick=e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)};
$('#cn').onclick=e=>{const b=e.target.closest('[data-c]');if(b){con[b.dataset.c]^=1;if(b.dataset.c=='sdi'||b.dataset.c=='hdmi')sync();draw()}};
for(const s of ['SDI','HDMI'])$('#f'+s).onchange=e=>{fm[s]=e.target.value;draw()};
$('#ml').onclick=e=>{const b=e.target.closest('[data-o]');if(b){S.i=+b.dataset.o;set();draw()}};
function go(path){const [k,n]=path.split(':');if(k=='home'){tab='sp';home();draw();return true}if(k=='sw'){const v=['AUTO','SDI','HDMI'].indexOf(n);if(v<0)return false;tab='sw';sw[0]=+(v==1);sw[1]=+(v==2);draw();return true}const p=PG[k],i=p?p.rows.findIndex(r=>r[0]==n):-1;if(i<0)return false;tab='sp';open(k,i);draw();return true}
addEventListener('message',e=>{const g=e.data?.guide;if(g?.act)act(g.act);if(g?.go)go(g.go)});home();draw();addEventListener('resize',post);document.fonts?.ready.then(draw);
window.__sim={act,go,state:()=>({S,Q,sw,air,heard:heard(),lcd:lcd()}),con,sync};
}
