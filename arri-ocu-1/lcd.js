/* ARRI OCU-1 round touch display, drawn after the pictures in the manual (p. 23 to 33). Used by the 3D model and by menu.html.
   s = {scr:'motor'|'btn'|'sys'|'list'|'cal'|'pop', ax, val, sub, col, lo, hi, pos, keys, list, sel, hue, lock, flip, dim} */
const OCLCD={
 home:{scr:'motor',ax:'FOCUS',val:"2' 6.0''",sub:'1:1',col:'green',lo:.28,hi:.878,pos:.629},
 C:{blue:['#4aa3ff','#1d4470'],grey:['#c4c4c4','#5a5a5a'],green:['#00f000','#007800'],orange:['#e0b000','#6e5600'],red:['#ff1010','#5c0606'],off:['#000','#000']},
 draw(g,w,h,s){const R=w/2,F='"Barlow Semi Condensed",Barlow,"Arial Narrow",Arial',A=q=>(135.6+268.8*q)*Math.PI/180,tx=(t,x,y,z,c='#fff',b=500)=>{g.font=`${b} ${z*R}px ${F}`;g.fillStyle=c;g.textAlign='center';g.textBaseline='middle';g.fillText(t,R+x*R,R+y*R)};
  g.save();g.fillStyle='#000';g.fillRect(0,0,w,h);if(s.off){g.restore();return}
  if(s.flip){g.translate(w,h);g.rotate(Math.PI)}
  g.save();g.beginPath();g.rect(0,0,w,R*1.7);g.clip();
  if(s.scr=='list'){const n=s.list.length,Y=d=>d<0?-.42+(d+1)*.3:d>0?.36+(d-1)*.3:-.03;g.beginPath();g.arc(R,R,R,0,7);g.clip();g.fillStyle=s.hue||'#55b4ff';g.fillRect(0,R*.8,w,R*.34);for(let i=0;i<n;i++){const d=i-s.sel,y=Y(d);if(y<-1||y>.72)continue;tx(s.list[i],0,y,d?.19:.25,d?'#e8e8e8':'#000')}}
  else{const [c,d]=OCLCD.C[s.col]||OCLCD.C.green,ring=(a,b,q)=>{g.strokeStyle=q;g.lineWidth=.17*R;g.beginPath();g.arc(R,R,.915*R,a,b);g.stroke()};
   ring(A(-.1),A(1.1),d);ring(A(s.lo??0),A(s.hi??1),c);if(s.pos!=null){const a=A(s.pos);ring(a-.022,a+.022,'#000');ring(a-.012,a+.012,'#fff')}
   if(s.scr=='motor'){tx(s.ax,0,-.32,.2);tx(s.val,0,s.val=='No control'?.02:.03,s.val=='No control'?.2:.29,'#fff',s.val=='No control'?600:500);tx(s.sub,0,.42,.2)
    if(s.lock){g.fillStyle='#ff2020';g.fillRect(R*.92,R*.36,R*.16,R*.13);g.strokeStyle='#ff2020';g.lineWidth=.035*R;g.beginPath();g.arc(R*1,R*.36,R*.05,Math.PI,0);g.stroke()}}
   else if(s.scr=='btn'){g.save();g.beginPath();g.arc(R,R,.8*R,0,7);g.clip();g.fillStyle='#454545';g.fillRect(0,R*.75,w,R*.46);g.fillStyle='#0a0a0a';g.fillRect(R*.76,R*.75,R*.48,R*.46);g.restore();s.keys.forEach((t,i)=>{let z=.2;g.font=`500 ${z*R}px ${F}`;z*=Math.min(1,.44*R/g.measureText(t).width);tx(t,(i-1)*.52,-.02,z)})}
   else if(s.scr=='sys')tx('SYSTEM',0,0,.32);
   else if(s.scr=='cal'){tx('Swipe Up',0,-.52,.17,'#8d8d8d');tx('To Cal',0,-.3,.17,'#8d8d8d');tx('Calibrate!',0,0,.2);tx('Swipe Down',0,.32,.17,'#8d8d8d');tx('To Skip',0,.54,.17,'#8d8d8d')}
   else if(s.scr=='pop'){const L=s.val.length>12?[s.val.slice(0,s.val.lastIndexOf(' ')),s.val.split(' ').pop()]:[s.val];L.forEach((t,i)=>tx(t,0,(i-(L.length-1)/2)*.27,.21,'#fff',600))}}
  g.restore();if(s.dim){g.fillStyle=`rgba(0,0,0,${s.dim})`;g.fillRect(0,0,w,h)}g.restore()}
};
