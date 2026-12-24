/* The one-digit STATUS display. The shape of every sign follows the pictures in the manual, pages 12 to 19, and the same display of the DX121.
   Segments: a top, b right top, c right bottom, d bottom, e left bottom, f left top, g middle. */
const DXSEG={8:'abcdefg',c:'deg',o:'cdeg',0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',9:'abcdfg',A:'abcefg',b:'cdefg',C:'adef',d:'bcdeg',E:'adefg',F:'aefg',L:'def',H:'bcefg',P:'abefg',J:'abef',S:'bcdefg',r1:'d',r2:'dg',r3:'adg',' ':''};
function dxDigit(c,w,h,ch){c.setTransform(1,0,0,1,0,0);c.fillStyle='#0a0405';c.fillRect(0,0,w,h);const g=c.createLinearGradient(0,0,w,h);g.addColorStop(0,'#2c0207');g.addColorStop(1,'#3b0409');c.fillStyle=g;c.fillRect(w*.06,h*.05,w*.88,h*.9);
 const u=w/112,X=34,Y=39,W=44,H=74,t=9,on=DXSEG[ch]??'';c.setTransform(u,0,-.1*u,u,8*u,0);
 const hz=y=>[[X+3,y],[X+3+t/2,y-t/2],[X+W-3-t/2,y-t/2],[X+W-3,y],[X+W-3-t/2,y+t/2],[X+3+t/2,y+t/2]],vt=(x,y)=>[[x,y+3],[x+t/2,y+3+t/2],[x+t/2,y+H/2-3-t/2],[x,y+H/2-3],[x-t/2,y+H/2-3-t/2],[x-t/2,y+3+t/2]];
 const S={a:hz(Y),g:hz(Y+H/2),d:hz(Y+H),f:vt(X,Y),b:vt(X+W,Y),e:vt(X,Y+H/2),c:vt(X+W,Y+H/2)};
 for(const s in S){c.beginPath();S[s].forEach((p,i)=>i?c.lineTo(...p):c.moveTo(...p));c.closePath();c.fillStyle=on.includes(s)?'#ff2a2c':'#5a0a10';c.fill()}c.setTransform(1,0,0,1,0,0)}
