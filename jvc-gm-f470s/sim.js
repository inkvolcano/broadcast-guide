/* Working copy of the menus and buttons of the GM-F monitors. Rules from LCT2505-002A-H, pages 10 to 19. */
{
const $=i=>document.getElementById(i),cv=$('c'),M=(/m=(\w+)/.exec(location.hash)||[])[1]||'470';cv.width=1600;cv.height=900;const g=cv.getContext('2d');document.title=`JVC ${NAMES[M]} working menu`;
const copy=(l,path)=>l.map(i=>{const c={...i,path:[...path,i.id].join('>'),v:i.d??null};if(i.o&&i.d!=null&&!i.o.includes(i.d))throw Error('bad start '+c.path);if(i.s){c.s=copy(i.s,[...path,i.id]);c.s.forEach(q=>q.up=c)}return c}),TREE=copy(menuOf(),[]),ALL={};(function w(l){for(const i of l){ALL[i.path]=i;if(i.s)w(i.s)}})(TREE);
const MM='MAIN MENU>',SU='SET-UP MENU>',PS=MM+'PICTURE SETTING>',FS=MM+'FUNCTION SETTING>',DD=FS+'DUAL DISPLAY>',MD=FS+'MULTI DISPLAY>',V=p=>ALL[p].v,INP=['VIDEO','RGB','DVI'];
/* example signals: a video picture on VIDEO, nothing on RGB and a computer picture on DVI */
const FMT={VIDEO:'NTSC',RGB:'NO SYNC',DVI:'1400 x 1050A  60Hz'};
const cam={on:true,main:true,inp:'DVI',vol:10,mute:false,pass:'0000',day:0,h:12,m:5,prog:DAYS.map(()=>({on:false,t:[0,0,0,0]})),st:0,id:0};
let nav=null,bar=0,ask=null,ps=null,tm=null,pr=null,say='',t2=0,t3=0,note='';
const top=()=>nav&&nav[nav.length-1],cur=()=>{const n=top();return n&&n.l.s[n.i]},val=i=>i.s&&!i.pass?null:i.ask==1&&i.n=='reset'||i.ask>1||i.run||i.scr=='prog'||i.pass=='new'?null:i.scr=='time'?`${DAYS[cam.day]} ${p2(cam.h)}:${p2(cam.m)}`:i.n=='COLOR TEMP.'&&i.info?V(PS+'COLOR TEMP.'):i.n=='MODEL'?NAMES[M]:i.v==null?'':typeof i.v=='number'?i.n=='VALUE'&&!i.v?'00':sg(i.v,i):i.v,p2=n=>String(n).padStart(2,'0');
const dual=()=>{const v=V(DD+'MODE');return v&&v!='OFF'&&!multi()?v:0},multi=()=>{const s=V(MD+'MULTI SIZE');if(!s||s=='OFF')return 0;const [a,b]=s.split('*').map(Number);return [a,b,V(MD+'MULTI POSI.')||1]},sub=()=>{const s=V(DD+'SUB. WINDOW');return s&&s!=cam.inp?s:cam.inp=='VIDEO'?'RGB':'VIDEO'};
const status=()=>{cam.st=1;clearTimeout(t2);t2=setTimeout(()=>{cam.st=0;draw()},5000)},wait=()=>{clearTimeout(t3);t3=setTimeout(()=>{if(nav){nav=null;bar=0;ask=ps=tm=pr=null;draw()}},30000)};
const lab=(i)=>[i.n,val(i)];
function view(){if(!cam.on||!cam.main)return {off:true};const n=k=>V(PS+k)||0,v={src:cam.inp,aspect:multi()?'FULL':V(MM+'SIZE SETTING>ASPECT')};
 /* the pictured values are the middle of the example picture */
 v.con=1+(n('CONTRAST')-1)/45;v.bri=1+(n('BRIGHT')-15)/55;v.sat=1+(n('CHROMA')-2)/24;v.hue=(n('PHASE')-1)*1.6;v.bl=1+(n('BACK LIGHT')-4)/60;v.rev=V(SU+'REFRESH>COLOR REVERSE')=='ON';
 v.multi=multi();v.seam=V(MD+'SEAMLESS')=='ON';v.dual=dual();if(v.dual){v.sub=sub();v.size=V(DD+'SIZE');v.hp=V(DD+'H POSITION');v.vp=V(DD+'V POSITION');v.split=V(DD+'SPLIT LINE');v.aspect=v.aspect=='REGULAR'?'REGULAR':'FULL'}
 const ns=V(SU+'SYNC FUNCTION>NO SYNC ACTION');if(cam.inp=='RGB'&&!v.dual){v.back={'GRAY BACK':'#808080',RED:'#c01818',GREEN:'#18a030',BLUE:'#1830c0'}[ns];if(ns=='POWER SAVE'&&!nav)return {off:true,save:1}}
 if(cam.st)v.status=[cam.inp,FMT[cam.inp]];if(cam.id)v.id=p2(V(SU+'REMOTE SYSTEM>ID')||1);if(note)v.note=note;
 if(ps){v.pass={title:'ENTER PASS ID',rows:ps.rows,row:ps.row,i:ps.i};return v}if(tm!=null){v.time={day:DAYS[cam.day],h:p2(cam.h),m:p2(cam.m),i:tm};return v}
 if(pr){v.prog={cur:pr.c,i:pr.i,rows:cam.prog.map((r,j)=>({day:DAYS[j],on:r.on,t:r.t.map(p2)}))};return v}
 if(ask){v.ask=1;return v}
 if(bar){const l=nums(),j=l.indexOf(cur()),i=cur(),r=i.num;v.bar={n:i.n,v:i.v==null?'':i.plain?sg(i.v,i):String(i.v),p:i.v==null||!r?null:(i.v-r[0])/(r[1]-r[0]),up:l[(j-1+l.length)%l.length].n,dn:l[(j+1)%l.length].n};return v}
 if(nav){const r=nav[0],c=[],s=r.l.s[r.i];if(s.s)c.push({rows:s.s.map(lab),cur:nav[1]?nav[1].i:-1,on:!!nav[1]});else if(s.o)c.push({rows:[],cur:0,on:1,opts:s.o,val:s.v});if(nav[2])c.push({rows:nav[2].l.s.map(lab),cur:nav[2].i,on:1,wide:330,at:190});
  const i=cur(),q=c[c.length-1];if(nav.length>1&&i.o&&!i.pass)Object.assign(q,{opts:i.o,val:i.v});v.menu={title:r.l.n,cur:r.i,rows:r.l.s.map(x=>x.s||x.v==null||x.n!='LANGUAGE'?x.n:'LANGUAGE:'+x.v),cols:c}}
 return v}
const nums=()=>top().l.s.filter(i=>i.num||i.num===0);
const esc=s=>String(s).replace(/[&<>]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;'}[c])),pg=p=>[p].flat().map(x=>`<a href="${URLM}#page=${x}" target="_blank" rel="noopener">Manual, page ${x}</a>`).join(' ');
function tip(){let h='';if(!cam.main)h=`<b>Main power off</b><p>The power lamp is dark. The POWER switch is at the back.</p><p>${pg([5,10])}</p>`;else if(!cam.on)h=`<b>Standby</b><p>The power lamp is orange. Press Power on the monitor or ON on the remote control.</p><p>${pg([5,10])}</p>`;
 else if(ps)h=`<b>Password</b><p>${ps.why} Use the number buttons, then OK. ◀ ▶ moves, and CLEAR takes a number away. It is 0000 from the factory.</p><p>${pg(17)}</p>`;
 else if(tm!=null)h=`<b>PRESENT TIME</b><p>◀ ▶ picks the day, hour or minute, and ▲ ▼ changes it. MENU goes back.</p><p>${pg(17)}</p>`;
 else if(pr)h=`<b>PROGRAM SET</b><p>▲ ▼ picks the day. ▶ goes to the check box, the hour and the minute, and there ▲ ▼ changes the value. MENU goes back.</p><p>${pg(17)}</p>`;
 else if(nav){const i=cur(),o=optT(i);h=`<b>${esc(i.id)}</b><p>${esc(i.what)}</p>${o?`<p>Choices: ${esc(o)}</p>`:i.num===0?'<p>The range depends on the signal.</p>':''}${i.w?`<p>${esc(i.w)}</p>`:''}${i.v==null&&(i.o||i.num||i.num===0)?'<p>The manual gives no first value, so it starts empty here.</p>':''}<p>${pg(i.p)}</p>`}
 else h=`<b>Input ${cam.inp}, ${cam.inp=='RGB'?'no signal':'example signal '+FMT[cam.inp]}</b><p>Volume ${cam.vol}${cam.mute?', muted':''}. The range is 0 to 30. Press MENU for the main menu or SET-UP for the set-up menu.</p>`;
 $('tip').innerHTML=(say?`<p><mark>${esc(say)}</mark></p>`:'')+h}
let raf=0,last;function draw(){const st=last=view();raf=raf||requestAnimationFrame(()=>{raf=0;drawScreen(g,1600,900,last)});tip();document.querySelectorAll('[data-l]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l==cam.inp));$('mainp').textContent=cam.main?'Main power off':'Main power on';
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st)),on:cam.on&&cam.main,main:cam.main}}},'*')}
const close=()=>{nav=null;bar=0;ask=ps=tm=pr=null},openT=n=>{close();nav=[{l:TREE.find(t=>t.n==n),i:0}]};
const back=(i)=>{i.v=i.d??null},wipe=l=>{for(const i of l){if(/^(LANGUAGE|SECURITY LOCK|PICTURE MODE)$/.test(i.n)&&!i.s)continue;if(i.s){if(i.n!='SECURITY LOCK')wipe(i.s)}else back(i)}};
const ready=()=>{if(V(SU+'SECURITY LOCK>SECURITY LOCK')=='ON'){ps={rows:[[]],row:0,i:0,k:'on',why:'The Security Lock is on.'}}else if(V(SU+'INFORMATION>STATUS DISPLAY')=='AUTO')status()};
const power=v=>{if(!cam.main){say='The main power is off';return}close();cam.on=v;if(v)ready()};
const input=v=>{if(cam.inp==v)return;cam.inp=v;if(V(SU+'INFORMATION>STATUS DISPLAY')=='AUTO')status()};
function step(i,d){const DU=top().l.id=='DUAL DISPLAY';if(i.id=='PICTURE MODE'&&(dual()||multi())){say='The picture mode cannot change while the Multi Display or the Dual Display is on';return}
 if(i.n=='ASPECT'&&multi()){say='The aspect ratio is fixed to FULL with the Multi Display';return}
 if(/^PORT F/.test(i.n)&&V(SU+'REMOTE SYSTEM>CNT. RJ45 IN')!='SET'){say='Set CNT. RJ45 IN to SET first';return}
 if(i.o){const j=i.v==null?(d>0?0:i.o.length-1):(i.o.indexOf(i.v)+d+i.o.length)%i.o.length;let v=i.o[j];if(/^PORT F/.test(i.n)){let q=j;while(v!='---'&&top().l.s.some(o=>o!=i&&o.v==v)){q=(q+d+i.o.length)%i.o.length;v=i.o[q]}}
  i.v=v;if(DU&&i.n=='MODE'&&v!='OFF'&&multi()){ALL[MD+'MULTI SIZE'].v='OFF';say='The Multi Display and the Dual Display do not work together'}if(i.n=='MULTI SIZE'&&v!='OFF'&&dual())ALL[DD+'MODE'].v='OFF';if(DU&&i.n=='MAIN WINDOW')cam.inp=v;if(i.n=='MUTING')cam.mute=v=='ON';if(i.n=='ASPECT'&&dual()&&v!='REGULAR')i.v='FULL';return}
 if(i.num===0){say=i.mm?'The manual gives MIN, 000 and MAX for this item, and no numbers in between':'The range of this item depends on the signal, so this copy cannot show a value';return}
 if(i.num)i.v=Math.max(i.num[0],Math.min(i.num[1],i.v==null?Math.max(0,i.num[0]):i.v+d))}
function enter(d){const i=cur();if(i.s&&nav.length<3){if(d>0)nav.push({l:i,i:0});return}
 if(i.pass&&d>0){ps=i.pass=='lock'?{rows:[[]],row:0,i:0,k:'lock',why:'Enter the password to switch the lock '+(i.v=='ON'?'off.':'on.')}:{rows:[[]],row:0,i:0,k:'cur',why:'Enter the current password.'};return}if(i.pass)return;
 if(i.scr&&d>0){if(i.scr=='time')tm=0;else pr={c:0,i:0};return}if(i.ask&&d>0){ask=i;return}if(i.run&&d>0){say=i.run;return}if(i.info){say='This item only shows a value, and this copy has none to show';if(i.n=='MODEL'||i.n=='COLOR TEMP.')say='';else if(/ADDRESS|MASK|GATEWAY|DNS/.test(i.n)&&i.n!='MAC ADDRESS')say='The manual does not picture this input screen, so this copy leaves it out';return}
 if((i.num||i.num===0)&&!bar){bar=1}step(i,d)}
function okPass(){const r=ps.rows[ps.row];if(r.filter(x=>x!=null).length<4){say='Enter four numbers';return}const c=r.join('');
 if(ps.k=='on'){if(c==cam.pass){ps=null;say='The monitor is ready'}else{say='That is not the password';ps.rows=[[]];ps.i=0}return}
 if(ps.k=='lock'){if(c==cam.pass){const i=ALL[SU+'SECURITY LOCK>SECURITY LOCK'];i.v=i.v=='ON'?'OFF':'ON';say='The Security Lock is '+i.v;ps=null}else{say='That is not the password';ps.rows=[[]];ps.i=0}return}
 if(ps.k=='cur'){if(c==cam.pass)ps={rows:[[],[]],row:0,i:0,k:'new',why:'Enter the new password, and then again on the second line.'};else{say='That is not the password';ps.rows=[[]];ps.i=0}return}
 if(ps.row==0){ps.row=1;ps.i=0;return}if(c==ps.rows[0].join('')){cam.pass=c;say='The password is changed'}else{note='PASS ID NG!';setTimeout(()=>{note='';draw()},3000)}ps=null}
const locked=c=>V(SU+'CONTROL LOCK')=='ON'&&/^m:/.test(c)&&c!='m:setup';
function act(a){say='';if(locked(a)){say='CONTROL LOCK is ON, so the buttons on the monitor do nothing. Use the remote control or SET-UP MENU';draw();return}
 const c0=a.replace(/^m:/,''),c=c0.split(':')[0],v=c0.includes(':')?c0.slice(c0.indexOf(':')+1):undefined;wait();
 if(c=='main'){cam.main=v?v=='ON':!cam.main;close();if(cam.main&&cam.on)ready();draw();return}
 if(c=='power'){power(v?v=='ON':!cam.on);draw();return}if(c=='close'){cam.main=cam.on=true;close();cam.id=0;draw();return}
 if(c=='setv'){const n=v.lastIndexOf('='),i=ALL[v.slice(0,n)],q=v.slice(n+1);i.v=i.num?+q:q;draw();return}
 if(!cam.on||!cam.main){say='The monitor is off';draw();return}
 if(ps){if(c=='num'){ps.rows[ps.row][ps.i]=v;if(ps.i<3)ps.i++}else if(c=='clear')ps.rows[ps.row][ps.i]=null;else if(c=='left')ps.i=Math.max(0,ps.i-1);else if(c=='right')ps.i=Math.min(3,ps.i+1);else if(c=='ok')okPass();else if(c=='menu'&&ps.k!='on')ps=null;else if(ps.k=='on')say='Only the password and power off work now';draw();return}
 if(tm!=null){const d=c=='up'?1:c=='down'?-1:0;if(c=='right')tm=Math.min(2,tm+1);else if(c=='left')tm=Math.max(0,tm-1);else if(d){if(tm==0)cam.day=(cam.day+d+7)%7;else if(tm==1)cam.h=(cam.h+d+24)%24;else cam.m=(cam.m+d+60)%60}else if(c=='menu')tm=null;draw();return}
 if(pr){const d=c=='up'?1:c=='down'?-1:0,r=cam.prog[pr.c];if(c=='right')pr.i=Math.min(5,pr.i+1);else if(c=='left')pr.i=Math.max(0,pr.i-1);else if(d){if(pr.i==0)pr.c=(pr.c-d+7)%7;else if(pr.i==1)r.on=!r.on;else{const n=pr.i%2?60:24,j=pr.i-2;r.t[j]=(r.t[j]+d+n)%n}}else if(c=='menu'){if(pr.i)pr.i=0;else pr=null}draw();return}
 if(ask){if(c=='right'){const i=ask,n=i.ask;ask=null;if(n==3)wipe(TREE);else if(n==2)wipe(TREE[1].s);else if(i.n=='reset')wipe(i.up.s);else back(i);if(n==3||n==2){say='The settings are back to where this copy starts'}else say='Done'}else if(c=='up'||c=='down'||c=='menu')ask=null;draw();return}
 switch(c){
 case 'menu':if(bar)bar=0;else if(nav)nav.length>1?nav.pop():nav=null;else openT('MAIN MENU');break;
 case 'setup':if(nav&&nav[0].l.n=='SET-UP MENU')close();else openT('SET-UP MENU');break;
 case 'up':case 'down':if(!nav)break;{const d=c=='up'?-1:1,n=top();if(bar){const l=nums(),j=l.indexOf(cur());n.i=n.l.s.indexOf(l[(j+d+l.length)%l.length])}else n.i=(n.i+d+n.l.s.length)%n.l.s.length}break;
 case 'left':case 'right':{const d=c=='left'?-1:1;if(nav)enter(d);else if(/^m:/.test(a)){cam.vol=Math.max(0,Math.min(30,cam.vol+d));cam.mute=false}break}
 case 'vol':cam.vol=Math.max(0,Math.min(30,cam.vol+ +v));cam.mute=false;break;
 case 'mute':cam.mute=!cam.mute;ALL[MM+'AUDIO SETTING>MUTING'].v=cam.mute?'ON':'OFF';say=cam.mute?'The sound is off':'The sound is back';break;
 case 'in':close();input(v);break;case 'innext':close();input(INP[(INP.indexOf(cam.inp)+1)%3]);break;
 case 'aspect':{close();const i=ALL[MM+'SIZE SETTING>ASPECT'];if(multi())say='Fixed to FULL with the Multi Display';else if(dual()){i.v=i.v=='REGULAR'?'FULL':'REGULAR'}else i.v=i.o[(i.o.indexOf(i.v)+1)%5];say=say||'Aspect ratio '+i.v;break}
 case 'picture':{close();const i=ALL[PS+'PICTURE MODE'];if(dual()||multi())say='The picture mode cannot change while the Multi Display or the Dual Display is on';else{i.v=i.o[(i.o.indexOf(i.v)+1)%3];say='Picture mode '+i.v}break}
 case 'display':close();status();break;
 case 'pip':case 'pbp':{close();const i=ALL[DD+'MODE'],q=c.toUpperCase();if(multi()){say='The Dual Display does not work with the Multi Display';break}i.v=i.v==q?'OFF':q;break}
 case 'idon':close();cam.id=1;say='Enter the ID with the number buttons and press OK';break;case 'idoff':cam.id=0;break;case 'ok':if(cam.id){cam.id=0;say='Now only the monitor with that ID listens'}break;case 'num':if(!cam.id)say='The number buttons work with the password and the ID';break;
 }draw()}
function go(path){cam.main=cam.on=true;say='';close();const it=ALL[path];if(!it){draw();return}const ch=[];for(let i=it;i;i=i.up)ch.unshift(i);if(ch.length==1){openT(it.n)}else{nav=[];for(let n=0;n<ch.length-1;n++)nav.push({l:ch[n],i:ch[n].s.indexOf(ch[n+1])});if(it.s)nav.push({l:it,i:0})}wait();draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',()=>{if(!cam.main)act('main:ON');else if(!cam.on)act('power:ON');else act(nav?'down':'menu')});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Escape:'menu',m:'menu',M:'menu',Enter:'ok'}[e.key]||(/^\d$/.test(e.key)?'num:'+e.key:0);if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('500 20px Barlow').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return nav}};
}
