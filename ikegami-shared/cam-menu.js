/* Working copy of the viewfinder menu for the cameras made by build-older-cams.js. Only screens pictured in the manual are drawn.
   Reads CAM_MENUS, CAM_CFG and CAM_MENU_URL from the guide's menus.js. */
{
const PIC={'VF DISPLAY':'sub','LENS SELECT':'lens','PRESET FILE LOAD':'preset','MEMORY CARD':'card'},C=CAM_CFG,P0=C.page,G=CAM_MENUS[0].groups,line=(i,t,v='')=>`<button tabindex="-1" data-i="${i}"><span class="c"></span>${t}<span class="v">${v}</span></button>`;
/* line for line as in the manual's pictures */
const SUB=['DISPLAY MODE|2','MARKER/CHAR LVL|100','FRAME MARKER|OFF','VF ASPECT|16:9','SIDE MASK|OFF',' CONTRAST|50',' BRIGHT|60','SAFETY AREA|ACTION','SAFETY MARKER|ON-16:9','CENTER MARKER|ON','FOCUS INDICATE|OFF','ZOOM INDICATE|OFF','AUTO VF ASPECT|OFF','ZEBRA INDICATOR|'].map(s=>s.split('|'));
const find1=names=>names.map(n=>{for(const w of [n,n.replace('COLOR ','')])for(let i=0;i<CAM_MENUS.length;i++){const j=CAM_MENUS[i].groups.findIndex(g=>g.n==w);if(j>=0)return {n,to:PIC[n]?'screen:'+PIC[n]:`list:${i}-${j}`,at:i+'-'+j,g:CAM_MENUS[i].groups[j]}}});
const PG=C.pages,LAST='list:'+(C.n-1);
const TOP=find1(C.top),SIMPLE=find1(C.simple||C.top),TOP3=find1(C.top3);
const main=(t,page,L,nav)=>({page,rows:L.map(x=>({say:x.g.what,to:x.to})),say:C.setSay||'Press SET to open it.',
 html:()=>`<p class="t">*** ${t} ***</p>${nav?'<p class="ar" style="top:14%">▲</p><p class="ar" style="top:90%">▼</p>':''}<div class="r">${L.map((x,i)=>line(i,x.n)).join('')}</div>`,...nav});
/* a submenu picture: return arrow, title, lines, card mark, message at the bottom */
const back=`<div class="b"><button tabindex="-1" data-i="0" aria-label="Go back">⮬</button></div>`;
const shot=(t,page,up,rows,o={})=>({page,first:o.first??1,say:o.say||'',rows:[{say:'Press SET here to go back.',to:up},...rows.map(r=>({say:r[2],to:r[3]}))],
 html:()=>`${back}<p class="t">${t}</p>${o.card?'<i class="ic" title="Memory card recognised"></i>':''}<div class="r">${rows.map((r,i)=>line(i+1,r[0],r[1])).join('')}</div>${o.foot?`<p class="f" style="top:82%">${o.foot}</p>`:''}`});
const find=n=>G[0].items.find(x=>x[0].trim()==n),L=n=>'list:'+find1([n])[0].at,WHAT={'ALL DATA':'All settings.','SNAP SHOT':'Function settings, scene files and reference files.','SCENE':'Scene files.','REFERENCE':'Reference files from the automatic white and black balance.','LENS':'Lens files.','MENU DATA':'Menu settings.'};
const EX=' The names and values are the example in the manual.';
TreeMenu({root:CAM_MENUS.map(p=>({n:p.n,k:p.groups.map(g=>({...g,k:g.items})),p:p.p||p.groups[0].p,what:p.eng?'The manual lists these pages separately and does not say where they come in the menu. They are hidden until you turn on ENGINEER MENU.':''})),listName:'All menu pages',depth:2,url:CAM_MENU_URL,offset:C.offset??16,start:'main',
 listSay:'The manual lists these items in a table. It does not show this screen, so there is no picture of it here.',screenOf:p=>({'0':'main','2':'main3','0-0':'sub',[L('LENS SELECT').slice(5)]:'lens',[L('MEMORY CARD').slice(5)]:'card',[L('PRESET FILE LOAD').slice(5)]:'preset'})[p],
 acts:{main:'screen:main',simple:'screen:simple'},
 keys:C.keys||[['simple','VF CHAR + press SET'],['main','VF CHAR + hold SET'],['up','Rotary: up'],['down','Rotary: down'],['set','Press SET'],['char','Press VF CHAR'],['list','All settings as a list']],
 offSay:C.offSay||'The menu is closed. Hold VF CHAR and press SET for the simple menu, or hold SET down for the main menu.',
 screens:{simple:main('MENU',P0+1,SIMPLE),main:main(`MENU (1/${C.n})`,P0+1,TOP,{up:C.n==3?'screen:main3':LAST,down:'list:1'}),main3:main(`MENU (3/${C.n})`,PG.m3,TOP3,{up:'list:1',down:C.n==3?'screen:main':LAST}),
  card:shot('MEMORY CARD',PG.card,'list:1',[['SAVE FILE','','Saves camera settings on the card. Check first that the card is not write protected.','screen:save'],['LOAD FILE','','Reads camera settings from the card.','screen:load']],{card:1}),
  save:shot('SAVE FILE',PG.card,'screen:card',Object.keys(WHAT).map(n=>[n,'',WHAT[n]+' Press SET, then enter a name of eight characters.',n=='ALL DATA'?'screen:save2':L('MEMORY CARD')]),{card:1}),
  save2:shot('SAVE FILE',PG.card,'screen:save',Object.keys(WHAT).map((n,i)=>[n,i?'':'ABCDEFGH.CDF',i?WHAT[n]:'With the name set, press SET to start. Turn the rotary switch to cancel. Do not take the card out while the camera shows SAVING FILE.',L('MEMORY CARD')]),{card:1,foot:'PUSH SET→START',say:EX}),
  load:shot('LOAD FILE',PG.load,'screen:card',Object.keys(WHAT).map(n=>[n,/SCENE|LENS|MENU/.test(n)?'ALL':'',WHAT[n]+(/SCENE|LENS/.test(n)?' All of them, or one from NO.1 to NO.8.':n=='MENU DATA'?' ALL or VF.':'')+' Press SET, then choose a file on the card.',L('MEMORY CARD')]),{card:1,first:3}),
  lens:shot('LENS SELECT',PG.lens,'screen:main3',[['NUMBER','NO.1'],['NAME   (','       )'],['(AB40X10 ABCD','       )'],['EXTENDER','OFF'],['AUTO SEL','OFF'],['FILE SET','OFF'],['LENS TYPE','***'],['AUTO X0.8 CONV','OFF'],...(C.x08?[['X0.8 CONV CONT','OFF']]:[]),['LENS SERIAL I/F','OFF']].map(([n,v],i)=>[n,v,i==5?'Makes a lens file. MANUAL stores the settings as they are; AUTO starts an automatic setup.':i==2?'Lens model name, read from the lens.':'Press SET to read about this setting.',L('LENS SELECT')]),{first:6,say:EX}),
  preset:shot('PRESET FILE LOAD',PG.pre,'screen:main3',[['FILE SELECT','ENGINEER','ENGINEER goes back to the state saved by your engineer, FACTORY to the factory state.',L('PRESET FILE LOAD')],['LOAD START','READY','START loads the file, CANCEL stops. The camera restarts by itself afterwards.',L('PRESET FILE LOAD')]]),
  sub:{page:P0+1,first:1,rows:[{say:'Press SET here to return to the main menu.',to:'screen:main'},...SUB.map(([n])=>{const x=find(n.trim());return {say:x?x[3]:C.extra?.[n.trim()]||'Opens the zebra settings.',to:'list:0-0'}})],
   say:'The values are the ones in the manual\'s picture. Press SET to read the options.',
   view:(c,v)=>c>10?4:c<5?0:v,
   html:(c,v)=>`${back}<p class="t">VF DISPLAY</p><div class="r">${SUB.slice(v,v+10).map(([n,x],i)=>line(i+v+1,n,x)).join('')}</div><div class="g" title="Scroll guide">${Array.from({length:10},(_,i)=>`<i class="${(v?i>1:i<8)?'f1':''}"></i>`).join('')}</div>`}}});
document.getElementById('vf').classList.add('s');
}
