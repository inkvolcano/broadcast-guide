/* Blackmagic Ethernet Switch 360P and 820: positions, menus and example names.
   820: millimetres from the top left of the front or rear, for HG_BUILD (blackmagic-100g/model3d.js). 360P: pixels of Blackmagic's product pictures (1324 px = 482.6 mm), for VH_RACK (blackmagic-videohub/model3d.js), which has the same front.
   Menus: Ethernet Switch manual (September 2026) pp. 15-19. Start values are those in the pictures. */
{
const DOC=window.ES_DOC='https://documents.blackmagicdesign.com/UserManuals/BlackmagicEthernetSwitch.pdf';
const r=(y,x0,x1,n)=>[y,x0,x1,n];
window.ES_M=[
{id:'switch-360p',n:'Ethernet Switch 360P',size:'19 x 1.74 x 9.29 in',lb:6.43},
{id:'switch-820',n:'Ethernet Switch 820',full:'Blackmagic Ethernet Switch 820',plain:1,u:1,H:44.2,DP:195.5,size:'19 x 1.74 x 8.5 in',lb:7.32,tx:160.7,rj:[17.8,11.8],
 rear:[['iecf',48.1,21.9,'power',29,31.8],['iecf',80.2,21.9,'power',29,31.8],['rj',111.5,12.4,'mgmt','1G MANAGEMENT',20.8],['rj',133.4,12.4,'ctrl','1G CONTROL',20.8],['rj',111.5,30.5,'ptp'],['rj',133.4,30.5,'ptp'],['br',99.9,145.1,40.4,'2110 PTP CLOCK'],
  ['rj',158.9,30.5,'ten'],['rj',180.8,30.5,'ten'],['tx',147.6,27.7,'9',5.6],['tx',192.8,27.7,'10',5.6],['br',147.3,194.3,40.4,'10G ETHERNET'],
  ...[0,1,2,3,4,5,6,7].flatMap(i=>[['qsfp',210.8+32.08*i,31.3,'hun'],['tx',198+32.08*i,27.7,''+(i+1),5.6],['led',222.8+32.08*i,35.4]]),['br',196.5,449.4,40.4,'100G ETHERNET']],
 vents:[r(8.3,149.1,445.1,62),r(12.4,151.5,442.6,61),r(16.8,149.1,445.1,62),r(21,151.5,442.6,61)]}];
/* rear of the 360P */
const rear2=({k,b,r,P,s})=>{const C=b.io(2.7435),M=2.7435*s,on=(i,o,x,y,z=4)=>{b.put(r,o,P(x,y));if(i)k.part(i,o,{zoom:z})},tx=(t,x,y,h=5.8)=>b.text(r,t,P(x,y),h);
 on('power',b.iec(66,84),126,62,4.6);on('dc',C.xlrm(4),203,64);tx('12V DC',203,109);
 on('hdmi',C.hdmi(),278,41,3.6);tx('MONITOR OUT',278,59);on('sdi',b.bncs([[0,0]]),278,83,3.8);tx('MONITOR OUT',278,109.5);
 on('usb',C.usbc(),350,45,3.6);tx('USB',350,59);for(const x of [350,429]){on('hun',HG_QSFP(k,b,M),x,86);on(0,C.led(),x+33,96);tx('100G ETHERNET',x,109.5)}
 [510,698,886,1075].forEach((x,g)=>{const q=[0,1,2,3].map(i=>x+38.4*i);q.forEach((v,i)=>{on('ten',b.rj45(38.2,35),v,83.5,7);tx(''+(g*4+i+1),v,49.5,9.6)})});b.bracket(r,P,479,1222,109.5,'10G ETHERNET',{h:5.8,tw:52})};
window.ES_360={ru:1,kind:'rack',t:'Ethernet Switch 360P',name2:[['Ethernet Switch',99,255,700,'#f2f4f4'],['360P',261,311,400,'#dfe3e4']],vent2:[[158,12,269,93]],rear2};
const LANG=['English','Chinese','Japanese','Korean','Spanish','German','French','Russian','Italian','Portuguese','Turkish','Ukrainian','Polish'],h=n=>({t:'h',n});
const ip=(id,n,d,w)=>({id,t:'ed',n,parts:d.split('.').map(Number),sep:'.',lim:[[0,255],[0,255],[0,255],[0,255]],net:1,p:[18],w});
/* rows: ro = only shows something, opt = list, ed = numbers, one = the manual shows only this value, reset */
window.ES_MENU=()=>[
 {id:'name',t:'ro',n:'Name',d:'Ethernet Switch',p:[16],w:'Name of the switch. You change it in Blackmagic Ethernet Switch Setup. The name here is the one in the picture.'},
 {id:'lang',t:'opt',n:'Language',o:LANG,d:0,p:[5,16],w:'Language of the menus. The names are listed here in English, as in the text of the manual. This practice copy stays in English.'},
 {id:'ver',t:'ro',n:'Software',d:'1.1',p:[16],w:'Version of the software in the switch, as in the picture.'},
 {id:'dark',t:'opt',n:'Front Panel',o:['Dark Appearance','Light Appearance'],d:1,p:[16],w:'Light gives a bright display. Dark is for dim rooms, where a bright display distracts.'},
 h('Date and Time'),
 {id:'auto',t:'opt',n:'Auto Set Date and Time',o:['On','Off'],d:1,p:[17],w:'On takes the date and time from the time server on the next line. Choose Off to set them yourself.'},
 {id:'ntp',t:'ro',n:'NTP',d:'time.cloudflare.com',p:[17],w:'Address of the time server. time.cloudflare.com is the default. You change it in Blackmagic Ethernet Switch Setup.'},
 {id:'date',t:'ed',n:'Date',parts:[23,5,2024],pad:[2,2,4],sep:'/',lim:[[1,31],[1,12],[2000,2099]],p:[17],w:'Press SET, then choose the day, month and year with the knob.'},
 {id:'time',t:'ed',n:'Time',parts:[7,6],pad:[2,2],sep:':',lim:[[0,23],[0,59]],p:[17],w:'Press SET, then set the hours and minutes with the knob. It is a 24-hour clock.'},
 {id:'zone',t:'one',n:'Time Zone',d:'GMT +10:00',p:[17],w:'Your time zone. The manual shows this line but does not explain it.'},
 h('Network'),
 {id:'proto',t:'opt',n:'Protocol',o:['DHCP','Static IP'],d:1,p:[18],w:'DHCP is how the switch comes: the network gives it an address. With Static IP you type the address yourself.'},
 ip('ip','IP Address','192.168.24.100','Address of the switch on the network. SET highlights the underlined number, the knob changes it, and SET goes to the next number.'),ip('mask','Subnet Mask','255.255.255.0','Must be the same on all units that talk to each other.'),ip('gate','Gateway','192.168.24.1','Must be the same on all units that talk to each other.'),ip('dns1','Primary DNS','8.8.8.8','First name server.'),ip('dns2','Secondary DNS','8.8.4.4','Second name server.'),
 h('Monitor Output'),
 {id:'mode',t:'opt',n:'Output Mode',o:['1080p50','1080p59.94','1080p60'],d:2,p:[19],w:'Video standard of the monitor output.'},
 {id:'sdi3g',t:'opt',n:'3G-SDI Output',o:['Level A','Level B'],d:0,p:[19],w:'For equipment that can only receive level A or only level B 3G-SDI. The Ethernet Switch 820 has no SDI output. The manual does not say if this line is also in its menu.'},
 h('Reset'),
 {id:'reset',t:'reset',n:'Factory Reset',p:[19],w:'Puts all settings back to the factory settings. After SET the switch asks you to confirm. The protocol goes back to DHCP.'}];
/* names in the manual's pictures and examples: 360P pp. 5, 10-14, 21, 23; 820 pp. 8, 9. route = the source of each destination in those pictures */
window.ES_NAMES={'switch-360p':{src:['None','Status','Camera 1','Camera 2','Camera 3','EDIT 1','EDIT 2','EDIT 3','CAM 1','CAM 2','CAM 3'],dst:['Monitor SDI','Monitor 1','Monitor 3','MON 1','MON 2'],route:[1,3,3,7,7]},'switch-820':{src:['Status','Camera 1','Camera 3'],dst:['SDI Out 3','Monitor A'],route:[1,1]}};
window.ES_HOME=id=>{const q=ES_NAMES[id];return{route:{src:q.src[q.route[0]],dst:q.dst[0],on:null}}};
ES_M[1].lcd=ES_HOME('switch-820');
window.VH_LCD=(c,W,H,st)=>IPC_LCD(c,W,H,st?.lcd||ES_HOME('switch-360p'));
window.ES_BUILD=m=>m.id=='switch-820'?HG_BUILD(m):k=>VH_RACK('switch-360p',ES_360,k);
}
