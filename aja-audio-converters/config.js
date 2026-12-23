/* AJA 12G-AM, 12G-AMA, 3G-AM and 3G-AMA: what each unit is, its DIP switches, the settings in the AJA Mini-Config software and where they are explained. Read by the guide and by the working copy.
   Setting: k key, n name as in the software, o choices, d choice at the start, v shows the active value next to it, w what it does, x choices explained, p page.
   Switch: k key, n name on the label, l text on the left, r text on the right, w what it does, L and R what each position does, p page. */
{
const URL='https://www.aja.com/support/item-download/',PDF=(a,n,d)=>({name:n+' manual (PDF)',url:URL+a,date:'version '+d});
const F=(k,n,o,p,w,x='',q={})=>({k,n,o,d:o[0],p,w,x,...q});
const G2=['Groups 1/2','Groups 3/4'],G4=['Group 1','Group 2','Group 3','Group 4'],OO=['On','Off'];
const lbx='It only works with a 3G Level B Dual Stream signal, which has two pictures in one cable.',lbw='Chooses which of the two pictures the unit works with. It takes the sound out of that picture and puts new sound into that picture.';
const input=(u,a,b)=>({t:'Input',p:a,w:'Which video input the unit uses, and the built-in test signal.',g:[{f:[
 F('ins','Input Select',['Auto','SFP','SDI'],a,'Chooses the video input.','Auto changes between the SDI input and the optical input by itself. SFP is the optical input. SDI is the SDI IN connector.',{v:1}),
 F('lb','3G-SDI Level B',['Stream A','Stream B'],a,lbw,lbx,{v:1})]},
 {n:'Internal Signal Generator',f:[
 F('gen','Enable',['Off','On'],b,'Makes a 1.5G SDI picture inside the unit, so you can put sound on the SDI output without a video input.','It takes the place of the input signal. Turn it off when you have an input signal.'),
 F('pat','Test Pattern',['Black','100% Bars','Grey'],b,'The picture that the generator makes.','Black, colour bars or grey.'),
 F('gf','Video Format',['720p50','720p59.94','1080i50','1080i59.94'],b,'The format of the generator picture.','',{d:'1080i59.94'})]}]});
const upd=(p)=>({t:'Update',upd:1,p,w:'The firmware in the unit.',items:[['ver','Installed and Desired','Installed is the firmware in the unit. Desired is the firmware that comes with this version of Mini-Config.','',p],['go','Update','Puts the Desired firmware in the unit. The bar shows how far it is.','',p]]}),
 inf=(p)=>({t:'Info',inf:1,p,w:'Name and serial number of the unit.',items:[['name','Name and Set Name','Gives the unit its own name, which is handy when several are connected. Click Set Name to keep it.','',p],['ser','Type, Assembly and Serial Number','Facts about the unit that AJA asks for when you need help.','',p]]});
const hanc=(p)=>F('hanc','HANC Data',['Pass','Remove'],p,'HANC is the data that travels with the picture, such as the sound that is already in the SDI signal. Choose if it stays.','Pass keeps everything, except the channels you put new sound on. Remove deletes all of it first, so only your new sound is left. The sound that goes out of AUDIO I/O does not change.');
const am=(big,a,b,c)=>[{t:'Audio-1',p:a,w:'Which sound goes into the SDI signal, and which sound comes out.',g:[
 {n:'AES Audio Inputs',f:[F('eg','Embed to',G2,b[0],'The place in the SDI output where the sound from the AES inputs goes.','Groups 1/2 is channels 1 to 8. Groups 3/4 is channels 9 to 16.'),
  ...['first','next','next','last'].map((q,i)=>F('e'+(i+1),`Ch ${2*i+1}/${2*i+2} Embed`,OO,b[1],`On puts AES channels ${2*i+1} and ${2*i+2} in the ${q} two channels of the chosen groups.`,'Off keeps what is already there, or leaves it empty when HANC Data is on Remove.'))]},
 {n:'AES Audio Outputs',f:[F('dg','Disembed from',G2,b[1],'Which sound of the SDI signal goes to the four AES outputs.','Groups 1/2 is channels 1 to 8. Groups 3/4 is channels 9 to 16.')]}]},
 {t:'Audio-2',p:c[0],w:'Data that travels with the picture, and sample rate conversion.',g:[{n:'Packet Processing Control',f:[hanc(c[1]),...(big?[]:[F('lb','3G-SDI Level B',['Stream A','Stream B'],c[1],lbw,lbx)])]},
 {n:'SRC',f:[1,3,5,7].map((n,i)=>F('s'+(i+1),`SRC Ch${n}/${n+1}`,['Auto','On','Off'],c[2],`Sample rate conversion for AES channels ${n} and ${n+1}. It makes the sound run in step with the picture, at 48 kHz.`,'Auto looks at the sound: normal sound is converted, compressed sound such as Dolby is left alone. On always converts. Off never converts, and then your AES source must run in step with the SDI input.'))}]}];
const ama=(big,a,b,c)=>[{t:'Audio-1',p:a,w:'Which sound goes into the SDI signal, and which sound comes out.',g:[
 {n:'Analog Audio Inputs',f:[F('eg','Embed to',G4,b[0],'The place in the SDI output where the analog sound goes.','Group 1 is channels 1 to 4, Group 2 is 5 to 8, Group 3 is 9 to 12 and Group 4 is 13 to 16.'),
  ...['first','last'].map((q,i)=>F('e'+(i+1),`Ch ${2*i+1}/${2*i+2} Embed`,OO,b[1],`On puts analog channels ${2*i+1} and ${2*i+2} in the ${q} two channels of the chosen group.`,'Off keeps what is already there, or leaves it empty when HANC Data is on Remove.'))]},
 {n:'Analog Audio Outputs',f:[F('dg','Disembed from',G4,b[1],'Which four channels of the SDI signal go to the analog outputs.','Group 1 is channels 1 to 4, Group 2 is 5 to 8, Group 3 is 9 to 12 and Group 4 is 13 to 16.')]}]},
 {t:'Audio-2',p:c[0],w:'Data that travels with the picture, and the level of the analog sound.',g:[{n:'Packet Processing Control',f:[hanc(c[0]),...(big?[]:[F('lb','3G-SDI Level B',['Stream A','Stream B'],c[1],lbw,lbx)])]},
 {n:'Analog Audio Level',f:[F('lev','Full Scale Digital',['+24dBu','+18dBu','+15dBu','+12dBu'],c[1],'The analog level that belongs to the loudest digital sound (0 dBFS). It counts for the inputs and the outputs.','+24, +18 and +15 dBu are for professional equipment, +12 dBu is for consumer equipment. This setting is only in the software.')]}]}];
// ---- DIP switches. p1 table page, p2 mapping pages
const D=(k,n,l,r,w,L,R,p)=>({k,n,l,r,w,L,R,p});
const ctl=(p)=>D('ctl','CONTROL','LOCAL','REMOTE','Decides who is the boss: these switches or the Mini-Config software.','The switches work. Mini-Config is blocked.','Mini-Config works. Switches 2 to 8 do nothing.',p),
 emb=(i,p)=>D('e'+(i+1),`EMBD ${2*i+1}/${2*i+2}`,'ON','OFF',`Puts sound channels ${2*i+1} and ${2*i+2} from AUDIO I/O into the SDI signal, or not.`,'The new sound goes in, over the sound that was there.','No new sound on this pair. With switch 8 on ON the sound of the input stays. With switch 8 on OFF the pair is empty.',p),
 ph=(p)=>D('hanc','PASS HANC','ON','OFF','HANC is the data that travels with the picture, such as the sound that is already in the SDI signal.','Everything stays, except the channels that get new sound.','Everything is deleted first. Only your new sound is left. The sound that goes out of AUDIO I/O does not change.',p);
const dipAM=(p1,p2,p3,p8,pc)=>[ctl(pc),...[0,1,2,3].map(i=>emb(i,p1)),D('eg','EMBD GRP','1/2','3/4','The place in the SDI output where the sound from the AES inputs goes.','Groups 1 and 2: channels 1 to 8.','Groups 3 and 4: channels 9 to 16.',p2),D('dg','DISEMBD GRP','1/2','3/4','Which sound of the SDI signal goes to the AES outputs.','Groups 1 and 2: channels 1 to 8.','Groups 3 and 4: channels 9 to 16.',p3),ph(p8)];
const gr=(k,n,w,p,o)=>['L','H'].map((h,i)=>D(k+h,`${n} ${h}`,'0','1',w+` Switches ${o} and ${o+1} work together.`,i?'With the L switch: 0 and 0 is Group 1, L on 1 is Group 2.':'With the H switch on 0: Group 1. With H on 1: Group 3.',i?'With the L switch on 0: Group 3. With L on 1: Group 4.':'With the H switch on 0: Group 2. With H on 1: Group 4.',p));
const dipAMA=(p1,p2,p3,p8,pc)=>[ctl(pc),emb(0,p1),emb(1,p1),...gr('eg','EMBD GRP','The group in the SDI output where the analog sound goes.',p2,4),...gr('dg','DISEMBD GRP','The group of the SDI signal that goes to the analog outputs.',p3,6),ph(p8)];
window.MC={
am12:{t:'12G-AM',one:'8 channels AES, 12G-SDI',big:1,aes:1,man:PDF('10369/AJA_12G-AM_Series-Manual_v1.5r1.pdf','12G-AM','1.5r1'),name:'12G-AM',port:142,ver:'1.5',sn:'666666',fig:16,file:15,lab:6,dip:dipAM(10,[10,11],[11,12],11,[10,12]),tabs:[input('AM',17,18),...am(1,18,[19,19],[20,20,[20,21]]),upd([21,22]),inf([22,23])]},
ama12:{t:'12G-AMA',one:'4 channels analog, 12G-SDI',big:1,man:PDF('10373/AJA_12G-AMA_Series-Manual_v1.4r1.pdf','12G-AMA','1.4r1'),name:'12G-AMA',port:140,ver:'1.4',sn:'',fig:16,file:15,lab:7,dip:dipAMA(10,[10,11],[11,12],11,[10,12]),tabs:[input('AMA',17,18),...ama(1,18,[19,19],[20,20]),upd(21),inf(22)]},
am3:{t:'3G-AM',one:'8 channels AES, 3G-SDI',aes:1,man:PDF('9361/AJA_3G-AM_Manual_v1.3.pdf','3G-AM','1.3'),name:'3G-AM',port:1,ver:'1.3',sn:'K0192751',asm:'105718-R0',fig:15,file:14,lab:6,dip:dipAM(9,[9,10],[10,11],10,[9,11]),tabs:[...am(0,16,[16,17],[17,18,18]),upd(19),inf(20)]},
ama3:{t:'3G-AMA',one:'4 channels analog, 3G-SDI',man:PDF('9589/AJA_3G-AMA_Manual_v1.2r1.pdf','3G-AMA','1.2r1'),name:'3G-AMA',port:1,ver:'1.2',sn:'K0193001',asm:'105705-R1',fig:14,file:13,lab:6,dip:dipAMA(8,[8,9],[9,10],9,[8,10]),tabs:[...ama(0,15,[15,16],[16,17]),upd(18),inf([18,19])]}};
window.MC_ORDER=['am12','ama12','am3','ama3'];
window.MC_FIELDS=id=>MC[id].tabs.flatMap(t=>(t.g||[]).flatMap(g=>g.f.map(f=>({...f,t:t.t}))));
// the settings as a list for the guide
window.MC_MENUS=id=>{const M=MC[id];return [{id:id+'dip',n:'DIP switches',m:[id],p:M.lab,what:'Eight small switches in an opening in the bottom of the unit. From the factory all of them are on the left. They work without a computer.',items:M.dip.map((d,i)=>({n:`Switch ${i+1}: ${d.n}`,what:d.w,opts:`Left, ${d.l}: ${d.L} Right, ${d.r}: ${d.R}`,p:d.p,go:'dip/'+(i+1)}))},
 {id:id+'win',n:'The window',m:[id],what:'AJA Mini-Config runs on Windows and macOS. Connect the unit with USB and put switch 1 on REMOTE. A change counts at once and stays in the unit, also without power.',p:M.fig,items:[
 {n:'Port list',what:'Shows the units that are connected with USB. Choose the one you want to see.',p:M.fig,go:'win/port'},
 {n:'Picture with text next to the connectors',what:'Shows which signal is on each connector. Blue was chosen automatically, black was chosen by you, red means no signal or a setting that cannot work.',p:id=='am12'?[M.file,M.fig]:M.fig,go:'win/pic'},
 {n:'File: Save Preset As… and Open Preset…',what:'Keeps all settings in a file on your computer, and loads them again.',p:M.file,go:'win/save'},
 {n:'File: Revert to Factory Settings',what:'Puts all settings back to the ones from the factory.',p:id=='am3'?15:id=='ama3'?14:M.file,go:'win/fac'}]},
 ...M.tabs.map(t=>({id:id+t.t.replace('-',''),n:t.t,m:[id],p:t.p,what:t.w,items:[...(t.items||[]).map(([k,n,what,opts,p])=>({n,what,...(opts?{opts}:{}),p,go:t.t+'/'+k})),...(t.g||[]).flatMap(g=>g.f.map(f=>({n:f.n,what:(g.n?g.n+'. ':'')+f.w,opts:f.o.join(', ')+(f.x?'. '+f.x:''),p:f.p,go:t.t+'/'+f.k})))]}))]};
}
