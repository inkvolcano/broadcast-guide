/* The four station displays. Normal view as in the photos on pages 19 and 24 of the user guide: name and level line.
   In the menu the guide does not say how many lines fit on a display, so only the picked line of each level is drawn, solid yellow as on page 103. */
const HMSN=['Stage Mngr','Spots PL','Production','Sound/MD'];
function hmsScreen(g,w,h,s,i){
 const Y='#ffe94a',K='#050608',z=w/128,H=h/z;g.setTransform(1,0,0,1,0,0);g.fillStyle=K;g.fillRect(0,0,w,h);g.setTransform(z,0,0,z,0,0);
 const T=(t,x,y,q,al,c)=>{g.fillStyle=c;g.font='600 '+q+'px "Barlow Semi Condensed","Arial Narrow",Arial,sans-serif';g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y,118)};
 if(s.path){const t=s.path[i];if(!t)return;g.fillStyle='#ffc000';g.fillRect(0,H*.36,128,H*.3);T(t,5,H*.52,15,'left',K);return}
 const v=s.v?.[i]??.5,y=H*.44;T(HMSN[i],64,H*.24,15,'center',Y);g.fillStyle=Y;g.fillRect(13,y-.6,102,1.2);g.fillRect(13,y-3,102*v,6);g.fillRect(11.6,y-6,1.5,12);g.fillRect(115,y-6,1.5,12)}
