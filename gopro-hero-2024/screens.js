/* The touch screen of the HERO (2024). Only screens that the manual pictures are drawn, measured from those figures.
   The red recording time is as on GoPro's photo of the LIT HERO, which has the same screens. Every other screen shows a plain text notice. */
const SCR=(()=>{const {BL,I,rr,txt,ic,scene,batt,notice}=UI,PN='#2b2b2b',M=['slomo','video','photo'],NAME={slomo:'Slo-Mo',video:'Video',photo:'Photo'};
I.slomo=(g,s)=>{g.strokeStyle='#fff';g.lineWidth=s*.09;g.beginPath();g.arc(0,0,s*.38,0,7);g.stroke();for(let i=0;i<9;i++){const a=i*Math.PI*2/9;g.beginPath();g.arc(0,0,s*.56,a,a+.42);g.stroke()}g.fillStyle='#fff';g.beginPath();g.moveTo(-s*.2,0);g.lineTo(s*.12,-s*.19);g.lineTo(s*.12,s*.19);g.fill()};
I.bsave=(g,s,o)=>{const c=o?.v||'#fff';g.fillStyle=c;rr(g,-s*.62,-s*.36,s*1.14,s*.72,s*.1);g.fill();g.fillRect(s*.55,-s*.17,s*.1,s*.34);g.fillStyle=o?.bg||PN;rr(g,-s*.02,-s*.26,s*.44,s*.52,s*.05);g.fill()};
const DEF={scr:'capture',m:'video',rec:false,pause:1,dash:{voice:1,beeps:1}};
const TILES=[['voice','Voice Control'],['beeps','Camera Beeps'],['saver','Screen Saver'],['orient','Orientation Lock'],['bsave','Battery Saver'],['lock','Screen Lock']],tile=i=>[[.052,.36,.665][i%3],i<3?.27:.605,.285,.295];
const box=(g,w,h,[x,y,a,b],c)=>{g.fillStyle=c||PN;rr(g,w*x,h*y,w*a,h*b,h*.028);g.fill()},black=(g,w,h)=>{g.fillStyle='#000';g.fillRect(0,0,w,h)};
const pic=(g,w,h)=>{black(g,w,h);g.save();g.beginPath();g.rect(0,h*.13,w,h*.74);g.clip();g.translate(0,h*.1);scene(g,w,h*.8);g.restore()};
const head=(g,w,h,p)=>{black(g,w,h);ic(g,'x',w*.1,h*.135,h*.13);[.385,.5,.615].forEach((x,i)=>{g.fillStyle=i==p?'#fff':'#8a8a8a';g.beginPath();g.arc(w*x,h*.135,h*.022,0,7);g.fill()})};
const D={
 off(g,w,h){g.fillStyle='#020203';g.fillRect(0,0,w,h)},
 capture(g,w,h,S){pic(g,w,h);const y=h*.066,z=h*.078,i=M.indexOf(S.m);batt(g,w*.07,y,h*.07,1);if(S.m!='photo')txt(g,'9H:59',w*.132,y,z,{a:'left'});batt(g,w*.93,y,h*.07);txt(g,'100%',w*.885,y,z,{a:'right'});
  if(S.rec){g.fillStyle='#ee3c2d';rr(g,w*.4,y-h*.047,w*.2,h*.094,h*.047);g.fill();txt(g,'00:02',w*.5,y+1,z,{b:1})}else[.43,.495,.56].forEach((x,k)=>{g.fillStyle=k==1?'#fff':'#9a9a9a';g.beginPath();g.arc(w*x,y,h*(k==1?.016:.011),0,7);g.fill()});
  txt(g,NAME[S.m],w*.5,h*.932,z,{b:1});if(!S.rec){if(i)txt(g,NAME[M[i-1]],w*.112,h*.932,z,{a:'right',b:1});if(i<2)txt(g,NAME[M[i+1]],w*.888,h*.932,z,{a:'left',b:1})}},
 modes(g,w,h,S){black(g,w,h);const i=M.indexOf(S.m),IC={slomo:'slomo',video:'video',photo:'pic'};g.fillStyle=BL;g.beginPath();g.arc(w*.5,h*.415,w*.125,0,7);g.fill();for(let k=-1;k<2;k++)if(M[i+k])ic(g,IC[M[i+k]],w*(.5+k*.3),h*.415,h*.155);txt(g,NAME[S.m].toUpperCase(),w*.5,h*.69,h*.078,{b:1})},
 play(g,w,h,S){pic(g,w,h);ic(g,'bin',w*.052,h*.066,h*.085);txt(g,'00:00 / 00:00',w*.485,h*.066,h*.078,{b:1});ic(g,'vol',w*.95,h*.066,h*.09);g.fillStyle=BL;g.beginPath();g.arc(w*.5,h*.5,w*.1,0,7);g.fill();ic(g,S.pause?'pause':'play',w*.5,h*.5,h*.14);g.fillStyle=BL;g.fillRect(0,h*.87,w*.395,h*.13)},
 dash(g,w,h,S){head(g,w,h,1);TILES.forEach(([k],i)=>{const t=tile(i),on=S.dash?.[k];box(g,w,h,t,on?BL:PN);ic(g,k,w*(t[0]+t[2]/2),h*(t[1]+t[3]/2),h*.125,{v:k=='saver'?(on?BL:PN):k=='bsave'?'#fff':on,bg:on?BL:PN})})},
 sd(g,w,h){head(g,w,h,0);box(g,w,h,[.052,.27,.9,.295]);ic(g,'card',w*.143,h*.366,h*.075);txt(g,'64.4 GB / 128 GB',w*.193,h*.366,h*.07,{a:'left'});g.save();rr(g,w*.104,h*.455,w*.795,h*.07,h*.02);g.clip();[['#000',1],['#8f8f8f',.42],['#fff',.375],[BL,.26]].forEach(([c,f])=>{g.fillStyle=c;g.fillRect(w*.104,h*.455,w*.795*f,h*.07)});g.restore();box(g,w,h,[.052,.605,.435,.295]);box(g,w,h,[.515,.605,.437,.295]);ic(g,'card',w*.27,h*.752,h*.14);ic(g,'cloud',w*.733,h*.752,h*.15)},
 dev(g,w,h){head(g,w,h,2);[['bt','Connect Device',.27],['gear','Preferences',.605]].forEach(([i,t,y])=>{box(g,w,h,[.052,y,.9,.295]);ic(g,i,w*.165,h*(y+.147),h*.125);txt(g,t,w*.283,h*(y+.15),h*.08,{a:'left',b:1})})}
};
const rear=(g,w,h,S)=>{S=S.scr?S:{...DEF,...S};g.save();(D[S.scr]||((g,w,h,S)=>notice(g,w,h,S.note)))(g,w,h,S);g.restore()};
return {rear,DEF,TILES,tile,M,NAME}})();
