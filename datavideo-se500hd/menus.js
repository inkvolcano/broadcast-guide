/* SE-500HD: every line of the on-screen menu and every button. Shared by device.js (setting list) and sim.js (working copy).
   Rows, choices and factory values follow the tables in chapter 3 of the manual (pages 19 to 27).
   cell: l = label, k = num | list | act | info, d = factory value (or a start value of this copy when own is set), u = unit, r = range */
const SM=(()=>{
const SRC=['Black','Input 1','Input 2','Input 3','Input 4','Background','Color Bar'],COL=['White','Yellow','Cyan','Green','Magenta','Red','Blue','Black'],SIZE=['OFF','Small','Middle','Large'],USERS=[1,2,3,4,5,6].map(i=>'User '+i),MV=['1080p/60','1080p/59.94','1080p/50','1080p/30','1080p/25','1080i/60','1080i/59.94','1080i/50','720p/60','720p/59.94','720p/50'];
const row=(n,c)=>[n,[{...c,n}]],num=(n,id,d,r,u,what,p,x={})=>row(n,{l:'',id,k:'num',d,r,u,what,p,rp:p,...x}),list=(n,id,d,v,what,p,x={})=>row(n,{l:'',id,k:'list',d,v,what,p,...x}),act=(n,l,id,what,p,x={})=>[n,[{l,id,k:'act',what,p,n,...x}]],info=(n,l,id,what,p)=>[n,[{l,id,k:'info',what,p,n}]];
const move=' The left and right arrow buttons change it by 1, up and down by 10; hold one to go faster.';
const M=[
{id:'start',n:'Start',p:19,rows:[
 list('Transition Type','tr','MIX',['MIX','WIPE'],'The kind of transition. The same as the MIX and WIPE buttons.',19,{k2:'dissolve overgang'}),
 num('Transition Speed','me',60,[1,200],' frames','How long the AUTO button takes. 60 frames is 1 second with a progressive picture and 2 seconds with an interlaced one.'+move,[19,20],{k2:'transition time duration auto overgang tijd sneller langzamer'}),
 list('WIPE Effect','wn','1. Left Right',['1. Left Right','2. Top Bottom','3. Center'],'The shape of the wipe. The first two also have a button. Center can only be chosen here.',[14,19,20],{k2:'pattern overgang'}),
 list('WIPE Border Size','ww','Small',SIZE,'How thick the border along the wipe is. OFF turns it off.',[19,20],{k2:'edge rand'}),
 list('WIPE Border Color','wc','Red',COL,'The colour of the border along the wipe.',[19,20]),
 list('BKG Color','bc','White',COL,'The plain colour behind the BKG button.',[19,20],{k2:'background matte achtergrond'})]},
{id:'pip',n:'PIP/Split',p:20,rows:[
 list('PIP Source','p.src','Input 2',SRC,'The source of the small picture. You can also hold PIP PVW and press a button on the PREVIEW row.',[20,21],{k2:'picture in picture klein beeld'}),
 num('PIP Size','p.z',30,[1,100],'%','How large the small picture is. 50% is half the size, 100% covers the whole picture.',21,{k2:'bigger smaller groter kleiner'}),
 num('Position X','p.x',20,[-50,50],'%','Moves the small picture to the left or the right.'+move,[21,22],{k2:'move picture in picture'}),
 num('Position Y','p.y',10,[-50,50],'%','Moves the small picture up or down.'+move,[21,22],{k2:'move picture in picture'}),
 list('Split Source','s.src','Input 2',SRC,'The source on the right when the screen is split in two. The program picture is on the left.',[15,21,22],{k2:'side by side two pictures naast elkaar'}),
 list('Border Size','pw','Small',SIZE,'How thick the border of the small picture is. OFF turns it off.',[21,22],{k2:'frame rand'}),
 list('Border Color','pc','Red',COL,'The colour of the border of the small picture.',[21,22])]},
{id:'crop',n:'PIP Crop',p:23,rows:[
 num('Size','pc.a',0,[0,100],'%','Crops all four sides of the small picture at the same time.',[22,23],{k2:'cut edges afsnijden'}),
 num('Left','pc.l',0,[0,100],'%','Moves the left side of the small picture.',[22,23]),num('Right','pc.r',0,[0,100],'%','Moves the right side.',[22,23]),num('Top','pc.t',0,[0,100],'%','Moves the top.',[22,23]),num('Bottom','pc.b',0,[0,100],'%','Moves the bottom.',[22,23])]},
{id:'key',n:'Lumakey',p:23,rows:[
 list('Lumakey Source','k.src','Input 2',SRC,'The source of the logo or title. You can also hold LUMA KEY PVW and press a button on the PREVIEW row.',[15,23],{k2:'logo title titel beeldmerk'}),
 list('Mode','k.m','Black',['Black','White'],'Black: the background of the logo is black. White: the background is white.',24,{k2:'logo background'}),
 num('Cleanup Level','k.c',20,[0,100],'','Fine-tunes the key. For a logo on pure black the manual advises 10.',[23,24,28],{k2:'clip gain edges'}),
 num('Transparency','k.t',64,[0,64],'','How solid the logo is. 64 is solid, a lower number makes it partly see-through.',[23,24,28],{k2:'opacity see through doorzichtig'})]},
{id:'audio',n:'Audio',p:24,rows:[
 list('Mute','am','OFF',['OFF','ON'],'Turns the sound inside the HDMI inputs on or off. From the factory Mute is off, so you hear it.',24,{k2:'no sound geen geluid dempen'}),
 list('HDMI Input','ar','Follow',['Input 1','Input 2','Input 3','Input 4','Follow'],'Choose one input, or Follow: then you hear the sound of the picture that is on air.',24,{k2:'audio follow video geluid volgt beeld embedded'}),
 list('HDMI Group','ag','Channel 1/2',['Channel 1/2','Channel 3/4','Channel 5/6','Channel 7/8'],'Which pair of sound channels is taken from the HDMI input.',24),
 list('Level','al','Auto',['Auto','SMPTE','EBU'],'The sound level standard. Auto takes EBU with 50 Hz video, and SMPTE with 59.94 or 60 Hz.',24,{k2:'reference level'}),
 list('Tally Mode','ty','Normal',['Normal','Audio Mixer'],'Normal: red for every source in the program picture, also small pictures and keys, and for the next source during a transition. Audio Mixer: red only for the source on the PROGRAM row; the light changes after the transition.',[24,25],{k2:'camera light red lamp'})]},
{id:'mem',n:'User Mems',p:25,rows:[
 list('Load Memory','m1','User 1',USERS,'The memory that you want to bring back. USER 1 to 3 have a button; with SHIFT these buttons are 4 to 6.',25,{own:1,k2:'recall preset scene'}),act('','Load','mload','Brings back the settings from the chosen memory.',25,{n:'Load',k2:'recall preset laden'}),
 list('Save Memory','m2','User 1',USERS,'The memory to save in.',25,{own:1,k2:'store preset'}),act('','Save','msave','Stores the present settings in the chosen memory, also those of the small picture and the key.',[13,25],{n:'Save',k2:'store preset opslaan bewaren'}),
 act('Factory Default','Reset','fd','Puts everything back to the factory settings. After you choose YES it takes 2 to 3 seconds.',25,{k2:'factory reset fabrieksinstellingen'})]},
{id:'setup',n:'Setup',p:[25,26],rows:[
 list('PGM Out Res.','ro','1080p/60',[...MV,'576i','480i'],'The format of the PROGRAM output. Use the same format as the cameras. Choose Save Setup after it.',[25,26,38],{own:1,k2:'format resolution frame rate resolutie'}),
 list('MV Out Res.','rm','1080p/60',MV,'The format of the MULTIVIEW output. When the monitor cannot show it, turn the switcher off and on: it goes back to the format of the last Save Setup.',[26,27],{own:1,k2:'black screen monitor no menu zwart beeld'}),
 list('MV Mode','mv','Mode 1',['Mode 1','Mode 2'],'Mode 1 shows the four inputs two by two. Mode 2 shows them side by side, for upright (portrait) pictures.',[26,27,28],{k2:'multiview layout portrait landscape'}),
 act('Save Setup','Save','ss','Keeps the present setup.',[26,27],{k2:'store resolution'}),
 list('Language','la','English',['English','Simplified Chinese','Traditional Chinese'],'The language of the menu.',[26,27],{own:1,k2:'taal'}),
 info('Software','MB/KBD Version','sv','Shows the version numbers of the main board (MB) and the keyboard (KBD).',[26,27,37])]}
];
/* buttons: [name, text, pages] */
const B={menu:['MENU','Opens the menu on the multiview screen. Press it again to leave the menu.',13],arrows:['Arrow buttons','Move through the menu. For a number, left and right change it by 1, up and down by 10.',[13,20]],enter:['ENTER','Selects an option.',13],
reset:['RESET','In the left column of the menu it resets all items of that menu to the factory values. On a line it resets only that line.',13],
user:['USER 1 to USER 3','Load a memory with one press, also the settings of the small picture and the key. With SHIFT they are memory 4 to 6.',[13,25]],
shift:['SHIFT','Makes USER 1 to 3 work as USER 4 to 6. Hold it and press BKG to change the layout of the multiview. Hold it and press a button on the PROGRAM row to see that source on the full screen.',[13,28]],
w1:['Wipe from left to right','Chooses the first wipe. White is the picture on air, black the one that comes in.',14],w2:['Wipe from top to bottom','Chooses the second wipe.',14],rev:['REV','Runs the wipe in the other direction.',14],
mix:['MIX','One picture blends into the other. It turns WIPE off.',14],wipe:['WIPE','Uses the chosen wipe for the next transition.',14],
split:['SPLIT','Splits the program picture in two: the program on the left, the split source on the right. Turn the small picture on first.',15],
ppg:['PIP PGM','Shows the small picture on the program output.',15],ppv:['PIP PVW','The small picture comes in with the next transition. Hold it, then press a button on the PREVIEW row to choose its source; that button flashes.',15],
kpg:['LUMA KEY PGM','Shows the logo or title on the program output.',15],kpv:['LUMA KEY PVW','The logo or title comes in with the next transition. Hold it, then press a button on the PREVIEW row to choose its source; that button flashes.',15],
p:['PROGRAM row','Chooses the picture that is on air. BLK is black, BKG is the plain colour or the colour bars.',16],q:['PREVIEW row','Chooses the picture that comes next. BLK is black, BKG is the plain colour or the colour bars.',17],
cut:['CUT','Changes preview and program places at once.',16],auto:['AUTO','Makes the transition by itself, with the chosen effect and speed.',16],tbar:['T-bar','Makes the transition by hand, at your own speed, from top to bottom or from bottom to top. The buttons do not work while the T-bar is halfway.',16]};
const own=i=>B[i]?i:/^[pq]\d$/.test(i)?i[0]:/^u\d$/.test(i)?'user':/^(up|dn|lt|rt)$/.test(i)?'arrows':null;
return {M,B,own,SRC,COL,SIZE};
})();
