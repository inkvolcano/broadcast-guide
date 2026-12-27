/* Front panel of the DirectOut ANDIAMO 2 family, used by the 3D model and by the practice panel.
   Places are read from the pictures on page 6 of the hardware guides. fx, fy turn picture points into millimetres from the middle of the panel. */
function ANDP(kind){
const xt=kind=='xt'||kind=='src',src=kind=='src',ad=kind=='ad',L=[],R=[],O={xt,src,ad,k:xt?3.531:3.682,cx:xt?854:894.5,cy:xt?1459:127.5};
const led=(id,x,y,t,g,c='g')=>L.push({id,x,y,t,g,c}),br=(x0,x1,y,t,down)=>R.push({x0,x1,y,t,down});
if(!xt){const a=1477,b=1535,c=1594;
 led('t75',a,71,'75 Ω','clock','y');led('wck',a,89,'WCK','clock');led('madi',a,107,'MADI','clock');led('int',a,124,'INT','clock');
 led('fs2',a,142,'2 FS','rate','y');led('k48',a,159,'48k','rate');led('k44',a,176,'44.1k','rate');
 led('psu1',b,71,'PSU 1','psu');led('psu2',c,71,'PSU 2','psu');led('in1',b,107,'MADI 1','sync');led('in2',b,124,'MADI 2','sync');led('c56',b,159,'56ch','format');led('f96',b,176,'96k','format','y');
 led('b33',c,107,'33..64','bank');led('b01',c,124,'01..32','bank');
 if(ad){led('lhi',c,159,'HIGH','level');led('llo',c,176,'LOW','level')}else{led('lin',c,159,'IN','level');led('lout',c,176,'OUT','level')}
 br(1529,1580,89,'SYNC');br(1589,1641,89,'BANK');br(1529,1580,142,'FORMAT');br(1589,1641,142,ad?'IN LEVEL':'LOW LEVEL');
 O.btn=[['sel','SELECT',1425,101,124],['set','SET',1425,155,176]];O.box=[1385,56,1650,192];O.rule=[1470,1512,134];
}else{const X=[1412,1451,1489,1528],SRC=['AES','A/D','01..32','33..64'];
 led('psu1',1469,1340,'PSU 1','psu');led('psu2',1524,1340,'PSU 2','psu');X.forEach((x,d)=>SRC.forEach((t,s)=>led('r'+d+s,x,[1358,1373,1388,1402][s],t,'route')));
 if(src)X.forEach((x,i)=>led('src'+i,x,1459,['01..08','09..16','17..24','25..32'][i],'srcs','b'));
 led('int',1412,1484,'INT','clock');led('aes',1412,1501,'AES','clock');led('wck',1412,1518,'WCK','clock');led('madi',1412,1534,'MADI','clock');led('t75',1468,1518,'75 Ω','clock','y');led('sync',1468,1534,'SYNC','clock');
 led('fs2',1524,1484,'2 FS','rate','y');led('k48',1524,1518,'48k','rate');led('k44',1524,1534,'44.1k','rate');led('in1',1412,1567,'IN 1','sync');led('in2',1412,1584,'IN 2','sync');led('lin',1468,1567,'IN','level');led('lout',1468,1584,'OUT','level');led('c56',1524,1567,'56ch','format');led('f96',1524,1584,'96k','format','y');
 br(1406,1557,1332,'POWER');['AES','D/A','01..32','33..64'].forEach((t,i)=>br(X[i]-6,X[i]+29,1417,t,1));if(src)br(1406,1557,1444,'AES INPUT SRC');
 br(1406,1497,1473,'CLOCK SOURCE');br(1506,1557,1473,'SAMPLE RATE');br(1406,1450,1555,'MADI STATE');br(1460,1502,1555,'LOW LEVEL');br(1518,1557,1555,'FORMAT');
 O.btn=[['rsel','SELECT',1362,1358,1378],['rset','SET',1362,1408,1428],['sel','SELECT',1362,1512,1533],['set','SET',1362,1564,1584]];O.box=[1330,1322,1566,1596];
}
return Object.assign(O,{L,R,fx:x=>(x-O.cx)/O.k,fy:y=>(O.cy-y)/O.k})}
const ANDC={g:'#8ef03a',y:'#ffd21a',r:'#ff4632',b:'#55b8ff'};
/* lights after switching on, before the practice panel has run: internal clock, 48 kHz, 64 channels, first bank */
const AND0=kind=>({psu1:2,psu2:2,int:2,k48:2,...(kind=='xt'||kind=='src'?{r02:2,r12:2,r21:2,r31:2}:{b01:2}),...(kind=='ad'?{lhi:2}:{})});
