/* Blackmagic Cloud Store family. Rack models: positions in pixels of Blackmagic's own rear drawings (1324 px = 19 in), y from the top of the panel. rear: [type, x, y, part id, label, label y].
   Sizes: Blackmagic's technical specifications page. */
{
const L4=(x,y)=>x.map((v,i)=>['rj',v,y,'eth10']),MO=(a,b,y)=>['br',a,b,y,'MONITOR OUT'];
window.CS_DOC='https://documents.blackmagicdesign.com/UserManuals/CloudStoreManual.pdf';
window.CSM=[
{id:'store',n:'Cloud Store',full:'Blackmagic Cloud Store',f:'store',u:0,size:'7 x 7 x 11.6 in',lb:'13.2 lb (estimated, says Blackmagic)',cap:'20TB or 80TB, on M.2 cards inside',users:200,watt:'400 W at most',int:1},
{id:'mini',n:'Cloud Store Mini',full:'Blackmagic Cloud Store Mini',f:'mini',u:0,size:'8.3 x 1.74 x 6.1 in',lb:'2.57 lb',cap:'8TB or 16TB, on four M.2 cards inside',users:50,watt:'35 W',int:1},
{id:'max',n:'Cloud Store Max',full:'Blackmagic Cloud Store Max',f:'max',u:1,H:121,DP:546,size:'19 x 1.74 x 9.25 in',lb:'6.31 lb',cap:'24TB or 48TB, on 12 M.2 cards inside',users:200,watt:'150 W',int:1,lcd:1,
 rear:[['iecf',131,58,'power',81,87],['xlr4',226,60,'dc'],['qsfp',305.5,83,'eth100'],['led',339,92.5],...L4([380,439,498,557.5],78),['bnc',625.5,80,'sdi'],['hdmi',689,86.5,'hdmi'],['tx',226,110,'+12V DC'],['tx',305.5,110,'100G ETHERNET'],['br',346,591,110,'10G ETHERNET'],MO(600,715,110)],
 vent:[320,492,275,92,11.4],scr:[[130,28],[130,95]],rs:[[540,31],[540,61,1],[540,92]]},
{id:'ultra',n:'Cloud Store Ultra',full:'Blackmagic Cloud Store Ultra',f:'ultra',u:1,size:'19 x 1.74 x 9.06 in',lb:'8.27 lb',cap:'24TB or 48TB, on 12 M.2 cards inside',users:200,watt:'not published yet',int:1,lcd:1,
 hg:{id:'ultra',bar:'Cloud Store Ultra 24TB',tx:165.8,u:1,H:44.2,DP:201,plain:1,noip:1,keys:[['MENU',-12.7,'menu'],['SET',0,'set'],['LOCK',12.9,'lock']],lcd:{cloud:{n:'Cloud Store Ultra'}},
  rear:[['iecf',48,21.9,'power',29.5,31],['iecf',80,21.9,'power',29.5,31],['rj',111.3,28.8,'mgmt','1G MANAGEMENT',40.1],['qsfp',138.5,31.7,'eth100'],['led',150.7,35.1],['qsfp',163.5,31.7,'eth100'],['led',175.5,35.1],['tx',125.9,25.2,'1',6],['tx',151,25.2,'2',6],['br',124.7,177.1,40.1,'100G ETHERNET'],
   ['bnc',190.3,30.8,'sdi',''],['bnc',208.1,30.8,'sdi',''],['hdmi',231.5,33.2,'hdmi'],['br',181.7,242,40.1,'MONITOR OUT']],
  vents:[[8.7,100.6,445,72],[12.9,103,442.6,71],[17.2,100.6,445,72],[21.4,127.3,180.8,12],[21.4,219.6,442.6,47],[25.6,246.4,445,42],[29.8,248.8,442.6,41],[34,246.4,445,42]]}},
{id:'pod',n:'Cloud Pod',full:'Blackmagic Cloud Pod',f:'pod',u:0,size:'5 x 1 x 6.35 in',lb:'1 lb',cap:'Your own USB-C disks, up to two',users:50,watt:'25 W without disks'},
{id:'dock2',n:'Cloud Dock 2',full:'Blackmagic Cloud Dock 2',f:'mini',u:0,size:'8.28 x 1.81 x 8.07 in',lb:'2.84 lb',cap:'Your own 2.5 inch disks, up to two',users:50,watt:'25 W without disks',bays:2},
{id:'dock4',n:'Cloud Dock 4',full:'Blackmagic Cloud Dock 4',f:'dock4',u:1,H:121,DP:546,size:'19 x 1.81 x 8.07 in',lb:'4.5 lb',cap:'Your own 2.5 inch disks, up to four',users:200,watt:'60 W without disks',bays:4,
 rear:[['iec',125.5,63,'power',65,86],...L4([205,263.5,322,381],80),['usbc',452,96,'usb'],['hdmi',520,90,'hdmi'],['br',175,412,107,'10G ETHERNET'],['tx',452,107,'ETHERNET VIA USB'],['tx',520,107,'MONITOR OUT']],
 vent:[315,495,352,72,9.6],scr:[[110,27],[110,94]],rs:[[526,30],[526,60,1],[526,91]]},
{id:'media',n:'Media Dock',full:'Blackmagic Media Dock',f:'media',u:2,H:242,DP:540,size:'19 x 3.54 x 8.11 in',lb:'10.93 lb',cap:'Up to three Blackmagic Media Modules',users:200,watt:'95 W',bays:3,mod:1,
 rear:[['iecf',138.5,181,'power',83,90],['iecf',231,181,'power',83,90],...L4([323,382,441,500],200),['usbc',569,214,'usb'],['hdmi',636,209,'hdmi'],['br',295,529,231,'10G ETHERNET'],['tx',569,231,'ETHERNET VIA USB'],['tx',636,231,'MONITOR OUT']],
 vent:[443,481,148,144,15],scr:[[116,25],[94,121],[116,217]],rs:[[157,217,1],[533,206,1]]},
{id:'media-ultra',n:'Media Dock Ultra',full:'Blackmagic Media Dock Ultra',f:'media',u:3,H:363,DP:545,size:'19 x 5.24 x 8.94 in',lb:'12.68 lb',cap:'Up to three Blackmagic Media Modules',users:200,watt:'not published yet',bays:3,mod:1,ug:1,
 rear:[['iecf',131,305,'power',81,88],['iecf',218.5,305,'power',81,88],['usbc',290,341,'usb'],['rj',342,325,'mgmt'],['qsfp',414,331,'eth100'],['led',447,340],['qsfp',482.5,331,'eth100'],['led',516,340],['bnc',554,328,'sdi'],['bnc',603,328,'sdi'],['hdmi',669.5,334,'hdmi'],['tx',290,355,'USB'],['tx',342,355,'1G MANAGEMENT'],['tx',380,318,'1'],['tx',449,318,'2'],['br',376,520,355,'100G ETHERNET'],MO(530,700,355)],
 rv:[...[...Array(19)].map((_,i)=>[37+i*11.55,i%2?109.6:103,i%2?1213:1220,i%2?83:84]),...[0,1,2].map(i=>[256.5+i*11.55,(i%2?276.3:282.9),i%2?1220:1213,i%2?71:70]),[291.1,276.3,1220,71],[302.7,389.6,509.6,10],[302.7,636.3,1213,44],...[0,1,2].map(i=>[314.2+i*11.55,i%2?709.6:703,i%2?1213:1220,i%2?38:39.8])],
 scr:[[140,32],[96,131],[96,231],[140,331]],rs:[[337,33,1],[337,88,1],[515,158,1],[337,197,1],[337,307,1],[530,33],[547,131],[547,232],[530,331]]},
{id:'backup',n:'Cloud Backup 8',full:'Blackmagic Cloud Backup 8',f:'backup',u:3,H:364,DP:544,size:'19 x 5.23 x 8.15 in',lb:'10.01 lb',cap:'Your own 3.5 inch SATA hard disks, up to eight',users:200,watt:'180 W',bays:8,
 rear:[['iecf',140,301,'power',80,87],...L4([230,289,348,407],324),['usbc',477,339,'usb'],['hdmi',545,333,'hdmi'],['br',200,437,353,'10G ETHERNET'],['tx',477,353,'ETHERNET VIA USB'],['tx',545,353,'MONITOR OUT']],
 vent:[430,182,175,310,15],scr:[[99,27],[115,181],[99,334]],rs:[[529,333,1]]}];
}
