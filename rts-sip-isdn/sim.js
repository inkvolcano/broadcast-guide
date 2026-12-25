/* Working front panel of the RTS SIP-ISDN, after chapter 4 and the menu maps (pages 19 to 24, 67 to 73). Only screens that the manual pictures appear in the display; other settings are explained below it. PDF page = printed page. */
(()=>{const $=i=>document.getElementById(i),MAN='https://products.rtsintercoms.com/download/100538',MM=SIPMENU,cx=$('c').getContext('2d');
let st,tm=[],press='',lastK='',lastT=0,mi=0;
const say=(t,x,p)=>$('say').innerHTML=`<h3>${t}</h3><p>${x}</p>`+(p?`<small>Manual: ${[].concat(p).map(n=>`<a href="${MAN}#page=${n}" target="_blank" rel="noopener">page ${n}</a>`).join(', ')}</small>`:'');
const wait=(f,ms)=>tm.push(setTimeout(()=>{f();draw()},ms));
const esc=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function ask(t,a){const e=$('ask');e.hidden=0;e.innerHTML=`<div>${esc(t)}</div>`+a.map((b,i)=>`<button data-a="${i}">${b[0]}</button>`).join('');ask.a=a}
const unask=()=>{$('ask').hidden=1;ask.a=null};
function reset(){tm.forEach(clearTimeout);tm=[];st={scr:'home',path:[],sel:0,num:'',q:'',up:1,names:[{n:'Emma Flemming',t:''},{n:'John Updike',t:''},{n:'Mark Smith',t:''},{n:'Mauro Picotto',t:''}],pre:['ISDN','DIGITAL','PRESET-3'],quick:{},redial:[],ch:[{st:'disc'},{st:'disc'}],line:0,set:{},dirty:0,lock:0,arm:0};unask()}
const cur=()=>{let m=MM.ROOT;for(const i of st.path)m=m.i[i];return m};
const found=()=>st.names.filter(n=>n.n.toLowerCase().startsWith(st.q.toLowerCase())),fpre=()=>st.pre.filter(n=>n.toLowerCase().startsWith(st.q.toLowerCase()));
const TIME='09:40',num=o=>o.t||'',S=c=>({t:c.name||c.num||'',a:'Tel',big:{disc:'DISC',dial:'DIALLING',in:'CALLIN'}[c.st],st:c.st,r:0,tr:-17});
function screen(){const s=st.scr,L=st.lock?0:1;
 if(s=='home')return {v:'home',s1:'NAMES',s2:'MENU',mid:TIME,light:L};
 if(s=='menu'){const m=cur();if(m.o){const c=st.set[st.path.join()]??m.o.indexOf(m.d);return {v:'list',title:m.n,items:m.o,sel:st.sel,ticks:m.o.map((_,i)=>i==c),s1:'OK',s2:'SELECT'}}return {v:'list',title:m.n,no:String(st.sel+1),items:m.i.map(a=>a.n),sel:st.sel,s1:'BACK',s2:'SELECT'}}
 if(s=='num')return {v:'edit',title:'Number',text:st.num,s1:'DELETE',mid:'123',s2:'OPTS'};
 if(s=='names'||s=='redial'){const l=s=='names'?found().map(n=>n.n):st.redial.map(r=>r.name||r.num).filter(n=>n.toLowerCase().startsWith(st.q.toLowerCase()));return {v:'find',title:'Search',text:st.q,items:l,sel:st.sel,s1:st.q?'DELETE':'BACK',mid:st.up?'ABC':'abc',s2:s=='names'?'OPTS':''}}
 if(s=='presets')return {v:'find',title:'Presets',text:st.q,items:fpre(),sel:st.sel,s1:st.q?'DELETE':'BACK',mid:st.up?'ABC':'abc',s2:'OPTS'};
 if(s=='nopt'||s=='popt'||s=='dopt'){const i=opts();return {v:'list',title:'Options',no:String(st.sel+1),items:i,sel:st.sel,s1:'BACK',s2:'SELECT'}}
 if(s=='quick')return {v:'list',title:'Save as Quickdial',no:String(st.sel+1),items:[...'0123456789'].map(d=>`KEY '${d}'`),sel:st.sel,s1:'BACK',s2:'SELECT'};
 if(s=='ename')return {v:'edit',title:'Name',text:st.edit.n,s1:'DELETE',mid:st.up?'ABC':'abc',s2:'OK'};
 if(s=='enum')return {v:'edit',title:'Number',text:st.edit.t,s1:'DELETE',mid:'123',s2:'OK'};
 if(s=='stat')return {v:'stat',c:st.ch.map(S),sel:st.line,s1:'LINE',mid:TIME,s2:'OPTS'}}
const opts=()=>st.scr=='popt'?MM.PRE:st.scr=='dopt'?['New Entry','Save as Quickdial']:MM.NAMES;
function draw(){const q=screen();SIPLCD.draw(cx,q);$('c').setAttribute('aria-label','Display: '+[q.title,q.text,...(q.items||[]).slice(0,6),q.s1,q.s2].filter(Boolean).join(', '));try{parent.postMessage({sim:{h:0,state:{lcd:q,k:press}}},'*')}catch(e){}}
const to=(s,o={})=>{Object.assign(st,{scr:s,sel:0},o);unask()};
const home=()=>{to('home',{path:[],q:'',num:''});say('Main screen','NAMES opens the phone book, MENU the settings. Type a number to call. OK shows the lines.',[16,21])};
const pageOf=m=>{const a=m.i?m.i[st.sel]:null;return a};
function hint(){const m=cur();if(m.o)return say(m.n,m.w+(m.d?` Standard: ${m.d}.`:'')+' SELECT puts the tick, OK confirms.',m.p);const a=pageOf(m);if(a)say(a.n,(a.w||'')+(a.i||a.o||a.act?'':' The manual does not show the screen for this one, so it stays closed here.'),a.p)}
function open(i){const m=cur();if(m.o)return;const a=m.i[i];if(!a)return;st.sel=i;if(a.act){to('presets',{q:'',up:1});return say('Presets','OK loads the marked preset at once. OPTS has more choices.',[24,70])}if(!a.i&&!a.o)return hint();st.path.push(i);st.sel=a.o?Math.max(0,st.set[st.path.join()]??a.o.indexOf(a.d)):0;hint()}
const back=()=>{if(!st.path.length)return leave();st.sel=st.path.pop();hint()};
function leave(){if(!st.dirty)return home();ask('Save settings?',[['Yes',()=>{st.dirty=0;home();say('Settings stored','They stay after you switch the unit off.',20)}],['No',()=>{st.dirty=0;st.set={...st.old};home()}]]);say('Save settings?','The unit asks this when you leave the menu after a change. The manual does not picture this question, so it stands below the panel.',20)}
/* ---------- calls ---------- */
const chan=(c,l)=>c.st!='disc'&&l;
function dial(n,name){const f=st.ch[st.line].st=='disc'?st.line:st.ch[1-st.line].st=='disc'?1-st.line:-1;if(f<0)return say('Both lines are busy','Hang up one of them first.',21);if(!n&&!name)return;const c={st:'dial',num:n,name};st.ch[f]=c;st.line=f;st.redial=[{num:n,name},...st.redial.filter(r=>r.num!=n||r.name!=name)].slice(0,10);to('stat',{num:'',q:'',path:[]});say('Calling','The display shows the number or the name from the phone book. In this practice copy the other side answers after a moment.',21);wait(()=>{if(c.st=='dial'){c.st='conn';if(st.scr=='stat')say('Connected','R is the level that comes in, T the level that goes out. The bars here are the ones pictured in the manual.',[16,21])}},1600)}
const hang=()=>{const c=st.ch[st.line];if(c.st=='disc')return 0;const w=c.st;st.ch[st.line]={st:'disc'};say(w=='in'?'Call rejected':'Line '+(st.line+1)+' is free',st.ch.some(c=>c.st!='disc')?'The other line keeps its call.':'After a few seconds the main screen comes back.',22);if(st.ch.every(c=>c.st=='disc'))wait(()=>{if(st.scr=='stat'&&st.ch.every(c=>c.st=='disc'))home()},2500);return 1};
/* ---------- letters by pressing a key more than once (page 23) ---------- */
const AB={2:'abc',3:'def',4:'ghi',5:'jkl',6:'mno',7:'pqrs',8:'tuv',9:'wxyz',0:' '};
function type(old,k,max=24){const l=AB[k];if(!l)return old+(/\d/.test(k)?k:'');const n=Date.now(),same=lastK==k&&n-lastT<1100;mi=same?(mi+1)%(l.length+1):0;const s=l+k,ch=s[mi],c=st.up?ch.toUpperCase():ch;lastK=k;lastT=n;return (same?old.slice(0,-1):old).slice(0,max)+c}
const text=()=>['names','redial','presets'].includes(st.scr)?'q':st.scr=='ename'?'n':'';
function delCh(){lastK='';if(st.scr=='num'){st.num=st.num.slice(0,-1);if(!st.num)home()}else if(st.scr=='ename')st.edit.n=st.edit.n.slice(0,-1);else if(st.scr=='enum')st.edit.t=st.edit.t.slice(0,-1);else{st.q=st.q.slice(0,-1);st.sel=0}}
function option(i){const o=opts()[i],f=st.scr;if(!o)return;
 if(f=='popt'){const p=st.pre[st.pi];if(i==0){to('presets');return say('Preset loaded',`“${esc(p)}” is active.`,[24,70])}if(i==1)return say('New preset','Stores the current operation settings as a new preset, 10 at most. The manual does not picture how you type the name.',[24,70]);if(i==2)return ask('Overwrite Preset?',[['Yes',()=>{to('presets');say('Preset saved','The current operation settings are now in this preset.',[24,70])}],['No',unask]]);if(i==3)return ask('Delete Preset?',[['Yes',()=>{st.pre.splice(st.pi,1);to('presets');say('Preset deleted','It is gone from the list.',[24,70])}],['No',unask]]);to('presets');return say('Factory settings loaded','The settings go back to those of the factory. In the PC program the phone book and the presets stay.',[58,70])}
 const e=st.names[st.ni];
 if(o=='New Entry'){to('ename',{edit:{n:'',t:f=='dopt'?st.num:'',i:-1},up:1});return say('Name','Press a key more than once for the next letter. # switches between capitals and small letters.',23)}
 if(o=='Save as Quickdial'){to('quick',{from:f});return say('Choose a key','Hold this key for 3 seconds in the main screen to call.',23)}
 if(!e)return;
 if(o=='Edit'){to('ename',{edit:{...e,i:st.ni}});return say('Name','DELETE removes the last letter, OK goes to the number.',23)}
 if(o=='View')return say(esc(e.n),e.t?`Number: ${esc(e.t)}. The unit shows both. The manual does not picture this screen.`:'The names come from pictures in the manual, without a number. Use Edit to add one.',[23,73]);
 if(o=='Delete Entry')ask(`Delete ${e.n}?`,[['Yes',()=>{st.names.splice(st.ni,1);to('names',{q:''});say('Entry deleted','The name is gone from the phone book.',23)}],['No',unask]])}
/* ---------- keys ---------- */
function key(k,long){if($('ask').hidden==0&&ask.a){unask()}
 const s=st.scr;
 if(st.lock){if(k=='s2'){st.arm=1;return}if(k=='*'&&st.arm){st.lock=st.arm=0;return home(),say('Keys unlocked','The light of the display is on again.',19)}st.arm=0;return say('The keys are locked','Press MENU and then the star key to unlock.',19)}
 if(k=='call'){if(s=='stat'){const c=st.ch[st.line];if(c.st=='in'){c.st='conn';return say('Call answered','R is the level that comes in, T the level that goes out.',22)}if(c.st!='disc')return say('Line '+(st.line+1)+' is in use','Press # to go to the other line.',21);to('redial',{q:''});return say('Redial',st.redial.length?'Choose a number and press the call key again.':'The list is empty until you have made a call.',23)}
  if(s=='num')return dial(st.num,'');if(s=='names'){const e=found()[st.sel];return e&&dial(e.t,e.n)}if(s=='redial'){const l=st.redial.filter(r=>(r.name||r.num).toLowerCase().startsWith(st.q.toLowerCase())),r=l[st.sel];return r&&dial(r.num,r.name)}
  if(st.ch.some(c=>c.st=='in')){st.line=st.ch.findIndex(c=>c.st=='in');st.ch[st.line].st='conn';to('stat');return say('Call answered','The status window shows the levels.',22)}
  if(s=='home'){to('redial',{q:''});return say('Redial',st.redial.length?'Choose a number and press the call key again.':'The list is empty until you have made a call.',23)}return}
 if(k=='end'){if(s=='stat'&&hang())return;if(s=='menu'||s=='presets'||s=='popt')return leave();return home()}
 if(k=='ok'){if(s=='home'||s=='num'&&!st.num){to('stat');return say('Status window','Both lines side by side. DISC means disconnected.',[16,21])}if(s=='menu'){const m=cur();return m.o?back():open(st.sel)}if(s=='presets'){const p=fpre()[st.sel];return p&&say('Preset loaded',`“${esc(p)}” is active. OK loads it at once.`,24)}if(s=='ename'||s=='enum')return key('s2');if(s=='nopt'||s=='popt'||s=='dopt'||s=='quick')return key('s2');to('stat');return say('Status window','Both lines side by side.',21)}
 if(k=='up'||k=='dn'){const q=screen();if(!q.items||!q.items.length)return;st.sel=(st.sel+(k=='up'?-1:1)+q.items.length)%q.items.length;if(s=='menu')hint();return}
 if(k=='s1'){if(s=='home'){to('names',{q:'',up:1});return say('Phone book','Type the first letter or use the arrow keys. The call key dials.',23)}if(s=='menu'){return back()}if(s=='num'||s=='ename'||s=='enum')return delCh();if(s=='names'||s=='redial')return st.q?delCh():home();if(s=='presets'){if(st.q)return delCh();to('menu',{path:[],sel:2});return hint()}if(s=='nopt'||s=='popt'||s=='dopt'||s=='quick'){to(s=='popt'?'presets':s=='dopt'||s=='quick'&&st.from=='dopt'?'num':'names');return}return say('LINE','This softkey is in the pictures of the manual, but no page says what it does. Use # to switch lines.',[16,21])}
 if(k=='s2'){if(s=='home'){to('menu',{path:[],old:{...st.set}});return say('Settings','Use the arrow keys and SELECT, or press the number of an item. The star key locks the keys.',19)}
  if(s=='menu'){const m=cur();if(m.o){st.set[st.path.join()]=st.sel;st.dirty=1;return say(m.o[st.sel],'Chosen. Press OK to go back.',m.p)}return open(st.sel)}
  if(s=='num'){to('dopt');return say('Options','Keep this number in the phone book or under a quick dial key.',21)}if(s=='names'){st.ni=st.names.indexOf(found()[st.sel]);to('nopt');return say('Options','Press the number or use SELECT.',[23,73])}if(s=='presets'){st.pi=st.pre.indexOf(fpre()[st.sel]);to('popt');return say('Options','Load, store or delete a preset.',[24,70])}
  if(s=='nopt'||s=='popt'||s=='dopt')return option(st.sel);
  if(s=='ename'){if(!st.edit.n)return;to('enum');lastK='';return say('Number','Type the phone number and press OK.',23)}
  if(s=='enum'){const e={n:st.edit.n,t:st.edit.t};st.edit.i>=0?st.names[st.edit.i]=e:st.names.push(e);st.names.sort((a,b)=>a.n.localeCompare(b.n));to('names',{q:'',sel:0});st.sel=st.names.indexOf(e);return say('Stored',`${esc(e.n)} is in the phone book.`,23)}
  if(s=='quick'){const e=st.from=='dopt'?{t:st.num,n:''}:st.names[st.ni];st.quick[st.sel]=e;const d=st.sel;home();return say(`Stored under key ${d}`,`Hold key ${d} for 3 seconds in the main screen to call.`,23)}
  if(s=='stat'){const c=st.ch[st.line];if(c.num){st.num=c.num;to('dopt')}else{to('names',{q:''})}return say('Options','You can store the number that is shown, or go to the phone book.',21)}return}
 if(k=='#'){if(s=='stat'){st.line^=1;return say('Line '+(st.line+1),'The dark bar shows which line the keys work on.',21)}if(text()){st.up^=1;lastK='';return say(st.up?'Capital letters':'Small letters','# switches between the two.',23)}if(s=='home'||s=='num'){st.scr='num';st.num+='#'}else if(s=='enum')st.edit.t+='#';return}
 if(k=='*'){if(s=='menu'&&!st.path.length){to('home');st.lock=1;return say('The keys are locked','The light goes off. Press MENU and then the star key to unlock.',19)}if(s=='home'||s=='num'){st.scr='num';st.num+='*'}else if(s=='enum')st.edit.t+='*';return}
 /* digits */
 if(s=='home'&&long){const e=st.quick[k];return e?dial(e.t,e.n):say('Key '+k+' is empty','Store a number under it first: NAMES, OPTS, Save as Quickdial.',23)}
 if(s=='home'){to('num',{num:k});return say('Type a phone number','The call key dials. DELETE removes the last digit.',21)}
 if(s=='num'){st.num=(st.num+k).slice(0,30);return}if(s=='enum'){st.edit.t=(st.edit.t+k).slice(0,30);return}if(s=='ename'){st.edit.n=type(st.edit.n,k);return}
 if(s=='names'||s=='redial'||s=='presets'){st.q=type(st.q,k,16);st.sel=0;return}
 if(s=='menu'){const m=cur(),i=+k-1;if(m.o){if(m.o[i]){st.sel=i}return}return open(i)}
 if(s=='nopt'||s=='popt'||s=='dopt'){if(opts()[+k-1]){st.sel=+k-1;option(st.sel)}return}if(s=='quick'){const i=+k-1;if(i>=0){st.sel=i;key('s2')}}}
const hit=(k,l)=>{key(k,l);press=k;draw();setTimeout(()=>{press='';draw()},180)};
const H={ring:()=>{const f=st.ch.findIndex(c=>c.st=='disc');if(f<0)return say('Both lines are busy','Hang up one of them first.',21);if(st.lock)st.lock=0;st.ch[f]={st:'in',num:'09115271130',name:''};st.line=f;to('stat',{path:[]});say('A call comes in','The display shows CALLIN and the number, here the one from the picture in the manual. Answer with the call key, or reject with the hang-up key.',22)},far:()=>{const i=st.ch.findIndex(c=>c.st=='conn');if(i<0)return say('No call','Make a call first.');const l=st.line;st.line=i;hang();st.line=l;say('The other side hung up','The line is free again.',22)},reset:()=>{reset();home()}};
const DIR={menu:'s2',audio:'s2 1 1 1',out:'s2 1 1 2',rs:'s2 1 2',light:'s2 1 3 2',lang:'s2 1 7',mode:'s2 2 1 1',line:'s2 2 3',isdn:'s2 2 4',presets:'s2 3',status:'s2 4',login:'s2 5',names:'s1',newname:'s1 s2 1',quick:'s1 s2 5',call:'5 5 5 6 5 4 8 7 9 2 5',stat:'ok',sys:'s2 1',op:'s2 2',disp:'s2 1 3',remote:'s2 1 4',data:'s2 2 1 2'};
function go(g){if(H[g]){H[g]();return draw()}reset();home();if(g=='lock'){key('s2');key('*')}else if(DIR[g])DIR[g].split(' ').forEach(k=>key(k));draw()}
$('n').innerHTML=[['1','Status'],['2','abc'],['3','def'],['*','+'],['4','ghi'],['5','jkl'],['6','mno'],['0','⎵'],['7','pqrs'],['8','tuv'],['9','wxyz'],['#','Shift']].map(([a,b])=>`<button data-k="${a}">${a}<small class="k">${b}</small></button>`).join('');
let hold=null,done=0;
document.addEventListener('pointerdown',e=>{const b=e.target.closest('[data-k]');if(!b)return;done=0;const k=b.dataset.k;if(/\d/.test(k)&&st.scr=='home'&&!st.lock)hold=setTimeout(()=>{done=1;hold=null;hit(k,1)},3000)});
const up=()=>{clearTimeout(hold);hold=null};addEventListener('pointerup',up);addEventListener('pointercancel',up);document.addEventListener('contextmenu',e=>{if(e.target.closest('[data-k]'))e.preventDefault()});
document.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.k){if(done){done=0;return}hit(d.k)}else if(d.h){H[d.h]();draw()}else if(d.a){const f=ask.a[d.a][1];unask();f();draw()}});
addEventListener('keydown',e=>{if(e.target.closest('button')&&(e.key=='Enter'||e.key==' '))return;const k={ArrowUp:'up',ArrowDown:'dn',Enter:'ok',Escape:'end',Backspace:'s1'}[e.key]||(/^[0-9*#]$/.test(e.key)?e.key:'');if(k){e.preventDefault();hit(k)}});
addEventListener('message',e=>{const g=e.data&&e.data.guide;if(g){const a=g.act||g.go;/^k:/.test(a)?hit(a.slice(2)):go(a)}});
reset();home();const h=location.hash.slice(1);if(h)go(h);else draw();document.fonts&&document.fonts.load('900 34px "Barlow Semi Condensed"').then(draw,()=>{});
window.__sim={get st(){return st},key,go:a=>{/^k:/.test(a)?key(a.slice(2)):go(a);draw()},screen}})();
