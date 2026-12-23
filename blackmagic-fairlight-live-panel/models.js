/* Fairlight Live Audio Panel 10, 20, 40. Sizes in mm.
   Lower deck: x from the left side, d from the front edge along the plate. Upper deck: same x, v from the top edge along the face.
   Lower deck measured in the top view on p. 4 of the Quick Start Guide, upper deck and widths in Blackmagic's size pictures. Texts: Quick Start Guide, September 2026. */
const FP_DOC='https://documents.blackmagicdesign.com/UserManuals/FairlightLiveAudioPanel_GettingStarted.pdf',FP_LIVE='https://documents.blackmagicdesign.com/UserManuals/FairlightLiveManual.pdf';
const FP=(()=>{
 const f=.3776,D=y=>(907-y)*f,P=15.45,R={rotary:114,snap:197,afl:237.5,spill:278,flip:359.5,lay1:400,lay2:441,lay3:482,lay4:522.5,lay5:563.5,lay6:604.5,alt:645.5};
 /* fader: value in dB, place from the top (0) to the bottom (1) */
 const SC=[[10,0],[5,.132],[0,.266],[-5,.398],[-10,.532],[-15,.598],[-20,.664],[-30,.732],[-40,.798],[-50,.866],[-70,.932],[-100,1]],posOf=db=>{for(let i=1;i<SC.length;i++)if(db>=SC[i][0]){const [a,p]=SC[i-1],[b,q]=SC[i];return p+(q-p)*(a-db)/(a-b)}return 1},FY=[D(370),-(635-370)*f];
 /* [id, print, name, group, what, page, {hold,dbl,alt,st: stays on, c: light color the guide names, pg: page on the screen}] */
 const DEF=[
 ['rotary','ROTARY','Rotary','mod','Changes what the encoders of the channels do. Pick the function on the touchscreen.',5,{pg:'rotary',mod:1}],
 ['snap','SNAP\nISO','Snap ISO','mod','With SEL: keeps that channel out of snapshot recalls. Its ISO sign on the screen turns blue.',5,{mod:1}],
 ['afl','AFL','AFL','mod','With SEL: puts that channel in after-fader solo, when the show is set to PFL + AFL.',5,{mod:1}],
 ['spill','SPILL','Spill','mod','With SEL on a bus or VCA master: spreads its member channels over the faders beside it.',5,{mod:1,no:'Not working yet, says the guide.'}],
 ['flip','FADER\nFLIP','Fader flip','mod','The faders then set the level to an aux, matrix or Mix Minus, and the encoders pan that send. Pick the bus on the touchscreen.',5,{pg:'flip'}],
 ...[1,2,3,4,5,6].map(n=>['lay'+n,'LAYER '+n,'Layer '+n,'lay',`Puts channel layer ${n} on the faders.`,6,{alt:`Layer ${n+6}. The key turns blue.`}]),
 ['alt','ALT','ALT','mod','Hold it with another control for its second function, such as layers 7 to 12.',4,{mod:1}],
 ['sel','SEL','SEL keys','strip','Select the channel or bus of this strip. Press again to deselect.',5,{st:1}],
 ['solo','SOLO','Solo keys','strip','Listen to this channel alone.',5,{st:1,c:'green'}],
 ['mute','MUTE','Mute keys','strip','Take this channel out of the mix.',5,{st:1,c:'red'}],
 ['csolo','SOLO','Solo clear','cr','Switches off all solos, and on again. It is green and flashes while a channel is on solo.',10,{hold:'Turn the control room encoder to set the solo speaker level. The encoder turns green.',c:'green'}],
 ['listen','LISTEN','Listen','cr','Turns Listen on or off: you hear an aux bus on which the crew talks to you.',10,{st:1,hold:'Sets its level with the control room encoder.'}],
 ['mon1','MON 1','Monitor 1','st','The controls now work on monitor circuit 1.',10,{one:'mon'}],
 ['phones','PHONES','Phones','st','Hold it to set the headphones.',10,{hold:'Turn the studio encoder to set the headphone level.',only:1}],
 ['prefs','PREFS','Prefs','cr','Opens the monitor preferences on the screen: speaker set, format and speakers to mute.',10,{no:'Not working yet, says the guide.'}],
 ['csrc','SRC','Control room source','cr','Opens the list of sources for the control room. Tap one on the screen.',10,{pg:'csrc'}],
 ['mon2','MON 2','Monitor 2','st','The controls now work on monitor circuit 2.',10,{one:'mon'}],
 ['ssrc','SRC','Monitoring source','st','Opens the list of sources for the monitor. Tap one on the screen.',10,{pg:'ssrc'}],
 ['dim','DIM','Dim','cr','Lowers the monitors, by 15 dB unless you change it. Goes on by itself during talkback.',10,{st:1}],
 ['cmute','MUTE','Control room mute','cr','Silences the control room speakers.',10,{st:1,c:'red'}],
 ['mon3','MON 3','Monitor 3','st','The controls now work on monitor circuit 3.',10,{one:'mon'}],
 ['smute','MUTE','Monitoring mute','st','Silences the monitor feed.',10,{st:1,c:'red'}],
 ['main','MAIN','Main','mas','Shows the main busses in the master view.',10,{st:1,bus:1}],
 ['sub','SUB','Sub','mas','Shows the sub busses in the master view.',11,{st:1,bus:1}],
 ['aux','AUX','Aux','mas','Shows the aux busses in the master view.',11,{st:1,bus:1}],
 ['vca','VCA','VCA','mas','Shows the VCAs in the master view.',11,{st:1,bus:1}],
 ['mm','MIX\nMINUS','Mix Minus','mas','Shows the Mix Minus busses in the master view.',11,{st:1,bus:1}],
 ['mtx','MATRIX','Matrix','mas','Shows the matrix busses in the master view.',11,{st:1,bus:1}],
 ['meters','METERS','Meters','mas','Shows detailed meters in the upper part of the screen, with small strips below.',11,{st:1}],
 ['vonly','VIEW\nONLY','View Only','mas','On: the six bus keys only change the screen. Off: they put the masters on faders.',11,{st:1}],
 ['esc','ESC','Esc','glo','The same as ESC on the computer. Also closes a pop-up on the panel.',11,{}],
 ['setup','SETUP','Setup','glo','Opens the setup options: Layers, and Master Section.',11,{pg:'setup'}],
 ['back','\u25c0','Back','glo','Shows the previous masters.',11,{}],
 ['fwd','\u25b6','Forward','glo','Shows the next masters.',11,{}],
 ['u1','USER 1','User 1','glo','Shows or hides the Auto Mix window on the computer.',11,{}],
 ['u2','USER 2','User 2','glo','Shows or hides the Bus Contributions window of the selected bus on the computer.',11,{}],
 ['u3','USER 3','User 3','glo','Shows or hides the AFV Settings window on the computer.',11,{}],
 ['undo','UNDO','Undo','glo','Takes back the last step.',11,{alt:'Redo.'}],
 ['tsel','TALK\nCH SEL','Talk channel select','tb','Hold it and press SEL on a channel to speak to that channel only.',12,{mod:1}],
 ['cue','CUE','Cue','tb','Sends the signal of a channel to its Mix Minus while you press it.',12,{hold:'The feed runs until you let go. The channel needs Cue on and a source Mix Minus in its input settings.',only:1}],
 ['tview','VIEW','Talkback view','tb','Shows the settings of the talkback microphone on the screen.',12,{pg:'talk'}],
 ['tall','ALL','Talk to all','tb','Talks to all four groups at once.',12,{st:1}],
 ...[1,2,3,4].map(n=>['talk'+n,'TALK '+n,'Talk '+n,'tb',`Talks to talkback group ${n}. The control room is softer while it is on.`,12,{st:1,hold:'Talk while you hold it. It stops when you let go.'}]),
 ['online','ON LINE','On Line','air','Follows timecode from outside, in step with your video system.',8,{no:'Not working yet, says the guide.'}],
 ['onair','ON AIR','On Air','air','Locks what you should not change during a live show, such as formats, channel settings and solo modes.',8,{st:1,c:'red'}],
 ['loc1','LOC 1','Locator 1','pr','Goes to locator 1.',8,{hold:'Sets locator 1 here.',dbl:'Goes to locator 1 and plays.'}],
 ['loc2','LOC 2','Locator 2','pr','Goes to locator 2.',8,{hold:'Sets locator 2 here.',dbl:'Goes to locator 2 and plays.'}],
 ['pview','VIEW','Player view','pr','Opens the player and recorder on the screen.',8,{pg:'play'}],
 ['rec','\u25cf','Record','pr','Starts and stops recording of all armed channels.',9,{}],
 ['rew','\u25c0\u25c0','Rewind','pr','Winds back.',9,{}],
 ['ff','\u25b6\u25b6','Fast forward','pr','Winds forward.',9,{}],
 ['stop','\u25a0','Stop','pr','Stops playing or recording.',9,{}],
 ['play','\u25b6','Play','pr','Plays all channels that have the player on.',9,{}],
 ['ab','A/B','Cue bank A/B','cp','Switches the eight cue keys between bank A and bank B.',9,{}],
 ['midi','MIDI','MIDI cues','cp','Lets the cue player send MIDI cues.',9,{no:'Not working yet, says the guide.'}],
 ['cview','VIEW','Cue view','cp','Shows the cue player on the screen.',9,{pg:'cuep'}],
 ['dump','DUMP','Dump cues','cp','Stops all cues at once.',9,{}],
 ...[1,2,3,4,5,6,7,8].map(n=>['c'+n,''+n,'Cue '+n,'cp',`Plays cue ${n} of the bank. The key is green while it plays.`,9,{}]),
 ['prev','PREV','Previous snapshot','sn','Picks the previous snapshot in the list.',9,{}],
 ['next','NEXT','Next snapshot','sn','Picks the next snapshot in the list.',9,{}],
 ['sview','VIEW','Snapshot view','sn','Shows the snapshots of the show on the screen.',9,{pg:'snaps'}],
 ['load','LOAD','Load snapshot','sn','Loads the snapshot marked Next. Channels with ISO on do not change.',9,{}],
 ['xfade','XFADE\nOFF','Crossfade off','sn','Stops a crossfade that is running, so the snapshot is in at once.',9,{no:'Not in version 1.1, says the guide.'}],
 ['prv','PVIEW','Preview','sn','Shows on the screen what would change.',9,{no:'Not in version 1.1, says the guide.'}],
 ['upd','UPDATE','Update snapshot','sn','Saves the present settings in a snapshot. Tap the snapshot on the screen.',9,{}],
 ['new','NEW','New snapshot','sn','The guide does not describe this key. On the screen, a soft button makes a new snapshot.',9,{und:1}],
 ['chan','CHAN','Channel','foc','Input settings of the selected channel.',7,{pg:'chan'}],
 ['eq','EQ','EQ','foc','Equalizer of the selected channel.',7,{pg:'eq'}],
 ['comp','COMP','Compressor','foc','Compressor of the selected channel.',7,{pg:'comp'}],
 ['gate','GATE\nEXP','Gate and expander','foc','Gate or expander of the selected channel.',7,{pg:'gate'}],
 ['lim','LIM','Limiter','foc','Limiter of the selected channel.',7,{pg:'lim'}],
 ['plug','PLUG','Plug-ins','foc','The four effect slots of the selected channel.',7,{pg:'plug'}],
 ['pan','PAN','Pan','foc','Pan graphs in 2D and 3D, phase and surround meters.',8,{pg:'pan'}],
 ['assign','ASSIGN','Assign','foc','The busses that get the selected channel.',8,{pg:'assign'}],
 ['home','HOME','Home','foc','Back to the meters of all channels.',8,{}]],by={};
 for(const [id,t,n,g,w,p,o] of DEF)by[id]={id,t,n,g,w,p,...o};
 const GR4=(ids,ys,up)=>ids.map((id,i)=>[id,i%4,ys[Math.floor(i/4)],up]),MK=[...GR4(['csolo','listen','mon1','phones','prefs','csrc','mon2','ssrc','dim','cmute','mon3','smute'],[197,237.5,278].map(D)),...GR4(['main','sub','aux','vca','mm','mtx','meters','vonly'],[359.5,400.5].map(D)),...GR4(['esc','setup','back','fwd','u1','u2','u3','undo'],[482,523].map(D)),...GR4(['tsel','cue','tview','tall','talk1','talk2','talk3','talk4'],[604.5,645.5].map(D)),...GR4(['loc1','loc2','pview','rec','rew','ff','stop','play'],[50.4,64.8],1),...GR4(['ab','midi','cview','dump','c1','c2','c3','c4','c5','c6','c7','c8'],[93.5,108.4,123.2],1),...GR4(['prev','next','sview','load','xfade','prv','upd','new'],[152,167],1)];
 /* key blocks of the master part: x half width is two keys; [from,to] rows, print below */
 const BLK=[[D(197),D(278),'CONTROL ROOM|MONITORING',D(311.5)],[D(359.5),D(400.5),'MASTERS',D(434)],[D(482),D(523),'GLOBALS',D(556)],[D(604.5),D(645.5),'TALKBACK',D(678.5)]],UBLK=[[50.4,64.8,'PLAYER/RECORDER',77],[93.5,123.2,'CUE PLAYER',135.6],[152,167,'SNAPSHOTS',180]];
 const FOC=['chan','eq','comp','gate','lim','plug','pan','assign','home'],LEFT=Object.keys(R),MID=LEFT.slice(4);
 const mk=(id,n,W,bays,cols,ucols,MC,kg,rear)=>{const m={id,n,W,E:bays,cols,ucols,MC,kg,rear,W2:W-45.5,K:[],B:bays.length};const add=(q,x,y,o={})=>m.K.push({...by[q],k:q,x,y,...o});
  cols.forEach(([x,full],c)=>{for(const q of full?LEFT:MID)add(q,x,D(R[q]),{col:c})});ucols.forEach((x,c)=>FOC.forEach((q,i)=>add(q,x,43.2+i*14.6,{up:1,col:c})));
  bays.forEach((e,b)=>{for(let i=0;i<10;i++)['sel','solo','mute'].forEach((q,j)=>add(q,e+25*i,D([197,237.5,278][j]),{ch:b*10+i,b}))});for(const [q,i,y,up] of MK)add(q,MC+(i-1.5)*P,y,{up,mas:1});add('online',MC-P,21,{up:1,mas:1,solo1:1});add('onair',MC+P,21,{up:1,mas:1,solo1:1});return m};
 const M={};for(const a of [
  ['fp10','Fairlight Live Audio Panel 10',454.9,[91.8],[[49.3,1]],[51.5],382.5,8.7,{f:.2275,iec:[302],dc:456,plate:[619,42.3],x:[781,909,1029,1139,1231,1323,1417,1509,1637,1741],R:305,rs:2,ts:4}],
  ['fp20','Fairlight Live Audio Panel 20',741.9,[91.8,378.4],[[49.3,1],[347.9,0]],[51.5],669.1,16,{f:.5604,o:662,iec:[120,184],plate:[280,56],x:[831,883,931,975.5,1013,1051,1089,1127,1179,1220.5],R:586,rs:3,ts:5}],
  ['fp40','Fairlight Live Audio Panel 40',1338.1,[91.8,378.4,734.8,1021.4],[[49.3,1],[347.9,0],[990.9,0],[1288.8,1]],[51.5,1286.6],669.1,33.5,{f:1.0107,o:662,iec:[65,100],plate:[153,56],x:[1052,1082,1108,1132,1154,1175,1195,1216,1245,1268],R:1180,rs:5,ts:8}]])M[a[0]]=mk(...a);
 /* pages of the touchscreen. pic: drawn after the picture in the guide; the others only list what the text names */
 const PG={'':{t:'Meters of all channels',pic:1,p:6},eq:{t:'EQ',pic:1,p:6,soft:['EQ','Band 2','Shape of band 2','Band 3','Shape of band 3','Band 4','Shape of band 4','Band 5','Shape of band 5','Next page'],enc:['Make Up Gain','Band 2 Freq','Band 2 Gain','Band 3 Freq','Band 3 Gain','Band 4 Freq','Band 4 Gain','Band 5 Freq','Band 5 Gain',''],touch:'Tap a band to switch it on or off. Drag it to change frequency and gain. Hold ALT and tap it for another shape.',x:'Hold ALT and turn a gain knob for the Q factor. There are three pages.'},
  play:{t:'Player and Recorder',pic:1,p:6,soft:['Play/Rec','Rec All','Play All'],enc:[],touch:'Has transport buttons.',x:'Rec All arms all patched inputs. Play All plays all channels from the recording.'},
  chan:{t:'Channel',p:7,soft:['Input B','Record','Player','Slate','+48v','Phase','Delay','HPF'],enc:['Mic Gain','Trim','Balance','Delay','HPF']},
  comp:{t:'Compressor',p:7,soft:['Library','Load'],enc:[],touch:'Tap a preset in the Library, then press Load.'},gate:{t:'Gate and Expander',p:7,soft:['Gate','Expander','Library'],enc:[],touch:'Tap a preset in the Library.'},lim:{t:'Limiter',p:7,soft:[],enc:['MakeUp Gain','Threshold','Attack','Hold','Release']},
  plug:{t:'Plug-ins',p:7,soft:['Enable','Add','Remove','Replace'],enc:[],touch:'Tap a plug-in to select it. Tap it twice to open its window on the computer. Tap an empty slot for the effects list.'},pan:{t:'Pan',p:8,soft:['Boom','Reset'],enc:[],x:'2D and 3D pan graphs, phase and surround meters.'},assign:{t:'Assign',p:8,soft:[],enc:[],touch:'Tap a bus to add this channel to it, or to take it off.'},
  rotary:{t:'Encoder function',p:5,soft:[],enc:[],touch:'Pick what the channel encoders do.',pick:['L/R Pan','F/B Pan','U/D Pan','Mic Gain','Trim']},flip:{t:'Fader Flip',p:5,soft:[],enc:[],touch:'Pick the bus send for the faders.',pick:['Aux','Matrix','Mix Minus']},
  cuep:{t:'Cue Player',p:9,soft:['Dump'],enc:[],touch:'Tap a cue to play it. Tap it again to start it from the beginning.'},snaps:{t:'Snapshots',p:9,soft:['List','Sequence','Update','Create New','Crossfade'],enc:[],touch:'Tap a snapshot to select it.'},csrc:{t:'Control Room Source',p:10,soft:[],enc:[],touch:'Tap a source.'},ssrc:{t:'Monitoring Source',p:10,soft:[],enc:[],touch:'Tap a source.'},
  setup:{t:'Setup Options',p:11,soft:[],enc:[],touch:'Tap Layers or Master Section.',pick:['Layers','Master Section']},laysetup:{t:'Setup Layers',p:11,soft:['Manual Mode'],enc:[],touch:'Layers 1 to 12 are on the left, all channels and busses on the right. Tap to select.',x:'Press SETUP to leave this screen, and again to leave setup.'},massetup:{t:'Master Section',p:11,soft:[],enc:[],touch:'A map of the master faders of each bay. Tap to show or hide channels.',x:'Press SETUP to leave this screen, and again to leave setup.'},
  talk:{t:'Talkback Input',p:12,soft:['Talkback Groups 1 to 4','48v'],enc:['Mic Gain','Trim','Line Out','Compressor']}};
 const G='#13966f',Y='#cf9f1d',Q='#cc3b3f',X='#0e131a',CH=[['1','Billy Lav',G,[-37],'8R',.08,'Primary',['De-Esser','Limiter'],1,'AM'],['2','MX Bgd',G,[-10.6,-12.8],'40L',-.4,'GenMX NW',['De-Esser'],2],['3','Crowd FX 1',G,[-34,-41,-34],'C',0,'GenFX G1',[],0],['4','Field',G,[-11.2],'8R',.08,'GenFX G1',['Limiter'],0,'',1],['5','Ref P-Up1',G,[-21.6,-26,-21.6],'100R',1,'GenFX G2',[],0,'ISO'],['6','Ref P-Up2',G,[-23.2,-15.3,-36,-99,-50,-46],'6L',-.06,'GenFX G2',[],1],['7','Bob Lav',Y,[-99],'28R',.28,'Commentary',['De-Esser','Limiter'],1,'AM'],['8','Zadie Lav',Y,[-28.6],'25R',.25,'Commentary',['De-Esser'],0,'AM'],['M1','5.1 Mix',Q,[-14.6,-12.6,-7.8,-39,-43,-46],'',0,'',['Limiter'],0],['M2','Stereo Mix',Q,[-13.3,-13],'',0,'',['Limiter'],0]],NCH={1:['M'],2:['L','R'],3:['L','R','C'],6:['L','R','C','B','Ls','Rs']};
 /* one touchscreen, 1250 x 704 units */
 const lcd=(g,st,b,m)=>{const F='"Barlow Semi Condensed",sans-serif',tx=(s,x,y,h,c='#dfe6ee',al='center',w=500)=>{g.font=`${w} ${h}px ${F}`;g.textAlign=al;g.textBaseline='middle';g.fillStyle=c;g.fillText(s,x,y)},bx=(x,y,w,h,c,r=0)=>{g.fillStyle=c;if(!r)return g.fillRect(x,y,w,h);g.beginPath();g.moveTo(x+r,y);g.arcTo(x+w,y,x+w,y+h,r);g.arcTo(x+w,y+h,x,y+h,r);g.arcTo(x,y+h,x,y,r);g.arcTo(x,y,x+w,y,r);g.fill()},arc=(x,y,r,a,z,c,w)=>{g.strokeStyle=c;g.lineWidth=w;g.beginPath();g.arc(x,y,r,a,z);g.stroke()};
  bx(0,0,1250,704,'#05080c');const pg=st.page||'',lay=st.lay||1,first=lay==1&&!b,split=!!pg,act=st.act??1;
  const meter=(x,y0,y1,lv,small)=>{const T=small?[[0,0],[-5,.13],[-10,.254],[-15,.385],[-20,.487],[-30,.685],[-40,.85],[-50,.92],[-60,1]]:[[0,0],[-5,.125],[-10,.25],[-15,.373],[-20,.498],[-30,.698],[-40,.848],[-50,.92],[-60,1]],at=d=>{for(let i=1;i<T.length;i++)if(d>=T[i][0]){const [a,p]=T[i-1],[c,q]=T[i];return y0+(y1-y0)*(p+(q-p)*(a-d)/(a-c))}return y1},n=lv.length,w=n==1?16:n==2?16:n==3?11.5:8.6,gp=n==6?2:n==3?5.6:5.4,x0=x-(n*w+(n-1)*gp)/2;
   for(const [d] of T.slice(0,-1)){tx(d,x0-4,at(d),small?8.5:9.5,'#a9b7c6','right');}
   lv.forEach((v,i)=>{const X=x0+i*(w+gp);bx(X,y0-6,w,at(-9)-y0+6,'#2c1a22');bx(X,at(-9),w,at(-20)-at(-9),'#2a2b26');bx(X,at(-20),w,y1-at(-20),'#0f2a26');if(v!=null&&v>-60){const t=at(v);bx(X,Math.max(t,at(-20)),w,y1-Math.max(t,at(-20)),'#0f9310');if(v>-20)bx(X,Math.max(t,at(-9)),w,at(-20)-Math.max(t,at(-9)),'#d3c541');if(v>-9)bx(X,t,w,at(-9)-t,'#e8221c')}g.fillStyle='#0004';for(let y=y1;y>y0;y-=3)g.fillRect(X,y,w,.8);if(NCH[n])tx(NCH[n][i],X+w/2,y1+8,8.5,'#a9b7c6')})};
  const knob=(x,y,r,v,s,a,z,nm,h=13)=>{arc(x,y,r,0,7,'#0c1218',r*.2);if(v!=null){const t=-Math.PI/2+v*2.3;arc(x,y,r,t-.13,t+.13,'#28d3e6',r*.26)}if(nm)tx(nm,x,y-r-13,11.5,'#c5d0db');if(s)tx(s,x,y+1,h,'#f2f6fa','center',600);if(a)tx(a,x-r*.95,y+r+4,8.5,'#a9b7c6');if(z)tx(z,x+r*.95,y+r+4,8.5,'#a9b7c6')};
  for(let i=0;i<10;i++){const x=i*125,c=first?CH[i]:null,ch=b*10+i,sel=st.sel?.[ch],num=c?c[0]:lay==1?''+(ch+1):'',lv=c?c[3]:[null],y0=split?478:4,mas=c&&c[0][0]=='M',col=c?c[2]:'#4b5a68',iso=st.iso?.[ch]??(c&&c[9]=='ISO'),so=st.solo?.[ch],mu=st.mute?.[ch],af=st.afl?.[ch];
   bx(x+3,y0,119,700-y0,mas?'#16202c':sel?'#3a4a5e':'#203040',4);bx(x+3,y0,119,4.5,col);bx(x+3,y0+4.5,119,split?20:26,'#121b26');tx(num,x+62,y0+(split?15:18),split?15:16,'#eef3f8','center',600);bx(x+3,split?674:660,119,38,'#121b26');tx(c?c[1]:'',x+62,split?686:687,14,'#f2f6fa','center',600);bx(x+3,698,119,3.5,col);
   const btn=(s,X,Y,w,h,on,f=9.5)=>{bx(X,Y,w,h,on||'#141d27',2);tx(s,X+w/2,Y+h/2+.5,f,on?'#0c1115':'#5d6b79','center',600)},BT=[['AFV'],[so?'PFL':'AFL',so?'#22c4dc':af?'#22c4dc':''],[c&&c[10]?'V1':'VCA',c&&c[10]?'#12a47a':''],['A']];
   if(split){meter(x+50,514,660,lv,1);BT.forEach(([s,o],j)=>btn(s,x+77,508+j*16,30,14,o));if(mas){tx('Loudness',x+92,600,9.5,'#7d8b99')}else{bx(x+74,583,37,74,'#141d27',3);tx('Left/Right',x+92,590,8,'#a9b7c6');const v=c?st.pan?.[ch]??c[5]:null;arc(x+92,610,12,0,7,'#0a0f14',3);if(v!=null){const t=-Math.PI/2+v*2.3;arc(x+92,610,12,t-.15,t+.15,'#28d3e6',3.4)}tx(c?FP.panT(v):'',x+92,632,10.5,'#eef3f8')}}
   else{meter(x+48,51,366,lv);g.fillStyle='#121b26';for(let j=0;j<4;j++)g.fillRect(x+79+j*6,51,3.4,178);tx('ECLA',x+90,237,9.5,mas?'#3d4a57':'#a9b7c6');BT.forEach(([s,o],j)=>btn(s,x+76,283+j*22,30,17,o,10.5));
    bx(x+3,386,119,40,'#17212c');[0,1,2,3].forEach(j=>{const f=c&&c[7][j];btn(f||'FX'+(j+1),x+8+(j%2)*57,391+(j>>1)*17,51,13,f?'#d79c10':'',9.5)});
    bx(x+13,432,98,35,X);if(c){g.strokeStyle='#17868f';g.lineWidth=2.6;g.beginPath();if(c[8]==1){g.moveTo(x+13,452);g.lineTo(x+45,452);g.quadraticCurveTo(x+58,451,x+68,447);g.lineTo(x+111,447)}else if(c[8]==2){g.moveTo(x+13,448);g.lineTo(x+55,449);g.quadraticCurveTo(x+74,436,x+88,449);g.lineTo(x+111,450)}else{g.moveTo(x+13,450);g.lineTo(x+111,450)}g.stroke()}
    if(!mas){bx(x+13,472,98,70,X);g.strokeStyle='#3b4753';g.lineWidth=1;g.strokeRect(x+50,490,25,26);g.beginPath();g.moveTo(x+13,503);g.lineTo(x+111,503);g.moveTo(x+62,474);g.lineTo(x+62,533);g.moveTo(x+18,538);g.lineTo(x+106,538);g.stroke();const v=c?st.pan?.[ch]??c[5]:null;if(v!=null)bx(x+60+v*45,474.5,4.5,4,'#2b9fe8')}else{bx(x+3,512,119,34,'#1b2733');tx('Short',x+32,521,10,'#c5d0db');tx('Integrated',x+91,521,10,'#c5d0db');tx(c[0]=='M1'?'6.5':'2.8',x+32,536,12,'#3d93dc','center',600);tx(c[0]=='M1'?'8.6':'4.9',x+91,536,12,'#3d93dc','center',600)}
    bx(x+3,547,119,32,'#17212c');if(mas)btn('ISO',x+30,556,64,15,iso?'#1487e6':'');else['ISO','TLK','AM'].forEach((s,j)=>btn(s,x+10+j*37.5,556,30,15,s=='ISO'&&iso?'#1487e6':s=='AM'&&c&&c[9]=='AM'?'#f2682c':'',10.5));
    if(mas){if(c[0]=='M1'){for(const r of [30,22,14,6])arc(x+62,622,r,0,7,'#43505e',1);bx(x+59,619,6,6,'#2b86d6',3)}else{for(const r of [39,27,14])arc(x+62,643,r,Math.PI,0,'#43505e',1);arc(x+62,643,39,-1.95,-1.2,'#a84bd6',2.4)}}else{const v=c?st.pan?.[ch]??c[5]:null;knob(x+62,623,23,v,c?FP.panT(v):'','L','R','Left/Right',14);tx(c?c[6]:'',x+62,668,10.5,'#a9b7c6')}
   }}
  if(!split)return;const p=PG[pg]||{t:''},c0=first&&CH[act%10]&&act<10?CH[act]:null,nm=c0?`${c0[0]} - ${c0[1]}`:'';bx(0,0,1250,474,'#0c131b');
  const soft=(i,s,on,ic)=>{bx(5+i*124.4,5,119,26,'#1c2734',4);if(ic){g.strokeStyle='#cdd7e1';g.lineWidth=1.6;const X=65+i*124.4,Y=18;g.beginPath();if(ic=='b'){g.moveTo(X-13,Y);g.lineTo(X+13,Y);g.stroke();bx(X-3.5,Y-3.5,7,7,'#0c131b',3.5);arc(X,Y,3.4,0,7,'#cdd7e1',1.6);return}if(ic=='>'){g.moveTo(X-3,Y-5);g.lineTo(X+3,Y);g.lineTo(X-3,Y+5)}else{const q=ic=='l'?1:-1;g.moveTo(X+q*14,Y);g.lineTo(X,Y);g.lineTo(X-q*7,Y-5.5);g.lineTo(X-q*14,Y-5.5);g.moveTo(X,Y);g.lineTo(X-q*7,Y+5.5);g.lineTo(X-q*14,Y+5.5)}g.stroke();return}if(on!=null){bx(17+i*124.4,12,20,12,'#0c131b',6);bx((on?24:18)+i*124.4,12.5,11,11,on?'#25c6da':'#5d6b79',5.5)}tx(s,(on!=null?46:65)+i*124.4,18.5,13.5,'#e6edf4',on!=null?'left':'center')},sw=i=>!(st.off||{})[pg+i];
  if(pg=='eq'){['EQ','Band 2','l','Band 3','b','Band 4','b','Band 5','h','>'].forEach((s,i)=>s.length<2?soft(i,'',null,s):soft(i,s,sw(i)));tx(nm,625,49,15,'#eef3f8','center',500);bx(40,66,1178,278,'#121a23');g.strokeStyle='#212d39';g.lineWidth=1;g.beginPath();for(let i=1;i<10;i++){g.moveTo(40+i*118.4,66);g.lineTo(40+i*118.4,344)}for(let i=0;i<=8;i++){g.moveTo(40,66+i*34.7);g.lineTo(1218,66+i*34.7)}g.stroke();['+20','+10','0','-10','-20'].forEach((s,i)=>tx(s,35,68+i*69,8.5,'#8fa0b0','right'));['31','62','125','250','500','1K','2K','4K','8K','16K'].forEach((s,i)=>tx(s,113+i*118.6,356,8.5,'#8fa0b0'));bx(40,204,1178,2,'#6b7681');
   const on2=act==1&&first,V=on2?[[0,'+0.0','-20','+20','Make Up Gain'],[.42,'257','30','400','Freq'],[.14,'+3.8','-20','+20','Gain'],[.98,'1.5K','100','8K','Freq'],[.32,'+7.0','-20','+20','Gain'],[-.62,'868','450','8k','Freq'],[.14,'+3.8','-20','+20','Gain'],[.75,'16.1K','1k4','22k','Freq'],[0,'-0.3','-20','+20','Gain']]:['Make Up Gain','Freq','Gain','Freq','Gain','Freq','Gain','Freq','Gain'].map(s=>[null,'','','',s]);
   if(on2){g.strokeStyle='#1f9aa6';g.lineWidth=2.2;g.beginPath();g.moveTo(40,179);g.lineTo(380,179);g.bezierCurveTo(500,187,540,190,600,176);g.bezierCurveTo(690,155,720,136,772,136);g.bezierCurveTo(820,150,850,195,960,199);g.quadraticCurveTo(1080,205,1218,205);g.stroke();for(const [n,X,Y,s,o] of [[1,252,205,'F: 70  G: 0.0',1],[2,473,179,'F: 257  G: 3.8'],[4,681,179,'F: 868  G: 3.8'],[3,775,157,'F: 1.5K  G: 7.0'],[5,1180,209,'F: 16.1K  G: -0.3'],[6,1206,205,'F: 22.0K  G: 0.0',1]]){bx(X-11,Y-11,22,22,o?'#c3cfec':'#0c131b',11);if(!o)arc(X,Y,10.5,0,7,'#1fb6c4',2.2);tx(n,X,Y+1,13,o?'#18222d':'#eef3f8','center',700)}}
   V.forEach(([v,s,a,z,n],i)=>knob(66+i*124.4,427,23,v,s,a,z,n,14))}
  else if(pg=='play'){['Play/Rec','Rec All','Play All'].forEach((s,i)=>soft(i,s,i?st.off?.['play'+i]?true:null:sw(0)));tx(p.t,625,49,15,'#eef3f8');bx(13,62,1224,366,'#17232f',4);bx(13,62,1224,28,'#14283c');bx(342,194,567,55,'#28323f',5);bx(342,260,567,54,'#28323f',5);tx('01:00:00:00',397,222,13,'#8b98a5');tx('01:03:23:03',853,222,13,'#8b98a5');bx(453,218,344,6,'#131c26',3);bx(453,218,62,6,'#25c6da',3);bx(512,203,9,14,'#5b6a77',2);[['\u25c0\u25c0','rew'],['\u25b6\u25b6','ff'],['\u25a0','stop'],['\u25b6','play'],['\u25cf','rec'],['\u21bb','']].forEach(([s,k],i)=>{const o=st.tr==k&&k;bx(362+i*49.6,270,33,33,o?'#0e151c':'#46535f',4);tx(s,378.5+i*49.6,287,s.length>1?10:15,o?'#25c6da':'#dde4ea')});bx(686,271,202,32,'#0e151c',3);tx(st.tr0?'01:00:37:15':'01:00:37:15',787,288,20,'#f2f6fa','center',600)}
  else{tx(p.t+(/^(chan|comp|gate|lim|plug|pan|assign)$/.test(pg)&&nm?': '+nm:''),625,30,19,'#eef3f8','center',600);bx(60,56,1130,392,'#121a23',6);tx('The guide has no picture of this screen. Its text names:',625,84,15,'#ffd479');let y=122;const row=(a,s)=>{if(!s)return;tx(a,240,y,17,'#8fa7bb','right',600);const w=s.split(' ');let l='';g.font=`500 18px ${F}`;for(const q of w){if(g.measureText(l+' '+q).width>880&&l){tx(l,262,y,18,'#eef3f8','left');y+=26;l=q}else l=l?l+' '+q:q}tx(l,262,y,18,'#eef3f8','left');y+=40};row('Soft buttons',(p.soft||[]).map(s=>s+(st.off?.[pg+s]?' (on)':'')).join(',  '));row('Knobs',(p.enc||[]).filter(Boolean).join(',  '));row('Choices',(p.pick||[]).join(',  '));row('Touch',p.touch);row('Also',p.x);if(st.pick?.[pg])row('You picked',st.pick[pg])}
 };
 const lit=(st,q)=>{const k=q.k;if(q.ch!=null)return st[k]?.[q.ch]?q.c||'white':'';if(/^lay\d/.test(k)){const n=+k[3];return st.lay==n?'white':st.lay==n+6?'blue':''}if(k=='csolo')return st.solo?.some(x=>x)||st.keys?.csolo?'green':'';if(k=='home')return'';if(q.g=='foc'||q.pg)return st.page==q.pg||(k=='setup'&&/setup/.test(st.page))?'white':'';const v=st.keys?.[k];return v===true?q.c||'white':v||''};
 return{M,by,D,SC,posOf,FY,PG,CH,lcd,lit,BLK,UBLK,P,UH:217,panT:v=>v==null?'':Math.round(v*100)==0?'C':Math.abs(Math.round(v*100))+(v>0?'R':'L')}})();
