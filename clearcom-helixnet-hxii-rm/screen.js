/* Displays of the HelixNet stations, drawn after Clear-Com's photos of the HXII-RM and HXII-KB: channel name, level line, mute sign, LIM, signal bars and,
   on the speaker station, the name of the channel on the other page. In the menu only the picked line of the level is drawn, solid yellow. */
const HXN=['Channel 1','Channel 2','Channel 3','Channel 4'];
function hxScreen(g,w,h,s,i,rm){
 const Y='#f4ee3a',K='#050608',z=w/128,H=h/z;g.setTransform(1,0,0,1,0,0);g.fillStyle=K;g.fillRect(0,0,w,h);g.setTransform(z,0,0,z,0,0);
 const T=(t,x,y,q,al,c)=>{g.fillStyle=c;g.font='600 '+q+'px "Barlow Semi Condensed","Arial Narrow",Arial,sans-serif';g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y,118)};
 if(s.path){const t=s.path[i];if(!t)return;g.fillStyle='#ffc000';g.fillRect(0,H*.34,128,H*.32);T(t,5,H*.51,15,'left',K);return}
 const n=rm?i:i+(s.shift?2:0),v=s.v?.[n]??.5,y=H*.47;T(HXN[n],64,H*.2,14,'center',Y);g.fillStyle=Y;g.fillRect(14,y-.5,100,1);g.fillRect(12.6,y-5,1.5,10);g.fillRect(114,y-5,1.5,10);
 if(s.mute?.[n]){g.fillStyle=K;g.fillRect(50,y-8,28,16);g.fillStyle=Y;g.fillRect(52,y-2.6,4,5.2);g.beginPath();g.moveTo(55,y-2.6);g.lineTo(62,y-7);g.lineTo(62,y+7);g.lineTo(55,y+2.6);g.fill();g.strokeStyle=Y;g.lineWidth=2.2;g.beginPath();g.moveTo(66,y-3.5);g.lineTo(73,y+3.5);g.moveTo(73,y-3.5);g.lineTo(66,y+3.5);g.stroke()}
 else g.fillRect(14,y-2.6,100*v,5.2);
 const q=H*.82;if(!i){const x=rm?42:12;T('LIM',x,q,9.5,'left',Y);g.fillStyle=Y;for(let j=0;j<5;j++)g.fillRect(x+18+j*2.9,q+3.4-(2.6+j*1.1),2,2.6+j*1.1)}
 if(!rm)T(HXN[(n+2)%4],i?84:82,q,8.5,'center',Y)}
