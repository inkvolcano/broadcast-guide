/* Working menu of the JVC GY-HM100. How the menu moves: instructions page 57. Camera behaviour: pages 20 to 49. Files: pages 50 to 53. */
{
const $=i=>document.getElementById(i),cv=$('c'),PDF='https://manuals.jvckenwood.com/download/files/LYT2089-001D.pdf#page=';
const prep=(l,path,up)=>l.map(i=>{const p=[...path,key(i)],o=i.o?i.o.split('|'):null,d=!o?-1:o.findIndex(x=>x[0]=='*');
 const x={...i,up,m:i.m||up?.m||'vspq',path:p.join('>'),opts:o?.map(v=>v.replace(/^\*/,'')),v:d,d};x.s=i.s?prep(i.s,p,x):null;return x});
const TREE=prep(MENU,[],null),ALL={};(function walk(l){for(const i of l){ALL[i.path]=i;if(i.s)walk(i.s)}})(TREE);
const V=p=>{const i=ALL[p];return i.opts[i.v]},setV=(p,v)=>{const i=ALL[p],n=i.opts.indexOf(v);if(n>=0)i.v=n},on=p=>V(p)=='ON';
const CP='CAMERA PROCESS>',CS='CAMERA SETTINGS>',CN='CONNECTION SETTINGS>',DP='DISPLAY SETTINGS>',WC='WIND CUT>';
/* camera state that is not a menu setting. Readings start as in the figures on pages 15 to 17. */
const cam={on:true,media:false,still:false,full:false,irOn:false,fi:0,shOn:false,shi:0,adj:'',aeOn:false,ae:0,lock:false,gsw:'H',wsw:'PRST',nd:'OFF',af:true,ring:'FOCUS',macroU:null,lolux:false,prog:0,pop:null,bar:null,area:1,areaSet:false,areaLock:false,rec:false,open:false,rev:false,st:0,slot:'A',tc0:[0,0,0,0],tc:0,t0:0,note:'',noteT:0,modeT:0,photoT:0,shots:0,focusT:0,vol:8,volT:0,zoom:1,zoomT:0,info:'',day:[10,1,2009,4,50,1],top:80,btm:70};
const FN=['1.8','2.0','2.2','2.5','2.8','3.2','3.5','4.0','4.5','5.0','5.6','6.3','7.1','8.0'],PROG=['OFF','PORTRAIT','SPORTS','SNOW','SPOTLIGHT','TWILIGHT'],PT=['','PORT','SPORT','SNOW','SPOT.L','TWIL.'];
const MON='JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' '),t2=n=>String(n).padStart(2,'0');
/* recorded files: nine example thumbnails, one of them with an OK mark as in the figure on page 51 */
const mk=()=>Array.from({length:9},(_,i)=>({v:i,ok:i==3,no:i+1}));let vids=mk(),pics=mk();const files=()=>cam.still?pics:vids;
const pb={view:'index',i:0,d:1,byDate:false,mode:'play',sp:1,osdT:0,pick:''};
let m=null,scr=null; /* m: open menu. scr: a full screen of its own, such as TC PRESET */
const sys=()=>V('SYSTEM SELECT'),vres=()=>sys().split('-')[0],fr=()=>sys().split('-')[1],mode=()=>cam.media?(cam.still?'q':'p'):cam.still?'s':'v';
const RL={'1080-60/30':['1920/60i(HQ)','1440/60i(HQ)','1440/60i(SP)','1920/30p(HQ)'],'720-60/30':['1280/60p(HQ)','1280/60p(SP)','1280/30p(HQ)','1280/30p(SP)'],'1080-50/25':['1920/50i(HQ)','1440/50i(HQ)','1440/50i(SP)','1920/25p(HQ)'],'720-50/25':['1280/50p(HQ)','1280/50p(SP)','1280/25p(HQ)','1280/25p(SP)'],'1080-24':['1920/24p(HQ)'],'720-24':['1280/24p(HQ)','1280/24p(SP)']};
function sync(){const r=ALL['REC MODE'],mp4=/MP4/.test(V('FILE FORMAT')),l=RL[sys()].filter(x=>!(mp4&&/^1440.*HQ/.test(x)));if(r.opts.join()!=l.join()){const k=r.opts[r.v];r.opts=l;r.v=Math.max(0,l.indexOf(k))}
 const eu=fr()=='50/25',c=ALL[CN+'COMPONENT OUTPUT'],h=ALL[CN+'HDMI OUTPUT'];c.opts=eu?['576i']:['480i','720p','1080i'];if(c.v>=c.opts.length)c.v=0;h.opts=eu?['AUTO','576p','576i']:['AUTO','480p','480i']}
const steps=()=>cam.still?['1/4','1/8','1/15','1/30','1/60','1/80','1/125','1/250','1/500','1/1000','1/2000','1/4000','1/8000']:fr()=='50/25'?['1/3.13','1/6.25','1/12.5','1/25','1/50','1/80','1/120','1/250','1/500','1/1000','1/2000','1/4000','1/10000']:fr()=='24'?['1/3','1/6','1/12','1/24','1/48','1/60','1/100','1/250','1/500','1/1000','1/2000','1/4000','1/10000']:['1/3.75','1/7.5','1/15','1/30','1/60','1/80','1/100','1/250','1/500','1/1000','1/2000','1/4000','1/10000'];
const shut=()=>steps()[4+cam.shi],faw=()=>cam.full||V(CP+'FAW')==(cam.wsw=='PRST'?'PRESET':cam.wsw),gain=()=>V(CP+'GAIN '+cam.gsw),agc=()=>cam.full||gain()=='AGC',bars=()=>!cam.full&&!cam.still&&on(CP+'COLOR BAR'),macro=()=>cam.macroU??(!cam.full&&on(CP+'TELE MACRO')),spot=()=>!cam.full&&V(CP+'PHOTOMETRY AREA')=='SPOT',drop=()=>V('TC/UB>DROP FRAME')=='DROP'&&fr()=='60/30';
const locked=()=>cam.rec||cam.open;
const grey=i=>{const p=i.path||'',c=p.startsWith(CP)?p.slice(CP.length):'';
 if(cam.full&&/^(FAW|GAIN|WHITE|PHOTO|COLOR BAR|TELE)/.test(c))return 'Not in Full Auto. Press FULL AUTO for the Manual shooting mode first.';
 if(c=='GAMMA LEVEL'&&V(CP+'GAMMA')=='OFF')return 'Only with GAMMA at STANDARD or CINEMA.';
 if(c=='PRESET TEMP.'&&V(CP+'FAW')=='PRESET')return 'Does nothing while FAW is set to PRESET.';
 if(/^WHITE/.test(c)&&(cam.wsw=='PRST'||faw()))return 'Only with the WHT.BAL. switch on A or B, without FAW.';
 if(p=='REC MODE'&&sys()=='1080-24')return 'Fixed at 1920/24p(HQ) with SYSTEM SELECT at 1080-24.';
 if(p=='TC/UB>DROP FRAME'&&fr()!='60/30')return 'Only with SYSTEM SELECT at 1080-60/30 or 720-60/30.';
 if(p==CN+'COMPONENT OUTPUT'&&fr()=='50/25')return 'Fixed at 576i with SYSTEM SELECT at 50/25.';
 return ''};
const now=()=>performance.now(),later=(k,ms)=>{cam[k]=now()+ms;setTimeout(draw,ms+30)},note=t=>{cam.note=t;later('noteT',5000)};
const nT=v=>v=='NORMAL'?'0':v;
const day=()=>{const [mo,d,y,h,mi,pm]=cam.day;return [`${h}:${t2(mi)} ${pm?'PM':'AM'}`,`${MON[mo]}.${d}.${y}`]};
const tcode=()=>{const [h,mi,s,f]=cam.tc0,t=h*3600+mi*60+s+Math.floor(cam.tc);return `${t2(Math.floor(t/3600)%24)}:${t2(Math.floor(t/60)%60)}:${t2(t%60)}${drop()?'.':':'}${t2((f+Math.floor(cam.tc*30))%(fr()=='60/30'?30:fr()=='24'?24:25))}`};
/* how much lighter or darker the drawn picture gets, in stops, counted from F1.8, 1/60, 18dB and no ND filter */
function exposure(){if(cam.lolux)return .5;const man=!cam.full&&cam.irOn&&cam.shOn&&!agc();return (cam.aeOn?cam.ae*.4:0)+(man?(cam.nd=='ON'?-3.3:0)+2*Math.log2(1.8/FN[cam.fi])+(parseFloat(gain())-18)/6+Math.log2(60/parseFloat(shut().slice(2))):0)}
const lists=()=>{const c=mode(),l=TREE.filter(i=>i.m.includes(c)&&i.path!='ON-SCREEN DISPLAY');if(!cam.media)return l;const by=['DELETE','OK MARK','COPY','MOVE','DISPLAY SETTINGS','CAMERA SETTINGS','CONNECTION SETTINGS','MEDIA SETTINGS'];return [...by.map(k=>l.find(i=>i.path==k)).filter(Boolean),ALL['ON-SCREEN DISPLAY']]};
const kids=i=>i.s.filter(k=>k.m.includes(mode())),here=()=>m&&m.stack.at(-1);
/* value shown at the right of a line. The figure on page 57 draws MOV, 1080 60/30, 1920 60i HQ, OFF and ON as marks */
const shown=i=>{if(i.s||!i.opts)return '';const v=i.opts[i.v]||'';if(i.path=='FILE FORMAT')return /MP4/.test(v)?'MP4':'MOV';if(i.path=='SYSTEM SELECT')return v.split('-');if(i.path=='REC MODE'){const q=/(\d+)\/(\w+)\((\w+)\)/.exec(v);return [q[1],q[2]+' '+q[3]]}return v};
function view(){
 const T=now(),q=/(\d+)\/(\w+)\((\w+)\)/.exec(V('REC MODE')),fc=/MP4/.test(V('FILE FORMAT'))?'#ff9d3c':'#5fa0ff',dy=day(),mp4=/MP4/.test(V('FILE FORMAT'))?'MP4':'MOV';
 const o={k:'cam',off:!cam.on&&cam.info!='batt',still:cam.still,fc,slot:cam.slot,auto:on(CS+'SLOT AUTO SWITCHING'),time:dy[0],day:dy[1],fmt:[q[1],vres(),q[2],q[3]],file:mp4,vres:vres(),rate:q[2],vol:cam.volT>T?cam.vol:null,note:cam.noteT>T?cam.note:''};
 if(cam.info=='batt'){o.k='batt';return o}if(!cam.on)return o;
 if(cam.info){o.k='max';o.sd=cam.info;o.cur=ALL['REC MODE'].v;const ex=sys()=='1080-60/30'&&cam.info=='A'?{'1920/60i(HQ)':'1h30m','1440/60i(HQ)':'1h20m','1440/60i(SP)':'2h10m','1920/30p(HQ)':'1h40m'}:{};o.list=ALL['REC MODE'].opts.map(r=>{const z=/(\d+)\/(\w+)\((\w+)\)/.exec(r);return [z[1],z[2],z[3],ex[r]||'-']});o.pie=cam.info=='A';return o}
 if(scr){Object.assign(o,{k:scr.k,i:scr.i});if(scr.k=='tc'){o.v=scr.v.map(t2);o.drop=drop()}if(scr.k=='clock')o.v=[MON[scr.v[0]],scr.v[1],scr.v[2],scr.v[3],t2(scr.v[4]),scr.v[5]?'PM':'AM'];
  if(scr.k=='file')Object.assign(o,{title:scr.load?'LOAD FILE':'STORE FILE',load:scr.load,ext:'EXT'+(scr.e+1),name:scr.names[scr.e],go:scr.load?'EXECUTE':'UPDATE'});if(scr.k=='keys')Object.assign(o,{name:scr.name,keys:KEYS,x:scr.x,y:scr.y});
  if(scr.k=='copy')Object.assign(o,{title:scr.title,dir:scr.ba?'SD B→SD A':'SD A→SD B',unit:scr.one?(cam.still?'FILE':'SCENE'):'ALL',n:scr.one?String(files().filter(f=>f.sel).length).padStart(4,'0'):'0059'});return o}
 if(m){const h=here(),l=h.list;h.top=Math.max(Math.min(h.top,h.cur),h.cur-3,0);Object.assign(o,{k:'menu',menu:{title:h.title,deep:m.stack.length>1||!!m.pop,n:l.length,top:h.top,cur:h.cur-h.top,rows:l.slice(h.top,h.top+4).map(i=>[i.n,shown(i),!!grey(i)]),help:l[h.cur].help||'',pop:m.pop&&{opts:m.pop.opts,i:m.pop.i}}});return o}
 if(cam.media){const F=files(),f=F[pb.i],osd=V('ON-SCREEN DISPLAY');
  if(pb.view=='date'){o.k='date';o.i=pb.d;o.dates=[1,2,3,4,5,6].map(d=>`JAN. ${t2(d)}. 2009`);return o}
  if(pb.view=='index'||!f){Object.assign(o,{k:'index',title:pb.pick=='del'?(cam.still?'IMAGE DELETE':'VIDEO DELETE'):pb.pick=='ok'?'OK MARK':pb.pick=='copy'?'COPY':pb.byDate?`JAN. ${t2(pb.d+1)}. 2009`:cam.still?'IMAGE':'VIDEO',page:pb.byDate?'1/1':cam.still&&!pb.pick?'1/1000':'1/10',files:F,i:Math.min(pb.i,F.length-1),pick:pb.pick})}
  else Object.assign(o,{k:'play',file_:f,osd:osd=='OFF'?0:osd=='DISPLAY ALL'?2:osd=='DISPLAY DATE ONLY'||pb.osdT>T?1:0,num:cam.still?`100-${String(f.no).padStart(4,'0')}`:`${String(f.no).padStart(3,'0')}/600`,tc:'00:00:00'+(drop()?'.':':')+'00',sign:cam.still?(pb.mode=='show'?'▶':''):{play:'▶',still:'❚❚',ff:`+${pb.sp} ▶▶`,rw:`${pb.sp} ◀◀`,sf:'❚❚▶',sr:'◀❚❚'}[pb.mode]});
  if(pb.del)o.del={i:pb.del.i,v:f?.v,n:cam.still?'':`(REMAINING SCENES: ${String(F.length).padStart(4,'0')})`};return o}
 const cg=V(CP+'COLOR GAIN'),b=cam.bar;
 Object.assign(o,{st:cam.st,full:cam.full,bars:bars(),ev:exposure(),assist:on(CP+'FOCUS ASSIST')?{RED:'#ff3a3a',GREEN:'#38e05a',BLUE:'#3f7dff'}[V(CP+'FOCUS ASSIST COLOR')]:null,zebra:!cam.still&&!bars()&&(V(CP+'ZEBRA')=='ON'||b?.z)?1:0,mono:!cam.still&&cg=='OFF',sat:cam.still?0:cg=='MIN'?-10:cg=='MAX'?0:Math.min(0,(+cg||0)*2),
  af:cam.af?'AF':'MF',ae:cam.aeOn?(cam.ae>0?'+'+cam.ae:cam.ae||'±0')+'':null,lock:cam.lock,iris:!cam.full&&cam.irOn?'F'+FN[cam.fi]:'',shut:!cam.full&&cam.shOn&&!cam.lolux||cam.focusT>T?shut():'',gain:cam.still||agc()||cam.lolux?'':gain(),
  remain:cam.still?['[9999]','[9999]']:['[1h56m]','[1h56m]'],tc:V('TC/UB>TC DISPLAY')=='OFF'?'':V('TC/UB>TC DISPLAY')=='UB'?'':tcode(),mode:cam.rec?'r':cam.open?'y':'w',ccont:on('CLIP CONTINUOUS REC'),photo:cam.photoT>T,lolux:cam.lolux,macro:macro(),nd:cam.nd=='ON',wb:!faw()&&cam.wsw=='PRST'?V(CP+'PRESET TEMP.'):'',prog:PT[cam.prog],oisoff:!on(CS+'OIS'),wind:!cam.still&&['INPUT1','INPUT2','MIC'].some(k=>on(WC+k)),zoom:cam.st==1||cam.zoomT>T?cam.zoom:null,meter:on(DP+'MIC LEVEL METER'),
  size:V('IMAGE SIZE').split('x')[0],qual:V('IMAGE QUALITY')=='FINE'?'FINE':'STD',timer:{'2SEC':'2','10SEC':'10'}[V('SELF-TIMER')],smode:{'CONTINUOUS SHOOTING':'c',BRACKETING:'b'}[V('SHUTTER MODE')],focus:cam.focusT>T?'g':'',area:spot()||cam.areaSet?{i:cam.area,set:cam.areaSet,lock:cam.areaLock}:null,prog_:cam.pop&&{opts:PROG,i:cam.pop.i},
  bar:b&&(b.z?{z:`${cam.btm}% - ${cam.top}%`,t:b.w=='top'?'TOP':'BTM',f:(b.w=='top'?cam.top:cam.btm)/100}:{n:b.it.n,ic:b.it.id=='WHITE PAINT R'?'WBR':'',v:nT(b.it.opts[b.i]),f:b.it.opts[b.i]=='OFF'?null:1-b.i/(b.it.opts.filter(x=>x!='OFF').length-1)})});
 return o}
const g=cv.getContext('2d');
function draw(){sync();const st=view();drawScreen(g,800,450,st);tip();sws();parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st))}}},'*')}
let sayT='';const say=t=>{sayT=t};

/* ---------- explanation under the screen ---------- */
let lastTip='';
const pg=p=>[p].flat().map(p=>` <a href="${PDF+p}" target="_blank" rel="noopener">Manual, page ${p}</a>`).join('');
function tip(){const [t,x,p]=text(),h=`<b>${t}</b>${sayT?`<p><mark>${sayT}</mark></p>`:''}<p>${x}</p><p>${pg(p)}</p>`;if(h!=lastTip){$('tip').innerHTML=h;lastTip=h}}
function text(){
 if(cam.info=='batt')return ['Battery condition','Shows how full the battery is and how long you can still record. The values are those of the figure. INDEX closes it.',20];
 if(!cam.on)return ['Camera off','Set the POWER/MODE switch to ON. INDEX shows the battery while the camera is off.',20];
 if(cam.info)return ['Max recording time, card '+cam.info,'The recording time left on the card for each recording mode, and how full the card is. The times are those of the figure, which shows card A at 1080-60/30. INDEX goes to the next screen.',27];
 if(scr)return {tc:['TC preset','Left and right go to another place, up and down change it. RESET puts all at 0. Press the lever to confirm.',42],clock:['Clock adjust','Left and right go to another place, up and down change it. Press the lever to confirm.',21],file:[scr.load?'Load file':'Store file','Left and right pick one of four files. '+(scr.load?'EXECUTE loads it and the camera restarts.':'SUB NAME opens the keyboard, UPDATE stores the settings.'),scr.load?55:[54,55]],keys:['Sub name','Pick a character with the lever and press it. Clear removes one character, the ENTER key saves the name.',55],reset:['Reset all menu','EXECUTE puts all settings back to the factory values. Time code, user bits, clock and hour meter stay.',56],copy:[scr.title=='MOVE'?'Move':'Copy','Left and right change MEDIA and FILE UNIT. The number of files with ALL is that of the figure.',[52,53]]}[scr.k];
 if(m){const h=here(),i=h.list[h.cur],gr=grey(i);return [i.path.split('>').join(' › '),i.what+(gr?' '+gr:i.w?' '+i.w:'')+(i.d>=0?' Factory setting: '+i.o.split('|')[i.d].slice(1)+'.':''),i.p]}
 if(cam.media){if(pb.del)return ['Delete this file?','YES deletes it, NO goes back.',51];
  if(pb.pick)return [pb.pick=='del'?'Pick files to delete':pb.pick=='ok'?'Pick files for the OK mark':'Pick files to copy','Press the lever on each file. MENU goes on.',pb.pick=='del'?[51,52]:pb.pick=='ok'?50:53];
  if(pb.view=='date')return ['Search by date','Pick a day and press the lever to see only the files of that day. The dates are those of the figure.',45];
  if(pb.view=='index')return [cam.still?'Still pictures on the card':'Video files on the card','Pick a file with the lever and press it to play. INDEX searches by date. The thumbnails are our own drawings, and this copy has one page.',cam.still?48:43];
  return cam.still?['Still picture','Left and right show the previous or next picture. Press the lever for a slideshow, then up and down change its direction. INDEX goes back.',48]:[{play:'Playing',still:'Still',ff:'Forward search',rw:'Reverse search',sf:'Slow forward',sr:'Slow reverse'}[pb.mode],(pb.mode=='still'?'Left and right go frame by frame. Hold the lever for slow motion.':'Left and right search, up and down go to the start of this or the next file.')+' Press the lever for still or play. INDEX goes back.',44]}
 if(cam.bar)return [cam.bar.z?'Zebra range':cam.bar.it.n.replace(/</g,'&lt;'),cam.bar.z?'Up and down pick the upper or the lower limit, left and right move it. Press the lever to confirm.':'Left and right change the value while you see the picture. Press the lever to confirm.',cam.bar.z?34:cam.bar.it.p];
 if(cam.pop)return ['Program AE',{OFF:'Switches Program AE off.',PORTRAIT:'Blurs the background so the subject stands out.',SPORTS:'Shows fast movement clearly in every frame.',SNOW:'Keeps the subject from getting too dark, for example in snow on a sunny day.',SPOTLIGHT:'Keeps a person under a bright light from getting too bright.',TWILIGHT:'Makes evening scenes look natural.'}[PROG[cam.pop.i]]+' Up and down choose, pressing the lever confirms.',32];
 if(cam.areaSet)return ['Photometry area','Left and right pick one of the three frames. Press the lever to confirm, or hold it to lock the brightness.',38];
 const S=[['main information','Settings, card, time code and battery.'],['full display','Everything the camera can show.'],['simple display','Only the mode, recording and battery.']][cam.st];
 return [(cam.still?'Still picture shooting, ':'Video shooting, ')+S[0],S[1]+' DISPLAY goes to the next screen, MENU opens the menu. The readings are the examples printed in the manual, not live values. The picture is our own drawing.',cam.still?[15,17]:[15,16]]}

/* ---------- switches ---------- */
const SWS=[['POWER',['ON','OFF'],()=>cam.on?'ON':'OFF','power'],['GAIN',['L','M','H'],()=>cam.gsw,'gainsw'],['WHT.BAL.',['B','A','PRST'],()=>cam.wsw,'wbsw'],['ND FILTER',['ON','OFF'],()=>cam.nd,'nd'],['Ring switch',['FOCUS','ZOOM'],()=>cam.ring,'ring'],['Mode',['Video','Still'],()=>cam.still?'Still':'Video','mode']];
$('sws').innerHTML=SWS.map(([n,o,,a])=>`<div class="sw"><span>${n}</span><div>${o.map(v=>`<button data-a="${a}:${v}">${v}</button>`).join('')}</div></div>`).join('');
const sws=()=>SWS.forEach(([,o,f],i)=>{const b=$('sws').children[i].querySelectorAll('button');o.forEach((v,j)=>b[j].setAttribute('aria-pressed',f()==v))});

/* ---------- actions ---------- */
const KEYS=['ABCDEFG123','HIJKLMN456','OPQRSTU789','VWXYZ@-_.0'].map(r=>[...r]);KEYS.push(['←','→','Clear','Cancel','↵']);
const names=['SCENE','','',''];
const clear=()=>{m=null;scr=null;cam.pop=null;cam.bar=null;cam.areaSet=false;cam.adj='';cam.info='';pb.del=null},root=()=>{clear();unpick();m={stack:[{title:'MENU',list:lists(),cur:0,top:0}]}};
const unpick=()=>{if(pb.pick){files().forEach(f=>f.sel=false);pb.pick=''}};
const outside=t=>say(t||'On the camera this opens a screen of its own that the manual does not picture. It is explained here, not copied.');
function enter(i){const gr=grey(i);if(gr){say(gr);return}
 if(i.s){m.stack.push({title:i.n,list:kids(i),cur:0,top:0});return}
 if(i.a=='slide'){m=null;cam.bar={it:i,i:Math.max(0,i.v)};return}
 if(i.opts){m.pop={opts:i.opts,i:Math.max(0,i.v),it:i};return}
 if(i.a=='tc'){scr={k:'tc',v:[...cam.tc0],i:0};return}if(i.a=='clock'){scr={k:'clock',v:[...cam.day],i:0};return}
 if(i.a=='store'||i.a=='load'){scr={k:'file',load:i.a=='load',names,e:0,i:0};return}
 if(i.a=='reset'){scr={k:'reset',i:1};return}
 if(i.a=='copy'){scr={k:'copy',title:i.n,ba:false,one:false,i:0};return}
 if(i.a=='del'){m=null;askDel();return}
 if(i.a=='ok'){const f=files()[pb.i];m=null;if(f){f.ok=!f.ok;say(f.ok?'The file is now protected':'The OK mark is gone')}return}
 if(i.a=='pick'){m=null;pb.view='index';pb.pick=i.path.startsWith('OK')?'ok':'del';return}
 outside()}
function choose(){const {it,i}=m.pop,v=it.opts[i],p=it.path;m.pop=null;
 if(v=='THRESHOLD'){m=null;cam.bar={z:1,w:'top'};return}
 if(p==CP+'PHOTOMETRY AREA'&&v=='SPOT'){it.v=i;m=null;cam.areaSet=true;cam.areaLock=false;return}
 const ch=it.v!=i;it.v=i;if(p==CP+'TELE MACRO')cam.macroU=null;if(p==CP+'FOCUS ASSIST'||p==CP+'COLOR BAR')m=null;
 if(p=='CLIP CONTINUOUS REC'&&v=='OFF')cam.open=false;if(p=='SYSTEM SELECT'&&ch){m=null;cam.shi=0;say('The camera now restarts by itself with the new system')}}
function askDel(){const f=files()[pb.i];if(!f)return;if(f.ok){say('A file with an OK mark cannot be deleted');return}if(!cam.still&&pb.view=='play')pb.mode='still';pb.del={i:1}}
const macroSet=()=>{cam.macroU=!macro()};
function user(k){const f=V(CS+k),vid=!cam.media&&!cam.still;if(cam.media&&f!='DELETE'){say(f=='NONE'?'No function is assigned to this button':'This job works while you shoot');return}
 switch(f){case 'FOCUS ASSIST':setV(CP+'FOCUS ASSIST',on(CP+'FOCUS ASSIST')?'OFF':'ON');break;
 case 'COLOR BAR':if(!vid)say('Only while you film video');else if(cam.full)say('Colour bars do not appear in Full Auto');else setV(CP+'COLOR BAR',bars()?'OFF':'ON');break;
 case 'TC SETTING':if(!vid)say('Only while you film video');else if(locked())say('Stop recording first');else{clear();scr={k:'tc',v:[...cam.tc0],i:0}}break;
 case 'TELE MACRO':macroSet();break;case 'Lolux':cam.lolux=!cam.lolux;cam.adj='';break;
 case 'DELETE':if(cam.media){if(pb.pick=='del')tick1();else askDel()}else if(cam.rev){cam.rev=false;say('On the camera you can now delete the last recording')}else say('Works during playback and during quick review');break;
 case 'ZEBRA':if(!vid)say('Zebra does not work for still pictures');else setV(CP+'ZEBRA',V(CP+'ZEBRA')=='ON'?'OFF':'ON');break;
 case 'CLIP CONTINUOUS OFF':if(cam.open){cam.open=false;say('The file is closed')}else say('Closes the file while the yellow pause mark shows');break;
 default:say('No function is assigned to this button')}}
const tick1=()=>{const f=files()[pb.i];if(!f)return;if(pb.pick=='ok')f.ok=!f.ok;else if(pb.pick=='del'&&f.ok)say('A file with an OK mark cannot be deleted');else f.sel=!f.sel};
function rec(){if(cam.media){say('Press CAM/MEDIA to go back to shooting first');return}if(cam.still){say('For still pictures press SNAPSHOT. To film, turn the POWER/MODE switch to MODE');return}
 clear();cam.rev=false;cam.rec=!cam.rec;cam.shots=0;if(cam.rec){cam.open=false;cam.t0=now()-cam.tc*1000}else cam.open=on('CLIP CONTINUOUS REC')}
function snap(half){if(cam.media){if(!cam.still&&pb.view=='play'&&pb.mode=='still')say(vres()=='720'?'Not with SYSTEM SELECT at 720':'The camera saves this frame as a still picture of 1920 x 1080');else say('During video playback, first pause the clip. SNAPSHOT then saves the frame as a still picture');return}
 clear();if(half){if(cam.still)later('focusT',3000);else say('While filming, pressing halfway does nothing');return}
 if(!cam.still){if(vres()=='720'){say('No still pictures while SYSTEM SELECT is at 720');return}if(cam.rec&&cam.shots>=3){note('UP TO 3 STILL IMAGES CAN BE\nTAKEN DURING RECORDING'.replace('\n',' '));return}cam.shots++}
 const t=cam.still?{'2SEC':2000,'10SEC':10000}[V('SELF-TIMER')]:0;if(t){say('The picture is taken after '+t/1000+' seconds');setTimeout(()=>{later('photoT',1500);draw()},t)}else later('photoT',1500)}
const zoomBy=d=>{cam.zoom=Math.max(1,Math.min(10,cam.zoom+d));later('zoomT',3000)};
function setMode(still){if(cam.still==still)return;if(locked()){say(cam.rec?'Stop recording first':'Close the file first: press the USER button with CLIP CONTINUOUS OFF or switch CLIP CONTINUOUS REC off');return}clear();unpick();cam.still=still;cam.rev=false;cam.shi=0;pb.view='index';pb.i=0;pb.byDate=false}
function leverMedia(c){const F=files(),n=F.length;
 if(pb.del){if(c=='up'||c=='down')pb.del.i=c=='up'?0:1;else if(c=='set'){if(pb.del.i==0){F.splice(pb.i,1);pb.i=Math.min(pb.i,Math.max(0,F.length-1));say('The file is deleted')}pb.del=null;if(!F.length)pb.view='index'}else{pb.i=(pb.i+(c=='left'?n-1:1))%n;if(F[pb.i].ok)pb.del=null,say('This file has an OK mark')}return}
 if(pb.view=='date'){if(c=='up')pb.d=Math.max(0,pb.d-1);else if(c=='down')pb.d=Math.min(5,pb.d+1);else if(c=='set'){pb.byDate=true;pb.view='index';pb.i=0}return}
 if(!n){say('NO FILES');return}
 if(pb.view=='index'){if(c=='set'){if(pb.pick){tick1();return}pb.view='play';pb.mode=cam.still?'one':'play';later2();return}const d={left:-1,right:1,up:-3,down:3}[c],j=pb.i+d;if(j>=0&&j<n)pb.i=j;return}
 if(cam.still){if(c=='set')pb.mode=pb.mode=='show'?'one':'show';else if(c=='left'||c=='right'){pb.i=(pb.i+(c=='left'?n-1:1))%n;later2()}else say(pb.mode=='show'?(c=='up'?'The slideshow now runs backwards':'The slideshow now runs forwards'):'Up and down change the direction of a slideshow');return}
 const M=pb.mode;if(c=='down'){pb.i=(pb.i+1)%n;if(!/still|s[fr]/.test(M))pb.mode='play';else pb.mode='still';later2();return}if(c=='up'){pb.mode=/still|s[fr]/.test(M)?'still':'play';return}
 if(c=='set'){pb.mode={play:'still',still:'play',ff:'play',rw:'play',sf:'still',sr:'still'}[M];return}
 const R=c=='right';if(M=='play'){pb.mode=R?'ff':'rw';pb.sp=1}else if(M=='still')say(R?'One frame forward':'One frame back');else if(M=='sf')pb.mode=R?'play':'still';else if(M=='sr'){if(R)pb.mode='still';else say('Now plays in reverse')}
 else{const f=(M=='ff')==R;pb.sp+=f?1:-1;if(pb.sp>3)pb.sp=3;if(pb.sp<1){pb.sp=1;pb.mode='play'}}}
const later2=()=>{pb.osdT=now()+5000;setTimeout(draw,5030)};
function screenKey(c){const L=c=='left',R=c=='right',U=c=='up',D=c=='down',s=scr;
 if(s.k=='tc'){const mx=[23,59,59,fr()=='60/30'?29:fr()=='24'?23:24];if(L||R)s.i=(s.i+(L?4:1))%5;else if((U||D)&&s.i<4)s.v[s.i]=(s.v[s.i]+(U?1:mx[s.i]))%(mx[s.i]+1);else if(c=='set'){if(s.i==4)s.v=[0,0,0,0];else{cam.tc0=s.v;cam.tc=0;scr=null}}return}
 if(s.k=='clock'){const lo=[0,1,2009,1,0,0],hi=[11,31,2099,12,59,1];if(L||R)s.i=(s.i+(L?5:1))%6;else if(U||D){const n=hi[s.i]-lo[s.i]+1;s.v[s.i]=lo[s.i]+(s.v[s.i]-lo[s.i]+(U?1:n-1))%n}else if(c=='set'){cam.day=s.v;scr=null}return}
 if(s.k=='reset'){if(U||D)s.i=U?0:1;else if(c=='set'){if(s.i==0){for(const p in ALL)if(ALL[p].opts){const q=ALL[p];if(p=='REC MODE')q.opts=RL['1080-60/30'];q.v=q.d}cam.macroU=null;cam.open=false;cam.shi=0;clear();say('All settings are back to the factory values')}else scr=null}else if(L)scr=null;return}
 if(s.k=='file'){const st=s.load?[0,2,3]:[0,1,2,3],j=st.indexOf(s.i);if(U||D)s.i=st[Math.max(0,Math.min(st.length-1,j+(U?-1:1)))];else if((L||R)&&s.i==0)s.e=(s.e+(L?3:1))%4;else if(c=='set'){if(s.i==1)scr={k:'keys',name:names[s.e],x:0,y:0,back:s};else if(s.i==2){clear();say(s.load?'The camera loads the file and restarts':'The settings are stored')}else if(s.i==3)scr=null}return}
 if(s.k=='keys'){const w=KEYS[s.y].length;if(L||R)s.x=(s.x+(L?w-1:1))%w;else if(U||D){const o=s.y;s.y=(s.y+(U?4:1))%5;if(o==4&&s.y!=4)s.x*=2;if(s.y==4&&o!=4)s.x>>=1}else if(c=='set'){const k=KEYS[s.y][s.x];if(s.y<4){if(s.name.length<10)s.name+=k}else if(k=='Clear')s.name=s.name.slice(0,-1);else if(k=='Cancel')scr=s.back;else if(k=='↵'){names[s.back.e]=s.name;scr=s.back}else say('Moves the cursor in the name')}return}
 if(s.k=='copy'){if(U||D)s.i=Math.max(0,Math.min(3,s.i+(U?-1:1)));else if(L||R){if(s.i==0)s.ba=!s.ba;if(s.i==1)s.one=!s.one}else if(c=='set'){if(s.i==1&&s.one){const b=s;m=null;scr=null;pb.view='index';pb.pick='copy';pb.back=b}else if(s.i==2){files().forEach(f=>f.sel=false);clear();say(s.title=='MOVE'?'The files are moved':'The files are copied')}else if(s.i==3){files().forEach(f=>f.sel=false);clear()}}}}
function act(a){sayT='';const [c,v]=a.split(/:(.*)/);
 if(!cam.on&&!/^(power|index)$/.test(c)){cam.info='';draw();return}
 const lev=/^(left|right|up|down|set)$/.test(c);if(cam.info&&c!='index')cam.info='';
 if(lev&&scr){screenKey(c);draw();return}
 if(lev&&cam.bar){const b=cam.bar;if(c=='set'){if(!b.z)b.it.v=b.i;cam.bar=null}else if(b.z){if(c=='up'||c=='down')b.w=b.w=='top'?'btm':'top';else{const d=c=='left'?-5:5;if(b.w=='top')cam.top=Math.max(cam.btm+5,Math.min(100,cam.top+d));else cam.btm=Math.max(0,Math.min(cam.top-5,cam.btm+d))}}else if(c=='left'||c=='right')b.i=Math.max(0,Math.min(b.it.opts.length-1,b.i+(c=='left'?1:-1)));draw();return}
 if(lev&&cam.pop){if(c=='up'||c=='down')cam.pop.i=Math.max(0,Math.min(5,cam.pop.i+(c=='up'?-1:1)));else if(c=='left')cam.pop=null;else{cam.prog=cam.pop.i;cam.pop=null}draw();return}
 if(lev&&cam.areaSet){if(c=='set')cam.areaSet=false;else if(c=='left'||c=='right')cam.area=Math.max(0,Math.min(2,cam.area+(c=='left'?-1:1)));draw();return}
 if(lev&&m){const h=here(),n=h.list.length;if(m.pop){if(c=='up'||c=='down')m.pop.i=(m.pop.i+(c=='up'?m.pop.opts.length-1:1))%m.pop.opts.length;else if(c=='set')choose();else if(c=='left')m.pop=null}
  else if(c=='up'||c=='down')h.cur=(h.cur+(c=='up'?n-1:1))%n;else if(c=='left'){if(m.stack.length>1)m.stack.pop()}else enter(h.list[h.cur]);draw();return}
 if(lev&&cam.media){leverMedia(c);draw();return}
 if(!lev&&!/^(menu|index|rec|power|close|hold)$/.test(c)&&(cam.pop||cam.bar||cam.areaSet)){cam.pop=null;cam.bar=null;cam.areaSet=false}
 switch(c){
 case 'power':cam.on=v=='ON';clear();unpick();cam.rec=cam.open=cam.rev=false;if(cam.on){cam.still=false;cam.media=false}break;
 case 'mode':setMode(v?v=='Still':!cam.still);break;
 case 'close':clear();unpick();if(cam.media&&v!='keep'){cam.media=false}break;
 case 'cammedia':if(locked()){say(cam.rec?'Stop recording first':'Close the file first');break}clear();unpick();cam.media=!cam.media;cam.rev=false;pb.view='index';pb.byDate=false;pb.i=0;break;
 case 'menu':if(scr||m){const k=scr;clear();if(k?.k=='copy')files().forEach(f=>f.sel=false)}else if(cam.bar||cam.pop||cam.areaSet){clear()}else if(pb.pick){if(pb.pick=='copy'){scr=pb.back;scr.i=2;pb.pick=''}else{if(pb.pick=='del'){const F=files(),k=F.filter(f=>f.sel).length;for(let i=F.length;i--;)if(F[i].sel)F.splice(i,1);pb.i=0;say(k?'After EXECUTE AND QUIT the marked files are deleted':'No file was marked')}else say('After YES the OK marks are stored');unpick()}}else if(pb.del)pb.del=null;else if(locked())say('Stop recording and close the file first');else root();break;
 case 'display':if(m||scr)break;if(cam.media){if(pb.view!='play'||pb.mode=='still'||cam.still){say(cam.still?'Shows the file information: file, folder, date and time, size, quality and OK mark':'Shows the file information: file, date and time, start and end time code, duration, recording mode and OK mark')}else{const o=ALL['ON-SCREEN DISPLAY'];o.v={'DISPLAY DATE ONLY':1,'DISPLAY ALL':0,OFF:2,'DISPLAY DATE 5 SEC':1}[V(o.path)]}}else cam.st=(cam.st+1)%3;break;
 case 'index':if(!cam.on){cam.info=cam.info?'':'batt';if(cam.info)setTimeout(()=>{if(!cam.on){cam.info='';draw()}},3000);break}
  if(m||scr)break;if(cam.media){if(pb.pick||pb.del)break;if(pb.view=='play')pb.view='index';else if(pb.view=='date'||pb.byDate){pb.view='index';pb.byDate=false}else pb.view='date';break}
  if(cam.rec||cam.open){say('Does not appear while you record');break}cam.info=cam.still?(cam.info?'':'batt'):{'':'A',A:'B',B:'batt',batt:''}[cam.info];break;
 case 'up':case 'down':zoomBy(c=='up'?1:-1);break;
 case 'right':cam.pop={i:cam.prog};break;case 'left':case 'set':break;
 case 'hold':if(cam.media&&pb.view=='play'&&!cam.still){pb.mode='sf';say('Holding the lever to the right plays slowly forward, to the left slowly back')}else if(cam.areaSet||spot()){cam.areaSet=false;cam.areaLock=!cam.areaLock;say(cam.areaLock?'The brightness of the frame is locked':'The lock is off')}else say('Holding the lever locks the brightness of a photometry frame. Set PHOTOMETRY AREA to SPOT first');break;
 case 'user':if(m||scr||cam.info)break;user(v);break;
 case 'rec':rec();break;
 case 'snap':snap(v=='half');break;
 case 'qreview':if(cam.media){say('Works while you shoot');break}if(cam.rec){say('Works while recording is paused');break}if(cam.open){say('Close the file first');break}clear();cam.rev=!cam.rev;say(cam.still?(cam.rev?'The camera shows the last still picture. Press again to go back':''):cam.rev?'The camera plays the last 5 seconds of the last recording and goes back to pause':'');if(!cam.still)cam.rev=false;break;
 case 'full':{const vis=cam.modeT>now();if(vis){cam.full=!cam.full;cam.adj='';cam.areaSet=false}cam.modeT=now()+3000;if(!vis)say('This press only shows the mode. Press again to change it');break}
 case 'afmf':cam.af=!cam.af;break;
 case 'ring':cam.ring=v;break;
 case 'ringturn':if(cam.ring=='ZOOM')zoomBy(+v);else say(cam.af?'Press AF/MF for manual focus first':'The ring now focuses');break;
 case 'tele':if(cam.media){if(pb.view=='index')leverMedia('set');break}zoomBy(1);break;case 'wide':if(cam.media){if(pb.view=='play')pb.view='index';break}zoomBy(-1);break;
 case 'nd':cam.nd=v;if(cam.st!=1&&v=='ON')say('ND shows on the full display. Press DISPLAY');break;
 case 'slot':if(locked())say('Not while recording');else cam.slot=cam.slot=='A'?'B':'A';break;
 case 'gainsw':cam.gsw=v;if(cam.full)say('Gain is automatic in Full Auto');else if(cam.lolux)say('Gain cannot be set in Lolux mode');break;
 case 'wbsw':cam.wsw=v;if(cam.full)say('White balance is automatic in Full Auto');break;
 case 'awb':if(cam.media){say('Works while you shoot');break}clear();if(faw()){say('White balance is automatic now (FAW)');break}if(cam.wsw=='PRST'){say('Set the WHT.BAL. switch to A or B first');break}{const w=cam.wsw;note('AUTO WHITE '+w+' OPERATION');for(const k of ['R','B']){const q=ALL[CP+'WHITE PAINT '+k];q.v=q.d}setTimeout(()=>{note('AUTO WHITE '+w+' OK');draw()},1500)}break;
 case 'iris':case 'shutter':{const k=c=='iris'?'ir':'sh';if(cam.media){say('Works while you shoot');break}clear2();if(cam.full){say('Set the Manual shooting mode with FULL AUTO first');break}if(k=='sh'&&cam.lolux){say('The shutter cannot be set in Lolux mode');break}
  if(cam.still&&cam.aeOn&&cam[k=='ir'?'shOn':'irOn']){say('With still pictures you can set two of the three by hand: exposure, shutter and iris');break}
  if(cam[k+'On']&&cam.adj==k){cam[k+'On']=false;cam.adj=''}else{cam[k+'On']=true;cam.adj=k;cam.lock=false;say('Turn the ADJ./VOL. knob, then press it')}break}
 case 'ae':if(cam.media){say('Works while you shoot');break}clear2();if(cam.aeOn){cam.aeOn=false;cam.lock=false;cam.adj=''}else if(cam.still&&!cam.full&&cam.irOn&&cam.shOn)say('With still pictures you can set two of the three by hand: exposure, shutter and iris');else{cam.aeOn=true;cam.adj='ae';say('Turn the ADJ./VOL. knob, then press it')}break;
 case 'adjup':case 'adjdown':{const d=c=='adjup'?1:-1;if(cam.media||!cam.adj){cam.vol=Math.max(0,Math.min(15,cam.vol+d));later('volT',3000)}else if(cam.adj=='sh')cam.shi=Math.max(-4,Math.min(8,cam.shi+d));else if(cam.adj=='ir')cam.fi=Math.max(0,Math.min(13,cam.fi+d));else if(!cam.lock)cam.ae=Math.max(-6,Math.min(6,cam.ae+d));break}
 case 'adjset':if(cam.adj){cam.adj='';say('Confirmed')}else say('Nothing to confirm. Press IRIS, SHUTTER or AE± first');break;
 case 'adjhold':if(cam.aeOn&&!cam.media){cam.adj='';cam.lock=!cam.lock}else say('Press AE± first');break;
 }
 draw();if(cam.rec&&!tick)tick=setInterval(()=>{if(!cam.rec){clearInterval(tick);tick=0;return}cam.tc=(now()-cam.t0)/1000;draw()},500)}
const clear2=()=>{m=null;scr=null;cam.pop=null;cam.bar=null;cam.areaSet=false;cam.info=''};
let tick=0;
/* jump to a setting: go to a mode that has it, walk down its path and put the cursor on it */
function go(path){sayT='';const it=ALL[path];cam.on=true;cam.rec=cam.open=false;clear();unpick();if(!it){draw();return}
 if(!it.m.includes(mode())){const c=it.m[0];cam.media=c=='p'||c=='q';cam.still=c=='s'||c=='q';pb.view='index';pb.i=0}
 const chain=[];for(let i=it;i;i=i.up)chain.unshift(i);root();
 chain.forEach((c,n)=>{const h=here();h.cur=Math.max(0,h.list.indexOf(c));if(n<chain.length-1)m.stack.push({title:c.n,list:kids(c),cur:0,top:0})});draw()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect(),x=(e.clientX-r.left)/r.width*800,y=(e.clientY-r.top)/r.height*450;if(!cam.on)return;if(scr||cam.pop||cam.bar||cam.areaSet||cam.media&&!m){act('set');return}if(!m){act('menu');return}
 if(m.pop){act('set');return}const n=Math.floor((y-75)/60.5),h=here();if(x>98&&x<674&&n>=0&&n<4&&h.top+n<h.list.length){if(h.top+n==h.cur)act('set');else{h.cur=h.top+n;sayT='';draw()}}});
cv.addEventListener('keydown',e=>{const a={ArrowUp:'up',ArrowDown:'down',ArrowLeft:'left',ArrowRight:'right',Enter:'set',Escape:m||scr?'left':'close:keep',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 24px "Barlow Semi Condensed"').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,get m(){return m}};
}
