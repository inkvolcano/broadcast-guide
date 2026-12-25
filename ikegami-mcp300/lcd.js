/* The one touch screen that the MCP-300 manual pictures (printed page 11): Camera Control, Video, Gain. Positions measured from that picture on the 800 x 480 dots of the screen.
   Do not add another screen here: the manual pictures no other. The rest is in menus.js as lists.
   MCP_LCD.els(state) gives the parts, MCP_LCD.draw(ctx,w,h,state) paints them, for menu.html and for the 3D model. */
window.MCP_LCD=(()=>{
const G='#d3d5d6',Y='#ffe92e',V=['Red','Green','Blue','Master'];
const start=()=>({v:[0,0,0,0],on:{},red:{}});
function els(s){const b=(x,y,w,h,t,act,say,on)=>({k:'b',x,y,w,h,t,c:on?Y:G,act,say}),L=[],lst=(p,w)=>['list:'+p,w];
 const side=[['Camera\nControl',21,1,null,'This screen is open.'],['ON/OFF\nControl',71,0,'4-9','Switches for camera functions.'],['Auto\nSetup',121,0,'4-10','Automatic setup of the camera.'],['Format',171,0,'4-12','Video format of the camera.'],['Menu',271,0,'4-13','Menu of the camera or its control unit. Hold this button.'],['Name\nEntry',321,0,'4-14','Names of scene files and the camera.']];
 side.forEach(([t,y,on,p,w])=>L.push(b(6,y,60,40,t,p?'list:'+p:'say',w,on)));
 L.push({k:'t',x:399,y:20,t:'Camera Control',f:20,al:'center'});
 ['F1 : Empty','F2 : Flare ON/OFF','F3 : Var C.Temp ON/OFF','F4 : Auto Knee ON/OFF'].forEach((t,i)=>L.push({k:'t',x:600,y:15.5+20.1*i,t,f:13.4}));
 ['Video','Detail','D/C\nDetail','Color','D/C\nColor','System','Lens','Triax','Others'].forEach((t,i)=>L.push({...b(91+70*i,92,68,39,t,i?'list:4-'+i:'say',i?'Opens the '+t.replace('\n',' ')+' page.':'This page is open.',!i),flat:1}));
 [['Ped','Pedestal, the black level.'],['Black\nSet','Black set.'],['Flare','Flare.'],['Gamma','Gamma.'],['Gain','This group is open. The four knobs set the gain.'],['CSTM\nGamma','Custom gamma.'],['Shutter','Super V and the electronic shutter.'],['Black\nShade','Black shading.'],['White\nShade','White shading.'],['White\nClip','White clip.'],['Knee','Knee.']].forEach(([t,w],i)=>L.push(b(130+80*(i%6),i<6?185:243,70,40,t,i==4?'say':'list:4-0-'+i,w,i==4)));
 L.push({k:'r',x:640,y:172,w:155,h:122,c:'#8b8e90',r:4},{k:'r',x:644,y:176,w:147,h:114,c:'#55585a',r:3});
 [['W.Clip\nOFF','White clip'],['Matrix\nOFF','The matrix'],['Knee\nOFF','Knee correction'],['DTL\nOFF','Detail']].forEach(([t,w],i)=>L.push(b(i%2?725:649,i<2?185:243,61,40,t,'tog:'+t,`${w} is ${s.on[t]?'off':'on'}. Press to change it.`,s.on[t])));
 L.push({k:'r',x:100,y:313,w:530,h:20,c:'#fff',r:2},{k:'t',x:365,y:323.5,t:'Gain',f:13.4,al:'center',c:'#000'});
 L.push(b(180,351,70,40,'Gain','say','The knobs set the gain.',1),b(329,351,71,40,'AWB ch','list:4-0-4','The knob then chooses the white balance channel.'),b(640,350,60,39,'Offset','tog:Offset',s.on.Offset?'Off: the values are shown as they are.':'On: the values show how far they are from the stored value, in blue.',s.on.Offset),b(728,350,60,39,'RE RNG\nSTD','say','Shows how far a value moves in one turn of a knob: STD, or a smaller part of it as a fraction. The manual doesn\'t say what a press does.'));
 V.forEach((t,i)=>L.push({k:'e',x:80+169.7*i,y:418,w:119,h:52,t,v:s.v[i],i,act:'val:'+i,col:s.red[i]?'#ff4a3d':s.on.Offset?'#62a8ff':'#fff',say:'Press the number to choose it for Manual Set or Manual Clear. It turns red.'}));
 return L}
function draw(c,w,h,s){s=s||start();c.setTransform(w/800,0,0,h/480,0,0);const R=(x,y,W,H,f)=>{c.fillStyle=f;c.fillRect(x,y,W,H)};
 R(0,0,800,480,'#050505');R(73,0,727,131,'#4b4d50');R(0,0,73,480,'#3e5d86');
 const rr=(x,y,W,H,r)=>{c.beginPath();c.moveTo(x+r,y);c.arcTo(x+W,y,x+W,y+H,r);c.arcTo(x+W,y+H,x,y+H,r);c.arcTo(x,y+H,x,y,r);c.arcTo(x,y,x+W,y,r);c.closePath()};
 const tx=(t,x,y,f,col,al)=>{c.font=`600 ${f}px "DejaVu Sans Mono",Menlo,Consolas,monospace`;c.fillStyle=col;c.textAlign=al||'left';c.textBaseline='middle';String(t).split('\n').forEach((q,i,a)=>c.fillText(q,x,y+(i-(a.length-1)/2)*f*1.02))};
 for(const e of els(s)){if(e.k=='r'){c.fillStyle=e.c;rr(e.x,e.y,e.w,e.h,e.r);c.fill()}
  else if(e.k=='t')tx(e.t,e.x,e.y,e.f,e.c||'#fff',e.al);
  else if(e.k=='b'){c.fillStyle=e.c;rr(e.x,e.y,e.w,e.h,e.flat?1:3);c.fill();c.strokeStyle='#ffffffaa';c.lineWidth=1;c.stroke();tx(e.t,e.x+e.w/2,e.y+e.h/2+1,13.4,'#000','center')}
  else{c.fillStyle='#000';rr(e.x,e.y,e.w,e.h,3);c.fill();c.strokeStyle=Y;c.lineWidth=1.3;c.stroke();c.fillStyle=Y;c.fillRect(e.x,e.y,e.w,29);tx(e.t,e.x+e.w/2,e.y+15,13.4,'#000','center');tx(e.v,e.x+83,e.y+41,17,e.col,'right')}}
 c.setTransform(1,0,0,1,0,0)}
return {start,els,draw}})();
