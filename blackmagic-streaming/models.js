/* Streaming Encoder HD/4K, Streaming Decoder 4K, Web Presenter HD/4K and ATEM Streaming Bridge.
   Positions in millimetres from the top left of the front or rear panel, measured on Blackmagic's size drawings (5.51 in = 140 mm). */
{
const DOC='https://documents.blackmagicdesign.com/UserManuals/';
window.ST_DOCS={st:{url:DOC+'BlackmagicStreamingManual.pdf',name:'Blackmagic Streaming Processors manual (PDF)',date:'March 2026'},wp:{url:DOC+'BlackmagicWebPresenterManual.pdf',name:'Blackmagic Web Presenter manual (PDF)',date:'May 2024'},br:{url:DOC+'ATEM_Mini_Manual.pdf',name:'ATEM Mini manual, chapter "Creating Video Links with ATEM Streaming Bridge" (PDF)',date:'June 2026'}};
const rear=(a,b,c,d,wp)=>[['iec',wp?16:15.4,wp?22:20.5,'ac','',0,{w:wp?25.4:24.3,h:wp?33:31}],['x4',43,wp?24:22.4,'dc',wp?'12V DC':'12V DC',38.5],['rj',68.1,28,'net','LIVE STREAM',38.5,{w:16.8,h:14.2,flip:wp}],['usbc',86.3,33.1,'web','WEBCAM OUT',38.5],['bnc',105.5,11.4,a[0],a[1],20.2],['bnc',126.1,11.4,b[0],b[1],20.2],['hdmi',105.6,31.2,c[0],c[1],38.5],['bnc',126.1,29,d[0],d[1],38.5]];
const enc=wp=>rear(['monsdi','MONITOR OUT'],['loop','SDI LOOP OUT'],['monhdmi','MONITOR OUT'],['sdiin','SDI IN'],wp),box={W:140,DP:150.7};
window.STM=[
{id:'encoder-4k',f:'enc',n:'Streaming Encoder 4K',uhd:1,badge:1,doc:'st',rear:enc(),...box},
{id:'encoder-hd',f:'enc',n:'Streaming Encoder HD',doc:'st',rear:enc(),...box},
{id:'decoder-4k',f:'dec',n:'Streaming Decoder 4K',uhd:1,badge:1,doc:'st',rear:rear(['out','12G-SDI OUT'],['refout','12G-SDI REF OUT'],['hdmi','HDMI 4K OUT'],['refin','12G-SDI REF IN']),...box},
{id:'web-presenter-4k',f:'wp',n:'Web Presenter 4K',uhd:1,doc:'wp',rear:enc(1),...box},
{id:'web-presenter-hd',f:'wp',n:'Web Presenter HD',doc:'wp',rear:enc(1),...box},
{id:'streaming-bridge',f:'br',n:'ATEM Streaming Bridge',doc:'br',W:98,D:92.2,H:22.9,s:.088,slot:.882,c:'#3d4042',ce:'#333638',dip:1,dipx:.42,sw:[0,0,0,0,0,0,0,0],lh:1.7,
 L:[['n',.163,'sdiref','SDI REF IN'],['r',.5,'net','ETHERNET'],['o',.631,'inet','INTERNET OK'],['o',.673,'stream','STREAM OK'],['n',.84,'ref','REF IN']],
 R:[['c',.13,'usb','USB\nATEM\nUTILITY'],['n',.313,'sdiout','SDI OUT'],['n',.494,'sdiout','SDI OUT'],['h',.705,'hdmi','HDMI OUT'],['l',.882,'power','POWER\n+6 to 30V',{x:7.5}]],
 names:[['ATEM',.254,.447,8.4,'#f7941d',700,.505],['STREAMING',.254,.535,8.4,'#fff',700,.797],['BRIDGE',.254,.62,8.4,'#fff',700,.604]],
 legend:{n:'ATEM STREAMING BRIDGE',brand:' ',x0:.31,x1:.7,y0:.09,top:.24,y1:.9,rows:[['INTERLACE OFF','INTERLACE ON'],['LEVEL B (NORMAL)\nOUTPUT','LEVEL A OUTPUT'],0,0,0,0,0,0]}}];
window.ST_STD=['720p50','720p59.94','720p60','1080i50','1080i59.94','1080i60','1080p23.98','1080p24','1080p25','1080p29.97','1080p30','1080p50','1080p59.94','1080p60','2160p23.98','2160p24','2160p25','2160p29.97','2160p30','2160p50','2160p59.94','2160p60'];
window.ST_SRC=['Network w/o Key','Network with Key','Internet'];
window.ST_START=m=>({scr:'home',cur:0,on:false,fail:false,lock:false,t:0,net:'eth',std:m.f=='dec'?'1080p30':'Auto Mode',src:0,plat:m.f=='wp'?'Facebook':3});
}
