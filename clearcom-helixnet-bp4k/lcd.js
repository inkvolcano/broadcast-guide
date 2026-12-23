/* The beltpack's display on a 128 x 64 raster. Only the three screens that Clear-Com pictures are drawn, all in the HelixNet for Arcadia user guide:
   the main screen (page 84), the Roles screen (page 84) and the balance screen (page 89). s.none = not pictured, so nothing is drawn. */
function hxLcd(g,w,h,s={}){
 const z=w/128,Yl='#ffe81a';g.setTransform(1,0,0,1,0,0);g.fillStyle='#050507';g.fillRect(0,0,w,h);if(s.none)return;g.setTransform(z,0,0,z,0,0);
 const R=(x,y,a,b,c=Yl)=>{g.fillStyle=c;g.fillRect(x,y,a,b)},T=(t,x,y,q=11,al='left',c=Yl,mw=200)=>{g.fillStyle=c;g.font='600 '+q+'px "Barlow Semi Condensed","Arial Narrow",Arial,sans-serif';g.textAlign=al;g.textBaseline='middle';g.fillText(t,x,y,mw)};
 if(s.scr=='roles'){T('HXIIBP4_a59209',4,7,10.5);['Local Config','Mark'].forEach((n,i)=>{const y=12+i*11,on=i==(s.role??1);if(on)R(2,y,122,11);T(n,4,y+6,10.5,'left',on?'#050507':Yl)});T('< back',3,50,10.5);return}
 if(s.scr=='bal'){const b=(x,y,v)=>{R(x,y,46,1);for(const d of [0,22,45])R(x+d,y-3,1,7);R(x+22+v*20-2,y-2,5,5)},B=s.bal||{L:-.18,R:.38};T('Balance',64,8,11.5,'center');b(16,20,B.L);T('1,3,PGM',66,20,10.5);R(4,32,120,1);T('2,4',46,46,10.5);b(66,46,B.R);return}
 const V=s.v||{1:.55,2:.55,3:.55,4:.55},q=s.pair||0,dim=(x,y,a,b)=>{for(let i=0;i<a;i++)for(let j=i%2;j<b;j+=2)R(x+i,y+j,1,1)};
 [[1,0,0],[2,64,0],[3,0,22],[4,64,22]].forEach(([n,x,y])=>{const act=(n>2)==!!q,f=Math.round(17*Math.max(.05,Math.min(1,V[n])));T('Channel '+n,x+27,y+11,11.5,'center',Yl,48);
  if(act){R(x+54,y+2,7,1);R(x+54,y+2,1,18);R(x+60,y+2,1,18);R(x+54,y+20-f,7,f)}else{for(let i=0;i<18;i+=2){R(x+54,y+2+i,1,1);R(x+60,y+2+i,1,1)}for(let i=0;i<7;i+=2)R(x+54+i,y+2,1,1);dim(x+54,y+20-f,7,f)}});
 R(0,21.5,128,1);R(0,43.5,128,1);R(63,0,1,44);R(20.5,44,1,20);R(106.5,44,1,20);
 for(const d of [1,-1]){const c=9.5;R(d>0?3:c+3.5,53.5,3.5,2);g.fillStyle=Yl;g.beginPath();g.moveTo(c,54.5);g.lineTo(c-d*5,50.5);g.lineTo(c-d*5,58.5);g.fill()}
 T('HBP4K Role',64,54.5,11.5,'center');T('LIM',117.5,54.5,10.5,'center');
}
