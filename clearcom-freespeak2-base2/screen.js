/* The four station displays (128 x 64). Drawn only as the user guide shows them:
   s.mode 'key'  = normal view: name, level line, Call and Talk (picture on page 14)
   s.menu        = four columns of three rows, as in the menu pictures; null for a screen that no picture shows */
function b2Screen(g,w,h,s,i){
 const Y='#ffe81a',K='#050608',z=w/128,H=h/z;g.setTransform(1,0,0,1,0,0);g.fillStyle=K;g.fillRect(0,0,w,h);g.setTransform(z,0,0,z,0,0);
 const T=(t,x,y,q,al='left',c=Y,mw=120)=>{g.fillStyle=c;g.font='600 '+q+'px "Barlow Semi Condensed","Arial Narrow",Arial,sans-serif';g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y,mw)};
 if(s.none)return;if(s.menu){const c=s.menu[i];if(!c)return;const q=H/3;c.r.forEach((t,n)=>{const y=n*q;if(n==c.h){g.fillStyle=Y;g.fillRect(0,y+.8,128,q-1.6)}const f=n==c.h?K:Y;T(t,5,y+q/2+.5,14,'left',f,104);if(c.m?.[n])T(c.m[n],123,y+q/2+.5,14,'right',f);if(c.pick==n){g.strokeStyle=f;g.lineWidth=1.4;g.setLineDash([2.5,2.5]);g.strokeRect(2,y+2.6,124,q-5.2);g.setLineDash([])}});return}
 const v=s.v?.[i]??.55;T(['Production','Audio','Lighting','Tech'][i],64,H*.2,16,'center');g.fillStyle=Y;g.fillRect(16,H*.4-.6,96,1.2);g.fillRect(16,H*.4-2,96*v,4);g.fillRect(16,H*.4-5.5,1.6,11);g.fillRect(111,H*.4-5.5,1.6,11);T('Call',8,H*.72,14);T('Talk',120,H*.72,14,'right')}
