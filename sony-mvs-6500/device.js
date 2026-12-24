/* Sony MVS-6500 series: ICP-6520, ICP-6530, ICP-6511, MVS-6520, MVS-6530. Source: MVS-6500 System User's Guide, Sony 2012. Printed page = PDF page. */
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

const A=['icp6520','icp6530'],A3=['icp6530'],M1=['icp6511'],B=['mvs6520','mvs6530'];
const ON=[['Lit','Chosen'],['Off','Not chosen']],AS='What each button of this row does is set in the menus, so the buttons have no text.';
const RD=[['Red','The picture is in the final output'],['Amber','The picture is not in the final output'],['Flashes amber','The button is blocked']];
const Bt=(id,n,label,g,what,p,x={})=>({id,n,label,g,m:A,what,p,...x}),R=(id,n,label,g,what,p,x={})=>({id,n,label,g,m:B,what,p,...x}),N=(id,n,label,g,what,p,x={})=>({id,n,label,g,m:M1,what,p,...x});
const controls=[
/* cross-points */
Bt('row1','First row: choose what the second row does','1st row','xpt','Chooses a key, AUX, utility or frame memory bus, or a function. The second row then works for that choice.',[27,28,331],{use:AS+' Hold a key button here and press a source in the second row to choose the source of that key.',k:'aux bus delegation key bus utility shotbox bovenste rij',go:'7326.13'}),
Bt('row2','Second row: source of the chosen bus','2nd row','xpt','Chooses the picture for the bus that you picked in the first row.',[27,54],{use:'With a UTIL/SBOX button lit in the first row, these buttons recall shotboxes or carry out utility functions.',k:'aux source key source crosspoint bron kiezen'}),
Bt('bgA1','M/E-1 background A row','M/E-1 background A','xpt','Chooses the background that M/E-1 shows now.',[27,54,56],{pos:RD,k:'mix effect program row crosspoint input kiezen'}),
Bt('bgB1','M/E-1 background B row','M/E-1 background B','xpt','Chooses the background that M/E-1 shows after the next transition.',[27,54,56],{pos:RD,k:'mix effect preset next row crosspoint'}),
Bt('bgA2','M/E-2 background A row','M/E-2 background A','xpt','Chooses the background that M/E-2 shows now.',[25,26,27,56],{m:A3,pos:RD,k:'mix effect program row crosspoint input kiezen'}),
Bt('bgB2','M/E-2 background B row','M/E-2 background B','xpt','Chooses the background that M/E-2 shows after the next transition.',[25,26,27,56],{m:A3,pos:RD,k:'mix effect preset next row crosspoint'}),
Bt('pgm','Program row of the PGM/PST bank','Program row','xpt','Chooses the picture that is on air now. A press here cuts straight to that picture.',[27,54,56],{pos:RD,k:'program pgm on air live hot cut uitzending crosspoint'}),
Bt('pst','Preset row of the PGM/PST bank','Preset row','xpt','Chooses the picture that comes on air with the next transition.',[27,54,56],{pos:RD,k:'preview preset pst next voorvertoning crosspoint'}),
Bt('reent','Re-entry buttons','M/E1, PGM','xpt','Use the output of another bank as a source on this bank.',[27,54],{use:'For example, press M/E1 in the preset row to bring the picture that you made on M/E-1 on air with the next transition. The manual shows no text on the middle button.',k:'reentry cascade bank output source mix effect'}),
Bt('xshift','SHIFT buttons at the end of the rows','SHIFT','xpt','Hold SHIFT to reach button numbers 24 to 46 with the same buttons.',[29,55],{use:'If the last button switches the side flags, SHIFT moves one place to the left.',k:'more inputs second page shift'}),
Bt('dshift','SHIFT button of the bank','SHIFT','xpt','Shows the names of the higher button numbers, or works as SHIFT for all rows of the bank.',28,{use:'You choose which of the two in the Setup menu.',k:'more inputs second page names'}),
Bt('names','Source name displays','Name displays','xpt','Show the name of the signal on each cross-point button.',[29,56,321],{pos:[['1ST ROW DSPLY and 2ND ROW DSPLY off','Names of the A and B rows'],['1ST ROW DSPLY on','Names of the buses or functions in the first row'],['2ND ROW DSPLY on','Names of the sources or functions in the second row']],use:'Hold SHIFT to see the names of the higher numbers.',k:'label mnemonic input name naam bron scribble',go:'7322.6'}),
Bt('rowdsp','Display buttons','1ST ROW DSPLY, 2ND ROW DSPLY','xpt','Choose which names the displays show: those of the first row or those of the second row.',29,{use:'With both off you see the names of the A and B rows.',k:'names label display'}),
Bt('keybtn','KEY button','KEY','xpt','Hold it and press a button in the second row to choose the key signal of a source, not its picture.',[29,333],{k:'key signal source matte'}),
Bt('hold','XPT HOLD buttons','XPT HOLD','xpt','Keep the chosen sources as they are when you recall a snapshot or an effect.',[28,347],{use:'There is one for each row. For the key row, the Setup menu decides if the button also holds the settings of the key.',k:'crosspoint hold lock source snapshot recall vasthouden'}),
Bt('banksel','Bank selection buttons','M/E1 SEL, P/P SEL','xpt','Swap this whole bank with the bank that you press.',[28,55],{use:'If you press M/E1 SEL on the PGM/PST bank, the two banks change places. The manual shows no text on the middle button.',k:'swap banks m/e exchange delegate verwisselen'}),
Bt('bankdisp','Bank name display','M/E bank display','xpt','Shows which bank these buttons work for, in four characters.',[28,55],{k:'bank name label'}),
Bt('auxmix','AUX MIX button','AUX MIX','xpt','Lets you mix between two AUX buses.',[29,71],{use:'Choose the AUX bus in the first row and the picture of now in the second row. Turn AUX MIX on and press the new picture. The two buses must be joined first, in Engineering Setup, Switcher, Output, Aux Mix.',k:'aux dissolve transition aux overvloeien',go:'7333.12'}),
Bt('macro','Macro buttons','PRE MCRO, POST MCRO, MCRO ATTCH ENBL','xpt','Decide if a cross-point button also runs a macro.',[28,29,283],{pos:[['MCRO ATTCH ENBL','Turns the macros on the buttons of this bank on or off'],['PRE MCRO','Links a macro that runs before the button does its work'],['POST MCRO','Links a macro that runs after it']],k:'macro attachment automate button macro koppelen',go:'5412'}),
/* transitions */
Bt('next','Next transition buttons','BKGD, KEY1-4, KEY PRIOR, ALL','tr','Choose what the next transition changes: the background, one or more keys, or the order of the keys.',[31,57],{pos:[['BKGD','The background'],['KEY1 to KEY4 (DSK1 to DSK4)','Puts that key in, or takes it out if it is in'],['KEY PRIOR','The order of the keys that you set for after the transition'],['ALL','A set of these buttons that you chose in the Setup menu']],use:'With an MVS-6530 processor the PGM/PST bank has 8 keys. The buttons then have other names, such as DSK1/DSK5, with a SHIFT and an ADD button (p. 396).',k:'next transition background key dsk volgende overgang'}),
Bt('priorset','PRIOR SET button','PRIOR SET','tr','Hold it and press a key button to bring that key to the front.',[32,59],{pos:[['KEY PRIOR off','You change the order of now'],['KEY PRIOR lit','You change the order after the next transition']],k:'key priority order front layer volgorde',go:'1173'}),
Bt('prio','Key priority display','Key priority display','tr','Shows the order of the keys. Left is the order now, right is the order after the transition.',[32,59,60],{k:'layer order key priority'}),
Bt('type','Transition type buttons','MIX, NAM, PST COLOR MIX, WIPE, DME','tr','Choose how the picture changes.',[31,56],{pos:[['MIX','A dissolve'],['NAM','Shows the brighter of the two pictures at each point, and mixes'],['PST COLOR MIX','Fades to a colour first and then to the new picture'],['WIPE','A pattern moves over the picture'],['DME','A wipe that moves the picture itself, such as a slide. It needs a digital effects unit']],use:'The other types, super mix and clip transition, are in the menu. The Setup menu can give these buttons other jobs.',k:'dissolve mix wipe nam preset color overgang type',go:'1171'}),
Bt('rate','Transition rate display','Transition rate','tr','Shows how long an auto transition takes, in frames.',[32,61],{use:'The Setup menu can change how the time is shown.',k:'duration speed auto time duur snelheid',go:'1171'}),
Bt('auto','AUTO TRANS button','AUTO TRANS','tr','Carries out the transition by itself, in the time that is set.',[32,64],{pos:[['Lit amber','The transition is running'],['Off','Ready']],use:'Move the fader lever during the transition to take over by hand.',k:'auto take dissolve automatic overgang'}),
Bt('cut','CUT button','CUT','tr','Carries out the transition at once.',[32,64],{k:'cut take switch snijden'}),
Bt('lever','Fader lever','Fader lever','tr','Carries out the transition by hand. Move it from one end to the other.',[32,65],{use:'You can stop on the way. AUTO TRANS or CUT finishes the rest.',k:'t-bar tbar fader manual handmatig hendel'}),
Bt('fader','Fader plate','Fader','tr','Holds the lever and the status bar.',32,{k:'t-bar'}),
Bt('fstat','Fader status display','Fader status','tr','A bar shows how far the transition is.',[32,61,65],{pos:[['Non Sync','The lever and the transition are not in step. Move the lever to this end to bring it back in step'],['Sync','Move the lever to this end to carry on with a transition']],k:'non sync progress transition indicator'}),
Bt('wdir','Wipe direction buttons','NORM, NORM/REV, REV','tr','Choose the direction of a wipe or DME wipe.',[32,107],{pos:[['NORM','From black to white in the pattern, or along the arrows'],['REV','The opposite way'],['NORM/REV','Changes direction after every transition']],k:'reverse wipe direction richting',go:'1154'}),
Bt('tpvw','TRANS PVW button','TRANS PVW','tr','Lets you try a transition on the preview output first.',[32,66],{use:'While it is on, the lever, AUTO TRANS and CUT work on preview only. The Setup menu decides if it stays on, goes off after one transition, or works only while you hold it.',k:'transition preview rehearse test uitproberen',go:'7334'}),
Bt('spare','Buttons without text','No text','tr','The pictures in the manual show no text on these buttons.',[30,34,36],{use:'You can give the buttons of the transition block and the device control block a job in the Setup menu. The manual does not describe what they do from the factory.',k:'assign user button custom knop instellen',go:'7321.9'}),
/* independent keys */
Bt('deleg','Key delegation buttons of an M/E bank','KEY1 to KEY4','ikey','Choose which key the buttons in this block work for.',[33,69],{pos:ON,use:'You can choose several. Hold one and press a source in the second row to choose the source of that key.',k:'select key copy key kiezen'}),
Bt('ktype','Key transition type buttons of an M/E bank','MIX, WIPE, DME','ikey','Choose how the key comes in or goes out on its own.',[33,69],{pos:[['MIX','Fades'],['WIPE','Uses its own wipe pattern'],['DME','Uses its own DME wipe pattern']],k:'key dissolve wipe title fade',go:'1116'}),
Bt('ksnap','Key snapshot buttons of an M/E bank','1 to 4','ikey','Bring back saved settings of the chosen key.',[33,91],{use:'To save, hold K-SS STORE and press one of these.',k:'key memory preset recall snapshot'}),
Bt('kstore','K-SS STORE button','K-SS STORE','ikey','Hold it and press 1 to 4 to save the settings of the chosen key.',[33,91],{k:'store save key snapshot opslaan'}),
Bt('klsel','KEY TRANS and KEY SS buttons','KEY TRANS, KEY SS','ikey','Choose what the eight buttons with a screen do, on the PGM/PST bank.',[31,33],{pos:[['KEY TRANS lit','Top row: choose the key. Bottom row: how the key comes in'],['KEY SS lit','Top row: choose the key. Bottom row: saved settings of the key']],use:'To save the settings of a key, hold KEY SS and press a button in the bottom row.',k:'key snapshot delegation dsk'}),
Bt('klcd','Eight buttons with a screen','LCD buttons','ikey','Choose a key in the top row. The bottom row shows the transition types, or the saved settings of that key.',[31,33,397],{use:'The model shows them with KEY TRANS lit.',k:'dsk key delegation type snapshot lcd'}),
Bt('kon','KEY ON buttons','KEY1 ON to KEY4 ON','ikey','Cut a key in or out at once. On the PGM/PST bank they are called DSK1 ON to DSK4 ON.',[32,69],{pos:[['Red','The key is in the final output'],['Amber','The key is not in the final output']],k:'title on off dsk cut logo lower third titel aan uit'}),
Bt('ktrans','KEY TRANS buttons','KEY1 TRANS to KEY4 TRANS','ikey','Bring a key in or out gradually, by itself.',[33,69,70],{use:'The time is set for each key.',k:'fade title auto key dsk titel infaden',go:'1116'}),
Bt('kname','Key source name display','Key source names','ikey','Shows the name of the source of each key.',[32,33],{k:'key fill name'}),
/* flexi pad */
Bt('mode','Mode buttons of the Flexi Pad','EFF, SNAPSHOT, SHOTBOX, MCRO, WIPE, DME WIPE, TRANS RATE, KEY ADJ','flex','Choose what you do with the Flexi Pad.',36,{pos:[['EFF','Effects made of keyframes'],['SNAPSHOT','Saved settings of a bank'],['SHOTBOX','Several snapshots and effects with one press'],['MCRO','Macros: a series of button presses'],['WIPE','Wipe patterns and saved wipes'],['DME WIPE','DME wipe patterns and saved DME wipes'],['TRANS RATE','The time of a transition'],['KEY ADJ','Adjusting a key']],use:'KEY SS, for key snapshots, exists too. It has no button here from the factory.',k:'effects snapshot macro shotbox wipe rate memory numeric keypad'}),
Bt('edit','EDIT ENBL button','EDIT ENBL','flex','Turn it on to change effects, snapshots, shotboxes, macros or wipes.',36,{k:'edit enable change program bewerken'}),
Bt('fregion','Region buttons of the Flexi Pad','ALL, DME1, DME2, M/E1, P/P, USER4, DEV1, MORE','flex','Choose for which part of the switcher the Flexi Pad works.',[36,37,317],{pos:[['Green','The first one that you pressed. This is the reference'],['Amber','Also chosen']],use:'MORE shows the other regions on the 16 buttons next to it: MSTR, USER1 to 3 and 5 to 8, MCRO, DEV2, P-BUS, GPI and RTR.',k:'region bank select delegate',go:'7321.7'}),
Bt('alpha','Display of the Flexi Pad','Alphanumeric display','flex','Shows the region, the register number and the numbers that you enter.',37,{k:'display register number'}),
Bt('recall','Memory recall buttons','Memory recall section','flex','16 buttons with a small screen. The text changes with the job: registers, numbers or functions.',[37,261],{use:'The model shows them as number keys.',k:'snapshot recall register keypad number lcd oproepen'}),
Bt('kndisp','Displays of the four knobs','Knob displays','flex','Show the first letter and the value of the setting on the knob to the right.',37,{k:'value'}),
Bt('knobs','Four adjustment knobs','Adjustment knobs','flex','Change the settings that you chose with the memory recall buttons, such as the clip of a key.',[37,85],{k:'adjust key clip gain size position draaiknop'}),
/* device control */
Bt('dregion','Region buttons of the device control','M/E1, P/P, DME1, DME2, DME5-8, DEV, RUN CTRL, FX CTRL, RSZR CTRL','dev','Choose what the trackball, the ring and the buttons below control.',34,{pos:[['M/E1, P/P','The place of a wipe pattern'],['DME1, DME2','The position and rotation of a picture in a digital effects channel'],['DME5 to DME8','The same, for an MVE-8000A or MVE-9000 unit'],['DEV','A recorder, or a clip in the frame memory'],['RUN CTRL','Running an effect with the ring'],['RSZR CTRL','The size and place of a key. K1RSZ and K2RSZ choose the key'],['FX CTRL','The separate effects software MPES-FX01']],k:'positioner resizer dme device vtr trackball delegate'}),
Bt('dop','Operation buttons','LOCAL to TRGT, AXIS, ASP PERS, LOC SIZE, LOC XYZ, ROT, X, Y, Z, CTR','dev','Do different things for wipes, for digital effects, for the resizer and for recorders.',[34,35,161,162,222],{pos:[['K1 to K4, WIPE','Move the wipe pattern of a key, or of the normal transition'],['POS','The trackball moves the pattern'],['LOCAL, GLB','Digital effects: work on one channel, or on all channels together'],['SRC, TRGT','Digital effects: move along the axes of the picture, or along those of the screen'],['LOC XYZ','Moves the picture'],['LOC SIZE','Makes the picture smaller or bigger'],['ROT','Turns the picture'],['ASP PERS','Stretches the picture, or changes its perspective'],['AXIS LOC','Moves the point around which the picture turns'],['X, Y, Z','Move in one direction only'],['CTR','Back to the middle'],['CLR WORK BUFR','Press twice to reset everything']],use:'Each button can have up to three names, one for each job. With DEV lit, these buttons play, stop and record. The printed text then does not apply.',k:'resize picture in picture pip position scale rotate reset play stop record dme 3d'}),
Bt('dmenu','MENU button','MENU','dev','Lets the trackball and the ring change the settings on the menu screen.',[35,46],{use:'With DEV lit, it lets you set the start and stop points on the timeline of a recorder.',k:'adjust parameter trackball menu'}),
Bt('ball','Trackball','Trackball','dev','Moves a wipe pattern, a key or a picture over the screen.',[35,162],{k:'position move joystick verplaatsen'}),
Bt('zring','Z-ring around the trackball','Z-ring','dev','Makes a key or picture bigger or smaller, plays a recorder faster or slower, or runs an effect.',[35,162],{use:'Clockwise is forwards.',k:'zoom size jog shuttle ring groter kleiner'}),
/* power, back, case */
Bt('power','POWER switch of the panel','POWER','pow','Turns the panel on. The sign on it lights green.',50,{use:'To turn it off, press Shutdown in the menu first and wait until the light goes out. Holding POWER for about 5 seconds forces it off, but settings can get lost.',k:'on off start shutdown aan uit afsluiten',go:'act:top'}),
Bt('plamp','POWER A and B lamps','POWER A, B','pow','Show if each of the two power supplies gets mains power.',50,{pos:[['Green','Power is present'],['Off, with the cable connected','There may be a fault. Unplug it and call Sony service']],k:'power supply indicator fault'}),
Bt('acin','AC IN A and B connectors','~AC IN A, B','con','Mains power. One is enough to work, the second is a backup.',51,{spec:[['Voltage','100 to 240 V AC'],['Cord','Sold separately']],k:'mains redundant power supply stroom'}),
Bt('gnd','Ground terminal','U','con','Connects the case to the ground of the installation.',51,{k:'earth ground aarde'}),
Bt('dvi','DVI-D connector','DVI-D OUT','con','Goes to the ICP-6511 menu panel, or to another monitor for the menus.',51,{k:'menu monitor display screen touch scherm'}),
Bt('usb','DEVICE 1 to 4 connectors','DEVICE 1-4','con','USB sockets, for the ICP-6511 menu panel, a mouse or a touch monitor.',[46,51],{spec:[['Type','USB 2.0, type A']],use:'The menu panel goes into DEVICE 1. Ask Sony which other devices work.',k:'usb mouse touch panel keyboard stick muis'}),
Bt('mvsnet','MVS connector','MVS','con','The network cable to the switcher processor.',51,{spec:[['Type','RJ-45']],use:'With more units, such as a DCU or a digital effects unit, put an Ethernet switch in between.',k:'network lan control processor netwerk',go:'7311'}),
Bt('util','UTIL connector','UTIL','con','For use in the future. It does nothing now.',51,{spec:[['Type','RJ-45']],k:'spare'}),
Bt('iop','Connector plate','Connector plate','con','Holds the network, USB and monitor sockets, with a metal guard on each side.',51),
Bt('air','Openings in the side','Openings','unit','Let the cooling air through.',null,{use:'Keep them free.',k:'cooling fan ventilation koeling'}),
Bt('case','Case of the panel','Case','unit','Stands in a desk. The ICP-6520 has two banks, the ICP-6530 has three.',[25,26],{spec:[['ICP-6520','1154 x 264 x 120 mm, about 14.5 kg'],['ICP-6530','1154 x 396 x 120 mm, about 20 kg'],['Temperature','5 to 40 °C']],use:'The sizes come from Sony\'s installation manual for the panels.',k:'size weight dimensions afmetingen gewicht'}),
/* ===== menu panel ===== */
N('mdisp','Touch screen','Menu display','mp','Shows the menus. You can touch the buttons on it.',[37,38],{use:'The model shows the list of menus that appears after you turn the system on.',k:'lcd screen touch menu display scherm',go:'act:top'}),
N('mhome','HOME button','HOME','mp','Opens a page with your own shortcuts.',[37,46],{k:'favorites shortcut start menu',go:'0021'}),
N('msub','SUB MENU SITE button','SUB MENU SITE','mp','Switches to a second set of menus with its own history.',[37,47],{use:'Keep one menu open in the main set and another one in the second set. Press the button to go between them.',k:'second menu two menus switch history tweede menu'}),
N('mtop','Menu buttons','M/E 1, P/P, FRAME MEM and more','mp','Each opens the menu with that name.',[37,319],{pos:[['M/E 1, P/P','The banks: keys, wipes and transitions'],['FRAME MEM','Stills and clips'],['COLOR BKGD','Colour backgrounds'],['AUX','AUX outputs'],['COPY SWAP','Copy settings between banks and keys'],['MISC','Safe title, side flags and transition times'],['STATS','Which digital effects channel is in use'],['DME, GLB EFF','Digital effects'],['RTR, MPE, DEV','Router, effects software and recorders'],['MCRO','Macros'],['KEY FRAME, EFF, SNAPSHOT, SHOTBOX','Saved settings and moving effects'],['FILE','Save and load'],['USER SETUP, ENG SETUP','Set-up'],['DIAG','Faults']],use:'You can change what each button opens, in the Setup menu.',k:'menu select top menu button',go:'act:top'}),
N('mspare','Buttons without text','No text','mp','The picture in the manual shows no text on these buttons.',[37,319],{use:'You can give them a menu or a function in the Setup menu.',k:'assign custom',go:'7321.19'}),
N('mpref','PREFS buttons','PREFS 1 to 8','mp','Buttons for functions that you choose yourself, such as a safe title or a macro.',[38,325],{use:'Set them in Engineering Setup, Panel, Prefs/Utility.',k:'user preference assign custom function key eigen knop',go:'7324'}),
N('mknob','Five adjustment knobs','Adjustment knobs','mp','Change the five settings on the right side of the menu screen.',37,{use:'A line on the panel runs from each setting on the screen to its knob.',k:'parameter adjust dial draaiknop'}),
N('musba','DEVICE connector on the side','DEVICE','con','For a USB stick, to save and load files.',52,{spec:[['Type','USB 2.0, type A']],k:'usb stick memory save load removable disk opslaan',go:'7111'}),
N('musbb','DEVICE connector at the back','DEVICE','con','Goes to the DEVICE 1 connector of the control panel.',51,{spec:[['Type','USB 2.0, type B']],k:'usb cable control touch'}),
N('mdvi','DVI-D connector','DVI-D IN','con','The picture of the menus. It comes from the DVI-D connector of the control panel.',51,{k:'video monitor cable'}),
N('mdc','DC IN connector','12V DC IN','con','Power from the AC adaptor that comes with it.',51,{spec:[['Voltage','12 V DC']],k:'power adaptor supply stroom'}),
N('mhole','Mounting holes','Mounting holes','unit','Threaded holes in the back.',null,{k:'mount bracket arm screw bevestigen'}),
N('mcase','Case of the menu panel','Case','unit','A separate unit with the menu screen. It is optional: the menus also work on another monitor with a mouse or a touch screen.',[26,38],{spec:[['Size','424 x 220 x 46 mm'],['Weight','About 2.3 kg'],['Temperature','5 to 40 °C']],k:'size weight dimensions afmetingen gewicht'}),
/* ===== processor ===== */
R('psw','POWER A and B switches','POWER A, B','pow','Turn the two power supplies of the processor on and off.',[47,48],{pos:[['I side','On'],['O side','Off']],use:'One supply is enough to keep working if the other fails.',k:'on off power supply aan uit'}),
R('plamp2','POWER A and B lamps','POWER A, B','pow','Show the state of each power supply.',[47,48],{pos:[['Green','Works'],['Red','The fan of the supply has a fault, or this supply is switched off'],['Off','The supply has a fault']],k:'fault alarm fan storing'}),
R('pin','PRIMARY INPUTS connectors','PRIMARY INPUTS','vid','Video from cameras, recorders and other sources.',49,{spec:[['MVS-6520','32 inputs'],['MVS-6530','48 inputs'],['Signal','Serial digital (SDI)'],['Type','BNC']],k:'sdi input camera ingang bnc',go:'7332'}),
R('pout','OUTPUTS connectors','OUTPUTS','vid','Video outputs. You decide what comes out: program, preview, AUX and more.',[49,342],{spec:[['MVS-6520','16 outputs'],['MVS-6530','32 outputs'],['Signal','Serial digital (SDI)'],['Type','BNC']],k:'sdi output program preview aux uitgang',go:'7333.1'}),
R('ref','REF INPUT connectors','REF INPUT','vid','Synchronise the switcher with the rest of the studio.',[49,305],{spec:[['HD','Tri-level sync, black burst or analog sync'],['SD','Black burst or analog sync'],['Type','BNC, two connectors, looped through']],use:'Put the supplied 75 ohm terminator on the second connector if you do not use it.',k:'genlock sync black burst tri-level synchronisatie',go:'7313'}),
R('acin2','AC IN A and B connectors','~AC IN A, B','pow','Mains power for the two power supplies.',[48,49],{spec:[['Voltage','100 to 240 V AC'],['Cord','Sold separately']],k:'mains redundant power supply stroom'}),
R('gnd2','Ground terminal','U','pow','Connects the case to the ground of the installation.',49,{k:'earth ground aarde'}),
R('rem','REMOTE 1 to 4 connectors','REMOTE 1-4','ctl','Control recorders and other devices from the switcher.',49,{spec:[['Type','D-sub, 9 pins, RS-422A'],['Protocols','Sony 9-pin, VDCP or P-Bus']],k:'vtr control rs-422 recorder ddr aansturen',go:'7325.5'}),
R('rems','REMOTE S1 and S2 connectors','REMOTE S1, S2','ctl','Let an edit controller or another device control the switcher, such as the BVE-9100.',[49,350],{spec:[['Type','D-sub, 9 pins, RS-422A']],k:'editor control rs-422 bve-9100',go:'7337.1'}),
R('sbus','S-BUS connector','S-BUS','ctl','Connects routers and AUX remote panels, with source names and tally.',49,{spec:[['Type','BNC, through a T bridge']],k:'router ixs mks-8080 aux panel s-bus',go:'7361'}),
R('gpi','TALLY/GPI connectors','TALLY/GPI IN 1-18, OUT 1-48','ctl','Send tally to cameras and monitors, and take or give trigger pulses.',[49,350,351],{spec:[['Type','3 x D-sub, 25 pins'],['Inputs','18'],['Outputs','48, open collector']],k:'tally light gpi trigger contact rood licht',go:'7366'}),
R('stally','SERIAL TALLY connector','SERIAL TALLY','ctl','Sends tally as data.',49,{spec:[['Type','D-sub, 9 pins, RS-422A']],k:'tally data tsl umd',go:'7367'}),
R('mvsnet2','MVS connector','MVS','ctl','The network cable to the control panel.',49,{spec:[['Type','RJ-45']],use:'With more units, such as a DCU or a digital effects unit, put an Ethernet switch in between.',k:'network lan control panel netwerk',go:'7311'}),
R('fmdev','FM DEVICE connector','FM DEVICE','ctl','Connects an external hard disk for stills and clips.',[49,134],{spec:[['Type','USB 2.0']],k:'usb hdd hard disk stills clips backup harde schijf',go:'2561'}),
R('utilfm','UTIL (FM) connector','UTIL (FM)','ctl','For use in the future. It does nothing now.',49,{spec:[['Type','RJ-45']]}),
R('utilscu','UTIL (SCU) connector','UTIL (SCU)','ctl','For use in the future. It does nothing now.',49,{spec:[['Type','RJ-45']]}),
R('utilsw','UTIL (SW) connector','UTIL (SW)','ctl','For use in the future. It does nothing now.',49,{spec:[['Type','RJ-45']]}),
R('pcase','Case of the processor','Case','unit','Holds the electronics that mix the video. You control it with the panel.',[25,47],{spec:[['Width','440 mm, or 482 mm with the ears'],['Height','176 mm (4 rack units)'],['Depth','About 486 mm'],['Weight','MVS-6520 about 20 kg, MVS-6530 about 21 kg'],['Temperature','5 to 40 °C']],use:'The sizes come from Sony\'s installation manual for the processors.',k:'size weight dimensions rack afmetingen gewicht'}),
R('ears2','Rack ears','Rack ears','unit','Hold the processor in a 19-inch rack.',null,{k:'mount rack 19 inch inbouw'}),
R('grille','Front grille','Grille','unit','Covers the front.',47,{k:'front panel'}),
R('vent','Openings in the sides','Openings','unit','Let the cooling air through. Keep them free.',null,{k:'cooling fan ventilation koeling'})];
/* every page of the menus, from the same list as the menu screens */
const NM=n=>n.replace(/[&<>]/g,''),GN='Home,M/E-1,PGM/PST,Color Bkgd,AUX,Frame Memory'.split(','),TW0={'M/E-1':'The first mixing bank: keys, wipes, transitions and snapshots.','DME':'The digital effects that move, bend and light a picture. They need the effects board MKS-6570, or a separate MVE-8000A or MVE-9000 unit. Not every effect works on each of them.','Global Effect':'Effects that join several digital effects channels.','Status':'Which digital effects channel is in use.','PGM/PST':'The bank that goes on air. It has the same pages as M/E-1, with DSK in place of Key.','Home':'Your own shortcuts to pages.'};
const tabs=TOPS.map((t,ti)=>{const L=Object.keys(PG).filter(i=>PG[i][2]==ti&&!/^1[14][234]/.test(i)).sort();
 return{n:t[0],what:TW0[t[0]]||'',items:L.map(i=>{const c=con(i),b=c?c.g.flatMap(g=>g.b.map(x=>x.n)):[],mark=c&&c.g.length?'Buttons: '+c.g.map(g=>(g.n?g.n+': ':'')+g.b.map(x=>x.n).join(', ')).join('. ')+'.':'',dis=DIS[i];
  return{n:PG[i][3].join(' > ')+' ('+i+')',what:[c?c.w||'':'The manual names this page, but does not describe it.',mark,i[2]=='1'&&/^1[14]1/.test(i)?(i[1]=='1'?'Key2 to Key4':'DSK2 to DSK4')+' have the same page.':''].filter(Boolean).join(' '),p:c?c.p:PG[i][5],go:i,k:i+' '+b.slice(0,40).join(' ').toLowerCase()}})}}).filter(t=>t.items.length);
/* ---------- models. 1 unit = 30 mm.
   Control panels: F lies flat, x to the right, y away from you, z up. y = 0 is the front edge. All places are in mm, measured in the vector drawings of the installation manuals
   (ICP-6520: p. 1-2, ICP-6530: p. 1-3, ICP-6511: p. 1-4; MVS-6520: p. 1-2, MVS-6530: p. 1-3) and in the rear panel drawings on p. 48 to 52 of the user's guide. Colours come from Sony's product pictures. ---------- */
const NEXTK=['BKGD','KEY1','KEY2','KEY3','KEY4'];
function build(k,model){return model.startsWith('mvs')?processor(k,model):model=='icp6511'?menuPanel(k):panel(k,model=='icp6530'?3:2)}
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
function panel(k,N){
 const{T,q,RP,G,NI,GOLD,at,bx,rb,cy,ring,M,DK,HO,LINE,WT,txt,side,poly,rect,lathe,many,star,inlet,usbA,ground,earthSign}=kitBits(k);
 const BLK=DK('#1a1c1e',.8),TOP=DK('#1d1f21',.92),CAP=DK('#141618',.62),TRAY=DK('#232628',.8),SIL=k.mat('#b9bdbd',{metalness:.55,roughness:.42});
 const TI=.0454,F=k.group(null,0,(124+4)*q,0);F.rotation.x=-Math.PI/2+TI;const F0=G();F.add(F0);F0.position.y=-66*N*q;
 /* ===== body: three modules that overlap like roof tiles, on one tray ===== */
 const zf=u=>-18.2-18*u/396,ZM=[0,-5.7,-11.4],cs=[],pf=(i,d=0,e=0)=>{const a=i*132+.25+e,b=a+131.5-2*e,z=ZM[i]+d;return[[a,zf(a)],[a,z],[b-6,z],[b,z-6],[b,zf(b)]]};
 /* a profile (y, z) drawn out along x, from x0 to x1 */
 const slab=(f,p,x0,x1,m,b=.012)=>{const o=k.ext(poly(p),(x1-x0)*q,m,b),g=G();o.rotation.set(Math.PI/2,Math.PI/2,0);g.add(o);at(f,g,x0,0,0);return g};
const YB=132*N;for(let i=0;i<N;i++){cs.push(slab(F0,pf(i),-549.5,549.5,TOP));for(const e of[-1,1]){cs.push(slab(F0,pf(i,-.3,.3),e<0?-577:562.5,e<0?-562.5:577,CAP,.03));for(let j=0;j<5;j++){const x=550.9+j*2.6;cs.push(slab(F0,pf(i,1.2),e<0?-x-1.7:x,e<0?-x:x+1.7,BLK,.004))}cs.push(slab(F0,pf(i,-.6),e<0?-563:549.5,e<0?-549.5:563,HO,0))}
  /* the ribbed strip between the cross-points and the transition blocks */
  for(let j=0;j<4;j++)cs.push(slab(F0,pf(i,1.2),37.8+j*2.7,39.5+j*2.7,BLK,.004))}
 cs.push(slab(F0,N>2?[[1.2,-18.8],[1.2,-56.5],[264,-67.8],[395,-67.8],[395,-36.4]]:[[1.2,-18.8],[1.2,-55.7],[131,-61.6],[263,-62.4],[263,-30.4]],-558,558,TRAY));
 const boxP=[[.4,-100],[230.6,-120],[235.4,-62],[4,-54]],bx0=slab(F0,boxP,-351,351,TRAY);cs.push(bx0);
 cs.forEach((c,i)=>k.part('case',c,{zoom:26,n:[-.3,-.7,1],at:i?undefined:[555*q,66*q,0]}));
 /* left side: the air intake, 24 by 6 holes, and the screws */
 {const L=side(F0,[0,-1,0],[0,0,1],[-1,0,0],[-352,0,0]),v=[];for(let r=0;r<6;r++)for(let c=0;c<24-(r%2);c++)v.push([-(21.6+(r%2?2.8:0)+(r>>1)*.75+c*5),-91.5-c*.43+r*4.3-(r%2?.2:0),.1]);const g=G();g.add(many(new T.CircleGeometry(1.75*q,14),k.mat('#030404',{roughness:1,metalness:0}),v));at(g,k.mesh(new T.PlaneGeometry(122*q,28*q),k.mat('#000000',{transparent:true,opacity:0,depthWrite:false})),-82,-86,.3);at(L,g,0,0,0);k.part('air',g,{zoom:7,az:0,el:-.08,at:[-80*q,-86*q,0]});
  for(const e of[-1,1]){const S=e<0?side(F0,[0,-1,0],[0,0,1],[-1,0,0],[-558.2,0,0]):side(F0,[0,1,0],[0,0,1],[1,0,0],[558.2,0,0]);for(const[u,z]of[[4.8,-29.8],[61,-50.9],[126.9,-36.9],[136.7,-35.9],[193,-56.9],[259,-42.9],[268.8,-41.9],[324.7,-62.9],[391,-48.9]].slice(0,N*3))at(S,star(3.2),e<0?-u:u,z,0)}}
 /* ===== top of each module ===== */
 const S=ZM.slice(0,N).map(z=>{const g=G();at(F0,g,0,0,z);return g});
 const P=(id,o,x,y,f,opt={},z=0)=>{at(f,o,x,y,z);k.part(id,o,{zoom:5,...opt});return o};
 const lit=[],WH='#b4b6b2',CW=M(WH,.6,0),INK='#17191a';
 const cap=(s,h)=>{const g=G();s.split('\n').forEach((a,i,l)=>{const m=RP.tx(a,h*1.36,{color:INK});m.scale.x=.88;at(g,m,0,((l.length-1)/2-i)*h*1.5,0)});return g};
 /* a square key in its black well */
 const key=(id,s,x,y,f,o={})=>{const g=G(),w=o.w||15.5,b=rb(w-2.6,w-2.6,o.h||2.9,1.5,CW,.03);g.add(rb(w,w,.9,1.4,HO,.006));at(g,b,0,0,.4);if(s){const n=s.split('\n').length,l=Math.max(...s.split('\n').map(a=>a.length));at(g,cap(s,Math.min(2.05,n>2?1.75:9,10.8/l*1.45)),0,0,(o.h||2.9)+.95)}P(id,g,x,y,f,{press:.03,...(o.opt||{})});if(o.l)lit.push([b,o.l]);return g};
 /* a cross-point key: larger, with a round hollow */
 const xk=(id,s,x,y,f,l)=>{const g=G(),b=rb(15.6,15.6,4.2,1.6,CW,.03);g.add(rb(18.4,18.4,.9,1.6,HO,.006));at(g,b,0,0,.4);const r=ring(6.5,6.2,.06,'#b9bbb7');at(g,r,0,0,5.05);if(s)at(g,cap(s,1.9),0,0,5.13);P(id,g,x,y,f,{press:.04});if(l)lit.push([b,l]);return g};
 const disp=(id,x,y,w,h,f,draw,opt={})=>{const g=G();g.add(rb(w,h,.5,.8,HO,.006));at(g,k.screen((w-2)*q,(h-2)*q,Math.min(1536,Math.round(w*11)),draw),0,0,.75);return P(id,g,x,y,f,{zoom:4.5,...opt})};
 const X24=i=>-533.3+19.31*i,OL='#dfe9ea';
 const lcd=(s,on)=>(c,W,H)=>{c.fillStyle=on?'#c98a1c':'#8a5f14';c.fillRect(0,0,W,H);c.fillStyle='#120c02';c.textAlign='center';c.textBaseline='middle';c.font='600 '+H*(s.length>1?.36:.5)+'px "Barlow Semi Condensed",Arial,sans-serif';c.fillText(s.replace('-','\u2212'),W/2,H*.53)};
 const names=n0=>(c,W,H,st)=>{c.fillStyle='#050607';c.fillRect(0,0,W,H);c.fillStyle=OL;c.textAlign='center';c.textBaseline='middle';c.font='600 '+H*.34+'px "Barlow Semi Condensed",Arial,sans-serif';for(let i=0;i<8;i++){const n=n0+i;if(n<SRC.length)c.fillText(SRC[n],(i*19.31+8.4)*W/151,H/2)}};
 const seg3=t=>(c,W,H)=>{c.fillStyle='#080303';c.fillRect(0,0,W,H);if(t!=null&&t!=='')seg7(c,W,H,String(t),3)};
 const prio=(c,W,H)=>{c.fillStyle='#050607';c.fillRect(0,0,W,H);c.fillStyle='#e9eded';c.fillRect(W/2,0,W/2,H);[[0,'#e9eded','#050607'],[W/2,'#050607','#e9eded']].forEach(([x,fg,bg])=>{for(let i=0;i<4;i++){const w=W*.19,h=H*.27,X=x+W*(.25-i*.045),Y=H*(.07+i*.19);c.fillStyle=bg;c.strokeStyle=fg;c.lineWidth=H*.025;c.fillRect(X,Y,w,h);c.strokeRect(X,Y,w,h)}});c.fillStyle='#8d9294';c.beginPath();c.moveTo(W*.485,H*.42);c.lineTo(W*.52,H*.42);c.lineTo(W*.52,H*.34);c.lineTo(W*.55,H*.5);c.lineTo(W*.52,H*.66);c.lineTo(W*.52,H*.58);c.lineTo(W*.485,H*.58);c.fill()};
 const none=(c,W,H)=>{c.fillStyle='#050607';c.fillRect(0,0,W,H)};
 /* bank 0 = PGM/PST, 1 = the bank above it, 2 = M/E-1 of the three-row panel. On rows 0 and 2 the fader is on the left. dy = 132 per module */
 const bank=b=>{const f=S[b],dy=b*132,Y=y=>y+dy,b1=['p','m','n'][b],D=b?'KEY':'DSK',R=b==1;
  for(let i=0;i<24;i++){key('row1','',X24(i),Y(113.2),f);key('row2',i==23?'SHIFT':'',X24(i),Y(95.7),f);xk(i==23?'xshift':b>1||b&&N<3?'bgA1':b?'bgA2':'pgm',i==23?'SHIFT':'',X24(i),Y(44.6),f,b1+'A'+(i+1));xk(i==23?'xshift':b>1||b&&N<3?'bgB1':b?'bgB2':'pst',i==23?'SHIFT':'',X24(i),Y(21.1),f,b1+'B'+(i+1))}
  [-465.7,-311.3,-156.9].forEach((x,j)=>disp('names',x,Y(74.9),153,22.6,f,names(j*8),{zoom:7}));
  /* re-entry, bank selection, SHIFT, bank display; two columns with display, hold and macro buttons */
  [-62.9,-43.6,-24.3].forEach((x,i)=>{const n=['M/E\n1','','PGM'][i];key('banksel',['M/E1\nSEL','','P/P\nSEL'][i],x,Y(113.2),f);key('reent',n,x,Y(95.7),f);xk('reent',n,x,Y(44.6),f,b1+'A'+(25+i));xk('reent',n,x,Y(21.1),f,b1+'B'+(25+i))});
  key('dshift','SHIFT',-62.9,Y(74.9),f);disp('bankdisp',-34,Y(74.9),25.5,15.5,f,none,{zoom:4});
  [['1ST\nROW\nDSPLY','2ND\nROW\nDSPLY',113.2,'rowdsp','rowdsp'],['XPT\nHOLD','KEY',95.7,'hold','keybtn'],['PRE\nMCRO','POST\nMCRO',74.9,'macro','macro'],['XPT\nHOLD','MCRO\nATTCH\nENBL',44.6,'hold','macro'],['XPT\nHOLD','AUX\nMIX',21.1,'hold','auxmix']].forEach(([a,c,y,i,j])=>{key(i,a,.2,Y(y),f);key(j,c,19.5,Y(y),f)});
  /* next transition, type, rate */
  const tx=R?65.5:146.5,X5=i=>tx+16.02*i;
  NEXTK.forEach((s,i)=>key('next',i?s.replace('KEY',D):s,X5(i),Y(81.2),f,{l:b1+'n'+i}));
  ['KEY\nPRIOR','PRIOR\nSET','','','ALL'].forEach((s,i)=>key(['next','priorset','spare','spare','next'][i],s,X5(i),Y(63.6),f,{l:i==1?0:b1+'n'+(5+i)}));
  ['MIX','NAM','PST\nCOLOR\nMIX','WIPE','DME'].forEach((s,i)=>key('type',s,X5(i),Y(43.1),f,{l:b1+'t'+i}));
  disp('rate',tx+8.05,Y(21.1),25.5,15.5,f,seg3(60),{zoom:4});xk('auto','AUTO\nTRANS',tx+36.05,Y(21.1),f,b1+'auto');xk('cut','CUT',tx+60.05,Y(21.1),f);
  disp('prio',tx+40.05,Y(109.9),76.5,23.8,f,prio,{zoom:5});
  /* independent keys */
  if(b){[238.1,254.1,270.1,286.1].forEach((x,i)=>key('deleg',D+(i+1),x,Y(109.2),f,{l:b1+'d'+i}));
  [238.1,254.1,270.1].forEach((x,i)=>key('ktype',['MIX','WIPE','DME'][i],x,Y(88.5),f,{l:b1+'k'+i}));key('kstore','K-SS\nSTORE',291.3,Y(88.5),f);
  [[307.3,106.2],[323.3,106.2],[307.3,88.5],[323.3,88.5]].forEach(([x,y],i)=>key('ksnap',String(i+1),x,Y(y),f,{l:b1+'s'+i}))}
  /* eight LCD buttons of the PGM/PST bank, in the state for key transitions */
  else{[['DSK1','DSK2','DSK3','DSK4'],['MIX','WIPE','DME','']].forEach((r,j)=>r.forEach((s,i)=>{const g=G();g.add(rb(22.4,21.4,.9,1.6,HO,.006));at(g,rb(20,19,3.4,1.4,DK('#0f1112',.5),.03),0,0,.3);at(g,k.screen(14*q,12*q,180,lcd(s,i?0:1)),0,0,3.9);P('klcd',g,[242.1,265.1,288,311.1][i],[111,87][j],f,{press:.03})}));
   key('klsel','KEY\nTRANS',331.3,111,f,{l:'pks'});key('klsel','KEY\nSS',331.3,87,f)}
  [242.1,267.8,293.5,319.2].forEach((x,i)=>{key('kon',D+(i+1)+'\nON',x,Y(63.6),f,{l:b1+'o'+i});xk('ktrans',D+(i+1)+'\nTRANS',x,Y(21.1),f,b1+'r'+i)});
  disp('kname',280.6,Y(43.1),104.3,15.5,f,none,{zoom:6});
  /* fader: a sunk plate, the status display on the left, and the round-topped lever housing */
  const lx=R?189.1:98.2,fy=Y(209.5-132),fr=G();at(fr,rb(58.4,83.6,.5,1.6,HO,.004),-5.4,0,0);at(f,fr,lx,fy,.02);k.part('fader',fr,{zoom:8,at:[19*q,37*q,.5*q]});
  disp('fstat',lx-23.2,Y(205.5-132),18,71.4,f,none,{zoom:7});
  {const g=G(),pr=[];for(let i=0;i<=24;i++){const u=-34.7+69.4*i/24;pr.push([u,1.2+5*(1-(u/34.7)**2)])}pr.push([34.7,0],[-34.7,0]);const o=k.ext(poly(pr),25*q,CAP,.02);o.rotation.set(Math.PI/2,Math.PI/2,0);const h=G();h.add(o);at(g,h,-12.5,0,0);
   const slot=[];for(let i=0;i<=24;i++){const u=-28+56*i/24;slot.push([u,1.3+5*(1-(u/34.7)**2)])}slot.push([28,.5],[-28,.5]);const s=k.ext(poly(slot),10*q,HO,0);s.rotation.set(Math.PI/2,Math.PI/2,0);const h2=G();h2.add(s);at(g,h2,-5,0,.12);
   for(const e of[-1,1]){const p=bx(9.6,8,.8,M('#2b2e30',.6,.3));p.rotation.x=-e*.24;at(g,p,0,e*23.4,4.2);const c=cy(1.7,.4,M('#8d9294',.4,.6));c.rotation.x=-e*.24;at(g,c,0,e*23.4,4.7)}
   at(f,g,lx,fy,0);k.part('fader',g,{zoom:8});
   const l=G(),ST=k.mat('#c3c7c7',{metalness:.7,roughness:.28}),ba=cy(8.6,49.4,ST);ba.rotation.y=Math.PI/2;at(l,ba,-24.7,0,51.2);for(const e of[-1,1]){const c=cy(8.6,1.7,ST,{top:7.6});c.rotation.y=e*Math.PI/2;at(l,c,e*24.7,0,51.2)}at(l,ring(8.72,8.5,.06,HO),0,0,0).visible=false;
   at(l,bx(4.6,13.5,40,ST),0,0,24);at(l,bx(4.7,17.5,3,ST),0,0,51.2);at(f,l,lx,fy,0);k.part('lever',l,{zoom:8,at:[0,0,51*q],n:[-.2,-.6,1]})}
  /* the four keys below it, behind a raised frame */
  const kx=lx-5.5,fm=G(),sh=rect(78.6,31.6,4);sh.holes.push(rect(72,17.2,2.4,0,-2,T.Path));fm.add(k.ext(sh,3.4*q,CAP,.02));at(fm,bx(72,17.2,.2,HO),0,-2,.1);at(f,fm,kx,Y(20.1),0);k.part('case',fm,{zoom:26,n:[-.6,-1,.5]});
  ['NORM','NORM\n/REV','REV','TRANS\nPVW'].forEach((s,i)=>key(i==3?'tpvw':'wdir',s,lx-32.9+18.17*i,Y(18.1),f,{h:3.4,l:i==3?0:b1+'w'+i}));
 };for(let i=0;i<N;i++)bank(i);
 /* ===== right end: Flexi Pad on the front module, device control on the one behind it ===== */
 {const f=G(),f2=G();at(S[0],f,456.2,-264,0);at(S[1],f2,166.6,-132,0);
  [['EFF','SNAP\nSHOT','SHOT\nBOX'],['MCRO','WIPE','DME\nWIPE'],['EDIT\nENBL','TRANS\nRATE','KEY\nADJ'],['ALL','DME1','DME2'],['M/E\n1','','P/P'],['USER\n4','DEV\n1','MORE']].forEach((r,j)=>r.forEach((s,i)=>key(j==2&&!i?'edit':j<3?'mode':s?'fregion':'spare',s,[-97.3,-81.2,-65.2][i],[373.2,355.6,337.9,320.4,302.7,285.1][j],f,{l:'f'+j+i})));
  for(const y of[364.4,346.8])at(f,bx(47,.4,.06,LINE),-81.2,y,.06);
  disp('alpha',-5.6,374.1,76.6,23.8,f,(c,W,H)=>{none(c,W,H)},{zoom:5});
  /* sixteen LCD keys in one block */
  const fr=G();fr.add(rb(80.7,76.7,1.6,1.6,HO,.006));at(f,fr,-5.6,313.4,0);k.part('recall',fr,{zoom:7});
  [['7','8','9','EXIT'],['4','5','6','+/-'],['1','2','3','CLR'],['0','.','ENTR','TRIM']].forEach((r,j)=>r.forEach((s,i)=>{const g=G();g.add(rb(17.8,16.8,3.4,1.4,DK('#0f1112',.5),.03));at(g,k.screen(13.4*q,11.2*q,160,lcd(s,1)),0,0,4.35);P('recall',g,[-35.2,-15.5,4.2,23.9][i],[341.4,322.7,304,285.2][j],f,{press:.03,zoom:7},1.2)}));
  [373.4,344,314.6,285.3].forEach(y=>{disp('kndisp',53.4,y,25.5,15.5,f,none,{zoom:5});const g=G();g.add(cy(7.4,.5,HO));at(g,cy(6.6,11.6,CAP,{top:6}),0,0,.4);for(let i=0;i<8;i++){const a=i*Math.PI/4+.4,r=cy(1.25,11,CAP,{top:1.05,seg:14});at(g,r,Math.cos(a)*6,Math.sin(a)*6,.4)}at(g,cy(6,1,CAP,{top:5.2}),0,0,12);P('knobs',g,77.4,y,f,{turn:1})});
  /* device control */
  const X=[192.2,208.3,224.2,240.3,256.3,272.3,288.3],YY=[373.4,355.7,338.1,320.5,302.9,285.3];
  [['M/E1','','P/P','','','','DEV'],['DME1\nK1RSZ','DME2\nK2RSZ','','','FX\nCTRL','RSZR\nCTRL'],['DME5','DME6','DME7','DME8','RUN\nCTRL'],['MENU','LOCAL\nK1','GLB\nK2','SRC\nK3','TRGT\nK4'],['AXIS\nWIPE\nRENB','ASP\nPERS\nROT','LOC\nSIZE\nASP','LOC\nXYZ\nLOC','ROT\nPOS\nRSZR'],['SHIFT','CLR\nWORK\nBUFR','X','Y','Z','CTR']].forEach((r,j)=>r.forEach((s,i)=>key(!s?'spare':j<3?'dregion':j==3&&!i?'dmenu':'dop',s,X[i],YY[j],f2,{l:'d'+j+i})));
  const z=G();z.add(lathe([[31,0],[50.5,0],[50.5,2.2],[49.2,5.2],[47,6],[45.2,6],[44.4,5.2],[40.4,3.4],[39.8,3.6],[34.8,3.6],[34.2,4],[31.4,4],[31,3.4]],CAP));at(z,ring(50.9,50.2,.3,HO),0,0,0);P('zring',z,329.9,322.3,f2,{turn:1,zoom:9,at:[42*q,0,3.6*q]});
  const t=G();t.add(lathe([[21.9,0],[30.8,0],[30.8,4.6],[29.4,5.4],[23,4.2],[21.9,2]],DK('#0b0c0d',.5)));const ds=[];for(const a0 of[90,210,330])for(let i=-2;i<3;i++){const a=(a0+i*6.3)*Math.PI/180;ds.push([Math.cos(a)*25.7,Math.sin(a)*25.7,5])}t.add(many(new T.CircleGeometry(1.05*q,14),k.mat('#000000',{roughness:1}),ds));const ba=k.mesh(new T.SphereGeometry(21.8*q,64,40),k.mat('#17191b',{roughness:.16,metalness:.25}));at(t,ba,0,0,-4.8);P('ball',t,329.9,322.3,f2,{zoom:8,at:[0,0,17*q]});
  /* left end: lamps and power switch */
  {const T1=S[N-1],o0=132*(N-3);for(const[s,y0]of[['A',378],['B',360.4]]){const y=y0+o0;const o=cy(1.7,.6,M('#0f3a1c',.4,0));P('plamp',o,-568.2,y,T1,{zoom:4},-.2);lit.push([o,'on']);txt(T1,'POWER',-568.2,y-4,1.5,-.05);txt(T1,s,-568.2,y-6.9,1.6,-.05)}
  const g=G();g.add(rb(11.4,18.8,.8,1.2,HO,.006));at(g,rb(8,14.6,1.9,1,BLK,.02),0,0,.3);const a=k.mesh(new T.RingGeometry(1.9*q,2.6*q,40,1,Math.PI*.68,Math.PI*1.64),k.mat('#0f3a1c',{roughness:.5}));at(g,a,0,-.2,2.45);const ln=bx(.7,2.8,.06,M('#0f3a1c',.5,0));at(g,ln,0,1.4,2.45);P('power',g,-568.2,328.7+o0,T1,{press:.02,zoom:4},-.3);lit.push([a,'on'],[ln,'on'])}}
 /* ===== rear: the far side of the box below the tray. rx runs as in the drawing, h = depth below the PGM/PST surface ===== */
 {const an=Math.atan2(4.8,58),R=side(F0,[-1,0,0],[0,-Math.sin(an),Math.cos(an)],[0,Math.cos(an),Math.sin(an)],[0,235.7,-62]),V=z=>(z+64)/Math.cos(an),B=(id,o,x,z,opt={},h=0)=>P(id,o,-x,V(z),R,{zoom:6,n:[0,-.18,1],...opt},h);
  const io=G();io.add(rb(324.6,45.6,1.2,.6,SIL,.006));at(R,io,-166.8,V(-93),.1);k.part('iop',io,{zoom:14,n:[0,-.18,1]});at(R,bx(300,2.6,1.4,SIL),-166.8,V(-115.6),1);
  for(const x of[50.7,282.4]){at(R,rb(45,22.4,1.2,.6,DK('#17191a',.7),.006),-x,V(-102),1.3);for(const[a,b]of[[-19,7.2],[19,-7.2]])at(R,star(1.6),-x+a*(x<100?1:-1)*-1,V(-102)+b,2.4)}
  for(const x of[23.7,310]){const g=G();at(g,rb(5.4,17.6,2.4,.6,SIL),0,0,12);for(const e of[-1,1])at(g,bx(4.4,2.6,12,SIL),0,e*7.4,6);at(R,g,-x,V(-103),1.3);k.part('iop',g,{zoom:14,n:[0,-.18,1]})}
  /* DVI-D: 24 contacts and the flat blade */
  {const g=G(),N2=k.mat('#c9cccb',{metalness:.7,roughness:.3});g.add(rb(39,9.6,1,1,NI));for(const e of[-1,1]){at(g,cy(2.4,4.6,NI,{seg:6}),e*16.3,0,1);at(g,cy(1.3,.1,HO),e*16.3,0,5.6)}at(g,k.ext(rect(27.6,9.6,2.4),4.4*q,N2,.01),0,0,1);at(g,rb(25.4,7.6,.2,1.6,M('#eceeee',.6,0),0),0,0,5.4);const v=[];for(let r=0;r<3;r++)for(let c=0;c<8;c++)v.push([-9+c*1.95,2-r*2,5.75]);const m=many(new T.PlaneGeometry(1*q,.8*q),k.mat('#0a0b0b'),v);g.add(m);at(g,bx(5.4,.7,.1,'#0a0b0b'),9.4,0,5.7);B('dvi',g,93.6,-104.6,{},1.3)}
  const DI='#1c1f20',l=(x0,z0,x1,z1,w=.35)=>{const o=bx(Math.abs(x1-x0)+w,Math.abs(z1-z0)+w,.05,DI);at(R,o,-(x0+x1)/2,(V(z0)+V(z1))/2,1.45)},t=(s,x,z,h=2.2)=>txt(R,s,-x,V(z),h,1.5,DI);
  t('DVI-D OUT',93.6,-92.6);t('MVS',220.9,-92.6);t('UTIL',247,-92.6);t('DEVICE',163,-92.6);
  [130.4,150.5,170.5,190.4].forEach((x,i)=>{B('usb',usbA(),x,-105.2,{},1.3);if(i%3)t(String(i+1),x,-99,1.8);else t(String(i+1),x,-99,1.8)});l(130.4,-96.2,130.4,-92.8);l(130.4,-92.8,141,-92.8);l(190.4,-96.2,190.4,-92.8);l(190.4,-92.8,180,-92.8);
  B('mvsnet',RP.rj(18.5,14),220.9,-103,{},1.3);B('util',RP.rj(18.5,14),247,-103,{},1.3);
  for(const x of[10.6,323]){at(R,star(2.2,NI),-x,V(-99.4),1.3)}at(R,star(2.2,NI),-166.8,V(-72),1.3);
  /* mains side */
  B('acin',inlet(),-305,-99);B('acin',inlet(),-252.1,-99);txt(R,'~AC IN',278.5,V(-79),2.6,.2);
  B('gnd',ground(),-215,-109.5);earthSign(R,215,V(-99),LINE,.15);for(const x of[-344,344])at(R,star(3.2),-x,V(-78.5),.1);
  /* the plate on the edge of the tray (drawn on the two-row panel only) */
  if(N<3){const g=G();g.add(rb(122,18.2,1.4,.6,TRAY,.006));for(const[a,c]of[[-54,-1.5],[54,-1.5]])at(g,star(2.6),a,c,1.3);at(F0,g,43.3,263.2,-51.5);g.rotation.x=-Math.PI/2;g.rotation.z=Math.PI}}
 /* ===== lamps. As in Sony's product picture: a lit key is red for a picture that is on air, and amber for other choices ===== */
 const COL={r:'#ff3a30',a:'#ffa53a',g:'#2fe06a'},DEF={on:'g',nA5:'r',nB2:'r',mA3:'r',mB7:'r',pA2:'r',pB22:'a',nn0:'a',mn0:'a',pn0:'a',nt0:'a',mt0:'a',pt3:'a',nw0:'a',mw0:'a',pw0:'a',nd0:'a',md2:'a',nk0:'a',mk0:'a',ms0:'g',ms1:'a',mo2:'r',mo3:'r',po0:'r',po1:'r',pks:'a',f01:'a',f33:'a',f40:'g'};
 (()=>{for(const[m,key]of lit){const f=DEF[key];m.traverse(o=>{if(!o.isMesh||!o.material.emissive)return;o.userData.c0??=o.material.color.clone();if(!f){o.material.color.copy(o.userData.c0);o.material.emissive.set('#000');return}o.material.color.set(COL[f]).convertSRGBToLinear().multiplyScalar(.3);o.material.emissive.set(COL[f]).convertSRGBToLinear();o.material.emissiveIntensity=.72})}})();
}
/* seven segments */
const SG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcfgd'};
function seg7(c,W,H,s,n){const h=H*.62,w=h*.5,t=h*.13,st=w*1.5;let x=(W+st*n)/2-st*s.length+(st-w)/2,y=(H-h)/2;c.save();c.transform(1,0,-.1,1,H*.05,0);c.strokeStyle='#ff4a2a';c.lineWidth=t;c.lineCap='butt';const g=t*.7;for(const ch of s){const o=SG[ch]||'';const L=(a,b,d,e)=>{c.beginPath();c.moveTo(a,b);c.lineTo(d,e);c.stroke()};for(const z of o)z=='a'?L(x+g,y,x+w-g,y):z=='g'?L(x+g,y+h/2,x+w-g,y+h/2):z=='d'?L(x+g,y+h,x+w-g,y+h):z=='b'?L(x+w,y+g,x+w,y+h/2-g):z=='c'?L(x+w,y+h/2+g,x+w,y+h-g):z=='f'?L(x,y+g,x,y+h/2-g):L(x,y+h/2+g,x,y+h-g);x+=st}c.restore()}
/* the source names that the manual shows for the first ten buttons (Signal Select menu, p. 76) */
const SRC=['BLAC','IN1','IN2','IN3','IN4','IN5','IN6','IN7','IN8','IN9'];
/* ===== switcher processor: x to the right seen from the front, y up from the bottom of the case, z towards you, front panel at z = 0 ===== */
function processor(k,model){const BIG=model=='mvs6530';
 const{T,q,RP,G,NI,GOLD,at,bx,rb,cy,ring,M,DK,HO,LINE,WT,txt,side,poly,rect,lathe,many,star,inlet,usbA,ground,earthSign}=kitBits(k);
 const F=k.group(null,0,18.2*q,242*q),C=DK('#25282b',.75),FP=DK('#2c3034',.7),SIL=k.mat('#c6cacb',{metalness:.65,roughness:.3}),BK=k.mat('#c2c5c4',{metalness:.5,roughness:.4}),cs=[];
 const P=(id,o,x,y,f,opt={},z=0)=>{at(f,o,x,y,z);k.part(id,o,{zoom:5,...opt});return o},add=(o,x,y,z)=>{at(F,o,x,y,z);cs.push(o)};
 add(rb(440,172.6,449,.8,C,.02),0,86.9,-484);add(rb(438,173.4,34,.8,C,.02),0,87.8,-34.8);add(rb(438.4,174,2.2,1,FP,.02),0,88,-2.3);add(bx(440.6,1,438,HO),0,154.6,-256);
 cs.forEach((c,i)=>k.part('pcase',c,{zoom:20,n:[.7,.5,.8],at:i?undefined:[180*q,60*q,449*q]}));
 for(const x of[-187.5,187.5])for(const z of[-60.5,-440.5]){const s=side(F,[1,0,0],[0,0,1],[0,-1,0],[x,.6,z]);at(s,cy(13,16.4,DK('#121415',.9),{top:12}),0,0,0);at(s,cy(10.2,2,HO),0,0,16.2)}
 /* top: three sunk screws */
 {const t=side(F,[1,0,0],[0,0,-1],[0,1,0],[0,173.3,0]);for(const z of[52,317.4,449.8]){at(t,ring(9.6,8.6,.3,C),0,z,0);at(t,cy(8.6,.12,HO),0,z,.02);at(t,ring(6,4.4,.25,C),0,z,.1);at(t,star(4),0,z,.1)}}
 /* both sides: air outlet of 13 by 13 square holes, screws */
 for(const e of[-1,1]){const s=e>0?side(F,[0,0,-1],[0,1,0],[1,0,0],[220.1,0,0]):side(F,[0,0,-1],[0,1,0],[1,0,0],[-220.1,0,0]),v=[],D=d=>d;const g=G();for(let i=0;i<13;i++)for(let j=0;j<13;j++)v.push([375.1+i*7.5,38+j*7.5,e*.06]);g.add(many(new T.PlaneGeometry(6.2*q,6.2*q),k.mat('#040505',{roughness:1,metalness:0,side:2}),v));at(s,g,0,0,0);k.part('vent',g,{zoom:9,n:[0,0,e],at:[420*q,83*q,0]});
  for(const[d,y]of[[81.5,162],[251.4,162],[421.2,162],[25.4,142.8],[25.4,30.7]]){const o=star(4.1);if(e<0)o.rotation.y=Math.PI;at(s,o,d,y,0)}for(const[d,y]of[[335.1,125.5],[335.1,33.7],[474.2,139.7],[474.2,73.6],[474.2,7.6]]){const o=ring(3.4,2,.2,NI);if(e<0)o.rotation.y=Math.PI;at(s,o,d,y,0)}}
 /* ===== front ===== */
 {const v=[],g=G();for(let i=0;i<88;i++)for(let j=0;j<40;j++)v.push([-117+i*3.596,15.9+j*3.592,.08]);g.add(many(new T.PlaneGeometry(2.7*q,2.7*q),k.mat('#050606',{roughness:1,metalness:0}),v));at(g,k.mesh(new T.PlaneGeometry(316*q,143*q),k.mat('#000000',{transparent:true,opacity:0,depthWrite:false})),39.4,86,.2);at(F,g,0,0,0);k.part('grille',g,{zoom:14,at:[39*q,86*q,0]});
  txt(F,'MULTI FORMAT SWITCHER PROCESSOR',117,168.4,2.7,.12);txt(F,BIG?'MVS-6530':'MVS-6520',182.5,168.4,2.7,.12);
  for(const[s,y]of[['A',116.4],['B',65.5]]){const o=cy(2,.7,M('#5ee04a',.4,0));o.traverse(m=>{if(m.material?.emissive){m.material.emissive.set('#3fd22c');m.material.emissiveIntensity=.8}});P('plamp2',o,-153.5,y+14.2,F,{zoom:4});txt(F,'POWER '+s,-140.6,y+14.2,2.4,.12);
   const g=G(),f=rect(33.6,21,2);f.holes.push(rect(29.8,16.6,1,0,0,T.Path));g.add(k.ext(f,1.8*q,DK('#121415',.7),.01));at(g,bx(29.8,16.6,.3,HO),0,0,.2);at(g,rb(22.7,10.4,.8,.8,DK('#1a1c1e',.6)),0,0,.3);const r=rb(18.4,8.8,2.6,.6,DK('#141617',.5));r.rotation.y=.12;at(g,r,-1.6,0,.6);at(g,bx(.5,3.4,.05,LINE),-6.4,0,4);at(g,ring(1.7,1.3,.06,LINE),3.6,0,2.9);P('psw',g,-144.9,y,F,{press:.02,zoom:5})}
  /* rack ears with four bright brackets */
  for(const e of[-1,1]){at(F,rb(20.6,91,5,1,DK('#202326',.7),.02),e*230.4,88,-7.4);
   for(const yc of[154.4,21.6]){const g=G(),bo=poly([[-10.7,-21.3],[10.7,-21.3],[10.7,-14.4],[2.1,-14.4],[2.1,-21.3]]);
    at(g,k.ext(rect(21.4,42.6,1),8*q,SIL,.02),0,0,-5);at(g,k.ext(rect(12.6,42.6,1),4.4*q,SIL,.05),4.1,0,3);at(g,rb(9,29,3.2,.8,SIL,.03),-15,0,.6);at(g,bx(21.8,.5,1,HO),-1,14.8,3.1);at(g,bx(21.8,.5,1,HO),-1,-14.8,3.1);
    at(g,bx(13,10,.3,HO),0,0,7.35);at(g,cy(4.8,1.4,SIL,{top:4.4}),-1.6,0,7.4);for(let i=0;i<3;i++){const o=bx(5,.9,.1,HO);o.rotation.z=i*Math.PI/3;at(g,o,-1.6,0,8.85)}
    if(e<0)g.rotation.z=Math.PI;P('ears2',g,e*230.3,yc,F,{zoom:9})}}
 }
 /* ===== rear: rx to the right seen from behind ===== */
 {const R=side(F,[-1,0,0],[0,1,0],[0,0,-1],[0,0,-484.2]),B=(id,o,x,y,opt={},z=.9)=>P(id,o,x,y,R,{zoom:6,...opt},z),IK='#191b1c',t=(s,x,y,h=1.9)=>txt(R,s,x,y,h,1.05,IK);
  at(R,rb(436,170,.5,1,C,.004),0,88,.1);
  /* eight board plates */
  for(let i=0;i<8;i++){const y=160.8-20.05*i;at(R,k.ext(poly([[-168,y-6.8],[-168,y+6.8],[-165.5,y+8.9],[123.4,y+8.9],[126.2,y+6.8],[126.2,y-6.8],[124,y-8.9],[113.6,y-8.9],[113.6,y-10],[-156.8,y-10],[-156.8,y-8.9],[-165.5,y-8.9]]),.7*q,BK,.004),0,0,.2);for(const x of[-165.2,122.7])at(R,star(2.8,NI),x,y+.5,.9)}
  const X=i=>-141.2+15.99*i;for(let i=0;i<16;i++){(BIG?[161,140.8,120.8]:[161,140.8]).forEach(y=>B('pin',RP.bnc(),X(i),y));(BIG?[100.8,80.7]:[100.8]).forEach(y=>B('pout',RP.bnc(),X(i),y))}
  const d9=()=>RP.ds(19,11,9,12.5),d25=()=>RP.ds(41,11,25,23.8);
  B('stally',d9(),-116.2,62.4);[-61.3,-16.2,28.7,73.8].forEach(x=>B('rem',d9(),x,62.4));[-115.8,-45.2,25.3].forEach(x=>B('gpi',d25(),x,42.5));
  B('utilfm',RP.rj(18.5,13),71.1,42);B('fmdev',usbA(),94.9,40.5);
  B('ref',RP.bnc(),-141.2,21);B('ref',RP.bnc(),-125.4,21);at(R,bx(5.4,.8,.1,IK),-133.3,21,1);B('utilsw',RP.rj(18.5,13),-95.6,21.6);B('mvsnet2',RP.rj(18.5,13),-68.7,21.6);[-28.2,16.9].forEach(x=>B('rems',d9(),x,22.5));B('utilscu',RP.rj(18.5,13),59.9,21.6);B('sbus',RP.bnc(),89.9,21);
  /* mains inlets stand on end */
  for(const y of[113.5,48.5]){const o=inlet();o.rotation.z=Math.PI/2;const g=G();g.add(o);B('acin2',g,158.7,y,{},.4)}
  B('gnd2',ground(),160.6,13.4,{},.4);
  /* cover plate on the left, held by three screws */
  at(R,k.ext(poly([[-221.6,156],[-216.6,156],[-216.6,161.8],[-212,165.3],[-186,165.3],[-178.6,158.2],[-178.6,17.4],[-188.6,17.4],[-193.4,8.4],[-207.4,8.4],[-208.6,12.4],[-217.4,20],[-219.4,20],[-219.4,156]]),.7*q,C,.004),0,0,.4);for(const[x,y]of[[-189,160],[-180.8,78],[-200.6,14.2]])at(R,star(3.6),x,y,1);for(const y of[126.2,46.4])at(R,ring(3,2.6,.2,NI),-200,y,1)}
}
/* ===== menu panel ICP-6511: F stands on its lower edge, x to the right, y up from the lower edge, z towards you, front at z = 0 ===== */
function menuPanel(k){
 const{T,q,RP,G,NI,GOLD,at,bx,rb,cy,ring,M,DK,HO,LINE,WT,txt,side,poly,rect,lathe,many,star,inlet,usbA}=kitBits(k);
 const C=DK('#25282b',.82),BK=DK('#1b1d1f',.9),CAP=DK('#141618',.62),CW=M('#b4b6b2',.6,0),INK='#17191a',F=G();
 F.rotation.x=-.5;at(k.group(null,0,1.2,0),F,0,0,0);
 const P=(id,o,x,y,opt={},z=0,f=F)=>{at(f,o,x,y,z);k.part(id,o,{zoom:5,...opt});return o};
 /* a shell between rectangles [half width, y0, y1, z] */
 const shell=(a,m)=>{const v=[],f=(p,r,s,t)=>v.push(...p,...r,...s,...p,...s,...t),c=([w,y0,y1,z])=>[[-w,y0,z],[w,y0,z],[w,y1,z],[-w,y1,z]].map(p=>p.map(n=>n*q));for(let i=0;i+1<a.length;i++){const A=c(a[i]),B=c(a[i+1]);for(let j=0;j<4;j++){const n=(j+1)%4;f(A[n],A[j],B[j],B[n])}}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();m=m.clone();m.side=2;return k.mesh(g,m)};
 const cs=[];
 /* front frame with the sunk screen */
 {const f=rect(424,220,2.6,0,110);f.holes.push(rect(253,190.3,.6,38.1,111.5,T.Path));const o=k.ext(f,13*q,C,.03);cs.push(P('mcase',o,0,0,{zoom:14,n:[-.4,-.3,1],at:[-150*q,20*q,13*q]},-13))}
 {const f=G();f.add(shell([[126.6,16.3,206.7,0],[106.6,31.3,191.2,-4]],C));at(f,shell([[106.6,31.3,191.2,-4],[106.6,31.3,191.2,-4.8]],HO),0,0,0);at(F,f,38.1,0,0);k.part('mcase',f,{zoom:14})}
 const sc=k.screen(213*q,160*q,1100,TOPLIST);P('mdisp',sc,38.1,111.2,{zoom:9},-4.7);
 /* buttons */
 const X=[-188,-167.8,-150,-131.9,-114],Y=[182,164.4,146.6,129,111.5,93.9,76.3,58.7,41.1];
 MPK.forEach((r,j)=>r.forEach((s,i)=>{if(s==null)return;const g=G(),b=rb(12,12,3.4,1.3,CW,.03);g.add(rb(14.9,14.9,.9,1.4,HO,.006));at(g,b,0,0,.4);if(s){const l=s.split('\n'),h=Math.min(2,l.length>2?1.7:9,10.4/Math.max(...l.map(a=>a.length))*1.45);l.forEach((a,n)=>{const m=RP.tx(a,h*1.36,{color:INK});m.scale.x=.88;at(g,m,0,((l.length-1)/2-n)*h*1.5,4.35)})}P(!s?'mspare':j>6?'mpref':i?'mtop':s=='HOME'?'mhome':'msub',g,X[i],Y[j],{press:.03})}));
 /* knobs and the lines from the screen to them */
 [[158.8,146.8],[130.8,125],[102.6,102.6],[75,81.9],[46.8,60.5]].forEach(([y,y2])=>{const l=(x0,y0,x1,y1,z0)=>{const d=Math.hypot(x1-x0,y1-y0),o=bx(d,.7,.06,LINE);o.rotation.z=Math.atan2(y1-y0,x1-x0);at(F,o,(x0+x1)/2,(y0+y1)/2,z0)};l(169.3,y,164.8,y,.06);
  {const d=Math.hypot(18.4,y-y2),o=bx(d,.7,.06,LINE),g=G();o.rotation.z=Math.atan2(y-y2,18.4);g.add(o);at(F,g,155.2,(y+y2)/2,-1.75);g.rotation.y=-Math.atan2(4,20)}
  const g=G();g.add(cy(7.1,.5,HO));at(g,cy(6.4,13.5,CAP,{top:5.9}),0,0,.4);for(let i=0;i<8;i++){const a=i*Math.PI/4+.4;at(g,cy(1.2,12.6,CAP,{top:1,seg:14}),Math.cos(a)*5.8,Math.sin(a)*5.8,.4)}at(g,cy(5.9,.7,CAP,{top:5.2}),0,0,13.8);P('mknob',g,179.8,y,{turn:1})});
 /* back: tray, then the thicker middle with the channel for the cables */
 const back=(o,at0)=>{at(F,o,0,0,0);k.part('mcase',o,{zoom:14,n:[0,0,-1],at:at0})};
 back(shell([[208,1,219,-13],[201.5,1.4,218.6,-20],[195.2,9.6,210.4,-32]],BK));
 {const f=rect(390.4,200.8,2,0,110);f.holes.push(poly([[-45.8,9.7],[45.8,9.7],[45.8,113.3],[-45.8,113.3]],T.Path));back(k.ext(f,.6*q,BK,0));F.children[F.children.length-1].position.z=-32.3*q}
 /* channel floor and walls */
 at(F,bx(96,111,.6,BK),0,57.8,-22.7);for(const e of[-1,1]){at(F,bx(2.4,106,10.4,BK),e*46.7,61.3,-27.4)}
 {/* hump: one half, mirrored */
  const V=[[138,52.2,-32],[138,200,-32],[134,55.2,-36.5],[134,197.2,-36.5],[51,57,-32],[51,193.2,-32],[51,59.6,-46],[51,190.6,-46]],T3=[[0,1,3,2],[2,3,7,6],[0,2,6,4],[1,5,7,3]];
  for(const e of[-1,1]){const v=[];for(const[a,b,c,d]of T3)for(const i of[a,b,c,a,c,d]){const p=V[i];v.push(e*p[0]*q,p[1]*q,p[2]*q)}const g=new T.BufferGeometry;g.setAttribute('position',new T.Float32BufferAttribute(v,3));g.computeVertexNormals();const m=BK.clone();m.side=2;back(k.mesh(g,m));
   /* the wall beside the channel, with the round finger notch */
   at(F,bx(4.6,54,14,BK),e*48.5,86.5,-39);at(F,cy(5.6,23,BK),e*48.5,94.2,-46)}
  const o=k.ext(poly([[-51,113.3],[51,113.3],[51,190.6],[-51,190.6]]),23*q,BK,0);at(F,o,0,0,-46);k.part('mcase',o,{zoom:14,n:[0,0,-1]});
  const e=k.ext(poly([[190.6,-46],[193.4,-32],[190.6,-32]]),102*q,BK,0),g=G();e.rotation.set(Math.PI/2,Math.PI/2,0);g.add(e);at(F,g,-51,0,0)}
 /* screws and threaded holes, seen from behind */
 const R=side(F,[-1,0,0],[0,1,0],[0,0,-1],[0,0,0]);
 for(const[x,y,z]of[[201.7,20,20],[-201.7,20,20],[-201.7,200,20],[201.7,186.8,20],[0,211.4,24]]){at(R,cy(4,9,BK),x,y,z-1);at(R,star(2.4,NI),x,y,z+8)}
 for(const[x,y,z]of[[0,12.3,23],[40,119.4,46],[-40,119.4,46]]){at(R,ring(4,2.6,.4,BK),x,y,z+.1);at(R,star(2.4,NI),x,y,z)}
 {const g=G();for(const x of[-189,189])for(const y of[27.3,45,145]){at(g,ring(2.6,1.5,.5,NI),x,y,0);at(g,cy(1.5,.1,HO),x,y,.02)}at(R,g,0,0,32.35);k.part('mhole',g,{zoom:12,at:[-189*q,45*q,.4*q]})}
 /* connectors at the end of the channel; they point down */
 {const D=side(F,[1,0,0],[0,0,1],[0,-1,0],[0,113.3,-34]);const pl=bx(91.6,23,.6,DK('#17191a',.7));at(D,pl,0,-.4,0);
  const j=G();j.add(ring(5.2,3.6,3,HO));at(j,cy(3.6,.4,HO),0,0,.1);at(j,cy(1,4,NI),0,0,0);P('mdc',j,-31.5,1.6,{n:[0,-.47,.9]},.4,D);
  {const g=G(),N2=k.mat('#c9cccb',{metalness:.7,roughness:.3});g.add(rb(39,9.6,1,1,NI));for(const e of[-1,1])at(g,cy(2.2,4.4,NI,{seg:6}),e*16.4,0,1);at(g,k.ext(rect(27.6,9.4,2.4),4.4*q,N2,.01),0,0,1);at(g,rb(25.4,7.4,.2,1.6,M('#eceeee',.6,0),0),0,0,5.4);const v=[];for(let r=0;r<3;r++)for(let c=0;c<8;c++)v.push([-4.6+c*1.95,2-r*2,5.75]);g.add(many(new T.PlaneGeometry(1*q,.8*q),k.mat('#0a0b0b'),v));at(g,bx(5.4,.7,.1,'#0a0b0b'),-9.4,0,5.7);P('mdvi',g,0,2.7,{n:[0,-.47,.9]},.4,D)}
  {const g=G();g.add(rb(12.6,11.6,1.6,.6,NI));at(g,k.ext(poly([[-4.2,-3.9],[4.2,-3.9],[4.2,2],[2.4,3.9],[-2.4,3.9],[-4.2,2]]),.2*q,HO,0),0,0,1.6);at(g,rb(5.6,3.2,1,.3,M('#e9ecec',.6,0)),0,-.3,1.7);P('musbb',g,31.9,2.7,{n:[0,-.47,.9]},.4,D)}}
 /* USB socket on the left side */
 {const L=side(F,[0,0,1],[0,1,0],[-1,0,0],[-204,0,0]);const h=rb(12.6,15.4,3.4,.6,HO);at(L,h,-22,61.6,-.6);const u=usbA();u.rotation.z=Math.PI/2;const g=G();g.add(u);P('musba',g,-22,61.6,{n:[-1,0,-.1]},2.6,L)}
}
/* the buttons of the menu panel, user's guide p. 37; null = no button there, '' = no text */
const MPK=[['HOME','M/E\n1','','P/P',''],['SUB\nMENU\nSITE','FRAME\nMEM','COLOR\nBKGD','AUX',''],[null,'COPY\nSWAP','MISC','STATS',''],[null,'DME','GLB\nEFF','',''],[null,'RTR','MPE','DEV','MCRO'],[null,'KEY\nFRAME','EFF','SNAP\nSHOT','SHOT\nBOX'],[null,'FILE','USER\nSETUP','ENG\nSETUP','DIAG'],[null,'PREFS\n1','PREFS\n2','PREFS\n3','PREFS\n4'],[null,'PREFS\n5','PREFS\n6','PREFS\n7','PREFS\n8']];
/* the top menu list that the screen shows after power-on, p. 38 */
const TOPLIST=(c,W,H)=>{c.fillStyle='#0c0b12';c.fillRect(0,0,W,H);c.textAlign='center';c.textBaseline='middle';const f=W/218;MPK.slice(0,7).forEach((r,j)=>r.slice(1).forEach((s,i)=>{const x=(28+i*35)*f,y=(12+j*22)*f,w=31*f,h=16.5*f;c.fillStyle='#31524f';c.fillRect(x,y,w,h);c.fillStyle='#4a706c';c.fillRect(x,y,w,1.4*f);c.fillStyle='#e6eeee';c.font='600 '+5.2*f+'px "Barlow Semi Condensed",Arial,sans-serif';const l=s.split('\n');l.forEach((a,n)=>c.fillText(a,x+w/2,y+h/2+(n-(l.length-1)/2)*5.6*f))}));c.fillStyle='#4b3a72';c.fillRect(181*f,141*f,31*f,19*f);c.fillStyle='#e6e2f0';c.font='600 '+5*f+'px "Barlow Semi Condensed",Arial,sans-serif';c.fillText('Shutdown',196.5*f,147*f)};

const PVW=N=>{const s=N>2?2.2:0,z=N>2?6.6:4.4;return{three:{n:'Overview',az:-16,el:46,d:N>2?56:52,t:[0,3.4,0]},top:{n:'From above',az:0,el:87.4,d:N>2?50:47,t:[0,4,0]},left:{n:'Cross-points',az:0,el:80,d:27,t:[-8.6,4,s]},ext:{n:'Bank and macro buttons',az:0,el:80,d:15,t:[-.8,4,s+2.2]},trans:{n:'Transition blocks',az:0,el:80,d:17,t:[6.4,4,s]},flexi:{n:'Flexi Pad',az:0,el:80,d:12,t:[15,4,z-2.2]},dev:{n:'Device control',az:0,el:80,d:12,t:[15,4,z-6.6]},rear:{n:'Back',az:180,el:2,d:50,t:[0,3,-1]},io:{n:'Connectors',az:180,el:-4,d:18,t:[5.6,1.6,-1]},side:{n:'Side',az:-90,el:0,d:36,t:[0,3,0]}}},
MV={three:{n:'Overview',az:-24,el:22,d:21,t:[0,4,-1.4]},front:{n:'Front',az:0,el:28.6,d:18,t:[0,4.2,-1.6]},keys:{n:'Buttons',az:0,el:28.6,d:10,t:[-4.9,4.2,-1.6]},back:{n:'Back',az:180,el:-28,d:18,t:[0,4.2,-1.6]},con:{n:'Connectors',az:180,el:-62,d:9,t:[0,3.2,-1.8]},side:{n:'Left side',az:-90,el:0,d:17,t:[0,4,-1.4]}},
RV={three:{n:'Overview',az:24,el:18,d:34,t:[0,3.4,0]},front:{n:'Front',az:0,el:0,d:29,t:[0,3.4,0]},rear:{n:'Back',az:180,el:0,d:29,t:[0,3.4,0]},con:{n:'Connectors',az:180,el:0,d:18,t:[.6,3,0]},side:{n:'Side',az:90,el:0,d:30,t:[0,3.4,0]},top:{n:'From above',az:0,el:88,d:40,t:[0,3.4,0]}};
const url='https://cdn-docs.av-iq.com/other/MVS6530PAC_UserGuide.pdf',IM=['https://cdn-docs.av-iq.com/other/MVS6530PAC_InstallationManual.pdf','https://cdn-docs.av-iq.com/other/ICP6530_Installation%20Manual%20E1R1.pdf','https://cdn-docs.av-iq.com/other/MVS6530PAC_StartupGuide.pdf'];
const task=(n,say,steps,c,go,p,m=A)=>({n,say,steps,c,go,p,m});
const pi='The unit in the rack that mixes the video. All video cables go in here, and the control panel controls it over a network cable. ';
Guide({title:'Sony MVS-6500 series',maker:'Sony',intro:'Live switchers for studios and broadcast trucks. This is the ICP-6520 control panel, with one mixing bank and a program bank. Click any part to see what it does.',example:'dissolve',
 models:[{id:'icp6520',n:'ICP-6520 panel',over:{title:'Sony MVS-6500 series: ICP-6520 control panel'}},
 {id:'icp6530',n:'ICP-6530 panel',over:{title:'Sony MVS-6500 series: ICP-6530 control panel',intro:'The larger control panel, with two mixing banks and a program bank. Click any part to see what it does.',views:PVW(3)}},
 {id:'icp6511',n:'ICP-6511 menu panel',over:{title:'Sony MVS-6500 series: ICP-6511 menu panel',intro:'A touch screen with buttons and knobs for the menus. It connects to the control panel with two cables. Click any part to see what it does.',example:'favorites',views:MV,center:[0,4,-1.4],dist:19}},
 {id:'mvs6520',n:'MVS-6520 processor',over:{title:'Sony MVS-6500 series: MVS-6520 processor',intro:pi+'This one has 32 inputs and 16 outputs. Click any part to see what it does.',example:'tally',views:RV,center:[0,3.4,0],dist:29}},
 {id:'mvs6530',n:'MVS-6530 processor',over:{title:'Sony MVS-6500 series: MVS-6530 processor',intro:pi+'This one has 48 inputs and 32 outputs. Click any part to see what it does.',example:'tally',views:RV,center:[0,3.4,0],dist:29}}],
 manual:{name:"MVS-6500 System User's Guide (PDF)",url,date:'Sony, 2012. This copy is hosted by AV-iQ, a product database',note:'Sizes and connector types come from two Sony installation manuals. The colours follow product pictures.'},
 groups:[{id:'xpt',n:'Choosing pictures',zoom:8},{id:'tr',n:'Transitions',zoom:7},{id:'ikey',n:'Keys on their own',zoom:6},{id:'flex',n:'Flexi Pad',zoom:7},{id:'dev',n:'Device control',zoom:7},{id:'mp',n:'Menu panel',zoom:7},{id:'vid',n:'Video connections',zoom:7},{id:'ctl',n:'Control and tally connections',zoom:7},{id:'con',n:'Connections',zoom:7},{id:'pow',n:'Power',zoom:6},{id:'unit',n:'Case',zoom:20}],
 views:PVW(2),center:[0,4,0],floor:-.07,dist:42,controls,build,start:{n:'Pick a part',what:'Drag to turn the model. Click a button, knob or connector to read what it does. The buttons below the model show each part and the back. Above it you can choose between the panels and the processors. Further down is a copy of the menus that works.'},
 tasks:[
 task('Put another picture on air at once','cut, switch camera, take camera 2, hot cut, andere camera, schakelen',['Press the source in the program row. It cuts at once.','Or choose the source in the preset row first, and then press CUT in the PGM/PST bank.'],['pgm','pst','cut'],0,[54,57,64]),
 task('Dissolve to another picture','mix, crossfade, fade to camera, overvloeien, dissolve',['Press BKGD in the PGM/PST bank.','Press the new source in the preset row.','Press MIX.','Press AUTO TRANS, or move the fader lever.'],['next','pst','type','auto','lever'],0,[57,58,65]),
 task('Do a wipe','wipe pattern, slide, veeg, schuif',['Press BKGD and choose the new source.','Press WIPE, or DME for a wipe that moves the picture.','Choose the pattern in the menu, Wipe, Main Pattern.','Press AUTO TRANS, or move the fader lever.'],['type','next','wdir','auto'],'1151',[57,58,93]),
 task('Change how long a transition takes','transition speed, slower fade, faster, duration, rate, snelheid, langer, korter',['Press TRANS RATE on the Flexi Pad.','Press the bank, such as M/E1 or P/P.','Press TRNS SEL and then TRNS.','Enter the time with the number buttons and press ENTR.'],['mode','fregion','recall','rate'],'3231',[62,142]),
 task('Fade to black','ftb, black screen, end of show, zwart, uitfaden',['No button on the panel does this. Run it with a GPI pulse or a macro.','Set the time in PGM/PST, Misc, Transition, FTB.'],['mode','recall'],'1471',[70,71]),
 task('Put a title or logo in the picture','key on, lower third, graphics, dsk, overlay, titel, logo, ondertitel',['Press the button of that key in the first row, and the source in the second row.','Set the kind of key in the menu, Key, Type.','Press KEY ON to cut it in, or KEY TRANS to fade it in.'],['row1','row2','kon','ktrans'],'1411',[54,69,75]),
 task('Take a title or logo out','key off, remove graphics, titel weg',['Press the KEY ON button that is lit to cut it out.','Or press KEY TRANS to fade it out.'],['kon','ktrans'],0,[32,69]),
 task('Make a green screen key','chroma key, blue screen, virtual, green screen, blauw scherm',['Open M/E-1, Key1, Type and choose Chroma. Choose Self as the key source.','Press Chroma Adjust.','Press Sample Mark. Put the white box on the green background.','Press Auto Start.'],['row1','row2'],'1111.1',[76,77,79]),
 task('Set the clip and gain of a key','key adjust, edges dirty, clip gain density, sleutel instellen',['Open the Type page of the key. Change Clip, Gain and Density.','Or press KEY ADJ on the Flexi Pad and turn the four knobs.'],['mode','knobs','dmenu'],'1111',[75,85]),
 task('Put a border or shadow around a key','edge, outline, drop shadow, rand, schaduw',['Open the Edge page of the key.','Choose the kind of edge, such as Border, Drop Border or Outline.'],['deleg'],'1112',[80,81]),
 task('Hide a part of a key','mask, crop, garbage matte, masker, afsnijden',['Open the Main Mask page of the key and set the mask.'],['deleg'],'1113',83),
 task('Change which key lies in front','key priority, layer order, bring to front, volgorde, voorgrond',['Turn KEY PRIOR off to change the order of now, or on for after the transition.','Hold PRIOR SET and press the key that must come to the front.'],['priorset','next','prio'],'1173',[32,59]),
 task('Copy a key to another key','duplicate key, copy m/e, sleutel kopieren, instellingen kopieren',['Hold the KEY1 delegation button and press KEY3. Key 1 is now copied to key 3.','You can also press a key button of another bank.','To undo it, open Copy/Swap in the menu and press Undo.'],['deleg'],'3112',[70,141]),
 task('Make a picture in picture','pip, resize key, two box, small picture, beeld in beeld, verkleinen',['Put the picture on key 1 or 2.','Press RSZR CTRL and then the button of the key, such as K1RSZ.','Press RSZR to turn the resizer on.','Press LOC. Use the trackball to move the picture and the ring to change its size.'],['dregion','dop','ball','zring'],'1115',[34,87,88]),
 task('Move or turn a picture in 3D','dme, digital effects, rotate, perspective, spin, draaien',['Press DME1 or DME2 in the device control block.','Press LOC XYZ to move the picture, LOC SIZE to change its size or ROT to turn it.','Use the trackball and the ring. Hold SRC or TRGT for small steps.','Press CLR WORK BUFR twice to reset everything.'],['dregion','dop','ball','zring'],'4111',[161,162]),
 task('Try a transition first','preview transition, rehearse, test, oefenen, uitproberen',['Press TRANS PVW.','Do the transition with the lever, AUTO TRANS or CUT. Only the preview output shows it.'],['tpvw','lever'],'7334',[32,66]),
 task('Fix a lever that does nothing','fader not in sync, non sync, t-bar does not work, hendel doet niets',['Look at the status bar. Non Sync shows that the lever and the transition are not in step.','Move the lever to the end where Non Sync shows. After that it works again.'],['fstat','lever'],0,65),
 task('Reach more sources than 23','shift, input 24, second page, more inputs, meer bronnen',['Hold SHIFT and press the button. That gives numbers 24 to 46.'],['xshift','names'],0,55),
 task('Choose what goes to an AUX output','aux bus, monitor output, record output, aux uitgang',['Press the AUX button in the first row.','Press the source in the second row.','Give the AUX bus an output in Engineering Setup, Switcher, Output.'],['row1','row2'],'7333.1',[54,342]),
 task('Mix between two pictures on an AUX output','aux dissolve, aux fade, aux mix, aux overvloeien',['Join two AUX buses first, in Engineering Setup, Switcher, Output, Aux Mix.','Press the AUX button in the first row and the picture of now in the second row.','Press AUX MIX.','Press the new picture in the second row.'],['row1','row2','auxmix'],'7333.12',[71,345]),
 task('Freeze a picture and keep it','still store, freeze frame, frame memory, screenshot, stilstaand beeld',['Choose the signal on the bus of the frame memory source.','Open Frame Memory, Still, Freeze/Store. Choose the memory and press Freeze Enable.','Press Frame. Press Store and enter a name.','Save the file to a disk too. The memory is empty after a power off.'],['row1','row2'],'2512',[122,123]),
 task('Show a still','recall still, load picture, foto tonen, still oproepen',['Open Frame Memory, Still, Recall.','Choose the frame memory, the folder and the picture. Press Recall.','Choose that frame memory on the panel, like any other source.'],['row2','pst'],'2511',[119,123]),
 task('Play a clip','video clip, animation, play movie, filmpje afspelen',['Recall the clip in Frame Memory, Clip, Recall.','Press Play on the Play page. Or press DEV on the panel and use PLAY and STOP there.'],['dregion','dop','zring'],'2522',[128,129]),
 task('Save the settings of a bank','snapshot, store setup, save look, instellingen bewaren',['Press SNAPSHOT on the Flexi Pad and choose the region.','Press BANK SEL and choose a bank.','Hold SNAPSHOT and press a memory button.'],['mode','fregion','recall'],'1177',261),
 task('Use saved settings','recall snapshot, load look, snapshot oproepen',['Press SNAPSHOT on the Flexi Pad and choose the region.','Press the memory button. UNDO goes back.'],['mode','fregion','recall'],'1177',[262,263]),
 task('Save the settings of a key','key snapshot, key preset, key bewaren',['Press the delegation button of the key.','Hold K-SS STORE and press 1 to 4. On the PGM/PST bank, hold KEY SS instead.','Press 1 to 4 later to use it again.'],['deleg','kstore','ksnap','klsel'],0,91),
 task('Do several things with one button','shotbox, macro, automate, sequence, automatisch, meerdere dingen tegelijk',['For snapshots and effects together, use a shotbox. Press SHOTBOX and then the register.','For a series of button presses, use a macro. Press MCRO and then the register.'],['mode','recall','edit'],0,[36,269,273]),
 task('Let a macro run when I press a source','macro attachment, link macro, macro aan knop koppelen',['Recall the macro on the Flexi Pad.','Hold PRE MCRO or POST MCRO and press the source button.','Turn MCRO ATTCH ENBL on.'],['macro','mode','recall'],'5412',[28,284]),
 task('Swap two banks','exchange m/e, swap program bank, banken verwisselen',['Press M/E1 SEL on the PGM/PST bank. The two banks change places. The bank display shows the new name.'],['banksel','bankdisp'],0,[28,55]),
 task('Give a source a name','label input, source name, rename camera, naam van ingang',['Open Engineering Setup, Panel, Xpt Assign, Src Name/Src Color Select.','Choose the source, press Source Name and type the name.'],['names'],'7322.6',[322,323]),
 task('Choose which source is on which button','assign inputs, button order, crosspoint assign, map, knoppen indelen',['Open Engineering Setup, Panel, Xpt Assign.','Make a table and choose it for the bank.'],['pgm','names'],'7322',[321,323]),
 task('Block a button','inhibit, lock crosspoint, prevent mistake, knop blokkeren',['Give Inhibit Set to a button in the first row, in the Setup menu.','Hold it and press the button that you want to block. It flashes amber.','Do the same again to free it.'],['row1','pgm'],'7326.13',[55,56]),
 task('Show the safe area','safe title, title safe, safe zone, kader, veilige zone',['Open Misc, Safe Title.','Choose the signal and press Safe Title.'],['dmenu'],'3221',142),
 task('Fill the sides of a 4:3 picture','side flags, pillarbox, black bars, zwarte balken',['Open Misc, Enable, Side Flags.','Press Bkgd A or Bkgd B of the bank.'],['dmenu'],'3213',[146,337]),
 task('Set the video format','1080i, 720p, 50 or 59.94, resolution, beeldformaat',['Open Engineering Setup, System, Format.','Press Signal Format and choose. Press Execute. You lose the pictures in the frame memory.'],['dmenu'],'7313',[304,305]),
 task('Show several pictures on one monitor','multiviewer, multi view, quad split, mozaiek',['Open Engineering Setup, Switcher, Output, Multi Viewer.','Choose a small picture and the signal for it. Press Set.','Give the multi viewer an output in Output Assign.'],['dmenu'],'7333.9',[342,344,345]),
 task('Turn the panel off safely','shutdown, power off, close down, afsluiten, uitzetten',['Press Shutdown on the first menu screen and follow the instructions.','Wait until the screen is black and the light on POWER is out.','Then turn off the mains.'],['power','plamp'],'act:top',50),
 /* menu panel */
 task('Open a menu page by its number','page number, jump to menu, menu nummer',['Press the page number at the top left of the menu screen.','Type the number and press Enter.'],['mdisp'],'act:win',41,[...A,...M1]),
 task('Put a setting back to standard','default, reset value, undo change, standaard terugzetten',['Press Default Recall at the bottom left of the menu screen.','Press the setting, or a button on the left for the whole function.'],['mdisp'],'1111',[45,46],[...A,...M1]),
 task('Make a shortcut to a menu page','favorites, bookmark, snelkoppeling, favoriet',['Open the page. Press the page number at the top left.','Press Add Favorite. The page is now a button in the Shortcut menu, behind the HOME button.'],['mhome'],'0021',[46,47],M1),
 task('Change what a menu button opens','assign top menu button, custom button, prefs, knop instellen',['Open Engineering Setup, Panel, Config, Top Menu Assign to change the menu buttons.','The PREFS buttons are set in Engineering Setup, Panel, Prefs/Utility.'],['mtop','mspare','mpref'],'7321.19',[319,325],M1),
 task('Connect the menu panel','cable, dvi, usb, menu panel no picture, aansluiten',['Connect the two DVI-D connectors.','Connect DEVICE at the back to DEVICE 1 of the control panel.','Connect the AC adaptor.'],['mdvi','musbb','mdc'],0,[51,52],M1),
 task('Save the settings to a USB stick','backup, save setup, export, usb stick, reservekopie',['Put the USB stick in the socket on the side.','Open File and the kind of data. Above one of the two lists, choose Removable Disk.','Choose what to save and press Save.'],['musba'],'7111',[52,296,297],M1),
 /* processors */
 task('Give an output its signal','output assign, program output, preview output, clean feed, uitgang instellen',['Open Engineering Setup, Switcher, Output, Output Assign.','Choose the output and the signal.'],['pout'],'7333.1',342,B),
 task('Send tally to the cameras','tally light, red light, on air lamp, rood lampje',['Connect the TALLY/GPI connectors, or SERIAL TALLY.','Set them in Engineering Setup, Router/Tally.'],['gpi','stally'],'7366',[49,363,365],B),
 task('Synchronise the switcher','genlock, reference, sync, black burst, synchroniseren',['Connect the sync signal to REF INPUT. Put the terminator on the other REF INPUT connector.','For HD, choose Tri Sync or BB in Engineering Setup, System, Format.'],['ref'],'7313',[49,305],B),
 task('Connect the panel to the processor','network cable, lan, mvs connector, aansluiten',['Put a LAN cable between the two MVS connectors.','If a device does not show up, press Auto Config in Engineering Setup, System, Network Config.'],['mvsnet2'],'7311',[49,304],B),
 task('Control a recorder','vtr, disk recorder, vdcp, 9-pin, recorder bedienen',['Connect it to REMOTE 1 to 4.','Set the kind of device in Engineering Setup, Panel, Device Interface, Serial Port Assign.'],['rem'],'7325.5',[49,222,331],B),
 task('Find out what is wrong','alarm, red lamp, no power, error log, storing, rode lamp',['Look at the lamps of the power supplies. Red means a fan fault or a supply that is off. No light means a fault.','Look in the menu, Diag, Error Status.'],['plamp2','psw'],'7411',[48,417],B)],
 menus:{frame:'menu.html',title:'Menu screen',intro:'This is a working copy of the menus. Press the page number at the top left to jump to a page. The manual shows 39 of the pages, and those look as in the manual. The other pages are plain lists on green, with the buttons that the manual describes.',tabs},
 modelNote:'The 3D models are built to the drawings in Sony\'s User\'s Guide and installation manuals. The colours follow product pictures. No maker logos are shown.',
 unsure:['The colours of lit buttons on the models. They follow product pictures and show one moment of use.','The exact curve of the fader and its lever.','The underside of all units, and the openings on the right side of the panels. The manuals do not draw them.','The plate on the back edge. The manual draws it on the ICP-6520 only.','How deep the menu screen lies in the ICP-6511, and two small blocks near its connectors, which the model leaves out.','The left side of the processors. It is drawn as the mirror image of the right side.','The order of the REMOTE 1 to 4, TALLY/GPI and AC IN A and B connectors on the back.'],
 gaps:['The names in the displays are examples from the manual. In real use they show your own sources.',
 'The buttons without text stay without text. The manual does not say what they do from the factory. On the ICP-6530, the middle bank buttons are probably for M/E-2, but the manual does not show their text.',
 'The model shows the PGM/PST bank with four keys. The MVS-6530 has eight there, with some other button names (page 395 to 399). The manual shows no full picture of that panel.',
 'Pages 32 and 59 of the manual do not agree on when KEY PRIOR must be lit. This guide follows page 32.',
 'The manual draws 39 menu pages. All other pages in the copy are our own plain lists, on green, and they say so.',
 'The manual names 24 more menu pages without a description. The copy says so on those pages.',
 'The menu copy has the pages of M/E-1. The pages of M/E-2 are the same, with 12 instead of 11 at the start of the number.',
 'Values in the pictured pages are the examples in the manual, not standard settings. The manual gives no standard value or range for most settings, so those stay blank.',
 'Pictures of stills and clips are left out, so those boxes are black.',
 'Not every digital effect works on every effects unit. Pages 402 and 403 of the manual list the differences.',
 'What you do on the 3D panel does not change the menu copy.'],
 sources:[{n:'Sony MVS-6500 System User\'s Guide (hosted by AV-iQ)',url},{n:'Sony MVS-6500 Startup Guide',url:IM[2]},{n:'Sony installation manual for the control panels ICP-6520, ICP-6530 and ICP-6511',url:IM[0]},{n:'Sony installation manual for the processors MVS-6520 and MVS-6530',url:IM[1]}]});
}
