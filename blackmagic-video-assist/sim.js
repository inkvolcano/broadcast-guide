/* Practice touchscreen of the Video Assist. Every reaction comes from the manual (November 2025); what the manual leaves open is said in the line below the screen. */
{
const $=q=>document.querySelector(q),m=VAM.find(x=>x.id==decodeURIComponent(location.hash.slice(1)))||VAM[0],MON=['1 and 2','3 and 4','5 and 6','7 and 8','9 and 10','11 and 12','13 and 14','15 and 16'];
let S=VA_START(m),say='Tap the screen. The gestures are the buttons below it.',hits=[],timer=0,plain='',pend=null,wb0=[50,50];
const cv=$('#cv');cv.width=1440;cv.height=1440*m.H/1920;
const PG={home:[8,11,12],store:[29,54],drives:[29,30],fmt:[54,55],lutman:[38],wb:[37,38],slate:[39,40],scene:[40,41],take:[41,42]},OVP={zebra:[13],focus:[13,14],guides:[14],grid:[15],false:[15,16],con:[16],bri:[16,17],sat:[16]},SCP={video:[23,24],waveform:[24,25],parade:[25,26],vector:[26,27],histogram:[27,28]},TP={record:[12,17,18],monitor:[13,33,34],audio:[34,35],setup:[21,22,35,36,37],luts:[38,39]};
const pages=()=>S.scr=='home'?S.pop=='batt'?[23]:S.pop=='audio'?[31,32]:S.ov?OVP[S.ov]:S.scope?SCP[S.scope]:S.zoom>1?[28]:PG.home:S.scr=='menu'?TP[S.tab]:S.scr=='slate'?S.st=='clips'?[39,40]:S.st=='project'?[42,43]:[43]:PG[S.scr];
const post=()=>parent.postMessage({sim:{h:Math.ceil($('main').getBoundingClientRect().height)+36,state:{va:{...S}}}},'*');
const paint=()=>{hits=VA_LCD(cv.getContext('2d'),cv.width,cv.height,S,m)};
const wantPlain=()=>{if(S.scr=='home'){if(S.scope&&S.gear)return'gear';if(['focus','grid','sat'].includes(S.ov))return S.ov;return''}if(S.scr!='menu')return'';const pic=VA_TABS.find(t=>t[0]==S.tab)[3];if(S.page!=pic||plain==S.tab)return S.tab=='luts'?'':S.tab;if(S.tab=='record'&&m.g12&&S.codec!='ProRes')return'record';return''};
const setKey=(k,v)=>{S[k]=v;if(k=='gx'&&v)S.gc=0;if(k=='gc'&&v)S.gx=0;if((k=='g3'||k=='gx'||k=='gc')&&v)S.grid=1;if(k=='codec')S.q=VA_CODECS(m)[v][0]};
const drawPlain=()=>{const at=wantPlain(),el=$('#plain');if(!at){el.innerHTML='';return}
 let l=VA_PLAIN.filter(q=>q.at==at&&VA_HAS(q,m)&&!(q.q&&S.codec=='ProRes'));if(at=='record'&&S.page==0&&plain!='record')l=l.filter(q=>q.q);
 el.innerHTML=`<h2>${{record:'Record',monitor:'Monitor',audio:'Audio',setup:'Setup',focus:'Focus assist',grid:'Grids',sat:'Saturation',gear:'Scope settings'}[at]}: settings without a picture</h2><p>The manual describes these but does not show how they look on the screen${/record|monitor|audio|setup/.test(at)?' or on which page they are':''}, so they are a plain list here. A dash means that the manual does not give the start value.</p>`+l.map((q,i)=>{const r=q.q?VA_CODECS(m)[S.codec]:q.r,k=q.q?'q':q.key;let c='';
  if(q.info)c=`<span>${q.info}</span>`;else if(q.act)c=`<button class="b" data-p="act" data-v="${q.act}">${q.b}</button>`;else if(q.t)c=`<input data-t="${k}" aria-label="${q.n}" value="${String(S[k]).replace(/"/g,'&quot;')}" placeholder="–">`;
  else if(r.length>7)c=`<select data-k="${k}" aria-label="${q.n}">${S[k]===''?'<option value="">–</option>':''}${r.map(v=>`<option${S[k]==v?' selected':''}>${v}</option>`).join('')}</select>`;
  else c=r.map(v=>{const [n,x]=Array.isArray(v)?v:[v,v];return`<button class="b" data-k="${k}" data-v="${x}" aria-pressed="${x!=='-'&&x!=='+'&&S[k]==x&&S[k]!==''}">${n}</button>`}).join('')+(S[k]===''?'<span aria-label="not documented">–</span>':'');
  return`<div class="it"><b>${q.n}</b>${q.what?`<p>${q.what}</p>`:''}${q.warn?`<p class="w">${q.warn}</p>`:''}<div>${c}</div>${q.p.map(p=>`<a href="${VA_DOC}#page=${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join('')}</div>`}).join('');
 el.querySelectorAll('button[data-k]').forEach(b=>b.onclick=()=>{const k=b.dataset.k,v=b.dataset.v;if(v=='-'||v=='+')S[k]=Math.max(0,Math.min(100,S[k]+(v=='+'?10:-10)));else setKey(k,isNaN(v)||v===''||typeof VA_START(m)[k]=='string'?v:+v);say=b.closest('.it').querySelector('b').textContent+(v=='-'||v=='+'?' changed.':': '+b.textContent+'.');draw();[...$('#plain').querySelectorAll('button[data-k]')].find(x=>x.dataset.k==k&&x.dataset.v==v)?.focus()});
 el.querySelectorAll('select').forEach(b=>b.onchange=()=>{S[b.dataset.k]=b.value;say=b.getAttribute('aria-label')+': '+b.value+'.';draw()});el.querySelectorAll('[data-t]').forEach(b=>b.onchange=()=>{S[b.dataset.t]=b.value;say=b.getAttribute('aria-label')+' changed.';$('#say').textContent=say;post()});el.querySelectorAll('[data-p]').forEach(b=>b.onclick=()=>act(b.dataset.v))};
const draw=()=>{const f=document.activeElement?.dataset?.a;paint();const H=$('#hits');H.innerHTML='';hits.forEach(h=>{const st=`left:${h.x/19.2}%;top:${h.y/m.H*100}%;width:${h.w/19.2}%;height:${h.h/m.H*100}%`;if(h.s){const i=document.createElement('input');i.type='range';i.min=h.lo;i.max=h.hi;i.step=1;i.value=S[h.s];i.style.cssText=st;i.dataset.a='sl:'+h.s;i.setAttribute('aria-label',{zl:'Zebra level',gd:'Frame guide',con:'Contrast',bri:'Brightness',spk:'Speaker level',hp:'Headphone level',x1:'XLR 1 input level',x2:'XLR 2 input level',wt:'LCD temperature',wn:'LCD tint'}[h.s]);i.oninput=()=>{S[h.s]=+i.value;paint();post()};i.onchange=()=>act('slid:'+h.s);H.append(i)}else{const b=document.createElement('button');b.type='button';b.style.cssText=st;b.dataset.a=h.a;b.title=h.n;b.setAttribute('aria-label',h.n);b.onclick=()=>act(h.a);H.append(b)}});if(f)[...H.children].find(x=>x.dataset.a==f)?.focus({preventScroll:true});
 const G=[];if(S.scr=='home'){if(!S.ov&&!S.scope)G.push(['swipe','Swipe up or down']);if(S.scope!='waveform'&&S.scope!='parade'&&S.scope!='histogram')G.push(['dbl','Tap twice']);if(S.zoom>1&&!S.scope)G.push(['pinch+','Pinch out'],['pinch-','Pinch in']);if(S.mode=='play')G.push(['jog','Swipe left or right']);if(!S.ov&&!S.scope&&S.bars){if(S.hist!='On')G.push(['hold','Hold a skip button']);if(S.rec)G.push(['holdrec','Hold record'])}G.push(['slate','Swipe from the left edge'])}else if(S.scr=='menu')G.push(['pg:-1','Swipe right'],['pg:1','Swipe left']);if(pend=='format')G.push(['fmtgo','Hold Format for 3 seconds'],['fmtno','Cancel']);if(pend=='reset')G.push(['resetgo','Confirm the reset'],['resetno','Cancel']);
 $('#ges').innerHTML=G.map(([a,t])=>`<button class="b" data-g="${a}">${t}</button>`).join('');$('#ges').querySelectorAll('button').forEach(b=>b.onclick=()=>act(b.dataset.g));
 $('#say').textContent=say;$('#pg').innerHTML=pages().map(p=>`<a href="${VA_DOC}#page=${p}" target="_blank" rel="noopener">Manual page ${p}</a>`).join('');drawPlain();post()};
const run=()=>{const on=S.mode=='rec'||S.mode=='play';if(on&&!timer){let t=performance.now(),f=S.frames;const n=Math.round(+S.std.split('p')[1]);timer=setInterval(()=>{S.frames=f+Math.floor((performance.now()-t)/1000*n);if(S.scr=='home'){paint();post()}},200)}if(!on&&timer){clearInterval(timer);timer=0}};
const NAMES={tcpre:'Timecode preset',fmtn:'Name',pn:'Project name',pc:'Camera',pd:'Director',po:'Camera operator',lt:'Lens type',li:'Iris',lf:'Focal length',ld:'Distance',lr:'Filter'};
const OVS={zebra:'Zebra: lines over parts brighter than the level.',focus:'Focus assist: lines on the sharpest edges.',guides:'Frame guides: another picture shape.',grid:'Grids: thirds, crosshairs or a center dot.',false:'False color: green is middle grey, pink lighter skin, red clipped white, purple lost black.',con:'Contrast of the screen. The recording does not change.',bri:'Brightness of the screen. The recording does not change.',sat:'Saturation of the screen. The recording does not change.'};
const act=a=>{const [c,...r]=String(a).split(':'),v=r.join(':');if(c!='tog'&&c!='ov')S.x=0;$('#edit').hidden=true;const home=()=>{S.scr='home';S.pop='';plain=''},ovk={zebra:'zl',guides:'gd',con:'con',bri:'bri',sat:'sat'}[S.ov];
 if(c=='home'){home();S.ov='';S.scope='';say='The main screen.'}
 else if(c=='off')say=v+': this model does not have it. The screen in the manual is that of a 7″ 12G HDR.';
 else if(c=='ovbtn'){home();S.scope='';S.ov=S.ov?'':'zebra';S.bars=1;say=S.ov?OVS.zebra+' The other overlays are next to it.':'Overlay settings closed.'}
 else if(c=='ov'){home();S.scope='';S.ov=v;S.bars=1;if(v=='zebra'||v=='guides'||v=='false'||v=='focus'||v=='grid'){S.clean=0;if(S.auto1&&S.auto1!=v){S[S.auto1]=0;S.auto1=''}if(!S[v]){S[v]=1;S.auto1=v;if(v=='grid'&&!S.gx&&!S.gc)S.g3=1}}say=OVS[v]}
 else if(c=='tog'){if(S.clean&&v!='clean'&&S.scr=='menu')say='Clean feed is on, so all overlays are off. Turn clean feed off first.';else if(v=='lut'&&S.lon<0)say='Choose a LUT in the LUTs tab first.';else{S[v]=S[v]?0:1;if(S.auto1==v)S.auto1='';if(v=='grid'&&S.grid&&!S.g3&&!S.gx&&!S.gc)S.g3=1;say={clean:'Clean feed',lut:'Display 3D LUT',zebra:'Zebra',focus:'Focus assist',guides:'Frame guides',grid:'Grid',false:'False color',blue:'Blue only'}[v]+(S[v]?' on.':' off.')+(v=='clean'&&S[v]?' All overlays are off.':v=='lut'&&S[v]?' This copy does not change the look of the test picture.':'')}}
 else if(c=='inc'||c=='dec'){const d=c=='inc'?1:-1,mx=ovk=='gd'?6:100;S[ovk]=Math.max(0,Math.min(mx,S[ovk]+d*(ovk=='gd'?1:5)));say=ovk=='gd'?'Frame guide '+VA_GUIDES[S.gd]+'.':'Now '+S[ovk]+'%. The manual does not say how big one step is.'}
 else if(c=='slid')say='Changed.';
 else if(c=='codec'||c=='src'){home();S.scr='menu';S.tab='record';S.page=0;say='This opens the record tab of the menu.'}
 else if(c=='std')say='The video standard of the input. It is only shown here: '+S.std+'.';
 else if(c=='tc'){S.tcm=S.tcm=='tc'?'ct':'tc';say=S.tcm=='tc'?'Timecode. The TC icon shows that.':'Time counter.'}
 else if(c=='batt'){const on=S.pop!='batt'||S.scr!='home';home();S.ov=S.scope='';S.pop=on?'batt':'';say=on?'Charge of both batteries. The one with the lowest charge is used first.':'Closed.'}
 else if(c=='audio'){const on=S.pop!='audio'||S.scr!='home';home();S.ov=S.scope='';S.bars=1;S.pop=on?'audio':'';say=on?(m.s7?'Levels of the XLR inputs, the speaker and the headphones. Keep the peaks in the yellow part.':'Levels of the speaker and the headphones.'):'Closed.'}
 else if(c=='scopes'){home();S.ov='';S.full=0;S.gear=0;S.scope=S.scope?'':'video';say=S.scope?'Choose a scope. Video shows the picture without a scope.':'Scopes closed.'}
 else if(c=='sc'){home();S.ov='';if(v=='full'){S.scope=S.scope&&S.scope!='video'?S.scope:'waveform';S.full=1}else{S.scope=v;S.full=0}S.vz=1;say={video:'The picture without a scope.',waveform:'Waveform: brightness from 0% to 100%.',parade:'Parade: red, green and blue apart.',vector:'Vectorscope: hue and saturation.',histogram:'Histogram: black at the left, white at the right.',full:'The scope fills the screen.'}[v]}
 else if(c=='full'){S.full=S.full?0:1;say=S.full?'The scope fills the screen, with a small picture at the top right. On the unit you can drag it.':'The scope lies over the picture again.'}
 else if(c=='gear'){home();S.ov='';if(!S.scope||S.scope=='video')S.scope='waveform';S.gear=S.gear?0:1;say=S.gear?'Scope settings: see below the screen.':'Scope settings closed.'}
 else if(c=='menu'){if(S.scr=='menu'){home();say='Menu closed.'}else{home();S.ov=S.scope='';S.scr='menu';S.page=VA_TABS.find(t=>t[0]==S.tab)[3];say='The menu has five tabs.'}}
 else if(c=='tab'){S.scr='menu';S.ov=S.scope='';plain='';S.tab=v;S.page=VA_TABS.find(t=>t[0]==v)[3];say=`The ${v=='luts'?'LUTs':v} tab, page ${S.page+1} of ${VA_TABS.find(t=>t[0]==v)[2]}.`}
 else if(c=='pg'){const t=VA_TABS.find(t=>t[0]==S.tab),n=Math.max(0,Math.min(t[2]-1,S.page+ +v));say=n==S.page?`This is the ${n?'last':'first'} page.`:`Page ${n+1} of ${t[2]}.`;S.page=n;plain=''}
 else if(c=='plain'){if(['focus','grid','sat'].includes(v))return act('ov:'+v);if(v=='gear'){S.gear=0;return act('gear')}S.scr='menu';S.ov=S.scope='';S.tab=v;const t=VA_TABS.find(t=>t[0]==v);S.page=v=='audio'||v=='setup'?0:1;plain=v;say='The settings are in the list below the screen.'}
 else if(c=='set'){const [k,...x]=v.split(':');setKey(k,x.join(':'));say=k=='input'?`Input ${S.input}.`:k=='codec'?`Codec ${S.codec}.`:x.join(':')+'.'}
 else if(c=='mon'){S.mon=MON[(MON.indexOf(S.mon)+1)%8];say=`Monitor channels ${S.mon}. The manual shows only the choice 1 and 2, this copy steps through the other pairs.`}
 else if(c=='rec'){home();if(S.rec)say='Already recording. Tap stop to end it.';else{S.ov=S.scope='';S.mode='rec';S.rec=1;S.frames=0;S.loop=0;S.shut=0;say='Recording. The timecode and the bar of the card are red'+(S.tally=='Off'?'.':', and so is the tally light on top.');if(m.slots[S.active].f==0)S.active=0;if(S.auto)S.good=0}}
 else if(c=='stop'){home();if(S.rec){say='Recording stopped.';S.rec=0;S.mode='live';S.frames=0;if(S.auto)S.take++}else if(S.mode=='play'){S.mode='pause';say='Stopped on one frame of the clip.'}else{if(S.mode=='pause'){S.mode='live';S.frames=0}say='Nothing is playing or recording.'}S.loop=0;S.shut=0}
 else if(c=='play'){home();if(S.rec)say='Stop the recording first. The manual does not describe playing while recording.';else if(S.shut){S.shut=0;say='Back to normal play and skip buttons.';S.mode='play'}else if(S.mode=='play'){S.loop=(S.loop+1)%3;say=['Normal playback again.','Loop: this clip repeats.','Loop all: all clips repeat.'][S.loop]}else{S.mode='play';say='Playing clip '+S.clip+'.'}}
 else if(c=='prev'||c=='next'){if(S.shut)say=(c=='next'?'Fast forward':'Rewind')+'. Each tap changes the speed, from x1/2 up to x50. The manual does not list the steps between.';else if(S.mode!='play'){S.mode='play';S.frames=0;say='Clip '+S.clip+'.'}else{S.clip=Math.max(1,Math.min(30,S.clip+(c=='next'?1:-1)));S.frames=0;say=c=='next'?'Clip '+S.clip+'.':'Clip '+S.clip+'. On the unit the first tap goes to the start of the clip.'}clearInterval(timer);timer=0}
 else if(c=='hold'){S.shut=S.shut?0:1;if(S.mode!='play')S.mode='play';say=S.shut?'Shuttle: the skip buttons now rewind and fast forward. Tap stop or play to go back.':'Skip buttons again.'}
 else if(c=='holdrec'){const o=m.slots.findIndex((q,i)=>i!=S.active&&q.f);if(m.s7&&o>=0){S.active=o;say=`The recording goes on in slot ${o+1} without losing a frame. You can take out the other one.`}else say=m.s7?'There is no other card with space, so the recording stays in this slot.':'The manual describes this for 7″ models with a second card or drive.'}
 else if(c=='swipe'){home();S.bars=S.bars?0:1;say=S.bars?'The bars are back.':m.s7?'The lower bar is hidden. The upper bar always stays.':'Both bars are hidden.'+(S.rec?' The red mark at the bottom shows that it records.':'')}
 else if(c=='jog'){S.frames=Math.max(0,S.frames+25);clearInterval(timer);timer=0;say='You jog through the clip.'}
 else if(c=='dbl'){if(S.scope=='vector'){S.vz=S.vz==4?1:S.vz*2;say=S.vz==1?'Normal size.':`Vectorscope ${S.vz}x larger.`}else{S.zoom=S.zoom>1?1:2;say=S.zoom>1?'2x zoom, to check the focus. On the unit you can drag the picture. The outputs do not change.':'Normal size.'}}
 else if(c=='zoom'){home();S.ov=S.scope='';S.zoom=2;say='2x zoom, to check the focus. The outputs do not change.'}
 else if(c=='pinch+'||c=='pinch-'){S.zoom=Math.max(1.5,Math.min(4,S.zoom+(c=='pinch+'?.5:-.5)));say='Zoom '+S.zoom+'x. The manual does not give the smallest and largest zoom.'}
 else if(c=='store'){S.scr='store';S.ov=S.scope='';pend=null;say='Storage settings. Tap a card to record to it.'}
 else if(c=='exit'){home();say='Back on the main screen.'}
 else if(c=='slot'){S.active=+v;say=`Card ${+v+1} is now active.`+(m.slots[v].f?'':' In the pictures of the manual, the main screen shows no card in slot 2.')}
 else if(c=='drives'){S.scr='drives';say='All drives on the USB-C port. The blue line marks the active one.'}
 else if(c=='drv'){S.dsel=+v;say=S.dsel==S.dact?'This drive is already active, so Use Drive is off.':'Tap Use Drive to make this the active drive.'}
 else if(c=='usedrv'){S.dact=S.dsel;say='This is now the active drive.'}
 else if(c=='fmt'){S.scr='fmt';S.fmtk=v;S.fmtn=v=='Card 1'?S.nm1||'VA101':v=='Drive'?'Drive '+(16+S.dsel):'A002';say='Give it a name and choose the format.'}
 else if(c=='dofmt'){pend='format';say='The unit warns that everything will be erased. Hold Format for three seconds to go on. The manual does not picture this warning.'}
 else if(c=='fmtgo'){pend=null;if(S.fmtk=='Card 1'){S.nm1=S.fmtn;S.fdone=1}S.scr='store';say='Formatting complete. Tap OK on the unit to return to the storage settings.'}
 else if(c=='fmtno'){pend=null;say='Nothing was erased.'}
 else if(c=='lut'){S.lsel=+v;say='Tap the tick to use this LUT.'}
 else if(c=='lutok'){S.lon=S.lsel;S.lut=1;say=VA_LUTS[S.lon]+' is in use. This copy does not change the look of the test picture.'}
 else if(c=='lutman'){S.scr='lutman';S.ov=S.scope='';say='Import a .cube file, or export the selected LUT.'}
 else if(c=='lutdel')say='The manual shows this bin but does not describe it.';
 else if(c=='import')say=S.man=='Import LUT'?`Next, the unit shows the LUTs on ${S.from.toLowerCase()}. Pick one and tap Import. The manual does not picture that list.`:'The manual shows this choice but does not describe it.';
 else if(c=='wb'){wb0=[S.wt,S.wn];S.scr='wb';say='Move the sliders until both fields look neutral grey.'}
 else if(c=='wbr'){S.wt=S.wn=50;say='Back to the factory setting.'}
 else if(c=='wbx'){[S.wt,S.wn]=wb0;S.scr='menu';say='Not saved.'}
 else if(c=='wbs'){S.scr='menu';say='Saved.'}
 else if(c=='reset'){pend='reset';say='The unit asks you to confirm. It erases stored LUTs and presets and sets everything back.'}
 else if(c=='resetgo'){pend=null;S=VA_START(m);say='Factory reset done.'}
 else if(c=='resetno'){pend=null;say='Nothing was changed.'}
 else if(c=='slate'){S.scr='slate';S.pop='';S.ov=S.scope='';if(v=='scene'||v=='take'){S.st='clips';act('ed:'+v);return true}S.st=v||'clips';say='The digital slate. What you enter goes with '+(S.mode=='play'?'the clip you are playing.':'the next clip.')}
 else if(c=='st'){S.scr='slate';S.st=v;say={clips:'Details of the clip.',project:'The same for all clips.',lens:'The unit suggests lens names while you type.'}[v]}
 else if(c=='up'||c=='dn'){const d=c=='up'?1:-1;if(v=='scene'){const n=(parseInt(S.scene)||1)+d;if(n>=1&&n<=999){S.scene=''+n;S.take=1}say='Scene '+S.scene+'. The take goes back to 1.'}else{S[v]=Math.max(1,S[v]+d);say=(v=='reel'?'Reel ':'Take ')+S[v]+'.'}}
 else if(c=='ed'){S.scr=v;S.ed=''+S[v];S.eshot=v=='scene'?S.shot:S.tk;say=v=='scene'?'Type the scene number, with a letter for the shot. Suggestions are at the left, shot types at the right.':'Type the take number. Pick a tag at the right. A counts takes by itself.'}
 else if(c=='k'){S.ed=(S.ed+v).slice(0,8);say=S.ed}
 else if(c=='kdel'){S.ed=S.ed.slice(0,-1);say=S.ed||'Empty.'}
 else if(c=='kclr'){S.ed='';say='Empty.'}
 else if(c=='kabc'){const l=/([A-Z])$/.exec(S.ed),n=l?String.fromCharCode(l[1]=='Z'?65:l[1].charCodeAt(0)+1):'A';S.ed=S.ed.replace(/[A-Z]$/,'')+n;say=`ABC opens the letters. The manual does not picture them. This copy adds the letter ${n}.`}
 else if(c=='kno')say='More characters. The manual does not picture them.';
 else if(c=='sug'){S.ed=v;say='Suggestion '+v+'.'}
 else if(c=='shot'){S.eshot=S.eshot==v?'':v;say={WS:'Wide shot',MS:'Medium shot',MCU:'Medium close up',CU:'Close up',BCU:'Big close up',ECU:'Extreme close up',PU:'Pick up: filmed later to add material',VFX:'Visual effects',SER:'Series: several takes while the camera keeps running'}[v]+(S.eshot?'.':': off.')}
 else if(c=='auto'){S.auto=S.auto?0:1;say='Automatic take counting '+(S.auto?'on.':'off.')}
 else if(c=='kok'){if(S.scr=='scene'){const n=parseInt(S.ed);if(!(n>=1&&n<=999)){say='Scene numbers go from 1 to 999.';draw();return true}if(S.ed.trim()!=S.scene)S.take=1;S.scene=S.ed.trim();S.shot=S.eshot}else{S.take=Math.max(1,parseInt(S.ed)||1);S.tk=S.eshot}S.scr='slate';S.st='clips';say='Updated.'}
 else if(c=='good'){S.good=S.good?0:1;say=S.good?(S.mode=='play'?'Good take: tag on the clip you are playing.':'Good take: tag on the last clip you recorded.'):'Tag removed.'}
 else if(c=='resetp'){S.pn=S.pc=S.pd=S.po='';say='The project data is empty.'}
 else if(c=='resetl'){S.lt=S.li=S.lf=S.ld=S.lr='';say='The lens data is empty.'}
 else if(c=='edit'){$('#edit').hidden=false;$('#edl').textContent=NAMES[v];$('#ed').value=S[v];$('#edit').dataset.k=v;say='Type in the field below the screen. On the unit a keyboard appears.';draw();$('#ed').focus();return true}
 else return false;run();draw();return true};
$('#edit').onsubmit=e=>{e.preventDefault();const k=$('#edit').dataset.k,v=$('#ed').value.trim();if(k=='tcpre'&&!/^\d\d:\d\d:\d\d:\d\d$/.test(v)){say='Use the form 00:00:00:00.';$('#say').textContent=say;return}S[k]=v;$('#edit').hidden=true;say=NAMES[k]+' changed.';draw()};
const go=g=>act(g);addEventListener('message',e=>{const g=e.data?.guide;if(g?.go)go(g.go);if(g?.act)act(g.act)});addEventListener('resize',post);draw();document.fonts?.load('500 44px "Barlow Semi Condensed"').then(draw).catch(()=>{});window.__sim={go,act,state:()=>({...S,say,pend})};
}
