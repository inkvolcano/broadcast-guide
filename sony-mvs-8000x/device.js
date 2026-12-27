/* Sony MVS-8000X and MVS-7000X with the ICP-X7000 control panel. Source: MVS-8000X/7000X System User's Guide, software 12.50, Sony 2015. Printed page = PDF page. */
{
/* Small parts, in millimetres. Shared with the HDCU2000 guide. */
const RackParts=(k,q)=>{
 const T=k.T,NI=k.mat('#9a9e9c',{metalness:.75,roughness:.34}),GOLD=k.mat('#d9b45a',{metalness:.8,roughness:.3}),IV='#e8ecec',G=()=>new T.Group;
 const at=(f,o,x,y,z=0)=>k.put(f,o,x*q,y*q,z*q),bx=(w,h,d,m)=>k.box(w*q,h*q,d*q,m),rb=(w,h,d,r,m,b=.01)=>k.rbox(w*q,h*q,d*q,r*q,m,b),cy=(r,h,m,o={})=>k.cyl(r*q,h*q,m,{...o,...(o.top?{top:o.top*q}:{})}),ring=(a,b,h,m)=>k.ring(a*q,b*q,h*q,m),pl=(pts,d,m,b=.01)=>k.plate(pts.map(p=>[p[0]*q,p[1]*q]),d*q,m,b),tx=(s,h=2,o={})=>k.text(s,{h:h*q,...o});
 const screw=(r=3,m='#8d9496',h=1.2)=>{const g=G();g.add(cy(r,h,m,{top:r*.86}));at(g,bx(r*1.15,r*.3,.25,'#050607'),0,0,h);at(g,bx(r*.3,r*1.15,.25,'#050607'),0,0,h);return g};
 const bnc=()=>{const g=G();g.add(pl([[-5.6,0],[-4.6,-3.4],[-3.2,-4.8],[3.2,-4.8],[4.6,-3.4],[5.6,0],[4.6,3.4],[3.2,4.8],[-3.2,4.8],[-4.6,3.4]],2,NI));at(g,k.tube(4.8*q,4.8*q,3.55*q,10.4*q,NI),0,0,1.8);at(g,cy(3.55,.4,'#e6e2d6'),0,0,3);at(g,cy(1.1,6.5,GOLD),0,0,3);at(g,cy(.5,.1,'#0b0c0d'),0,0,9.5);for(const s of [-1,1]){const p=cy(.95,1.3,NI);p.rotation.y=s*Math.PI/2;at(g,p,s*4.6,0,9.8)}return g};
 const rj=(w,h)=>{const g=G();at(g,k.frame(w*q,h*q,4*q,1.4*q,.5*q,NI),0,0);at(g,bx(w-2.6,h-2.6,.4,'#050506'),0,0,.1);const u=Math.min(w,16);for(let i=0;i<8;i++)at(g,bx(.55,3,.5,GOLD),-3.6+i*1.03,h*.18,.4);at(g,bx(u*.42,h*.3,.5,'#171a1c'),0,-h*.24,.4);for(const x of [-1,1])at(g,bx(3.2,2,3.4,'#7d8a80'),x*(u*.35),-h*.32,.3);return g};
 /* female D-sub, long row of n contacts at the top; j = distance of the jack posts from the middle */
 const ds=(w,h,n,j)=>{const g=G(),rr=(p,r)=>{const sh=new T.Shape,N=p.length;p.forEach((c,i)=>{const a=p[(i+N-1)%N],b=p[(i+1)%N],L=(u,v)=>Math.hypot(u[0]-v[0],u[1]-v[1]),m=(u,t)=>[c[0]+(u[0]-c[0])*t,c[1]+(u[1]-c[1])*t],s0=m(a,r/L(a,c)),s1=m(b,r/L(b,c));i?sh.lineTo(s0[0]*q,s0[1]*q):sh.moveTo(s0[0]*q,s0[1]*q);sh.quadraticCurveTo(c[0]*q,c[1]*q,s1[0]*q,s1[1]*q)});sh.closePath();return sh};
  g.add(k.ext(rr([[-w/2,h/2],[w/2,h/2],[w/2-2.6,-h/2],[-w/2+2.6,-h/2]],2.8),1.2*q,NI,.01));const p2=[[-w/2+1.5,h/2-1.5],[w/2-1.5,h/2-1.5],[w/2-3.7,-h/2+1.8],[-w/2+3.7,-h/2+1.8]];at(g,k.ext(rr(p2,2),4.6*q,NI,.02),0,0);at(g,k.ext(rr(p2.map(([x,y])=>[x*.96,y*.88]),1.6),.3*q,'#0b0c0d',.002),0,0,4.6);
  const a=Math.ceil(n/2);for(let i=0;i<n;i++){const t=i<a,l=t?i:i-a,x=((t?a:n-a)-1)/2;const X=(l-x)*2.76;at(g,cy(.78,.12,GOLD),X,t?1.4:-1.45,4.85);at(g,cy(.45,.05,'#050506'),X,t?1.4:-1.45,4.98)}for(const x of [-1,1]){at(g,cy(2.7,4.6,NI,{seg:6}),x*j,0);at(g,cy(1.5,.1,'#0b0c0d'),x*j,0,4.6)}return g};
 const din=(r,pins,o={})=>{const g=G();g.add(cy(r,1.6,NI,{top:r*.94}));at(g,k.tube(r*.84*q,r*.84*q,r*.66*q,(o.h||4)*q,NI),0,0,1.4);at(g,cy(r*.67,.6,'#101214'),0,0,1.4);at(g,bx(r*.16,r*.16,2.6,NI),0,r*.6,1.6);for(const [x,y] of pins)at(g,cy(o.p||.62,1.2,GOLD),x*r*.62,y*r*.62,1.6);return g};
 return {G,NI,GOLD,IV,at,bx,rb,cy,ring,pl,tx,screw,bnc,rj,ds,din,
  PIN5:[[-0.454,0.532],[-0.730,-0.197],[0.000,-0.710],[0.730,-0.197],[0.454,0.532]],PIN8:[[-0.259,0.604],[-0.777,0.000],[-0.403,-0.374],[0.000,-0.720],[0.432,-0.374],[0.806,0.000],[0.288,0.604],[0.000,0.000]],
  /* camera connector barrel, 3K series type, contacts as the manual numbers them; r = outer radius, L = length */
  cam:(r,L)=>{const b=G(),m=k.mat('#8b9091',{metalness:.7,roughness:.3}),s=r/9;at(b,cy(r,L*.45,m),0,0);at(b,cy(r,L*.12,m,{top:r*.9}),0,0,L*.45);at(b,cy(r*.9,L*.12,m,{top:r}),0,0,L*.57);at(b,k.tube(r*q,r*q,r*.89*q,L*.31*q,m),0,0,L*.69);at(b,cy(r*.9,.4,'#0b0c0d'),0,0,L*.69);at(b,cy(r*.63,L*.14,'#1a1d1f'),0,0,L*.69);const z=L*.83;for(const [x,y] of [[0,27],[0,-26],[21,24],[-21,24],[-20,1],[21,1]]){at(b,cy(.62*s,1,GOLD),x/39*5.7*s,y/39*5.7*s,z);at(b,ring(.85*s,.62*s,.5,'#050506'),x/39*5.7*s,y/39*5.7*s,z)}return b},
  xlr3m:r=>{const g=G();g.add(ring(r*1.0,r*.84,1.4,NI));g.add(cy(r*.84,.5,'#101315'));at(g,k.tube(r*.86*q,r*.86*q,r*.78*q,3*q,'#1b1e20'),0,0);for(const [x,y] of [[-.44,0],[.44,0],[0,-.3]])at(g,cy(r*.12,3.4,NI),x*r,y*r,.4);return g}};
};

const PN=['panel'],AX=['aux'],XP=['panel','aux'],MN=['x7011'],BG=['x7700'],SM=['x2700'],UN=['x7700','x2700'];
const C=(m)=>(id,n,label,g,what,p,x={})=>({id,n,label,g,m,what,p,...x}),B=C(PN),A=C(AX),X=C(XP),N=C(MN),U=C(UN),UB=C(BG),US=C(SM);
const TL=[['Red','The picture is in the final output'],['Amber','Chosen, but not in the final output']],OWN='You can change what these buttons do in the Setup menu.';
const bank=(b,n)=>[B('a'+b,n+', third row: background A',n+' background A','xpt',b=='p'?'Chooses the picture that is on air now. A press cuts straight to it.':'Chooses the background that this bank shows now.',[32,76,78],{pos:TL,use:'The four buttons at the end bring in the output of another bank.',k:(b=='p'?'program pgm on air live hot cut uitzending ':'mix effect program ')+'row crosspoint input kiezen camera'}),
 B('b'+b,n+', fourth row: background B',n+' background B','xpt',b=='p'?'Chooses the picture that comes on air with the next transition.':'Chooses the background that this bank shows after the next transition.',[33,76,78],{pos:TL,k:(b=='p'?'preview preset pst voorvertoning ':'')+'next row crosspoint'})];
const controls=[
/* cross-points */
B('row1','First row of the bank','1st row','xpt','Chooses the source of a key or another bus. The pad on the right decides which bus.',[32,35],{use:'With key and AUX delegation on, this row chooses the bus and the second row chooses its source. '+OWN,k:'key bus aux utility shotbox bovenste rij source',go:'7326.12'}),
B('row2','Second row of the bank','2nd row','xpt','Works like the first row, for a second bus.',[32,35],{use:'Hold the button of a key and press a source here to choose the key signal of that source.',k:'aux source key source crosspoint bron'}),
...bank('p','Program/preset bank'),...bank('1','M/E-1'),...bank('2','M/E-2'),...bank('3','M/E-3'),
X('names','Name displays','Displays','xpt','Show the name of the source, bus or function of each button.',[34,51,440],{use:'There are six ways to show the names. The buttons on the pad switch between them. SHFT in the display lights when you hold SHIFT.',k:'label source name naam bron scribble',go:'7326.12'}),
X('ind','Colour lamps above the third row','Cross-point indicators','xpt','Show the colour that you gave to each source.',[34,51,78],{pos:[['Lit','The colour of the source'],['Off','No source, or the button is blocked']],k:'indicator lamp source color bronkleur',go:'7326.12'}),
X('pad','Cross-point pad','Cross-point pad','xpt','Fifteen buttons with a small screen, for functions that you choose yourself.',[34,35,51,439],{pos:[['HOME','Goes to the first page'],['<< and >>','Previous and next page. There are 14 pages'],['XPT HOLD','Keeps the chosen sources when you recall a snapshot'],['MACRO ATTACH ENABLE','Turns on macros that you linked to buttons'],['UTIL','Hold it to use the rows for the utility buses'],['AUX MIX','Mixes between two AUX buses']],use:'The model shows the texts that the manual draws.',k:'flexi pad hold macro shift all page inhibit',go:'7326.14'}),
A('ax1','First row: choose the AUX bus','1st row','xpt','Chooses the output, or bus, that you want to change.',50,{use:'With 2ND DELG lit, this row belongs to the third row only.',k:'aux destination delegation uitgang monitor'}),
A('ax2','Second row: choose a second AUX bus','2nd row','xpt','Chooses buses with a higher number. With 2ND DELG lit it chooses a second bus for the fourth row.',50,{k:'aux destination delegation'}),
A('ax3','Third row: source for the bus','3rd row','xpt','Chooses the picture for the bus.',[50,78],{pos:TL,k:'aux source bron kiezen'}),
A('ax4','Fourth row: more sources','4th row','xpt','Chooses sources with a higher number. With 2ND DELG lit it chooses the picture for the second bus.',[50,78],{pos:[['Green','Chosen, with 2ND DELG lit'],...TL],k:'aux source shift bron'}),
/* transitions */
B('next','Next transition buttons','BKGD, KEY1-8, KEY PRIOR, ALL','tr','Choose what the next transition changes: the background, one or more keys, or the order of the keys.',37,{pos:[['BKGD','The background'],['KEY1 to KEY8','Puts that key in, or takes it out if it is in'],['KEY PRIOR','The order of the keys that you set for after the transition'],['ALL','A set of these buttons that you chose in the Setup menu']],k:'next transition background key volgende overgang'}),
B('priorset','PRIOR SET button','PRIOR SET','tr','Hold it and press a key button to bring that key to the front.',[37,82],{use:'It works inside keys 1 to 4 and inside keys 5 to 8. The menu decides which of the two groups is in front.',k:'key priority order front layer volgorde',go:'1173'}),
B('type','Transition type buttons','MIX, NAM, SUPER MIX, WIPE and more','tr','Choose how the picture changes.',[37,79],{pos:[['MIX','A dissolve'],['NAM','Mixes, and shows the brighter of the two pictures at each point'],['SUPER MIX','A mix in which you set the level of both pictures'],['PST COLOR MIX','Fades to a colour first and then to the new picture'],['WIPE','A pattern moves over the picture'],['DME WIPE','A wipe that moves the picture itself, with digital effects'],['FM1&2 CLIP','Plays a clip from the frame memory during the transition']],k:'dissolve mix wipe nam preset color overgang type',go:'1171'}),
B('spare','Button without text','No text','tr','The manual shows no text on this button.',[36,418],{use:'You can give it a function in the Setup menu.',k:'assign custom'}),
B('tdisp','Bank and key display','Display','tr','Shows the bank on the left, and the state and order of keys 1 to 8.',[36,83],{pos:[['K1 to K8 inverted','The key is in the picture'],['Numbers','The order of the keys. A second number shows the order after the transition']],k:'bank name key priority layer'}),
B('rate','Transition rate display','Transition rate','tr','Shows how long an auto transition takes.',[38,86],{use:'The number is in frames, or in timecode.',k:'duration speed auto time duur snelheid',go:'1171'}),
B('auto','AUTO TRANS button','AUTO TRANS','tr','Carries out the transition by itself, in the time that is set.',[38,90],{pos:[['Lit amber','The transition is running'],['Off','Ready']],use:'Move the fader lever during the transition to take over by hand.',k:'auto take dissolve automatic overgang'}),
B('cut','CUT button','CUT','tr','Carries out the transition at once.',[38,90],{k:'cut take switch snijden'}),
B('lever','Fader lever','Fader lever','tr','Carries out the transition by hand. Move it from one end to the other.',[38,90],{use:'You can stop on the way. AUTO TRANS or CUT finishes the rest.',k:'t-bar tbar fader manual handmatig hendel'}),
B('fstat','Transition lamps','Transition indicator','tr','A row of lamps shows how far the transition is.',[38,86,90],{pos:[['Lamps lit or flashing at both ends','The lever and the transition are not in step']],k:'progress level led non sync'}),
B('wdir','Wipe direction buttons','NORM, NORM/REV, REV','tr','Choose which way a wipe goes.',[36,37],{pos:[['NORM','Normal direction'],['REV','Reverse'],['NORM/REV','Changes direction after each transition']],k:'wipe direction reverse richting'}),
B('kdisp','Key displays','Key 1-4, Key 5-8','ikey','Show the source, the effects channel and the time of each key.',38,{k:'key name dme rate'}),
B('kon','KEY1 ON to KEY8 ON buttons','KEY1 ON to KEY8 ON','ikey','Cut one key in or out.',[38,96],{pos:[['Lit','The key is in the picture']],k:'dsk title logo on off titel aan uit graphics'}),
B('ktrans','AUTO TRANS buttons of the keys','AUTO TRANS','ikey','Bring one key in or out with its own transition and its own time.',[39,96],{pos:[['Lit amber','The transition is running']],k:'fade key auto title logo dsk titel infaden'}),
/* Flexi pad */
B('mode','Mode buttons of the Flexi Pad','KEY, WIPE, DME WIPE, SNAPSHOT and more','flex','Choose what the screen buttons in the middle do.',39,{pos:[['KEY','Settings of a key'],['WIPE, DME WIPE','Saved wipes'],['SNAPSHOT','Saved settings of the bank'],['MASTR EFF','A stored series of effects'],['SHOTBOX','Snapshots and effects together'],['MCRO','Macros'],['TRANS RATE','Time of the transition']],use:OWN,k:'snapshot macro shotbox wipe mode'}),
B('recall','Memory recall buttons','Memory recall','flex','Buttons with a small screen. Press one to recall what is stored in it.',[40,341],{pos:[['Grey text','Empty'],['White text','Something is stored here'],['Orange','The last one that you recalled']],use:'With BANK SEL they turn into number buttons. The manual draws them without a text.',k:'memory register store recall geheugen'}),
B('undo','UNDO and DEL buttons','UNDO, DEL','flex','UNDO goes back to before the recall. Hold DEL and press a memory button to empty it.',40,{k:'undo delete erase ongedaan wissen'}),
B('fbank','Bank buttons','BANK 0-2, BANK SEL','flex','Choose which group of memories the screen buttons show.',[40,341],{pos:[['BANK SEL','Type a bank number, up to 25']],k:'bank register page'}),
/* key control */
B('kdel','Delegation buttons','M/E1-5, P/P, KEY1-8, TRANS','key','Choose the bank and the key that this block works for.',[41,118],{use:'Hold a key button together with a bank button to put that key back to its start values. On the MVS-8000X M/E-5 can\'t be used.',k:'select key bank delegate sleutel'}),
B('kdme','DME channel buttons','DME1 to DME8','key','Choose the digital effects channel for the key.',41,{k:'digital effects channel'}),
B('kair','ON AIR lamps','ON AIR','key','Light red when that effects channel is in the final program output.',41,{k:'tally red lamp'}),
B('ksdisp','Display of the setting buttons','Setting buttons display','key','Shows what the buttons without text below it do.',41,{pos:[['LUM, LIN, CRK, PTN','Kind of key: luminance, linear, chroma, pattern'],['AUTO SEL, SPLT','Where the key signal comes from'],['RSZR','Resizer on'],['SHFT','Shows the second set: borders, shadow and more']],k:'key type luminance linear chroma'}),
B('kset','Setting buttons','No text','key','Set the kind of key, its source, its edges and its size. The display above them shows their names.',[41,118,120],{k:'chroma luminance linear border shadow soft edge resizer green screen'}),
B('kfun','Function buttons','OVERRIDE, TRACE, MON and more','key','Extra functions for keys.',42,{pos:[['OVERRIDE','Takes an effects channel that another key uses'],['TRACE','Jumps to the key that uses a channel'],['MON','Sends a channel to the monitor output'],['PROC KEY','Makes the finished key available as a source'],['FM FEED','Sends the finished key to the frame memory'],['SHOW KEY','Shows the key signal on the preview output while you hold it'],['AUTO DELEG','Follows the key that you press on other blocks']],k:'show key monitor override'}),
B('kmore','MORE button','MORE','key','Shows the sixth setting and further.',42,{pos:[['Amber','There are more than five settings'],['Green','The further settings are showing']]}),
B('kpar','Displays beside the knobs','Displays','key','Show the name and the value of each setting.',42,{k:'parameter value'}),
B('kknob','Five adjustment knobs','Adjustment knobs','key','Change the settings of the key that the displays show, such as clip and gain.',[42,118],{k:'clip gain density adjust draaiknop'}),
/* device control */
B('dmode','Mode buttons of the device control','M/E1-5, P/P, DME, MENU, RUN CTRL, DEV','dev','Choose what the trackball and the ring control.',43,{pos:[['M/E1 to M/E5, P/P','The resizer of a bank'],['DME','Digital effects'],['MENU','The first three settings of the open menu'],['RUN CTRL','Keyframe effects'],['DEV','Recorders and clips']],k:'joystick mode trackball'}),
B('dch','Channel buttons','CH1-12, K1RSZ-K8RSZ','dev','Choose the effects channel, the resizer of a key, or the device.',[43,44],{pos:[['Green','The first one, which is the reference'],['Amber','Also chosen']],k:'channel resizer vtr recorder clip'}),
B('dop','Operation buttons','RSZR ON, LOC SIZE, ROT and more','dev','Choose what you change with the trackball and the ring.',44,{pos:[['RSZR ON','Resizer on or off'],['LOC SIZE','Place and size'],['ASP PERS','Width to height'],['ROT','Turn and perspective'],['FINE','Small steps'],['CLR WORK BUFR','Once: place and turn back to the start. Twice: everything'],['M/E DEF RCALL','Press twice to put the whole bank back to its start values'],['LOCAL, GLB, SRC, TRGT','The space in which digital effects move']],use:'With DEV lit these buttons control a recorder or a clip.',k:'picture in picture move size rotate pip verplaatsen',go:'1115'}),
B('dxyz','X, Y, Z and CTR buttons','X, Y, Z, CTR','dev','Limit the trackball and the ring to one direction. CTR brings the value to a round position.',44,{pos:[['Lit','That direction can move'],['CTR twice','Back to the standard value']],k:'axis center lock richting'}),
B('ddisp','Display of the device control','Display','dev','Shows the bank or channel, the setting and the X, Y and Z values, or the timecode.',45,{k:'position timecode value'}),
B('ball','Trackball','Trackball','dev','Moves the picture left, right, up and down, or changes the first two settings of the menu.',45,{k:'joystick move position dme resizer'}),
B('zring','Z-ring','Z-ring','dev','Turn it to change the size or depth, to run a keyframe effect, or to play a clip slowly.',45,{k:'jog shuttle zoom size ring'}),
/* utility */
B('umode','Mode buttons of the utility block','BANK1-6, TRANS RATE1-3, KF MCRO EDIT','util','Choose what the screen buttons below show.',48,{pos:[['BANK','Your own functions'],['TRANS RATE','The times of transitions'],['KF MCRO EDIT','Editing of keyframes and macros']],k:'bank shotbox utility transition rate'}),
B('umem','Memory recall buttons of the utility block','Memory recall','util','Buttons with a small screen for functions that you choose yourself.',[48,49,429],{pos:[['Menu shortcut','Opens a menu page'],['Utility command','Such as Fade To Black'],['Macro or shotbox','Starts it']],use:'The manual draws them without a text.',k:'fade to black ftb shotbox macro custom eigen knop'}),
B('kfb','Keyframe buttons','RUN, REWIND, NORM, REV, EFF LOOP and more','util','Run a stored moving effect.',48,{pos:[['RUN','Start, and go on after a pause'],['REWIND','Back to the first keyframe'],['NORM, REV, NORM/REV','Forward, backward, or by turns'],['STOP NEXT KF','Stops at each keyframe'],['EFF LOOP','Repeats the effect']],k:'keyframe effect animation play loop'}),
/* numeric keypad */
B('nmode','Mode buttons of the keypad','EFF, SNAPSHOT, SHOTBOX, MCRO','num','Choose what you store and recall with the number buttons.',46,{k:'snapshot effect macro shotbox'}),
B('nreg','Region buttons','MASTR, ALL, M/E1-5, USER, DME, DEV','num','Choose for which parts of the system you store or recall.',[46,47],{pos:[['Green','The first one, which is the reference'],['Amber','Also chosen'],['ALL','Chooses everything, or nothing']],use:OWN,k:'region group select'}),
B('nfun','Function buttons of the keypad','UNDO, STORE STATS, TC, STORE, RCALL','num','Store, recall and undo.',47,{pos:[['RCALL','Recall mode'],['STORE','Store mode'],['STORE STATS','Stores. Hold it and press UNDO to go back'],['UNDO','Goes back to before the recall'],['TC','Type a timecode']],k:'save recall undo opslaan'}),
B('ndisp','Displays of the keypad','Displays','num','Show the chosen regions, the memory number and what you type.',47,{k:'region register number'}),
B('npad','Number buttons','0-9, ENTER, CLR, TRIM','num','Type a memory number or a value.',47,{pos:[['.','Finds an empty memory'],['ENTER','Confirms'],['CLR','Clears what you typed'],['TRIM','Adds to the value instead of replacing it']],k:'numeric keypad enter getal'}),
/* underside */
A('dcin','DC IN connector','DC IN','con','Power from the AC adaptor that comes with the panel.',69,{spec:[['Voltage','12 V DC']],use:'You don\'t need it when the network switch gives power (PoE+).',k:'power adaptor supply stroom'}),
A('lan','LAN connector','LAN','con','The network cable to the processor and the other panels, through an Ethernet switch.',69,{spec:[['Type','RJ-45, 1000BASE-T'],['Power','PoE+']],k:'network ethernet poe netwerk',go:'7311'}),
A('feet','Feet','Feet','unit','Let the panel stand on a desk.',69),
B('case','Case of the control panel','Case','unit','Built from modules. You can have two to four banks, and 20, 28 or 36 source buttons in a row.',[30,31],{spec:[['This model','4 banks, 36 buttons'],['Size','1522 x 584.8 mm'],['Weight','About 39 kg'],['Modules','MKS-X7017, X7018, X7019 (sources), X7020 (transition), X7024 (Flexi Pad), X7026 (keypad), X7031TB (device control), X7033 (utility), X7035 (key control)']],use:'It gets 12 V DC from an adaptor or power over the network cable. Both connectors are underneath (p. 69). Size and weight come from Sony\'s installation manual.',k:'size weight dimensions module configuration power lan afmetingen gewicht'}),
A('case','Case of the AUX panel','Case','unit','A separate panel for AUX outputs and routers. It uses the same source module as the large panel.',[30,49,69],{spec:[['Size','863 x 146 mm, with 36 buttons'],['Module','MKS-X7017, X7018 or X7019']],use:'The size comes from Sony\'s installation manual.',k:'size dimensions router panel afmetingen'}),
/* menu panel */
N('mdisp','Touch screen','Menu display','mp','Shows the menus. You can touch the buttons on it.',[54,55],{use:'The model shows the top menu list.',k:'lcd screen touch menu display scherm',go:'act:top'}),
N('mhome','HOME button','HOME','mp','Opens a page with your own shortcuts.',[53,63],{k:'favorites shortcut start menu',go:'0021'}),
N('msub','SUB MENU SITE button','SUB MENU SITE','mp','Switches to a second set of menus with its own history.',[53,64],{k:'second menu two menus switch history tweede menu'}),
N('mtop','Menu buttons','M/E 1-3, P/P, FRAME MEM and more','mp','Each opens the menu with that name.',[53,419],{pos:[['M/E 1 to 3, P/P','The banks: keys, wipes and transitions'],['FRAME MEM','Stills and clips'],['COLOR BKGD','Colour backgrounds'],['AUX','AUX outputs'],['CCR','Colour corrector'],['COPY SWAP','Copy settings between banks and keys'],['MISC','Safe title, side flags and transition times'],['STATS','Status'],['DME, GLB EFF','Digital effects'],['RTR, DEV','Router and recorders'],['MCRO','Macros'],['KEY FRAME, EFF, SNAPSHOT, SHOTBOX','Saved settings and moving effects'],['FILE','Save and load'],['USER SETUP, ENG SETUP','Set-up'],['DIAG','Faults']],use:'You can change what each button opens, in the Setup menu.',k:'menu select top menu button',go:'act:top'}),
N('mspare','Buttons without text','No text','mp','The picture in the manual shows no text on these buttons.',[53,419],{use:'You can give them a menu in the Setup menu.',k:'assign custom',go:'7321.19'}),
N('mpref','PREFS buttons','PREFS 1 to 8','mp','Buttons for functions that you choose yourself.',[53,426],{pos:[['Menu shortcut','Opens a page'],['Utility command','Such as Fade To Black'],['Macro or shotbox','Starts it']],k:'user preference assign custom function key eigen knop',go:'7324'}),
N('mknob','Five adjustment knobs','Adjustment knobs','mp','Change the five settings on the right side of the menu screen.',[54,62],{use:'A line on the panel runs from each setting on the screen to its knob.',k:'parameter adjust dial draaiknop'}),
N('musba','DEVICE connector','DEVICE','con','For a USB stick, to save and load files.',70,{spec:[['Type','USB 2.0, type A']],k:'usb stick memory save load opslaan',go:'7111'}),
N('mdc','DC IN connector','DC IN','con','Power from the AC adaptor that comes with it.',70,{spec:[['Voltage','12 V DC']],use:'You don\'t need it when the network switch gives power (PoE+).',k:'power adaptor supply stroom'}),
N('mgnd','Ground terminal','U','con','Connects the panel to the ground of the installation.',70,{k:'earth ground aarde'}),
N('mlan','LAN connector','LAN','con','The network cable to the processor and the control panel, through an Ethernet switch.',70,{spec:[['Type','RJ-45, 1000BASE-T'],['Power','PoE+']],k:'network ethernet poe netwerk',go:'7311'}),
N('mcase','Case of the menu panel','Case','unit','A separate unit with the menu screen.',[53,70],{spec:[['Size','424 x 213 mm'],['Weight','About 2.5 kg']],use:'Size and weight come from Sony\'s installation manual.',k:'size weight dimensions afmetingen gewicht'}),
/* system interface units */
U('upsw','POWER A and B switches','POWER A, B','pow','Turn the two power supplies on and off.',[66,67],{pos:[['I side','On'],['O side','Off']],use:'Always turn on both. The unit goes on working if one supply fails.',k:'on off power supply aan uit'}),
U('ulamp','POWER A and B lamps','POWER A, B','pow','Show the state of each power supply.',[66,67],{pos:[['Green','Works'],['Red','The fan or the 12 V output has a fault'],['Off','The supply has a fault']],use:'A short red light when you turn the unit on is normal.',k:'fault alarm fan storing'}),
UB('uled','Blue light on the front','Front panel LED','pow','Lit blue after you turn the unit on, while it starts.',67,{k:'blue lamp boot start'}),
U('uac','AC IN A and B connectors','~AC IN A, B','pow','Mains power for the two power supplies.',68,{spec:[['Voltage','100 to 240 V AC'],['Type','3-pin'],['Cord','Sold separately']],k:'mains redundant power supply stroom'}),
U('ugnd','Ground terminal','U','pow','Connects the unit to the ground of the installation.',68,{k:'earth ground aarde'}),
U('ref','REF IN connectors','REF IN','ctl','Synchronise the unit with the rest of the studio.',68,{spec:[['HD','Tri-level sync, black burst or analog sync'],['SD','Black burst or analog sync'],['Type','BNC, two connectors, looped through']],use:'Put the supplied 75 ohm terminator on the second connector if you do not use it.',k:'genlock sync black burst tri-level synchronisatie'}),
U('mvs','MVS connector','MVS','ctl','The network cable to the processor and the control panel, through an Ethernet switch.',68,{spec:[['Type','RJ-45, 1000BASE-T']],k:'network lan netwerk',go:'7311'}),
U('util','UTIL connector','UTIL','ctl','For use in the future. It does nothing now.',68,{spec:[['Type','RJ-45, 1000BASE-T']]}),
U('sbus','S-BUS connector','S-BUS','ctl','Connects routers and AUX remote panels, with source names and tally.',68,{spec:[['Type','BNC, through a T bridge']],k:'router aux panel s-bus',go:'7361'}),
US('rem','REMOTE 1 to 6 connectors','REMOTE 1-6','ctl','Control recorders and other devices from the switcher.',68,{spec:[['Type','D-sub, 9 pins, RS-422A'],['Protocols','Sony 9-pin, VDCP, Odetics or P-Bus']],k:'vtr control rs-422 recorder ddr aansturen',go:'7325'}),
UB('rem4','REMOTE 1 to 4 connectors','REMOTE 1-4','ctl','Control recorders and other devices from the switcher.',68,{spec:[['Type','D-sub, 9 pins, RS-422A'],['Protocols','Sony 9-pin, VDCP, Odetics or P-Bus']],k:'vtr control rs-422 recorder ddr aansturen',go:'7325'}),
UB('rem6','REMOTE connectors on the option boards','REMOTE 1-6','ctl','Six more connectors on each board, for recorders and other devices.',[67,68],{spec:[['Needs','The board MKS-X7702'],['Type','D-sub, 9 pins, RS-422A'],['Protocols','Sony 9-pin, VDCP, Odetics or P-Bus']],k:'vtr control rs-422 recorder option board',go:'7325'}),
U('stally','SERIAL TALLY 1 and 2 connectors','SERIAL TALLY 1, 2','ctl','Send tally as data.',68,{spec:[['Type','D-sub, 9 pins, RS-422A']],k:'tally data umd',go:'7367'}),
US('tout','TALLY/GPI OUT connectors','TALLY/GPI OUT 1-36','ctl','Send tally to cameras and monitors, or give trigger pulses.',68,{spec:[['Outputs','36, with relays'],['Type','D-sub. The text of the manual says 25 pins, the drawing shows 37']],k:'tally light gpi trigger contact relay rood licht',go:'7366'}),
UB('tout54','TALLY/GPI OUT connectors on the option boards','TALLY/GPI OUT 1-54','ctl','Send tally to cameras and monitors, or give trigger pulses.',[67,68],{spec:[['Needs','The board MKS-X7701'],['Outputs','54 per board, with relays'],['Type','D-sub. The text of the manual says 25 pins, the drawing shows 37']],k:'tally light gpi trigger contact relay rood licht',go:'7366'}),
US('tin','TALLY/GPI IN connector','TALLY/GPI IN 1-34','ctl','Takes tally and trigger pulses from other devices.',68,{spec:[['Inputs','34']],k:'tally gpi trigger input'}),
UB('tin68','TALLY/GPI IN connectors','TALLY/GPI IN 1-68','ctl','Take tally and trigger pulses from other devices.',68,{spec:[['Inputs','68']],k:'tally gpi trigger input'}),
U('ugrille','Holes in the front','Grille','unit','Let the cooling air through. Keep them free.',66,{k:'cooling fan ventilation koeling'}),
U('uears','Rack ears','Rack ears','unit','Hold the unit in a 19-inch rack.',66,{k:'mount rack 19 inch inbouw'}),
U('ufeet','Feet','Feet','unit','For use on a table.',66),
U('ucase','Case','Case','unit','Connects recorders, tally lights, routers and other devices to the switcher.',[66,68],{spec:[['Width','440 mm, or 482 mm with the ears'],['MKS-X7700','4 rack units, about 15 kg'],['MKS-X2700','1 rack unit, about 8 kg']],use:'Width and weight come from Sony\'s installation manual.',k:'size weight dimensions rack siu afmetingen gewicht'})];
/* every page of the menus, from the same list as the menu screens */
const NM=n=>n.replace(/[&<>]/g,''),GN='Home,M/E-1,PGM/PST,Color Bkgd,AUX,Frame Memory'.split(','),TW0={'M/E-1':'The first mixing bank: keys, wipes, transitions and snapshots.','DME':'The digital effects that move, bend and light a picture. They need the effects board MKS-6570, or a separate MVE-8000A or MVE-9000 unit. Not every effect works on each of them.','Global Effect':'Effects that join several digital effects channels.','Status':'Which digital effects channel is in use.','PGM/PST':'The bank that goes on air. It has the same pages as M/E-1, with DSK in place of Key.','Home':'Your own shortcuts to pages.'};
const tabs=TOPS.map((t,ti)=>{const L=Object.keys(PG).filter(i=>PG[i][2]==ti&&!/^1[14][234]/.test(i)).sort();
 return{n:t[0],what:TW0[t[0]]||'',items:L.map(i=>{const c=con(i),b=c?c.g.flatMap(g=>g.b.map(x=>x.n)):[],mark=c&&c.g.length?'Buttons: '+c.g.map(g=>(g.n?g.n+': ':'')+g.b.map(x=>x.n).join(', ')).join('. ')+'.':'',dis=DIS[i];
  return{n:PG[i][3].join(' > ')+' ('+i+')',what:[c?c.w||'':'The manual names this page, but does not describe it.',mark,i[2]=='1'&&/^1[14]1/.test(i)?(i[1]=='1'?'Key2 to Key4':'DSK2 to DSK4')+' have the same page.':''].filter(Boolean).join(' '),p:c?c.p:PG[i][5],go:i,k:i+' '+b.slice(0,40).join(' ').toLowerCase()}})}}).filter(t=>t.items.length);
/* ---------- models. 1 unit = 30 mm.
   Control panel: F lies flat, x to the right, y away from you, z up. y = 0 is the front edge. All places are in mm, measured in the drawing on p. 31 of the user's guide,
   which is to scale (4.032 mm per point: it gives 1522, 584.8 and 863 mm, the sizes in Sony's installation manual). Interface units: drawings on p. 66 and 67, width 440 and 482 mm.
   Menu panel: p. 31, 53 and 70, 424 x 213 mm. Colours come from Sony's product pictures. ---------- */
function build(k,model){return model=='x7011'?menuPanel(k):model=='x7700'?unit(k,1):model=='x2700'?unit(k,0):panel(k,model=='aux')}
function kitBits(k){
 const T=k.T,q=1/30,RP=RackParts(k,q),{G,NI,GOLD,at,bx,rb,cy,ring}=RP;
 const M=(c,r=.7,m=.05,o={})=>k.mat(c,{roughness:r,metalness:m,...o}),DK=(c,r=.9)=>k.mat(c,{roughness:r,metalness:.75}),HO=M('#050607',.95,0),LINE='#e6e8e8';
 const WT=(m,c='#e4e6e6')=>{const t=m.material.map,i=t.image,g=i.getContext('2d');g.globalCompositeOperation='destination-over';g.fillStyle='#000';g.fillRect(0,0,i.width,i.height);t.needsUpdate=true;m.material.map=null;m.material.alphaMap=t;m.material.color.set(c);m.material.needsUpdate=true;return m};
 /* white print: the middle of the text and the height of its capitals */
 const txt=(f,s,x,y,c=2,z=.1,col)=>{const l=String(s).split('\n');l.forEach((a,i)=>{const m=WT(RP.tx(a,c*1.36,{color:'#ffffff'}),col);m.scale.x=.93;at(f,m,x,y+((l.length-1)/2-i)*c*1.55,z)})};
 const side=(f,X,Y,N,p)=>{const g=G();g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(...X),new T.Vector3(...Y),new T.Vector3(...N)));at(f,g,...p);return g};
 const poly=(a,S=T.Shape)=>{const s=new S;a.forEach((p,i)=>i?s.lineTo(p[0]*q,p[1]*q):s.moveTo(p[0]*q,p[1]*q));s.closePath();return s};
 const rect=(w,h,r,cx=0,cy0=0,Sh=T.Shape)=>{const s=new Sh,x=w/2,y=h/2,p=(a,b)=>[(cx+a)*q,(cy0+b)*q];s.moveTo(...p(-x+r,-y));s.lineTo(...p(x-r,-y));s.quadraticCurveTo(...p(x,-y),...p(x,-y+r));s.lineTo(...p(x,y-r));s.quadraticCurveTo(...p(x,y),...p(x-r,y));s.lineTo(...p(-x+r,y));s.quadraticCurveTo(...p(-x,y),...p(-x,y-r));s.lineTo(...p(-x,-y+r));s.quadraticCurveTo(...p(-x,-y),...p(-x+r,-y));s.closePath();return s};
 const lathe=(a,m,n=96)=>{const e=new T.LatheGeometry(a.map(p=>new T.Vector2(p[0]*q,p[1]*q)),n);e.rotateX(Math.PI/2);return k.mesh(e,m)};
 /* many equal small shapes in one mesh */
 const many=(geo,m,pts)=>{const o=new T.InstancedMesh(geo,m,pts.length),x=new T.Matrix4;pts.forEach((p,i)=>{x.makeTranslation(p[0]*q,p[1]*q,(p[2]||0)*q);o.setMatrixAt(i,x)});o.instanceMatrix.needsUpdate=true;return o};
 const star=(r,m)=>{const c=G();c.add(cy(r,1.1,m||DK('#1b1d1f',.6),{top:r*.86}));for(let i=0;i<3;i++){const o=bx(r*1.1,r*.22,.12,HO);o.rotation.z=i*Math.PI/3;at(c,o,0,0,1.05)}return c};
 /* mains inlet with two screw ears; up = the side of the earth pin */
 const inlet=(L=17)=>{const g=G(),B=DK('#141617',.6),s=new T.Shape;s.absarc(-10*q,0,14*q,Math.PI/2,Math.PI*1.5);s.absarc(10*q,0,14*q,-Math.PI/2,Math.PI/2);s.closePath();g.add(k.ext(s,1.8*q,B,.01));for(const e of[-1,1]){at(g,ring(2.6,1.9,.4,NI),e*19.8,0,1.8);at(g,cy(1.9,.3,'#2a2d2f'),e*19.8,0,1.8)}
  const f=rect(31.5,26.8,3);f.holes.push(poly([[-12.2,-8.2],[12.2,-8.2],[12.2,3.2],[7.2,8.2],[-7.2,8.2],[-12.2,3.2]],T.Path));at(g,k.ext(f,L*q,B,.02),0,0,0);at(g,bx(24.4,16.4,.3,HO),0,0,1.8);for(const[x,y]of[[-7,-1.6],[7,-1.6],[0,2.4]])at(g,bx(2,4.6,L-5,NI),x,y,(L-1)/2);return g};
 const usbA=()=>{const g=G();g.add(rb(14.6,7,1.6,.4,NI));at(g,rb(12.6,5,.2,.2,HO,0),0,0,1.6);at(g,bx(11.4,1.9,.5,'#e9ecec'),0,.9,1.7);for(let i=0;i<4;i++)at(g,bx(1.3,1.1,.1,GOLD),-3.6+i*2.4,.7,2.2);return g};
 const ground=()=>{const g=G();g.add(cy(4.2,1.4,NI));at(g,cy(3,7,NI,{seg:28}),0,0,1.4);at(g,ring(3.2,2.5,.5,NI),0,0,4);at(g,bx(4,.7,.2,HO),0,0,8.4);for(const e of[-1,1]){const w=bx(5,2.6,1.2,NI);w.rotation.z=e*.5;at(g,w,e*4.4,1.8,4.5)}return g};
 const earthSign=(f,x,y,c,z=.1)=>{const l=(w,h,a,b)=>at(f,bx(w,h,.06,c),x+a,y+b,z);l(4.4,.4,0,0);l(.4,3,0,1.5);for(const a of[-1.8,-.6,.6,1.8]){const o=bx(1.7,.35,.06,c);o.rotation.z=1;at(f,o,x+a-.4,y-.8,z)}};
 return{T,q,RP,G,NI,GOLD,at,bx,rb,cy,ring,M,DK,HO,LINE,WT,txt,side,poly,rect,lathe,many,star,inlet,usbA,ground,earthSign}}
function panel(k,AUX){
 const{T,q,RP,G,NI,GOLD,at,bx,rb,cy,ring,M,DK,HO,LINE,WT,txt,side,poly,rect,lathe,many,star}=kitBits(k);
 const N=AUX?1:4,W=AUX?863:1522,D=146.2*N,Z0=67.2,TOP=DK('#1b1d1f',.92),BLK=DK('#111315',.85),CAP=DK('#141618',.62),BOX=DK('#33363a',.75),PLT=DK('#0d0f10',.9);
 const F=k.group(null,0,Z0*q,D/2*q);F.rotation.x=-Math.PI/2;
 const cs=[],P=(id,o,x,y,f,opt={},z=0)=>{at(f,o,x,y,z);k.part(id,o,{zoom:5,...opt});return o},add=(o,x,y,z)=>{at(F,o,x,y,z);cs.push(o)};
 /* ===== body ===== */
 for(let r=0;r<N;r++){const y=146.2*r+73.1;add(rb(W-30.6,145.4,16.6,.8,TOP,.012),0,y,-16.6);
  for(const e of[-1,1]){add(rb(15,145.4,18.2,1.6,CAP,.03),e*(W/2-7.6),y,-16.6);add(rb(6,143.4,1.2,.4,BLK,.004),e*(W/2-19.4),y,0)}
  const rib=(a,b)=>{const n=Math.floor((b-a)/2.7);for(let i=0;i<n;i++)add(bx(1.7,143,1.2,BLK),a+1.4+i*(b-a)/n,y,.6)};
  if(!AUX){rib(75.2,83.3);rib(514.7,522.8);r%2?rib(220.4,230.1):rib(368.4,376.9)}}
 add(rb(W-40,D-3,Z0-22.6,2,BOX,.03),0,D/2,-Z0+6);
 cs.forEach((c,i)=>k.part('case',c,{zoom:AUX?20:32,n:[-.3,-.7,1],at:i?undefined:[W*.46*q,60*q,2*q]}));
 const SURF=(w,h,x,y,f)=>at(f,rb(w,h,.35,2,PLT,.003),x,y,0);
 const CW=M('#b4b6b2',.6,0),INK='#17191a',lit=[];
 const cap=(s,h)=>{const g=G();s.split('\n').forEach((a,i,l)=>{const m=RP.tx(a,h*1.36,{color:INK});m.scale.x=.88;at(g,m,0,((l.length-1)/2-i)*h*1.5,0)});return g};
 const fit=(s,w)=>{const l=s.split('\n'),x=Math.max(...l.map(a=>a.length));return Math.min(2,l.length>2?1.65:9,(w-1.6)/x*1.45)};
 const key=(id,s,x,y,f,o={})=>{const g=G(),w=o.w||12,h=o.h||w,b=rb(w,h,3,1.5,CW,.03);g.add(rb(w+2.4,h+2.4,.8,1.4,HO,.006));at(g,b,0,0,.4);if(s)at(g,cap(s,fit(s,w)),0,0,3.95);P(id,g,x,y,f,{press:.03});if(o.l)lit.push([b,o.l]);return g};
 /* a whole row of equal keys; col = the lamp colour of each key */
 const KG={12:rb(12,12,3,1.5,CW,.03),15:rb(15,15,4,1.6,CW,.03)},RG=ring(6.3,6,.06,'#a9aba7');
 const inst=(src,m,pts)=>{const o=many(src.geometry,m,pts.map(p=>[p[0]+src.position.x/q,p[1]+src.position.y/q,p[2]+src.position.z/q]));o.frustumCulled=false;o.rotation.copy(src.rotation);return o};
 const COL={r:'#ff3a30',a:'#ffa53a',g:'#2fe06a',p:'#e79ae0',l:'#b7a8f2',b:'#8fa2ff',y:'#e8dc98',w:'#dfe0ea'},glow=(m,f,i=.72)=>{m.color.set(COL[f]).convertSRGBToLinear().multiplyScalar(.3);m.emissive.set(COL[f]).convertSRGBToLinear();m.emissiveIntensity=i};
 const X=i=>18.3+19.28*i;
 const row=(id,y,f,w,col)=>{const g=G(),h=w==15?4.4:3.4,by={};g.add(inst(rb(w+2.6,w+2.6,.8,1.5,HO,.006),HO,[...col].map((c,i)=>[X(i),0,0])));[...col].forEach((c,i)=>(by[c]??=[]).push([X(i),0,.4]));for(const c in by){const m=CW.clone();if(c!='-')glow(m,c,c=='a'||c=='r'?.72:.42);g.add(inst(KG[w],m,by[c]))}if(w==15)g.add(inst(RG,M('#8d8f8b'),[...col].map((c,i)=>[X(i),0,h+.02])));P(id,g,0,y,f,{zoom:9,at:[X(17)*q,0,h*q]});return g};
 const disp=(id,x,y,w,h,f,draw,opt={})=>{const g=G();g.add(rb(w,h,.5,.8,HO,.006));at(g,k.screen((w-1.4)*q,(h-1.4)*q,Math.min(1400,Math.round(w*9)),draw),0,0,.75);return P(id,g,x,y,f,{zoom:4.5,...opt},.3)};
 const none=(c,W,H)=>{c.fillStyle='#050607';c.fillRect(0,0,W,H)},say=(L,o={})=>(c,W,H)=>{none(c,W,H);c.textBaseline='middle';c.textAlign='center';L.forEach(([s,x,y,h,inv])=>{c.font='600 '+H*h+'px "Barlow Semi Condensed",Arial,sans-serif';if(inv){const w=c.measureText(s).width+H*.12;c.fillStyle='#dfe9ea';c.fillRect(W*x-w/2,H*(y-h*.6),w,H*h*1.15)}c.fillStyle=inv?'#050607':'#dfe9ea';c.fillText(s,W*x,H*y)})};
 const lcd=(id,s,x,y,f,on,o={})=>{const g=G(),L=s?s.split('\n'):[];g.add(rb(20.4,17.4,.8,1.4,HO,.006));at(g,rb(18.7,15.6,3.6,1.3,DK('#0b0d0e',.5),.03),0,0,.3);at(g,k.screen(15.4*q,12*q,L.length?170:24,(c,W,H)=>{c.fillStyle=on?'#c98a1c':s==null?'#0b1417':'#0f4a5e';c.fillRect(0,0,W,H);c.fillStyle=on?'#120c02':'#e4eef0';c.textAlign='center';c.textBaseline='middle';const m=Math.max(1,...L.map(a=>a.length)),h=Math.min(H*(L.length>2?.27:.32),W/m*1.75);c.font='600 '+h+'px "Barlow Semi Condensed",Arial,sans-serif';L.forEach((a,i)=>c.fillText(a,W/2,H/2+(i-(L.length-1)/2)*h*1.1))}),0,0,4);P(id,g,x,y,f,{press:.03,...o});return g};
 const mod=(x,r)=>{const g=G();at(F,g,x,146.2*r+.4,0);return g};
 /* ===== cross-point block, p. 32 ===== */
 const PASTEL='lllllyyyypbbbpppplppbbbbyyllbbyyyyy';
 const xpt=(r,x0,pad,ids,hot,ends)=>{const f=mod(x0,r);SURF(808,144,404,72.6,f);
  const c3=[...PASTEL,'-'],c4=[...PASTEL,'-'],c1=Array(36).fill('-'),c2=Array(36).fill('-');if(hot){c3[hot[0]]=hot[2];c4[hot[1]]=hot[3]}if(AUX)c1[4]='a';
  row(ids[0],125.8,f,12,c1);row(ids[1],108.3,f,12,c2);row(ids[2],44,f,15,c3);row(ids[3],20.6,f,15,c4);
  ends.forEach((R,j)=>R.forEach((s,i)=>{const n=36-R.length+i,y=[125.8,108.3,44,20.6][j];if(s)at(f,cap(s,j<2?1.9:2),X(n),y,j<2?3.95:4.95)}));
  for(let d=0;d<5;d++){const w=d<4?152.3:75.1,x=d<4?85.9+154.17*d:664;const g=G();g.add(rb(w,34.4,.5,.8,HO,.006));
   for(let e=0;e<(d<4?2:1);e++)at(g,k.screen(74*q,21*q,640,(c,W,H)=>{none(c,W,H);c.fillStyle='#dfe9ea';c.textAlign='center';c.textBaseline='middle';c.font='600 '+H*.26+'px "Barlow Semi Condensed",Arial,sans-serif';for(let i=0;i<4;i++){const n=d*8+e*4+i,t=n==35?'SHFT':'';c.fillText(t,W*(i+.5)/4,H*.78)}}),d<4?-38.5+77*e:0,6,.8);
   P('names',g,x,72.5,f,{zoom:7},.3)}
  /* one small lamp above each button of the third row */
  {const g=G(),by={};[...PASTEL].forEach((c,i)=>(by[c]??=[]).push([X(i),0,0]));for(const c in by){const m=M('#fff');glow(m,c,.9);g.add(inst(bx(9,1.6,.4,m),m,by[c]))}P('ind',g,0,59.6,f,{zoom:8,at:[X(17)*q,0,.4*q]},1.1)}
  const fr=G();fr.add(rb(68.4,114.8,1,1.6,HO,.006));at(f,fr,754.8,67.9,0);k.part('pad',fr,{zoom:7});
  pad.forEach((R,j)=>R.forEach((s,i)=>lcd('pad',s||null,[732.3,754.8,777.2][i],[113.8,90.9,67.9,44.9,21.9][j],f,/^\*/.test(s||'')&&(s=s.slice(1),1),{zoom:7})))};
 const RE=['M/E1','M/E2','M/E3','P/P','SHIFT'],PAD=[['KEY1','PAGE 1\nHOME','MACRO:\nMCRO 001'],['KEY5','XPTHLD:\nA U2','DISP:\nSRC'],['M/E1','',''],['BKGD A','XPT\nHOLD','MACRO\nATTACH\nENABLE'],['BKGD B','XPT\nHOLD','UTIL']];
 if(AUX){xpt(0,-405,[['RTR\nMODE','PAGE 1\nHOME','KEY'],['DEST\nDISP\nMODE','2ND\nDELG','KEY'],['DISP:\nDEST','DEST','SRC'],['AUX1','XPT\nHOLD','AUX\nMIX'],['AUX2','XPT\nHOLD','AUX\nMIX']],['ax1','ax2','ax3','ax4'],[6,0,'a','l'],[['FMS2','CCR1','CCR2','EDIT\nPVW','SHIFT'],['FMS2','CCR1','CCR2','EDIT\nPVW','SHIFT'],RE,RE]);under();return}
 const BK=['p','3','2','1'];
 for(let r=0;r<4;r++)xpt(r,-734,PAD,['row1','row2','a'+BK[r],'b'+BK[r]],[[3,12,'r','a'],[8,14,'r','a'],[5,20,'a','a'],[2,9,'a','a']][r],[['SHIFT'],['SHIFT'],RE,RE]);
 /* ===== transition block, p. 36 ===== */
 const trans=(r,x0,bank)=>{const f=mod(x0,r),b=BK[r];SURF(280,144,140.5,72.6,f);const L=n=>b+n;
  {const g=G();g.add(rb(85.3,15.4,.5,.8,HO,.006));[[bank,1],['1 2 3 4',0],['5 6 7 8',0]].forEach(([s,n],i)=>at(g,k.screen(25.6*q,12.6*q,260,i?say([['K1',.14,.32,.34,i==1],['K2',.38,.32,.34],['K3',.62,.32,.34],['K4',.86,.32,.34],['1',.14,.74,.34],['2',.38,.74,.34],['3',.62,.74,.34],['4',.86,.74,.34]].map(a=>i==2?[a[0].replace(/\d/,d=>+d+4),...a.slice(1)]:a)):say([[s,.5,.5,.6]])),-27.6+27.6*i,0,.75));P('tdisp',g,50.8,127.1,f,{zoom:5},.3)}
  [127.1,61.2].forEach((y,j)=>{const g=G();g.add(rb(102.2,15.4,.5,.8,HO,.006));for(let i=0;i<4;i++)at(g,k.screen(24*q,12.6*q,40,none),-38.4+25.6*i,0,.75);P('kdisp',g,223.2,y,f,{zoom:6},.3)});
  const x5=[16.9,33.8,50.8,67.8,84.8];
  ['BKGD','KEY\n1','KEY\n2','KEY\n3','KEY\n4'].forEach((s,i)=>key('next',s,x5[i],105.6,f,{l:i==0&&'a'}));
  ['KEY\nPRIOR','KEY\n5','KEY\n6','KEY\n7','KEY\n8'].forEach((s,i)=>key('next',s,x5[i],87.6,f));
  [['ALL','next'],['PRIOR\nSET','priorset'],['','spare'],['FM1&2\nCLIP','type'],['DME\nWIPE','type']].forEach(([s,id],i)=>key(id,s,x5[i],65.7,f));
  ['MIX','NAM','SUPER\nMIX','PST\nCOLOR\nMIX','WIPE'].forEach((s,i)=>key('type',s,x5[i],47.7,f,{l:i==0&&'a'}));
  disp('rate',26.9,24.7,25.4,15.4,f,say([['30',.6,.5,.62]]));key('auto','AUTO\nTRANS',62.4,24.7,f,{w:15});key('cut','CUT',86.4,24.7,f,{w:15});
  /* fader: a raised frame, the lamps on the left, and the round-topped housing of the lever */
  {const g=G();at(g,rb(65.2,88.1,.9,3,CAP,.01),0,0,0);at(f,g,132.3,80.6,.1);k.part('lever',g,{zoom:8,at:[24*q,38*q,q]});
   const s=G();s.add(rb(6,62,.5,.8,HO,.006));const v=[];for(let i=0;i<20;i++)v.push([0,-27.5+i*2.9,.5]);const gm=M('#0f3a1c');glow(gm,'g',.8);const on=many(new T.PlaneGeometry(3.6*q,1.5*q),gm,v.slice(0,12).map(p=>[p[0],p[1],.62])),of=many(new T.PlaneGeometry(3.6*q,1.5*q),M('#123018'),v.slice(12).map(p=>[p[0],p[1],.62]));on.frustumCulled=of.frustumCulled=false;s.add(on,of);P('fstat',s,109.4,80.6,f,{zoom:5,at:[0,0,q]},1);
   const h=G(),pr=[];for(let i=0;i<=24;i++){const u=-38.8+77.6*i/24;pr.push([u,1.2+6*(1-(u/38.8)**2)])}pr.push([38.8,0],[-38.8,0]);const o=k.ext(poly(pr),36*q,CAP,.03);o.rotation.set(Math.PI/2,Math.PI/2,0);at(h,o,-18,0,0);
   const sl=[];for(let i=0;i<=24;i++){const u=-31+62*i/24;sl.push([u,1.3+6*(1-(u/38.8)**2)])}sl.push([31,.5],[-31,.5]);const s2=k.ext(poly(sl),12*q,HO,0);s2.rotation.set(Math.PI/2,Math.PI/2,0);at(h,s2,-6,0,.12);
   at(f,h,137.7,80.6,1);k.part('lever',h,{zoom:8,at:[0,30*q,6*q]});
   const l=G(),ST=k.mat('#c3c7c7',{metalness:.7,roughness:.28}),ba=cy(6.6,49,ST);ba.rotation.y=Math.PI/2;at(l,ba,-24.5,0,49);for(const e of[-1,1]){const c=cy(6.6,1.6,ST,{top:5.7});c.rotation.y=e*Math.PI/2;at(l,c,e*24.5,0,49)}at(l,bx(6,12,40,ST),0,0,26);P('lever',l,137.7,80.6,f,{zoom:8,at:[0,0,49*q],n:[-.2,-.6,1]})}
  /* wipe direction keys in their frame */
  {const fm=G(),sh=rect(57.2,24,4);sh.holes.push(rect(53,19.6,2.4,0,0,T.Path));fm.add(k.ext(sh,2.4*q,CAP,.02));at(f,fm,136.2,18.7,0);k.part('case',fm,{zoom:30});['NORM','NORM\n/REV','REV'].forEach((s,i)=>key('wdir',s,118.3+17.95*i,18.7,f,{w:14.4,l:i==0&&'a'}))}
  for(const[y,n]of[[105.6,5],[39.7,1]])[184.7,210.4,236,261.7].forEach((x,i)=>{key('kon','KEY'+(n+i)+'\nON',x,y,f,{l:n==1&&i<1&&(r<2?'r':'a')});key('ktrans','AUTO\nTRANS',x,y-21,f,{w:15})})};
 /* ===== Flexi Pad, p. 39. The manual shows its screen buttons empty ===== */
 const flexi=(r,x0)=>{const f=mod(x0,r);SURF(133.6,144,67.3,72.6,f);const Y=[128.6,112,89.2,72.6,56.1,33.3,16.7];
  ['KEY','WIPE','DME\nWIPE','SNAP\nSHOT','MASTR\nEFF','SHOT\nBOX','MCRO'].forEach((s,i)=>key('mode',s,14.7,Y[i],f,{l:i==3&&'a'}));
  [['UNDO','undo'],['DEL','undo'],['TRANS\nRATE','mode'],['BANK\n0','fbank'],['BANK\n1','fbank'],['BANK\n2','fbank'],['BANK\nSEL','fbank']].forEach(([s,id],i)=>key(id,s,119.8,Y[i],f,{l:i==3&&'a'}));
  const fr=G();fr.add(rb(68.4,114.8,1,1.6,HO,.006));at(f,fr,67.4,67.9,0);k.part('recall',fr,{zoom:7});
  for(let j=0;j<5;j++)for(let i=0;i<3;i++)lcd('recall','',[44.9,67.4,89.9][i],[113.8,90.8,67.8,44.8,21.9][j],f,0,{zoom:7})};
 for(let r=0;r<4;r++){const n=['P/P','M/E3','M/E2','M/E1'][r];if(r%2){flexi(r,85.3);trans(r,232.1,n)}else{trans(r,85.3,n);flexi(r,378.4)}}
 /* a knob with grips */
 const knob=(id,x,y,f)=>{const g=G();g.add(cy(7.4,.5,HO));at(g,cy(6.4,11.6,CAP,{top:5.9}),0,0,.4);for(let i=0;i<8;i++){const a=i*Math.PI/4+.4;at(g,cy(1.2,11,CAP,{top:1,seg:14}),Math.cos(a)*5.7,Math.sin(a)*5.7,.4)}at(g,cy(5.9,.8,CAP,{top:5.2}),0,0,12);P(id,g,x,y,f,{turn:1})};
 /* ===== key control block, p. 40 (behind M/E-1) ===== */
 {const f=mod(524.8,3);SURF(206.6,144,103.8,72.6,f);const x8=[15.8,32.8,49.8,66.8,92.9,109.9,126.9,143.9];
  ['M/E\n1','M/E\n2','M/E\n3','M/E\n4','M/E\n5','P/P','TRANS','SUB\nTRANS'].forEach((s,i)=>key('kdel',s,x8[i],128.1,f,{l:!i&&'g'}));
  x8.forEach((x,i)=>{key('kdel','KEY\n'+(i+1),x,111.4,f,{l:!i&&'g'});key('kdme','DME\n'+(i+1),x,94.5,f);const l=cy(1.1,.5,M('#4a100c',.4,0));P('kair',l,x,86.8,f,{zoom:4},.3);key('kset','',x,33.5,f);key(i==7?'kmore':'kfun',['OVER\nRIDE','TRACE','MON','PROC\nKEY','FM\nFEED','SHOW\nKEY','AUTO\nDELEG','MORE'][i],x,16.5,f)});
  disp('ksdisp',79.8,67.9,152.3,33,f,say([['LUM',.06,.38,.2],['LIN',.17,.38,.2],['CRK',.28,.38,.2],['PTN',.4,.38,.2],['AUTO',.565,.3,.2],['SEL',.565,.52,.2],['SPLT',.69,.38,.2],['RSZR',.81,.38,.2],['SHFT',.93,.38,.2]]),{zoom:7});
  [128,101.5,75,48.6,22.1].forEach(y=>disp('kpar',170.2,y,25.4,15.4,f,none));[126.6,100.1,73.6,47.2,20.7].forEach(y=>knob('kknob',195.6,y,f))}
 /* ===== device control block, p. 43 (behind M/E-2) ===== */
 {const f=mod(524.8,2);SURF(206.6,144,103.8,72.6,f);const x7=[15.3,32.3,49.2,66.2,83.1,100.1,117];
  ['M/E\n1','M/E\n2','M/E\n3','M/E\n4','M/E\n5','P/P','DME'].forEach((s,i)=>key('dmode',s,x7[i],126.8,f,{l:i==5&&'g'}));
  ['CH1\nK1RSZ','CH2\nK2RSZ','CH3\nK3RSZ','CH4\nK4RSZ','MENU','RUN\nCTRL','DEV'].forEach((s,i)=>key(i<4?'dch':'dmode',s,x7[i],108.8,f,{l:!i&&'g'}));
  ['CH5\nK5RSZ','CH6\nK6RSZ','CH7\nK7RSZ','CH8\nK8RSZ','RSZR\nON'].forEach((s,i)=>key(i<4?'dch':'dop',s,x7[i],90.9,f));key('dop','FINE',104.8,90.9,f);
  ['CH9','CH10','CH11','CH12'].forEach((s,i)=>key('dch',s,x7[i],72.9,f));key('dxyz','X',96.2,72.9,f,{l:'a'});
  ['LOCAL','GLB','SRC','TRGT'].forEach((s,i)=>key('dop',s,x7[i],54.9,f));key('dxyz','Y',93.7,54.9,f,{l:'a'});
  ['ASP\nPERS','LOC\nSIZE','LOC\nXYZ','ROT'].forEach((s,i)=>key('dop',s,x7[i],36.9,f,{l:i==1&&'a'}));key('dxyz','Z',96.6,36.9,f,{l:'a'});
  ['SHIFT','CLR\nWORK\nBUFR','AXIS\nLOC','','M/E\nDEF\nRCALL'].forEach((s,i)=>key(s?'dop':'spare',s,x7[i],18.9,f));key('dxyz','CTR',105.9,18.9,f);
  disp('ddisp',164,124,73,18,f,none,{zoom:5});
  const z=G();z.add(lathe([[27,0],[41.4,0],[41.4,2.4],[40.2,5.4],[38.2,6.2],[36.6,6.2],[35.9,5.4],[32.4,3.6],[28.6,3.6],[27.9,4],[27,3.4]],CAP));P('zring',z,155.2,55.7,f,{turn:1,zoom:8,at:[36*q,0,6*q]},.3);
  const t=G();t.add(lathe([[19,0],[26.8,0],[26.8,4.6],[25.4,5.4],[20,4.2],[19,2]],DK('#0b0c0d',.5)));at(t,k.mesh(new T.SphereGeometry(19*q,64,40),k.mat('#17191b',{roughness:.16,metalness:.25})),0,0,-4);P('ball',t,155.2,55.7,f,{zoom:7,at:[0,0,15*q]},.3)}
 /* ===== utility/shotbox block, p. 48 (behind M/E-3). Screen buttons empty in the manual ===== */
 {const f=mod(524.8,1);SURF(206.6,144,103.8,72.6,f);key('kfb','EFF\nLOOP',15.7,129.7,f);['BANK\n1','BANK\n2','BANK\n3','BANK\n4','BANK\n5','BANK\n6','TRANS\nRATE\n1','TRANS\nRATE\n2','TRANS\nRATE\n3','KF\nMCRO\nEDIT'].forEach((s,i)=>key('umode',s,33.3+17.6*i,129.7,f,{l:!i&&'a'}));
  [['STOP\nNEXT\nKF',113],['NORM',91.1],['NORM\n/REV',74.5],['REV',57.9],['RE\nWIND',41.3]].forEach(([s,y],i)=>key('kfb',s,15.7,y,f,{l:i==1&&'a'}));key('kfb','RUN',15.7,17.9,f,{w:15});
  const fr=G();fr.add(rb(136,92.4,1,1.6,HO,.006));at(f,fr,113.6,65.9,0);k.part('umem',fr,{zoom:8});
  for(let j=0;j<4;j++)for(let i=0;i<6;i++)lcd('umem','',57.4+22.48*i,[100.3,77.3,54.3,31.4][j],f,0,{zoom:8})}
 /* ===== numeric keypad block, p. 46 (beside the PGM/PST bank) ===== */
 {const f=mod(524.8,0);SURF(206.6,144,103.8,72.6,f);const x5=[14.8,31.8,48.8,65.7,82.7];
  [['EFF',14.8,126.6],['SNAP\nSHOT',31.8,126.6],['SHOT\nBOX',14.8,108.6],['MCRO',31.8,108.6]].forEach(([s,x,y],i)=>key('nmode',s,x,y,f,{l:i==1&&'a'}));
  [['MASTR','ALL','P-BUS','GPI','P/P'],['M/E\n1','M/E\n2','M/E\n3','M/E\n4','M/E\n5'],['USER\n1','USER\n2','USER\n3','USER\n4','DEV\n1'],['USER\n5','USER\n6','USER\n7','USER\n8','DEV\n2'],['DME\n1','DME\n2','DME\n3','DME\n4','DEV\n3']].forEach((R,j)=>R.forEach((s,i)=>key('nreg',s,x5[i],[90.6,72.7,54.7,36.7,18.7][j],f,{l:j==1&&!i?'g':j==0&&i==4&&'a'})));
  ['UNDO','STORE\nSTATS','TC','STORE','RCALL'].forEach((s,i)=>key('nfun',s,104.7,[90.6,72.7,54.7,36.7,18.7][i],f,{l:i==4&&'a'}));
  [86,163].forEach(x=>disp('ndisp',x,118,74,22,f,none,{zoom:6}));
  const KC=M('#77776e',.6,0),kp=(s,x,y,w=16.6)=>{const g=G();g.add(rb(w+1.6,18.2,.8,1,HO,.006));at(g,rb(w,16.6,6,1.4,KC,.05),0,0,.4);const m=cap(s,Math.min(4.2,s.length<2?4.2:s.includes('\n')?1.9:2.6));at(g,m,0,0,6.95);P('npad',g,x,y,f,{press:.06})};
  const xx=[131,150.1,169.2,188.3];[['7','8','9','+/-\nEFF DISS'],['4','5','6','CLR\nAUTO\nTRANS'],['1','2','3','TRIM\nGPI\nENBL']].forEach((R,j)=>R.forEach((s,i)=>kp(s,xx[i],[82.8,63.7,44.6][j])));kp('0',131,25.5);kp('.',150.1,25.5);kp('ENTER',178.7,25.5,35.6)}
 done();
 function done(){for(const[m,f]of lit)m.traverse(o=>{if(o.isMesh&&o.material.emissive){o.material=o.material.clone();glow(o.material,f,.6)}})}
 /* ===== underside of the small panel, p. 69: x runs as in the drawing, which we read with the front edge on top ===== */
 function under(){const U=side(F,[1,0,0],[0,-1,0],[0,0,-1],[0,73.1,-Z0+6]),g=(x,y)=>[(x-767.5)*.7564,(858.5-y)*.7564];
  for(const[x,y]of[[247,776],[1264,776],[247,940],[1264,940]]){const[a,b]=g(x,y),o=G();o.add(cy(7.4,6,BLK,{top:6.8}));at(o,cy(4.6,.2,HO),0,0,6);P('feet',o,a,b,U,{zoom:8})}
  const[a,b]=g(1096,858),h=G();h.add(rb(75.6,80,.3,2,HO,0));at(U,h,a,b,.05);k.part('case',h,{zoom:20,n:[0,0,1]});at(U,ring(2,1.3,.4,NI),...g(1030,892),0);
  const w=G(),c=g(1117,858);w.add(rb(20,80,.5,.4,DK('#2a2d30',.7),.004));at(U,w,...c,.3);k.part('case',w,{zoom:20,n:[0,0,1]});
  const j=G();j.add(ring(5,3.5,2.6,'#3a3d40'));at(j,cy(3.5,.3,HO),0,0,.1);at(j,cy(1,2.6,NI),0,0,0);P('dcin',j,...g(1116,820),U,{zoom:5},.8);
  const r=RP.rj(17.7,14.5),e=G();r.rotation.z=Math.PI/2;e.add(r);P('lan',e,...g(1116,880),U,{zoom:5},.8);}
}
/* ===== system interface units: x to the right seen from the front, y up from the bottom of the case, z towards you, front panel at z = 0 ===== */
function unit(k,BIG){
 const{T,q,RP,G,NI,GOLD,at,bx,rb,cy,ring,M,DK,HO,LINE,WT,txt,side,poly,rect,lathe,many,star,inlet,ground}=kitBits(k);
 const H=BIG?175.7:44,DP=450,ft=BIG?16:16,F=k.group(null,0,(ft+.2)*q,DP/2*q),C=DK('#25282b',.75),FP=DK('#2c3034',.7),SIL=k.mat('#c6cacb',{metalness:.65,roughness:.3}),BK=k.mat('#c2c5c4',{metalness:.5,roughness:.4}),cs=[];
 const P=(id,o,x,y,f,opt={},z=0)=>{at(f,o,x,y,z);k.part(id,o,{zoom:5,...opt});return o},add=(o,x,y,z)=>{at(F,o,x,y,z);cs.push(o)};
 add(rb(440,H-1,DP-3,.8,C,.02),0,H/2,-DP);add(rb(439,H,3,1,FP,.02),0,H/2,-3);
 cs.forEach((c,i)=>k.part('ucase',c,{zoom:20,n:[.7,.5,.8],at:i?undefined:[180*q,H/2*q,(DP-3)*q]}));
 const f=(x,y)=>[(x-792)*.4068,((BIG?1204:502)-y)*.4068];
 for(const x of BIG?[330,1252]:[360,512,1222])for(const z of BIG||x!=512?[-45,-400]:[-45]){if(!BIG&&x==512)continue;const s=side(F,[1,0,0],[0,0,1],[0,-1,0],[f(x,0)[0],.4,z]);const o=G();o.add(cy(13,ft-1,DK('#121415',.9),{top:12}));at(o,cy(10.4,1.2,HO),0,0,ft-1.2);P('ufeet',o,0,0,s,{zoom:9})}
 /* front: round holes */
 {const v=[],g=G(),put=(x0,x1,y0,y1,skip)=>{for(let x=x0;x<=x1+.1;x+=8.86)for(let y=y0;y<=y1+.1;y+=8.86){if(skip&&skip(x,y))continue;const p=f(x,y);v.push([p[0],p[1],.12])}};
  if(BIG)put(295.5,1287,880,1172,(x,y)=>x>376&&x<490&&(y<950||y>994&&y<1075));else{put(302,382,430.5,475);put(508.5,632,430.5,475);put(760,1283,430.5,475)}
  const o=many(new T.CircleGeometry(1.42*q,12),k.mat('#050606',{roughness:1,metalness:0}),v);o.frustumCulled=false;g.add(o);const w=BIG?404:400,h=BIG?120:20,c=BIG?f(791,1026):f(792,452);at(g,k.mesh(new T.PlaneGeometry(w*q,h*q),k.mat('#000000',{transparent:true,opacity:0,depthWrite:false})),c[0],c[1],.05);at(F,g,0,0,0);k.part('ugrille',g,{zoom:BIG?14:10,at:[(BIG?60:90)*q,c[1]*q,0]})}
 for(const[s,x,y,ly]of BIG?[['A',434,917,881],['B',434,1042,1007]]:[['A',436,455,420],['B',686,455,420]]){const[X,Y]=f(x,y),[lx,l]=f(x-21,ly);const o=cy(2,.6,M('#5ee04a',.4,0));o.traverse(m=>{if(m.material?.emissive){m.material.emissive.set('#3fd22c');m.material.emissiveIntensity=.8}});P('ulamp',o,lx,l,F,{zoom:4});txt(F,'POWER '+s,lx+13,l,2.2,.12);
  const g=G(),fr=rect(33.8,21,2);fr.holes.push(rect(29.6,16.6,1,0,0,T.Path));g.add(k.ext(fr,1.8*q,DK('#121415',.7),.01));at(g,bx(29.6,16.6,.3,HO),0,0,.2);const r=rb(24,10.6,3.2,.6,DK('#141617',.5));r.rotation.y=.09;at(g,r,0,0,.7);at(g,bx(.5,3.4,.05,LINE),9.4,0,3.3);at(g,ring(1.7,1.3,.06,LINE),-8.6,0,5);P('upsw',g,X,Y,F,{press:.02,zoom:5})}
 if(BIG){const[x,y]=f(791,823),g=G();g.add(rb(420,12.2,1.2,.6,DK('#17191b',.6),.01));at(g,rb(246.5,3.6,.4,1.7,M('#5b9cff',.3,0)),0,0,1.2);g.children[1].traverse(m=>{if(m.material?.emissive){m.material.emissive.set('#2f6bff');m.material.emissiveIntensity=.8}});P('uled',g,x,y,F,{zoom:12})}
 /* rack ears */
 for(const e of[-1,1]){at(F,rb(21,H,5,1,DK('#202326',.7),.02),e*230.4,H/2,-5);
  for(const yc of BIG?[155,22]:[22]){const g=G();at(g,k.ext(rect(21.4,42.6,1),5*q,SIL,.02),0,0,-2.4);at(g,rb(9,29,3.2,.8,SIL,.03),-15,0,.6);at(g,bx(13,10,.3,HO),0,0,2.7);at(g,cy(4.8,1.4,SIL,{top:4.4}),-1.6,0,2.8);for(let i=0;i<3;i++){const o=bx(5,.9,.1,HO);o.rotation.z=i*Math.PI/3;at(g,o,-1.6,0,4.25)}if(e<0)g.rotation.z=Math.PI;P('uears',g,e*230.3,yc,F,{zoom:9})}}
 /* ===== rear, seen from behind ===== */
 const R=side(F,[-1,0,0],[0,1,0],[0,0,-1],[0,0,-DP]),B=(id,o,x,y,opt={},z=.9)=>P(id,o,x,y,R,{zoom:6,...opt},z),IK=BIG?'#191b1c':LINE,t=(s,x,y,h=1.7)=>txt(R,s,x,y,h,BIG?1.05:.12,IK);
 const d9=()=>RP.ds(17,8.9,9,12.6),d37=()=>RP.ds(55.4,8.9,37,31.8);
 if(!BIG){const p=(x,y)=>[(x-304.5)*1.131,(297.4-y)*1.131],b=(id,o,x,y,s)=>{const a=p(x,y);B(id,o,a[0],a[1],{},.2);if(s)t(s,a[0],a[1]-8.1)};
  b('stally',d9(),134.2,268,'SERIAL TALLY 2');b('stally',d9(),172.8,268,'SERIAL TALLY 1');[6,5,4,3,2,1].forEach((n,i)=>b('rem',d9(),211.5+38.68*i,268,'REMOTE '+n));
  b('tout',d37(),151.1,284.4,'TALLY/GPI OUT 19-36');b('tout',d37(),219.7,284.4,'TALLY/GPI OUT 1-18');b('tin',d37(),288.2,284.4,'TALLY/GPI IN 1-34');
  b('sbus',RP.bnc(),332.2,285.8,'S-BUS');b('mvs',RP.rj(18,11.8),355,284.9,'MVS');b('util',RP.rj(18,11.8),377,284.9,'UTIL');b('ref',RP.bnc(),399.8,285.8);b('ref',RP.bnc(),413.9,285.8);t('REF IN',(406.8-304.5)*1.131,5);
  B('ugnd',ground(),140.8,34,{},.2);for(const[x,s]of[[157.9,'B'],[195.9,'A']]){const o=inlet();o.rotation.z=.923;o.scale.setScalar(.84);const g=G();g.add(o);B('uac',g,x,22.3,{},.1);t(s,x+11,9.5,2.2)}return}
 at(R,rb(436,H-4,.5,1,C,.004),0,H/2,.1);
 const p=(x,y)=>[(x-304.4)*1.127,(614.3-y)*1.127],b=(id,o,x,y,s)=>{const a=p(x,y);B(id,o,a[0],a[1],{},1);if(s)t(s,a[0],a[1]-7.6,1.6)};
 for(let i=0;i<8;i++){const[x,y]=p(284.9,473.6+17.62*i);at(R,rb(294,18.6,.7,2,BK,.004),x,y,.2);for(const e of[-1,1])at(R,star(3.4,NI),x+e*143.4,y,.9)}
 for(let i=0;i<4;i++)[[204.7,'37-54'],[284.9,'19-36'],[365.1,'1-18']].forEach(([x,s])=>b('tout54',d37(),x,472.4+17.62*i,'TALLY/GPI OUT '+s));
 for(let i=0;i<3;i++)for(let j=0;j<6;j++){const y=542.9+17.6*i,x=187.7+38.88*j;i<2?b('rem6',d9(),x,y,'REMOTE '+(6-j)):b(j<2?'stally':'rem4',d9(),x,y,j<2?'SERIAL TALLY '+(2-j):'REMOTE '+(6-j))}
 b('tin68',d37(),204.7,595.7,'TALLY/GPI IN 35-68');b('tin68',d37(),273.4,595.7,'TALLY/GPI IN 1-34');b('sbus',RP.bnc(),314.9,597,'S-BUS');b('mvs',RP.rj(18,11.6),334.7,596.3,'MVS');b('util',RP.rj(18,11.6),356.7,596.3,'UTIL');b('ref',RP.bnc(),375.7,597);b('ref',RP.bnc(),389.8,597);t('REF IN',p(382.7,0)[0],p(0,597)[1]-7.6,1.6);
 for(const[y,s]of[[111,'A'],[46,'B']]){const o=inlet();o.rotation.z=Math.PI/2;const g=G();g.add(o);B('uac',g,159.3,y,{},.6);txt(R,s,159.3,y+29,2.4,.7,LINE)}
 B('ugnd',ground(),p(445.3,603.7)[0],p(0,603.7)[1],{},.6);for(let i=0;i<8;i++)txt(R,String(i+1),142.3,p(0,473.6+17.62*i)[1],2,.7,LINE);
 /* cover plates left and right */
 const g2=(x,y)=>[(x-622)*.3723,(529-y)*.3723];for(const a of[[[40,93],[118,93],[145,122],[145,300],[126,310],[126,342],[145,350],[145,488],[116,512],[40,512]],[[1130,88],[1200,88],[1200,505],[1118,505],[1103,488],[1103,300],[1094,290],[1094,262],[1103,252],[1103,118]]]){const c=k.ext(poly(a.map(v=>g2(...v))),.8*q,C,.004);at(R,c,0,0,.5);k.part('ucase',c,{zoom:20,n:[0,0,1]})}
 for(const[x,y]of[[84,197],[84,412],[112,104],[83,497],[1160,102],[1160,188],[1160,403],[1130,495]])at(R,star(3.4),...g2(x,y),1.3);
}
/* ===== menu panel MKS-X7011: F stands on its lower edge, x to the right, y up from the lower edge, z towards you, front at z = 0 ===== */
function menuPanel(k){
 const{T,q,RP,G,NI,GOLD,at,bx,rb,cy,ring,M,DK,HO,LINE,WT,txt,side,poly,rect,lathe,many,star,inlet,usbA}=kitBits(k);
 const C=DK('#151719',.82),BK=DK('#1b1d1f',.9),CAP=DK('#141618',.62),CW=M('#b4b6b2',.6,0),INK='#17191a',F=G();
 F.rotation.x=-.5;at(k.group(null,0,1.2,0),F,0,0,0);
 const P=(id,o,x,y,opt={},z=0,f=F)=>{at(f,o,x,y,z);k.part(id,o,{zoom:5,...opt});return o};
 /* a shell between rectangles [half width, y0, y1, z] */
 const shell=(a,m)=>{const v=[],f=(p,r,s,t)=>v.push(...p,...r,...s,...p,...s,...t),c=([w,y0,y1,z])=>[[-w,y0,z],[w,y0,z],[w,y1,z],[-w,y1,z]].map(p=>p.map(n=>n*q));for(let i=0;i+1<a.length;i++){const A=c(a[i]),B=c(a[i+1]);for(let j=0;j<4;j++){const n=(j+1)%4;f(A[n],A[j],B[j],B[n])}}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();m=m.clone();m.side=2;return k.mesh(g,m)};
 const cs=[];
 /* front frame with the sunk screen */
 {const f=rect(424,213,2.6,0,106.5);f.holes.push(rect(250,186,.6,38.1,107.8,T.Path));const o=k.ext(f,13*q,C,.03);cs.push(P('mcase',o,0,0,{zoom:14,n:[-.4,-.3,1],at:[-150*q,20*q,13*q]},-13))}
 {const f=G();f.add(shell([[125,14.8,200.8,0],[105,29.8,185.8,-4]],C));at(f,shell([[105,29.8,185.8,-4],[105,29.8,185.8,-4.8]],HO),0,0,0);at(F,f,38.1,0,0);k.part('mcase',f,{zoom:14})}
 const sc=k.screen(208*q,155*q,1100,TOPLIST);P('mdisp',sc,38.1,107.8,{zoom:9},-4.7);
 /* buttons */
 const X=[-188,-167.8,-150,-131.9,-114],Y=[177.6,160.4,143,125.7,108.4,91.2,74,56.8,39.5];
 MPK.forEach((r,j)=>r.forEach((s,i)=>{if(s==null)return;const g=G(),b=rb(12,12,3.4,1.3,CW,.03);g.add(rb(14.9,14.9,.9,1.4,HO,.006));at(g,b,0,0,.4);if(s){const l=s.split('\n'),h=Math.min(2,l.length>2?1.7:9,10.4/Math.max(...l.map(a=>a.length))*1.45);l.forEach((a,n)=>{const m=RP.tx(a,h*1.36,{color:INK});m.scale.x=.88;at(g,m,0,((l.length-1)/2-n)*h*1.5,4.35)})}P(!s?'mspare':j>6?'mpref':i?'mtop':s=='HOME'?'mhome':'msub',g,X[i],Y[j],{press:.03})}));
 /* knobs and the lines from the screen to them */
 [[154.8,142],[127.4,121],[100.1,99.5],[72.6,79.3],[45.2,58.5]].forEach(([y,y2])=>{const l=(x0,y0,x1,y1,z0)=>{const d=Math.hypot(x1-x0,y1-y0),o=bx(d,.7,.06,LINE);o.rotation.z=Math.atan2(y1-y0,x1-x0);at(F,o,(x0+x1)/2,(y0+y1)/2,z0)};l(169.3,y,164.8,y,.06);
  {const d=Math.hypot(18.4,y-y2),o=bx(d,.7,.06,LINE),g=G();o.rotation.z=Math.atan2(y-y2,18.4);g.add(o);at(F,g,155.2,(y+y2)/2,-1.75);g.rotation.y=-Math.atan2(4,20)}
  const g=G();g.add(cy(7.1,.5,HO));at(g,cy(6.4,13.5,CAP,{top:5.9}),0,0,.4);for(let i=0;i<8;i++){const a=i*Math.PI/4+.4;at(g,cy(1.2,12.6,CAP,{top:1,seg:14}),Math.cos(a)*5.8,Math.sin(a)*5.8,.4)}at(g,cy(5.9,.7,CAP,{top:5.2}),0,0,13.8);P('mknob',g,179.8,y,{turn:1})});
 /* back: tray, then the thicker middle with the channel for the cables */
 const back=(o,at0)=>{at(F,o,0,0,0);k.part('mcase',o,{zoom:14,n:[0,0,-1],at:at0})};
 back(shell([[208,1,212,-13],[201.5,1.4,211.6,-20],[195.2,9.6,203.4,-32]],BK));
 {const f=rect(390.4,193.8,2,0,106.5);f.holes.push(poly([[-45.8,9.7],[45.8,9.7],[45.8,113.3],[-45.8,113.3]],T.Path));back(k.ext(f,.6*q,BK,0));F.children[F.children.length-1].position.z=-32.3*q}
 /* channel floor and walls */
 at(F,bx(96,111,.6,BK),0,57.8,-22.7);for(const e of[-1,1]){at(F,bx(2.4,106,10.4,BK),e*46.7,61.3,-27.4)}
 {/* hump: one half, mirrored */
  const V=[[138,52.2,-32],[138,193,-32],[134,55.2,-36.5],[134,190.2,-36.5],[51,57,-32],[51,186.2,-32],[51,59.6,-46],[51,183.6,-46]],T3=[[0,1,3,2],[2,3,7,6],[0,2,6,4],[1,5,7,3]];
  for(const e of[-1,1]){const v=[];for(const[a,b,c,d]of T3)for(const i of[a,b,c,a,c,d]){const p=V[i];v.push(e*p[0]*q,p[1]*q,p[2]*q)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=BK.clone();m.side=2;back(k.mesh(g,m));
   /* the wall beside the channel, with the round finger notch */
   at(F,bx(4.6,54,14,BK),e*48.5,86.5,-39);at(F,cy(5.6,23,BK),e*48.5,94.2,-46)}
  const o=k.ext(poly([[-51,113.3],[51,113.3],[51,183.6],[-51,183.6]]),23*q,BK,0);at(F,o,0,0,-46);k.part('mcase',o,{zoom:14,n:[0,0,-1]});
  const e=k.ext(poly([[183.6,-46],[186.4,-32],[183.6,-32]]),102*q,BK,0),g=G();e.rotation.set(Math.PI/2,Math.PI/2,0);g.add(e);at(F,g,-51,0,0)}
 /* connectors in the hollow at the lower edge (manual p. 70); they point down */
 {const D=side(F,[1,0,0],[0,0,1],[0,-1,0],[0,113.3,-34]);at(D,bx(91.6,23,.6,DK('#17191a',.7)),0,-.4,0);
  const j=G();j.add(ring(5.2,3.6,3,HO));at(j,cy(3.6,.4,HO),0,0,.1);at(j,cy(1,4,NI),0,0,0);P('mdc',j,-15.8,1.6,{n:[0,-.47,.9]},.4,D);
  P('mgnd',star(2.6,NI),-1,.4,{n:[0,-.47,.9]},.4,D);P('mlan',RP.rj(17,14),21.2,1.2,{n:[0,-.47,.9]},.4,D)}
 /* USB socket on the left side */
 {const L=side(F,[0,0,1],[0,1,0],[-1,0,0],[-204,0,0]);const h=rb(12.6,15.4,3.4,.6,HO);at(L,h,-22,60.7,-.6);const u=usbA();u.rotation.z=Math.PI/2;const g=G();g.add(u);P('musba',g,-22,60.7,{n:[-1,0,-.1]},2.6,L)}
}
/* the buttons of the menu panel, user's guide p. 53; null = no button there, '' = no text */
const MPK=[['HOME','M/E\n1','M/E\n2','M/E\n3','P/P'],['SUB\nMENU\nSITE','FRAME\nMEM','COLOR\nBKGD','AUX','CCR'],[null,'COPY\nSWAP','MISC','STATS',''],[null,'DME','GLB\nEFF','',''],[null,'RTR','','DEV','MCRO'],[null,'KEY\nFRAME','EFF','SNAP\nSHOT','SHOT\nBOX'],[null,'FILE','USER\nSETUP','ENG\nSETUP','DIAG'],[null,'PREFS\n1','PREFS\n2','PREFS\n3','PREFS\n4'],[null,'PREFS\n5','PREFS\n6','PREFS\n7','PREFS\n8']];
/* the top menu list, p. 55 */
const TOPL=[['M/E\n1','M/E\n2','M/E\n3','M/E\n4','M/E\n5','P/P'],['FRAME\nMEM','COLOR\nBKGD','AUX','CCR'],['COPY\nSWAP','MISC','STATS',''],['DME','GLB\nEFF','',''],['RTR','','DEV','MCRO'],['KEY\nFRAME','EFF','SNAP\nSHOT','SHOT\nBOX'],['FILE','USER\nSETUP','ENG\nSETUP','DIAG']];
const TOPLIST=(c,W,H)=>{c.fillStyle='#0c0b12';c.fillRect(0,0,W,H);c.textAlign='center';c.textBaseline='middle';const f=W/218,F=n=>c.font='600 '+n*f+'px "Barlow Semi Condensed",Arial,sans-serif';TOPL.forEach((r,j)=>r.forEach((s,i)=>{const x=(8+i*34)*f,y=(16+j*21)*f,w=30.5*f,h=15.5*f;c.fillStyle='#31524f';c.fillRect(x,y,w,h);c.fillStyle='#4a706c';c.fillRect(x,y,w,1.4*f);c.fillStyle='#e6eeee';F(5.2);const l=s.split('\n');l.forEach((a,n)=>c.fillText(a,x+w/2,y+h/2+(n-(l.length-1)/2)*5.6*f))}));[['System Shutdown',79],['Menu Shutdown',142]].forEach(([s,y])=>{c.fillStyle='#4b3a72';c.fillRect(181*f,(y-5)*f,31*f,19*f);c.fillStyle='#e6e2f0';F(4);c.fillText(s,196.5*f,y*f)})};

const PVW={three:{n:'Overview',az:-16,el:42,d:62,t:[0,2,0]},top:{n:'From above',az:0,el:87.4,d:58,t:[0,2,0]},left:{n:'Cross-points',az:0,el:72,d:36,t:[-11,2,0]},pads:{n:'Cross-point pads',az:0,el:78,d:15,t:[.7,2.2,4.8]},trans:{n:'Transition block',az:0,el:66,d:14,t:[7.4,2.2,7.3]},flexi:{n:'Flexi Pad',az:0,el:78,d:9,t:[14.8,2.2,7.3]},right:{n:'Right side',az:0,el:80,d:28,t:[20.6,2,0]},key:{n:'Key control',az:0,el:78,d:10,t:[21,2.2,-7.3]},dev:{n:'Device control',az:0,el:78,d:10,t:[21,2.2,-2.4]},num:{n:'Number buttons',az:0,el:78,d:10,t:[21,2.2,7.3]},front:{n:'Front edge',az:0,el:6,d:60,t:[0,1,0]}},
AV={three:{n:'Overview',az:-16,el:46,d:34,t:[0,1.4,0]},top:{n:'From above',az:0,el:87.4,d:32,t:[0,1.4,0]},left:{n:'Buttons, left',az:0,el:78,d:14,t:[-9,2.2,0]},pads:{n:'Cross-point pad',az:0,el:78,d:10,t:[11,2.2,0]},under:{n:'Underside',az:0,el:-84,d:32,t:[0,1,0]},con:{n:'Connectors',az:0,el:-84,d:8,t:[8.6,.3,0]}},
MV={three:{n:'Overview',az:-24,el:22,d:21,t:[0,4,-1.4]},front:{n:'Front',az:0,el:28.6,d:18,t:[0,4.2,-1.6]},keys:{n:'Buttons',az:0,el:28.6,d:10,t:[-4.9,4.2,-1.6]},back:{n:'Back',az:180,el:-28,d:18,t:[0,4.2,-1.6]},con:{n:'Connectors',az:180,el:-62,d:9,t:[0,3.2,-1.8]},side:{n:'Left side',az:-90,el:0,d:17,t:[0,4,-1.4]}},
RV=h=>({three:{n:'Overview',az:24,el:18,d:h>2?34:29,t:[0,h,0]},front:{n:'Front',az:0,el:0,d:h>2?27:25,t:[0,h,0]},rear:{n:'Back',az:180,el:0,d:h>2?27:25,t:[0,h,0]},con:{n:'Connectors, left',az:180,el:0,d:15,t:[4,h,0]},con2:{n:'Connectors, right',az:180,el:0,d:14,t:[-4,h,0]},side:{n:'Side',az:90,el:0,d:28,t:[0,h,0]}});
const url='https://archive.org/download/sony-pdf-repository-b90b99274d84/MVS-8000X7000X%20System.pdf',IMU='https://www.manualslib.com/manual/2106324/Sony-Icp-X7000.html';
const task=(n,say,steps,c,go,p,m=PN)=>({n,say,steps,c,go,p,m});
const T0='Sony MVS-8000X and MVS-7000X',SI='A box in the rack that connects recorders, tally lights and routers to the switcher. ';
Guide({title:T0,maker:'Sony',intro:'Large live switchers for studios and broadcast trucks. This is the ICP-X7000 control panel with four banks. Click any part to see what it does.',example:'dissolve',
 models:[{id:'panel',n:'ICP-X7000 panel',over:{title:T0+': ICP-X7000 control panel'}},
 {id:'aux',n:'AUX panel',over:{title:T0+': AUX panel',intro:'A separate ICP-X7000 panel to choose what goes to monitors and other outputs. Click any part to see what it does.',example:'aux',views:AV,center:[0,1.4,0],dist:34}},
 {id:'x7011',n:'MKS-X7011 menu panel',over:{title:T0+': MKS-X7011 menu panel',intro:'A touch screen with buttons and knobs for the menus. Click any part to see what it does.',example:'favorites',views:MV,center:[0,4,-1.4],dist:19}},
 {id:'x7700',n:'MKS-X7700 interface unit',over:{title:T0+': MKS-X7700 system interface unit',intro:SI+'This is the large one, with room for option boards.',example:'tally',views:RV(3.4),center:[0,3.4,0],dist:29}},
 {id:'x2700',n:'MKS-X2700 interface unit',over:{title:T0+': MKS-X2700 system interface unit',intro:SI+'This is the small one.',example:'tally',views:RV(1.3),center:[0,1.3,0],dist:27}}],
 manual:{name:"MVS-8000X/7000X System User's Guide (PDF)",url,date:'Sony, 2015, software version 12.50. This copy is hosted by the Internet Archive',note:'Sizes and weights come from Sony\'s installation manual for the ICP-X7000. The colours follow product pictures.'},
 groups:[{id:'xpt',n:'Choosing pictures',zoom:9},{id:'tr',n:'Transitions',zoom:7},{id:'ikey',n:'Keys on their own',zoom:6},{id:'flex',n:'Flexi Pad',zoom:7},{id:'key',n:'Key control',zoom:7},{id:'dev',n:'Device control',zoom:7},{id:'util',n:'Utility and shotbox',zoom:8},{id:'num',n:'Number buttons',zoom:7},{id:'mp',n:'Menu panel',zoom:7},{id:'ctl',n:'Control and tally connections',zoom:7},{id:'con',n:'Connections',zoom:7},{id:'pow',n:'Power',zoom:6},{id:'unit',n:'Case',zoom:24}],
 views:PVW,center:[0,2,0],floor:-.02,dist:60,controls,build,start:{n:'Pick a part',what:'Drag to turn the model. Click a button, knob or connector to read what it does. The buttons below the model show each part. Above it you can choose between the panels and the interface units. Further down is a copy of the menus that works.'},
 tasks:[
 task('Put another picture on air at once','cut, switch camera, take camera 2, hot cut, andere camera, schakelen',['Press the source in the third row of the program/preset bank. It cuts at once.','Or choose the source in the fourth row first, and then press CUT in that bank.'],['ap','bp','cut'],0,[32,33,38]),
 task('Dissolve to another picture','mix, crossfade, fade to camera, overvloeien, dissolve',['Press BKGD in the transition block of the bank.','Choose the new source in the fourth row.','Press MIX.','Press AUTO TRANS, or move the fader lever.'],['next','bp','type','auto','lever'],0,[33,37,38]),
 task('Do a wipe','wipe pattern, slide, veeg, schuif',['Press BKGD and choose the new source.','Press WIPE, or DME WIPE for a wipe that moves the picture.','Choose the pattern in the menu, M/E-1, Wipe, Main Pattern.','Press AUTO TRANS, or move the fader lever.'],['type','next','wdir','auto'],'1151',[37,131]),
 task('Change how long a transition takes','transition speed, slower fade, faster, duration, rate, snelheid, langer, korter',['Press TRANS RATE on the Flexi Pad of the bank.','Type the time on the screen buttons: three digits for frames.','Press ENTER.'],['mode','recall','rate'],'3231',[87,187]),
 task('Fade to black','ftb, black screen, end of show, zwart, uitfaden',['First give the Fade To Black command to a button, such as a memory button of the utility block.','Press that button. It turns red when the picture is black.'],['umem','umode'],'1471',98),
 task('Put a title or logo in the picture','key on, lower third, graphics, dsk, overlay, titel, logo, ondertitel',['Choose the source of the key in the first or second row.','Set the kind of key in the menu, Key, Type, or in the key control block.','Press the ON button of the key to cut it in, or its AUTO TRANS button to fade it in.'],['row1','kset','kon','ktrans'],'1111',[32,38,118]),
 task('Take a title or logo out','key off, remove graphics, titel weg',['Press the ON button of the key that is lit. It cuts out.','Or press its AUTO TRANS button.'],['kon','ktrans'],0,[38,39]),
 task('Make a green screen key','chroma key, blue screen, virtual, green screen, blauw scherm',['Choose the bank and the key in the key control block.','Press the button under CRK.','Adjust the key in the menu, Key, Type, Chroma Adjust. Start with the automatic adjustment.'],['kdel','kset'],'1111.1',[107,118]),
 task('Set the clip and gain of a key','key adjust, edges dirty, clip gain density, sleutel instellen',['Choose the bank and the key in the key control block.','Press the button of the kind of key, such as LUM.','Turn the knobs. The displays show the names and values.'],['kdel','kset','kknob'],'1111',118),
 task('Put a border or shadow around a key','edge, outline, drop shadow, rand, schaduw',['Choose the key in the key control block.','Press the button under SHFT to see the second set of functions.','Press BDR, DROP BDR, SHDW or SOFT EDGE and turn the knobs.'],['kdel','kset','ksdisp','kknob'],'1112',[41,120]),
 task('Show the key signal','show key, check matte, preview key, sleutel bekijken',['Choose the key in the key control block.','Hold SHOW KEY. The preview output shows the key signal.'],['kdel','kfun'],0,42),
 task('Change which key lies in front','key priority, layer order, bring to front, volgorde, voorgrond',['Turn KEY PRIOR off to change the order of now, or on for after the transition.','Hold PRIOR SET and press the key that must come to the front.'],['priorset','next','tdisp'],'1173',[82,83]),
 task('Copy a key to another key','duplicate key, copy m/e, sleutel kopieren, instellingen kopieren',['Open Copy/Swap, Key in the menu.','Choose what to copy and where it goes.','Press Copy. Undo goes back.'],['kdel'],'3112',186),
 task('Make a picture in picture','pip, resize key, two box, small picture, beeld in beeld, verkleinen',['Put the picture on a key.','Press the button of the bank in the device control block, and then the resizer of that key, such as K1RSZ.','Press RSZR ON and LOC SIZE.','Move the picture with the trackball. Turn the ring to change its size.'],['dmode','dch','dop','ball','zring'],'1115',[43,44,45,122]),
 task('Move or turn a picture in 3D','dme, digital effects, rotate, perspective, spin, draaien',['Press DME in the device control block and choose the channel.','Press LOC XYZ to move the picture or ROT to turn it.','Use the trackball and the ring.'],['dmode','dch','dop','ball','zring'],'4111',[44,45,229]),
 task('Try a transition first','preview transition, rehearse, test, oefenen, uitproberen',['Give TRANS PVW to a button of the transition block in the Setup menu. It is not there at first.','Press it and do the transition. Only the preview output shows it.'],['spare','lever'],'7334',92),
 task('Fix a lever that does nothing','fader not in sync, non sync, t-bar does not work, hendel doet niets',['Look at the lamps beside the lever. Lamps at both ends show that the lever and the transition are not in step.','Move the lever to an end to bring it back in step.'],['fstat','lever'],0,[90,92]),
 task('Reach more sources than 35','shift, input 36, second page, more inputs, meer bronnen',['Hold SHIFT at the end of the row and press the button. That gives numbers 36 to 70.','SHIFT ALL on the pad does it for all rows, if you put it there.'],['ap','bp','pad'],0,[33,76]),
 task('Keep my sources when I recall a snapshot','crosspoint hold, lock source, bron vasthouden',['Press XPT HOLD on the cross-point pad for that row.'],['pad'],0,[33,35]),
 task('Save the settings of a bank','snapshot, store setup, save look, instellingen bewaren',['Press SNAPSHOT on the keypad block and choose the region, such as M/E 1.','Press STORE and type a number.'],['nmode','nreg','nfun','npad'],'1177',338),
 task('Use saved settings','recall snapshot, load look, snapshot oproepen',['Press SNAPSHOT on the Flexi Pad of the bank.','Choose a bank of memories, such as BANK 0.','Press the memory button. UNDO goes back.'],['mode','fbank','recall','undo'],'1177',[40,341]),
 task('Save the settings of a key','key snapshot, key preset, key bewaren',['Press KEY on the Flexi Pad.','Choose the key. There are four memories for each key.'],['mode','recall'],0,129),
 task('Do several things with one button','shotbox, macro, automate, sequence, automatisch, meerdere dingen tegelijk',['For snapshots and effects together, press SHOTBOX on the Flexi Pad and then the memory button.','For a series of button presses, press MCRO and then the memory button.'],['mode','recall'],0,[352,363]),
 task('Let a macro run when I press a source','macro attachment, link macro, macro aan knop koppelen',['Recall the macro first.','Link it to the source button. The manual describes this from page 373.','Turn MACRO ATTACH ENABLE on, on the pad.'],['pad','mode'],0,[35,373]),
 task('Freeze a picture and keep it','still store, freeze frame, frame memory, screenshot, stilstaand beeld',['Open Frame Memory, Still, Freeze/Store.','Choose the frame memory and freeze the picture.','Store it as a file. A frozen picture is lost after a power off.'],['row1'],'2512',[164,165]),
 task('Show a still','recall still, load picture, foto tonen, still oproepen',['Open Frame Memory, Still, Recall.','Choose the frame memory and the picture.'],['row1'],'2511',165),
 task('Play a clip','video clip, animation, play movie, filmpje afspelen',['Recall the clip in Frame Memory, Clip, Recall.','Press Play on the Play page. Or press DEV in the device control block.'],['dmode','zring'],'2522',[170,171]),
 task('Control a recorder from the panel','vtr, disk recorder, play, cue, recorder bedienen',['Press DEV in the device control block.','Choose the recorder with a channel button.','Play, stop and search with the operation buttons and the ring.'],['dmode','dch','dop','zring'],'7325',[43,295]),
 task('Give a source a name','label input, source name, rename camera, naam van ingang',['Open Engineering Setup, Panel, Xpt Assign, and there Src Name/Src Color.','Choose the source and type the name. It can have 16 characters.'],['names'],'7322.6',[78,420]),
 task('Choose which source is on which button','assign inputs, button order, crosspoint assign, map, knoppen indelen',['Open Engineering Setup, Panel, Xpt Assign.','Choose a table, the number of the button and the source. Press Set.'],['ap','names'],'7322',[420,421]),
 task('Block a source button','inhibit, lock crosspoint, prevent mistake, knop blokkeren',['Put XPT INHBT SET on the cross-point pad in the Setup menu.','Hold it and press the button that you want to block.','Do the same again to free it.'],['pad','ap'],'7326.14',[77,78]),
 task('Show the safe area','safe title, title safe, safe zone, kader, veilige zone',['Open Misc, Safe Title.','Choose the output and turn Safe Title on.'],['dmode'],'3221',187),
 task('Fill the sides of a 4:3 picture','side flags, pillarbox, black bars, zwarte balken',['Open Misc, Enable, Side Flags and turn them on for the background of the bank.'],['ap'],'3213',[187,201]),
 task('Set the video format','1080i, 720p, 50 or 59.94, resolution, beeldformaat, 4k',['Open Engineering Setup, System, Format.','Choose the format and press Execute. You lose the pictures in the frame memory.'],['case'],'7313',399),
 task('Turn the system off safely','shutdown, power off, close down, afsluiten, uitzetten',['Press System Shutdown in the top menu list.','Press Yes. The control station closes first, and then the menu.','Turn off the power when the menu screen is black.'],['case'],'act:top',65),
 /* AUX */
 task('Choose what goes to an AUX output','aux bus, monitor output, record output, aux uitgang',['Press the AUX bus in the first row.','Press the source in the third row.','Give the bus a connector in Engineering Setup, Switcher, Output, Output Assign.'],['ax1','ax3'],'7333.1',[50,454],AX),
 task('Mix between two pictures on an AUX output','aux dissolve, aux fade, aux mix, aux overvloeien',['Join two AUX buses first, in Engineering Setup, Switcher, Output, Aux Mix.','Use the AUX MIX button on the pad.'],['ax1','ax3','pad'],'7333.12',[98,455],AX),
 task('Control two outputs at the same time','2nd delegation, second delegation mode, twee uitgangen',['Press 2ND DELG on the pad.','Choose the first output in the first row and its source in the third row.','Choose the second output in the second row and its source in the fourth row.'],['pad','ax1','ax2','ax3','ax4'],0,[50,51],AX),
 task('Switch a router from this panel','router mode, destination source, matrix, kruisschakelaar',['Press RTR MODE on the pad.','Choose the destination in the first or second row.','Choose the source in the third or fourth row.'],['pad','ax1','ax3'],'7323.1',52,AX),
 /* menu panel */
 task('Open a menu page by its number','page number, jump to menu, menu nummer',['Press the page number at the top left of the menu screen.','Type the number and press Enter.'],['mdisp'],'act:win',[58,62],MN),
 task('Put a setting back to standard','default, reset value, undo change, standaard terugzetten',['Press Default Recall at the bottom left of the menu screen.','Press the setting, or a button on the left for the whole function.'],['mdisp'],'1111',63,MN),
 task('Make a shortcut to a menu page','favorites, bookmark, snelkoppeling, favoriet',['Open the page. Press the page number at the top left.','Press Add Favorite. The page is now a button in the Shortcut menu, behind the HOME button.'],['mhome'],'0021',[63,64],MN),
 task('Change what a menu button opens','assign top menu button, custom button, prefs, knop instellen',['Open Engineering Setup, Panel, Config, Link/Program Button, Menu Panel for the menu buttons.','The PREFS buttons are set in Engineering Setup, Panel, Prefs/Utility.'],['mtop','mspare','mpref'],'7321.19',[419,426],MN),
 task('Connect the menu panel','cable, network, poe, menu panel no picture, aansluiten',['Connect the LAN connector to the Ethernet switch of the system.','Connect the AC adaptor. You can leave it out if the switch gives PoE+ power.'],['mlan','mdc'],0,70,MN),
 task('Save the settings to a USB stick','backup, save setup, export, usb stick, reservekopie',['Put the USB stick in the DEVICE connector on the side.','Open File and the kind of data.','Choose the stick as the device, choose what to save and press Save.'],['musba'],'7111',[70,386],MN),
 /* units */
 task('Send tally to the cameras','tally light, red light, on air lamp, rood lampje',['Connect a TALLY/GPI OUT connector, or SERIAL TALLY.','Set them in Engineering Setup, Router/Tally.'],['stally'],'7366',68,UN),
 task('Synchronise the unit','genlock, reference, sync, black burst, synchroniseren',['Connect the sync signal to REF IN. Put the terminator on the other REF IN connector.'],['ref'],0,68,UN),
 task('Connect a recorder','vtr, disk recorder, vdcp, 9-pin, recorder aansluiten',['Connect it to a REMOTE connector.','Set the kind of device in Engineering Setup, Panel, Device Interface.'],[],'7325',[68,295],UN),
 task('Find out what is wrong','alarm, red lamp, no power, error log, storing, rode lamp',['Look at the lamps of the power supplies. Red means a fault in the fan or the 12 V output. No light means a fault in the supply.','Look in the menu, Diag, Error Info, Error Status.'],['ulamp','upsw'],'7411',66,UN)],
 menus:{frame:'menu.html',title:'Menu screen',intro:'This is a working copy of the menus. Press the page number at the top left to jump to a page. The manual shows 39 of the pages, and those look as in the manual. The other pages are plain lists of what the manual describes.',tabs},
 modelNote:'The 3D models are built to scale from the drawings in Sony\'s User\'s Guide and the sizes in Sony\'s installation manual. The colours follow product pictures. No maker logos are shown.',
 unsure:['The colours of lit buttons on the models. They follow product pictures and show one moment of use.','The height of the panel, about 67 mm, and the shape of the box below it. The installation manual gives the heights without saying where they are measured.','The exact curve of the fader and its lever.','Which way round the underside of the AUX panel lies. The manual does not say which edge is the front.','The depth of the two interface units. We found no size for it, so the model uses 450 mm.','The depth of the menu screen in its frame.'],
 gaps:['The processor of the MVS-8000X and MVS-7000X is not in this guide. The manual sends you to a separate operation manual for it (page 66).',
 'The displays and the screen buttons are empty where the manual draws them empty. In real use they show your own names.',
 'This model has four banks and 36 buttons in a row, as in the example on page 31. Real panels can have fewer banks, other modules, or another order.',
 'The connectors under the large panel are DC IN and LAN, as on the AUX panel. The manual draws them on the small panel only, so the large model leaves them out.',
 'On the MVS-8000X, M/E-5 can\'t be used, also where the menus show it. Page 519 lists the pages that are off. For M/E-4 only the premium inputs 1 to 20 work as key signals.',
 'The text on page 68 says that the TALLY/GPI connectors have 25 pins, but the drawing on page 67 shows 37.',
 'The extension adaptor MKS-X7075 has the same two connectors as the control panel (page 69). It has no buttons, so it has no model here.',
 'Pictures of stills and clips are left out, so those boxes are black.',
 'Values in the pictured pages are the examples in the manual, not standard settings.',
 'What you do on the 3D panel does not change the menu copy.'],
 sources:[{n:'Sony MVS-8000X/7000X System User\'s Guide (hosted by the Internet Archive)',url},{n:'Sony ICP-X7000 Installation Manual, for sizes and weights (hosted by ManualsLib)',url:IMU}]});
}
