/* The yellow front display. Drawn only as Clear-Com's documents show it:
   s.v 'home'  = power box, name, address (user guide pages 21 and 22, photos of the LQ-2W2)
   s.v 'list'  = up to three lines, the chosen one filled (pages 58 and 59)
   s.v 'press' = [Press to edit] page, s.v 'edit' = page that sets a number (page 58, 59) */
function lqScreen(g,w,h,s,M){
 const Y='#ffe81a',O='#ffd36a',K='#050607',z=w/128,H=h/z;g.setTransform(1,0,0,1,0,0);g.fillStyle=K;g.fillRect(0,0,w,h);g.setTransform(z,0,0,z,0,0);
 const T=(t,x,y,q,a='left',c=Y,mw=122)=>{g.fillStyle=c;g.font='600 '+q+'px "Barlow Semi Condensed","Arial Narrow",Arial,sans-serif';g.textAlign=a;g.textBaseline='middle';g.fillText(t,x,y,mw)},box=(x,y,a,b,t,fill)=>{g.strokeStyle=g.fillStyle=O;g.lineWidth=1.3;fill?g.fillRect(x,y,a,b):g.strokeRect(x,y,a,b);T(t,x+a/2,y+b/2+.5,11,'center',fill?K:O)};
 if(s.off)return;const v=s.v||'home';
 if(v=='home'){const R=M[0]=='r';if(R){box(4,4,56,16,'PSU1');box(68,4,56,16,'PSU2',s.psu2===0)}else s.poe?box(62,4,58,16,'PoE'):box(6,4,50,16,'PSU');
  T(M=='lq2w2'?'LQ 2W Device #1':M=='lq4w2'?'LQ 4W #1':M=='r4w8'?'LQ-R 4W #1':'Device name',64,33,14,'center',O);T('192.168.2.5',64,52,14,'center',O);return}
 if(v=='list'){const q=H/3,L=s.l||[],t=Math.max(0,Math.min(L.length-3,s.c-1));L.slice(t,t+3).forEach((x,i)=>{const n=t+i,on=n==s.c,y=i*q;if(on){g.fillStyle=Y;g.fillRect(0,y+.6,128,q-1.2)}const c=on?K:Y;T(x.t,7,y+q/2+.6,14,'left',c,104);if(x.m&&on)T('>',121,y+q/2+.6,14,'right',c)});return}
 if(v=='press'){T('[Press to edit]',64,H*.2,12,'center');g.fillStyle=Y;g.fillRect(0,H*.36,128,H*.3);T(s.t||'XX.XX.XX.XX',7,H*.52,14,'left',K);return}
 if(v=='edit'){T('L/R/E to select',64,H*.17,12,'center');for(let i=0;i<8;i++){const x=9+i*15.6,on=s.at==i;if(on){g.fillStyle=Y;if(s.ed){g.strokeStyle=Y;g.lineWidth=1.4;g.strokeRect(x-7,H*.34,14,H*.32)}else g.fillRect(x-7,H*.34,14,H*.32)}T(s.d[i]+(i%2&&i<7?'.':''),x,H*.51,13,'center',on&&!s.ed?K:Y)}for(const [t,x,a,n] of [['Save',7,'left',8],['Cancel',121,'right',9]]){const on=s.at==n;if(on){g.fillStyle=Y;g.fillRect(a=='left'?2:82,H*.72,a=='left'?34:44,H*.25)}T(t,x,H*.85,12,a,on?K:Y)}}
}
