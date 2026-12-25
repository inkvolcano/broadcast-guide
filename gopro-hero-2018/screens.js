/* Screens of the GoPro HERO (2018), measured from the pictures in its manual. The icons come from gopro-shared/hero6-screens.js.
   Screens that the manual does not picture show a plain text notice. */
{const {BL,I,rr,txt,ic,scene,brk,notice}=UI,K='#0b0c0d',LCD='#8b9093',G='#a5a9ab';
I.lapsep=(g,s)=>{g.save();g.translate(-s*.22,-s*.2);I.lapse(g,s*.62);g.restore();g.save();g.translate(s*.2,s*.18);I.photo(g,s*.6);g.restore()};
I.lapsevid=(g,s)=>{g.save();g.translate(-s*.24,-s*.2);I.lapse(g,s*.62);g.restore();g.save();g.translate(s*.2,s*.18);I.video(g,s*.66);g.restore()};
/* like the shared Burst icon, with the mountain in the color of the list */
I.burstl=(g,s)=>{g.lineWidth=s*.08;g.beginPath();g.moveTo(s*.34,-s*.22);g.lineTo(s*.34,s*.32);g.lineTo(-s*.24,s*.32);g.moveTo(s*.5,-s*.08);g.lineTo(s*.5,s*.48);g.lineTo(-s*.08,s*.48);g.stroke();rr(g,-s*.46,-s*.42,s*.68,s*.6,s*.04);g.fill();g.save();g.fillStyle='#231f20';g.beginPath();g.moveTo(-s*.38,s*.1);g.lineTo(-s*.18,-s*.16);g.lineTo(-s*.06,-s*.02);g.lineTo(0,-s*.08);g.lineTo(s*.14,s*.1);g.fill();g.restore()};
const black=(g,w,h,y)=>{g.fillStyle='#000';g.fillRect(0,h*y,w,h*(1-y))},handle=(g,w,h)=>{g.fillStyle='rgba(255,255,255,.6)';g.fillRect(w*.453,h*.03,w*.095,h*.007)};
const RY=[0,.25,.5,.75],DV=[.262,.517,.768],LX=[.282,.532,.79],BAR=.78,RX=[.38,.63],AE=[.24,.27],LE=[.53,.42];
const D={
 off(g,w,h){g.fillStyle='#020203';g.fillRect(0,0,w,h)},
 capture(g,w,h){scene(g,w,h);const q=g.createLinearGradient(0,0,0,h*.22);q.addColorStop(0,'rgba(0,0,0,.4)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,w,h*.22);
  ic(g,'wave',w*.083,h*.084,h*.085);ic(g,'card',w*.434,h*.084,h*.075);txt(g,'00:00',w*.55,h*.09,h*.075);
  g.fillStyle='#fff';g.fillRect(w*.766,h*.06,w*.046,h*.055);g.fillRect(w*.813,h*.073,w*.006,h*.028);txt(g,'100%',w*.905,h*.09,h*.075);
  g.fillStyle='rgba(30,34,37,.75)';g.fillRect(0,h*.41,w*.106,h*.18);ic(g,'gallery',w*.054,h*.5,h*.085);g.fillRect(w*.903,h*.345,w*.097,h*.305);ic(g,'steady',w*.955,h*.427,h*.085);ic(g,'dusk',w*.955,h*.565,h*.1);
  black(g,w,h,BAR);ic(g,'video',w*.125,h*.9,h*.1);[['RES','1440'],['FPS','60'],['FOV','WIDE']].forEach(([a,b],i)=>{g.fillStyle='#777c7f';g.fillRect(w*(DV[i]-.002),h*.81,w*.005,h*.18);txt(g,a,w*LX[i],h*.85,h*.068,{a:'left'});txt(g,b,w*LX[i],h*.94,h*.08,{a:'left',b:1})})},
 modes(g,w,h){g.fillStyle='#231f20';g.fillRect(0,0,w,h);[['video','Video'],['photo','Photo'],['burstl','Burst'],['lapsevid','Time Lapse Video']].forEach(([n,t],i)=>{const y=RY[i],c=i?'#fff':BL;if(i){g.fillStyle='rgba(255,255,255,.55)';g.fillRect(0,h*y,w,h*.004)}ic(g,n,w*.105,h*(y+.125),h*(i==3?.13:.105),{c});txt(g,t,w*.21,h*(y+.13),h*.083,{a:'left',b:1,c})})},
 res(g,w,h){scene(g,w,h,{dim:.82});black(g,w,h,.905);txt(g,'RESOLUTION',w*.5,h*.155,h*.085,{b:1});txt(g,'1440',w*.5,h*.45,h*.29,{b:1});txt(g,'@60fps',w*.5,h*.65,h*.075,{c:'#8d9193'});['1440','1080'].forEach((t,i)=>txt(g,t,w*RX[i],h*.865,h*.078,{b:1,c:i?'#fff':BL}));g.fillStyle=BL;g.fillRect(w*.274,h*.922,w*.21,h*.009)},
 adv(g,w,h){scene(g,w,h,{dim:.82});handle(g,w,h);black(g,w,h,.91);ic(g,'dusk',w*.1,h*.155,h*.075);txt(g,'AUTO LOW LIGHT',w*.178,h*.155,h*.085,{a:'left',b:1});['When needed, automatically lowers the','frame rate in dim lighting for better','video quality'].forEach((t,i)=>txt(g,t,w*.062,h*(.275+i*.087),h*.07,{a:'left',b:1}));
  g.fillStyle='#6d7072';g.beginPath();g.arc(w*.393,h*.81,w*.015,0,7);g.fill();g.fillStyle='#8d9193';g.beginPath();g.arc(w*.503,h*.81,w*.062,0,7);g.fill();ic(g,'power',w*.503,h*.81,h*.1,{c:'#17191b'})},
 exp(g,w,h,S){scene(g,w,h);const l=S.x==1,[x,y]=l?LE:AE;black(g,w,h,.83);if(l){g.strokeStyle='#fff';g.lineWidth=h*.012;g.strokeRect(w*(x-.105),h*y-w*.105,w*.21,w*.21);ic(g,'lock',w*x,h*y,h*.11,{v:1})}else brk(g,w*x,h*y,w*.215);
  ic(g,'x',w*.073,h*.918,h*.07);txt(g,l?'LOCKED EXPOSURE':'AUTO EXPOSURE',w*.45,h*.918,h*.077,{b:1});ic(g,'up',w*(l?.742:.713),h*.918,h*.05);ic(g,'check',w*.922,h*.918,h*.08)}
};
const lt=(g,s,x,y,z,q)=>{g.save();g.translate(x,y);g.scale(q,1);txt(g,s,0,0,z,{b:1,c:K});g.restore()};
SCR.rear=(g,w,h,S)=>{S=S.scr?S:{...SCR.DEF,...S};g.save();(D[S.scr]||((g,w,h,S)=>notice(g,w,h,S.note)))(g,w,h,S);g.restore()};
SCR.front=(g,w,h,S)=>{g.fillStyle=LCD;g.fillRect(0,0,w,h);if(S.scr=='off')return;ic(g,'video',w*.51,h*.12,h*.24,{c:K});lt(g,'1080 60 W',w*.5,h*.32,h*.125,1.05);lt(g,'00:01',w*.5,h*.5,h*.25,1.3);g.fillStyle=K;g.fillRect(w*.02,h*.625,w*.96,h*.012);g.fillRect(w*.5,h*.66,w*.01,h*.33);
 g.beginPath();[[.17,.75],[.23,.675],[.33,.675],[.33,.84],[.17,.84]].forEach(([x,y],i)=>g[i?'lineTo':'moveTo'](w*x,h*y));g.closePath();g.lineWidth=h*.022;g.strokeStyle=K;g.stroke();for(let i=0;i<3;i++)g.fillRect(w*(.225+i*.034),h*.685,w*.017,h*.05);lt(g,'1H:29',w*.24,h*.925,h*.12,1);
 g.strokeRect(w*.64,h*.735,w*.22,h*.15);g.fillRect(w*.67,h*.77,w*.13,h*.08);g.fillRect(w*.865,h*.775,w*.025,h*.07)};
Object.assign(SCR,{RY,DV,LX,BAR,RX,AE,LE});}
