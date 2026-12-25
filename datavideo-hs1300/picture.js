/* The pictures of the practice panel: sources, wipes, keys and the multiview. All drawn here, nothing from the manual except the layout of the multiview (places of the windows as in Datavideo's product photos of the HS-1300) and the wipe patterns (SE-1200MU manual, pages 27 and 28). */
const Pic=(()=>{
const W=384,H=216,mk=(w=W,h=H)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const rgb=(l,s,h)=>{h=((h%360)+360)%360;const v=l/100*255,m=v*(1-s/100),x=v-(v-m)*Math.abs((h/60)%2-1)*1-0,q=Math.floor(h/60),y=m+(v-m)*(1-Math.abs((h/60)%2-1));return [[v,y,m],[y,v,m],[m,v,y],[m,y,v],[y,m,v],[v,m,y]][q].map(Math.round)};
const css=a=>`rgb(${a.join()})`;
const back=['#0cc838','#2f6fb0','#a65a22','#6b3f94','#2a7d74','#8a8f96','#8c2f3c','#4c5a2a','#000','#3d4f8f','#7a6a2c','#59364f'];
/* one test picture per input. 1 has a green backdrop, 9 is white text on black */
function source(g,n,t){g.fillStyle=back[n-1];g.fillRect(0,0,W,H);
 if(n==1){g.fillStyle='#4a2c20';g.beginPath();g.arc(192,86,34,0,7);g.fill();g.fillStyle='#e9b48f';g.beginPath();g.ellipse(192,94,25,31,0,0,7);g.fill();g.fillStyle='#b3243a';g.beginPath();g.moveTo(112,216);g.quadraticCurveTo(120,136,192,132);g.quadraticCurveTo(264,136,272,216);g.fill()}
 else if(n==2){g.fillStyle='#9cc4e6';g.fillRect(0,0,W,110);g.fillStyle='#3d6b46';g.beginPath();g.moveTo(0,130);g.lineTo(90,60);g.lineTo(180,130);g.lineTo(280,74);g.lineTo(W,130);g.lineTo(W,H);g.lineTo(0,H);g.fill()}
 else if(n==9){g.fillStyle='#fff';g.font='700 34px Arial';g.textAlign='center';g.fillText('YOUR TITLE',192,150)}
 else{g.fillStyle='#ffffff22';for(let i=0;i<6;i++)g.fillRect(i*70-20,0,34,H)}
 if(n!=9){g.fillStyle='#fff';g.font='700 54px Arial';g.textAlign='left';g.fillText(n,18,60)}
 if(n!=9){g.fillStyle='#fff';g.beginPath();g.arc(330+Math.cos(t*2)*22,170+Math.sin(t*2)*22,7,0,7);g.fill()}}
/* region of the picture that comes in, t = 0..1 */
function region(n,t,w=W,h=H){const p=new Path2D,P=(...a)=>{a.forEach((q,i)=>i?p.lineTo(q[0]*w,q[1]*h):p.moveTo(q[0]*w,q[1]*h));p.closePath()},R=(x,y,a,b)=>P([x,y],[x+a,y],[x+a,y+b],[x,y+b]),u=t;
 const band=(f)=>f((1-u)/2,(1+u)/2);
 if(n==1)R(0,0,u,1);else if(n==2)R(0,0,1,u);
 else if(n==3)P([0,0],[2*u,0],[0,2*u]);else if(n==4)P([1,0],[1-2*u,0],[1,2*u]);
 else if(n==5)R(.5-u/2,0,u,1);else if(n==6)R(0,.5-u/2,1,u);
 else if(n==7)P([-.5-u,1.5],[-.5+u,1.5],[1.5+u,-.5],[1.5-u,-.5]);else if(n==8)P([-.5-u,-.5],[-.5+u,-.5],[1.5+u,1.5],[1.5-u,1.5]);
 else if(n==9){const e=1.5*u;P([-1,0],[e-.5,0],[e,.5],[e-.5,1],[-1,1])}else if(n==10){const e=1.5*u;P([0,-1],[0,e-.5],[.5,e],[1,e-.5],[1,-1])}
 else if(n==11){const e=1-1.5*u;P([2,0],[e+.5,0],[e,.5],[e+.5,1],[2,1])}else if(n==12){const e=1-1.5*u;P([0,2],[0,e+.5],[.5,e],[1,e+.5],[1,2])}
 else if(n==13||n==15){const d=n==13?1:-1,c=.5+d*.25,a=u*.75;P([c-a-d*.5,0],[c+a-d*.5,0],[c+a,.5],[c+a-d*.5,1],[c-a-d*.5,1],[c-a,.5])}
 else if(n==14||n==16){const d=n==14?1:-1,c=.5+d*.25,a=u*.75;P([0,c-a-d*.5],[0,c+a-d*.5],[.5,c+a],[1,c+a-d*.5],[1,c-a-d*.5],[.5,c-a])}
 else if(n==17)R(.5-u/2,.5-u/2,u,u);else if(n==18){R(.5-u/2,0,u,1);R(0,.5-u/2,1,u)}else if(n==19)P([.5,.5-1.34*u],[.5+.8*u,.5],[.5,.5+1.34*u],[.5-.8*u,.5]);
 else if(n==20){const e=u*.55;P([-.5-e,1.5],[-.5+e,1.5],[1.5+e,-.5],[1.5-e,-.5]);P([-.5+e,-.5],[-.5-e,-.5],[1.5-e,1.5],[1.5+e,1.5])}
 else if(n==21)R(.5-u/2,0,u,u);else if(n==22)R(1-u,.5-u/2,u,u);else if(n==23)R(.5-u/2,1-u,u,u);else if(n==24)R(0,.5-u/2,u,u);
 else if(n==25)R(0,0,u,u);else if(n==26)R(1-u,0,u,u);else if(n==27)R(1-u,1-u,u,u);else if(n==28)R(0,1-u,u,u);
 else if(n<32){const r=u*Math.hypot(w,h)/2,[a,b]=n==29?[1,1]:n==30?[2.3,1]:[1,1.38];p.ellipse(w/2,h/2,Math.max(0,r*a),Math.max(0,r*b),0,0,7)}
 else{const r=u*h*1.9,x=w/2,y=h/2+r*.12;p.moveTo(x,y+r*.5);p.bezierCurveTo(x-r*.95,y-r*.1,x-r*.5,y-r*.85,x,y-r*.35);p.bezierCurveTo(x+r*.5,y-r*.85,x+r*.95,y-r*.1,x,y+r*.5);p.closePath()}
 return p}
const thumbT=[0,.32,.36,.5,.5,.52,.56,.29,.29,.48,.67,.48,.67,.5,.44,.5,.44,.5,.28,.33,.44,.5,.5,.5,.5,.5,.5,.5,.5,.32,.32,.34,.38];
function thumb(c,n){c.width=144;c.height=64;const g=c.getContext('2d');g.fillStyle='#fff';g.fillRect(0,0,144,64);g.fillStyle='#0b50b8';g.fill(n==17||n>20&&n<25?(()=>{const q=new Path2D,x=n==22?90:n==24?0:45,y=n==21?0:n==23?22:11;q.rect(x,y,54,42);return q})():region(n,thumbT[n],144,64),'nonzero')}
/* colour wheel: red at the top, then clockwise yellow, green, cyan, blue */
const wheels={};function wheel(){if(wheels.c)return wheels.c;const c=mk(200,200),g=c.getContext('2d'),im=g.createImageData(200,200);for(let y=0;y<200;y++)for(let x=0;x<200;x++){const dx=x-100,dy=y-100,r=Math.hypot(dx,dy);if(r>94)continue;const q=rgb(100,Math.min(100,r/90*100),Math.atan2(dx,-dy)*180/Math.PI),i=(y*200+x)*4;im.data.set([...q,255],i)}g.putImageData(im,0,0);g.lineWidth=5;g.strokeStyle='#ffc400';g.beginPath();g.arc(100,100,95,0,7);g.stroke();return wheels.c=c}
return {W,H,mk,rgb,css,source,region,thumb,wheel}})();
