/* Right part of the front panel of the ANDIAMO.MC, used by the 3D model and by the practice panel.
   u, v = points in the drawing of page 44 of the hardware guide; fx, fy turn them into millimetres from the middle of the panel (checked against the picture on page 6). */
const MCP=(()=>{const L=[],led=(id,x,y,t,tx,g,c='g',d)=>L.push({id,x,y,t,tx,g,c,d});
led('psu1',600,236,'PSU 1',644,'psu','g',1);led('psu2',719,236,'PSU 2',763,'psu','g',1);
led('p48',482,273,'P48',518,'sens','y',1);led('pad',482,305,'PAD',518,'sens','g',1);led('m50',482,337,'-50',515,'sens');led('m40',482,367,'-40',515,'sens');
['m30:-30','m20:-20','m10:-10','z0:0'].forEach((s,i)=>{const [a,b]=s.split(':');led(a,564,[273,305,337,367][i],b,595,'sens')});
['p10:+10','p20:+20','p30:+30','u5:-5'].forEach((s,i)=>{const [a,b]=s.split(':');led(a,646,[273,305,337,367][i],b,i<3?679:684,'sens')});
['u4:-4','u3:-3','u2:-2','u1:-1'].forEach((s,i)=>{const [a,b]=s.split(':');led(a,727,[273,305,337,367][i],b,762,'sens')});
['A','B','C','D'].forEach((t,i)=>led('r'+t,[482,564,646,727][i],487,t,[510,593,674,756][i],'proto','b'));
led('t75',482,539,'75 Ω',522,'clock','y');led('wck',482,574,'WCK',522,'clock');led('madi',482,609,'MADI',525,'clock');led('int',482,644,'INT',517,'clock');led('in1',600,609,'MADI 1',648,'clock');led('in2',600,644,'MADI 2',648,'clock');
led('fs2',719,539,'2 FS',766,'rate','y');led('k48',719,609,'48k',762,'rate');led('k44',719,644,'44.1k',768,'rate');
led('b33',482,715,'33..64',526,'bank');led('b01',482,749,'1..32',521,'bank');led('hi',600,715,'HIGH',643,'level');led('lo',600,749,'LOW',640,'level');led('c56',719,715,'56 ch',761,'format');led('f96',719,749,'96k',754,'format','y');
return {L,BOX:[[459,255,801,385],[459,393,801,424],[459,441,801,509],[459,524,683,658],[696,524,801,658],[459,664,563,768],[577,664,683,768],[696,664,801,768]],WHITE:[[459,221,801,251],[461,257,545,321]],LINE:[[704,255],[704,352],[622,352],[622,385]],TIE:[[482,551],[482,562]],
T:[['POWER',528,236,1],['CHANNEL SENSITIVITY in dBu',632,409],['REMOTE PROTOCOL',638,457],['CLOCK',616,540],['SOURCE',616,558],['SYNC',643,582],['SAMPLE',749,567],['RATE',749,585],['BANK',514,682],['ANALOG',630,675],['OUT LEVEL',630,690],['MADI OUT',751,675],['FORMAT',751,690]],
BTN:[['setU','SET, up',376,267],['setD','SET, down',376,375],['selU','SELECT, up',376,597],['selD','SELECT, down',376,704]],
fx:u=>(680.06+(u-459)*.2327-415)/1.7124,fy:v=>(96.4-35-(v-221)*.2311)/1.7124}})();
const MCC={g:'#8ef03a',y:'#ffd21a',r:'#ff4632',b:'#3fa6ff'};
/* lights that show a sensitivity: a multiple of ten plus -1 to -5 (pages 36 and 37) */
const MCS=v=>{const t=Math.ceil(v/10)*10||0,u=t-v,a=[{'-50':'m50','-40':'m40','-30':'m30','-20':'m20','-10':'m10',0:'z0',10:'p10',20:'p20',30:'p30'}[t]];if(u>4)a.push('u5');if(u%5)a.push('u'+u%5);return a};
const MC0={psu1:2,psu2:2,int:2,k48:2,b01:2,hi:2};
