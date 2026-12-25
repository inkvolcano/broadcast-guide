/* Display and menu of the EM 100 G4. The display is drawn on a 732 x 268 raster, measured on the pictures on p. 57-82 of the manual. */
const OW1=732,OH1=268;
const E1AF=Array.from({length:15},(_,i)=>{const q=i*3-24,a=Math.abs(q);return (q>0?'+':q<0?'-':'')+(a<10&&q?' ':'')+a+' dB'});
const E1TREE=[
 {n:'Squelch',k:'sq',vals:['Low','Middle','High'],p:[63,64,65],what:'The radio level below which the receiver goes silent, so that you do not hear noise.',use:'The home screen shows it with dots next to the RF bar.',opts:'Low is 5 dBµV, Middle is 15 dBµV, High is 25 dBµV.',warn:'turn the audio output to its minimum before you change it, and never change it during a live transmission. A very low value can give very loud noise.'},
 {n:'Easy Setup',p:[66,67,68,69],what:'Finds free frequencies.',use:'Switch off all transmitters first. Otherwise the scan counts their frequencies as taken.',first:2,sub:[
  {n:'Reset List',none:1,p:69,what:'Deletes the list of free frequencies.'},
  {n:'Current List',flow:1,bank:'3',chan:'1',f:'746.450',free:12,p:68,what:'Shows the free frequencies of the last scan.'},
  {n:'Scan New List',flow:1,scan:1,range:'734 . . . 776 MHz',bank:'3',chan:'1',f:'746.450',free:12,p:[66,67],what:'Scans the frequency range of the receiver and counts the free frequencies in each bank.',use:'Choose a bank, then a free frequency. Press SET to save it, or SYNC to send it to the transmitter at once. With Squelch on Low you find the most frequencies, with High the safest ones.'},{n:'Exit',exit:1}]},
 {n:'Frequency Preset',preset:1,p:72,what:'Sets the receiving frequency by its bank and channel.',use:'Synchronize the transmitter afterwards.',opts:'Banks 1 to 20 are made by Sennheiser and free of intermodulation. Bank U is your own. Up to 12 channels each.'},
 {n:'Name',k:'name',text:1,max:8,p:73,what:'A name for the radio link, such as the name of the speaker.',opts:'This copy takes 8 characters, the number that the manual gives for the transmitters.'},
 {n:'AF Out',k:'af',vals:E1AF,u:'dB',p:74,what:'The level at the audio outputs of the receiver.',opts:'-24 to +18 dB, in steps of 3 dB.'},
 {n:'Equalizer',k:'eq',vals:['Flat','Low Cut','Low Cut / High Boost','High Boost'],wrap:1,p:[75,463],what:'Changes the sound: less bass, more treble, or both.',opts:'Flat, Low Cut (-3 dB at 180 Hz), Low Cut / High Boost (also +6 dB at 10 kHz) or High Boost.'},
 {n:'Auto Lock',k:'lock',vals:'onoff',wrap:1,p:[54,76],what:'Locks the keys by itself, about 10 seconds after you go back to the home screen.'},
 {n:'Advanced',t:'Advanced Menu',p:77,what:'More settings.',sub:[
  {n:'Tune',tune:1,store:'Frequency Preset',lo:823,hi:865,p:[77,78],what:'Sets your own frequency for bank U.',use:'Hold SET on this item to choose the channel first.',opts:'Up to 12 frequencies.'},
  {n:'Guitar Tuner',k:'gt',vals:['Inactive','Active','Audio Mute'],wrap:1,ref:1,p:[61,79],what:'Adds a guitar tuner as a third home screen.',opts:'Inactive, Active, or Audio Mute: the sound is muted while the tuner is on the display.',use:'Only for the SK 100 G4 bodypack transmitter. You can also set the reference, 440 Hz here.'},
  {n:'Pilot Tone',k:'pt',vals:'onoff',wrap:1,p:80,what:'Lets the receiver check the pilot tone, a tone from the transmitter that you cannot hear. It helps the squelch to keep out other signals.',use:'Sennheiser advises to leave it on.'},
  {n:'LCD Contrast',k:'lc',vals:['7','8','9','10'],left:1,end:'The manual does not give the range. It shows 7 and 10.',p:81,what:'The contrast of the display.'},
  {n:'Reset',k:'reset',vals:['No','Yes'],wrap:1,hide:1,p:82,what:'Puts the receiver back to its factory settings.'},
  {n:'Software Revision',none:1,p:83,what:'Shows the software version of the receiver.'},{n:'Exit',exit:1}]},
 {n:'Exit',exit:1}];
const E1V={sq:'Low',b:'1',c:1,name:'ew100 G4',af:'+12 dB',eq:'Flat',lock:'Inactive',tb:'U',tc:1,tf:'863.100',gt:'Inactive',pt:'Active',lc:'7',reset:'No',f:{'1.1':'548.100','2.2':'823.500','U.1':'863.100','3.1':'746.450'}};
const EM1=()=>{const H=[{n:'Home screen: receiver',x:'Shows the levels, the frequency and the state of the link.',p:[57,58],more:['RF: radio level of antenna I and II, with the squelch level. AF: audio level','P: pilot tone is on. MUTE: receiver or transmitter is muted','Battery: the battery of the transmitter']},
  {n:'Home screen: soundcheck',x:'Shows the lowest and highest radio level and the highest audio level, while you walk around with the transmitter.',p:[59,60],more:['RF Min must stay well above the squelch level for one of the antennas','RF Max should reach 40 dBµV on both antennas','AF Max should be as high as possible without a full bar']},
  {n:'Home screen: guitar tuner',x:'Shows the note that you play on a guitar with an SK 100 G4.',p:[61,79],more:['The picture in the manual shows the note B']}];
 let D;D=G4({btn:1,tree:E1TREE,v:E1V,banks:[...Array.from({length:20},(_,i)=>''+(i+1)),'U'],chans:12,uBanks:1,uChans:12,sync:1,draw:(g,z,s)=>oled1(g,z,s),
 keys:{set:'SET',set1:'Press SET',esc:'ESC',chg:'Press UP or DOWN',turn:'Press UP or DOWN',press:'press SET'},pMenu:62,pRx:53,pLock:54,pSync:[440,441],pOff:52,offText:'Press STANDBY to switch the receiver on.',syncText:'SYNC appears and the light turns blue. Hold the infrared window of the transmitter in front of the light. Press ESC to stop.',resetNote:'The manual does not list the factory settings, so this copy goes back to the values it started with.',
 led:(D,s)=>({ir:s.on&&s.st=='sync'?'blue':''}),get homes(){return D&&D.values().gt!='Inactive'?H:H.slice(0,2)}});return D};
function oled1(g,z,s={},sy){g.save();g.scale(z,sy||z);const W='#dff3fb',B='#0c0d0d';g.fillStyle=B;g.fillRect(0,0,OW1,OH1);if(s.on===false){g.restore();return}
 const v=s.v||E1V,S=s.s||{k:'home',h:0},F='Barlow Semi Condensed,Barlow,Arial,sans-serif',home=S.k=='home',sc=home&&S.h==1;
 const T=(t,x,y,q=56,al='left',w=500,c=W)=>{g.fillStyle=c;g.font=w+' '+q+'px '+F;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y+q*.05);return g.measureText(t).width},R=(x,y,w,h,c=W)=>{g.fillStyle=c;g.fillRect(x,y,w,h)};
 /* level bars */
 const o=sc?42:0,b=sc?38:0,y=sc?-3:0,mut=S.mute||s.mute;if(!sc)R(26,27,33,38);T('I',42+o,45+y,40,'center',700,sc?W:B);T('II',77+o,45+y,40,'center',700);
 T('40',57+o,87,40,'center',700);R(16+o,108,81,134);for(const [t,q] of [['25',133],['10',177],['RF',229]])T(t,57+o,q,40,'center',700,B);
 T('PEAK',152+o*2-4*(sc?1:0),45+y,32,'center',700);[['0',87],['-10',121],['-20',154],['-30',187]].forEach(([t,q])=>T(t,176+o*1.85,q,37,'right',700));R(110+o*1.85,206,77,36);T('AF',149+o*1.85,226,38,'center',700,B);
 {const top={Low:190,Middle:155,High:112}[v.sq]||190;g.fillStyle=B;for(let q=top;q<242;q+=6){g.fillRect(27+o,q,2.4,3);g.fillRect(85+o,q,2.4,3)}}
 const batt=x=>{R(x,187,119,56);R(x+119,203,9,25);g.strokeStyle=B;g.lineWidth=2.4;g.strokeRect(x+6,193,107,43);for(const j of [1,2]){g.beginPath();g.moveTo(x+6+107*j/3,193);g.lineTo(x+6+107*j/3,236);g.stroke()}},mute=(x,q=187,w=140)=>{R(x,q,w,56);T('MUTE',x+w/2,q+29,60,'center',700,B)};
 const f=s.fr||'548.100';
 if(home&&S.h==0){T(v.b+'. '+v.c,242,54,60);T(v.name,696,54,60,'right');g.font='700 106px '+F;const w=g.measureText(f).width;g.save();g.translate(242,130);g.scale(364/w,1);T(f,0,0,106,'left',700);g.restore();T('MHz',610,148,58);
  if(v.pt=='Active'){R(206,187,32,56);T('P',222,216,60,'center',700,B)}if(mut)mute(336);batt(490);if(s.lock){const x=670,q=205;g.fillStyle=W;g.beginPath();g.moveTo(x-28,q);g.lineTo(x+28,q);g.lineTo(x+28,q+18);g.lineTo(x+14,q+33);g.lineTo(x-14,q+33);g.lineTo(x-28,q+18);g.fill();g.strokeStyle=W;g.lineWidth=5;g.beginPath();g.moveTo(x-19,q);g.lineTo(x-19,q-12);g.lineTo(x-9,q-20);g.lineTo(x+9,q-20);g.lineTo(x+19,q-12);g.lineTo(x+19,q);g.stroke();R(x-8,q+7,16,5,B);R(x-2.5,q+7,5,18,B)}g.restore();return}
 if(sc){for(const [x,q] of [[21,82],[143,96],[280,93],[21,199],[143,208]])R(x,q,32,8);T('Soundcheck',720,50,74,'right');T(f+'MHz',722,148,74,'right');if(v.pt=='Active')T('P',349,216,60,'center',700);if(mut)mute(390,188,139);batt(554);g.restore();return}
 R(101,28,1.6,214);R(197,28,1.6,214);
 if(home){const X=q=>(q+25)*.743,Y=q=>(q-51)*.743,r=(a,b,c,d,k)=>R(X(a),Y(b),(c-a)*.743,(d-b)*.743,k);r(277,124,467,204);r(465,118,487,206);r(485,110,635,212);r(630,118,655,206);r(650,126,660,196);r(655,138,667,184);
  for(const x of [510,557,603]){r(x-10,91,x+10,105);r(x-4,104,x+4,111);r(x-10,218,x+10,232);r(x-4,211,x+4,219)}for(const q of [135,148,161,174,187])r(281,q-1.4,453,q+1.4,B);[[453,155,613],[453,169,613],[460,142,567],[460,182,567],[467,129,520],[467,195,520]].forEach(([a,q,c])=>r(a,q-1.4,c,q+1.4,B));for(const [x,a,c] of [[557,111,135],[603,111,149],[557,188,211],[603,176,211]])r(x-1,a,x+1,c,B);
  if(mut||v.gt=='Audio Mute')mute(X(697),Y(92),139);T('440 Hz',X(800),Y(199),70,'center');r(286,318,891,320.5);for(const x of [315,349,448,481,515,682,715,748,782,881])r(x-1,309,x+1,319);r(352,281,438,356);T('A#',X(395),Y(321),56,'center',600,B);r(532,262,631,375);r(539,281,571,315,B);r(539,322,571,355,B);r(532,302,541,342);T('B',X(596),Y(320),60,'center',600,B);r(631,282,658,356);r(792,281,879,356);T('C',X(818),Y(321),58,'center',600,B);g.restore();return}
 if(S.k=='sync'){g.strokeStyle=W;g.lineWidth=3.5;g.beginPath();g.arc(309,136,24,0,7);g.stroke();g.fillStyle=W;g.beginPath();g.arc(309,136,8,0,7);g.fill();T('SYNC',352,136,100,'left',700);g.restore();return}
 if(['rx','lk1','lk2'].includes(S.k)){const t={rx:['RX Mute',S.mute?'Off?':'On?'],lk1:['Locked'],lk2:['Unlock?']}[S.k];R(270,50,370,168);t.forEach((q,j)=>T(q,455,t.length>1?100+j*66:134,64,'center',500,B));g.restore();return}
 if(S.k=='stored'){T('Stored',442,134,116,'center');g.restore();return}
 if(S.t){T(S.t,207,54,56);R(199,85,529,1.8)}
 const eq=(q,x,y,c)=>{T('EQ',x,y,54,'left',500,c);g.strokeStyle=c;g.lineWidth=4;g.beginPath();const a=q.startsWith('Low')?9:0,b=q.includes('High')?-9:0;g.moveTo(x+88,y+a);g.lineTo(x+114,y);g.lineTo(x+252,y);g.lineTo(x+284,y+b);g.stroke()};
 if(S.k=='menu'){g.font='500 56px '+F;const bk=S.b.startsWith('Bank'),nw=S.t=='Easy Setup'&&!bk;R(202,101,nw?g.measureText(S.b).width+22:bk?528:474,66);if(bk){T('Bank:',212,131,56,'left',500,B);T(S.b.replace(/\D/g,''),560,131,56,'center',500,B)}else T(S.b,210,131,56,'left',500,B);
  if(S.q!=null)eq(S.q,388,214,W);else if(S.v)T(S.v,bk?666:/dB$/.test(S.v)?691:717,214,56,'right')}
 if(S.k=='scan'){T(S.r,208,130,56);T('| . . . . . . . . . |',440,214,56,'center')}
 const seg=(L,x,y,al)=>{g.font='500 56px '+F;const w=L.reduce((a,[t])=>a+g.measureText(t).width,0);if(al)x-=w;for(const [t,hi] of L){g.font='500 56px '+F;const q=g.measureText(t).width;if(hi)R(x-5,y-29,q+10,64);T(t,x,y,56,'left',500,hi?B:W);x+=q}};
 if(S.k=='edit'){if(S.q!=null){R(268,102,324,66);eq(S.q,286,131,B)}else if(S.n)seg(S.a,210,130);else if(S.l||S.f||S.a.length>1)seg(S.a,S.l||S.f?250:330,130);else{const t=S.a[0][0];g.font='500 56px '+F;const w=g.measureText(t).width;/^\d+$/.test(t)?(R(236,102,w+34,64),T(t,253,130,56,'left',500,B)):(R(382-Math.max(w+34,284)/2,102,Math.max(w+34,284),64),T(t,382,130,56,'center',500,B))}
  if(S.t=='Guitar Tuner')T('Reference  440Hz',215,214,56);if(S.b&&S.b.length)seg(S.b,S.f?690:718,214,1)}
 g.restore()}
const em1Menus=()=>({title:'Working menu',intro:'The display and keys of the receiver. The screens and values are those on the pictures in the manual.',frame:'menu.html',tabs:g4Tabs(E1TREE,62)});
