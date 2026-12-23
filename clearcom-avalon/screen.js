/* The display of the Avalon (480 x 128 dots), drawn after Clear-Com's front photo: two columns, the chosen line in blue.
   s.row: chosen line of the right column (0-4), s.stat 'off' = dark */
const AVM=['','IP:','Reboot Now','Reset To Default','Reset CCM Pass'];
function avScreen(g,w,h,s){
 const X=w/480,Y=h/128;g.setTransform(1,0,0,1,0,0);g.fillStyle='#000';g.fillRect(0,0,w,h);if(s.stat=='off')return;g.setTransform(X,0,0,Y,0,0);
 const T=(t,x,y)=>{g.fillStyle='#fff';g.font='500 19px "Noto Sans","Open Sans","Segoe UI",Arial,sans-serif';g.textAlign='left';g.textBaseline='middle';g.fillText(t,x,y)},
  arrow=(x,y,a)=>{g.fillStyle='#3ab3ee';g.beginPath();g.moveTo(x,y);g.lineTo(x+a-11,y);g.lineTo(x+a,y+12.5);g.lineTo(x+a-11,y+25);g.lineTo(x,y+25);g.closePath();g.fill()};
 arrow(1,1,228);T('Administration',21,14.5);g.fillStyle='#23495e';g.fillRect(233,1,1.5,127);
 AVM.forEach((t,i)=>{const y=1+i*25.2;if(i==(s.row||0))arrow(239,y,229);T(i?t:s.pw||'5014F02F',259,y+13.5);if(i==1)T(s.ip||'169.254.4.4',311,y+13.5)});
}
