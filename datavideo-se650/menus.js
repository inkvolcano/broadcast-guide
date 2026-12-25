/* SE-650: every line of the on-screen menu and every button. Shared by device.js (setting list) and sim.js (working copy).
   Rows, names and values follow the tables in chapter 4 of the manual, empty rows included. The manual does not call those values factory values.
   cell: l = label, k = num | list | act | info | thumb, d = printed value, u = unit, r = where this copy stops, rp = the manual gives that range */
const SM=(()=>{
const SRC=['Black','Input 1','Input 2','Input 3','Input 4','Still 2','Still 1','Freeze','Matte','Bars'],DEST=['Still 1','Still 2','Input 4','Input 3','Input 2','Input 1'],OUT=['Still 1','Still 2','Input 4','Input 3','Input 2','Input 1','CLN PVW','CLN PGM','PG + DSK','PV + DSK','PVW','PGM','MultiV'];
const num=(l,id,d,r,u,what,p,x={})=>({l,id,k:'num',d,r,u,what,p,...x}),pc=(l,id,d,what,p,x={})=>num(l,id,d,[0,100],'%',what,p,x),list=(l,id,d,v,what,p,x={})=>({l,id,k:'list',d,v,what,p,...x}),sw=(l,id,d,what,p,x={})=>list(l,id,d,['Off','On'],what,p,x),act=(l,id,what,p,x={})=>({l,id,k:'act',what,p,...x}),info=(l,id,what,p)=>({l,id,k:'info',what,p}),th=(id,l,what,p)=>({l,id,k:'thumb',what,p});
const colour=(pre,of,p,L=100,S=80,H=0,k2)=>[pc('Luma',pre+'l',L,`How bright the ${of} is.`,p,{k2}),pc('Sat',pre+'s',S,`How strong the ${of} is. 0 gives white, grey or black.`,p),num('Hue',pre+'h',H,[0,360],'',`Which colour the ${of} has, as an angle.`,p)];
const mask=(pre,of,p)=>[['Mask',[pc('Left',pre+'l',0,`Moves the left edge of the ${of} inwards.`,p,{k2:'garbage matte'}),pc('Right',pre+'r',0,`Moves the right edge of the ${of} inwards.`,p)]],['',[pc('Top',pre+'t',0,`Moves the top edge of the ${of} inwards.`,p),pc('Bot',pre+'b',0,`Moves the bottom edge of the ${of} inwards.`,p)]]];
const lift=(pre,of,p,g)=>[pc('Lift',pre+'li',0,`Adjusts the dark parts of the ${of}.`,p,{k2:'luma key black'}),num('Gain',pre+'g',g,[0,16],'',`Adjusts the light parts of the ${of}.`,p,{st:.1}),pc('Opac',pre+'o',100,`How see-through the whole ${of} is.`,p,{k2:'opacity transparent'})];
const ck=(pre,h,l,fg,bg,p,q)=>[['CK Setup',[act('CK Auto',pre+'auto','Finds the best Hue and Luma for the source by itself. Use it first when the result is not clean, then adjust the rest.',[p,54],{k2:'automatic green screen'}),num('Hue',pre+'h',h,[0,360],'','The colour to remove. Green is around 120, blue around 240.',p,{k2:'green screen blue screen groen scherm'}),num('Luma',pre+'lu',l,[0,101],'%','The brightness of the colour to remove.',p)]],
 ['',[num('K Range',pre+'r',160,[0,360],'','How wide the range of colours around the key colour is. The manual advises to start at 120 degrees.',p,{k2:'tolerance',rp:p}),pc('K Fgnd',pre+'f',fg,'For light parts. Raise it when light parts of the person become too see-through.',q),pc('K Bgnd',pre+'b',bg,'For dark parts. Raise it when dark parts become too see-through.',q)]]];
const freeze=p=>[['Freeze',[1,2,3].map(i=>list(''+i,'fz'+i,'Live',['Live','Freeze','Still'],`Input ${i}: Live shows the moving picture, Freeze stops it, Still shows a still picture that you loaded to this input first.`,p,{k2:'stop picture stilstaand'}))],['',[list('4','fz4','Live',['Live','Freeze','Still'],'Input 4: Live, Freeze or Still.',p)]]];
const M=[
{id:'start',n:'Start',p:24,rows:[
 ['Transition',[num('M/E','me',60,[1,999],'','How long the AUTO button takes, in frames. 50 frames are about 2 seconds.',24,{k2:'transition time speed duration overgang tijd sneller langzamer'})]],null,
 ['Type',[list('','tr','MIX',['MIX','WIPE','Clip'],'The kind of transition. The same as the MIX and WIPE buttons; both together give Clip.',24,{n:'Type of transition',k2:'dissolve stinger overgang'})]],null,
 ['Wipe Effects',[num('Wipe','wn',1,[1,32],'','The number of the wipe pattern. There are 32. The first two also have a button.',[14,24],{rp:22,k2:'pattern circle heart overgang'}),pc('Soft','ws',0,'A low value gives a hard edge, a high value a soft one.',24),pc('Width','ww',1,'How wide the border along the wipe is. 0 turns the border off.',24)]],
 ['Border',colour('wb.','border of the wipe',24,100,80,0)],
 ['Position',[num('X','wx',0,[-100,100],'%','Moves the middle of some wipes, such as the circle. Plus is right, minus is left.',25),num('Y','wy',0,[-100,100],'%','Moves the middle of some wipes. Plus is up, minus is down.',25)]],null,
 ['Matte',colour('mt.','plain background colour',25,100,80,0,'background colour bkg button')]]},
{id:'keyer',n:'Keyer',p:25,rows:[
 ['Keyer',[list('','kt','Chroma',['Linear','Luma','Chroma'],'The kind of key. Chroma removes a green or blue backdrop. Linear is for sharp pictures, Luma for pictures that are not sharp.',25,{n:'Kind of key',k2:'green screen title groen scherm titel'}),list('','ks','Self',['Self','Split'],'Self: one source, which is the key source. Split: two sources, a key source and a fill source.',25,{n:'Self or Split'}),list('Priority','kp','Top',['Top','Bot'],'Puts the key in the top or in the bottom layer.',25,{k2:'order front behind laag'})]],
 ['Keyer Ctrl',lift('k.','key picture',[25,26],1)],
 ['Key Source',[list('','k.src','Input 1',SRC,'The source of the key.',26,{n:'Key Source'}),list('Fill','k.fill','Black',SRC,'The source that fills the key, when Split is chosen.',26)]],null,
 ...ck('k.',140,101,10,90,26,[26,27]),
 ['',[pc('Hi-Light','k.hi',0,'Makes the key stronger in the light parts.',27),pc('Lo-Light','k.lo',0,'Makes the key stronger in the dark parts.',27),sw('Bg-Supp','k.bs','Off','Removes the brightness of the backdrop from the result.',27,{k2:'light edges halo'})]],null,
 ...mask('km.','key',27)]},
{id:'pip',n:'P-in-P',p:27,rows:[
 ['P-in-P Src',[list('','p.src','Input 2',SRC,'The source of the small picture. You can also hold PIP PVW and press a button on the PREVIEW row.',[15,27],{n:'P-in-P Src',k2:'picture in picture klein beeld'})]],
 ['Position',[num('X','p.x',-31,[-100,100],'%','Moves the small picture. Plus is right, minus is left, 0 is the middle.',[27,28],{k2:'move picture in picture'}),num('Y','p.y',-14,[-100,100],'%','Moves the small picture. Plus is up, minus is down, 0 is the middle.',[27,28]),pc('Size','p.z',32,'How large the small picture is. 50 is half the size, 100 covers the whole picture.',[27,28],{rp:26,k2:'bigger smaller groter kleiner'})]],
 ['Border',colour('pb.','border of the small picture',28,100,80,0,'frame rand')],
 ['Border',[pc('Width','pb.w',2,'How thick the border is. 0 turns the border off. Set it to 0 when you see thin black lines around the small picture; if they stay, use Crop.',28)]],null,
 ['Crop',[pc('Left','pc.l',0,'Cuts off the left side of the small picture.',28),pc('Right','pc.r',0,'Cuts off the right side.',28),pc('Size','pc.a',0,'Changes the size of the crop as a whole.',28)]],
 ['',[pc('Top','pc.t',0,'Cuts off the top.',28),pc('Bot','pc.b',0,'Cuts off the bottom.',28)]]]},
{id:'pk',n:'P-in-P Keyer',p:28,rows:[
 ['P-in-P Src',[list('','p.src','Input 2',SRC,'The source of the small picture, the same setting as in the P-in-P menu.',29,{n:'P-in-P Src'}),list('Priority','kp2','Bot',['Top','Bot'],'Puts the small picture in the top or in the bottom layer.',29)]],
 ['Keyer',[list('','pt','Full',['Chroma','Full'],'Chroma removes a green or blue backdrop from the small picture. Full is described as a mode in which the window covers the whole screen.',29,{n:'Keyer mode',k2:'green screen in picture in picture'})]],
 ['Keyer Ctrl',lift('q.','small picture',29,1)],null,
 ...ck('q.',110,80,10,20,29,29),
 ['',[pc('Hi-Light','q.hi',0,'Makes the key stronger in the light parts.',29),pc('Lo-Light','q.lo',0,'Makes the key stronger in the dark parts.',29)]],null,
 ...mask('qm.','small picture',30)]},
{id:'logo',n:'Logo',p:30,rows:[
 ['Logo',[list('','lt','Luma',['Linear','Luma'],'The kind of key for the logo. Linear is for sharp pictures, Luma for pictures that are not sharp.',30,{n:'Kind of key',k2:'logo title beeldmerk'}),list('','ls','Self',['Self','Split'],'Self: one source. Split: a key source and a fill source. The manual advises against Split, because it takes two inputs.',30,{n:'Self or Split'})]],
 ['Logo Ctrl',lift('l.','logo',30,16)],
 ['Logo Src',[list('','l.src','Still 2',SRC,'The source of the logo.',[30,55],{n:'Logo Src',k2:'logo picture'}),list('Fill','l.fill','Still 1',SRC,'The source that fills the logo.',[31,32,55])]],null,null,
 ...mask('lm.','logo',31)]},
{id:'stills',n:'Stills',p:32,rows:[
 ['Load Still',[act('Load','sload','Loads the picture with the chosen number to the place on the right.',[32,33],{k2:'photo image foto laden'}),num('Still Num','sn',10,[1,500],'','The number of the still picture. The memory holds up to 500.',[32,33]),list('','sd','Still 1',DEST,'The place where the still picture appears.',[32,33],{n:'Load to'})]],
 ['',[th('t-1','Picture - 1','The picture before the chosen one.',[32,33]),th('t0','Picture','The picture that Load will use.',33),th('t1','Picture + 1','The picture after the chosen one.',33)]],null,
 ['Save Still',[act('Save','ssave','Stores the picture from the chosen place under the chosen number.',33,{k2:'store photo bewaren'}),list('','ss','Still 1',DEST,'The picture that you want to store.',33,{n:'Save from'}),num('Still Num','sn2',10,[1,500],'','The number to store it under.',33)]],null,
 ['Grab Still',[act('Grab','sgrab','Takes the picture that is on Program at that moment.',33,{k2:'screenshot capture freeze frame'}),list('','sg','Still 1',DEST,'The place where the grabbed picture goes.',33,{n:'Grab to'})]],null,
 ...freeze(33)]},
{id:'mem',n:'User Mems',p:40,rows:[
 ['Load Mem',[num('Memory','m1',13,[0,99],'','The memory to load.',40,{k2:'recall preset scene'}),act('Load','mload','Brings back the settings from the chosen memory.',40,{k2:'recall preset laden'})]],null,
 ['Save Mem',[num('Memory','m2',13,[0,99],'','The memory to save in. The switcher starts with what is in memory 0.',[13,40]),act('Save','msave','Stores the present settings in the chosen memory.',40,{k2:'store preset opslaan bewaren'})]],null,
 ['Load Clip',[act('Load','cload','Loads the chosen clip for the clip transition. It always goes to Still 2 and replaces what is there. This can take some tens of seconds.',[40,62],{k2:'stinger animation'}),num('Clip','cn',0,[0,99],'','The number of the clip. Some clips are in the switcher from the start.',40)]],
 ['',[th('c-1','Picture - 1','The clip before the chosen one.',[33,40,41]),th('c0','Picture','The clip that Load will use.',40),th('c1','Picture + 1','The clip after the chosen one.',40)]]]},
{id:'inputs',n:'Inputs',p:50,rows:[
 ...[1,2,3,4].map(i=>['Input '+i,[num('Black','ib'+i,0,[0,100],'','The black level of this input.',50,{k2:'black level dark brightness'}),num('White','iw'+i,100,[0,100],'','The white level (white clip) of this input.',50,{k2:'brightness gain helderheid'}),num('Chrom','ic'+i,1,[0,2],'','The colour strength (chroma gain) of this input.',50,{st:.1,k2:'saturation colour kleur'})]]),null,
 ...freeze(50),null,
 ['Crosspoint',[1,2,3].map(i=>list(''+i,'x'+i,'Input '+i,['Input 1','Input 2','Input 3','Input 4','Still 1','Still 2'],`The picture behind button ${i} on the PROGRAM and PREVIEW rows.`,50,{k2:'swap inputs route omwisselen'}))],['',[4,5,6].map(i=>list(''+i,'x'+i,i==4?'Input 4':'Still '+(i-4),['Input 1','Input 2','Input 3','Input 4','Still 1','Still 2'],i==4?'The picture behind button 4.':`The ${i==5?'first':'second'} picture behind the STILL button.`,50))]]},
{id:'outputs',n:'Outputs',p:51,rows:[
 ['Outputs',[list('Sdi','os','PGM',OUT,'What the SDI output shows. CLN is a clean picture; PG + DSK and PV + DSK include the logo.',51,{k2:'program out preview clean feed uitgang'}),null,list('HDMI','oh','MultiV',OUT,'What HDMI output 1 shows. HDMI output 2 always shows the multiview.',51,{k2:'monitor uitgang'})]],
 ['',[null,null,list('HDMI','of','1080P',['1080P','1080I'],'The format of the HDMI output. With 1080i some monitors cut off the edges.',51,{n:'HDMI format'})]],
 ['Audio',[list('Mode','am','Analog',['Off','Analog'],'Off mutes the sound from the RCA inputs.',51,{k2:'no sound mute geen geluid'}),null,list('Src','ar','Follow',['Follow','Src'],'Follow: you hear the sound of the picture that is on the output. Src: all sound sources that are on.',51,{k2:'audio follow video geluid volgt beeld'})]],
 ['',[num('Gain','ag',0,[-60,24],' dB','Makes the program sound louder or softer.',[51,52],{rp:52,k2:'volume sound level too loud too soft geluid harder zachter'}),num('Delay','ad',0,[0,340],' ms','Delays the program sound, so that it is in step with the picture.',[51,52],{rp:52,k2:'lip sync audio early vertraging geluid'})]],
 ['',[sw('Sdi','a1','On','Sound on or off at the SDI output.',51),null,sw('HDMI','a2','On','Sound on or off at the HDMI output.',51)]],
 ['Tally Mode',[list('','ty','Normal',['Normal','Audio Mixer'],'Normal: red for every source in the program picture, also small pictures and keys, and for both sources during a transition. Audio Mixer: red only for the source on the PROGRAM row; the light changes after the transition.',[52],{n:'Tally Mode',k2:'camera light red lamp'})]],null,
 ['Multiviewer',[sw('AutoNum','mn','Off','Numbers the windows of the multiview.',52),sw('Label Inf','mi','Off','Adds to each label if the input is live, still or frozen.',52),sw('Trns Lab','ml','Off','Makes the background of the labels see-through.',52)]]]},
{id:'setup',n:'Setup',p:52,rows:[
 ['Standard',[list('','std','1080i/50',['1080i/50','1080i/59.94','1080i/60','720p/50','720p/59.94','720p/60'],'The video format of the switcher. Choose Save Setup after a change.',[52,53],{n:'Standard',k2:'format resolution frame rate resolutie'}),act('Save Setup','std.s','Confirms the new format.',52)]],
 ['Menu Mode',[list('','mm','Advanced',['Advanced','Basic'],'Advanced shows the full menu, Basic a shorter one.',[52,53],{n:'Menu Mode',k2:'menu items missing'})]],
 ['Menu Pref',[list('','mc','Blue',['Blue','Grey'],'The colour of the menu.',53,{n:'Menu colour'}),list('Transp','mt',1,[0,1,2],'0: not see-through. 1: the background is half see-through. 2: the whole menu is half see-through.',53,{k2:'transparent menu'}),list('Size','ms','Normal',['Normal','Small','Large'],'The size of the menu. Small is for 1080i, Large for 720p.',53,{k2:'menu too small'})]],
 ['Menu Pos',[list('','mp','Bot',['Centre','Top','Left','Right','Bot'],'Where the menu is on the screen.',53,{n:'Menu Pos',k2:'move menu'})]],null,
 ['Auto Save',[sw('','as','Off','On: the switcher starts with the last settings. It stores them before it is shut down, and also when you load a still picture.',53,{n:'Auto Save',k2:'remember settings after power off onthouden'})]],
 ['Factory Def',[act('Reset','fd','Puts the whole switcher back to the factory settings.',53,{k2:'factory reset fabrieksinstellingen'}),act('Reset Names','rn','Puts the names of input 1 to 4 in the multiview back.',53)]],
 ['Language',[list('','la','English',['English','Traditional Chinese','Simplified Chinese'],'The language of the menu.',53,{n:'Language',k2:'taal'})]],
 ['Software',[act('Upgrade','up','Starts the firmware upgrade. It works only with a USB stick that holds the latest firmware file. Takes about 10 minutes; do not interrupt it.',[53,75],{k2:'firmware update'})]],
 ['s/w: v1.1.1.1',[info('f/w: 2015-08-03','fw','The version numbers of the software, the firmware and the keyboard. These are the ones in the manual.',52),null,info('Kbd: v2.15','kb','The version of the keyboard part.',52)]]]}
];
/* buttons: [name, text, pages, extra] */
const B={menu:['MENU','Opens the menu on the multiview screen. Press it again to close the menu.',13],arrows:['Arrow buttons','Move through the menu. In this practice panel up and down also change a value after ENTER.',13],enter:['ENTER','Selects an option.',13],reset:['RESET','In the left column of the menu it resets all items of that menu. On a line it resets only that line.',13],
user:['USER 1 to USER 3','Load memory 1, 2 or 3 with one press: picture in picture, keyer and logo settings.',[13,14]],w1:['Wipe pattern 1','Chooses the first wipe pattern. White is the picture on air, black the one that comes in.',[13,14]],w2:['Wipe pattern 2','Chooses the second wipe pattern.',[13,14]],rev:['REV','Runs the wipe in the other direction.',14],
bg:['TRANS BG','Lit: the background goes along in the next transition. Not lit: only the key or small picture changes. For normal switching it must be on.',14],mix:['MIX','One picture blends into the other. Press it together with WIPE for the clip transition.',14],wipe:['WIPE','Uses the chosen wipe pattern for the next transition.',[14,15]],
ppg:['PIP PGM','Shows the small picture on program.',15],ppv:['PIP PVW','Shows the small picture on preview. Hold it, then press a button on the PREVIEW row to choose its source.',15],kpg:['KEYER PGM','Shows the key on program.',15],kpv:['KEYER PVW','Shows the key on preview. Hold it until the PREVIEW row flashes, then choose the key or fill source there.',15],logo:['LOGO ON/OFF','Shows the logo on preview and program at the same time.',15],
p:['PROGRAM row','Chooses the picture that is on air. BKG is the plain colour or the colour bars. STILL is a still picture; press it again for the other one.',[16,17]],q:['PREVIEW row','Chooses the picture that comes next. The buttons work like those of the PROGRAM row.',[16,17]],cut:['CUT','Changes preview and program places at once.',[15,16]],auto:['AUTO','Makes the transition by itself, in the time set in the menu.',16],tbar:['T-bar','Makes the transition by hand, at your own speed.',16]};
const own=i=>B[i]?i:/^[pq]\d$/.test(i)?i[0]:/^u\d$/.test(i)?'user':/^(up|dn|lt|rt)$/.test(i)?'arrows':null;
return {M,B,own,SRC,DEST};
})();
