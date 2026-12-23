/* The touch screen of the MAX. Only screens that the manual pictures are drawn, measured from those figures.
   The recording state is as on GoPro's product photo. Every other screen shows a plain text notice. */
const SCR=(()=>{const {BL,I,rr,txt,wrap,ic,round,scene,batt,knob,dot,brk,notice}=UI,R=.071,XS=[.122,.375,.625,.878];
Object.assign(I,{
 hero(g,s){rr(g,-s*.5,-s*.32,s,s*.64,s*.07);g.fill();g.save();g.fillStyle='#17191b';g.fillRect(-s*.32,-s*.13,s*.24,s*.26);g.beginPath();g.arc(s*.24,-s*.02,s*.14,0,7);g.fill();g.restore()},
 w(g,s,v){g.beginPath();g.arc(0,0,s*.48,0,7);g.fill();txt(g,'W',0,s*.04,s*.56,{b:1,c:v||'#17191b'})},
 mic(g,s){rr(g,-s*.15,-s*.46,s*.3,s*.56,s*.15);g.fill();g.lineWidth=s*.09;g.beginPath();g.arc(0,-s*.06,s*.29,0,Math.PI);g.stroke();g.fillRect(-s*.045,s*.2,s*.09,s*.2);g.fillRect(-s*.18,s*.38,s*.36,s*.08)},
 pencil(g,s){g.save();g.rotate(Math.PI/4);g.fillRect(-s*.14,-s*.5,s*.28,s*.14);g.fillRect(-s*.14,-s*.31,s*.28,s*.5);g.beginPath();g.moveTo(-s*.14,s*.24);g.lineTo(s*.14,s*.24);g.lineTo(0,s*.52);g.fill();g.restore()},
 pano(g,s){g.beginPath();g.moveTo(-s*.5,s*.3);g.lineTo(-s*.42,-s*.18);g.quadraticCurveTo(0,-s*.46,s*.42,-s*.18);g.lineTo(s*.5,s*.3);g.quadraticCurveTo(0,0,-s*.5,s*.3);g.fill()},
 warp(g,s){g.beginPath();g.moveTo(s*.46,-s*.46);g.quadraticCurveTo(-s*.02,-s*.42,-s*.2,s*.04);g.lineTo(-s*.02,s*.22);g.quadraticCurveTo(s*.42,s*.02,s*.46,-s*.46);g.fill();for(const [x,y] of [[-.36,.36],[-.3,-.06],[.08,.34]]){g.beginPath();g.arc(x*s,y*s,s*.09,0,7);g.fill()}},
 lapsev(g,s){g.save();g.translate(-s*.24,-s*.26);I.lapse(g,s*.5);g.restore();g.save();g.translate(s*.12,s*.14);I.video(g,s*.74);g.restore()},
 clips(g,s){g.lineWidth=s*.11;g.setLineDash([s*.14,s*.09]);g.strokeRect(-s*.36,-s*.3,s*.72,s*.6);g.setLineDash([]);g.beginPath();g.moveTo(-s*.22,-s*.5);g.lineTo(s*.06,-s*.3);g.lineTo(-s*.22,-s*.1);g.fill()},
 undo(g,s){g.lineWidth=s*.12;g.beginPath();g.arc(0,s*.04,s*.36,-Math.PI*.25,Math.PI*1.35);g.stroke();g.beginPath();g.moveTo(-s*.02,-s*.5);g.lineTo(-s*.02,-s*.06);g.lineTo(-s*.36,-s*.36);g.fill()},
 table(g,s){g.lineWidth=s*.09;g.strokeRect(-s*.44,-s*.36,s*.88,s*.72);for(const x of [-.15,.15]){g.beginPath();g.moveTo(x*s,-s*.36);g.lineTo(x*s,s*.36);g.stroke()}for(const y of [-.12,.12]){g.beginPath();g.moveTo(-s*.44,y*s);g.lineTo(s*.44,y*s);g.stroke()}},
 face(g,s,on){g.beginPath();g.arc(-s*.12,-s*.08,s*.32,0,7);g.fill();g.fillRect(-s*.34,s*.02,s*.3,s*.42);g.lineWidth=s*.08;if(on)for(const r of [.16,.3]){g.beginPath();g.arc(s*.18,s*.12,s*r,-.8,.8);g.stroke()}else{g.beginPath();g.moveTo(s*.28,s*.06);g.lineTo(s*.5,s*.28);g.moveTo(s*.5,s*.06);g.lineTo(s*.28,s*.28);g.stroke()}},
 note(g,s){for(const x of [-.24,.24]){g.beginPath();g.ellipse(x*s,s*(x<0?.32:.22),s*.15,s*.12,0,0,7);g.fill()}g.fillRect(-s*.17,-s*.36,s*.08,s*.68);g.fillRect(s*.31,-s*.46,s*.08,s*.68);g.beginPath();g.moveTo(-s*.17,-s*.36);g.lineTo(s*.39,-s*.48);g.lineTo(s*.39,-s*.26);g.lineTo(-s*.17,-s*.14);g.fill()},
 hare(g,s){g.beginPath();g.ellipse(-s*.02,s*.12,s*.32,s*.15,.12,0,7);g.fill();g.beginPath();g.ellipse(s*.26,s*.03,s*.16,s*.11,.25,0,7);g.fill();g.beginPath();g.arc(-s*.36,s*.06,s*.08,0,7);g.fill();g.lineWidth=s*.1;g.beginPath();g.moveTo(s*.2,-s*.04);g.lineTo(-s*.02,-s*.34);g.moveTo(s*.24,-s*.06);g.lineTo(s*.14,-s*.36);g.moveTo(s*.2,s*.18);g.lineTo(s*.42,s*.28);g.moveTo(-s*.2,s*.2);g.lineTo(-s*.42,s*.32);g.stroke()},
 phone(g,s){rr(g,-s*.27,-s*.46,s*.54,s*.92,s*.07);g.fill();g.save();g.fillStyle='#15181a';g.fillRect(-s*.19,-s*.34,s*.38,s*.6);g.restore()}});
const DEF={scr:'capture',fam:'video',w:0,rec:false,tm:'3 Sec',ur:'Off',sc:0,dash:{beeps:1,quik:1}};
const FAM=['lapse','video','photo'],NAME={lapse:'TIME LAPSE',video:'VIDEO',photo:'PHOTO'};
const PRE={video:[['Video','1080 | 60 | Wide','hero']],photo:[['Photo','Wide','pic'],['PowerPano','3 Seconds','pano']],lapse:[['TimeWarp','1080 | Auto | Wide','warp'],['Time Lapse','1080 | 0.5s | Wide','lapsev']]};
/* first settings page of a preset: [label, value], the third pair is cut off by the edge as in the figures */
const SET={video:['VIDEO',['Mode','HERO'],['RES | FPS','1080 | 60'],'Lens','Max HyperSmooth'],photo:['PHOTO',['Mode','HERO'],['Lens','Wide'],'Timer'],lapse:['TIMEWARP',['Mode','HERO'],['Resolution','1440'],'Lens','Speed']};
const row=i=>.31+i*.345;
const disc=(g,w,h,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(w*x,h*y,w*r,0,7);g.fill()};
const bg=(g,w,h,d)=>scene(g,w,h,{dim:d});
const cell=(g,w,h,x,y,[a,b],dim)=>{txt(g,a,w*x,h*y,h*.085,{c:dim?'#8b8f91':'#e6e8e9'});txt(g,b,w*x,h*(y+.145),h*.092,{b:1,c:dim?'#a5a9ab':'#fff'});g.fillStyle='#8f9496';g.fillRect(w*(x-.21),h*(y+.265),w*.42,h*.012)};
const bar=(g,w,h,t)=>{g.fillStyle='#000';g.fillRect(0,0,w,h*.3);ic(g,'back',w*.105,h*.15,h*.13);txt(g,t,w*.5,h*.155,h*.095,{b:1})};
const sect=(g,w,h,t,y)=>{txt(g,t,w*.06,h*y,h*.092,{a:'left',b:1});ic(g,'undo',w*.9,h*y,h*.1,{c:'#9aa0a3'});g.fillStyle=BL;g.fillRect(w*.06,h*(y+.115),w*.9,h*.018)};
const slider=(g,w,h,x,n,i,icon)=>{g.fillStyle='rgba(24,26,28,.8)';rr(g,w*(x-.078),h*.04,w*.156,h*.92,w*.078);g.fill();for(let k=0;k<n;k++)if(k!=i)dot(g,w*x,h*SY(n,k),h*1.4);knob(g,w*x,h*SY(n,i),w*.077);ic(g,icon,w*x,h*SY(n,i),w*.077,{c:'#111',v:'#fff'})};
const SY=(n,k)=>n==2?[.18,.84][k]:n==3?[.13,.47,.82][k]:[.18,.4,.62,.845][k];
const D={
 off(g,w,h){g.fillStyle='#020203';g.fillRect(0,0,w,h)},
 capture(g,w,h,S){bg(g,w,h);const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'rgba(0,0,0,.4)');q.addColorStop(.3,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,w,h);const y=h*.155,f=S.fam,i=FAM.indexOf(f);batt(g,w*.115,y,h*.095,1);txt(g,f=='photo'?'999+':'2H:11',w*.173,y,h*.092,{a:'left'});batt(g,w*.888,y,h*.095);txt(g,'100%',w*.827,y,h*.092,{a:'right'});
  if(S.rec){disc(g,w,h,.42,.155,.017,'#ee3c2d');txt(g,'00:02',w*.525,y,h*.095,{b:1});return}
  FAM.forEach((n,k)=>k==i?ic(g,n,w*(.406+.096*k),y,h*.125):(g.fillStyle='#fff',g.beginPath(),g.arc(w*(.406+.096*k),y,h*.02,0,7),g.fill()));
  if(!S.w)round(g,'w',w*XS[0],h*.505,w*R,{z:1.1});else if(f=='photo')round(g,'timer',w*XS[0],h*.505,w*R,{z:1});if(!S.w&&f=='video')round(g,'mic',w*XS[3],h*.505,w*R,{z:1.1});
  round(g,S.w?'globe':'hero',w*XS[0],h*.82,w*R,{z:1.05});round(g,'swap',w*XS[3],h*.82,w*R,{z:1.05});g.fillStyle='rgba(18,20,22,.8)';rr(g,w*.262,h*.675,w*.476,h*.305,h*.152);g.fill();
  const [a,b]=S.w?(f=='photo'?['360 Photo',S.tm]:['360 Video','5.6K | 30']):f=='photo'?['Photo','Wide']:f=='lapse'?['TimeWarp','1080 | Auto | W']:['Video','1080 | 60 | W'];txt(g,a,w*.5,h*.765,h*.095,{b:1});txt(g,b,w*.5,h*.878,h*.088)},
 modes(g,w,h,S){bg(g,w,h,.8);const i=FAM.indexOf(S.fam);disc(g,w,h,.5,.455,.118,BL);FAM.forEach((n,k)=>ic(g,n,w*(.5+(k-i)*.25),h*.455,h*(k==i?.2:.15)));txt(g,NAME[S.fam],w*.5,h*.775,h*.095,{b:1})},
 pre(g,w,h,S){bg(g,w,h,.62);ic(g,'back',w*.105,h*.15,h*.13);txt(g,NAME[S.fam],w*.5,h*.155,h*.095,{b:1});PRE[S.fam].forEach(([a,b,n],i)=>{const y=row(i),c=i?'#fff':BL;g.fillStyle='rgba(12,14,16,.62)';rr(g,w*.045,h*y,w*.905,h*.315,h*.157);g.fill();ic(g,n,w*.143,h*(y+.157),h*.125,{c});txt(g,a,w*.238,h*(y+.1),h*.09,{a:'left',b:1,c});txt(g,b,w*.238,h*(y+.213),h*.085,{a:'left',c});g.fillStyle='rgba(255,255,255,.35)';g.fillRect(w*.795,h*(y+.06),w*.004,h*.2);ic(g,'pencil',w*.862,h*(y+.157),h*.12)});g.fillStyle='#fff';rr(g,w*.972,h*.35,w*.016,h*.14,w*.008);g.fill()},
 set(g,w,h,S){bg(g,w,h,.88);const [t,a,b,c,d]=SET[S.fam];bar(g,w,h,t);cell(g,w,h,.25,.49,a,1);cell(g,w,h,.75,.49,b);txt(g,c,w*.25,h*.985,h*.085,{c:'#e6e8e9'});if(d)txt(g,d,w*.75,h*.985,h*.085,{c:'#e6e8e9'});g.fillStyle='#fff';rr(g,w*.972,h*.54,w*.016,h*.1,w*.008);g.fill()},
 prot(g,w,h){bg(g,w,h,.8);sect(g,w,h,'PROTUNE',.14);cell(g,w,h,.25,.44,['Shutter','Auto']);cell(g,w,h,.75,.44,['EV Comp','0']);txt(g,'White Balance',w*.25,h*.935,h*.085);txt(g,'ISO Min',w*.75,h*.935,h*.085)},
 oss(g,w,h,S){bg(g,w,h,.8);const y=S.ur=='Clips'?.13:0;if(y)bar(g,w,h,SET[S.fam][0]);sect(g,w,h,'ON-SCREEN SETTINGS',.3+y);cell(g,w,h,.25,.6+y,['Upper Left','Lens']);cell(g,w,h,.75,.6+y,['Upper Right',S.ur])},
 slot(g,w,h){bg(g,w,h,.8);txt(g,'UPPER RIGHT',w*.05,h*.24,h*.092,{a:'left',b:1});txt(g,'Clips',w*.05,h*.36,h*.088,{a:'left',b:1,c:BL});['Shoot quick 15 or 30 second','videos for easy sharing on','social media.'].forEach((t,i)=>txt(g,t,w*.05,h*(.52+i*.105),h*.082,{a:'left'}));g.fillStyle='rgba(110,116,120,.75)';rr(g,w*.8,h*.04,w*.156,h*.92,w*.078);g.fill();for(let i=0;i<9;i++)dot(g,w*.878,h*(.13+i*.068),h*1.4);knob(g,w*.878,h*.83,w*.086);ic(g,'clips',w*.878,h*.83,w*.085,{c:'#111'})},
 lens(g,w,h,S){bg(g,w,h);const n=S.fam=='photo'?2:4,k=n==2?0:1,y=SY(n,k);slider(g,w,h,XS[0],n,k,'w');txt(g,'Wide',w*.235,h*(y-.045),h*.1,{a:'left',b:1});txt(g,'16mm',w*.235,h*(y+.07),h*.085,{a:'left'})},
 mics(g,w,h){bg(g,w,h);slider(g,w,h,XS[3],4,0,'mic');txt(g,'Stereo',w*.76,h*.165,h*.1,{a:'right',b:1})},
 timer(g,w,h){bg(g,w,h);slider(g,w,h,XS[0],3,2,'timer');txt(g,'Off',w*.235,h*.82,h*.1,{a:'left',b:1})},
 count(g,w,h,S){bg(g,w,h);const x=w*.5,y=h*.5;g.lineWidth=h*.06;g.strokeStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(x,y,h*.3,-Math.PI/2,Math.PI);g.stroke();disc(g,w,h,.5,.5,.113,BL);g.fillStyle='#3a5a70';g.beginPath();g.arc(x,y,h*.14,0,7);g.fill();txt(g,'3',x,y+h*.01,h*.2,{b:1})},
 exp(g,w,h,S){bg(g,w,h);txt(g,S.lk?'LOCKED EXPOSURE':'AUTO EXPOSURE',w*.5,h*.155,h*.095,{b:1});const x=w*(S.lk?.66:.73),y=h*(S.lk?.53:.44);if(S.lk){g.strokeStyle='#fff';g.lineWidth=h*.02;g.strokeRect(x-h*.2,y-h*.2,h*.4,h*.4);ic(g,'lock',x,y,h*.15,{v:1})}else brk(g,x,y,h*.4);round(g,'x',w*XS[0],h*.82,w*.078,{z:1});round(g,'check',w*XS[3],h*.82,w*.078,{z:1})},
 play(g,w,h){bg(g,w,h);g.fillStyle='rgba(255,255,255,.8)';rr(g,w*.45,h*.06,w*.1,h*.022,h*.011);g.fill();ic(g,'grid',w*.108,h*.17,h*.15);txt(g,'0:00 / 0:00',w*.5,h*.175,h*.092,{b:1});ic(g,'vol',w*.885,h*.17,h*.15);ic(g,'play',w*.49,h*.52,h*.17);['bin','swap','scan','tag'].forEach((n,i)=>round(g,n,w*XS[i],h*.83,w*.075,{z:1.05}))},
 media(g,w,h){g.fillStyle='#000';g.fillRect(0,0,w,h);ic(g,'back',w*.105,h*.16,h*.13);txt(g,'MEDIA (14)',w*.5,h*.16,h*.095,{b:1});g.fillStyle='#fff';rr(g,w*.86,h*.1,h*.125,h*.125,h*.014);g.fill();ic(g,'check',w*.86+h*.0625,h*.162,h*.085,{c:'#000'});for(const i of [0,1]){g.save();const x=w*(i?.505:0);g.beginPath();g.rect(x,h*.34,w*.495,h*.66);g.clip();g.translate(x-(i?w*.3:0),h*.2);scene(g,w*.95,h*.95);g.restore();ic(g,i?'pano':'globe',x+w*.435,h*.44,h*.115);ic(g,'tag',x+w*.435,h*.9,h*.11,{c:'#f5a623'})}txt(g,'01:19',w*.035,h*.905,h*.09,{a:'left',b:1})},
 dash(g,w,h,S){bg(g,w,h,.84);const o=S.sc?.255:0,r1=.585-o,r2=.96-o;if(!o){txt(g,'04:53 PM',w*.06,h*.16,h*.09,{a:'left'});txt(g,'09/19/19',w*.94,h*.16,h*.09,{a:'right'});ic(g,'pin',w*.385,h*.16,h*.12);ic(g,'phone',w*.5,h*.16,h*.12);ic(g,'cloud',w*.615,h*.16,h*.13)}g.fillStyle='#9aa0a3';g.fillRect(w*.05,h*(.3-o),w*.9,h*.012);
  TILES.forEach(([k],i)=>{const on=S.dash?.[k];disc(g,w,h,...pos(i,S.sc),.079,on?BL:'rgba(130,136,140,.85)');ic(g,{voice:'face',beeps:'note',quik:'hare',lock:'lock',grid:'table',orient:'orient'}[k],w*pos(i,S.sc)[0],h*pos(i,S.sc)[1],h*.135,{v:on})});
  g.fillStyle='#fff';rr(g,w*.27,h*(r2-.14),w*.46,h*.28,h*.14);g.fill();txt(g,'Preferences',w*.5,h*(r2+.005),h*.09,{b:1,c:'#111'});if(o){g.fillStyle='rgba(255,255,255,.7)';rr(g,w*.45,h*.94,w*.1,h*.02,h*.01);g.fill()}}
};
const TILES=[['voice','Voice Control'],['beeps','Camera Beeps'],['quik','QuikCapture'],['lock','Screen Lock'],['grid','Grid'],['orient','Orientation Lock']],pos=(i,sc)=>[i<4?XS[i]:XS[i==4?0:3],(i<4?.585:.96)-(sc?.255:0)];
const rear=(g,w,h,S)=>{S=S.scr?S:{...DEF,...S};g.save();(D[S.scr]||((g,w,h,S)=>notice(g,w,h,S.note)))(g,w,h,S);g.restore()};
return {rear,DEF,TILES,pos,PRE,SET,FAM,NAME,row,R,XS,SY}})();
