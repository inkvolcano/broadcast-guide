/* Screens of the HERO8 Black. Icons and drawing helpers come from gopro-shared/hero10-screens.js; the layouts here are measured
   from the pictures in the HERO8 Black manual. Screens that the manual does not picture show a plain text notice. */
Object.assign(SCR,(()=>{const {BL,I,rr,txt,ic,round,scene,batt,knob,dot,brk,notice}=UI,{disc,pill,rule,cell,head,sect,track,slider,cap2,page,status,big,line,bg}=SCR.H,{R,XL,XR,Y1,Y2,CX,PX,FAM,NAME}=SCR;
const DEF={scr:'capture',fam:'video',rec:false,dash:{beeps:true,quik:true}};
const PRE={video:[['Standard','1080 | 60 | Wide','std'],['Activity','2.7K | 60 | SuperView','act'],['Cinematic','4K | 30 | Linear','cine'],['Slo-Mo','1080 | 240 | Wide','slowp']],photo:[['Photo','Wide','pic'],['LiveBurst','Wide','pic'],['Burst','Auto | Wide','pic']],lapse:[['TimeWarp','1080 | Auto | Wide','warp'],['Time Lapse','1080 | Auto | Wide','lapsev'],['Night Lapse','1080 | Auto | Wide','lapsev']]};
const SET={video:['STANDARD',['RES | FPS','1080 | 60'],['Lens','Wide'],['HyperSmooth','Boost'],['Low Light','On'],['Zoom','1.0x'],['Clips','Off']],photo:['PHOTO',['Lens','Wide'],['Output','Standard'],['Timer','Off'],['Zoom','1.0x']],lapse:['TIMEWARP',['Resolution','1440'],['Lens','Wide'],['Speed','Auto'],['Zoom','1.0x']]};
const NEW=['CHOOSE SETTINGS',['Mode','Video'],['RES | FPS','1080 | 60'],['Lens','Wide'],['HyperSmooth','Boost'],['Low Light','On'],['Zoom','1.0x']];
const row=i=>.255+i*.245,LS=[.19,.39,.59,.79],L3=[.2,.5,.8],TM=[.19,.5,.8],OP=[.19,.39,.59,.79],GY=[.385,.715],AE=[.7,.46],LE=[.665,.5],G='rgba(120,125,130,.5)';
const grid=(g,w,h,L)=>L.slice(1).forEach((c,i)=>cell(g,w,h,CX[i%3],GY[i/3|0],c)),bar=(g,w,h,y)=>{g.fillStyle='#fff';rr(g,w*.956,h*y,w*.016,h*.14,w*.008);g.fill()};
const bars=(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h*.095);g.fillRect(0,h*.905,w,h*.1)};
const SC=[['Lower Left','Lens'],['Lower Right','Zoom'],['Upper Left','Slo-Mo'],['Upper Right','Off']];
const zoomed=(g,w,h)=>{bg(g,w,h);track(g,w,h,XR);knob(g,w*XR,h*.79,w*R);ic(g,'zoom',w*XR,h*.79,h*.1,{c:'#111'});txt(g,'1.0x',w*.755,h*.79,h*.074,{a:'right',b:1})};
const D={
 off(g,w,h){g.fillStyle='#020203';g.fillRect(0,0,w,h)},
 capture(g,w,h,S){bg(g,w,h);const f=S.fam,i=FAM.indexOf(f);
  if(S.rec){status(g,w,h,'2H:11',()=>{disc(g,w,h,.408,.155,.016,'#e4382b');txt(g,'00:00',w*.51,h*.16,h*.076,{b:1})});return}
  if(f!='photo')bars(g,w,h);status(g,w,h,f=='photo'?'999+':'2H:11',()=>FAM.forEach((n,k)=>k==i?ic(g,n,w*(.415+.085*k),h*.158,h*.09):disc(g,w,h,.415+.085*k,.158,.01,'#fff')));
  ({video:['snail','stab','w','zoom'],photo:['timer','out','w','zoom'],lapse:[0,0,'w','zoom']})[f].forEach((n,k)=>n&&round(g,n,w*(k%2?XR:XL),h*(k<2?Y1-.015:Y2),w*R,{z:.95}));
  big(g,w,h,...{video:['Standard','1080 | 60 | W'],photo:['Photo','Wide'],lapse:['TimeWarp','1080 | Auto | W']}[f])},
 modes(g,w,h,S){bg(g,w,h,.8);const i=FAM.indexOf(S.fam);disc(g,w,h,.5,.5,.108,BL);FAM.forEach((n,k)=>{const d=k-i;ic(g,n,w*(.5+Math.sign(d)*(Math.abs(d)*.18+.04)),h*.5,h*(d?.09:.13))});txt(g,NAME[S.fam],w*.5,h*.735,h*.074,{b:1})},
 pre(g,w,h,S){bg(g,w,h,.55);head(g,w,h,NAME[S.fam],{none:1,y:.135,by:.135});ic(g,'manage',w*.885,h*.135,h*.1);PRE[S.fam].slice(0,3).forEach((p,i)=>line(g,w,h,p,row(i),!i));bar(g,w,h,.26)},
 man(g,w,h,S){bg(g,w,h,.6);head(g,w,h,'MANAGE',{none:1,y:.135,by:.135});const P3=S.cu?[['Custom','1440 | 60 | Wide'],['Standard ','1080 | 60 | Wide'],PRE.video[1]]:PRE.video;P3.slice(0,3).forEach((p,i)=>line(g,w,h,p,row(i),0,'man'));if(S.cu){disc(g,w,h,.855,row(0)+.108,.03,'#e4483a');ic(g,'x',w*.855,h*(row(0)+.108),h*.045,{c:'#fff'})}bar(g,w,h,.26)},
 add(g,w,h){bg(g,w,h,.55);PRE.video.slice(1).forEach((p,i)=>line(g,w,h,p,.035+i*.24,0));ic(g,'plus',w*.5,h*.87,h*.12);bar(g,w,h,.6)},
 newp(g,w,h){bg(g,w,h,.82);head(g,w,h,NEW[0],{c:BL,y:.135,by:.135});g.fillStyle=BL;g.fillRect(0,h*.2,w,h*.055);ic(g,'check',w*.885,h*.135,h*.085);grid(g,w,h,NEW)},
 name(g,w,h){bg(g,w,h,.8);head(g,w,h,'NAME PRESET',{c:BL,y:.135,by:.135});g.fillStyle=BL;g.fillRect(0,h*.2,w,h*.055);ic(g,'check',w*.885,h*.135,h*.085);[['sliders','Custom'],['air','Air'],['bike','Bike']].forEach(([n,t],i)=>{const y=.535+i*.19,c=i?'#8d9193':'#fff';ic(g,n,w*.375,h*y,h*.095,{c});txt(g,t,w*.5,h*y,h*.074,{a:'left',b:1,c})});rule(g,w,h,.5,.445,.9,BL);rule(g,w,h,.5,.625,.9,BL)},
 set(g,w,h,S){bg(g,w,h,.86);head(g,w,h,SET[S.fam][0],{y:.135,by:.135});g.fillStyle='#000';g.fillRect(0,h*.2,w,h*.07);grid(g,w,h,SET[S.fam]);bar(g,w,h,.27)},
 prot(g,w,h){bg(g,w,h,.82);['On','1.0x','Off'].forEach((t,i)=>{txt(g,t,w*CX[i],h*.07,h*.074,{b:1});rule(g,w,h,CX[i],.15,.245)});sect(g,w,h,'PROTUNE',.355);[['Bit Rate','Low'],['Shutter','Auto'],['EV Comp','0']].forEach((c,i)=>cell(g,w,h,CX[i],.565,c));['White Balance','ISO Min','ISO Max'].forEach((t,i)=>txt(g,t,w*CX[i],h*.895,h*.068,{c:'#e6e8e9'}))},
 sc(g,w,h,S){bg(g,w,h,.82);if(S.sv){head(g,w,h,'STANDARD',{y:.135,by:.135});g.fillStyle='#000';g.fillRect(0,h*.2,w,h*.07);sect(g,w,h,'ON-SCREEN SHORTCUTS',.375);SC.slice(0,3).forEach((c,i)=>cell(g,w,h,CX[i],.585,c));txt(g,'Upper Right',w*CX[0],h*.915,h*.068,{c:'#e6e8e9'});return}sect(g,w,h,'ON-SCREEN SHORTCUTS',.145);SC.forEach((c,i)=>cell(g,w,h,CX[i%3],i<3?.37:.695,c));bar(g,w,h,.72)},
 slot(g,w,h){page(g,w,h,'UPPER RIGHT','SloMo',['Capture the action, then','replay in slow motion or','in real time.']);track(g,w,h,XR,G);for(let i=0;i<7;i++)dot(g,w*XR,h*(.19+i*.066),h*.8);knob(g,w*XR,h*.78,w*R);ic(g,'snail',w*XR,h*.78,h*.12,{c:'#111'})},
 lensp(g,w,h){page(g,w,h,'DIGITAL LENS','Wide',['Large field of view that','captures as much as','possible in the frame.']);slider(g,w,h,XR,LS,1,'w',0,G)},
 lens(g,w,h,S){bg(g,w,h);const v=S.fam=='video',y=v?LS:L3,i=v?1:0;slider(g,w,h,XL,y,i,'w');cap2(g,w,h,y[i],'Wide','16-34mm')},
 zoom:zoomed,
 timer(g,w,h){bg(g,w,h);slider(g,w,h,XL,TM,2,'timer');cap2(g,w,h,.8,'Off')},
 count(g,w,h){bg(g,w,h,.45);g.lineWidth=h*.045;g.strokeStyle='rgba(255,255,255,.55)';g.beginPath();g.arc(w*.5,h*.5,w*.185,0,Math.PI*1.5);g.stroke();g.strokeStyle=BL;g.beginPath();g.arc(w*.5,h*.5,w*.105,0,7);g.stroke();txt(g,'3',w*.5,h*.505,h*.17,{b:1})},
 outp(g,w,h){bg(g,w,h);slider(g,w,h,XR,OP,2,'out');txt(g,'Standard',w*.755,h*.59,h*.074,{a:'right',b:1})},
 exp(g,w,h,S){bg(g,w,h);const l=S.x==1,[x,y]=l?LE:AE;txt(g,l?'LOCKED EXPOSURE':'AUTO EXPOSURE',w*.5,h*.14,h*.074,{b:1});if(l){g.strokeStyle='#fff';g.lineWidth=h*.018;g.strokeRect(w*x-h*.145,h*y-h*.145,h*.29,h*.29);ic(g,'lock',w*x,h*y,h*.12,{v:1})}else brk(g,w*x,h*y,h*.3);round(g,'x',w*XL,h*Y2,w*R,{z:.95});round(g,'check',w*XR,h*Y2,w*R,{z:.95})},
 play(g,w,h){bg(g,w,h);pill(g,w,h,.5,.045,.07,.014,'rgba(255,255,255,.7)');ic(g,'grid',w*.112,h*.14,h*.105);txt(g,'0:00 / 1:14',w*.5,h*.14,h*.07,{b:1});ic(g,'vol',w*.89,h*.14,h*.1);ic(g,'play',w*.5,h*.48,h*.12);['bin','gauge','scan','tag'].forEach((n,i)=>round(g,n,w*PX[i],h*Y2,w*R,{z:.95}))},
 media(g,w,h){g.fillStyle='#000';g.fillRect(0,0,w,h);head(g,w,h,'MEDIA (14)',{y:.14,by:.14});g.fillStyle='#fff';rr(g,w*.855,h*.09,h*.1,h*.1,h*.012);g.fill();ic(g,'check',w*.855+h*.05,h*.14,h*.07,{c:'#000'});for(let i=0;i<4;i++){const x=w*(i%2)*.504,y=h*(i<2?.265:.815);g.save();g.beginPath();g.rect(x,y,w*.496,h*(i<2?.535:.19));g.clip();g.translate(x-w*.1*(i%3),y-h*.03*i);scene(g,w*.72,h*.66);g.restore()}txt(g,'01:19',w*.03,h*.72,h*.066,{a:'left',b:1});txt(g,'08',w*.535,h*.72,h*.066,{a:'left',b:1});ic(g,'tag',w*.955,h*.73,h*.075,{c:'#f5a623'});g.fillStyle='rgba(255,255,255,.8)';rr(g,w*.975,h*.44,w*.014,h*.11,w*.007);g.fill()},
 dash(g,w,h,S){bg(g,w,h,.84);txt(g,'08:25 PM',w*.045,h*.137,h*.07,{a:'left'});ic(g,'loc',w*.385,h*.135,h*.075);ic(g,'phone',w*.5,h*.135,h*.08);ic(g,'cloud',w*.615,h*.135,h*.085);txt(g,'10/06/19',w*.955,h*.137,h*.07,{a:'right'});rule(g,w,h,.5,.248,.91);
  TILES.forEach(([k,,n],i)=>{const [x,y]=pos(i),on=S.dash?.[k];disc(g,w,h,x,y,R,on?BL:'rgba(130,136,140,.85)');ic(g,n,w*x,h*y,h*.115,{v:on})});pill(g,w,h,.5,.755,.39,.22,'#fff');txt(g,'Preferences',w*.5,h*.755,h*.072,{b:1,c:'#111'})}
};
const TILES=[['voice','Voice Control','face'],['beeps','Camera Beeps','note'],['quik','QuikCapture','hare'],['lock','Screen Lock','lock'],['grid','Grid','table'],['orient','Orientation Lock','orient']],pos=i=>i<4?[[.18,.395,.61,.825][i],.44]:[i==4?.18:.825,.755];
const rear=(g,w,h,S)=>{S=S.scr?S:{...DEF,...S};g.save();(D[S.scr]||((g,w,h,S)=>notice(g,w,h,S.note)))(g,w,h,S);g.restore()};
/* status screen at the front: the picture on GoPro's product photos, black on gray. Blank when the camera is off */
const front=(g,w,h,S)=>{g.fillStyle='#666b6f';g.fillRect(0,0,w,h);if(S.scr=='off')return;const K='#0b0c0d',t=(s,x,y,z)=>{g.save();g.translate(w*x,h*y);g.scale(1.22,1);txt(g,s,0,0,h*z,{b:1,c:K});g.restore()};ic(g,'video',w*.52,h*.13,h*.2,{c:K});t('4K 60 W',.5,.31,.125);t('00:08',.5,.5,.25);g.fillStyle=K;g.fillRect(w*.06,h*.655,w*.88,h*.012);g.fillRect(w*.495,h*.68,w*.012,h*.28);
 for(const [x,s] of [[.13,1],[.61,0]]){g.lineWidth=h*.02;g.strokeStyle=K;rr(g,w*x,h*.71,w*.24,h*.13,h*.015);g.stroke();g.fillRect(w*(x+.03),h*.735,w*.18,h*.08);s?g.fillRect(w*(x-.03),h*.745,w*.03,h*.05):g.fillRect(w*(x+.24),h*.745,w*.03,h*.06)}t('1H:55',.25,.91,.095);t('100%',.75,.91,.095)};
return {rear,front,DEF,TILES,pos,PRE,SET,NEW,row,LS,L3,TM,OP,GY,AE,LE,Y1:Y1-.015}})());
