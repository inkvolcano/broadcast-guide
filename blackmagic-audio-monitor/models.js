/* Blackmagic Audio Monitor 12G G3, Audio Monitor 12G and the first Audio Monitor (v6, manual of July 2013). Positions in model3d.js are pixels of Blackmagic's size drawing (1324 px = 482.6 mm). */
window.AM_DOC='https://documents.blackmagicdesign.com/UserManuals/AudioMonitorManual.pdf';window.AM_OLD='https://archive.org/download/manualzilla-id-7390108/7390108.pdf';
window.AMM=[{id:'12g-g3',n:'Audio Monitor 12G G3',g3:1},{id:'12g',n:'Audio Monitor 12G'},{id:'6g',n:'Audio Monitor (2013)',v6:1}];
window.AM_INPUTS=m=>['SDI','AES/EBU',...(m.g3?['10G']:[]),'Analog','HiFi'];
/* meter types in the order of the setup program, with the scale printed on the unit or on the stick-on label (manual pp. 11-12). at = place along the meters, 0 to 1 */
{const lu=v=>v.map((t,i)=>[t,i?.0926+(i-1)*.1114:.0182]),pp=v=>v.map((t,i)=>[t,.0545+i*.1484]),bar=n=>(n-.5+.0)/27;
const vu=[['-45',bar(1)],['-30',bar(7)],['-20',bar(12)],['-10',bar(17)],['-3',bar(21)],['0',bar(24)],['+3',bar(27)]],ebu=pp(['-12','-8','-4','0','+4','+8','+12']),bbc=pp(['1','2','3','4','5','6','7']);
window.AM_METERS=[['VU (-20dBFS Ref)',vu],['VU (-18dBFS Ref)',vu],['PPM EBU (-20dBFS Ref)',ebu],['PPM EBU (-18dBFS Ref)',ebu],['PPM BBC (-20dBFS Ref)',bbc],['PPM BBC (-18dBFS Ref)',bbc],['Loudness (EBU +9 Scale)',lu(['-18','-15','-12','-9','-6','-3','0','+3','+6','+9'])],['Loudness (EBU +18 Scale)',lu(['-36','-30','-24','-18','-12','-6','0','+6','+12','+18'])]]}
window.AM_START={inp:'SDI',ch:0,vol:42,mute:false,solo:'',L:25,R:21,meter:0};
