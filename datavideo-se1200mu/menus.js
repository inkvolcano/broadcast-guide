/* SE-1200MU control software: every button and menu page. Shared by device.js (the setting list) and sim.js (the working copy).
   Texts are ours, facts from the instruction manual (p = pages). Values are the ones in the manual's pictures; they are not called factory values unless the manual does so.
   cell: [column 0-4, label on screen, id, kind, start value, extra]. kinds: num (key pad, r = printed scale), int (big number), dial (degrees), sw (Off/On), list, act (button), text */
const SE=(()=>{
const OUT=['MultiView','PGM Out','PVW Out','PGM DSK1','PVW DSK1','Clean PGM','Clean PVW','Input 1','Input 2','Input 3','Input 4','Input 5','Input 6'];
const pct=[0,100],num=(c,l,id,d,what,p,x={})=>({c,l,id,k:'num',d,r:pct,dec:2,what,p,...x}),
 list=(c,l,id,d,v,what,p,x={})=>({c,l,id,k:'list',d,v,what,p,...x}),sw=(c,l,id,d,what,p,x={})=>({c,l,id,k:'sw',d,what,p,...x}),int=(c,l,id,d,what,p,x={})=>({c,l,id,k:'int',d,what,p,...x}),act=(c,l,id,what,p,x={})=>({c,l:x.top||'Select',t:l,id,k:'act',what,p,...x}),dial=(c,l,id,d,what,p,x={})=>({c,l,id,k:'dial',d,r:[0,360],dec:2,what,p,...x});
const colour=(pre,c0,L,S,H,p)=>[num(c0,'Luma',pre+'l',L,'How bright the colour is.',p),num(c0+1,'Sat',pre+'s',S,'How strong the colour is. 0 is white, grey or black; a higher value moves the cross from the middle of the wheel to the edge.',p),dial(c0+2,'Hue',pre+'h',H,'Which colour, as an angle on the wheel: red is 0 degrees, green about 120, blue about 240.',p)];
const M={
home:{n:'Home',subs:{home:{t:'SE-1200',pic:[38,39],nomenu:1,c:[
 int(1,'M/E Trans','me',50,'How long the AUTO button takes for a mix, wipe or clip, in frames. A small number is fast, a large one is slow.',[37,38,42],{pad:'Duration',k2:'transition time speed duration overgang tijd sneller langzamer'}),
 int(2,'DSK Trans','dt',60,'Shown next to M/E Trans. The manual does not explain it; the name points to the AUTO button for the downstream keys.',[37,38],{pad:'Duration'}),
 int(3,'FTB Trans','ft',60,'Shown next to M/E Trans. The manual does not explain it; the name points to fade to black.',[36,37,38],{pad:'Duration'})]}}},
keyer:{n:'Keyer',subs:{
 ctrl:{n:'Keyer Control',t:'* Keyer Control',pic:46,body:'curve',c:[
  num(0,'Lift','k.lift',0,'Adjusts the dark parts of the key picture.',[45,46,51],{r:[-100,100],k2:'luma key black clip'}),num(1,'Gain','k.gain',1,'Adjusts the light parts of the key picture.',[45,46,51],{r:[0,1],dec:3,k2:'luma key white clip'}),num(2,'Opacity','k.op',100,'How see-through the whole key picture is.',[45,46,51],{k2:'transparent'}),sw(3,'Invert','k.inv',0,'Turns the key around, so the background shows through the light parts and not through the dark parts.',[45,46,51])]},
 matte:{n:'Keyer Matte',t:'* Keyer Matte',pic:[46,47],body:'wheel:m.',what:'The colour for the keyer matte. Zero for all three gives black; Luma 100 with Sat and Hue at zero gives white.',c:colour('m.',0,0,0,0,[46,47])}}},
chroma:{n:'Chroma',subs:{
 cm:{n:'Chroma Matte',t:'* Chroma Key Ctrl',pic:60,body:'wheel:c.',what:'Choose the colour that has to disappear, such as the green or blue of the backdrop.',c:[
  act(0,'Chroma Key Auto','cauto','Shown on the screen, but the manual does not explain it.',60),
  num(1,'Luma','c.l',100,'How bright the key colour is.',60),dial(2,'Hue','c.h',120,'The colour to remove. Red is 0 degrees, yellow 60, green about 120, cyan 180, blue about 240.',60,{k2:'green screen blue screen groen scherm'}),
  sw(3,'Bgnd Suppress','c.bs',1,'Removes the brightness of the backdrop from the result. Use it when the edges around the person look light.',[60,61,62,63],{k2:'light edges halo'}),num(4,'Opacity','c.op',100,'How see-through the chroma key is.',61)]},
 ck:{n:'Chroma Key Ctrl',t:'* Chroma',pic:61,body:'two',what:'How much of the picture is seen as backdrop.',c:[
  dial(0,'Key Acceptance','c.ka',120,'The range of colours around the key colour that disappears. The manual advises to start at 120 degrees and adjust from there.',[61,62],{k2:'chroma tolerance range'}),
  num(1,'K Fgnd Level','c.kf',10,'For light parts. Raise it when light parts of the picture become too see-through.',62,{r:[-100,100],k2:'key lift key gain'}),num(2,'K Bgnd Level','c.kb',20,'For dark parts. Raise it when dark parts of the picture become too see-through.',62,{k2:'key lift key gain'}),num(3,'Highlight','c.hi',100,'Shown on the screen, not explained in the text of the manual.',61),num(4,'Lowlight','c.lo',100,'Shown on the screen, not explained in the text of the manual.',61)]},
 cs:{n:'Color Spill',t:'* Chroma',pic:62,body:'two',what:'Takes the green or blue glow of the backdrop off the person in front.',c:[
  dial(0,'Chroma Acceptance','c.ca',140,'The range of colours in which the glow is removed. The manual advises to start at 120 degrees.',[62,63],{k2:'spill green glow groene gloed'}),num(1,'Chroma Suppress','c.cs',20,'How strongly the colour is removed. At 0 only the exact key colour goes; at 100 every colour in the range turns grey. The manual advises to start at 50.',63,{k2:'spill suppression'})]}}},
mask:{n:'Mask',subs:{mask:{t:'* Mask',pic:65,body:'mask',nomenu:1,what:'A rectangle around the part of the key picture that you want to keep. What lies outside it is gone. Works with the chroma key and the luma key.',c:[
 sw(0,'Enable','ma.on',0,'Turns the mask on.',[64,65],{k2:'garbage matte'}),...['Left','Right','Top','Bottom'].map((n,i)=>num(i+1,i==3?'Bot':n,'ma.'+'lrtb'[i],[27.5,36.5,0,2][i],`Moves the ${n.toLowerCase()} edge of the mask inwards, in percent of the picture. 0 means no mask at that edge.`,[64,65]))]}}},
matte:{n:'Matte',subs:{bus:{n:'Bus Matte',t:'Bus Matte',pic:56,body:'wheel:b.',what:'The plain colour that the Bkg buttons put on a bus, for when you want a full colour and not black.',c:colour('b.',0,100,80,0,56).map(q=>({...q,k2:'background colour plain color'}))}}},
pip:{n:'P-in-P',subs:{
 pos:{n:'Position',t:'P-in-P Position',pic:53,body:'pos',c:[num(0,'X','p.x',.25,'Moves the small picture left or right.',53,{r:[-1,1],dec:3,k2:'picture in picture move'}),num(1,'Y','p.y',.141,'Moves the small picture up or down.',53,{r:[-1,1],dec:3,k2:'picture in picture move'}),num(2,'Z','p.z',.4,'The size of the small picture. 1.0 fills the screen, 0.5 is half. The NORM button brings it back to 0.40.',53,{r:[0,1],dec:3,k2:'picture in picture size bigger smaller zoom'})]},
 bor:{n:'Border',t:'P-in-P Border',pic:54,body:'wheel:pb.',c:[num(1,'Size','pb.w',3,'How thick the border is. A thicker border hides more of the small picture. Set it to 0 when you see thin black lines around the small picture; if they stay, use Crop.',54,{k2:'frame rand'}),...colour('pb.',2,65.1,90,180,54)]},
 crop:{n:'Crop',t:'P-in-P Crop',pic:55,body:'crop',c:['Left','Right','Top','Bottom'].map((n,i)=>num(i,i==3?'Bot':n,'pc.'+'lrtb'[i],[5,5,10,10][i],`Cuts off the ${n.toLowerCase()} side of the small picture.`,55)).concat(num(4,'Size','pc.a',0,'Cuts the same amount off all four sides at once.',[54,55]))}}},
audio:{n:'Audio',subs:{
 ctl:{n:'Audio Control',t:'Audio',pic:80,c:[list(0,'Audio Mode','au.m','Off',['Off','Analog'],'Analog uses the XLR inputs. Off mutes them.',81,{noNum:2,k2:'no sound mute geluid'}),list(1,'Audio Source','au.s','External',['External','Follow','Input 1','Input 2','Input 3','Input 4','Input 5','Input 6'],'Where the sound comes from. The picture of the Windows program shows only External; the other choices are in the picture of the Mac program.',[80,81]),
  sw(2,'SDI 1','au.1',0,'Sound on or off at SDI output 1.',81),sw(3,'SDI 2','au.2',0,'Sound on or off at SDI output 2.',81),sw(4,'HDMI','au.h',0,'Sound on or off at HDMI output 1.',81)]},
 lvl:{n:'Audio Level',t:'Audio Level',c:[int(0,'Volume','au.g',0,'Makes the program sound louder or softer, from -60 to 24 dB. The start value here is our choice.',81,{r:[-60,24],u:'dB',k2:'gain level too loud too soft geluid harder zachter'}),int(1,'Delay','au.d',0,'Delays the program sound, from 0 to 340 ms, so that it is in step with the picture. The start value here is our choice.',81,{r:[0,340],u:'ms',k2:'lip sync audio early vertraging'})]}}},
wipe:{n:'Wipe',subs:{
 wipe:{n:'Wipe',t:'Wipe',pic:39,body:'wipes',c:[int(0,'Wipe','w.n',1,'The number of the wipe pattern, 1 to 32. You can also click a pattern. White is the picture that is on air, blue is the one that comes in.',[39,40],{r:[1,32],k2:'pattern shape circle heart overgang patroon'}),num(1,'Soft','w.s',2,'Makes the edge of the wipe soft. Low is a hard edge, high is blurred.',40),sw(2,'Wipe Border','w.b',1,'Turns the coloured border along the wipe on or off.',40),num(3,'Width','w.w',2,'How wide the border is.',40),num(4,'Level','w.l',0,'How far the wipe has travelled, or where it stands in the picture.',40)]},
 bor:{n:'Wipe Border',t:'Wipe Border',c:[],what:'Choose the colour of the border from a palette.',p:40},shade:{n:'Wipe Shade',t:'Wipe Shade',c:[],what:'Choose the shadow colour of the border from a palette, or use a video source for it.',p:40},pos:{n:'Wipe Position',t:'Wipe Position',c:[],what:'Moves the middle of some wipes, such as the circle and the ellipse.',p:40}}},
user:{n:'User',subs:{
 load:{n:'Load Memory',t:'User Memories',pic:[74,75],body:'mem',c:[act(0,'Load Memory','uload','Brings back the setup in the chosen memory.',76,{k2:'recall preset scene'}),sw(2,'Load All Sections','u.all',0,'Shown on the screen, not explained in the manual.',76),int(3,'User Memory','u.n',1,'The memory you want to use, 0 to 999. Number 0 is the setup the switcher starts with.',[72,73,75],{r:[0,999]}),act(4,'Name','uname','Gives the memory a name. It takes 16 characters, but only the first 10 are shown.',74)]},
 save:{n:'Save Memory',t:'User Memories',pic:72,body:'sections',c:[act(0,'Save Memory','usave','Stores the present setup in the chosen memory.',[72,73],{k2:'store preset scene opslaan bewaren',warn:'A memory that is already in use is overwritten.'}),int(3,'User Memory','u.n',1,'The memory to save in, 0 to 999. What you save in 0 becomes the setup the switcher starts with.',[72,73],{r:[0,999]}),act(4,'Name','uname','Gives the memory a name.',[72,73])]},
 del:{n:'Delete Memory',t:'Delete',pic:76,body:'mem',c:[act(1,'Delete Memory','udel','Deletes the chosen memory.',[76,77],{warn:'A deleted setup cannot be brought back.'}),int(2,'User Memory','u.n',1,'The memory to delete.',[76,77],{r:[0,999]})]}}},
stills:{n:'Stills',subs:{
 load:{n:'Still Load',t:'Still',pic:[67,68],body:'stills',c:[act(0,'Load Still','sload','Shows the chosen still picture on the input under Still Buf.',68,{k2:'photo logo image foto'}),list(1,'Still Buf','s.buf','Input 1',['Input 1','Input 2','Input 3','Input 4','Input 5','Input 6'],'The input that will show the still picture.',68),int(3,'Still','s.n',1,'The number of the still picture.',68),act(4,'Name','sname','Shown on the screen. The manual does not describe it for stills.',68)]},
 grab:{n:'Grab and Save',t:'Grab and Save',pic:67,body:'stills',c:[act(0,'Grab Still','sgrab','Takes the picture that is on the program output into the working memory. Freeze the input first.',67,{k2:'screenshot capture'}),list(1,'Still Buf','s.buf','Input 1',['Input 1','Input 2','Input 3','Input 4','Input 5','Input 6'],'Shown on this page too. The manual explains it for loading only.',67),act(3,'Save Still','ssave','Stores the grabbed picture under the chosen number.',67),int(4,'Still','s.n',1,'The number to store the picture under.',67,{warn:'Choose an empty number. A picture that is already there is overwritten.'})]},
 del:{n:'Delete',t:'Delete',c:[],what:'The third button on this page. The manual shows it but does not describe it.',p:[67,68]}}},
clips:{n:'Clips',subs:{
 clip:{n:'Clip',t:'Clip',pic:41,body:'clips',c:[act(0,'Load Clip','cload','Loads the chosen clip for the clip transition. The clip always goes to input 6.',40,{k2:'stinger animation',warn:'What was on input 6 before is replaced by the clip.'}),int(3,'Clip','cl.n',1,'The number of the clip.',40,{r:[1,2]}),act(4,'Name','clname','Shown on the screen, not explained in the manual.',40)]},
 del:{n:'Delete Clip',t:'Delete Clip',c:[],what:'Deletes a clip.',p:40}}},
inputs:{n:'Inputs',subs:{
 inp:{n:'Inputs',t:'Inputs',pic:[28,66],body:'inputs',what:'Click an input to choose it. You can then change its name, freeze it or adjust its picture.',c:[sw(1,'Enable Remap','x.on',0,'Belongs to the crosspoint page. The manual shows it, but does not explain it.',[28,29])]},
 amp:{n:'Proc Amp',t:'Input # Proc Amp',in:1,c:[],what:'Adjusts the white, the black and the colour strength (chroma) of the input. The manual advises to correct the picture at the camera when you can.',p:[28,29],k2:'gain brightness white level black level saturation helderheid'},
 frz:{n:'Freeze',t:'Input # Freeze',pic:66,in:1,c:[list(1,'Live Mode','f.m','Live',['Live','Freeze','Still','Clip'],'Freeze holds the picture of this input. Live gives the moving picture back.',66,{k2:'freeze stilstaand hold frame',warn:'Set it back to Live when you are done.'}),list(3,'Mode','f.f','Frame',['Frame','Field'],'Freezes a full frame or one field. The manual advises Frame in most cases.',66)]},
 xpt:{n:'Crosspoint',t:'Crosspoint',pic:28,body:'xpt',what:'Changes which connector feeds which source button. Click a number in the lower row, then the input you want in the upper row.',c:[sw(1,'Enable Remap','x.on',0,'Is On in the picture of a changed crosspoint. The manual does not explain it.',28,{k2:'swap inputs route'})]}}},
outputs:{n:'Outputs',subs:{
 out:{n:'Outputs',t:'Outputs',pic:[25,30],c:[...['SDI 1','SDI 2','HDMI'].map((n,i)=>list(i,n,'o.'+i,i==2?'MultiView':'PGM Out',OUT,`What ${i==2?'HDMI output 1':n.replace('SDI','SDI output')} carries. From the factory: ${i==2?'the multiview':'the program'}.`,25,{warn:i==2?'Leave at least one output on MultiView.':undefined,k2:'program preview multiview clean feed uitgang'})),list(3,'HDMI Mode','o.m','1080P',['1080P','1080I'],'The format of HDMI output 1. HDMI output 2 follows the format of the switcher: 1080p with 1080i, and 720p with 720p.',[10,25])]},
 mv:{n:'MultiViewer',t:'MultiViewer',c:[],what:'A button in this menu. The manual does not describe the page.',p:[25,26,29,30]},
 gpi:{n:'GPI Out',t:'GPI Out',pic:82,c:[sw(0,'Enable','g.on',0,'Turns the GPI output on. It starts or stops another device when a source goes on air.',82,{k2:'trigger recorder start'}),list(1,'Mode','g.m','Pulse',['Pulse','Level'],'The kind of signal: a pulse or a level.',82,{noNum:2}),int(2,'Width','g.w',1,'How long the signal lasts, 1 to 9.',82,{r:[1,9]}),list(3,'Source','g.s','Input 1',['Input 1','Input 2','Input 3','Input 4'],'The input that gives the signal when it goes to program.',82),int(4,'Delay','g.d',0,'Waits before the signal is given, 0 to 99.',82,{r:[0,99]})]},
 str:{n:'Streamer',t:'Streamer',pic:30,c:[list(1,'','r.s','Full',['Full','Half','Quarter','Sixth'],'The size of the multiview that goes over the network. A smaller size needs less of the network and can shorten the delay.',29,{n:'Stream size',k2:'latency bandwidth delay vertraging'}),act(2,'Stream Start','r.on','Starts sending the multiview over the network. Open it in VLC Media Player at tcp://192.168.100.101:5000. There is no sound.',[29,30]),act(3,'Stream Stop','r.off','Stops the stream.',29)]}}},
setup:{n:'Setup',subs:{
 main:{t:'SE-1200',pic:[14,17],body:'info',home:1,c:[{c:0,l:'Ethernet Addr',id:'n.t',k:'text',d:'192.168.100.101',what:'The address where the software looks for the switcher. In the text and in other pictures it is called Target IP address. Click it to type another one, then click Save Setup.',p:[16,17,57],k2:'target ip network connect verbinden'},sw(1,'Auto Save','n.a',0,'Shown on the screen, not explained in the manual.',16),act(2,'Factory Def','fdef','Shown on the screen, not explained in the manual.',16),list(3,'Language','n.l','English',['English'],'Shows 1: English. Other languages are not printed in the manual.',16),act(4,'Save Setup','nsave','Stores the address. It is used the next time the software opens.',17)]},
 ie:{n:'Import-Export',t:'',go:'still',c:[],p:[57,68,69,78]},
 net:{n:'Network',t:'Network',c:[],what:'The network settings of the switcher itself. From the factory: Static, IP address 192.168.100.101, Subnet Mask 255.255.255.0, Gateway 192.168.100.1. With DHCP the network gives the address, and it can change at every start.',p:17,k2:'ip address dhcp static netwerk'},
 std:{n:'Standard',t:'Standard',pic:26,c:[list(0,'Standard','n.s','1080i/50',['1080i/50','1080i/59.94','1080i/60','720p/50','720p/59.94','720p/60'],'The video format of the whole switcher. All sources must use the same one, or they may not show.',26,{noNum:9,k2:'format resolution frame rate no picture geen beeld'})]},
 upg:{n:'Software Upgrade',t:'Software Upgrade',pic:84,c:[act(3,'Upgrade Processor','upg','Loads new firmware into the switcher. It takes about 15 minutes. Restart the switcher and the software after it.',84,{k2:'firmware update',warn:'Do not interrupt it: the switcher may stop working. The IP address can go back to the factory setting.'})]},
 still:{n:'Import Still',t:'Import Still',pic:69,ie:1,c:[act(0,'Import Still','istill','Brings a picture from the computer into the switcher. BMP, PNG and JPG are converted first.',69,{k2:'logo photo load picture'}),int(3,'Still','s.n',1,'The number that the still gets.',69)]},
 user:{n:'Import User',t:'Import User',ie:1,c:[],what:'Brings a saved setup from the computer into the switcher. First put the file in the import folder for memories: C: > Datavideo > se1200 > user_data.',p:78},
 clip:{n:'Import Clip',t:'Import Clip',pic:58,ie:1,c:[act(0,'Import Clip','iclip','Brings a clip into the switcher: a row of numbered BMP, PNG or JPG pictures. Choose the first picture of the row.',[57,58],{k2:'stinger animation'}),int(3,'Clip','cl.i',9,'The number that the clip gets.',57)]},
 exp:{n:'Export',t:'Export',ie:1,c:[],what:'Saves a still picture (Export Still) or a setup (Export User) on the computer, in C: > Datavideo > se1200 > user_data.',p:[69,78]}}}
};
/* buttons outside the menu: [id, label, x, y] in the manual's picture of the software (page 17), 1106 x 726 */
const dx=(x0,n)=>Array.from({length:n},(_,i)=>x0+i*52.6);
const SRC=['Black','1','2','3','4','5','6','Bkg'];
const P={
aux:{n:'AUX BUSES',b:[57,425,133,110],at:[[ 'k1','Key 1',101,465],['k2','Key 2',154,465],['d1','DSK 1',101,507],['d2','DSK 2',154,507]]},
key:{n:'KEYER CONTROLS',b:[190,425,281,110],at:[['on','On',231,465],['luma','Luma',284,465],['lin','Lin',336,465],['chroma','Chroma',389,465],['matte','Matte',441,465],['top','Top',231,507],['self','Self',284,507],['split','Split',336,507],['pip','P-in-P',389,507],['lite','P-in-P Lite',441,507]]},
menu:{n:'MENU SELECT',b:[472,425,394,110],at:['home','keyer','chroma','mask','matte','pip','audio','wipe','user','stills','clips','inputs','outputs','setup'].map((m,i)=>['m-'+m,M[m].n,513+(i%7)*52.6,i<7?465:507])},
ftb:{n:'FTB',b:[866,425,97,110],at:[['ftbe','Enable',917,465],['ftb','FTB',917,507]]},
src:{n:'SOURCES',b:[57,542,441,176],at:[['a',595],['p',647],['q',694]].flatMap(([r,y])=>SRC.map((s,i)=>[r+i,s,101+i*52.5,y])),rows:[['AUX BUS',570],['PROGRAM',622],['PRESET',671]]},
tr:{n:'TRANSITION',b:[502,561,118,157],at:[['mix','Mix',534,599],['wipe','Wipe',587,599],['clip','Clip',560,648],['cut','Cut',534,692],['auto','Auto',587,692]]},
tc:{n:'TRANSITION CONTROLS',b:[620,561,221,157],at:[['k1g','Key 1 Pgm',705,599],['k2g','Key 2 Pgm',758,599],['bgnd','Bgnd',653,648],['k1v','Key 1 Pvw',705,648],['k2v','Key 2 Pvw',758,648],['prio','Key Priority',810,648],['tpv','Trans Pvw',653,692],['rev','Rev',758,692],['nrm','Norm Rev',810,692]]},
dsk:{n:'DSK TRANS',b:[841,561,122,157],at:[['d1g','DSK 1 Pgm',873,599],['d2g','DSK 2 Pgm',926,599],['d1v','DSK 1 Pvw',873,648],['d2v','DSK 2 Pvw',926,648],['dcut','Cut',873,692],['dauto','Auto',926,692]]},
bar:{n:'T-Bar',b:[970,420,126,298],at:[]},
joy:{n:'JOYSTICK',b:[888,9,208,222],at:[['jx','X',940,168],['jy','Y',993,168],['jz','Z',1045,168],['norm','Norm',966,209],['fine','Fine',1019,209]]},
box:{n:'USER/SHOT BOX',b:[888,232,208,186],at:[1,2,3,4,5,6,7,8].map((n,i)=>['u'+n,'User '+n,940+(i%3)*52.6,276+Math.floor(i/3)*40.3]).concat([['uL','Load',940,397],['uS','Save',993,397]])}
};
/* what the buttons do. key = button id, or a group name for a row */
const B={
aux:['AUX BUSES: Key 1, Key 2, DSK 1, DSK 2','Choose which keyer you are setting up. The KEYER CONTROLS and the AUX BUS row then work on that one.',[44,50,52,63,64],'Key 1 and Key 2 can do chroma key and picture in picture. DSK 1 and DSK 2 can only do a linear or luma key.','k1'],
luma:['Luma','Key type: makes the dark or the light parts of the source see-through, for example white text on black.',[44,45,46],'','luma','title text logo black background titel'],
lin:['Lin (linear)','Key type for a title generator that sends a separate key and fill picture.',[50,51],'','lin','character generator key fill'],
chroma:['Chroma','Key type: removes one colour, such as a green or blue backdrop.',63,'Only for Key 1 and Key 2.','chroma','green screen blue screen groen scherm'],
self:['Self','For a linear key with one source, which is both key and fill.',50,'','self'],
split:['Split','For a linear key with two sources. Lit green: choose the key source on the AUX BUS row. Press again, lit yellow: choose the fill source.',50,'','split','key fill'],
pip:['P-in-P','Shows the source of this keyer as a small picture. Use it with Key 1 or Key 2.',52,'','pip','picture in picture inset small klein beeld'],
unk:['On, Top, Matte and P-in-P Lite','These buttons are in the pictures of the software, but the manual does not explain them.',[14,15,16],'','on'],
a:['AUX BUS row','Chooses the source for the keyer that is chosen under AUX BUSES. Lit red: that keyer is on air.',[34,44],'','a1','key source'],
p:['PROGRAM row','The source on air, lit red. A click on another source cuts to it at once.',[34,35,36],'','p3','cut camera take hard live schakelen'],
q:['PRESET row','The source that comes next, lit green. It turns yellow while the T-bar is moving.',[34,36,37],'','q3','preview next camera volgende'],
mix:['Mix','Lets the next transition blend one picture into the other.',37,'','mix','dissolve fade overvloeien'],
wipe:['Wipe','Uses the chosen wipe pattern for the next transition.',39,'','wipe'],
clip:['Clip','Uses the loaded clip as the transition.',[40],'','clip','stinger'],
cut:['Cut','Puts the preset source on air at once.',36,'','cut','hard take'],
auto:['Auto','Makes the transition in the time set under Home, M/E Trans.',[35,37,38],'','auto','dissolve take automatic'],
tbar:['T-bar','Makes the transition by hand, at your own speed.',[34,36,37,38,39],'','bar','lever fader manual'],
bgnd:['Bgnd','Lit green: the background goes along in the next transition. It must be on for a mix, wipe or clip between sources.',[37,38,40],'','bgnd','background'],
kpv:['Key 1 Pvw, Key 2 Pvw','Show the key or the small picture on the preview. It goes on air with the next transition.',[51,52,64,65],'','k1v'],
kpg:['Key 1 Pgm, Key 2 Pgm','Lit when the key is on the program output.',[34,35,36],'','k1g','key on air'],
prio:['Key Priority','Changes which one lies on top when Key 1 and Key 2 overlap.',[26,27,35,36],'Best done while both are still on the preview only.','prio','layer order front laag'],
tpv:['Trans Pvw','Lit green: Auto and the T-bar show the transition on the preview only, as a test.',[34,35],'Turn it off again before you go live.','tpv','rehearse test transition'],
rev:['Rev','Runs the wipe the other way round.',35,'','rev','reverse direction'],
nrm:['Norm Rev','The wipe changes direction after every transition. Rev then goes on and off by itself.',[35,36],'','nrm','reverse direction'],
dpv:['DSK 1 Pvw, DSK 2 Pvw','Show the downstream key on the preview, so you can set it up.',[42,43,44],'','d1v','title overlay'],
dpg:['DSK 1 Pgm, DSK 2 Pgm','Lit when the downstream key is on the program output.',43,'','d1g','title on air'],
dcut:['DSK Cut','Puts the downstream key on air at once.',43,'','dcut','title in'],
dauto:['DSK Auto','Fades the downstream key in. Press it again to fade it out.',[43,45,46],'','dauto','title in out fade titel'],
ftbe:['FTB Enable','Allows fade to black.',[42,43],'','ftbe'],
ftb:['FTB','Fades the program to black. Press it again to fade back in.',42,'','ftb','fade to black zwart black screen'],
joy:['Joystick','Drag it with the left mouse button to move the small picture. Drag left or right with the right mouse button to change its size.',53,'','norm','picture in picture position'],
norm:['Norm','Puts the small picture back to its standard place and size.',53,'','norm','reset default'],
fine:['Fine','Smaller, slower steps for the joystick.',53,'','fine'],
xyz:['X, Y, Z','Three buttons under the joystick. The manual shows them but does not explain them.',[52,53,54],'','jx'],
ub:['User 1 to User 8','Bring back one of the first eight saved setups with one click.',[27,74,75],'','u1','recall preset scene'],
uL:['Load','Opens a key pad. Type the number of a saved setup and click Enter.',74,'','uL','recall'],
uS:['Save','A button in this panel. The manual describes saving through the User menu.',[14,15,72,73],'','uS','store']
};
const own=id=>B[id]?id:/^(k1|k2|d1|d2)$/.test(id)?'aux':/^(on|top|matte|lite)$/.test(id)?'unk':/^[apq]\d$/.test(id)?id[0]:/^k\dv$/.test(id)?'kpv':/^k\dg$/.test(id)?'kpg':/^d\dv$/.test(id)?'dpv':/^d\dg$/.test(id)?'dpg':/^u\d$/.test(id)?'ub':/^j[xyz]$/.test(id)?'xyz':null;
return {M,P,B,OUT,SRC,own};
})();
