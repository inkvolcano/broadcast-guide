/* Lights and DJI Mimo camera view of the DJI OM 5.
 Lights: colors and patterns from the tables on p. 9. View: redrawn from the picture on p. 13, 1000 x 462, texts and values as printed there. The landscape photo behind it is left out.
 s: on, sys (yellow, green, red, alt, blue), pulse, bat (number of the row in the battery table), t = blink clock */
const OM5_UI=(()=>{
const DIM='#2c2f31',COL={yellow:'#ffd21f',green:'#3bd16a',red:'#ff3b3b',blue:'#3d8bff'},W='#f3f6f6';
/* the three battery lights per row: 1 on, 0 off, 2 flashing, 3 flashing fast */
const BAT={b65:[1,1,1],b45:[1,1,2],b30:[1,1,0],b20:[1,2,0],b10:[1,0,0],b2:[2,0,0],b0:[3,0,0]};
const beat=(s,f)=>Math.floor((s.t||0)/(f?1:2))%2==0;
const ledCol=s=>{const c=s.sys=='alt'?(beat(s)?COL.red:COL.green):COL[s.sys];return c&&(!s.pulse||beat(s))?c:DIM};
const led=(c,w,h,s={})=>{c.fillStyle=ledCol(s);c.fillRect(0,0,w,h)};
const batOn=(s,i)=>{const v=(BAT[s.bat]||[0,0,0])[i];return v==1||v==2&&beat(s)||v==3&&beat(s,1)};
const bat=(c,w,h,s={},i=0)=>{c.fillStyle=batOn(s,i)?W:DIM;c.beginPath();c.arc(w/2,h/2,w/2,0,7);c.fill()};
/* the row of lights as on the handle */
const panel=(c,w,h,s={})=>{c.clearRect(0,0,w,h);const k=w/12;c.setTransform(k,0,0,k,0,0);c.lineWidth=.12;c.strokeStyle='#8a8f90';c.beginPath();c.moveTo(1.9,.9);c.arc(3.1,1.5,.6,-Math.PI/2,Math.PI/2);c.arc(1.9,1.5,.6,Math.PI/2,Math.PI*1.5);c.closePath();c.fillStyle=ledCol(s);c.fill();c.stroke();for(let i=0;i<3;i++){c.beginPath();c.arc(5.85+i*2.35,1.5,.65,0,7);c.fillStyle=batOn(s,i)?W:DIM;c.fill();c.stroke()}c.setTransform(1,0,0,1,0,0)};
const O='#ffffff',el=(c,x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.stroke()};
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
/* ---- camera view ---- */
const F=(c,t,x,y,z,col=O,al='center',w)=>{c.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;w?c.fillText(t,x,y,w):c.fillText(t,x,y)};
const poly=(c,p,f)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();f?c.fill():c.stroke()},line=(c,...p)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()},dot=(c,x,y,r)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const GR='#a9a9a9',BG='#000000',MID='#262829';
const batt=(c,x)=>{c.fillStyle=GR;c.fillRect(x,28,2.5,10);c.fillRect(x+3,22.5,28.5,21);c.fillStyle=BG;c.fillRect(x+4.5,24,25.5,18);c.fillStyle=GR;c.fillRect(x+6,25.5,22.5,15)};
/* draws an icon that was measured around (cx, cy) at (x, y), k times as large */
const at=(c,cx,cy,x,y,k,f)=>{c.save();c.translate(x,y);c.scale(k,k);c.translate(-cx,-cy);f();c.restore()};
const view=(c,w,h)=>{c.setTransform(w/1000,0,0,h/462,0,0);c.fillStyle=BG;c.fillRect(0,0,1000,462);c.fillStyle=MID;c.fillRect(89,0,821,462);c.lineJoin='miter';c.lineCap='butt';c.strokeStyle=c.fillStyle=O;c.lineWidth=2.4;
 at(c,35.8,33.3,68,28,.86,()=>{ line(c,[21,33],[35.8,20],[50.6,33]);line(c,[25.8,34],[25.8,46.6],[45.8,46.6],[45.8,34]);
});
 at(c,132.5,33,148,28,.74,()=>{rr(c,114.5,19.5,36,27,2);c.fill();c.fillStyle=MID;for(let i=0;i<4;i++)poly(c,[[121+i*7.6,19],[124.6+i*7.6,19],[128+i*7.6,23],[124.6+i*7.6,26.5],[121+i*7.6,26.5],[124.4+i*7.6,23]],1);dot(c,118.5,22.8,1.5);{const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?2.9:7.2;p.push([132.5+Math.cos(a)*r,36.4+Math.sin(a)*r])}poly(c,p,1)}});
 /* ActiveTrack select box */
 c.strokeStyle=GR;c.lineWidth=1.5;for(const [x,y,a,b] of [[502,122,1,1],[568,122,-1,1],[502,188,1,-1],[568,188,-1,-1]])line(c,[x,y+b*16],[x,y],[x+a*16,y]);c.lineWidth=.9;c.strokeRect(508.5,128.5,53,53);line(c,[535,148],[535,162]);line(c,[528,155],[542,155]);
 at(c,591,33,679,28,.86,()=>{batt(c,568);c.fillStyle=GR;c.fillRect(601,22.5,13,10.5);c.strokeStyle=GR;c.lineWidth=2.6;line(c,[614,25],[614.6,25],[614.6,32.5],[606,37.5],[606,43.5]);c.lineWidth=4;line(c,[606,36.5],[606,43.5]);});
 at(c,650.5,33,729,28,.86,()=>{batt(c,626.5);c.fillStyle=GR;c.fillRect(659.5,22.5,15,21);c.fillStyle=MID;c.fillRect(662,25,10,14);c.fillRect(665,40.6,4,1.4);});
 at(c,700,33,771,28,.78,()=>{c.fillStyle=GR;poly(c,[[702,19.5],[689.5,36],[698.5,36],[697,47],[710.5,30.5],[701,30.5]],1);c.strokeStyle=MID;c.lineWidth=4;line(c,[687,24],[711,45]);c.strokeStyle=GR;c.lineWidth=2;line(c,[688.5,22.6],[711,44]);});
 at(c,741,33,808,28,.8,()=>{c.fillStyle=GR;c.fillRect(733.5,19.5,14,10.5);c.fillStyle=MID;dot(c,735.6,21.8,.8);c.strokeStyle=GR;c.lineWidth=2;line(c,[747.5,22.5],[749.6,22.5],[749.6,29],[741,32.5],[741,35]);c.fillStyle=GR;c.fillRect(739.6,34,4,11);c.lineWidth=1.2;line(c,[732.5,39.4],[734.5,39.4]);line(c,[735.8,39.4],[737.8,39.4]);line(c,[745,39.4],[749,39.4]);line(c,[747,37.4],[749.4,39.4],[747,41.4]);});
 at(c,897.8,34,865,28,.88,()=>{c.strokeStyle=O;c.lineWidth=2;line(c,[883.8,26.5],[883.8,44],[911.8,44],[911.8,26.5],[905,26.5],[902.4,23],[893.4,23],[890.8,26.5],[882.8,26.5]);for(const q of [0,Math.PI]){c.beginPath();c.arc(897.8,34.4,5,q+.35,q+2.5);c.stroke();c.save();c.translate(897.8,34.4);c.rotate(q+.25);c.fillStyle=O;poly(c,[[2.6,.8],[7.6,.8],[5.2,-2.8]],1);c.restore()}});
 at(c,35.8,157,68,128,.84,()=>{F(c,'AUTO',35.8,147,11,O,'center',27);c.fillStyle=O;c.fillRect(25.5,159.5,21.5,14);poly(c,[[31,160],[33,156.6],[39.6,156.6],[41.6,160]],1);c.fillStyle=BG;dot(c,36.2,165.6,5);c.fillStyle=O;dot(c,36.2,165.6,2.7);});
 c.strokeStyle=O;c.lineWidth=2;c.strokeRect(56.6,221.2,23,21);F(c,'4K',63.4,227,9);F(c,'60',73.4,236,9);
 at(c,36.5,403,68,334,.84,()=>{c.lineWidth=2;c.beginPath();c.arc(36,405,14,2.45,-1.95+Math.PI*2);c.stroke();c.beginPath();c.arc(36,405,14,-1.75,.7);c.stroke();c.fillStyle=O;for(const x of [31.6,40.2]){c.beginPath();c.ellipse(x,402.8,2,2.9,0,0,7);c.fill()}F(c,'ON',35.8,416,11);for(const [x,y,r] of [[26,395.4,4.6],[50,391,2.6]])poly(c,[[x,y-r],[x+r*.22,y-r*.22],[x+r,y],[x+r*.22,y+r*.22],[x,y+r],[x-r*.22,y+r*.22],[x-r,y],[x-r*.22,y-r*.22]],1);});
 c.fillStyle=O;for(const x of [58,68,78])c.fillRect(x-2.2,432.8,4.4,4.4);
 c.fillStyle='#8d8d8d';dot(c,865,232,34);
 at(c,900,421,866,347,.9,()=>{c.strokeStyle=O;c.lineWidth=2.1;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(894,435.6);c.quadraticCurveTo(888,432,886.4,424);c.lineTo(883.4,417.4);c.quadraticCurveTo(886,415,888.4,418);c.lineTo(890.6,422.4);c.lineTo(890.6,410.4);c.quadraticCurveTo(892,407.6,893.6,410.4);c.lineTo(894.4,419);c.moveTo(893.8,410);c.lineTo(895.4,407);c.quadraticCurveTo(897.6,404.6,899.2,407.6);c.lineTo(899.2,419);c.moveTo(899.4,409);c.quadraticCurveTo(902,406.6,903.4,410);c.lineTo(903.6,419.6);c.moveTo(903.8,413.4);c.quadraticCurveTo(907,411.4,908,415);c.lineTo(908.2,423);c.stroke();c.lineCap='butt';c.lineJoin='miter';c.fillStyle=MID;c.fillRect(894.5,424.6,21,12);F(c,'OFF',905,430.6,11,O,'center',20);});
 at(c,898,529.6,866.5,436,.86,()=>{c.strokeStyle=O;c.lineWidth=2;c.strokeRect(884,519.6,28,20);c.fillStyle=O;poly(c,[[894.6,524.6],[902.2,529.6],[894.6,534.6]],1);});
 /* zoom and shooting values */
 c.fillStyle=O;dot(c,438,400,4.6);dot(c,564,400,4.6);c.strokeStyle='#d0d0d0';c.lineWidth=1.4;c.setLineDash([5,2.6]);line(c,[444,400],[482,400]);line(c,[518,400],[558,400]);c.setLineDash([]);c.strokeStyle=O;c.lineWidth=2;c.beginPath();c.arc(500,400,17,0,7);c.stroke();F(c,'1.0x',500,401,12.5,O,'center',24);
 F(c,'1/100',420,433.4,14.5,GR,'left',38);c.fillStyle=GR;c.fillRect(481,425,21,16);F(c,'ISO',491.5,433.8,11.5,MID,'center',16);F(c,'80',507,433.4,14.5,GR,'left',17);c.fillStyle=GR;c.fillRect(549,425,16,16);c.strokeStyle=MID;c.lineWidth=1.2;line(c,[550,440],[564,426]);line(c,[551.5,429.6],[557,429.6]);line(c,[554.2,427],[554.2,432.2]);line(c,[558,437],[563,437]);F(c,'0',571,433.4,14.5,GR,'left');
 /* shooting modes, turned as in the picture; the list runs on past both ends */
 c.save();c.beginPath();c.rect(911,0,89,462);c.clip();for(const [t,y,l,col] of [['STORY',24,54,'#5a5a5a'],['PANO',92,42,'#b4b4b4'],['PHOTO',157,55,O],['VIDEO',230,44,O],['SLOWMOTION',313,104,O],['DYNA-ZOOM',428,100,'#5a5a5a']]){c.save();c.translate(936,y);c.rotate(-Math.PI/2);F(c,t,0,0,17,col,'center',l);c.restore()}c.restore();
 c.setTransform(1,0,0,1,0,0)};
/* touch areas in % of the view: id of the menu item, x, y, w, h */
const hot=[['v-home',45,6,46,46],['v-guides',122,6,52,46],['v-track',494,114,82,82],['v-gbat',654,6,48,46],['v-pbat',704,6,46,46],['v-flash',752,6,36,46],['v-gmode',790,6,36,46],['v-flip',838,6,54,46],['v-param',40,104,54,262],['v-set',42,412,52,46],['v-shutter',827,194,76,76],['v-gesture',838,318,54,56],['v-play',838,412,54,46],['v-zoom',428,376,146,42],['v-values',414,420,172,34],['v-modes',912,4,50,454]].map(([i,x,y,w,h])=>[i,x/10,y/4.62,w/10,h/4.62]);
return {led,bat,panel,view,hot}})();
