/* Blackmagic MultiView 16, MultiView 4 and MultiView 4 HD: layout, switches and start values.
   Facts: Blackmagic MultiView manual, January 2022 (PDF page = printed page), and Blackmagic's specification pages.
   Positions: MultiView 16 in pixels of the size drawing (1324 px = 482.6 mm), MultiView 4 in pixels of the case (819 px = 140 mm), MultiView 4 HD as parts of the body depth. */
{
window.MV_DOC='https://documents.blackmagicdesign.com/UserManuals/BlackmagicMultiViewManual.pdf';
const B=(from,s)=>{const r={};[...s].forEach((c,i)=>r[from-i]=+c);return r},IN=c=>c.map((s,i)=>['Input '+(i+1),B(8,s)]);
/* rear of the MultiView 4: [type, x, y, control, label, options] */
const x4=[273,381,486,592],i4=[364,468,573,678];
const R4=[...x4.flatMap((x,i)=>[['b',x,69.5,'loop',''],['z',x+48,120],['p',x+30-(i?1:1),128,'',''+(i+1)]]),['b',698,69.5,'sdiout',''],['p',770,69.5,'','HD\nUHD\nOUT'],...i4.map((x,i)=>['b',x,174,'in'+(i+1),'']),['k',363,682,234,'SD/HD/3G/6G-SDI IN'],['j',257,186,'eth','ETHERNET PoE+',{w:97,h:62,ly:234}],['o',316,218,0],['h',769,162,'hdmi','HDMI OUT',{v:1,ly:222}]];
window.MVM=[
{id:'multiview-16',n:'MultiView 16',N:16,p:13,start:{audio:1,fmt:1,grid:4,sd:0}},
{id:'multiview-4',n:'MultiView 4',N:4,R:R4,px:110,badge:'6G',sw0:[0,1,0,1,1,1,1,1],start:{audio:1,fmt:1,grid:2},
 rows:[[[['Blackmagic','#f0a020',600]],30,37,23,117],[[['MultiView','#ffffff',600],['4','#8f979c',600]],30,68,35,191]],
 tabs:[{say:'audio source',sw:[8,7],rows:IN(['11','10','01','00'])},{say:'SDI output format',sw:[2,1],rows:[['2160p29.97','11'],['2160p25','10'],['1080i59.94','01'],['1080i50','00']].map(([n,c])=>[n,B(2,c)])}],
 w:{6:['Labels off','Labels on'],5:['Audio meters off','Audio meters on'],4:['Borders off','Borders on']}},
{id:'multiview-4-hd',n:'MultiView 4 HD',N:4,sw0:[0,0,0,0,0,0,0,0],start:{audio:1,fmt:0,grid:2},
 tabs:[{say:'audio source, and the source in solo view',sw:[8,7],rows:IN(['00','10','01','11'])}],
 w:{6:['2 x 2 view of four inputs','Solo view: one input full screen'],5:['Tally borders off','Tally borders on'],4:['Audio meters off','Audio meters on'],3:['Labels off','Labels on'],2:['Borders off','Borders on'],1:['Level B 3G-SDI output, the normal setting','Level A 3G-SDI output']},
 /* body for converter.js, in mm */
 W:98.6,D:92.2,H:21.8,s:.088,slot:.866,dip:1,dipx:.361,sw:[0,0,0,0,0,0,0,0],
 L:[.173,.391,.608,.825].map((v,i)=>['n',v,'in'+(i+1),'SDI IN '+(i+1)]),
 R:[['c',.165,'usb'],['p',.165,0,'USB-C',{y:4.2}],['n',.391,'sdiout','SDI OUT'],['h',.631,'hdmi','HDMI OUT'],['l',.866,'power','POWER\n+6 to 36V',{x:7.5,lv:.866,h:1.4}]],
 names:[['Blackmagic',.206,.436,7,'#fff',700,.638],[[['MultiView 4','#fff',700],['HD','#a9afb1',700]],.206,.556,7,0,0,.796]],rule:[.208,.796,.495,'#e9a32c'],
 legend:{brand:'Blackmagic',n:'MultiView 4 HD',rows:['EMBEDDED AUDIO OUT\nAND SOLO SELECT','',['SOLO OFF','SOLO ON'],['SDI TALLY\nOFF','SDI TALLY\nON'],['AUDIO METERS\nOFF','AUDIO METERS\nON'],['LABELS\nOFF','LABELS\nON'],['BORDERS\nOFF','BORDERS\nON'],['LEVEL B (NORMAL)\nOUTPUT','LEVEL A\nOUTPUT']],tables:[[{t:'AUDIO SELECTION',from:8,rows:['00','10','01','11'].map((s,i)=>['INPUT '+(i+1),B(8,s)])},.03,.62]]}}];
window.MV_FMT=m=>m.N==16?['2160p29.97','2160p25']:m.R&&m.badge?['2160p29.97','2160p25','1080i59.94','1080i50']:['1080p59.94','1080i50','1080i59.94','1080i60','1080p23.98','1080p24','1080p25','1080p29.97','1080p30','1080p50','1080p60'];
}
