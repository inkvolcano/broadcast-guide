/* Front panel of the third DirectOut ANDIAMO, used by the 3D model and by the practice panel.
   Places are picture points of page 6 of the hardware guide at 300 dpi; fx, fy turn them into millimetres from the middle of the panel. */
function AN3P(){
const L=[],R=[],O={k:4.134,cx:1003.5,cy:819.5},led=(id,x,y,t,g,c='g')=>L.push({id,x,y,t,g,c}),br=(x0,x1,y,t)=>R.push({x0,x1,y,t});
const a=1657.7,b=1724.3,c=1790.7;
led('psu1',b,757.3,'PSU 1','psu');led('psu2',c,757.3,'PSU 2','psu');
led('wck',a,796.3,'WCK','clock');led('net',a,815.7,'NET','clock');led('m1',a,835.3,'MADI 1','clock');led('m2',a,855,'MADI 2','clock');led('int',a,874.3,'INT','clock');
led('fs2',b,796.3,'2 FS','factor','y');led('fs4',b,815.7,'4 FS','factor','w');led('k44',b,855,'44.1k','rate');led('k48',b,874.3,'48k','rate');
led('snet',c,796.3,'NET','bank');led('smadi',c,815.7,'MADI','bank');led('b01',c,855,'01..32','bank');led('b33',c,874.3,'33..64','bank');
br(1651,1709,769.3,'SYNC');br(1717.7,1765,769.3,'FACTOR');br(1784,1836.7,769.3,'SOURCE');br(1717.7,1765,829.3,'RATE');br(1784,1836.7,829.3,'BANK');
O.btn=[['sel','SELECT',1601.7,788.3,815.3],['set','SET',1601.7,850,875]];
O.cols=[0,1,2,3].map(n=>[0,1,2,3,4,5,6,7].map(i=>192+n*350.7+i*41.4));
return Object.assign(O,{L,R,fx:x=>(x-O.cx)/O.k,fy:y=>(O.cy-y)/O.k})}
const ANDC={g:'#8ef03a',y:'#ffd21a',r:'#ff4632',w:'#eaf1ff'};
/* lights as in the picture on page 6 */
const AN30={psu1:2,psu2:2,net:2,fs2:2,k48:2,snet:2,b01:0};
