/* Working copy of the ODIN front panel. Knobs and keys follow tables 1 to 4 (manual p. 23 to 25), the screens follow the pictures in chapter 5. */
(()=>{
const MAN='https://products.rtsintercoms.com/binary/F01U345086.PDF',$=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>'&#'+c.charCodeAt()+';'),{S,M,ICON,CH,short}=OD;
const TOP=['status','config','alarms','setup'],SIB=['status','config','setup','alarms'];
const MAP=[...'rrrrrrrk'].map(c=>c=='k'?'rk':'r').concat(Array(8).fill('r-'),['ak'],Array(13).fill('a'),['w','w-'],['o^','ov'],Array(5).fill('o'),['ok'],Array(8).fill('o-'),Array(8).fill('gk'),['g','g'],Array(38).fill('o-'),Array(16).fill('n-'),Array(16).fill('u-')).slice(0,128);
const AL=[['32','1/33'],['31','2/33'],['23','19/33'],['22','20/33']].map(([n,a],i)=>({d:'2018/02/28, 08:58:3'+(i<2?8:3),a:'Alarm '+a,t:`OMNEO audio link failed for "N0${n}" (port  ${n})`,clr:1}));
let nav=[],scr='home',hs=0,sels={},foc=0,ed=null,mod={},store={},pop=null,shift=0,sy=0,said=null,homes=0,then=null,wait=0,single=0,slots={1:'WeeknightNews'},un=[...AL],ac=[{...AL[0],ack:1},{...AL[1]}],txt=null;
const say=(t,w,p)=>said={t,w,p},top=()=>nav.at(-1),isM=id=>!!M[id],items=id=>id=='c_size'?(single?['c_rec','c_add']:['c_rec','c_rem','c_split']):id=='setup'&&!single?M.setup.items.filter(x=>x!='i_sto'):M[id].items;
const form=()=>S[top()];
/* ---------- values of a form ---------- */
const key=()=>top()+'|'+form().cells.map((c,i)=>c.sel?get(c,i,1):'').join('|');
function get(c,i,raw){if(c.sel){const k=top()+'#'+i;return mod[k]??store[k]??c.v}const k=key()+'#'+i;if(k in mod)return mod[k];if(k in store)return store[k];
 const f=form();if(f.slot&&!raw){if(c.n=='Valid')return slots[f.slot]!=null?'✔':'✘';if(c.n=='Description')return slots[f.slot]||''}
 if(f.cells.some((q,j)=>q.sel&&get(q,j,1)!==q.v))return c.k=='k'?null:c.k=='v'?'':'';return c.v}
const set=(c,i,v)=>{const k=c.sel?top()+'#'+i:key()+'#'+i;if(c.sel)store[k]=v;else mod[k]=v};
const fields=()=>form().cells.map((c,i)=>[c,i]).filter(([c])=>c.t=='F'||c.t=='Z').sort((a,b)=>a[0].y-b[0].y||a[0].x-b[0].x);
const ro=c=>['r','c','v'].includes(c.k);
const max=()=>Math.max(90,...form().cells.map(c=>c.y+24));
function see(){const F=fields();if(!F.length)return;const y=F[foc][0].y;if(y-sy<24)sy=Math.max(0,y-25);if(y+24-sy>90)sy=y+24-90;if(foc<3&&y<70)sy=0}
/* ---------- moving ---------- */
function open(id){const s=S[id];said=null;if(s&&s.act){nav.push(id);const T={reset:['Are you sure you want to perform a soft reset?','Do Reset'],rem:['Remove frame 2 from this intercom?','Remove'],split:['Split frames 2-5 into new intercom?','Split']}[s.act];pop={k:'warn',t:T[0],b:[T[1],'Cancel'],i:1,w:s.act=='rem'?450:s.act=='split'?450:470,ok:confirm5};nav.pop();const d=s.docs[0];say(d[0],d[1],s.p);return}
 if(id=='c_add'){pop={k:'info',t:'Searching for available frames…',w:478};say('Add Frames','The frame looks for a new one on the fibre link. The two messages take turns until a frame is found.',[124,126]);clearTimeout(wait);wait=setTimeout(()=>{pop={k:'info',t:'Connect an IFL downlink from this frame',t2:'to an IFL uplink on a new frame…',w:478};render();wait=setTimeout(()=>{pop={k:'ask',t:'New frame detected via IFL!',b:['Add','Ignore'],i:0,w:316,ok(){nav.push('c_add');foc=0;sy=0}};render()},2600)},2200);return}
 nav.push(id);foc=0;sy=0;ed=null;if(isM(id))sels[id]??=0}
function confirm5(){homes=5;pop={k:'warn',t:'Press HOME 5 times to confirm…',w:450,home:1};say('Confirm','Press the HOME key (5) five times. This stops you from doing it by accident.',[127,153])}
function leave(){nav=[];ed=null;mod={};pop=null;txt=null;scr='home';sy=0;foc=0;clearTimeout(wait)}
function up(force){if(!nav.length)return;if(!isM(top())&&Object.keys(mod).length&&!force){pop={k:'ask',t:'Changes have been made:',b:['Save','Discard'],i:0,w:304,ok(){save();up(1)},no(){mod={};up(1)}};say('Save or discard','Save keeps your changes. Discard drops them. CLR or a press on the left knob goes back to the form.',43);return}mod={};nav.pop();sy=0;foc=0;ed=null;said=null}
const save=()=>{Object.assign(store,mod);mod={}};
function sib(d){const id=top();if(!id)return;if(nav.length==1){const i=SIB.indexOf(id);nav=[SIB[(i+d+4)%4]];sels[nav[0]]??=0;said=null;return}const par=nav.at(-2),l=items(par).filter(x=>!(S[x]&&S[x].act)&&x!='c_add'),i=l.indexOf(id);const n=l[Math.max(0,Math.min(l.length-1,i+d))];if(n==id)return;if(Object.keys(mod).length){up();return}nav.pop();sels[par]=items(par).indexOf(n);open(n)}
/* ---------- editing ---------- */
const FC=()=>fields()[foc];
function edit(){const [c,i]=FC();if(c.t=='Z')return button(c);if(ro(c)){say(c.n,c.what+(form().sec=='status'?' Read only.':' It cannot be changed in this copy.'),form().p);return}
 const v=get(c,i);if(c.k=='k'){set(c,i,!v);return}ed={i,c,v:String(v??''),cur:0,old:v};if(typeof c.k=='string'){if(c.k=='pin'&&v=='<none>')ed.v='';if(!ed.v)ed.v=c.k=='pin'?'0':'a'}}
function done(ok){if(ok){const v=ed.c.k=='pin'?(ed.v?'*'.repeat(ed.v.length):'<none>'):ed.v;if(v!==String(ed.old))set(ed.c,ed.i,v)}ed=null}
const chars=()=>({ip:'0123456789.',mac:'0123456789abcdef:',pin:'0123456789'}[ed.c.k]||CH);
const lim=()=>+String(ed.c.k).split(':')[1]||({ip:15,mac:17,pin:20}[ed.c.k]);
function change(d){const k=ed.c.k;if(Array.isArray(k)){if(typeof k[0]=='number')ed.v=String(Math.max(k[0],Math.min(k[1],+ed.v+d*k[2])));else ed.v=k[Math.max(0,Math.min(k.length-1,k.indexOf(ed.v)+d))];return}
 const C=chars(),a=[...ed.v],q=a[ed.cur]??a[ed.cur-1]??C[0],n=C[(Math.max(0,C.indexOf(q))+d+C.length)%C.length];if(ed.cur>=a.length&&a.length>=lim())return;a[ed.cur]=n;ed.v=a.join('')}
const text=()=>ed&&typeof ed.c.k=='string';
const next=()=>{if(ed.cur<ed.v.length&&ed.cur<lim()-1)ed.cur++},prev=()=>{ed.cur=Math.max(0,ed.cur-1)},del=()=>{ed.v=ed.v.slice(0,ed.cur)+ed.v.slice(ed.cur+1);ed.cur=Math.min(ed.cur,ed.v.length)};
function button(c){const n=form().slot;if(c.n=='Save'){pop={k:'save',t:`Save current setup to slot ${n}?`,b:['Proceed','Cancel'],i:0,w:318,ok(){const [d,i]=fields().find(([q])=>q.n=='Description');slots[n]=get(d,i);mod={};up(1)}};return}
 if(slots[n]==null){say(c.n,'There is no setup in this slot, so only Save works.',154);return}if(c.n=='Update Description'){const [d,i]=fields().find(([q])=>q.n=='Description');slots[n]=get(d,i);mod={};say(c.n,'The new text is kept.',155);return}
 if(c.n=='Delete'){delete slots[n];say(c.n,'The setup in this slot is gone. The real screen may ask you to confirm first. The manual does not show that.',154);return}say(c.n,'The setup from this slot replaces the present one. The real screen may ask you to confirm first. The manual does not show that.',154)}
function move(d){const F=fields();foc=Math.max(0,Math.min(F.length-1,foc+d));see();said=null}
function vert(d){const F=fields();if(!F.length)return;const [c]=F[foc];let b=-1,s=1e9;F.forEach(([q],i)=>{const dy=(q.y-c.y)*d;if(dy>4){const k=dy*4+Math.abs(q.x-c.x);if(k<s){s=k;b=i}}});if(b>=0)foc=b;see();said=null}
/* ---------- alarms ---------- */
const list=()=>top()=='a_un'?un:ac;
function alarm(all){const l=list(),q=l[foc];if(top()=='a_un'){if(!un.length)return;pop=all?{k:'ask',t:'Acknowledge ALL alarms?',b:['Acknowledge All','Cancel'],i:0,w:394,ok(){un.forEach(a=>ac.forEach(b=>b.t==a.t&&(b.ack=1)));un=[];foc=0}}:{k:'ask',t:'Acknowledge this alarm?',b:['Acknowledge','Cancel'],i:0,w:342,ok(){ac.forEach(b=>b.t==q.t&&(b.ack=1));un.splice(foc,1);foc=0;sy=0}}}else{if(!q)return;pop={k:'ask',t:'Clear this alarm?',b:['Clear','Cancel'],i:0,w:228,ok(){ac.splice(foc,1);foc=0;sy=0}}}}
/* ---------- knobs and keys ---------- */
const act=(yes)=>{const p=pop;if(!p)return;if(p.k=='alarm'){pop=null;return}if(p.home||!p.b)return;pop=null;if(yes&&p.i==0)p.ok&&p.ok();else if(yes&&p.i==1)p.no&&p.no()};
const cancel=()=>{clearTimeout(wait);if(pop&&pop.home)homes=0;pop=null};
const wake=()=>{if(scr=='saver'){scr='home';return 1}if(txt){txt=null;leave();return 1}};
function right(d){if(wake())return;said=null;if(pop){if(pop.b)pop.i=Math.max(0,Math.min(pop.b.length-1,pop.i+d));return}if(!nav.length){if(scr!='home')scr='home';hs=(hs+d+4)%4;return}if(ed)return change(d);const id=top();if(isM(id)){const n=items(id).length;sels[id]=(sels[id]+d+n)%n;return}if(form().alarm){foc=Math.max(0,Math.min(list().length-1,foc+d));sy=Math.max(0,(foc-1)*38+(foc?12:0));return}if(form().cells.length)move(d)}
function left(d){if(wake())return;said=null;if(pop)return;if(!nav.length)return;if(ed){if(text())d>0?next():prev();return}if(isM(top()))return sib(d);if(form().cells.length)sy=Math.max(0,Math.min(max()-90,sy+d*21))}
function rclick(two){if(wake())return;said=null;if(pop)return act(1);if(!nav.length)return open(TOP[hs]);if(ed){if(text()&&!two)return next();return done(1)}const id=top();if(isM(id)){if(two)return up();return open(items(id)[sels[id]])}if(form().alarm)return alarm(shift);if(two){save();return up(1)}if(form().cells.length)edit()}
function lclick(two){if(wake())return;said=null;if(pop)return cancel();if(!nav.length){if(two)scr='link';else scr=scr=='home'?'ports':scr=='ports'?'link':'home';return}if(ed){if(text()&&!two)return del();return done(0)}if(isM(top()))return two?leave():up();if(two){mod={};return up(1)}up()}
function kpad(k){if(pop&&pop.home){if(k=='5'){homes--;if(homes<1){leave();txt=['ODIN restarts','The settings stay as they were.'];setTimeout(()=>{if(txt){leave();render()}},2600)}else say('Confirm',homes+(homes==1?' press':' presses')+' to go.',[127,153]);return}if(k=='*')cancel();return}
 if(wake())return;said=null;if(k=='0'){shift=!shift;return}const sh=shift;
 if(pop){if(k=='*'){if(sh&&pop.k=='alarm')un=[];shift=0;return cancel()}if(k=='#')return act(1);if(k=='4'||k=='6')return right(k=='6'?1:-1);return}
 if(ed){if(text()){const C=chars();if(k=='2'){if(sh&&ed.v.length<lim())ed.v=ed.v.slice(0,ed.cur)+C[0]+ed.v.slice(ed.cur);else if(!sh)change(1)}if(k=='8')sh?del():change(-1);if(k=='4')sh?ed.cur=0:prev();if(k=='6')sh?ed.cur=ed.v.length:next();if(k=='5'){const a=[...ed.v],q=a[ed.cur]||'';if(sh)a[ed.cur]=/\d/.test(q)?'a':/[a-z]/.test(q)?'A':'0';else if(q)a[ed.cur]=q==q.toUpperCase()?q.toLowerCase():q.toUpperCase();if([...a].every(c=>C.includes(c)))ed.v=a.join('')}if(k=='*'){if(sh||!ed.v)done(0);else if(ed.cur){prev();del()}else del()}if(k=='#')sh?done(1):next()}
  else{if(k=='2')change(1);if(k=='8')change(-1);if(k=='5'){const q=ed.c.k;ed.v=String(q[0])}if(k=='*')done(0);if(k=='#')done(1)}if(k!='0'&&sh)shift=0;return}
 const go={1:'status',3:'config',7:'alarms',9:'setup'}[k];if(go){if(Object.keys(mod).length)return up();leave();return open(go)}
 if(!nav.length){if(k=='5'){scr=scr=='home'?'ports':scr=='ports'?'link':'home';return}if(k=='4')hs=(hs+3)%4;if(k=='6')hs=(hs+1)%4;if(k=='#')open(TOP[hs]);if(k=='*')scr='home';return}
 if(k=='5'&&(isM(top())||!form().cells.length))return leave();if(isM(top())){if(k=='2')sib(-1);if(k=='8')sib(1);if(k=='4')right(-1);if(k=='6')right(1);if(k=='*')up();if(k=='#')rclick();return}
 if(form().alarm){if(k=='2')right(-1);if(k=='8')right(1);if(k=='*')up();if(k=='#')alarm(sh);shift=0;return}
 if(k=='5'){foc=0;sy=0}if(k=='2')vert(-1);if(k=='8')vert(1);if(k=='4')move(-1);if(k=='6')move(1);if(k=='*'){if(sh){mod={};up(1)}else up()}if(k=='#'){if(sh){save();up(1)}else if(form().cells.length)edit()}shift=0}
/* ---------- picture ---------- */
function view(){let v;const id=top();if(scr=='saver')v={t:'saver'};else if(txt)v={t:'text',title:txt[0],sub:txt[1]};else if(!id)v=scr=='ports'?{t:'ports',map:MAP}:scr=='link'?{t:'link'}:{t:'home',sel:hs,name:store['c_name|#0']||'ODIN'};
 else if(isM(id)){const m=M[id],l=items(id);sels[id]=Math.min(sels[id]||0,l.length-1);v={t:'menu',sec:m.sec,title:m.title+' '+short(l[sels[id]]),items:l.map(x=>ICON[x]),sel:sels[id]};if(id=='i_sto'){const q=[1,2,3,4].find(n=>slots[n]!=null);if(q)v.ok=q-1}}
 else{const f=form();if(f.alarm)v={t:'alarms',title:f.title,rows:list().map(q=>({...q})),sel:foc,sy};else if(!f.cells.length)v={t:'text',title:f.title,sub:f.note?'The manual has a picture only for part of this screen. '+f.note:''};
  else{const F=fields()[foc],cells=[];f.cells.forEach((c,i)=>{if(c.t!='F'){cells.push(c.t=='Z'?{...c,foc:F[1]==i,off:slots[f.slot]==null&&c.n!='Save'}:c);return}if(c.lx)cells.push({t:'L',y:c.y,x:c.lx,s:c.n+':'});const e=ed&&ed.i==i,w=e?ed.v:get(c,i);
    if(c.v==='vu'){cells.push({...c,t:'B',v:'',foc:F[1]==i});if(w==='vu')for(let q=0;q<14;q++)cells.push({t:'T',y:c.y+1,x:c.x+3+q*5,s:'▌',z:15,f:q>12?'#ffbd1c':'#19c97e'});return}
    const s=c.k=='k';cells.push({t:'B',y:c.y,x:c.x,w:c.w,v:s?(w==null?'':w):w,k:s&&w!=null,ro:ro(c),c:c.k=='c'||(c.k=='v'&&w=='-'),f:c.f,foc:F[1]==i,ed:e,cur:e&&typeof c.k=='string'?ed.cur:null,mod:(key()+'#'+i) in mod});if(c.led&&w)cells.push({t:'O',y:c.y,x:c.x+c.w-12,v:c.led})});
   v={t:'form',sec:f.sec,title:f.title,cells,sy,max:max()}}}
 if(pop){const {ok,no,...q}=pop;v.pop=q}v.kb=shift?'#ffffff':'#3aa0ff';return v}
const link=p=>[].concat(p).map(x=>`<a href="${MAN}#page=${x}" target="_blank" rel="noopener">page ${x}</a>`).join(', ');
const D0={status:'Look at how the intercom is doing.'};
function info(){if(said)return said;const id=top();if(scr=='saver')return {t:'Screen saver',w:'Hold the left knob to start it. This also logs out when a PIN is set. Any key brings the display back.',p:[24,143,145]};
 if(!id)return scr=='ports'?{t:'Port status',w:'Each square is a port. Blue: RVON. Green: AIO. Gold: 2-wire. Magenta: OMNEO. Pink: OMNEO on two networks. Red: not in use. Grey: no licence. Filled: connected. Tick: a keypanel answers. Arrows: sound in one direction only.',p:38,how:'Press the left knob or HOME for the link status.'}:scr=='link'?{t:'Link status',w:'Shows which network and fibre links are up. Green: good. Yellow: working, but something is missing. Red: down. Grey: not used. Alarms show how many are not confirmed, out of all.',p:[39,40,41],how:'Press the left knob or HOME for the home screen.'}:{t:'Home screen: '+{status:'Status',config:'Configuration',alarms:'Alarms',setup:'Intercom Setup'}[TOP[hs]],w:M[TOP[hs]].what,p:85,how:'Turn the right knob to choose, press it to open. Press the left knob for the port status.'};
 if(isM(id)){const x=items(id)[sels[id]],q=M[x]||S[x];return {t:short(x),w:q.what||q.note||(q.docs?q.docs[0][1]:'Shows '+[...new Set(q.cells.filter(c=>c.what&&!c.skip).map(c=>c.n))].slice(0,5).join(', ')+'.'),p:q.p,how:'Right knob: turn to choose, press to open. Left knob: turn for the next menu, press to go back.'}}
 const f=form();if(!fields().length){const d=f.docs[0];return {t:short(id),w:f.note?f.note+' '+f.docs.map(d=>d[0]+': '+d[1]).join(' '):d[1],p:f.p}}
 const [c,i]=FC();return {t:c.n,w:c.what||(f.cells.find(q=>q.n==c.n&&q.what)||{}).what,o:c.opts,p:f.p,how:ed?(text()?'Right knob: turn to change the character, press for the next one, double press when done. Left knob: turn to move, press to delete.':'Turn the right knob to change it, press it to keep it. Press the left knob to cancel.')+(ed.c.ends?' This copy stops only at the values the manual names, because it does not give the step size.':''):c.t=='Z'?'Press the right knob.':ro(c)?'Turn the right knob to move on.':'Press the right knob to change it.'+(Object.keys(mod).length?' Yellow means changed, not saved yet.':'')}}
const cv=$('#lcd');let old='';
function render(){if(nav.length&&!isM(top())&&fields().length)foc=Math.min(foc,fields().length-1);const v=view();ODINLCD.draw(cv.getContext('2d'),cv.width,cv.height,v);const i=info(),h=`<h3>${esc(i.t)}</h3><p>${esc(i.w)}</p>${i.o?`<p><small>Choices: ${esc(i.o)}</small></p>`:''}${i.how?`<p><small>${esc(i.how)}</small></p>`:''}<p><small>Manual: ${link(i.p)}</small></p>`;if(h!=old)$('#say').innerHTML=old=h;
 document.body.classList.toggle('sh',!!shift);$('[data-a=frames]').textContent=single?'System: one frame':'System: several frames';parent.postMessage({sim:{h:Math.ceil(document.body.scrollHeight)+2,state:v}},'*')}
function path(id,t=['status','config','setup','alarms']){for(const x of t){if(x==id)return [x];if(M[x]){const q=path(id,x=='c_size'?[...M[x].items,'c_add']:M[x].items);if(q)return [x,...q]}}return null}
function goTo(g){const [id]=g.split('/'),n=g.slice(id.length+1);leave();said=null;shift=0;if(id=='c_add')single=1;if(id=='c_rem'||id=='c_split')single=0;if(id.startsWith('i_s')&&/i_s(to|\d)/.test(id))single=1;const P=path(id);if(!P)return;hs=TOP.indexOf(P[0]);nav=[];for(let i=0;i<P.length;i++){const x=P[i],nx=P[i+1];if(isM(x)){nav.push(x);sels[x]=nx?Math.max(0,items(x).indexOf(nx)):0}}
 if(!isM(id)){if(S[id].act)return open(id);nav.push(id);foc=0;sy=0;if(n&&fields().length){foc=Math.max(0,fields().findIndex(([c])=>c.n==n));see()}}}
const ACT={home:leave,ports(){leave();scr='ports'},link(){leave();scr='link'},saver(){leave();scr='saver'},alarm(){leave();pop={k:'alarm',d:'2018/02/28, 08:58:19',t:'OMNEO RJ45 Primary Ethernet link down',n:'1 / 33'};un=[...AL];say('Alarm message','CLR closes the message, but the alarm stays unconfirmed. SHIFT and CLR confirms all new alarms.',168)},frames(){leave();single=!single;say(single?'One frame':'Several frames',single?'Add Frames and Stored Setups are now in the menu.':'Remove Frames and Split Intercom are now in the menu. Stored Setups is not there.',[119,153,154])},open(){leave();open(TOP[0])}};
function run(a){const [k,v]=a.split(':');if(ACT[k])ACT[k]();else if(k=='key')kpad(v);else if(k=='rt')right(+v);else if(k=='lt')left(+v);else if(k=='rp')rclick(v=='2');else if(k=='lp')lclick(v=='2');render()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)run(b.dataset.a)});
addEventListener('keydown',e=>{const f={ArrowUp:'key:2',ArrowDown:'key:8',ArrowLeft:'key:4',ArrowRight:'key:6',Escape:'key:*'}[e.key]||(/^[0-9*#]$/.test(e.key)?'key:'+e.key:null);if(f){e.preventDefault();run(f)}});
addEventListener('message',e=>{const g=e.data&&e.data.guide;if(!g)return;if(g.act)run(g.act);if(g.go){goTo(g.go);render()}});addEventListener('resize',render);render();document.fonts?.ready.then(render);
window.__sim={goTo,run,render,view}})();
