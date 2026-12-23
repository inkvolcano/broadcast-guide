/* Front panel of the JVC RM-LP250S and RM-LP250M: places from the drawings on pages 5 and 6 (picture pixels), what the screens
   say from JVC's product photo, functions from pages 12 to 15. Used by the working copy and by the 3D model. */
const LP={
 X:p=>(p-314)/5.108,Y:p=>177.5-(p-81)/5.054,          /* pixels to mm, 0 in the middle of the 102 x 355 mm plate */
 keys:{M1:[314,843,77,70,13],M2:[401,843,77,70,13],M3:[488,843,77,70,13],M4:[314,1001.5,77,70,13],M5:[401,1001.5,77,70,13],M6:[488,1001.5,77,70,13],
  B7:[235.5,969,37,38,7],B8:[235.5,1016.5,37,40,7],M7:[140.5,1373.5,80,55,14],M8:[227.5,1373.5,80,55,14],B9:[238,1465,35,39,7],B10:[238,1516,35,40,7],B11:[238,1564,35,39,7],B13:[156.5,1695,109,70,15]},
 knobs:{K1:[150.7,537],K2:[259.7,537],K3:[368.5,537],K4:[477.5,537],K5:[150.7,662.5],K6:[259.7,662.5],K7:[368.5,662.5],K8:[477.5,662.5],BLK:[157,1197]},
 disp:{main:[314.5,259,404,109],d1:[314,767,68,38],d2:[401,767,68,38],d3:[489,765,66,38],d4:[314,927,68,38],d5:[401,927,68,38],d6:[489,925,66,37],rec:[158,994,95,95],blk:[158,1103.5,95,53],id:[385.5,1119.5,283,85],d7:[141.5,1304,65,36],d8:[228.5,1304,65,36],iris:[314.5,1304,63,36],b9:[158,1539.5,95,187]},
 pad:[164.5,820,75],tally:[385.5,1198,283,28,8],led:i=>[324.5,1426+i*25.55,43,17,6],ctl:[446,1537,178,246]};
[142,191.5,239,288.5,337.5,385.5,432.5,482].forEach((x,i)=>LP.keys['C'+(i+1)]=[x,439,40,40,7]);
const lpStart=m=>({model:m,menu:0,shift:0,full:0,cam:1,auto:1,leds:7,moved:0,tally:0,user:0});
const TILE=[['WB Red','WB Blue','WB Mode','WB','Full Auto','GainMode','ShutMode','Shutter'],['Focus','Focus One Push','Focus Mode','Detail','Iris Mode','Iris','Iris One Push','AE Level']];
/* colours of the lit keys in the product photo */
const lpKey=(s,k)=>k=='M1'?(s.menu?'g':'r'):k=='M2'?(s.menu?'r':'g'):/^M[456]$/.test(k)&&s.model=='m'&&!s.shift?(s.cam==+k[1]-3?'r':'g'):k=='M8'||k=='B9'?'G':k=='B11'?(s.auto?'R':'G'):k=='B13'?'o':'g';
const LCOL={g:'#58b45a',G:'#12e02a',r:'#f0526a',R:'#f5304a',o:'#d8a266',w:'#d8d8dc',off:'#4a5052'};
const lpRing=(s,k)=>k=='BLK'?'#ff9d1e':s.menu||s.user?'#8b9296':k=='K1'?'#ff2436':k=='K2'?'#2b86ff':'#19e08a';
function lpText(g,t,x,y,z,c,w,a='center'){g.font='600 '+z+'px "Share Tech Mono","DejaVu Sans Mono",Consolas,monospace';const m=g.measureText(t).width;if(m>w)g.font='600 '+z*w/m+'px "Share Tech Mono","DejaVu Sans Mono",Consolas,monospace';g.textAlign=a;g.textBaseline='middle';g.fillStyle=c;g.fillText(t,x,y)}
/* one tile: light title bar, value below */
function lpTile(g,x,y,w,h,t,v,big=1){const b=h*.34,m=w*.02;g.fillStyle='#b9bfe6';g.fillRect(x+m,y+h*.04,w-2*m,b);lpText(g,t,x+w/2,y+h*.04+b/2+1,b*.86,'#15182c',w*.9);if(v)lpText(g,v,x+w/2,y+h*.7,h*(big?.46:.3),'#c9cdf2',w*.92)}
/* draws screen n in a box of W x H */
function lpScreen(g,n,W,H,s){g.fillStyle=n=='b9'?'#3a1f3c':'#07080f';g.fillRect(0,0,W,H);const m=s.model=='m',val=(t,v)=>lpTile(g,0,0,W,H,t,v);
 if(n=='main'){for(let i=0;i<8;i++){const x=W*.01+(i%4)*W*.245,y=H*.06+(i>3?H*.46:0),w=W*.245,h=H*.44;
   if(s.user)lpTile(g,x,y,w,h,'C'+(i+1),'User '+(i+1),0);
   else if(s.menu)lpTile(g,x,y,w,h,TILE[1][i],'');
   else{const v=s.cam==1?['0','0','A','OnePush',,'0dB','Step','1/60'][i]:i==3?'OnePush':'';lpTile(g,x,y,w,h,TILE[0][i],i==4?(s.full?'On':'Off'):v||'',!/^(2|3|5|7)$/.test(i))}}}
 else if(n=='d1')val('Menu','WB/Sh');else if(n=='d2')val('Menu','Lens');else if(n=='d3')val('Full Auto',s.full?'On':'Off');
 else if(/^d[456]$/.test(n)){const i=+n[1]-4;if(s.shift)val(['Char Mix','Menu','Menu'][i],['SDI2','Status','Navigate'][i]);else if(m)lpText(g,'CAM '+(i+1),W/2,H/2,H*.42,'#c9cdf2',W*.94);else val('User',String(i+1))}
 else if(n=='rec'){lpTile(g,0,0,W,H/2,'Record',s.cam==1?'NoCar':'');lpTile(g,0,H/2,W,H/2,'Streaming',s.cam==1?'Stop':'')}
 else if(n=='blk')val('M.Black',s.cam==1?(m?'-43*':'-19*'):'');
 else if(n=='id')lpText(g,'CAMERA '+(m?s.cam:1),W/2,H/2,H*.46,'#a9c4f2',W*.9);
 else if(n=='d7')val('Shift','On');else if(n=='d8')lpTile(g,0,0,W,H,'Connect','');else if(n=='iris')val('Iris',s.moved||s.cam!=1?'':'F4.0*');
 else if(n=='b9'){const q=H/4;lpText(g,'ACTIVE',W/2,q*.28,q*.34,'#dcd2f0',W*.9);lpText(g,'PANEL',W/2,q*.7,q*.34,'#dcd2f0',W*.9);
  if(s.shift){(g.fillStyle="#3a1f3c",g.fillRect(0,0,W,q),lpTile(g,0,0,W,q,"Iris Range","Reset"));lpTile(g,0,q,W,q,'Iris Range','Open');lpTile(g,0,2*q,W,q,'Iris Range','Closed')}else{lpTile(g,0,q,W,q,'Iris Push','PUSH');lpTile(g,0,2*q,W,q,'Iris Mode',s.auto?'Auto':'Manual')}
  lpTile(g,0,3*q,W,q,s.shift?'Tally':'Preview',s.shift?(s.tally?'On':'Off'):'On')}}
