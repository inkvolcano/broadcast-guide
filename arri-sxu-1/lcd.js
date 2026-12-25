/* ARRI SXU-1 display, drawn after the pictures in the manual (p. 17 to 34). Used by the 3D model and by menu.html.
   s = {k:[4 key words], ch, ax, sig, lines, sel, val, top, pop, lim, klim, off} */
const SXLCD={
 home:{k:['CAL','MENU','LIMIT','K-LIM'],ch:'5',ax:'FOCUS',sig:'bars'},
 draw(g,w,h,s){const u=w/132,F='"Barlow Semi Condensed",Barlow,"Arial Narrow",Arial',BG='#a9bdb0',IK='#060807',bx=(x,y,W,H,c=IK)=>{g.fillStyle=c;g.fillRect(x*u,y*u,W*u,H*u)},tx=(t,x,y,z=12.4,c=IK,al='left')=>{g.font=`500 ${z*u}px ${F}`;g.fillStyle=c;g.textAlign=al;g.textBaseline='middle';g.fillText(t,x*u,(y+.6)*u,al=='center'?60*u:126*u)};
  bx(0,0,132,80,s.off?'#5c6862':BG);if(s.off)return;
  const Y=[24,40,56];
  if(s.lines)s.lines.forEach((t,i)=>{if(i==s.sel)bx(3,Y[i]-7.4,126,14.8);const [a,b]=[].concat(t);tx(a,4.5,Y[i],13,i==s.sel?BG:IK);if(b!=null)tx(b,Math.max(30,7.5+g.measureText(a).width/u),Y[i],13,i==s.sel?BG:IK)});
  else if(s.val!=null){if(s.top)tx(s.top,66,24,13,IK,'center');bx(3,32.6,126,14.8);tx(s.val,66,40,13,BG,'center')}
  else{if(s.sig=='bars')for(let i=0;i<4;i++)bx(12+i*5.4,35-(5+i*4),3.8,5+i*4);else if(s.sig)tx(s.sig,10,27,13);
   if(s.ch!=='')tx(s.ch,18,53,13,IK,'center');tx(s.ax,41,53,13);bx(113,22,5,2.6);bx(110,24.6,11,24);g.strokeStyle=BG;g.lineWidth=.8*u;g.strokeRect(111*u,25.6*u,9*u,22*u)}
  s.k.forEach((t,i)=>{const x=i%2?67.2:3,y=i<2?2.6:64;bx(x,y,61.8,13.4);const ic=i==2&&s.lim||i==3&&s.klim;tx(t,x+(ic?24:30.9),y+6.7,12.4,BG,'center');
   if(i==2&&s.lim){bx(x+42.5,y+2.4,15,8.8,BG);tx('lim',x+50,y+6.4,8.5,IK,'center')}
   if(i==3&&s.klim){g.strokeStyle=BG;g.lineWidth=1.5*u;g.beginPath();g.arc((x+52)*u,(y+6.7)*u,4.6*u,0,7);g.stroke();g.fillStyle=BG;g.beginPath();g.arc((x+52)*u,(y+6.7)*u,2.5*u,0,7);g.fill()}});
  if(s.pop){bx(10,22,112,32);tx(s.pop,66,38,13,BG,'center')}}
};
