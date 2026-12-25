/* F-1 practice panel: a working copy of the buttons, the display, the menu and the picture on a VGA screen. */
{
const S=F1M.init(),M=F1M,D=F1D,$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),cp=o=>JSON.parse(JSON.stringify(o));Object.assign(S,{ext:0,ls:['',''],rn:'',free:'101.3GB',pcs:0});
const K=(a,t,l='',x)=>`<button class="k" data-a="${a}"${x?` aria-label="${x}"`:''}>${l?`<small>${l}</small>`:''}${t}</button>`,G=(t,h)=>`<div class="g"><h3>${t}</h3><div>${h}</div></div>`,B=(a,t)=>`<button class="b" data-a="${a}" data-p="${a}" aria-pressed="false">${t}</button>`,R=(k,t)=>`<label>${t}<input type="range" data-k="${k}" min="0" max="1" step="0.01"></label>`;
$('#a').innerHTML=`<div class="unit"><div class="c"><div class="lt" data-l="power" title="POWER light"></div>${K('power','⏻','POWER')}<div class="st"><span>HDV<i data-l="hdv"></i></span><span>DV<i data-l="dv"></i></span><span>CH3/4<i data-l="ch"></i></span></div></div>
<div class="d"><canvas id="lc" width="896" height="448" role="img" aria-label="Display of the F-1"></canvas></div>
<div class="c"><div class="lt" data-l="rec" title="REC light"></div>${K('rec','<span class="r">●</span>','REC','REC')}${K('stop','■','STOP','STOP')}${K('disp','DISPLAY')}</div>
<div class="full rw">${K('menu','MENU')}${K('up','|◀◀','▲','Previous, up')}${K('down','▶▶|','▼','Next, down')}${K('enter','▶/II','ENTER','Play, pause, ENTER')}</div></div>
<p id="note" aria-live="polite"></p><div id="why"></div>
<div class="set">${G('On the i.LINK socket',B('src:HDV','HDV camera')+B('src:DV','DV camera')+B('src:VC','VC-50HD')+B('src:none','Nothing'))}${G('Camera',B('crec','Camera records'))}
${G('GAIN switch',B('gain:MIC','MIC')+B('gain:-20dB','-20dB')+B('gain:LINE','LINE'))}${G('Other switches on the side',B('sw:hold','HOLD')+B('sw:p48','+48V')+B('sw:ch','CH3/4'))}
<div class="g">${R('c3','CH3 level')}${R('c4','CH4 level')}</div><div class="g">${R('ph','PHONES level')}</div>
${G('Around the F-1',B('cover','Rear cover open')+B('disk','Drive in'))}${G('Also',B('pc','PC on USB')+B('bat','On batteries')+B('hold4','Hold POWER 4 s'))}</div>
<div class="g"><h3>VGA screen on DISPLAY OUT, with a mouse on USB (HOST)</h3><div class="vg"><canvas id="vc" width="1200" height="900" role="img" aria-label="Picture on the VGA screen"></canvas><div id="hit"></div></div></div>`;
let tm={msg:0,off:0,idle:0,pre:0},foc='',last='';
const say=(t,n=25)=>{S.msg=t;tm.msg=n},note=t=>S.note=t,file=()=>D.file(S),files=()=>S.fs[S.fo].c,V=S.V,busy=()=>S.mode=='rec';
const day=()=>V['920'].slice(0,10).replace(/\//g,'-'),newName=l=>{for(let i=0;i<1000;i++){const n='F1_'+String(i).padStart(3,'0');if(!l.some(f=>f.n==n))return n}};
function addFolder(){const d=day();for(let i=0;i<100;i++){const n=d+'_'+String(i).padStart(2,'0');if(!S.fs.some(f=>f.n==n)){S.fs.push({n,c:[]});S.fo=S.fs.length-1;S.fi=0;return n}}}
const stamp=()=>V['920'].replace(/\//g,'-');
function stop(){if(busy()){const l=V['060']=='Loop Rec'?(S.fs.find(f=>f.n=='+LoopRec')||S.fs[S.fs.push({n:'+LoopRec',c:[]})-1]).c:files(),au=S.sw.ch,v=S.src!='none';l.push({n:S.rn,len:Math.max(1,S.cnt),tc:S.t0,k:v&&au?'av':v?'v':'a',f:S.src=='DV'||S.src=='VC'&&/^DV/.test(V['201'])?'DV':'HDV',w:V['300']});if(l==files())S.fi=l.length-1;note(`Stopped. File ${S.rn} is ready${V['060']=='Loop Rec'?' in the folder +LoopRec':''}.`);S.mode='stby';S.cnt=0;return 1}
 if(S.mode!='stby'){S.mode='stby';S.cnt=0;note('Playback stopped.');return 1}}
function rec(){if(busy()){say('Now Marking...',10);note(`You pressed REC while recording, so the F-1 writes a marker file, ${S.rn}.txt, with the timecode and the counter.`);return}
 if(S.cover)return say('Rear cover is opened.',40),note('Close the rear cover first.');if(!S.disk)return say('Media is not exist',40),note('Switch off, put the removable drive in, and switch on again.');
 if(S.src=='none'&&!S.sw.ch)return note('Nothing comes in: there is no HDV or DV signal, and the CH3/4 switch is off. The F-1 does not start.');
 stop();S.mode='rec';S.cnt=0;S.mn=null;const lp=V['060']=='Loop Rec',L=lp?S.fs.find(f=>f.n=='+LoopRec')?.c||[]:files();S.rn=newName(L);S.t0=D.tcv(S)||0;if(lp){S.ls=[S.ls[0]||stamp(),stamp()]}if(V['060']=='Pre Rec')S.cnt=90;note((V['060']=='Pre Rec'?'Recording, with the three seconds from before you pressed REC.':lp?'Loop recording. The display now shows the oldest and the newest file. DISPLAY does nothing here.':S.src=='none'?'Recording sound only.':'Recording.')+' Press STOP to end.')}
function play(){if(busy())return note('Press STOP first.');if(S.mode=='play'){S.mode='pause';return note('Paused.')}if(S.mode=='pause'){S.mode='play';return note('Playing.')}const f=file();if(!f)return note('This folder is empty.');if(!S.disk)return say('Media is not exist',40);const v=S.src=='VC'?(/^DV/.test(V['201'])?'DV':'HDV'):S.src;
 if(f.k!='a'&&v!='none'&&v!=f.f)return say('Format Disagreement.',40),note(`This file is ${f.f}. Set the camera to ${f.f} too.`);S.mode='play';S.cnt=0;note(v=='none'?'Playing. The picture goes out on i.LINK, but nothing is connected there.':'Playing. You see the picture on the camera. The recorded CH3 and CH4 sound comes out of PHONES.')}
const step=d=>{const n=files().length;if(busy()||!n)return;const p=S.mode!='stby';S.mode='stby';S.cnt=0;S.fi=Math.max(0,Math.min(n-1,S.fi+d));if(p)play();note(`File ${file().n}.`)};
/* ---------- menu ---------- */
const enterPage=()=>{const o=D.open(S),k=D.key(S);if(o.kind=='opt')S.mn.sel=Math.max(0,o.o.indexOf(V[k]));else if(o.kind=='fold')S.mn.sel=S.fo;else S.mn.sel=0;S.mn.buf=V[k]},back=()=>{S.mn.lv==2?(S.mn.lv=1,S.mn.sel=S.mn.sub):(S.mn.lv=0)};
const wrap=(v,d,a,b)=>v+d>b?a:v+d<a?b:v+d,p2=(v,n=2)=>String(v).padStart(n,'0');
function move(d){const n=S.mn;if(!n.lv){n.i=Math.max(0,Math.min(D.list(S).length-1,n.i+d));return}const o=D.open(S),C=D.opts(S);if(C){n.sel=Math.max(0,Math.min(C.length-1,n.sel+d));return}const u=-d;
 if(o.kind=='num')n.buf=Math.max(o.r[0],Math.min(o.r[1],n.buf+u));else if(o.kind=='dig'){const b=[...n.buf];b[n.sel]=wrap(+b[n.sel],u,0,9);n.buf=b.join('')}
 else if(o.kind=='tc'){const b=n.buf.split(':');b[n.sel]=p2(wrap(+b[n.sel],u,0,[23,59,59,29][n.sel]));n.buf=b.join(':')}
 else if(o.kind=='date'){const b=n.buf.split(/[\/ :]/).map(Number),r=[[2000,2099],[1,12],[1,new Date(b[0],b[1],0).getDate()],[0,23],[0,59],[0,59]][n.sel];b[n.sel]=wrap(b[n.sel],u,...r);b[2]=Math.min(b[2],new Date(b[0],b[1],0).getDate());n.buf=`${b[0]}/${p2(b[1])}/${p2(b[2])} ${p2(b[3])}:${p2(b[4])}:${p2(b[5])}`}}
const itcStart=()=>{const [h,m,s,f]=V['111'].split(':').map(Number);return ((h*60+m)*60+s)*30+f};
function enter(){const n=S.mn;if(!n.lv){const o=D.cur(S);if(o.kind=='do'){if(o.no=='011'){const f=addFolder();note(`New folder ${f}. It is now the chosen folder.`)}else if(V['100']=='External')note('This only works when TimeCode Mode is Internal Rec Run or Internal Free Run.');else{S.itc=itcStart();note('The F-1’s own timecode is back at '+V['111']+'.')}return}
  if(o.no=='005'&&!file())return note('There is no file to delete in this folder.');n.lv=1;n.sub=null;return enterPage()}
 const o=D.open(S),k=D.key(S);
 if(o.kind=='sub'){n.sub=n.sel;n.lv=2;if(o.sub[n.sub].kind=='np'&&V['700/0']=='DHCP'&&n.sub>0&&n.sub<4)note('Not used now: with DHCP the router gives the address.');return enterPage()}
 if(o.kind=='np')return back();
 if(o.kind=='opt'){const v=o.o[n.sel];V[k]=v;note(`${o.n} is now ${v}.`);if(k=='201'&&/8\/2/.test(v)){V['061']='60 min';note('Codec Mode is now '+v+'. Loop Length goes to 60 min with this choice.')}if(k=='201'&&S.src=='VC')note(S.note+' The F-1 may need a restart.');if(k=='100'&&v!='External')S.itc=S.itc||itcStart();return back()}
 if(o.kind=='num'){V[k]=n.buf;note(`${o.n} is now ${n.buf}.`);return back()}
 if(o.kind=='fold'){S.fo=n.sel;S.fi=0;note(`Folder ${S.fs[S.fo].n} is chosen.`);return back()}
 const L={dig:3,tc:4,date:6}[o.kind];if(L){if(n.sel<L-1){n.sel++;return}V[k]=n.buf;if(k=='111'&&V['100']!='External')S.itc=itcStart();note(`${o.n} is set.`);return back()}
 if(n.sel){note('Nothing changed.');return back()}
 if(o.no=='005'){const f=files().splice(S.fi,1)[0];S.fi=Math.max(0,Math.min(S.fi,files().length-1));note(`File ${f.n} is deleted.`);return back()}
 if(o.no=='012'){const f=S.fs.splice(S.fo,1)[0];S.fo=Math.max(0,S.fo-1);S.fi=0;if(!S.fs.length)addFolder();note(`Folder ${f.n} is deleted.`);return back()}
 if(o.no=='999'){Object.keys(V).forEach(k=>delete V[k]);Object.assign(V,M.vals());note('All settings are back to the factory settings.');return back()}
 if(o.usb){note('There is no USB drive here. On the F-1 the work starts now.');return back()}
 if(/Clear|Format/.test(o.n)){S.fs=[];addFolder();S.ls=['',''];note(o.n[0]=='C'?'Everything is deleted. There is one new folder.':'The drive is empty again, with one new folder. On the F-1 this takes about 50 minutes: never switch off meanwhile.')}else note('On the F-1 the check of the drive runs now.');back()}
/* ---------- buttons ---------- */
function on(){S.pw=1;S.blank=0;S.mode='stby';S.cnt=0;S.mn=S.msg=null;S.pc=0;if(V['100']=='Internal Free Run'&&!S.itc)S.itc=itcStart();note('The F-1 is on. A camera on i.LINK can take up to 10 seconds to be recognized.')}
function off(t){stop();S.pw=0;S.mn=S.msg=null;S.pc=0;tm.off=0;note(t||'The F-1 is off.')}
function act(a){const [c,x]=a.split(/:(.*)/s);tm.idle=0;S.note='';const key=/^(power|disp|stop|rec|menu|up|down|enter)$/.test(c);
 if(key&&S.pw&&S.blank){S.blank=0}
 if(c=='power'){if(!S.pw)on();else if(S.sw.hold)note('HOLD is on, so POWER does nothing.');else if(tm.off>0)off();else if(S.pc)note('Disconnect the PC first.');else{say('Power off.',50);tm.off=50;note('Press POWER again within five seconds to switch off.')}return post()}
 if(c=='hold4'){if(S.pw)off('Switched off by holding POWER for four seconds. Only for an emergency.');return post()}
 if(key&&!S.pw){note('Switch the F-1 on first.');return post()}
 if(key&&c!='disp'&&S.sw.hold){note('HOLD is on, so this button does nothing.');return post()}
 if(key&&S.pc==1){if(c=='up'||c=='down')S.pcs=+(c=='down');if(c=='enter'){S.pc=S.pcs?0:2;S.mn=null;note(S.pc?'The drive of the F-1 now shows up on the PC as F1-HD120.':'The PC stays disconnected.')}return post()}
 if(key&&S.pc==2){note('A PC is connected. Remove the drive safely on the PC first.');return post()}
 if(key&&S.msg&&c!='rec'){S.msg=null;tm.off=0}
 switch(c){
 case'disp':if(busy()&&V['060']=='Loop Rec')note('During loop recording the display does not change.');else if(!S.mn){S.scr=(S.scr+1)%3;note(['Home screen: total time large, timecode small.','Home screen: timecode large, total time small.','Audio Level screen: level of AUDIO IN.'][S.scr])}break;
 case'stop':{const w=busy();stop();if(w&&V['001']=='Sync'){V['001']='Disable';note(S.note+' You stopped it by hand, so Sync Rec is now Disable.')}break}
 case'rec':if(!S.mn||busy())rec();else{S.mn=null;rec()}break;
 case'menu':if(busy()){note('The menu does not open while recording.');break}if(S.mn){if(S.mn.lv)note('Closed. A change that you had not confirmed is lost.');S.mn=null}else{if(S.mode!='stby')stop();S.mn={i:0,lv:0,sub:null,sel:0,buf:null}}break;
 case'up':S.mn?move(-1):step(-1);break;case'down':S.mn?move(1):step(1);break;case'enter':S.mn?enter():play();break;
 case'src':{if(busy())stop();const n=S.mn&&D.cur(S)?.no;S.src=x;S.crec=0;if(S.mode!='stby')stop();if(S.mn){const i=D.list(S).findIndex(o=>o.no==n);if(i<0)S.mn.lv=0;S.mn.i=Math.max(0,i)}note(x=='none'?'Nothing on i.LINK. With the CH3/4 switch on, the F-1 can still record sound.':x=='VC'?'A VC-50HD brings an SDI signal to the F-1. Its menu now also shows items 200 and 201.':`${x} camera connected. The ${x} light comes on.`);break}
 case'crec':if(S.src=='none'){note('Connect a camera first.');break}S.crec^=1;note(S.crec?'The camera records.':'The camera stopped.');if(V['001']=='Sync'&&S.pw&&!S.pc){if(S.crec&&!busy())rec();else if(!S.crec&&busy())stop()}else if(S.crec)note('The camera records. With Sync Rec on Sync, the F-1 would start by itself.');break;
 case'sw':S.sw[x]^=1;note(x=='hold'?S.sw.hold?'HOLD on: all buttons except DISPLAY are blocked.':'HOLD off.':x=='p48'?S.sw.p48?'48 volts on AUDIO IN. Only for condenser microphones that need it.':'+48V off.':S.sw.ch?'CH3/4 on: sound from AUDIO IN is recorded too.':'CH3/4 off: only the camera signal is recorded.');break;
 case'gain':S.sw.gain=x;note({MIC:'For a microphone.','-20dB':'For a loud microphone: 20 dB less.',LINE:'For a mixer or other line output.'}[x]);break;
 case'kn':{const [k,v]=x.split(':');S.kn[k]=+v;break}
 case'cover':S.cover^=1;if(S.cover&&S.pw){if(busy())stop();say('Rear cover is opened.',40)}note(S.cover?'The rear cover is open. The F-1 can not record now.':'The rear cover is closed.');break;
 case'disk':if(!S.cover){note('Open the rear cover first.');break}if(S.pw){note('Switch the F-1 off before you take the drive out or put it in.');break}S.disk^=1;note(S.disk?'The drive is in.':'The drive is out.');break;
 case'bat':S.bat=S.bat?0:3;note(S.bat?'On batteries: the plug sign becomes a battery.':'On the AC adaptor.');break;
 case'pc':if(!S.pw){note('Switch the F-1 on first, then connect the PC.');break}if(busy())stop();S.pc=S.pc?0:1;S.pcs=0;S.mn=null;note(S.pc?'The F-1 asks if you want to connect the PC.':'The PC is disconnected.');break;
 case'fold':if(!busy()&&S.pw){stop();S.fo=+x;S.fi=0}break;case'file':if(!busy()&&S.pw&&files()[+x]){stop();S.fi=+x}break;case'rad':V['850']=x;break;
 default:throw Error('unknown '+a)}
 post()}
function go(id){const [t,x,y]=id.split('/');if(!S.pw)on();S.pc=0;S.msg=null;S.blank=0;S.note='';if(busy()||S.mode!='stby')stop();S.note='';if(t=='home'){S.mn=null;S.scr=+x}else if(t=='m'){let i=D.list(S).findIndex(o=>o.no==x);if(i<0&&/^20[01]$/.test(x)){S.src='VC';i=D.list(S).findIndex(o=>o.no==x);note('Shown because a VC-50HD is on i.LINK.')}if(i<0)throw Error(id);S.mn={i,lv:0,sub:null,sel:0,buf:null};const o=D.cur(S);if(o.kind!='do'){if(x=='005'&&!file())return;S.mn.lv=1;enterPage();if(y!=null){if(!o.sub[+y])throw Error(id);S.mn.sub=+y;S.mn.lv=2;enterPage()}}}else throw Error(id)}
/* ---------- drawing ---------- */
const lx=$('#lc').getContext('2d'),vx=$('#vc').getContext('2d');let hs='';
const lit={power:'#35c9d8',rec:'#ff4338',hdv:'#ff7a5c',dv:'#ff7a5c',ch:'#ff7a5c'};
function draw(){D.lcd(lx,0,0,896,448,S);vx.setTransform(1.5,0,0,1.5,0,0);const H=D.vga(vx,S),h=H.map(([x,y,w,h,a,n])=>`<button data-a="${a}" style="left:${x/8}%;top:${y/6}%;width:${w/8}%;height:${h/6}%">${esc(n)}</button>`).join('');if(h!=hs){hs=h;const f=document.activeElement?.dataset?.a;$('#hit').innerHTML=h;if(f)$(`#hit [data-a="${f}"]`)?.focus({preventScroll:true})}
 const l=D.leds(S);document.querySelectorAll('[data-l]').forEach(e=>e.style.background=l[e.dataset.l]?lit[e.dataset.l]:'')}
const press=()=>{const P={['src:'+S.src]:1,['gain:'+S.sw.gain]:1,'sw:hold':S.sw.hold,'sw:p48':S.sw.p48,'sw:ch':S.sw.ch,crec:S.crec,cover:S.cover,disk:S.disk,pc:S.pc,bat:S.bat};document.querySelectorAll('[data-p]').forEach(b=>b.setAttribute('aria-pressed',!!P[b.dataset.p]))};
const pg=p=>`<p>${p.map(n=>`<a href="${M.url(n)}" target="_blank" rel="noopener">${M.label(n)}</a>`).join(' ')}</p>`;
function why(){let h;if(S.pw&&S.mn){const o=S.mn.lv?D.open(S):D.cur(S),t=M.opt(o);h=`<b>${esc(o.no?o.no+' '+o.n:o.n)}</b><p>${esc(o.what)}</p>${t?`<p class="o">${esc(t)}</p>`:''}${pg(o.p)}`}
 else h=`<b>Practice panel</b><p>Press REC, or open MENU. ▲ and ▼ choose, ENTER confirms, MENU goes back. The time runs, but there is no real picture or sound here.</p>${pg([12,20,27])}`;if($('#why').innerHTML!=h)$('#why').innerHTML=h}
const send=()=>parent.postMessage({sim:{h:document.documentElement.scrollHeight+4,state:{...cp(S),L:D.leds(S)}}},'*');
function post(){draw();press();$('#note').textContent=S.note;why();send()}
/* 10 steps per second, 30 frames per second */
let n=0;function loop(){n++;if(!S.pw)return;let m=0;S.ext=(S.ext+3)%2592000;const run=busy(),im=V['100'];if(im=='Internal Free Run'||im=='Internal Rec Run'&&run)S.itc=(S.itc+3)%2592000;
 const g=S.sw.gain=='-20dB'?.45:1;['c3','c4'].forEach((k,i)=>{const v=S.kn[k]*g*1.25*(.62+.38*Math.abs(Math.sin(n/(5+i*2)+i)));S.lev[i]=v;S.peak[i]=n%25==0?v:Math.max(S.peak[i],v)});
 if(tm.msg>0&&!--tm.msg&&S.msg){S.msg=null;m=1}if(tm.off>0)tm.off--;
 if(run){S.cnt+=3;m=1;const L=V['060']=='Loop Rec'&&parseInt(V['061'])*1800;if(L&&S.cnt>=L){stop();rec()}}
 if(S.mode=='play'){S.cnt+=3;m=1;const f=file();if(!f)stop();else if(S.cnt>=f.len){S.cnt=0;const q=V['400'],l=files().length;if(q=='Single')stop();else if(q!='Single Repeat'){if(S.fi<l-1)S.fi++;else if(q=='Sequential')stop();else S.fi=0}post();return}}
 const t=parseInt(V['801']);if(t&&!S.blank&&++tm.idle>=t*10){S.blank=1;post();return}
 if(S.mn||S.pc||S.blank)return m?send():0;if(m||S.scr||S.src!='none'||im!='External'){draw();send()}}
setInterval(()=>{if(!document.hidden)loop()},100);
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
document.addEventListener('input',e=>{const t=e.target;if(t.dataset.k){S.kn[t.dataset.k]=+t.value;send()}});
const sync=()=>document.querySelectorAll('[data-k]').forEach(i=>i.value=S.kn[i.dataset.k]);
addEventListener('message',e=>{const q=e.data?.guide;if(!q)return;if(q.act){act(q.act);sync()}if(q.go){go(q.go);post()}});
let W=innerWidth;addEventListener('resize',()=>{if(innerWidth!=W){W=innerWidth;send()}});window.__sim={act,go,post,S,loop,tm};sync();post();document.fonts?.ready.then(post);
}
