/* Working touch screen of the JVC GY-HMQ10. How the menu moves: instructions page 59. Shooting: pages 32 to 46. Playback, delete and protect: pages 47 to 56. */
{
const $=i=>document.getElementById(i),cv=$('c'),PDF='https://manuals.jvckenwood.com/download/files/LYT2468-001A-M.pdf#page=';
const ALL={};(function prep(l,path,up){for(const i of l){const p=[...path,key(i)],o=i.o?i.o.split('|'):null,x={...i,up,m:i.m||up?.m||'vp',path:p.join('>'),opts:o?.map(v=>v.replace(/^\*/,'')),v:o?o.findIndex(v=>v[0]=='*'):-1};x.d=x.v;ALL[x.path]=x;x.s=i.s?(prep(i.s,p,x),i.s.map(k=>ALL[[...p,key(k)].join('>')])):null}})(MENU,[],null);
const R='RECORDING MENU>',P='PLAYBACK MENU>',C='COMMON>';
const V=p=>ALL[p].opts[ALL[p].v],on=p=>V(p)=='ON',setV=(p,v)=>{const i=ALL[p];i.v=i.opts.indexOf(v)};
/* the figures show 4K at 60P (pages 18 and 59), UXP (18) and FOCUS ASSIST off (59) */
const figs=()=>{setV(R+'SYSTEM SELECT','3840X2160/60p');setV(R+'REC MODE','UXP');setV(R+'FOCUS ASSIST','OFF')};figs();
const S60='2 2.5 3 4 5 6 8 10 13 15 20 25 30 40 50 60 80 100 120 160 200 250 320 400 500 640 800 1000 1250 1600 2000 2500 3200 4000'.split(' '),S24='24 32 40 48 60 80 100 120 160 200 250 320 400 500 640 800 1000 1250 1600 2000 2500 3200 4000'.split(' ');
const cam={on:true,media:false,auto:true,af:true,full:false,lock:false,rec:false,t0:0,t:0,adj:'',sh:false,shv:'250',ir:false,ae:null,gain:'L',wb:'A',zoom:1,area:null,mag:null,awbT:0,vol:3};
const mk=()=>Array.from({length:8},(_,i)=>({v:i}));let files=mk();
let nav=[],sayT='',ck=null,wbTxt='OPERATION';
const pb={view:'index',i:0,pau:false,osd:true,p:.32,other:false,info:false,vol:false};
const now=()=>performance.now(),later=(k,ms)=>{cam[k]=now()+ms;setTimeout(draw,ms+30)},say=t=>{sayT=t},top=()=>nav.at(-1),mode=()=>cam.media?'p':'v';
const sys=()=>V(R+'SYSTEM SELECT'),k4=()=>/^3840/.test(sys()),rate=()=>sys().split('/')[1].toUpperCase(),hdq=()=>/1080\/[65]0i/.test(sys()),shl=()=>/24p/.test(sys())?S24:S60;
const tl=()=>{const v=V(R+'TIME-LAPSE RECORDING');return v&&v!='OFF'?v.split(' ')[0]:''};
const DUR=754;/* 0:12:34, the length in the figures */
const t2=n=>String(n).padStart(2,'0'),hms=t=>{t=Math.floor(t);return Math.floor(t/3600)+':'+t2(Math.floor(t/60)%60)+':'+t2(t%60)};
const kids=i=>i.s.filter(k=>!(k.man&&cam.auto));
const no=i=>{const p=i.path;if(p==R+'REC MODE'&&!hdq())return 'Only with SYSTEM SELECT at 1920X1080/60i or 1920X1080/50i.';if(p==R+'ZOOM'&&k4())return 'Not available in the 4K2K mode.';if(p==R+'PRESET TEMP.'&&V(R+'FAW')=='PRESET')return 'Not available with FAW at PRESET.';if(p==R+'GAMMA LEVEL'&&!/STAND|CIN/.test(V(R+'GAMMA')||''))return 'Set GAMMA to STANDARD or CINEMA first.';if(p==R+'OIS'&&tl())return 'Not available during time-lapse recording.';return ''};
const short=v=>({MULTICOLOR:'MULTI','CINEMA VIVID COLOR':'VIVID','CINEMA SUBDUED COLOR':'SUBDUED','AUTO SLOW-SHUTTER':'SLOW','LCD MONITOR':'LCD',VIEWFINDER:'VF','FOCUS ASSIST':'ASSIST','TELE MACRO':'MACRO','NOT SET':'–'}[v]||(v||'').replace(/ INTERVAL| PIXEL|\/OPTICAL|\/DYNAMIC/,'').replace(/^(\d{4})X\d+\//,'$1/'));
const faw=()=>cam.auto||(V(R+'FAW')||'')==({PRST:'PRESET'}[cam.wb]||cam.wb);
const zmax=()=>!k4()&&/20x/.test(V(R+'ZOOM')||'')?20:10;
function view(hits){
 const T=now(),o={hits,k4:k4(),rate:rate(),off:!cam.on};if(o.off)return o;const n=top();
 if(n){Object.assign(o,{k:n.k,title:n.title});const pg=l=>{n.pages=Math.max(1,Math.ceil(l.length/4));n.page=Math.min(n.page||0,n.pages-1);o.pages=n.pages;o.page=n.page;return l.slice(n.page*4,n.page*4+4)};
  if(n.k=='list'){o.gear=n.it?.path=='COMMON';o.sub=!!n.it?.up||!!n.items;o.rows=pg(n.items||kids(n.it)).map(i=>typeof i=='string'?[i,'']:[i.n,i.opts?short(V(i.path)):'']);o.cur=n.cur||o.rows[0]?.[0]}
  if(n.k=='choice'){const c=n.opts?n.val:V(n.it.path);o.opts=pg(n.opts||n.it.opts).map(t=>({t,on:t==c}))}
  if(n.k=='ask')Object.assign(o,{lines:n.lines,btns:n.btns,nav:n.nav,box:n.box,file:n.file});
  if(n.k=='max'){o.cur='UXP';o.list=[['UXP','0h46m'],['XP',''],['SP',''],['EP','']]}
  if(n.k=='clock'){o.v=[''+ck[0],''+ck[1],''+ck[2],''+ck[3],t2(ck[4])];o.i=n.i}
  if(n.k=='touch')Object.assign(o,{n:n.n,again:n.again,done:n.done,at:[[59,41],[741,409],[400,225]][n.n-1]});
  if(n.k=='index')Object.assign(o,{files,pick:n.pick,nonav:n.pick=='prot'});return o}
 if(cam.media){const f=files[pb.i];if(pb.view=='index'||!f)return Object.assign(o,{k:'index',files,other:pb.other,title:pb.other?'OTHER FILE':'',k4:o.k4&&!pb.other});
  return Object.assign(o,{k:'play',file:f,pau:pb.pau,osd:pb.osd,p:pb.p,t0:hms(pb.p*DUR),q:hdq()?V(R+'REC MODE'):'',overlap:k4()&&V(R+'EDGE BLENDING')=='16 PIXEL',mag:cam.mag,info:pb.info,vol:pb.vol?cam.vol:null})}
 const z=V(R+'ZEBRA'),g=V(R+'GAIN '+cam.gain),wc=['INPUT1','INPUT2','MIC'].some(x=>on(R+'WIND CUT>'+x));
 return Object.assign(o,{k:'cam',auto:cam.auto,af:cam.af,full:cam.full||cam.lock,lock:cam.lock,q:hdq()?V(R+'REC MODE'):'',sh:!cam.auto&&cam.sh?'1/'+cam.shv:'',ir:!cam.auto&&cam.ir?'F2.8':'',ae:cam.ae,adj:cam.adj,gain:cam.auto?'':short(g),wb:cam.auto?((cam.full||cam.lock)?'FAW':''):faw()?'FAW':cam.wb=='PRST'?'WB '+(V(R+'PRESET TEMP.')||'P'):'WB '+cam.wb,
  back:on(R+'BACKLIGHT COMP.'),macro:on(R+'TELE MACRO'),touch:on(R+'TOUCH PRIORITY AE/AF'),area:cam.area,tl:tl(),is:on(R+'OIS')&&!tl(),zoomT:cam.zoomT>T,zoom:cam.zoom,zmax:zmax(),overlap:k4()&&V(R+'EDGE BLENDING')=='16 PIXEL',wind:wc,meter:on(R+'MIC LEVEL METER'),count:hms(cam.t),rec:cam.rec,bright:(cam.ae||0)/3,
  fa:on(R+'FOCUS ASSIST'),fac:{RED:'#ff4a3d',GREEN:'#4be05a',BLUE:'#4a86ff'}[V(R+'FOCUS ASSIST COLOR')]||'MULTI',zebra:z=='70-80%'?1:z=='OVER100%'?2:0,grid:on(R+'GRID'),mag:cam.mag,awb:cam.awbT>T?[cam.wb,cam.awbT-T>3000?'OPERATION':'OK']:null})}
const hits=[];
const pages=p=>[].concat(p).map(n=>`<a href="${PDF}${n}" target="_blank" rel="noopener">page ${n}</a>`).join(', ');
function draw(){hits.length=0;const s=view(hits);drawScreen(cv.getContext('2d'),800,450,s);const n=top(),it=n?.it;let h='';
 if(it)h=`<b>${it.up?.up?it.up.n+' '+it.n:it.n}</b><p>${it.what}</p>${it.w?`<p><mark>${it.w}</mark></p>`:''}${it.opts&&it.v<0?'<p>The manual does not say which choice is the factory setting, so none is marked.</p>':''}<p>Manual ${pages(it.p)}</p>`;
 else{const d=!cam.on?['The camera is off','Set the power switch at ON.',25]:n?({max:['Time left on the cards','Only the time for UXP is in the manual\'s picture, so the others are empty. Press INFO again, or tap the battery, for the battery time.',44],batt:['Time left in the battery','120 minutes is the example in the manual. Nothing shows here while the AC adapter is connected.',44],clock:['Clock setting','Tap a part of the date or time, change it with ∧ and ∨, then tap SET.',26],touch:['Adjusting the touch screen','Tap the + marks. On the camera, tap lightly with a corner of an SD card, and nowhere else.',[27,28]],index:n.pick=='del'?['Delete files','Tap the files, then SET.',54]:['Protect files','Tap files to protect them or to take the protection away, then SET.',[55,56]]}[n.k]||[n.title||'Question',n.help||'Tap an answer.',n.p||59]):cam.media?(pb.view=='index'?[pb.other?'Files with damaged information':'Clips on the cards',pb.other?'Tap a file to try to play it. ✕ goes back.':'Tap a thumbnail to play it. The pictures are examples.',pb.other?51:[47,49]]:cam.mag?['Magnified playback','Tap a place, then ⊕. ⊖ goes back.',48]:['Playing a clip','Tap the buttons or the time bar. The times are the example in the manual.',[47,50]]):cam.mag?['Magnified picture for focusing','Tap a place, then ⊕. ⊖ goes back.',36]:['Shooting video',(cam.auto?'Full Auto sets exposure, aperture, shutter speed and white balance.':'Manual mode. Press SHUTTER or IRIS to set those by hand, and use the GAIN and WHT.BAL switches.')+' The button D shows everything for 3 seconds. Hold it to keep it.',[18,32]];h=`<b>${d[0]}</b><p>${d[1]}</p><p>Manual ${pages(d[2])}</p>`}
 if(s.meter&&s.k=='cam')h+='<p>The level bars are empty here: there is no real sound.</p>';
 if(sayT)h=`<p><mark>${sayT}</mark></p>`+h;$('tip').innerHTML=h;
 $('sws').innerHTML=[['Power switch',[['power:ON','ON',cam.on],['power:OFF','OFF',!cam.on]]],['Focus switch',[['af:AF','AF',cam.af],['af:MF','MF',!cam.af]]],['GAIN',['L','M','H'].map(x=>['gain:'+x,x,cam.gain==x])],['WHT.BAL',['B','A','PRST'].map(x=>['wb:'+x,x,cam.wb==x])],['Lamps',[['lamp','CAM '+(cam.on&&!cam.media?'red':'off'),0],['lamp','MEDIA '+(cam.on&&cam.media?'red':'off'),0]]]].map(([n,b])=>`<div class="sw"><span>${n}</span><div>${b.map(([a,t,p])=>a=='lamp'?`<span style="min-height:44px;display:flex;align-items:center;padding-right:10px"><i style="width:12px;height:12px;border-radius:50%;margin-right:6px;background:${/red/.test(t)?'#ff3b30':'#4b1512'}"></i>${t}</span>`:`<button data-a="${a}" aria-pressed="${!!p}">${t}</button>`).join('')}</div></div>`).join('');
 parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify({...s,hits:undefined}))}}},'*')}
const openMenu=p=>nav.push({k:'list',title:p=='COMMON'?'COMMON':ALL[p].up?ALL[p].n:'VIDEO',it:ALL[p],page:0}),ask=(lines,btns,x={})=>nav.push({k:'ask',lines,btns,...x});
function item(n){const t=top();if(t.items){say('The manual shows only ENGLISH by name. The other languages are blurred in its picture.');return}
 const i=ALL[t.it.path+'>'+n];if(!i)return;const w=no(i);if(w){say(w);return}
 if(i.s){openMenu(i.path);return}
 switch(i.a){
 case undefined:nav.push({k:'choice',title:i.n,it:i,page:0});break;
 case 'level':cam.adj='gl';if(i.v<0)i.v=5;t.cur=n;say('Turn the ADJ. knob to change the level, or tap ∧ and ∨ on the camera. The manual does not picture that screen, so this copy shows the value in the list');break;
 case 'clock':ck=[1,1,2012,10,0];nav.push({k:'clock',i:0});break;
 case 'style':say('On the camera you tap the date or the time and choose with ∧ and ∨. The manual does not picture this screen. Order: year.month.day, month.day.year or day.month.year. Time: 12h or 24h');break;
 case 'lang':nav.push({k:'list',title:n,items:['','','ENGLISH',''],cur:'ENGLISH',help:'Tap a language.',p:28});break;
 case 'touch':nav.push({k:'touch',n:1});break;
 case 'reset':say('The camera asks for nothing more in the manual: all settings go back to the factory values and it starts again. Here they are reset now');for(const k in ALL)ALL[k].v=ALL[k].d;figs();nav=[];break;
 case 'format':nav.push({k:'choice',title:n,it:i,opts:['FILE','FILE + MANAGEMENT NO'],val:'',page:0});break;
 case 'protect':if(pb.view=='play'&&files[pb.i])ask([files[pb.i].prot?'':'PROTECT?'],[['YES','doprot'],['NO','back']],{nav:1,file:1,p:55,help:'YES protects the file, or takes the protection away when it had it. The manual shows only the question PROTECT?'});else{files.forEach(f=>f.sel=!!f.prot);nav.push({k:'index',title:n,pick:'prot'})}break;
 case 'other':nav=[];pb.other=true;pb.view='index';break;
 default:say(i.what+' This copy does not go further.')}}
const clear=()=>{nav=[];cam.adj='';ck=null;pb.info=pb.vol=false};
const busy=()=>{if(cam.media||nav.length||cam.mag){say(cam.media?'Works in the Camera mode':nav.length?'Close the menu first':'Leave the magnified picture first');return true}};
function act(a){sayT='';const c=a.split(':')[0],v=a.slice(a.indexOf(':')+1);
 if(!cam.on&&c!='power'){say('The camera is off. Set the power switch at ON first');draw();return}
 const n=top(),adj=cam.adj;if(adj=='gl'&&!/^(adjup|adjdown|set)$/.test(c))cam.adj='';
 switch(c){
 case 'power':cam.on=v=='ON';clear();cam.rec=cam.media=cam.lock=false;cam.mag=null;pb.other=false;setV(R+'TIME-LAPSE RECORDING','OFF');if(!tlUsed)ALL[R+'TIME-LAPSE RECORDING'].v=-1;if(cam.on)say('The camera always starts in the Camera mode');break;
 case 'close':clear();cam.mag=null;cam.media=pb.other=false;break;
 case 'cammedia':case 'media':if(cam.rec){say('Stop recording first');break}clear();cam.mag=null;cam.media=!cam.media;pb.view='index';pb.other=false;break;
 case 'manual':if(cam.auto){cam.auto=false;cam.adj=''}break;
 case 'automan':if(busy())break;cam.auto=!cam.auto;cam.adj='';break;
 case 'fullauto':if(busy())break;if(!(cam.modeT>now())){later('modeT',3000);say('The first press shows the mode: '+(cam.auto?'Full Auto (A)':'Manual (M)')+'. Press again to change it');break}later('modeT',3000);cam.auto=!cam.auto;cam.adj='';break;
 case 'disp':if(cam.lock){cam.lock=cam.full=false}else if(cam.full)cam.lock=true,say('Held: everything stays on the screen until you press D again');else{cam.full=true;clearTimeout(fullT);fullT=setTimeout(()=>{cam.full=false;draw()},3000);say('Press again within 3 seconds to keep it here. On the camera, hold the button')}break;
 case 'menu':if(cam.rec){say('Stop recording first');break}if(cam.mag){say('Leave the magnified picture first');break}if(n)clear();else{clear();openMenu(cam.media?'PLAYBACK MENU':'RECORDING MENU')}break;
 case 'gear':nav.push({k:'list',title:'COMMON',it:ALL.COMMON,page:0});break;
 case 'item':item(v);break;
 case 'help':say(n?.it?.what||'Tap ? and then an item to read what it does');break;
 case 'x':if(n?.pick)files.forEach(f=>f.sel=false);if(!n&&pb.other)pb.other=false;clear();break;
 case 'back':nav.pop();break;case 'prev':n.page--;break;case 'next':n.page++;break;
 case 'opt':{const i=n.it;if(i.a=='format'){ask([],[['YES','dofmt'],['NO','back']],{help:'The camera asks you to confirm. The manual does not give the words of this question, so it is empty here. YES deletes all files on the card.',p:30});break}
  const old=i.v;i.v=i.opts.indexOf(v);nav.pop();if(i.path==R+'SYSTEM SELECT'&&old!=i.v){clear();cam.mag=null;cam.zoom=Math.min(cam.zoom,10);if(!shl().includes(cam.shv))cam.shv='250';say('The camera starts again with the new setting. '+(k4()?'4K needs four formatted cards in slots A to D':'HD uses the card in slot A'))}
  if(i.path==R+'TOUCH PRIORITY AE/AF'){cam.area=null;if(v=='ON')say('Close the menu and tap the part of the picture that must be sharp and well exposed')}if(i.path==R+'TIME-LAPSE RECORDING')tlUsed=true;if(i.path==R+'ZOOM')cam.zoom=1;break}
 case 'dofmt':files=[];clear();say('Formatted. The camera then asks you to tap OK. The card is empty now; reload the page to get the example files back');break;
 case 'file-':case 'file+':pb.i=(pb.i+(c=='file+'?1:files.length-1))%files.length;if(n?.k=='ask'&&n.btns[0][1]=='doprot')n.lines=[files[pb.i].prot?'':'PROTECT?'];break;
 case 'doprot':{const f=files[pb.i];f.prot=!f.prot;nav=[];say((f.prot?'Protected':'No longer protected')+'. Tap OK on the camera when it is done');break}
 case 'ck':n.i=+v;break;
 case 'ck+':case 'ck-':{const d=c=='ck+'?1:-1,i=n.i;if(i==0)ck[0]=(ck[0]-1+d+12)%12+1;if(i==1)ck[1]=(ck[1]-1+d+31)%31+1;if(i==2)ck[2]=Math.max(2001,Math.min(2099,ck[2]+d));if(i==3)ck[3]=(ck[3]+d+24)%24;if(i==4)ck[4]=(ck[4]+d+60)%60;break}
 case 'ckset':nav.pop();say('Next the camera shows a world map. Pick your city with < and >, then tap SAVE. The city names are blurred in the manual, so the map is not copied here');break;
 case 'plus':n.n++;if(n.n>3){if(n.again)n.done=true;else n.again=true,n.n=1;}if(n.done)n.n=3;break;
 case 'infokey':if(cam.media){if(pb.view=='play'&&pb.pau&&!n){pb.info=!pb.info;pb.osd=true;if(pb.info)say('The date, file and folder are blurred in the manual, so they are empty here')}else if(pb.info)pb.info=false;else say('Pause a clip first, then press INFO');break}if(n?.k=='max')nav=[{k:'batt'}];else if(n?.k=='batt')nav=[];else if(!cam.mag)nav=[{k:'max'}];break;
 case 'info':nav.push({k:'batt'});break;
 case 'file':{const i=+v;if(n?.pick){files[i].sel=!files[i].sel;break}pb.i=i;pb.view='play';pb.pau=pb.info=false;pb.osd=true;pb.p=83/754;break}
 case 'page':say('Goes to the next or previous page of thumbnails. The zoom lever does the same. This copy has one page');break;
 case 'date':say('Goes to the previous or next date');break;
 case 'del':files.forEach(f=>f.sel=false);nav=[{k:'index',title:'DELETE',pick:'del'}];break;
 case 'all':case 'none':files.forEach(f=>f.sel=c=='all');break;
 case 'pickset':if(n.pick=='prot'){files.forEach(f=>{f.prot=f.sel;f.sel=false});nav=[];say('Files with a tick are protected now')}else ask(['DELETE?','(REMAINING SCENES: 0030)'],[['EXECUTE','dodel'],['QUIT','x'],['RETURN','back']],{box:1,p:54,help:'EXECUTE deletes the files, QUIT stops, RETURN goes back to the choice. Protected files are not deleted.'});break;
 case 'dodel':{const k=files.some(f=>f.sel&&f.prot);files=files.filter(f=>!f.sel||f.prot);files.forEach(f=>f.sel=false);clear();pb.i=0;if(k)say('Protected files stay. Take the protection away first');break}
 case 'delcur':ask(['DELETE?','(REMAINING SCENES: 0030)'],[['YES','dodel1'],['NO','back']],{nav:1,file:1,p:54});break;
 case 'dodel1':{const f=files[pb.i];nav=[];if(!f)break;if(f.prot){say('THIS FILE IS PROTECTED. Take the protection away first');break}files.splice(pb.i,1);pb.i=0;if(!files.length)pb.view='index';break}
 case 'toindex':pb.view='index';pb.info=false;break;case 'osd':pb.osd=true;break;
 case 'seek':say('Tap a place on the bar to go there');break;
 case 'pb':if(v=='pp'){pb.pau=!pb.pau;pb.info=false}else if(v=='rew'||v=='ff'){pb.p=Math.max(0,Math.min(1,pb.p+(v=='ff'?.1:-.1)));if(pb.pau)say('With HD clips, hold this button for slow motion')}else if(v=='prev'&&pb.p>0)pb.p=0;else if(files.length){pb.i=(pb.i+(v=='next'?1:files.length-1))%files.length;pb.p=0}break;
 case 'vol':pb.vol=true;say('The ADJ. knob does the same');break;case 'volx':pb.vol=false;break;
 case 'vol+':case 'vol-':cam.vol=Math.max(0,cam.vol+(c=='vol+'?1:-1));if(c=='vol+'&&cam.vol>3){cam.vol=3;say('The manual shows 3 and does not say how high it goes, so this copy stops there')}break;
 case 'mag':if(!k4()){say('Only in the 4K2K mode');break}cam.mag=[400,225,1];break;
 case 'mag+':cam.mag[2]=2;break;case 'mag-':if(cam.mag[2]>1)cam.mag[2]=1;else cam.mag=null;break;
 /* controls on the camera */
 case 'rec':if(cam.media||n){say(cam.media?'Press CAM/MEDIA for the Camera mode first':'Close the menu first');break}cam.rec=!cam.rec;if(cam.rec){cam.t0=now();cam.t=0}break;
 case 'tele':case 'wide':case 'wt':if(c=='wt'){say('On the camera this gives zoom buttons on the screen. The manual does not picture them. Use Zoom T and Zoom W here');break}if(cam.media){if(!n&&pb.view=='index')act('page');return}if(n)break;if(tl()){say('No zoom during time-lapse recording');break}cam.zoom=Math.max(1,Math.min(zmax(),cam.zoom+(c=='tele'?1:-1)));cam.area=null;later('zoomT',2000);break;
 case 'af':cam.af=v=='AF';break;
 case 'focus':say(cam.af?'Set the focus switch at MF first':'The ring now focuses');break;
 case 'gain':cam.gain=v;if(cam.auto)say('The switch works in the Manual mode. In Full Auto the camera sets the gain');break;
 case 'wb':cam.wb=v;if(cam.auto)say('The switch works in the Manual mode. In Full Auto the camera uses FAW');break;
 case 'awb':if(busy())break;if(cam.auto){say('Press FULL AUTO for the Manual mode first');break}if(cam.wb=='PRST'||faw()){say('Set the WHT.BAL switch at A or B, at a position without FAW');break}say('A white object must fill the picture. The result is stored at '+cam.wb);cam.awbT=now()+4500;setTimeout(draw,1550);setTimeout(draw,4530);break;
 case 'user':{if(busy())break;const f=V(R+'USER'+v);if(!f||f=='NONE'){say('USER'+v+' has no function. Choose one with USER'+v+' in the recording menu');break}const i=ALL[R+f];if(f=='ZEBRA')i.v=(Math.max(0,i.v)+1)%3;else i.v=on(R+f)?0:1;say('USER'+v+': '+f+' '+V(R+f));break}
 case 'ae':if(busy())break;if(cam.ae!=null){cam.ae=null;cam.adj=''}else{cam.ae=0;cam.adj='ae';say('Turn the ADJ. knob, then press SET')}break;
 case 'shutter':case 'iris':{if(busy())break;if(cam.auto){say('Press FULL AUTO for the Manual mode first');break}const k=c=='iris'?'ir':'sh';if(cam[k]){cam[k]=false;cam.adj=''}else{cam[k]=true;cam.adj=k;say('Turn the ADJ. knob, then press SET')}break}
 case 'adjup':case 'adjdown':{const d=c=='adjup'?1:-1;if(adj=='gl'){const i=ALL[R+'GAMMA LEVEL'];i.v=Math.max(0,Math.min(10,i.v+d));break}if(cam.media){if(pb.view=='play'){pb.vol=true;act(d>0?'vol+':'vol-');return}say('Changes the volume during playback');break}
  if(adj=='ae'){cam.ae=Math.max(-6,Math.min(6,cam.ae+d));break}if(adj=='sh'){const l=shl();cam.shv=l[Math.max(0,Math.min(l.length-1,l.indexOf(cam.shv)+d))];break}
  if(adj=='ir')say('F2.8 to F5.6 in 7 steps. The manual does not list the values between, so its example F2.8 stays');else say('Changes the volume of the headphones');break}
 case 'set':if(adj){cam.adj='';say('Confirmed')}else say('Nothing to confirm. Press AE±, SHUTTER or IRIS first');break;
 }
 draw();if(cam.rec&&!tick)tick=setInterval(()=>{if(!cam.rec){clearInterval(tick);tick=0;return}cam.t=(now()-cam.t0)/1000;draw()},500)}
let tick=0,fullT=0,tlUsed=false;
/* open a setting straight away: go to a mode that shows it and walk down its path */
function go(path){sayT='';const it=ALL[path];clear();cam.on=true;cam.rec=false;cam.mag=null;pb.other=false;if(!it){draw();return}
 if(!it.m.includes(mode())){cam.media=it.m[0]=='p';pb.view='index'}
 if(it.man)cam.auto=false;const ch=[];for(let i=it;i;i=i.up)ch.unshift(i);if(ch[0].path=='COMMON')openMenu(cam.media?'PLAYBACK MENU':'RECORDING MENU');
 let hint=null;for(const i of ch){const l=top();if(l&&i.up){l.page=Math.floor(Math.max(0,kids(i.up).indexOf(i))/4);l.cur=i.n}if(i.s)openMenu(i.path);else if(i.opts&&!i.a){const w=no(i);if(w)sayT=w;nav.push({k:'choice',title:i.n,it:i,page:0})}else hint=i}
 draw();if(hint)$('tip').innerHTML=`<b>${hint.n}</b><p>${hint.what}</p>${hint.w?`<p><mark>${hint.w}</mark></p>`:''}<p>Tap ${hint.n} on the screen. Manual ${pages(hint.p)}</p>`}
const tap=(x,y)=>{for(let i=hits.length;i--;){const [a,b,w,h,c]=hits[i];if(c&&x>=a&&x<=a+w&&y>=b&&y<=b+h){if(c=='seek'){sayT='';pb.p=Math.max(0,Math.min(1,(x-180)/440));draw()}else act(c);return true}}
 if(!cam.on||nav.length)return false;if(cam.mag){const m=cam.mag;if(m[2]>1){m[0]+=(x-400)/2;m[1]+=(y-225)/2}else{m[0]=x;m[1]=y}m[0]=Math.max(0,Math.min(800,m[0]));m[1]=Math.max(0,Math.min(450,m[1]));sayT='';draw();return true}
 if(!cam.media&&on(R+'TOUCH PRIORITY AE/AF')){cam.area=cam.area?null:[x,y];sayT='';draw()}return false};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();tap((e.clientX-r.left)/r.width*800,(e.clientY-r.top)/r.height*450)});
cv.addEventListener('keydown',e=>{const a={Escape:nav.length>1?'back':'x',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 24px "Barlow Semi Condensed"').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,tap,hits,get nav(){return nav}};
}
