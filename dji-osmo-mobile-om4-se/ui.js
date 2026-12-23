/* Lights and DJI Mimo camera view of the DJI OM 4 SE.
 Lights: colors from the table on p. 7. The manual has no table for the battery lights, so they stay dark. View: redrawn from the picture on p. 11, 1000 x 563, texts and values as printed there. The landscape photo behind it is left out.
 s: sys (yellow, green, red, alt), pulse, t = blink clock */
const OM4_UI=(()=>{
const DIM='#2c2f31',COL={yellow:'#ffd21f',green:'#3bd16a',red:'#ff3b3b'};
const beat=s=>Math.floor((s.t||0)/2)%2==0;
const ledCol=s=>{const c=s.sys=='alt'?(beat(s)?COL.red:COL.green):COL[s.sys];return c&&(!s.pulse||beat(s))?c:DIM};
const led=(c,w,h,s={})=>{c.fillStyle=ledCol(s);c.fillRect(0,0,w,h)};
const bat=(c,w)=>{c.fillStyle=DIM;c.beginPath();c.arc(w/2,w/2,w/2,0,7);c.fill()};
/* the row of lights as on the handle */
const panel=(c,w,h,s={})=>{c.clearRect(0,0,w,h);const k=w/12;c.setTransform(k,0,0,k,0,0);c.lineWidth=.12;c.strokeStyle='#8a8f90';c.beginPath();c.moveTo(1.9,.9);c.arc(3.1,1.5,.6,-Math.PI/2,Math.PI/2);c.arc(1.9,1.5,.6,Math.PI/2,Math.PI*1.5);c.closePath();c.fillStyle=ledCol(s);c.fill();c.stroke();for(let i=0;i<3;i++){c.beginPath();c.arc(4.95+i*2.3,1.5,.42,0,7);c.fillStyle=DIM;c.fill();c.stroke()}c.setTransform(1,0,0,1,0,0)};
const O='#ffffff',el=(c,x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.stroke()};
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
/* ---- camera view ---- */
const F=(c,t,x,y,z,col=O,al='center',w)=>{c.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;w?c.fillText(t,x,y,w):c.fillText(t,x,y)};
const poly=(c,p,f)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();f?c.fill():c.stroke()},line=(c,...p)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()},dot=(c,x,y,r)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const GR='#a9a9a9',BG='#000000',MID='#262829';
const batt=(c,x)=>{c.fillStyle=GR;c.fillRect(x,28,2.5,10);c.fillRect(x+3,22.5,28.5,21);c.fillStyle=BG;c.fillRect(x+4.5,24,25.5,18);c.fillStyle=GR;c.fillRect(x+6,25.5,22.5,15)};
/* draws an icon that was measured around (cx, cy) at (x, y), k times as large */
const at=(c,cx,cy,x,y,k,f)=>{c.save();c.translate(x,y);c.scale(k,k);c.translate(-cx,-cy);f();c.restore()};
const view=(c,w,h)=>{c.setTransform(w/1000,0,0,h/563,0,0);c.fillStyle=MID;c.fillRect(0,0,1000,563);c.lineJoin='miter';c.lineCap='butt';c.strokeStyle=c.fillStyle=O;c.lineWidth=2.2;
 at(c,35.8,33.3,36,34,1.08,()=>{ line(c,[21,33],[35.8,20],[50.6,33]);line(c,[25.8,34],[25.8,46.6],[45.8,46.6],[45.8,34]);
});
 at(c,591,33,106,33.4,1.07,()=>{batt(c,568);c.fillStyle=GR;c.fillRect(601,22.5,13,10.5);c.strokeStyle=GR;c.lineWidth=2.6;line(c,[614,25],[614.6,25],[614.6,32.5],[606,37.5],[606,43.5]);c.lineWidth=4;line(c,[606,36.5],[606,43.5]);});
 at(c,650.5,33,166.4,33.4,1.07,()=>{batt(c,626.5);c.fillStyle=GR;c.fillRect(659.5,22.5,15,21);c.fillStyle=MID;c.fillRect(662,25,10,14);c.fillRect(665,40.6,4,1.4);});
 at(c,700,33,217.7,33.4,1.05,()=>{c.fillStyle=GR;poly(c,[[702,19.5],[689.5,36],[698.5,36],[697,47],[710.5,30.5],[701,30.5]],1);c.strokeStyle=MID;c.lineWidth=4;line(c,[687,24],[711,45]);c.strokeStyle=GR;c.lineWidth=2;line(c,[688.5,22.6],[711,44]);});
 at(c,741,33,261.8,33.4,1.05,()=>{c.fillStyle=GR;c.fillRect(733.5,19.5,14,10.5);c.fillStyle=MID;dot(c,735.6,21.8,.8);c.strokeStyle=GR;c.lineWidth=2;line(c,[747.5,22.5],[749.6,22.5],[749.6,29],[741,32.5],[741,35]);c.fillStyle=GR;c.fillRect(739.6,34,4,11);c.lineWidth=1.2;line(c,[732.5,39.4],[734.5,39.4]);line(c,[735.8,39.4],[737.8,39.4]);line(c,[745,39.4],[749,39.4]);line(c,[747,37.4],[749.4,39.4],[747,41.4]);});
 c.strokeStyle='#8b8b8b';c.lineWidth=1.4;c.strokeRect(792.6,14.4,38.4,38.4);F(c,'S',812,34.4,22,'#8b8b8b');
 at(c,897.8,34,897,34,1,()=>{c.strokeStyle=O;c.lineWidth=2;line(c,[883.8,26.5],[883.8,44],[911.8,44],[911.8,26.5],[905,26.5],[902.4,23],[893.4,23],[890.8,26.5],[882.8,26.5]);for(const q of [0,Math.PI]){c.beginPath();c.arc(897.8,34.4,5,q+.35,q+2.5);c.stroke();c.save();c.translate(897.8,34.4);c.rotate(q+.25);c.fillStyle=O;poly(c,[[2.6,.8],[7.6,.8],[5.2,-2.8]],1);c.restore()}});
 /* ActiveTrack select box, with the sun next to it */
 c.strokeStyle=GR;c.lineWidth=3;for(const [x,y,a,b] of [[441.5,223.5,1,1],[558.5,223.5,-1,1],[441.5,339.5,1,-1],[558.5,339.5,-1,-1]])line(c,[x,y+b*23],[x,y],[x+a*23,y]);c.lineWidth=1.1;c.strokeRect(454,235,92,92.5);for(const q of [[454,281,463,281],[546,281,537,281],[500,235,500,244],[500,327.5,500,318.5]])line(c,[q[0],q[1]],[q[2],q[3]]);c.lineWidth=2.4;line(c,[485,281],[515,281]);line(c,[500,266],[500,296]);
 c.fillStyle=c.strokeStyle='#8b8b8b';dot(c,591.4,281,7.3);c.lineWidth=1.2;for(let i=0;i<8;i++){const a=i*Math.PI/4,x=Math.cos(a),y=Math.sin(a);line(c,[591.4+x*14,281+y*14],[591.4+x*22.5,281+y*22.5])}
 at(c,35.8,157,36.3,157,1,()=>{F(c,'AUTO',35.8,147,11,O,'center',27);c.fillStyle=O;c.fillRect(25.5,159.5,21.5,14);poly(c,[[31,160],[33,156.6],[39.6,156.6],[41.6,160]],1);c.fillStyle=BG;dot(c,36.2,165.6,5);c.fillStyle=O;dot(c,36.2,165.6,2.7);});
 c.strokeStyle=O;c.lineWidth=2.2;c.beginPath();c.arc(36.3,285,13.4,0,7);c.stroke();line(c,[29,267.6],[43.4,267.6]);line(c,[45.6,275.6],[48.6,272.6]);line(c,[36.3,277.6],[36.3,285.6],[42,285.6]);
 at(c,36.5,403,36.8,403.4,1,()=>{c.lineWidth=2;c.beginPath();c.arc(36,405,14,2.45,-1.95+Math.PI*2);c.stroke();c.beginPath();c.arc(36,405,14,-1.75,.7);c.stroke();c.fillStyle=O;for(const x of [31.6,40.2]){c.beginPath();c.ellipse(x,402.8,2,2.9,0,0,7);c.fill()}c.fillStyle=MID;c.fillRect(33,409.6,21,12);F(c,'OFF',43.4,416,11,O,'center',19);c.fillStyle=O;for(const [x,y,r] of [[26,395.4,4.6],[31,389.6,2.2]])poly(c,[[x,y-r],[x+r*.22,y-r*.22],[x+r,y],[x+r*.22,y+r*.22],[x,y+r],[x-r*.22,y+r*.22],[x-r,y],[x-r*.22,y-r*.22]],1);});
 c.fillStyle=O;for(const x of [25,36.3,47.4])c.fillRect(x-2.4,526.6,4.8,4.8);
 dot(c,897.5,281,40.5);
 at(c,900,421,897.5,420.6,1,()=>{c.strokeStyle=O;c.lineWidth=2.1;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(894,435.6);c.quadraticCurveTo(888,432,886.4,424);c.lineTo(883.4,417.4);c.quadraticCurveTo(886,415,888.4,418);c.lineTo(890.6,422.4);c.lineTo(890.6,410.4);c.quadraticCurveTo(892,407.6,893.6,410.4);c.lineTo(894.4,419);c.moveTo(893.8,410);c.lineTo(895.4,407);c.quadraticCurveTo(897.6,404.6,899.2,407.6);c.lineTo(899.2,419);c.moveTo(899.4,409);c.quadraticCurveTo(902,406.6,903.4,410);c.lineTo(903.6,419.6);c.moveTo(903.8,413.4);c.quadraticCurveTo(907,411.4,908,415);c.lineTo(908.2,423);c.stroke();c.lineCap='butt';c.lineJoin='miter';c.fillStyle=MID;c.fillRect(894.5,424.6,21,12);F(c,'OFF',905,430.6,11,O,'center',20);});
 at(c,898,529.6,897.5,529.6,1,()=>{c.strokeStyle=O;c.lineWidth=2;c.strokeRect(884,519.6,28,20);c.fillStyle=O;poly(c,[[894.6,524.6],[902.2,529.6],[894.6,534.6]],1);});
 /* zoom and shooting values */
 c.fillStyle=O;dot(c,425,486,5.2);dot(c,577.6,486,5.2);c.strokeStyle='#b4b4b4';c.lineWidth=1.8;c.setLineDash([7,3.4]);line(c,[433,486],[478,486]);line(c,[522,486],[572,486]);c.setLineDash([]);c.strokeStyle=O;c.lineWidth=2.4;c.beginPath();c.arc(500,486,20.4,0,7);c.stroke();F(c,'1.0x',500,487,15.5,O,'center',29);
 F(c,'1/100',404.6,529.4,17.5,GR,'left',47);c.fillStyle=GR;c.fillRect(477.6,519,26.4,20);F(c,'ISO',490.8,529.8,14,MID,'center',20);F(c,'80',509.4,529.4,17.5,GR,'left',20);c.fillStyle=GR;c.fillRect(560,519,19.6,20);c.strokeStyle=MID;c.lineWidth=1.5;line(c,[561,538],[578.6,520]);line(c,[562,524],[569,524]);line(c,[565.5,520.6],[565.5,527.4]);line(c,[571,533.6],[577,533.6]);F(c,'0',587.6,529.4,17.5,GR,'left');
 /* shooting modes, turned as in the picture; the list runs on past the bottom */
 for(const [t,y,l,col] of [['STORY',121.5,53,'#6a6a6a'],['PANO',198,50,O],['PHOTO',277,62,'#b4b4b4'],['VIDEO',361.5,55,O],['SLOWMOTION',467,126,O],['DYNA-ZOOM',601.5,107,O]]){c.save();c.translate(972,y);c.rotate(-Math.PI/2);F(c,t,0,0,20,col,'center',l);c.restore()}
 c.setTransform(1,0,0,1,0,0)};
/* touch areas in % of the view: id of the menu item, x, y, w, h */
const hot=[['v-home',12,8,48,52],['v-gbat',78,8,56,52],['v-pbat',138,8,56,52],['v-flash',197,8,41,52],['v-gmode',241,8,42,52],['v-story',786,8,51,52],['v-flip',871,8,53,52],['v-track',438,220,124,122],['v-param',10,134,54,300],['v-set',10,506,54,46],['v-shutter',855,238,86,86],['v-gesture',870,392,56,56],['v-play',870,506,56,46],['v-zoom',414,462,172,48],['v-values',398,513,206,34],['v-modes',948,88,50,470]].map(([i,x,y,w,h])=>[i,x/10,y/5.63,w/10,h/5.63]);
return {led,bat,panel,view,hot}})();
