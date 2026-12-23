/* Status panel and DJI Mimo camera view of the Osmo Mobile SE.
 Panel: symbols from p. 6 and 7 of the manual, their places from DJI's product photo. Board: 13.6 x 7 mm, the left part of the black panel.
 View: redrawn from the picture on p. 12, 1000 x 561, texts and values as printed there. The view shows no camera picture, just as in the manual.
 s: on, sys (yellow, green, red, off), pulse (sys pulses), fw (run), align (bad), bat (low, red, yellow, green), mode (follow, tilt, fpv, spin), t = blink clock */
const OM_UI=se=>{
const O='#ffffff',G='#3bd16a',Y='#ffd21f',R='#ff3b3b',DIM='#2c2f31';
const el=(c,x,y,a,b,r=0)=>{c.beginPath();c.ellipse(x,y,a,b,r,0,7);c.stroke()};
const rr=(c,x,y,w,h,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+w,y,x+w,y+h,r);c.arcTo(x+w,y+h,x,y+h,r);c.arcTo(x,y+h,x,y,r);c.arcTo(x,y,x+w,y,r);c.closePath()};
const MODE={follow(c){c.lineWidth=.26;el(c,0,0,1.25,.68);el(c,0,0,.68,1.25)},tilt(c){c.lineWidth=.26;el(c,0,0,1.25,.68)},
 fpv(c){c.lineWidth=.24;el(c,0,0,1.25,1.25);el(c,0,0,1.25,.72,.785);el(c,0,0,1.25,.72,-.785)},
 spin(c){c.lineWidth=.26;for(const q of [0,Math.PI]){c.beginPath();c.arc(0,0,1.15,q-.35,q+1.95);c.stroke();c.save();c.rotate(q-.4);c.beginPath();c.moveTo(.75,.1);c.lineTo(1.6,.1);c.lineTo(1.17,-.6);c.closePath();c.fill();c.restore()}}};
const panel=(c,w,h,s={})=>{const k=w/13.6,b=Math.floor((s.t||0)*(s.fast?4:1.4))%2==0;c.setTransform(1,0,0,1,0,0);c.fillStyle='#0b0c0d';c.fillRect(0,0,w,h);c.setTransform(k,0,0,k,0,0);
 const sys=s.sys=='alt'?(b?R:G):{yellow:Y,green:G,red:R}[s.sys],lit=sys&&(!s.pulse||b);
 c.fillStyle=lit?sys:DIM;rr(c,1.6,1.85,1.95,1.05,.5);c.fill();
 const lv=s.bat=='low'?(b?R:DIM):{red:R,yellow:Y,green:G}[s.bat]||DIM;c.strokeStyle=c.fillStyle=lv;c.lineWidth=.2;rr(c,1.35,4.25,2.45,1.35,.25);c.stroke();c.fillRect(1.02,4.65,.2,.55);for(let i=0;i<3;i++)c.fillRect(1.65+i*.66,4.62,.5,.6);
 if(s.on&&s.mode){c.save();c.translate(6.75,3.5);c.strokeStyle=c.fillStyle=O;MODE[s.mode](c);c.restore()}
 c.setTransform(1,0,0,1,0,0)};
/* ---- camera view ---- */
const F=(c,t,x,y,z,col=O,al='center',w)=>{c.font=`600 ${z}px "Barlow Semi Condensed",Arial,sans-serif`;c.textAlign=al;c.textBaseline='middle';c.fillStyle=col;w?c.fillText(t,x,y,w):c.fillText(t,x,y)};
const poly=(c,p,f)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.closePath();f?c.fill():c.stroke()},line=(c,...p)=>{c.beginPath();p.forEach(([x,y],i)=>i?c.lineTo(x,y):c.moveTo(x,y));c.stroke()},dot=(c,x,y,r)=>{c.beginPath();c.arc(x,y,r,0,7);c.fill()};
const D=se?84.5:0,GR='#8d8d8d',BG='#0f0f0f',MODES=[['STORY',37,52,'#272727'],['PANO',117,43,'#a2a2a2'],['PHOTO',198,55,O],['VIDEO',281,47,'#b4b4b4'],['SLOWMOTION',391,109,O],['DYNAZOOM',521,87,'#4a4a4a']];
const batt=(c,x)=>{c.fillStyle=GR;c.fillRect(x,28,2.5,10);c.fillRect(x+3,22.5,28.5,21);c.fillStyle=BG;c.fillRect(x+4.5,24,25.5,18);c.fillStyle=GR;c.fillRect(x+6,25.5,22.5,15)};
const view=(c,w,h)=>{c.setTransform(w/1000,0,0,h/561,0,0);c.fillStyle=BG;c.fillRect(0,0,1000,561);c.lineJoin='miter';c.lineCap='butt';c.strokeStyle=c.fillStyle=O;c.lineWidth=2.4;
 /* 1 home, 2 ShotGuides */
 line(c,[21,33],[35.8,20],[50.6,33]);line(c,[25.8,34],[25.8,46.6],[45.8,46.6],[45.8,34]);
 rr(c,114.5,19.5,36,27,2);c.fill();c.fillStyle=BG;for(let i=0;i<4;i++)poly(c,[[121+i*7.6,19],[124.6+i*7.6,19],[128+i*7.6,23],[124.6+i*7.6,26.5],[121+i*7.6,26.5],[124.4+i*7.6,23]],1);dot(c,118.5,22.8,1.5);{const p=[];for(let i=0;i<10;i++){const a=-Math.PI/2+i*Math.PI/5,r=i%2?2.9:7.2;p.push([132.5+Math.cos(a)*r,36.4+Math.sin(a)*r])}poly(c,p,1)}
 /* 3 ActiveTrack box */
 c.strokeStyle=GR;c.lineWidth=1.7;line(c,[456.5,236],[456.5,222],[471,222]);line(c,[456.5,282.5],[456.5,297],[471,297]);line(c,[517,297],[531.7,297],[531.7,282.5]);c.fillStyle=O;dot(c,529.6,225.4,12.7);c.strokeStyle=BG;c.lineWidth=2.6;line(c,[523,218.8],[536.2,232]);line(c,[536.2,218.8],[523,232]);
 /* 4 gimbal battery, 5 phone battery, 6 flash, 7 gimbal mode */
 c.save();c.translate(D,0);batt(c,568);c.fillStyle=GR;c.fillRect(601,22.5,13,10.5);c.strokeStyle=GR;c.lineWidth=2.6;line(c,[614,25],[614.6,25],[614.6,32.5],[606,37.5],[606,43.5]);c.lineWidth=4;line(c,[606,36.5],[606,43.5]);
 batt(c,626.5);c.fillStyle=GR;c.fillRect(659.5,22.5,15,21);c.fillStyle=BG;c.fillRect(662,25,10,14);c.fillRect(665,40.6,4,1.4);
 c.fillStyle=GR;poly(c,[[702,19.5],[689.5,36],[698.5,36],[697,47],[710.5,30.5],[701,30.5]],1);c.strokeStyle=BG;c.lineWidth=4;line(c,[687,24],[711,45]);c.strokeStyle=GR;c.lineWidth=2;line(c,[688.5,22.6],[711,44]);
 c.fillStyle=GR;c.fillRect(733.5,19.5,14,10.5);c.fillStyle=BG;dot(c,735.6,21.8,.8);c.strokeStyle=GR;c.lineWidth=2;line(c,[747.5,22.5],[749.6,22.5],[749.6,29],[741,32.5],[741,35]);c.fillStyle=GR;c.fillRect(739.6,34,4,11);c.lineWidth=1.2;line(c,[732.5,39.4],[734.5,39.4]);line(c,[735.8,39.4],[737.8,39.4]);line(c,[745,39.4],[749,39.4]);line(c,[747,37.4],[749.4,39.4],[747,41.4]);c.restore();
 /* 8 side wheel: focus or zoom */
 if(!se){c.strokeStyle=c.fillStyle=O;c.lineWidth=2.2;el(c,776,33,4.6,9);c.beginPath();c.ellipse(785,33,8.8,10.2,0,-Math.PI/2,Math.PI/2);c.ellipse(781,33,6.4,10.2,0,Math.PI/2,-Math.PI/2,true);c.fill();F(c,'MF',812.5,34,29,O,'center',31)}
 /* 9 front/rear camera */
 c.strokeStyle=O;c.lineWidth=2;line(c,[883.8,26.5],[883.8,44],[911.8,44],[911.8,26.5],[905,26.5],[902.4,23],[893.4,23],[890.8,26.5],[882.8,26.5]);for(const q of [0,Math.PI]){c.beginPath();c.arc(897.8,34.4,5,q+.35,q+2.5);c.stroke();c.save();c.translate(897.8,34.4);c.rotate(q+.25);c.fillStyle=O;poly(c,[[2.6,.8],[7.6,.8],[5.2,-2.8]],1);c.restore()}
 /* 18 shooting parameter settings */
 F(c,'AUTO',35.8,147,11,O,'center',27);c.fillStyle=O;c.fillRect(25.5,159.5,21.5,14);poly(c,[[31,160],[33,156.6],[39.6,156.6],[41.6,160]],1);c.fillStyle=BG;dot(c,36.2,165.6,5);c.fillStyle=O;dot(c,36.2,165.6,2.7);
 c.strokeStyle=O;c.lineWidth=1.8;c.strokeRect(22.3,270.3,27,22);F(c,'4K',29.8,277,11);F(c,'30',42,286.4,11);
 c.lineWidth=2;c.beginPath();c.arc(36,405,14,2.45,-1.95+Math.PI*2);c.stroke();c.beginPath();c.arc(36,405,14,-1.75,.7);c.stroke();c.fillStyle=O;for(const x of [31.6,40.2]){c.beginPath();c.ellipse(x,402.8,2,2.9,0,0,7);c.fill()}F(c,'ON',35.8,416,11);for(const [x,y,r] of [[26,395.4,4.6],[50,391,2.6]])poly(c,[[x,y-r],[x+r*.22,y-r*.22],[x+r,y],[x+r*.22,y+r*.22],[x,y+r],[x-r*.22,y+r*.22],[x-r,y],[x-r*.22,y-r*.22]],1);
 /* 17 settings */
 for(const x of [22,33.4,44.8])c.fillRect(x,527,4.8,4.8);
 /* 14 focus distance */
 if(!se){c.fillStyle=O;poly(c,[[785,169.5],[792.2,157],[799.4,169.5]],1);poly(c,[[800,160.6],[801.6,160.6],[807,169.5],[803.8,169.5]],1);c.fillStyle='#777';for(let i=0;i<33;i++)c.fillRect(793,184.6+i*6,6,1.3);c.fillStyle=O;dot(c,795.8,270,6);c.beginPath();c.ellipse(795.8,395,3.6,6.4,0,0,7);c.fill();for(const s of [-1,1]){c.beginPath();c.moveTo(795.8,401.6);c.quadraticCurveTo(795.8+s*8.6,401.6,795.8+s*7.6,392);c.quadraticCurveTo(795.8+s*4,392.6,795.8,401.6);c.fill();c.beginPath();c.moveTo(795.8,409.6);c.quadraticCurveTo(795.8+s*9,410,795.8+s*9,402.6);c.quadraticCurveTo(795.8+s*2,402,795.8,409.6);c.fill()}}
 /* 11 shutter */
 c.fillStyle='#575757';dot(c,898,282,40.4);
 /* 12 gesture control */
 c.strokeStyle=O;c.lineWidth=2.1;c.lineCap=c.lineJoin='round';c.beginPath();c.moveTo(894,435.6);c.quadraticCurveTo(888,432,886.4,424);c.lineTo(883.4,417.4);c.quadraticCurveTo(886,415,888.4,418);c.lineTo(890.6,422.4);c.lineTo(890.6,410.4);c.quadraticCurveTo(892,407.6,893.6,410.4);c.lineTo(894.4,419);c.moveTo(893.8,410);c.lineTo(895.4,407);c.quadraticCurveTo(897.6,404.6,899.2,407.6);c.lineTo(899.2,419);c.moveTo(899.4,409);c.quadraticCurveTo(902,406.6,903.4,410);c.lineTo(903.6,419.6);c.moveTo(903.8,413.4);c.quadraticCurveTo(907,411.4,908,415);c.lineTo(908.2,423);c.stroke();c.lineCap='butt';c.lineJoin='miter';c.fillStyle=BG;c.fillRect(894.5,424.6,21,12);F(c,'OFF',905,430.6,11,O,'center',20);
 /* 13 playback */
 c.strokeStyle=O;c.lineWidth=2;c.strokeRect(884,519.6,28,20);c.fillStyle=O;poly(c,[[894.6,524.6],[902.2,529.6],[894.6,534.6]],1);
 /* 15 zoom */
 c.fillStyle=O;dot(c,423.4,488.2,5.4);dot(c,576.4,488.2,5.4);c.strokeStyle='#8a8a8a';c.lineWidth=1.7;c.setLineDash([6.2,3]);line(c,[431,488],[476,488]);line(c,[520,488],[570,488]);c.setLineDash([]);c.strokeStyle=O;c.lineWidth=2;c.beginPath();c.arc(497.6,487.6,20.8,0,7);c.stroke();F(c,'1.0x',497.6,489,15,O,'center',28);
 /* 16 shooting parameters */
 F(c,'1/100',401,534.4,17,GR,'left',41);c.fillStyle=GR;c.fillRect(473.6,524.4,26.6,19.4);F(c,'ISO',486.6,535,14,BG,'center',19);F(c,'1200',506,534.4,17,GR,'left',35);c.fillStyle=GR;c.fillRect(561.4,524.4,19.4,19.4);c.strokeStyle=BG;c.lineWidth=1.3;line(c,[562.4,542.8],[579.8,525.4]);line(c,[564.4,530],[571,530]);line(c,[567.7,526.7],[567.7,533.3]);line(c,[572,539],[578.4,539]);F(c,'+3',589,534.4,17,GR,'left',17);
 /* 10 shooting modes, turned as in the picture */
 for(const [t,y,l,col] of MODES){c.save();c.translate(972.8,y);c.rotate(-Math.PI/2);F(c,t,0,0,18,col,'center',l);c.restore()}
 c.setTransform(1,0,0,1,0,0)};
const H=a=>a.map(([i,x,y,w,h])=>[i,x/10,y/5.61,w/10,h/5.61]);
/* touch areas in % of the view: id of the menu item, x, y, w, h */
const hot=H([['v-home',10,8,62,56],['v-guides',100,8,66,56],['v-track',445,205,105,105],['v-gbat',560+D,8,58,56],['v-pbat',622+D,8,58,56],['v-flash',683+D,8,36,56],['v-gmode',722+D,8,38,56],...(se?[]:[['v-wheel',764,8,72,56],['v-focus',770,145,52,285]]),['v-flip',868,8,58,56],['v-param',8,132,58,302],['v-set',8,508,58,46],['v-shutter',854,238,88,88],['v-gesture',870,392,56,56],['v-play',870,508,56,46],['v-zoom',410,464,176,44],['v-values',394,514,220,42],['v-modes',944,6,54,550]]);
return {panel,view,hot}};
const OMSE_UI=OM_UI(true);
