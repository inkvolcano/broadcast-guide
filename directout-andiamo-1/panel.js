/* Front panel of the first DirectOut ANDIAMO, used by the 3D model and by the practice panel.
   Places are picture points of page 6 of the manual at 300 dpi; fx, fy turn them into millimetres from the middle of the panel. */
function AN1P(){
const L=[],R=[],T=[],O={k:3.374,cx:1300.3,cy:908.7},led=(id,x,y,t,g,c='g')=>L.push({id,x,y,t,g,c}),a=1832,b=1886,c=1940;
led('t75',a,858,'75 Ω','clock','y');led('wck',a,874,'WCK','clock');led('madi',a,889.7,'MADI','clock');led('int',a,905.5,'INT','clock');
led('fs2',a,922,'2 FS','rate','y');led('k48',a,937.5,'48k','rate');led('k44',a,953.7,'44.1k','rate');
led('psu1',b,858,'PSU 1','psu');led('psu2',c,858,'PSU 2','psu');led('b33',b,889.7,'33..64','bank');led('b01',b,905.5,'1..32','bank');led('c56',b,937.5,'56ch','format');led('f96',b,953.7,'96k','format','y');
led('ihi',c,889.7,'HIGH','inl');led('ilo',c,905.5,'LOW','inl');led('ohi',c,937.5,'HIGH','outl');led('olo',c,953.7,'LOW','outl');
R.push([1822,850,1869,913],[1822,915,1869,962],[1876,870,1923,913],[1876,915,1923,962],[1930,870,1977,913],[1930,915,1977,962]);
T.push(['BANK',1899.5,877],['FORMAT',1899.5,922.3],['IN LEVEL',1953.5,877],['OUT LEVEL',1953.5,922.3]);
O.btn=[['sel','SELECT',1785.5,885,905],['set','SET',1785.5,933.7,953.7]];
O.cols=[0,1,2,3].map(n=>[0,1,2,3,4,5,6,7].map(i=>640.7+n*285.3+i*33.57));
return Object.assign(O,{L,R,T,fx:x=>(x-O.cx)/O.k,fy:y=>(O.cy-y)/O.k})}
const ANDC={g:'#8ef03a',y:'#ffd21a',r:'#ff4632'};
/* start of the practice panel: internal clock, 48 kHz, channels 1 to 32, high levels, MADI signal present */
const AN10={psu1:2,psu2:2,int:2,k48:2,b01:2,ihi:2,ohi:2};
