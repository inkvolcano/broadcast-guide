/* Where everything is on the VMC1 panels, in dots of the square-on picture of the 4S in the TriCaster family manual, page 208 (1102 x 554 dots).
   The 2S picture (page 209) has exactly the two lower stripes of the 4S.
   b: [part, x, y, width, colour, text]; zone: [x, y, w, h, colour]; tx: [text, x, y, align, height]. */
const TC_D=(()=>{const make=n=>{const b=[],zone=[],line=[],tx=[],kn=[],bar=[],joy=[],scr=[],B=15.6,N=[...Array(24)].map((_,i)=>i+1),SRC=N.map(i=>i<13?i+'':i<17?'DDR '+(i-12):'M/E '+(i-16)),G=[79.7,250.3,420.9],SX=i=>G[Math.floor(i/8)]+18.97*(i%8),CX=[584.6,603.5,622.6,641.7,660.7],EX=[691.4,710.6,729.7,748.6,767.6],KX=[852,871.7],JX=[902.6,921.7,940.6,959.7,978.6],LX=[1037.1,1056.3];
  const set=(id,c,l)=>l.forEach(([x,y,t])=>b.push([id,x,y,B,c,t])),br=(x0,x1,y,t,w)=>{const m=(x0+x1)/2;line.push([x0,y-.4,m-w-x0,.8,'#cfd3d6'],[m+w,y-.4,x1-m-w,.8,'#cfd3d6'],[x0,y-3,.8,3,'#cfd3d6'],[x1-.8,y-3,.8,3,'#cfd3d6']);tx.push([t,m,y,'c',5.6])};
  for(let e=0;e<n;e++){/* e=0 is the stripe nearest to you */
   const y=417.4-121.4*e,K=y,D=y+31.4,A=y+62.5,Z=y+90.1,main=!e,pre=main?'m-':'e-',odd=e%2;
   zone.push([16,y-17,odd?871:871,120.5,odd?'#2e343d':'#111517'],[888,y-17,199,120.5,'#111517']);
   N.forEach((v,i)=>{set(pre+'key','k',[[SX(i),K,'']]);set(pre+'ac','w',[[SX(i),A,'']]);set(pre+'bd','w',[[SX(i),Z,'']]);tx.push([v+'',SX(i),y+18.3,'c',5])});
   G.forEach((g,j)=>scr.push(['lcd',g-10,y+23,156.8,16.8,'lcd',SRC.slice(j*8,j*8+8).flatMap((s,i)=>{const u=(18.97*i+4.4)/156.8,q=s.split(' ');return [[u,0,q[0]],...(q[1]?[[u,1,q[1]]]:[])]})]));
   scr.push(['oled',37,D-6.4,24,12.6,'oled',main?'MAIN':'M/E '+e]);
   tx.push(['KEY',61,K,'r',6],...(main?[['PGM',61,A-3,'r',6],['A/C',61,A+3.6,'r',6],['PREV',61,Z-3,'r',6],['B/D',61,Z+3.6,'r',6]]:[['A/C',61,A,'r',6],['B/D',61,Z,'r',6]]));
   set('c-key','k',[0,1,2,3].map(i=>[CX[i],K,i+1+'']));br(576.5,650,y+11.6,'KEY',6);set('c-prz','w',[[CX[0],D,'TO'],[CX[1],D,'FROM']]);tx.push(['PREVIZ',594,y+43,'c',5.6]);
   set('c-layer','w',[[CX[0],A,'A'],[CX[1],A,'C'],[CX[0],Z,'B'],[CX[1],Z,'D']]);
   if(main){tx.push(['LAYER SELECT',594,y+76.6,'c',5.6]);set('p-dlgt','y',[[CX[4],K,'DLGT|STRIPE']]);set('p-bank','y',[1,2,3].map(i=>[CX[i+1],D,i+'']));br(614,669.5,y+43,'BANK',8);[['mem','MEM'],['comp','COMP'],['macro','MACRO']].forEach(([i,t],j)=>set('p-'+i,'y',[[CX[j+2],A,t]]));br(614,669.5,y+76.6,'UTILITY',11);[['shift','SHIFT'],['ctrl','CTRL'],['alt','ALT']].forEach(([i,t],j)=>set('p-'+i,'y',[[CX[j+2],Z,t]]))}
   else if(e==1){set('s-numlock','y',[[CX[4],K,'NUM|LOCK']]);set('s-lock','y',[[CX[2],D,'7']]);set('s-grab','y',[[CX[3],D,'8']]);set('s-rec','y',[[CX[4],D,'9']]);set('s-replay','y',[[CX[2],A,'4'],[CX[2],Z,'1'],[CX[3],Z,'2'],[CX[4],Z,'3']]);set('s-num','y',[[CX[3],A,'5'],[CX[4],A,'6']]);tx.push(['LOCK',CX[2],y+43,'c',4.3],['GRAB',CX[3],y+43,'c',4.3],['RECORD',CX[4],y+43,'c',4.3],['REPLAY',CX[2],y+74,'c',5.6]);br(614,669.5,y+101.6,'REPLAY',11)}
   else set('s-pad','y',[[CX[4],K,'0'],[CX[2],D,'7'],[CX[3],D,'8'],[CX[4],D,'9'],[CX[2],A,'4'],[CX[3],A,'5'],[CX[4],A,'6'],[CX[2],Z,'1'],[CX[3],Z,'2'],[CX[4],Z,'3']]);
   set('t-deleg','w',[[EX[0],K,'BKGD'],...[1,2,3,4].map(i=>[EX[i],K,i+''])]);br(702.5,776.5,y+11.6,'KEY',6);set('t-fade','w',[[EX[0],D,'FADE'],[EX[1],D,'TRANS']]);set('t-ftb','w',[[EX[2],D,'FTB']]);set('t-effct','w',[[EX[0],A,'EFFCT']]);kn.push(['t-rate',711,A]);tx.push(['RATE',711,y+74.2,'c',5.6]);set('t-take','w',[[EX[0],Z,'TAKE']]);set('t-auto','w',[[EX[1],Z,'AUTO']]);
   const bx=odd?765.1:816,by=odd?y+38.3:y+27.6;bar.push(['t-bar',bx,by,by+52.3,by+(odd?16.3:15.9),['#0a5a80','#8a0a14','#0a6a1e','#8a6a06'][e],'rings']);
   [K,D,A,Z].forEach((q,i)=>{set('t-local','w',[[KX[0],q,'TAKE'],[KX[1],q,'AUTO']]);tx.push(['KEY '+(i+1),842,q,'r',5.6])});
   if(odd){br(894.4,968.6,y-11,'M/E',6);line.splice(-2,2,[894.4,y-11.4,.8,3,'#cfd3d6'],[967.8,y-11.4,.8,3,'#cfd3d6']);set('j-me','w',[1,2,3,4].flatMap(i=>[[JX[i-1],y,i+''],[JX[i-1],y+18.9,i+4+'']]));set('j-follow','y',[[JX[4],y,'FOLLOW|STRIPE']]);set('j-main','r',[[JX[0],y+38,'MAIN']]);set('j-prvz','y',[[JX[1],y+38,'PRVZ']]);set('j-ptz','y',[[JX[2],y+38,'PTZ']]);
    set('j-pos','w',[[JX[0],y+71.1,'POS|SCALE']]);set('j-rot','w',[[JX[1],y+71.1,'ROT']]);set('j-crop','w',[[JX[2],y+71.1,'CROP']]);set('j-focus','w',[[JX[0],y+90.1,'FOCUS']]);set('j-shtl','w',[[JX[1],y+90.1,'SHTL']]);set('j-reset','w',[[JX[2],y+90.1,'RESET']]);tx.push(['JOYSTICK',921.7,y+101.6,'c',5.6]);joy.push(['j-joy',988.6,y+65,20]);
    zone.push([1019,y-11,49.6,98,'#2e343d']);set('j-layer','w',[[LX[0],y,'A'],[LX[1],y,'B'],[LX[0],y+18.9,'C'],[LX[1],y+18.9,'D']]);set('j-key','w',[[LX[0],y+38,'1'],[LX[1],y+38,'2'],[LX[0],y+56.8,'3'],[LX[1],y+56.8,'4']]);set('j-live','y',[[LX[1],y+75.5,'LIVE|SET']]);tx.push(['KEY',1026.5,y+47.4,'r',5.6],['LAYER',1036,y+75.5,'c',5.6]);line.push([1027,y+29,.8,13.5,'#cfd3d6'],[1027,y+52,.8,13.5,'#cfd3d6'],[1027,y+29,2.5,.8,'#cfd3d6'],[1027,y+65,2.5,.8,'#cfd3d6'])}
   else{set('d-deleg','y',[1,2,3,4,'SND'].map((t,i)=>[JX[i],K,t+'']));tx.push(['MEDIA PLAYERS',940.6,y+11.8,'c',5.6]);set('d-preset','y',[[LX[0],K,'PREV|PRESET'],[LX[1],K,'NEXT|PRESET']]);scr.push(['d-lcd',901,y+23,156.6,17.4,'lcd',[[.02,0,'1 SpinORama'],[.44,0,'-'],[.51,0,'00:00:01:00'],[.02,1,'Comment:']]]);
    set('d-mark','y',[[JX[0],A,'MARK|IN'],[JX[1],A,'MARK|OUT']]);set('d-loop','y',[[LX[0],A,'LOOP'],[LX[1],A,'PLYLIST']]);set('d-tr','y',['@prev','@stop','@play','@next'].map((t,i)=>[JX[i],Z,t]));set('d-show','y',[[LX[0],Z,'SHOW']]);set('d-autop','y',[[LX[1],Z,'AUTO|PLAY']])}
  }
  const top=n==4?0:242.8;tx.push(['NewTek',90,top+23.5,'l',17,500]);
  const s=42.4/1102;
  return {body:'x-body',w:42.4,d:n==4?21.26:11.96,s,ox:0,oy:-top*s,H:1.9,h:.36,th:.95,edge:'slab',S:n==4?.125:.14,sq:B,b,zone,line,tx,kn,kr:.18,kh:.7,bar,bl:.94,br:.74,metal:'#4d5153',joy,scr,sheets:3,sheetsY:n==4?2:1,px:150,
   cl:{w:['#6f7b88','#a4aeb9'],k:['#39478f','#6272cc'],y:['#8a5a1c','#c98f35'],r:['#8c2c32','#c44a50']}}};
 return {s4:make(4),s2:make(2)}})();
