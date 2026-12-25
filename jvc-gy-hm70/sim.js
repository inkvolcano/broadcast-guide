/* Working touch screen of the JVC GY-HM70. How the menu moves: Detailed User Guide page 96. Shooting: pages 18 to 43. Playback and editing: pages 45 to 62. */
{
const $=i=>document.getElementById(i),cv=$('c'),PDF='https://manuals.jvckenwood.com/download/files/LYT2624-014A.pdf#page=';
const ALL={},TREE=(function prep(l,path,up){return l.map(i=>{const p=[...path,key(i)],o=i.o?i.o.split('|'):null,x={...i,up,m:i.m||up?.m||'vspq',path:p.join('>'),opts:o?.map(v=>v.replace(/^\*/,'')),v:o?o.findIndex(v=>v[0]=='*'):-1};x.d=x.v;ALL[x.path]=x;x.s=i.s?prep(i.s,p,x):null;return x})})(MENU,[],null);
const RS='RECORD SETTING>',SP='SPECIAL RECORDING>',PS='PLAYBACK SETTING>',SU='SETUP>',MS='MEDIA SETTINGS>';
const V=p=>ALL[p].opts[ALL[p].v],on=p=>V(p)=='ON',setV=(p,v)=>{const i=ALL[p];i.v=i.opts.indexOf(v)};
/* the figures show the camera with XP quality (page 21) and image size 1920 (pages 25 and 114) */
setV(RS+'VIDEO QUALITY','XP');setV(RS+'IMAGE SIZE','1920X1080(2.1M)');
const cam={on:true,media:false,still:false,ia:true,af:true,full:false,rec:false,t0:0,t:0,adj:'',sh:false,ir:false,aeOn:false,ae:0,zoom:1,zoomT:0,photoT:0,focT:0,freshT:0,wb:0,wbm:'',area:null,group:false,shots:0};
const WBN=['AUTO','MWB','5200K','6000K','3200K'],LANGS=['ENGLISH'],MON='JAN FEB MAR APR MAY JUN JUL AUG SEP OCT NOV DEC'.split(' ');
const mk=()=>Array.from({length:8},(_,i)=>({v:i}));let vids=mk(),pics=mk();const files=()=>cam.still?pics:vids;
let nav=[],tip={},sayT='',ck=null,digest=false; /* nav: open menu screens, last one is shown */
const pb={view:'index',i:0,pau:false,osd:true,p:.19,date:false,slide:false},tr={};
const now=()=>performance.now(),later=(k,ms)=>{cam[k]=now()+ms;setTimeout(draw,ms+30)},say=t=>{sayT=t},mode=()=>cam.media?(cam.still?'q':'p'):cam.still?'s':'v',top=()=>nav.at(-1);
const kids=i=>i.s.filter(k=>k.m.includes(mode())&&!(k.man&&cam.ia)&&!(k.face&&V(RS+'TOUCH PRIORITY AE/AF')!='FACE TRACKING'));
const optsOf=i=>{let o=i.opts;const p=i.path;if(p==RS+'IS'&&cam.still)o=o.slice(0,2);if(p==RS+'ZOOM'&&/^S[SE]W/.test(V(RS+'VIDEO QUALITY')||''))o=o.map(x=>x=='16(14)x DYNAMIC'?'39(34)x/DYNAMIC':x);return o};
const no=i=>{const p=i.path,q=V(RS+'VIDEO QUALITY');if(p==RS+'VIDEO QUALITY'&&V(RS+'SYSTEM SELECT')=='60p')return 'Cannot be chosen in 60p.';if(p==RS+'BACKLIGHT COMP.'&&cam.aeOn)return 'Does not work while the brightness is set by hand.';if(p==RS+'TOUCH PRIORITY AE/AF'&&!cam.af)return 'Does not work with the focus switch at MF.';if(p==RS+'SMILE SHOT'&&V(RS+'TOUCH PRIORITY AE/AF')!='FACE TRACKING')return 'Needs TOUCH PRIORITY AE/AF at FACE TRACKING.';if(p==RS+'IS'&&(on(SP+'HIGH SPEED RECORDING')||tl()||on(SP+'AUTO REC')))return 'Not available with the special recording that is on.';return ''};
const tl=()=>{const v=V(SP+'TIME-LAPSE RECORDING');return v&&v!='OFF'?v:''};
const t2=n=>String(n).padStart(2,'0'),hms=t=>{t=Math.floor(t);return Math.floor(t/3600)+':'+t2(Math.floor(t/60)%60)+':'+t2(t%60)};
const DUR=754;/* 0:12:34, the length in the figures */
const short=v=>({'RECORD ONE SHOT':'ONE','CONTINUOUS SHOOTING':'CONT.','FACE TRACKING':'FACE','COLOR TRACKING':'COLOR','AREA SELECT':'AREA','AUTO SLOW-SHUTTER':'SLOW','FACE DETECTION':'FACE','HIGH SPEED':'HIGH','MEDIUM SPEED':'MEDIUM','LOW SPEED':'LOW','ENHANCED AIS':'AIS+','ON (AIS)':'AIS','CHECKERBOARD':'CHECK.'}[v]||(v||'').replace(/X.*|x .*| INTERVAL/,''));
function view(hits){
 const T=now(),o={hits,still:cam.still,media:cam.media,slot:(V(MS+(cam.still?'REC STILLS TO SLOTS':'REC VIDEO TO SLOTS'))||'SLOT A').slice(-1),silent:V('SILENT')=='ON',off:!cam.on};if(o.off)return o;const n=top();
 if(n){Object.assign(o,{k:n.k,title:n.title});const pg=(l,c)=>{n.pages=Math.max(1,Math.ceil(l.length/c));n.page=Math.min(n.page||0,n.pages-1);o.pages=n.pages;o.page=n.page;return l.slice(n.page*c,n.page*c+c)};
  if(n.k=='top'){const nm=cam.media?['PLAYBACK SETTING','EDIT','SETUP','CONNECTION SETTINGS','MEDIA SETTINGS']:['RECORD SETTING','SPECIAL RECORDING','SETUP','CONNECTION SETTINGS','MEDIA SETTINGS'];o.items=nm;o.info=!cam.media||pb.view=='play'&&!cam.still;if(n.short)o.short=['SMILE SHOT','SMILE%','BACKLIGHT COMP.'].map(x=>[x,V(RS+x)||''])}
  if(n.k=='tiles')o.rows=pg(kids(n.it),6).map(i=>[i.n,short(V(i.path)),!!no(i)]);
  if(n.k=='list'){o.rows=pg(n.items||kids(n.it),4).map(i=>typeof i=='string'?[i,'']:[i.n,i.opts?V(i.path)||'':'']);o.cur=n.cur}
  if(n.k=='choice'){const l=n.opts||optsOf(n.it),c=n.opts?n.val:V(n.it.path);o.opts=pg(l,6).map(t=>({t,on:t==c||/DYNAMIC/.test(t)&&/DYNAMIC/.test(c||'')}))}
  if(n.k=='ask')Object.assign(o,{lines:n.lines,btns:n.btns,nav:n.nav});
  if(n.k=='max'){const q=V(RS+'VIDEO QUALITY');o.cur=q;o.list=[['UXP','0h46m'],['XP',''],['SP',''],['EP','']]}if(n.k=='batt')o.back=n.back;
  if(n.k=='clock'){o.v=[MON[ck[0]],ck[1],ck[2],ck[3],t2(ck[4])];o.pm=ck[5]?'PM':'AM';o.i=n.i}
  if(n.k=='finfo')o.prot=files()[pb.i]?.prot;if(n.k=='index')Object.assign(o,{files:files(),pick:n.pick,trim:n.trim});
  if(n.k=='trim')Object.assign(o,{pau:tr.pau,p:tr.p,a:tr.a,b:tr.b,at:tr.a!=null?hms(tr.a*DUR):'',bt:tr.b!=null?hms(tr.b*DUR):'',t0:hms(tr.p*DUR)});
  if(n.k=='dates'){o.rows=n.rows;o.i=n.i}if(n.k=='menu4')o.rows=n.rows;return o}
 if(cam.media){const F=files(),f=F[pb.i];if(pb.view=='index'||!f)return Object.assign(o,{k:'index',files:F,date:pb.date,title:pb.date?'SEARCH DATE':''});
  return Object.assign(o,{k:'play',file:f,pau:pb.pau,osd:pb.osd,p:pb.p,t0:hms(pb.p*DUR),dt:on(PS+'DISPLAY DATE/TIME'),dg:digest,slide:pb.slide})}
 const p60=V(RS+'SYSTEM SELECT')=='60p',tm=tl(),st=V(RS+'SELF-TIMER');
 return Object.assign(o,{k:'cam',ia:cam.ia,full:cam.full,fresh:cam.freshT>T||!cam.rec,q:p60?'60P':V(RS+'VIDEO QUALITY'),size:(V(RS+'IMAGE SIZE')||'').split('X')[0],is:V(RS+'IS')!='OFF'&&ALL[RS+'IS'].v>=0,seam:on(RS+'SEAMLESS RECORDING'),macro:!cam.ia&&on(RS+'TELE MACRO'),scene:!cam.ia&&V(RS+'SCENE SELECT')!='OFF'?V(RS+'SCENE SELECT')||'':'',back:/ON|ADV/.test(V(RS+'BACKLIGHT COMP.')||''),quiet:o.silent,wbm:cam.ia?'':cam.wbm,mf:!cam.af,sh:!cam.ia&&cam.sh?'1/250':'',ir:!cam.ia&&cam.ir?'F2.8':'',ae:cam.aeOn?cam.ae:null,adj:cam.adj,bright:cam.aeOn?cam.ae:0,fa:on(RS+'FOCUS ASSIST'),fac:{RED:'#ff4a3d',GREEN:'#4be05a',BLUE:'#4a86ff'}[V(RS+'ASSIST COLOR')]||'#ff4a3d',zebra:!cam.still&&/%/.test(V(RS+'ZEBRA')||''),grid:on(RS+'GRID'),auto_:on(SP+'AUTO REC'),face:cam.af&&V(RS+'TOUCH PRIORITY AE/AF')=='FACE TRACKING',area:cam.af&&V(RS+'TOUCH PRIORITY AE/AF')=='AREA SELECT'?cam.area:null,wb:cam.adj=='wb',wbi:cam.wb,wbn:WBN,rec:cam.rec,rs:cam.still?(st&&st!='OFF'?'SELF-TIMER '+st:''):on(SP+'HIGH SPEED RECORDING')?'HI-SPEED':tm?tm.split(' ')[0]:'',zoomT:cam.zoomT>T,zoom:cam.zoom,photo:cam.photoT>T,foc:cam.focT>T,count:hms(cam.t),left:cam.still?'6630':'2:04'})}
const hits=[];
const PIC={cam:[9,21],top:[10,96],tiles:96,list:107,max:43,batt:43,index:45,play:46,finfo:48,clock:12,trim:62,dates:54,ask:59,digest:49,menu4:49,choice:96};
const pages=p=>[].concat(p).map(n=>`<a href="${PDF}${n}" target="_blank" rel="noopener">page ${n}</a>`).join(', ');
function draw(){hits.length=0;const s=view(hits);drawScreen(cv.getContext('2d'),800,450,s);const n=top(),it=n?.it;let h='';
 if(it)h=`<b>${it.n}</b><p>${it.what}</p>${it.w?`<p><mark>${it.w}</mark></p>`:''}${it.opts&&it.v<0?'<p>The manual does not say which choice is the factory setting, so none is marked.</p>':''}<p>Manual ${pages(it.p)}</p>`;
 else{const d=!cam.on?['The camera is off','Set the switch at STANDBY/ON.',11]:n?({top:['Top menu','Tap a menu. SILENT and INFO. are at the bottom, ✕ closes the menu. The round green S opens the shortcut menu.',[10,96]],max:['Time left on the card','Only the time for UXP is in the manual\'s picture, so the others are empty. Tap a quality to choose it, or the battery for the battery time.',43],batt:['Time left in the batteries','The two times add up to MAX TIME. The values are the example in the manual.',43],finfo:['Information about the clip','Date, length, quality and protection. The date is blurred in the manual, so it is empty here.',48],clock:['Clock setting','Tap a part of the date or time, change it with ∧ and ∨, then tap SET.',12],index:n.trim?['Trimming','Tap the clip you want to trim.',62]:n.pick=='del'?['Delete files','Tap the files, then SET.',59]:['Protect files','Tap files to protect them or to take the protection away, then SET.',60],trim:['Trimming','Pause at the start point and tap A. Play on, pause at the end point and tap B. Then tap SET.',62],dates:[n.title=='SELECT DATE'?'Digest playback':'Search by date','Tap a day, then NEXT.',n.title=='SELECT DATE'?49:54],digest:['Digest playback','Choose how long the summary may take. The choices depend on how much was recorded.',49],menu4:['After digest playback','Choose what to do next.',49]}[n.k]||[n.title||'Question',n.help||'Tap an answer.',n.p||96]):cam.media?(pb.view=='index'?[cam.still?'Still images on the card':'Clips on the card','Tap a thumbnail to play it. The pictures are examples.',cam.still?52:45]:[cam.still?'Playing still images':'Playing a clip',cam.still?'Use the arrows for the next image, the play button for a slide show.':'Tap the buttons, or drag the bar on the real camera.',cam.still?53:46]):cam.adj=='wb'?['White balance','Choose with the ADJ. dial and press SET, or tap an icon. For MWB, hold the icon while a white sheet fills the screen.',31]:[cam.still?'Taking still images':'Shooting video',cam.ia?'Intelligent Auto sets exposure, aperture, shutter speed and white balance.':'Manual mode. Press SHUTTER, IRIS or WHT BAL to set those by hand.',[18,cam.still?25:21]];h=`<b>${d[0]}</b><p>${d[1]}</p><p>Manual ${pages(d[2])}</p>`}
 if(sayT)h=`<p><mark>${sayT}</mark></p>`+h;$('tip').innerHTML=h;
 $('sws').innerHTML=[['Power dial',[['power:OFF','OFF',!cam.on],['power:ON','STANDBY/ON',cam.on],['cammedia','CAM/MEDIA',false]]],['Focus switch',[['af:AF','AF',cam.af],['af:MF','MF',!cam.af]]]].map(([n,b])=>`<div class="sw"><span>${n}</span><div>${b.map(([a,t,p])=>`<button data-a="${a}" aria-pressed="${!!p}">${t}</button>`).join('')}</div></div>`).join('');
 const st={...s,hits:undefined};parent.postMessage({sim:{h:$('wrap').offsetHeight+2,state:{cam:JSON.parse(JSON.stringify(st))}}},'*')}
const root=()=>{nav=[{k:'top'}]},openMenu=n=>{const it=ALL[n];nav.push({k:it.look,title:n,it,page:0})},ask=(lines,btns,x={})=>nav.push({k:'ask',lines,btns,...x});
const DATES=['DEC.24.2013','','',''];
function item(n){const t=top(),par=t.it||ALL['RECORD SETTING'];
 if(t.sub=='clock'){if(n=='CLOCK SETTING'){ck=[11,24,2013,10,0,0];nav.push({k:'clock',i:0})}else if(n=='DST SETTING')nav.push({k:'choice',title:n,opts:['OFF','ON'],val:t.dst||'OFF',sub:'dst',help:'Summer time. The clock goes 1 hour ahead with ON.',p:17});else say('AREA SETTING shows a world map. Tap < or > to pick a city, then SAVE. The city names are blurred in the manual, so the map is not copied here. See page 16.');return}
 if(t.sub=='lang'){say('The manual only shows ENGLISH by name. The other languages are blurred.');return}
 if(t.sub=='playlist'){say('Tap a playlist on the camera to play it, or CHECK to see what is in it');return}
 const i=par.path&&ALL[par.path+'>'+n]||ALL[RS+n];if(!i)return;const w=no(i);if(w){say(w);return}t.page=t.page||0;
 if(i.opts){nav.push({k:'choice',title:n,it:i,page:0});return}
 switch(i.a){
 case 'clock':nav.push({k:'list',title:n,it:{...i,s:[]},items:['CLOCK SETTING','AREA SETTING','DST SETTING'],sub:'clock'});break;
 case 'lang':nav.push({k:'list',title:n,it:{...i,s:[]},items:['','','','ENGLISH'],cur:'ENGLISH',sub:'lang'});break;
 case 'reset':ask(['DO YOU WANT THE SETTINGS','RESET TO THE FACTORY PRESET?'],[['YES','doreset'],['NO','back']],{title:n,p:116});break;
 case 'format':nav.push({k:'choice',title:n,it:i,opts:['SLOT A','SLOT B'],val:'',sub:'fslot'});say('The manual does not picture this screen. It names the choices FILE and FILE + MANAGEMENT NO.');nav.pop();nav.push({k:'choice',title:n,it:i,opts:['FILE','FILE + MANAGEMENT NO'],val:'',sub:'fmt'});break;
 case 'date':nav.push({k:'dates',title:'SEARCH DATE',rows:Array(4).fill('DEC.24.2013'),i:0});break;
 case 'digest':nav.push({k:'dates',title:'SELECT DATE',rows:['ALL','','',''],i:0});break;
 case 'playlist':nav.push({k:'list',title:n,it:{...i,s:[]},items:['','02   2013.10.10   PM01:00','',''],cur:'02   2013.10.10   PM01:00',sub:'playlist'});break;
 case 'protect':if(pb.view=='play')ask([files()[pb.i].prot?'CANCEL PROTECTION?':'PROTECT?'],[['YES','doprot'],['NO','back']],{nav:180,p:60});else{files().forEach(f=>f.sel=!!f.prot);nav.push({k:'index',title:n,pick:'prot'})}break;
 case 'trim':nav.push({k:'index',title:n,trim:true});break;
 default:say(i.what+' This copy does not go further. See page '+[].concat(i.p)[0]+'.')}}
const clear=()=>{nav=[];cam.adj='';ck=null};
function act(a){sayT='';const [c,v]=[a.split(':')[0],a.slice(a.indexOf(':')+1)];
 if(!cam.on&&c!='power'){say('The camera is off. Set the power dial at STANDBY/ON first');draw();return}
 const n=top(),adj=cam.adj;
 if(!/^(adjup|adjdown|set|wb|whtbal|focus)$/.test(c)&&adj=='wb')cam.adj='';
 switch(c){
 case 'power':cam.on=v=='ON';clear();cam.rec=cam.media=cam.still=cam.full=false;digest=false;pb.date=false;for(const k of ['HIGH SPEED RECORDING','TIME-LAPSE RECORDING','AUTO REC'])ALL[SP+k].v=ALL[SP+k].v>0?0:ALL[SP+k].v;break;
 case 'close':clear();if(cam.media){cam.media=false;digest=false}pb.date=false;break;
 case 'still':if(cam.still!=(v=='1'))act('modekey');return;
 case 'cammedia':case 'media':if(cam.rec){say('Stop recording first');break}clear();cam.media=!cam.media;pb.view='index';pb.date=digest=pb.slide=false;break;
 case 'mode':if(cam.rec){say('Stop recording first');break}clear();cam.still=!cam.still;pb.view='index';digest=pb.slide=false;say('On the real screen this button first shows a choice between video and still images');break;
 case 'modekey':act('mode');sayT='';break;
 case 'ia':case 'iauto':if(cam.media)break;if(c=='iauto'&&!(cam.modeT>now())){later('modeT',3000);say('The first press shows the mode: '+(cam.ia?'intelligent AUTO':'MANUAL')+'. Press again to change it');break}later('modeT',3000);cam.ia=!cam.ia;cam.adj='';break;
 case 'disp':cam.full=!cam.full;break;
 case 'menu':if(cam.rec){say('Stop recording first');break}if(n)clear();else{if(digest&&pb.view=='play')nav=[{k:'menu4',rows:[['TO NORMAL PLAYBACK','dgx'],['PLAYBACK AGAIN','dgagain'],['SAVE TO PLAYLIST','dgsave'],['SELECT DATE','dgdate']]}];else root()}break;
 case 'open':openMenu(v);break;case 'item':item(v);break;
 case 'short':n.short=true;break;case 'shortback':n.short=false;break;
 case 'silent':nav.push({k:'choice',title:'SILENT MODE',it:ALL.SILENT,page:0});break;
 case 'info':if(cam.media)nav.push({k:'finfo'});else nav.push(cam.still?{k:'batt'}:{k:'max'});break;
 case 'batt':nav.push({k:'batt',back:true});break;
 case 'qual':setV(RS+'VIDEO QUALITY',v);break;
 case 'help':say(n?.it?.what||'Tap ? and then an item to read what it does');break;
 case 'x':if(n?.trim||n?.k=='trim'||n?.pick){files().forEach(f=>f.sel=false);clear()}else if(!n&&pb.date)pb.date=false;else clear();break;
 case 'back':nav.pop();break;case 'prev':n.page--;break;case 'next':n.page++;break;
 case 'opt':if(n.sub=='dst'){nav.at(-2).dst=v;nav.pop()}else if(n.sub=='fmt')ask(['FORMAT SD CARD',v,'ALL DATA WILL BE ERASED'],[['YES','dofmt'],['NO','back']],{help:'The manual does not picture this question. All files on the card are deleted.',p:110});else{const i=n.it;i.v=/DYNAMIC/.test(v)?1:i.opts.indexOf(v);if(i.path==RS+'TOUCH PRIORITY AE/AF'&&v!='OFF')say('Tap the '+(v=='AREA SELECT'?'area':v=='FACE TRACKING'?'face':'colour')+' on the screen');if(i.path==RS+'TOUCH PRIORITY AE/AF'){cam.area=null}nav.pop()}break;
 case 'doreset':for(const k in ALL)ALL[k].v=ALL[k].d;setV(RS+'VIDEO QUALITY','XP');setV(RS+'IMAGE SIZE','1920X1080(2.1M)');nav.pop();say('All settings are back at the factory values. The manual names only a few of them');break;
 case 'dofmt':vids=[];pics=[];clear();say('The card is empty now. Switch between CAM and MEDIA to see it, or press FACTORY PRESET to go on');break;
 case 'doprot':{const f=files()[pb.i];f.prot=!f.prot;nav.pop();say('Tap OK on the camera when it is done');break}
 case 'file-':case 'file+':pb.i=(pb.i+(c=='file+'?1:files().length-1))%files().length;break;
 case 'ck':n.i=+v;break;
 case 'ck+':case 'ck-':{const d=c=='ck+'?1:-1,i=n.i;if(i==0)ck[0]=(ck[0]+d+12)%12;if(i==1)ck[1]=(ck[1]-1+d+31)%31+1;if(i==2)ck[2]+=d;if(i==3){ck[3]=(ck[3]-1+d+12)%12+1}if(i==4)ck[4]=(ck[4]+d+60)%60;break}
 case 'ckset':nav.pop();say('Next the camera asks for your region. Pick the city and tap SAVE');break;
 case 'file':{const i=+v,F=files();if(n?.pick){F[i].sel=!F[i].sel;break}if(n?.trim){Object.assign(tr,{f:i,p:.11,a:null,b:null,pau:false});nav.push({k:'trim'});break}pb.i=i;pb.view='play';pb.pau=false;pb.osd=true;pb.p=.11;pb.slide=false;break}
 case 'page':say('Goes to the next or previous page of thumbnails. The zoom lever does the same. This copy has one page');break;
 case 'card':{const p=MS+(cam.still?'REC STILLS TO SLOTS':'REC VIDEO TO SLOTS');say('The camera shows the files on the other card. This copy has example files on one card only');break}
 case 'group':say('Puts images that were taken quickly after each other in one group with a green frame');break;
 case 'del':files().forEach(f=>f.sel=false);nav=[{k:'index',title:'DELETE',pick:'del'}];break;
 case 'all':case 'none':files().forEach(f=>f.sel=c=='all');break;
 case 'pickset':{const F=files();if(n.pick=='prot'){F.forEach(f=>{f.prot=f.sel;f.sel=false});nav.pop();say('The marked files are protected now')}else ask(['DELETE?','REMAINING SCENES:0030','PLAYLISTS THAT INCLUDE THIS','SCENE ARE ALTERED OR DELETED'],[['EXECUTE','dodel'],['STOP','x'],['RETURN','back']],{p:59,help:'Protected files are not deleted.'});break}
 case 'dodel':{const F=files(),k=F.filter(f=>f.sel&&f.prot).length;for(let i=F.length;i--;)if(F[i].sel&&!F[i].prot)F.splice(i,1);F.forEach(f=>f.sel=false);clear();if(k)say('Protected files stay. Take the protection away first');pb.i=0;break}
 case 'delcur':ask(['DELETE?','(REMAINING SCENES: 0030)','PLAYLISTS THAT INCLUDE THIS','SCENE ARE ALTERED OR DELETED'],[['YES','dodel1'],['NO','back']],{nav:180,p:59});break;
 case 'dodel1':{const F=files(),f=F[pb.i];nav.pop();if(!f)break;if(f.prot){say('THIS FILE IS PROTECTED. Take the protection away first');break}F.splice(pb.i,1);pb.i=0;if(!F.length)pb.view='index';break}
 case 'toindex':pb.view='index';digest=false;break;case 'osd':pb.osd=true;break;
 case 'pb':{const T=n?.k=='trim'?tr:pb;if(v=='pp'){T.pau=!T.pau}else if(v=='slide'){pb.slide=!pb.slide}else if(v=='rew'||v=='ff'){T.p=Math.max(0,Math.min(1,T.p+(v=='ff'?.1:-.1)));if(T.pau)say('Hold this button on the camera for slow motion')}else if(T==pb){if(files().length)pb.i=(pb.i+(v=='next'?1:files().length-1))%files().length;pb.p=0}else T.p=v=='next'?1:0;break}
 case 'rot-':case 'rot+':say('Turns the image 90° on the screen only');break;case 'gplay':say('Plays images from continuous shooting one after the other');break;
 case 'trA':if(!tr.pau)say('Pause first, then tap A');else{tr.a=tr.p;if(tr.b!=null&&tr.b<=tr.a)tr.b=null}break;
 case 'trB':if(!tr.pau)say('Pause first, then tap B');else if(tr.a==null||tr.p<=tr.a)say('Set A first, and B after it');else tr.b=tr.p;break;
 case 'trset':ask(['DO YOU WANT TO CAPTURE A','SPECIFIC AREA?'],[['YES','dotrim'],['NO','back']],{p:62});break;
 case 'dotrim':if(vids.length<8)vids.push({v:vids[tr.f]?.v||0});clear();say('The part is saved as a new clip. The original stays');break;
 case 'd+':case 'd-':n.i=Math.max(0,Math.min(3,n.i+(c=='d+'?1:-1)));break;case 'dt':n.i=+v;break;
 case 'dnext':if(n.title=='SELECT DATE')nav.push({k:'digest'});else{clear();pb.view='index';pb.date=true}break;
 case 'dg':if(!files().length){clear();break}clear();digest=true;pb.view='play';pb.i=0;pb.p=.11;pb.pau=false;break;
 case 'dgx':clear();digest=false;break;case 'dgagain':clear();pb.p=0;break;case 'dgsave':clear();digest=false;pb.view='index';say('The summary is saved as a playlist');break;case 'dgdate':nav=[{k:'dates',title:'SELECT DATE',rows:['ALL','','',''],i:0}];break;
 /* buttons on the camera */
 case 'rec':if(cam.media||cam.still||n){say(cam.media?'Press CAM/MEDIA for shooting first':n?'Close the menu first':'Press MODE for video first');break}cam.rec=!cam.rec;if(cam.rec){cam.t0=now();cam.t=0;later('freshT',3000)}break;
 case 'snap':if(n){say('Does not work while a menu is open');break}if(cam.media){say(cam.still||pb.view!='play'?'During playback, pause a clip and press SNAPSHOT to save a still image':pb.pau?'The still image is saved at 1920 x 1080':'Pause the clip first');break}if(v=='half'){if(cam.still)later('focT',2500);else say('In video mode, press all the way');break}if(!cam.still&&/^S[SE]W/.test(V(RS+'VIDEO QUALITY')||'')){say('No still images with VIDEO QUALITY at SSW or SEW');break}if(!cam.still&&(on(SP+'HIGH SPEED RECORDING')||tl()||on(SP+'AUTO REC'))){say('No still images during special recording');break}later('photoT',1200);break;
 case 'tele':case 'wide':if(cam.media){if(n)break;if(pb.view=='index')act('page');else act('pb:'+(c=='tele'?'next':'prev'));return}if(tl()){say('No zoom during time-lapse recording');break}cam.zoom=Math.max(1,Math.min(10,cam.zoom+(c=='tele'?1:-1)));later('zoomT',2000);break;
 case 'af':cam.af=v=='AF';break;
 case 'focus':say(cam.af?'Set the focus switch at MF first':'The ring now focuses');break;
 case 'ae':if(cam.media||n){say('Works while you shoot');break}if(cam.aeOn){cam.aeOn=false;cam.adj=''}else{cam.aeOn=true;cam.ae=0;cam.sh=cam.ir=false;cam.adj='ae';say('Turn the ADJ. dial, then press SET')}break;
 case 'shutter':case 'iris':{if(cam.media||n){say('Works while you shoot');break}if(cam.ia){say('Press i.AUTO for the Manual mode first');break}const k=c=='iris'?'ir':'sh';if(cam[k]){cam[k]=false;cam.adj=''}else{cam.sh=cam.ir=cam.aeOn=false;cam[k]=true;cam.adj=k;say('Turn the ADJ. dial, then press SET')}break}
 case 'whtbal':if(cam.media||n){say('Works while you shoot');break}if(cam.ia){say('Press i.AUTO for the Manual mode first');break}cam.adj=adj=='wb'?'':'wb';break;
 case 'wb':cam.wb=+v;cam.wbm=v=='0'?'':WBN[v];cam.adj='';if(v=='1')say('On the camera, hold the icon for more than 1 second with a white sheet in the picture');break;
 case 'adjup':case 'adjdown':{const d=c=='adjup'?1:-1;if(cam.media){say('Changes the volume of the speaker and the headphones');break}if(adj=='wb')cam.wb=Math.max(0,Math.min(4,cam.wb+d));else if(adj=='ae'){cam.ae=Math.round(Math.max(-2,Math.min(2,cam.ae+d*.5))*10)/10;say('The manual gives the range, -2.0 to +2.0, but not the steps. This copy uses 0.5')}else if(adj)say('Up raises the value and down lowers it. The manual does not list the values, so the example of page 30 stays');else say('Changes the volume of the headphones');break}
 case 'set':if(adj=='wb'){act('wb:'+cam.wb);return}if(adj){cam.adj='';say('Confirmed')}else say('Nothing to confirm. Press AE±, SHUTTER, IRIS or WHT BAL first');break;
 }
 draw();if(cam.rec&&!tick)tick=setInterval(()=>{if(!cam.rec){clearInterval(tick);tick=0;return}cam.t=(now()-cam.t0)/1000;draw()},500)}
let tick=0;
/* open a setting straight away: go to a mode that shows it and walk down its path */
function go(path){sayT='';const it=ALL[path];clear();cam.on=true;cam.rec=false;digest=false;if(!it){draw();return}
 if(!it.m.includes(mode())){const c=it.m[0];cam.media=c=='p'||c=='q';cam.still=c=='s'||c=='q';pb.view='index'}
 if(it.man)cam.ia=false;if(it.face)setV(RS+'TOUCH PRIORITY AE/AF','FACE TRACKING');root();
 if(it.path=='SILENT')nav.push({k:'choice',title:'SILENT MODE',it,page:0});else if(it.path=='INFO.')nav.push(cam.media?{k:'finfo',it}:cam.still?{k:'batt',it}:{k:'max',it});
 else if(it.up){openMenu(it.up.path);const l=kids(it.up);top().page=Math.floor(Math.max(0,l.indexOf(it))/(it.up.look=='tiles'?6:4));if(it.opts)nav.push({k:'choice',title:it.n,it,page:0});else{top().help=it.what;top().it2=it;tipFor=it}}else openMenu(it.path);
 draw();if(tipFor){$('tip').innerHTML=`<b>${tipFor.n}</b><p>${tipFor.what}</p>${tipFor.w?`<p><mark>${tipFor.w}</mark></p>`:''}<p>Tap ${tipFor.n} on the screen. Manual ${pages(tipFor.p)}</p>`;tipFor=null}}
let tipFor=null;
const tap=(x,y)=>{for(let i=hits.length;i--;){const [a,b,w,h,c]=hits[i];if(x>=a&&x<=a+w&&y>=b&&y<=b+h){act(c);return true}}
 if(cam.on&&!cam.media&&!nav.length&&cam.af){const t=V(RS+'TOUCH PRIORITY AE/AF');if(t=='AREA SELECT'){cam.area=cam.area?null:[x,y];sayT='';draw()}}return false};
document.addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(b)act(b.dataset.a)});
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();tap((e.clientX-r.left)/r.width*800,(e.clientY-r.top)/r.height*450)});
cv.addEventListener('keydown',e=>{const a={Escape:nav.length>1?'back':'x',m:'menu',M:'menu'}[e.key];if(a){e.preventDefault();act(a)}});
addEventListener('message',e=>{if(e.source!==parent)return;const q=e.data?.guide;if(!q)return;if(q.act)act(q.act);if(q.go!=null)go(q.go)});
addEventListener('resize',()=>draw());document.fonts?.load?.('600 24px "Barlow Semi Condensed"').then(()=>draw());
draw();window.__sim={act,go,cam,ALL,view,tap,hits,get nav(){return nav}};
}
