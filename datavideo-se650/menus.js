/* SE-650: every line of the on-screen menu and every button. Shared by device.js (setting list) and sim.js (working copy).
   Rows, names and values follow the tables in chapter 4 of the manual, empty rows included. The manual does not call those values factory values.
   cell: l = label, k = num | list | act | info | thumb, d = printed value, u = unit, r = where this copy stops, rp = the manual gives that range */
const SM=(()=>{
const SRC=['Black','Input 1','Input 2','Input 3','Input 4','Still 2','Still 1','Freeze','Matte','Bars'],DEST=['Still 1','Still 2','Input 4','Input 3','Input 2','Input 1'],OUT=['Still 1','Still 2','Input 4','Input 3','Input 2','Input 1','CLN PVW','CLN PGM','PG + DSK','PV + DSK','PVW','PGM','MultiV'];
const num=(l,id,d,r,u,what,p,x={})=>({l,id,k:'num',d,r,u,what,p,...x}),pc=(l,id,d,what,p,x={})=>num(l,id,d,[0,100],'%',what,p,x),list=(l,id,d,v,what,p,x={})=>({l,id,k:'list',d,v,what,p,...x}),sw=(l,id,d,what,p,x={})=>list(l,id,d,['Off','On'],what,p,x),act=(l,id,what,p,x={})=>({l,id,k:'act',what,p,...x}),info=(l,id,what,p)=>({l,id,k:'info',what,p}),th=(id,l,what,p)=>({l,id,k:'thumb',what,p});
const colour=(pre,of,p,L=100,S=80,H=0,k2)=>[pc('Luma',pre+'l',L,`How bright the ${of} is.`,p,{k2}),pc('Sat',pre+'s',S,`How strong the ${of} is. 0 gives white, grey or black.`,p),num('Hue',pre+'h',H,[0,360],'',`Which colour the ${of} has, as an angle.`,p)];
const mask=(pre,of,p)=>[['Mask',[pc('Left',pre+'l',0,`Moves the left edge of the ${of} inwards.`,p,{k2:'garbage matte'}),pc('Right',pre+'r',0,`Moves the right edge of the ${of} inwards.`,p)]],['',[pc('Top',pre+'t',0,`Moves the top edge of the ${of} inwards.`,p),pc('Bot',pre+'b',0,`Moves the bottom edge of the ${of} inwards.`,p)]]];
const lift=(pre,of,p,g)=>[pc('Lift',pre+'li',0,`Adjusts the dark parts of the ${of}.`,p,{k2:'luma key black'}),num('Gain',pre+'g',g,[0,16],'',`Adjusts the light parts of the ${of}.`,p,{st:.1}),pc('Opac',pre+'o',100,`How see-through the whole ${of} is.`,p,{k2:'opacity transparent'})];
const ck=(pre,h,l,fg,bg,p,q)=>[['CK Setup',[act('CK Auto',pre+'auto','Finds the best Hue and Luma for the source by itself. Use it first when the result is not clean, then adjust the rest.',[p,36],{k2:'automatic green screen'}),num('Hue',pre+'h',h,[0,360],'','The colour to remove. Green is around 120, blue around 240.',p,{k2:'green screen blue screen groen scherm'}),num('Luma',pre+'lu',l,[0,101],'%','The brightness of the colour to remove.',p)]],
 ['',[num('K Range',pre+'r',160,[0,360],'','How wide the range of colours around the key colour is. The manual advises to start at 120 degrees.',p,{k2:'tolerance',rp:p}),pc('K Fgnd',pre+'f',fg,'For light parts. Raise it when light parts of the person become too see-through.',q),pc('K Bgnd',pre+'b',bg,'For dark parts. Raise it when dark parts become too see-through.',q)]]];
const freeze=p=>[['Freeze',[1,2,3].map(i=>list(''+i,'fz'+i,'Live',['Live','Freeze','Still'],`Input ${i}: Live shows the moving picture, Freeze stops it, Still shows a still picture that you loaded to this input first.`,p,{k2:'stop picture stilstaand'}))],['',[list('4','fz4','Live',['Live','Freeze','Still'],'Input 4: Live, Freeze or Still.',p)]]];
const M=[
{id:'start',n:'Start',p:22,rows:[
 ['Transition',[num('M/E','me',60,[1,999],'','How long the AUTO button takes, in frames. 50 frames are about 2 seconds.',22,{k2:'transition time speed duration overgang tijd sneller langzamer'})]],null,
 ['Type',[list('','tr','MIX',['MIX','WIPE','Clip'],'The kind of transition. The same as the MIX and WIPE buttons; both together give Clip.',22,{n:'Type of transition',k2:'dissolve stinger overgang'})]],null,
 ['Wipe Effects',[num('Wipe','wn',1,[1,32],'','The number of the wipe pattern. There are 32. The first two also have a button.',[12,22],{rp:22,k2:'pattern circle heart overgang'}),pc('Soft','ws',0,'A low value gives a hard edge, a high value a soft one.',22),pc('Width','ww',1,'How wide the border along the wipe is.',22)]],
 ['Border',colour('wb.','border of the wipe',23,100,80,0)],
 ['Position',[num('X','wx',0,[-100,100],'%','Moves the middle of some wipes, such as the circle. Plus is right, minus is left.',23),num('Y','wy',0,[-100,100],'%','Moves the middle of some wipes. Plus is up, minus is down.',23)]],null,
 ['Matte',colour('mt.','plain background colour',23,100,80,0,'background colour bkg button')]]},
{id:'keyer',n:'Keyer',p:23,rows:[
 ['Keyer',[list('','kt','Chroma',['Linear','Luma','Chroma'],'The kind of key. Chroma removes a green or blue backdrop. Linear is for sharp pictures, Luma for pictures that are not sharp.',23,{n:'Kind of key',k2:'green screen title groen scherm titel'}),list('','ks','Self',['Self','Split'],'Self: one source, which is the key source. Split: two sources, a key source and a fill source.',23,{n:'Self or Split'}),list('Priority','kp','Top',['Top','Bot'],'Puts the key in the top or in the bottom layer.',23,{k2:'order front behind laag'})]],
 ['Keyer Ctrl',lift('k.','key picture',24,1)],
 ['Key Source',[list('','k.src','Input 1',SRC,'The source of the key.',24,{n:'Key Source'}),list('Fill','k.fill','Black',SRC,'The source that fills the key, when Split is chosen.',24)]],null,
 ...ck('k.',140,101,10,90,24,25),
 ['',[pc('Hi-Light','k.hi',0,'Makes the key stronger in the light parts.',25),pc('Lo-Light','k.lo',0,'Makes the key stronger in the dark parts.',25),sw('Bg-Supp','k.bs','Off','Removes the brightness of the backdrop from the result.',25,{k2:'light edges halo'})]],null,
 ...mask('km.','key',25)]},
{id:'pip',n:'P-in-P',p:25,rows:[
 ['P-in-P Src',[list('','p.src','Input 2',SRC,'The source of the small picture. You can also hold PIP PVW and press a button on the PREVIEW row.',[13,25],{n:'P-in-P Src',k2:'picture in picture klein beeld'})]],
 ['Position',[num('X','p.x',-31,[-100,100],'%','Moves the small picture. Plus is right, minus is left, 0 is the middle.',26,{k2:'move picture in picture'}),num('Y','p.y',-14,[-100,100],'%','Moves the small picture. Plus is up, minus is down, 0 is the middle.',26),pc('Size','p.z',32,'How large the small picture is. 50 is half the size, 100 covers the whole picture.',26,{rp:26,k2:'bigger smaller groter kleiner'})]],
 ['Border',colour('pb.','border of the small picture',26,100,80,0,'frame rand')],
 ['Border',[pc('Width','pb.w',2,'How thick the border is. 0 turns the border off.',26)]],null,
 ['Crop',[pc('Left','pc.l',0,'Cuts off the left side of the small picture.',26),pc('Right','pc.r',0,'Cuts off the right side.',26),pc('Size','pc.a',0,'Changes the size of the crop as a whole.',26)]],
 ['',[pc('Top','pc.t',0,'Cuts off the top.',26),pc('Bot','pc.b',0,'Cuts off the bottom.',26)]]]},
{id:'pk',n:'P-in-P Keyer',p:26,rows:[
 ['P-in-P Src',[list('','p.src','Input 2',SRC,'The source of the small picture, the same setting as in the P-in-P menu.',27,{n:'P-in-P Src'}),list('Priority','kp2','Bot',['Top','Bot'],'Puts the small picture in the top or in the bottom layer.',27)]],
 ['Keyer',[list('','pt','Full',['Chroma','Full'],'Chroma removes a green or blue backdrop from the small picture. Full is described as a mode in which the window covers the whole screen.',27,{n:'Keyer mode',k2:'green screen in picture in picture'})]],
 ['Keyer Ctrl',lift('q.','small picture',27,1)],null,
 ...ck('q.',110,80,10,20,27,27),
 ['',[pc('Hi-Light','q.hi',0,'Makes the key stronger in the light parts.',27),pc('Lo-Light','q.lo',0,'Makes the key stronger in the dark parts.',27)]],null,
 ...mask('qm.','small picture',28)]},
{id:'logo',n:'Logo',p:28,rows:[
 ['Logo',[list('','lt','Luma',['Linear','Luma'],'The kind of key for the logo. Linear is for sharp pictures, Luma for pictures that are not sharp.',28,{n:'Kind of key',k2:'logo title beeldmerk'}),list('','ls','Self',['Self','Split'],'Self: one source. Split: a key source and a fill source. The manual advises against Split, because it takes two inputs.',28,{n:'Self or Split'})]],
 ['Logo Ctrl',lift('l.','logo',28,16)],
 ['Logo Src',[list('','l.src','Still 2',SRC,'The source of the logo.',[28,37],{n:'Logo Src',k2:'logo picture'}),list('Fill','l.fill','Still 1',SRC,'The source that fills the logo.',[29,37])]],null,null,
 ...mask('lm.','logo',29)]},
{id:'stills',n:'Stills',p:29,rows:[
 ['Load Still',[act('Load','sload','Loads the picture with the chosen number to the place on the right.',30,{k2:'photo image foto laden'}),num('Still Num','sn',10,[1,500],'','The number of the still picture. The memory holds up to 500.',[29,30]),list('','sd','Still 1',DEST,'The place where the still picture appears.',30,{n:'Load to'})]],
 ['',[th('t-1','Picture - 1','The picture before the chosen one.',30),th('t0','Picture','The picture that Load will use.',30),th('t1','Picture + 1','The picture after the chosen one.',30)]],null,
 ['Save Still',[act('Save','ssave','Stores the picture from the chosen place under the chosen number.',30,{k2:'store photo bewaren'}),list('','ss','Still 1',DEST,'The picture that you want to store.',30,{n:'Save from'}),num('Still Num','sn2',10,[1,500],'','The number to store it under.',30)]],null,
 ['Grab Still',[act('Grab','sgrab','Takes the picture that is on Program at that moment.',30,{k2:'screenshot capture freeze frame'}),list('','sg','Still 1',DEST,'The place where the grabbed picture goes.',30,{n:'Grab to'})]],null,
 ...freeze(31)]},
{id:'mem',n:'User Mems',p:31,rows:[
 ['Load Mem',[num('Memory','m1',13,[0,99],'','The memory to load.',31,{k2:'recall preset scene'}),act('Load','mload','Brings back the settings from the chosen memory.',31,{k2:'recall preset laden'})]],null,
 ['Save Mem',[num('Memory','m2',13,[0,99],'','The memory to save in. The switcher starts with what is in memory 0.',[12,31]),act('Save','msave','Stores the present settings in the chosen memory.',31,{k2:'store preset opslaan bewaren'})]],null,
 ['Load Clip',[act('Load','cload','Loads the chosen clip for the clip transition. It always goes to Still 2 and replaces what is there. This can take some tens of seconds.',[31,44],{k2:'stinger animation'}),num('Clip','cn',0,[0,99],'','The number of the clip. Some clips are in the switcher from the start.',31)]],
 ['',[th('c-1','Picture - 1','The clip before the chosen one.',31),th('c0','Picture','The clip that Load will use.',31),th('c1','Picture + 1','The clip after the chosen one.',31)]]]},
{id:'inputs',n:'Inputs',p:32,rows:[
 ...[1,2,3,4].map(i=>['Input '+i,[num('Black','ib'+i,0,[0,100],'','The black level of this input.',32,{k2:'black level dark brightness'}),num('White','iw'+i,100,[0,100],'','The white level (white clip) of this input.',32,{k2:'brightness gain helderheid'}),num('Chrom','ic'+i,1,[0,2],'','The colour strength (chroma gain) of this input.',32,{st:.1,k2:'saturation colour kleur'})]]),null,
 ...freeze(32),null,
 ['Crosspoint',[1,2,3].map(i=>list(''+i,'x'+i,'Input '+i,['Input 1','Input 2','Input 3','Input 4','Still 1','Still 2'],`The picture behind button ${i} on the PROGRAM and PREVIEW rows.`,32,{k2:'swap inputs route omwisselen'}))],['',[4,5,6].map(i=>list(''+i,'x'+i,i==4?'Input 4':'Still '+(i-4),['Input 1','Input 2','Input 3','Input 4','Still 1','Still 2'],i==4?'The picture behind button 4.':`The ${i==5?'first':'second'} picture behind the STILL button.`,32))]]},
{id:'outputs',n:'Outputs',p:32,rows:[
 ['Outputs',[list('Sdi','os','PGM',OUT,'What the SDI output shows. CLN is a clean picture; PG + DSK and PV + DSK include the logo.',33,{k2:'program out preview clean feed uitgang'}),null,list('HDMI','oh','MultiV',OUT,'What HDMI output 1 shows. HDMI output 2 always shows the multiview.',33,{k2:'monitor uitgang'})]],
 ['',[null,null,list('HDMI','of','1080P',['1080P','1080I'],'The format of the HDMI output. With 1080i some monitors cut off the edges.',33,{n:'HDMI format'})]],
 ['Audio',[list('Mode','am','Analog',['Off','Analog'],'Off mutes the sound from the RCA inputs.',33,{k2:'no sound mute geen geluid'}),list('Level','al','Auto',['EBU','SMPTE','Auto'],'The sound level standard. Auto takes EBU at 50 Hz and SMPTE at 59.94 or 60 Hz.',33),list('Src','ar','Follow',['Follow','Src'],'Follow: you hear the sound of the picture that is on the output. Src: all sound sources that are on.',33,{k2:'audio follow video geluid volgt beeld'})]],
 ['',[sw('Sdi','a1','On','Sound on or off at the SDI output.',33),null,sw('HDMI','a2','On','Sound on or off at the HDMI output.',33)]],
 ['Tally Mode',[list('','ty','Normal',['Normal','Audio Mixer'],'Normal: red for every source in the program picture, also small pictures and keys, and for both sources during a transition. Audio Mixer: red only for the source on the PROGRAM row; the light changes after the transition.',[33,34],{n:'Tally Mode',k2:'camera light red lamp'})]],null,
 ['Multiviewer',[sw('AutoNum','mn','Off','Numbers the windows of the multiview.',34),sw('Label Inf','mi','Off','Adds to each label if the input is live, still or frozen.',34),sw('Trns Lab','ml','Off','Makes the background of the labels see-through.',34)]]]},
{id:'setup',n:'Setup',p:34,rows:[
 ['Standard',[list('','std','1080i/50',['1080i/50','1080i/59.94','1080i/60','720p/50','720p/59.94','720p/60'],'The video format of the switcher. Choose Save Setup after a change.',34,{n:'Standard',k2:'format resolution frame rate resolutie'}),act('Save Setup','std.s','Confirms the new format.',34)]],
 ['Menu Mode',[list('','mm','Advanced',['Advanced','Basic'],'Advanced shows the full menu, Basic a shorter one.',34,{n:'Menu Mode',k2:'menu items missing'})]],
 ['Menu Pref',[list('','mc','Blue',['Blue','Grey'],'The colour of the menu.',35,{n:'Menu colour'}),list('Transp','mt',1,[0,1,2],'0: not see-through. 1: the background is half see-through. 2: the whole menu is half see-through.',35,{k2:'transparent menu'}),list('Size','ms','Normal',['Normal','Small','Large'],'The size of the menu. Small is for 1080i, Large for 720p.',35,{k2:'menu too small'})]],
 ['Menu Pos',[list('','mp','Bot',['Centre','Top','Left','Right','Bot'],'Where the menu is on the screen.',35,{n:'Menu Pos',k2:'move menu'})]],null,
 ['Auto Save',[sw('','as','Off','On: the switcher starts with the last settings. It stores them before it is shut down, and also when you load a still picture.',35,{n:'Auto Save',k2:'remember settings after power off onthouden'})]],
 ['Factory Def',[act('Reset','fd','Puts the whole switcher back to the factory settings.',35,{k2:'factory reset fabrieksinstellingen'}),act('Reset Names','rn','Puts the names of input 1 to 4 in the multiview back.',35)]],
 ['Language',[list('','la','English',['English','Traditional Chinese','Simplified Chinese'],'The language of the menu.',35,{n:'Language',k2:'taal'})]],
 ['Software',[act('Upgrade','up','Starts the firmware upgrade. It works only with a USB stick that holds the latest firmware file. Takes about 10 minutes; do not interrupt it.',[35,55],{k2:'firmware update'})]],
 ['s/w: v1.1.1.1',[info('f/w: 2015-08-03','fw','The version numbers of the software, the firmware and the keyboard. These are the ones in the manual.',34),null,info('Kbd: v2.15','kb','The version of the keyboard part.',34)]]]}
];
/* buttons: [name, text, pages, extra] */
const B={menu:['MENU','Opens the menu on the multiview screen. Press it again to close the menu.',12],arrows:['Arrow buttons','Move through the menu. In this practice panel up and down also change a value after ENTER.',12],enter:['ENTER','Selects an option.',12],reset:['RESET','In the left column of the menu it resets all items of that menu. On a line it resets only that line.',12],
user:['USER 1 to USER 3','Load memory 1, 2 or 3 with one press: picture in picture, keyer and logo settings.',12],w1:['Wipe pattern 1','Chooses the first wipe pattern. White is the picture on air, black the one that comes in.',12],w2:['Wipe pattern 2','Chooses the second wipe pattern.',12],rev:['REV','Runs the wipe in the other direction.',12],
bg:['TRANS BG','Lit: the background goes along in the next transition. Not lit: only the key or small picture changes. For normal switching it must be on.',13],mix:['MIX','One picture blends into the other. Press it together with WIPE for the clip transition.',13],wipe:['WIPE','Uses the chosen wipe pattern for the next transition.',13],
ppg:['PIP PGM','Shows the small picture on program.',13],ppv:['PIP PVW','Shows the small picture on preview. Hold it, then press a button on the PREVIEW row to choose its source.',13],kpg:['KEYER PGM','Shows the key on program.',14],kpv:['KEYER PVW','Shows the key on preview. Hold it until the PREVIEW row flashes, then choose the key or fill source there.',14],logo:['LOGO ON/OFF','Shows the logo on preview and program at the same time.',14],
p:['PROGRAM row','Chooses the picture that is on air. BKG is the plain colour or the colour bars. STILL is a still picture; press it again for the other one.',15],q:['PREVIEW row','Chooses the picture that comes next. The buttons work like those of the PROGRAM row.',15],cut:['CUT','Changes preview and program places at once.',14],auto:['AUTO','Makes the transition by itself, in the time set in the menu.',14],tbar:['T-bar','Makes the transition by hand, at your own speed.',14]};
const own=i=>B[i]?i:/^[pq]\d$/.test(i)?i[0]:/^u\d$/.test(i)?'user':/^(up|dn|lt|rt)$/.test(i)?'arrows':null;
return {M,B,own,SRC,DEST};
})();
