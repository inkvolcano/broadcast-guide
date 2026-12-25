/* Roland (EDIROL) P-1: every screen and setting of the Owner's Manual, and the state the practice panel starts with. */
{
const U='https://static.roland.com/assets/media/pdf/p1_manual_e1.pdf',items=[];let tab='';
const a=(id,n,o,d,what,p,x={})=>items.push({id:tab+'/'+id,tab,n,o,d,what,p,...x});const oo=['ON','OFF'];
const r=(f,t)=>Array.from({length:t-f+1},(_,i)=>''+(f+i)),PG=[...'ABCDEFGHIJKLMNOPQRST'];
tab='play';
a('list','Photo Play screen',[],null,'The 12 photos of one page. Touch a photo and it goes to the TV. The keys below choose the page, A to T.',[29,30],{m:'play'});
a('full','Full screen',[],null,'One photo over the whole display. The arrows step through the photos without changing the TV; the TV key sends the photo out. The other key shows an arrow you can drag.',[30,31],{m:'full'});
a('mix','Mix type',['Dissolve','Fade to white','Fade to black','Random tiles, small','Random tiles, medium','Random tiles, large'],null,'How one photo fades into the next. MIX button.',[43,44],{m:'mix'});
a('wipe','Wipe type',['Right to left','Left to right','Bands, right to left','Bands, left to right','Vertical bands, upward arrow','Bands, top to bottom'],null,'How the next photo pushes the old one away. WIPE button.',[45,46],{m:'wipe'});
a('title','Title choice',['1','2','3','4'],null,'The four titles of this page. Touch one to put it over the photo. TITLE button.',[47,48],{m:'title'});
a('auto','AUTO MODE SELECT',['AUTO TIMER','MP3/SMF SYNC','INPUT SYNC','DEMO PLAY 1','DEMO PLAY 2','DEMO PLAY 3'],null,'What makes the photos change by themselves. The choice turns blue, then press PLAY. AUTO button.',[49,50,51,52,53],{m:'auto'});
tab='asg';
a('photo','Photo Assign screen',[],null,'Puts a photo from a folder on a number of a page. Also turns a photo, cuts a frame out or inserts an empty one. PHOTO ASSIGN button.',[32,33,34,35],{m:'pa'});
a('song','Background music',[],null,'Chooses the one song of the album. MP3/SMF ASSIGN button.',[36,37],{m:'ma'});
a('pitch','Music pitch',['-3','-2','-1','+0','+1','+2','+3'],'+0','Higher or lower in semitones.',[40],{m:'ma'});
a('mvol','Music volume',[],'+0','Balance between the music and the narration. The manual does not give the range.',[41],{m:'ma'});
a('rep','REPEAT',oo,'OFF','Plays the chosen song again and again.',[39],{m:'ma'});
a('chain','CHAIN',oo,'OFF','Plays all songs of the list one after another.',[39],{m:'ma'});
a('narr','Narration screen',[],null,'Gives the chosen photo a WAV file that plays with it. NARRATION button.',[55,56,57],{m:'na'});
a('nvol','Narration volume',[],'+0','Volume of the narration. The manual does not give the range.',[56],{m:'na'});
a('rec','P-1 RECORDER',[],null,'Records your voice through the MIC jack, up to 10 seconds in the picture.',[59,60,61],{m:'nr'});
tab='menu';
a('new','NEW ALBUM',['INTERNAL','PC CARD'],null,'Makes an empty album in the P-1 or on a PC card.',[63],{m:'new'});
a('load','ALBUM LOAD',[],null,'Opens another album.',[64,65],{m:'load'});
a('save','ALBUM SAVE',[],null,'Saves the album you are working on. Also deletes albums.',[66,67],{m:'save'});
a('name','ALBUM NAME',[],null,'Gives the album a name with the keyboard on the display.',[68,69],{m:'name'});
a('file','FILE UTILITY',['JPG','MP3','BMP','SMF','OTHER','WAV'],null,'Shows sizes and free space. Copies, pastes and deletes files, and formats the memory.',[70,71,72,73,74],{m:'fu'});
a('usb','USB',['INTERNAL','PC CARD'],null,'Connects the memory to your computer as a drive.',[82,83,84,85,86],{m:'usb'});
a('ta','TITLE ASSIGN',['1','2','3','4'],null,'Puts up to four titles on each page.',[80,81],{m:'ta'});
a('tm','TITLE MAKER',[],null,'Types a title with the keyboard on the display.',[75,76,77],{m:'tm'});
a('fc','FREE CANVAS',[],null,'Draws a title with your finger.',[78,79],{m:'fc'});
a('v1','V-1 CONTROL',['SUPER IMPOSE','CH 1','CH 2','CH 3'],null,'Lets a photo switch an EDIROL V-1 video mixer. The P-1 must be on VIDEO INPUT 4 of the V-1.',[91,92,93],{m:'v1'});
tab='vl';
a('trig','PHOTO CHANGE TRIGGER',['NOTE','NOTE RND','PC','CC'],null,'Which MIDI message changes the photo. The choice turns red. NOTE: each key has its photo. NOTE RND: a photo in no order; how hard you play chooses the row. PC: program change. CC: control change.',[95,96,97,98],{m:'vl'});
a('nn','NOTE RND note',[],'C -1','This key turns the page: hard is next, soft is previous.',[96],{m:'vl'});
a('cc','CC number',[],'00','Which control change number switches photos.',[98],{m:'vl'});
a('rx','MIDI Rx CHANNEL',r(1,16),'10','Channel on which the P-1 receives MIDI.',[99],{m:'vl'});
a('tx','MIDI Tx CHANNEL',r(1,16),'1','Channel on which the P-1 sends MIDI, to a V-1 or a sound module.',[99],{m:'vl'});
a('id','MIDI devID',[],'17','Tells several P-1 units apart. The text says 17 from the factory; the pictures show 16.',[100],{m:'vl'});
tab='sys';
a('tv','NTSC/PAL',['NTSC','PAL'],'NTSC','TV standard. Switch the P-1 off and on after a change. PAL allows 53 photos in an album instead of 75.',[102],{m:'sys'});
a('thru','MIDI SOFT THRU',oo,'OFF','ON: what comes in at MIDI IN also goes out at MIDI OUT.',[102],{m:'sys'});
a('save','AUTO ALBUM SAVE',oo,'OFF','ON: saves your choices when you leave the photo, music and narration screens.',[103],{m:'sys'});
a('tempo','TEMPO RANGE',['-10/+10','-20/+20','-50/+100'],'-20/+20','How far the TEMPO knob goes, in percent. An MP3 played fast can break up.',[103],{m:'sys'});
a('time','PHOTO CHANGE TIME',[],'2.0','Seconds per photo with AUTO TIMER, 0.5 to 4.0.',[104],{m:'sys'});
a('sync','MP3/INPUT SYNC TYPE',['NORMAL','RND4'],'RND4','Order of the photos with MP3/SMF SYNC and INPUT SYNC. NORMAL: by number. RND4: random.',[104],{m:'sys'});
a('from','PAGE RANGE FROM',PG,'A','First page that AUTO uses.',[104],{m:'sys'});
a('to','PAGE RANGE TO',PG,'T','Last page that AUTO uses.',[104],{m:'sys'});
a('velo','VELO SENS LOW / MID / HIGH',[],null,'Limits between soft, middle and hard for NOTE RND. Under DETAILS.',[103],{m:'det'});
a('pct','PAGE CHANGE TYPE',['Next only','Next and previous'],null,'Lets the NOTE RND note turn the page only forward, or both ways. Under DETAILS.',[103],{m:'det'});
const f=(n,x,i)=>({n,x,i}),PH=n=>({n,x:'jpg',i:n.charCodeAt(0)*13+ +n.slice(1)-846+1});
const pages=PG.map((c,p)=>Array.from({length:12},(_,i)=>p==0||p==1&&i<4?PH(c+String(i+1).padStart(2,'0')):null));
const T=(t,h)=>({t,h:h||0});
window.P1M={U,items,PG,by:i=>{const o=items.find(o=>o.id==i);if(!o)throw Error('no item '+i);return o},of:t=>items.filter(o=>o.tab==t),url:p=>U+'#page='+p,label:p=>'Page '+p,
 tabs:[['play','Showing photos'],['asg','Assign screens'],['menu','MENU'],['vl','MENU, V-LINK'],['sys','MENU, SYSTEM']],
 menu:['new','load','save','name','fu','usb','ta','tm','fc','v1','vl','sys'],
 menuN:['NEW ALBUM','ALBUM LOAD','ALBUM SAVE','ALBUM NAME','FILE UTILITY','USB','TITLE ASSIGN','TITLE MAKER','FREE CANVAS','V-1 CONTROL','V-LINK','SYSTEM'],
 init:()=>({on:1,vout:1,m:'play',pg:0,sel:[0,1],full:[0,1],al:{n:'ALBUM NAME',pages:JSON.parse(JSON.stringify(pages)),narr:{},v1:{},titles:{0:[T('P-1 TITLE (2)'),T('P-1 TITLE (1)'),T('Simphony Concert',1),T('P-1 TITLE (2)')]},song:null,pitch:0,mvol:0,rep:0,chain:0},dirty:0,
  albums:[{n:'New Album',d:'C'},{n:'P-1 Album',d:'C'},{n:'P-1 Album  2',d:'C'}],
  F:{C:{PHOTO:[1,2,3,4].map(i=>f('temporary_photo'+i,'jpg',20+i)),MP3:[f('aaa','mp3'),f('bbb','mp3')],SMF:[f('aaa','mid'),f('bbb','mid')],WAV:[f('aaa','wav'),f('bbb','wav')],TITLE:[0,1,2].map(i=>({...f('Title_00'+i,'jpg'),t:T('P-1 TITLE ('+(i%2+1)+')')}))},
   D:{PHOTO:[f('Exit','jpg',30),f('holl1','jpg',31),f('logo1','jpg',32),f('logo2','jpg',33),f('logo3','jpg',34),f('logo4','jpg',35),f('date','bmp',36)],MP3:[f('Emsemble','mp3'),f('JimsGhettoTech','mp3'),f('think','mp3')],SMF:[],WAV:[f('A02','wav'),f('demo1','wav'),f('demo2','wav'),f('P-1','wav')],TITLE:[]}},
  card:1,dr:'D',top:0,li:-1,num:1,ap:0,rot:0,typ:'JPG',clip:null,sys:{tv:'NTSC',thru:'OFF',save:'OFF',tempo:'-20/+20',time:20,sync:'RND4',from:0,to:19},max:75,vl:{trig:'NOTE',nn:0,cc:0,rx:10,tx:1,id:17},det:{v:[19,0,0,0],pct:0},
  fx:'',mix:0,wipe:0,ti:-1,auto:'',run:0,play:0,pos:0,aud:0,rec:0,rp:0,lev:0,cur:null,curOn:0,k:{lev:.5,vol:.5,time:.5,tempo:.5},usb:'',vlink:0,ext:1,mic:1,
  kb:{t:'',c:0,sh:0,row:4},nm:{t:'',c:0,sh:0},ink:{s:2,c:0,sq:0,er:0,st:[]},dlg:null,note:'',foc:'play/list'})};
}
