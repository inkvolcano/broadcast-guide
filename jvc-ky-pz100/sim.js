/* Working menu and remote control of the JVC KY-PZ100. Remote: manual page 22. Menu: pages 52 to 68. Display: pages 69 to 71. */
{
const $=i=>document.getElementById(i),cv=$('c'),g=cv.getContext('2d'),PDF='https://manuals.jvckenwood.com/download/files/B5A-1715-00.pdf#page=';
const prep=(l,path)=>l.map(i=>{const p=[...path,bare(i.n)],o=i.o?i.o.split('|'):null,d=o?o.findIndex(x=>x[0]=='*'):-1,x={...i,path:p.join('>'),opts:o?.map(v=>v.replace(/^\*/,'')),v:d,d};x.s=i.s?prep(i.s,p):null;return x});
const TREE=prep(MENU,[]),ALL={};(function walk(l,up){for(const i of l){i.up=up;ALL[i.path]=i;if(i.s)walk(i.s,i)}})(TREE,null);
const V=p=>{const i=ALL[p];return i.opts[i.v]},setV=(p,v)=>{ALL[p].v=ALL[p].opts.indexOf(v)};
const CF='Camera Function>',CP='Camera Process>',PT='Pan/Tilt>',NW='Network>Live Streaming Set>',SY='System>',RS=SY+'Record Set>',VS='A/V Set>Video Set>';
const cam={on:true,rec:false,pan:0,tilt:0,zoom:0,foc:56,id:1,hold:false,store:{},wrong:false,lim:{}};
let m=null,note=null;const say=(n,t,p)=>{note={n,t,p}};
const page=i=>Array.isArray(i.p)?i.p[0]:i.p;
/* choices that follow System Mode and Frame Rate, tables on page 67 */
const FR={'1080/60':['60p','60i','30p'],'1080/50':['50p','50i','25p'],'720/60':['60p','30p'],'720/50':['50p','25p']},BR={'1080p':['50M','28M'],'1080i':['50M','35M','18M','5M'],'1080s':['50M','35M','18M'],'720p':['35M','18M'],'720s':['18M','5M']};
function follow(reset){const sm=V(SY+'System Mode')||'1080/60',f=ALL[RS+'Frame Rate'],l=FR[sm],b=ALL[RS+'Bit Rate'],put=(i,o,d)=>{if(i.opts.join()!=o.join()||reset){i.opts=o;i.d=i.v=o.indexOf(d)}};put(f,l,sm=='1080/60'?'60i':'');const r=V(RS+'Frame Rate')||'',k=!r?'':sm.split('/')[0]+(/i$/.test(r)?'i':/^[356]0p$/.test(r)&&!/^30/.test(r)?'p':'s');if(k)put(b,BR[k],k=='1080i'?'35M':'')}
const why=i=>{const p=i.path,o=V(VS+'HDMI/SDI Out');
 if(p==CF+'Slow Shutter'&&V(CF+'Exposure')!='Auto')return 'Only when Exposure is Auto.';
 if(cam.rec&&/^(TC\/UB|System>System Mode|System>Reset All|System>Media|System>Record Set>Loop Rec)/.test(p))return 'Not while recording.';
 if(p=='TC/UB>TC Preset'&&V('TC/UB>TC Generator')=='Regen')return 'Not with TC Generator at Regen.';
 if(p=='TC/UB>UB Mode>Preset'&&V('TC/UB>UB Mode')!='Preset')return 'Only when UB Mode is Preset.';
 if(p=='TC/UB>Drop Frame'&&/^(50|25)/.test(V(RS+'Frame Rate')||''))return 'Not at 50p, 50i or 25p.';
 if(/HDMI (Color|Enhance|TC)$/.test(p)&&o=='SDI')return 'Only when HDMI is in use.';
 if(p==VS+'3G-SDI Mapping'&&o=='HDMI')return 'Only when SDI is in use.';
 if(p==RS+'4GB File Spanning(SDXC)'&&V(RS+'Loop Rec')=='On')return 'Fixed at On while Loop Rec is on.';
 if(/^Network>Live Streaming Set>(Server|Resolution|Frame Rate|Bit Rate)$/.test(p)&&V(NW+'Live Streaming')=='On')return 'Not while streaming.';
 return ''};
const self=i=>i.self||i,kids=i=>i.opts?[{...i,s:null,self:i},...i.s]:i.s,here=()=>m&&m.stack.at(-1);
function view(){const X=V(CF+'Exposure'),au=X=='Auto',sp=X=='Shutter Priority',ip=X=='Iris Priority',mn=X=='Manual',ir=V(CF+'Iris (Wide)'),sh=V(CF+'Shutter'),ae=V(CF+'AE Level'),cg=V(CP+'Color Gain');
 const ev=mn?(ir=='CLOSE'?-9:2*Math.log2(4/+ir.slice(1)))+Math.log2(60*(1/+sh.slice(2)))+parseFloat(V(CF+'Gain'))/6:+ae/3,ds=V(SY+'Date Style');
 const o={off:!cam.on,bars:V(CF+'Bars')=='On',flip:V(SY+'Install Position')=='Hanging',pan:cam.pan,tilt:cam.tilt,zoom:cam.zoom,mono:cg=='Off',sat:+cg||0,ev,rec:cam.rec,loop:V(RS+'Loop Rec')=='On',live:V(NW+'Live Streaming')=='On',tc:V('TC/UB>Drop Frame')=='Drop'?'00:00:00.00':'00:00:00:00',ub:V(SY+'Information Display>TC/UB')=='UB',info:V(SY+'Information Display')=='On',zbar:V(SY+'Information Display>Zoom'),
  date:{MDY2:'Jan 24,2016',MDY1:'01-24-2016',DMY2:'24 Jan 2016',DMY1:'24-01-2016',YMD:'2016-01-24'}[ds],time:V(SY+'Time Style')=='12hour'?'12:34:56AM':'12:34:56',ois:V(CF+'Image Stabilizer')=='On',mf:V(CF+'Focus Mode')=='Manual'?cam.foc:null,ae:mn?'':'AE'+(ae=='0'?'±0':ae),gA:!mn,gain:mn?V(CF+'Gain'):'',iA:au||sp,iris:mn||ip?ir:'',shut:mn||sp?sh:'',wb:V(CP+'White Balance').toUpperCase(),audio:V('A/V Set>Audio Set>Audio')=='On'};
 if(o.ub)o.tc='00 00 00 00';
 if(m&&cam.on){const h=here(),l=h.list;h.top=Math.max(Math.min(h.top,h.cur),h.cur-5);o.menu={title:h.title,n:l.length,top:h.top,cur:h.cur-h.top,rows:l.slice(h.top,h.top+6).map(i=>{const r=self(i);return [i.self?bare(i.n):i.n+(i.s&&!/\.\.\.$/.test(i.n)&&!i.opts?'...':''),r.opts&&(!i.s||i.opts)?r.opts[r.v]??'':'',!!why(r)]}),pop:m.pop&&{opts:m.pop.opts,i:m.pop.i,old:m.pop.old}}}
 return o}
const esc=t=>String(t).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
function draw(){const s=view();g.setTransform(1,0,0,1,0,0);drawScreen(g,s);let h,t,p,f='';
 if(m&&!note){const r=self(here().list[here().cur]),y=why(r);h=r.path.split('>').join(' › ');t=[r.what,y||r.w].filter(Boolean).join(' ');p=page(r);if(r.opts)f=r.d>=0?'Factory setting: '+r.opts[r.d]:'The manual does not mark a factory setting, so nothing is filled in.'}
 else if(note){h=note.n;t=note.t;p=note.p}else{h='Camera picture';t='Hold MENU on the remote control to open the menu. The readings come from the figure in the manual; a reading that the camera sets by itself stays empty. The scene is our own drawing.';p=69}
 $('tip').innerHTML=`<b>${esc(h)}</b><p>${esc(t)}</p>${f?`<p>${esc(f)}</p>`:''}<p><a href="${PDF+p}" target="_blank" rel="noopener">Manual, page ${p}</a></p>`;
 $('pre').setAttribute('aria-pressed',cam.hold);document.querySelectorAll('[data-a^=cam]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a=='cam'+cam.id));
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{ptz:{pan:cam.pan,tilt:cam.tilt},lamp:!cam.on?'red':cam.wrong?'orange':'green',tally:V(SY+'Tally Lamp')!='Off'&&((cam.rec&&/Rec/.test(V(SY+'Tally Lamp')))||(s.live&&/Live/.test(V(SY+'Tally Lamp'))))}}},'*')}
const enter=i=>{const r=self(i);if(i.s&&!i.self){m.stack.push({title:bare(r.n),list:kids(r),cur:0,top:0});return}const y=why(r);if(y)return;
 if(r.opts){m.pop={opts:r.opts,i:Math.max(0,r.v),old:r.v,item:r};return}
 if(r.a=='reset'){const sc=r.path==SY+'Reset All'?'':r.up.path+'>';for(const p in ALL)if(p.startsWith(sc)&&ALL[p].opts)ALL[p].v=ALL[p].d;follow(1);say(bare(r.n),'The settings are back at the factory values. The manual does not show what the camera displays at this point.',page(r))}
 else if(r.a=='text')say(bare(r.n),r.what+' On the camera this opens a screen of its own. It is explained here, not copied.',page(r))};
const lim=(v,a,b)=>Math.max(a,Math.min(b,v));
const LI={left:'Pan Left Limit',right:'Pan Right Limit',up:'Tilt Up Limit',down:'Tilt Down Limit'};
function act(a){note=null;const h=here();
 if(/^cam[123]$/.test(a)){cam.id=+a[3];cam.wrong=V(SY+'IR ID')!='CAM'+cam.id;say('CAM'+cam.id,cam.wrong?'The camera does not have this number (IR ID in the System menu), so it does not react and its POWER lamp blinks orange.':'The remote control works this camera.',22);return draw()}
 if(a=='close'){m=null;return draw()}
 cam.wrong=V(SY+'IR ID')!='CAM'+cam.id;if(cam.wrong){say('No reaction','The remote control is set to CAM'+cam.id+', but IR ID in the camera is '+V(SY+'IR ID')+'. Hold the right CAM button.',22);return draw()}
 if(a=='onoff'){cam.on=!cam.on;m=null;if(!cam.on)cam.rec=false;say('ON/OFF',cam.on?'The camera is back in Camera mode.':'HDMI and SDI are off and the camera ignores the remote control. Hold ON/OFF again to go back.',22);return draw()}
 if(!cam.on){say('Picture off','Hold ON/OFF to switch the picture on again.',22);return draw()}
 const arrow=['up','down','left','right'].includes(a);
 if(m){
  if(a=='menu'||a=='mf'){if(m.pop)m.pop=null;else if(m.stack.length>1)m.stack.pop();else{m=null;say(a=='menu'?'Status screen':'Menu closed',a=='menu'?'MENU in the main menu shows the status screens with the network and streaming settings. They are in the manual, not in this copy.':'The camera picture is back.',a=='menu'?26:22)}}
  else if(a=='up'||a=='down'){const d=a=='up'?-1:1;if(m.pop)m.pop.i=lim(m.pop.i+d,0,m.pop.opts.length-1);else h.cur=(h.cur+d+h.list.length)%h.list.length}
  else if(a=='set'){if(m.pop){const it=m.pop.item;it.v=m.pop.i;m.pop=null;follow();const L=/^Pan\/Tilt>(.*Limit)$/.exec(it.path);if(L){const k=Object.keys(LI).find(k=>LI[k]==L[1]);cam.lim[k]=V(it.path)=='Set'?(/Pan/.test(L[1])?cam.pan:cam.tilt):null}}else enter(h.list[h.cur])}
  else if(!arrow)say('Menu is open','Close the menu first to use this button.',22);
  return draw()}
 const L=cam.lim;
 if(a=='menu'){m={stack:[{title:'Main Menu',list:TREE,cur:0,top:0}]}}
 else if(arrow){if(a=='left')cam.pan=lim(cam.pan-10,L.left??-175,175);if(a=='right')cam.pan=lim(cam.pan+10,-175,L.right??175);if(a=='up')cam.tilt=lim(cam.tilt+10,-30,L.up??90);if(a=='down')cam.tilt=lim(cam.tilt-10,L.down??-30,90);say(/left|right/.test(a)?'Pan':'Tilt',/left|right/.test(a)?'The camera turns up to 175° to each side.':'The lens tilts from 30° down to 90° up.',22)}
 else if(a=='set'){cam.pan=cam.tilt=0;say('SET','The camera goes back to its start position.',22)}
 else if(a=='tele'||a=='wide'){cam.zoom=lim(cam.zoom+(a=='tele'?9:-9),0,99);say(a=='tele'?'Zoom T':'Zoom W',a=='tele'?'Zooms in.':'Zooms out.',22)}
 else if(a=='af'){setV(CF+'Focus Mode','Auto');say('AF','The camera focuses by itself.',22)}else if(a=='mf'){setV(CF+'Focus Mode','Manual');say('MF','You focus with F and N. The screen shows a value from 0 (near) to 99 (far).',22)}
 else if(a=='far'||a=='near'){if(V(CF+'Focus Mode')=='Auto')say('FOCUS','Press MF first.',22);else{cam.foc=lim(cam.foc+(a=='far'?4:-4),0,99);say(a=='far'?'FOCUS F':'FOCUS N',a=='far'?'Focuses further away.':'Focuses closer.',22)}}
 else if(a=='fast'||a=='slow')say(a.toUpperCase(),a=='fast'?'Pan, tilt and zoom are fast. Hold it for the maximum speed.':'Pan, tilt and zoom are slow. Hold it for the minimum speed.',22);
 else if(a=='rec'){cam.rec=!cam.rec;say('REC',cam.rec?'The camera records on the microSD card.':'Recording has stopped.',22)}
 else if(a=='preset'){cam.hold=!cam.hold;say('PRESET',cam.hold?'Hold it and press a number from 1 to 6 to store this position.':'PRESET is released.',22)}
 else if(/^n[1-6]$/.test(a)){const n=a[1];if(cam.hold){cam.store[n]={pan:cam.pan,tilt:cam.tilt,zoom:cam.zoom};cam.hold=false;say('Preset '+n,'The position is stored.',22)}else if(cam.store[n]){Object.assign(cam,cam.store[n]);say('Preset '+n,'The camera goes to the stored position.',22)}else say('Preset '+n,'Nothing is stored here yet. Hold PRESET and press the number to store a position.',22)}
 draw()}
function go(path){cam.on=true;note=null;const it=ALL[path];if(!it){m=null;return draw()}const ch=[];for(let i=it;i;i=i.up)ch.unshift(i);m={stack:[{title:'Main Menu',list:TREE,cur:0,top:0}]};
 ch.forEach((c,n)=>{const h=here();h.cur=Math.max(0,h.list.findIndex(x=>self(x)==c));if(n<ch.length-1)m.stack.push({title:bare(c.n),list:kids(c),cur:0,top:0})});draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{if(!m){act('menu');return}if(m.pop){act('set');return}const r=cv.getBoundingClientRect(),n=Math.floor(((e.clientY-r.top)/r.height*450-57)/53),h=here(),i=h.top+n;if(n>=0&&n<6&&i<h.list.length){if(i==h.cur)act('set');else{h.cur=i;note=null;draw()}}else if(n>=6)act('menu')});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'set',Escape:'mf',m:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});addEventListener('resize',draw);document.fonts?.load?.('600 24px "Barlow Semi Condensed"').then(draw);
draw();window.__sim={act,go,cam,ALL,get m(){return m}};
}
