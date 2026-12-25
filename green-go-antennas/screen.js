/* E-ink display of the Green-GO Stride, 212 x 104 dots, drawn after the pictures in the quick start guide. */
const SR0=(x={})=>({scr:'main',vals:{},...x}),SRLED=S=>S.scr=='disc'?'#35e06a':'#0b9a35';
function srDraw(c,W,H,S){c.save();c.scale(W/212,H/104);const main=S.scr!='menu'&&S.scr!='disc',bg=main?'#2b2d2e':'#d6d8d4',fg=main?'#eceeea':'#17191a',sel='#3a3c3d';
 const F=(t,x,y,s,al='center',w=700,max=200,col=fg)=>{c.fillStyle=col;c.font=`${w} ${s}px Roboto,Arial,Helvetica,sans-serif`;c.textAlign=al;c.textBaseline='middle';c.fillText(t,x,y,max)},R=(x,y,w,h,f=fg)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};R(0,0,212,104,bg);
 if(main){F('Stride 1',106,16,25);F('IP 169.254.96.69 - DHCP',106,38,14.5);R(0,50,212,1.2);R(105.5,50,1.2,27);F('My Config',52,64.5,15.5,'center',700,98);F('Stride 1',159,64.5,15.5,'center',700,98);R(70,77,71,1.2);R(70,77,1.2,27);R(140,77,1.2,27);F('Config',34,91.5,15.5);F('Menu',106,91.5,15.5);F('Pool',176,91.5,15.5);c.restore();return}
 R(0,78,212,1);R(71.5,78,1,26);R(142,78,1,26);F('Select',106.5,91.5,13,'center',400);for(const [x,d] of [[36,1],[177,-1]]){c.strokeStyle=fg;c.lineWidth=1.2;c.beginPath();c.moveTo(x,91.5+6*d);c.lineTo(x,91.5-6*d);c.moveTo(x-4.5,91.5-1.5*d);c.lineTo(x,91.5-6*d);c.lineTo(x+4.5,91.5-1.5*d);c.stroke()}
 if(S.scr=='disc'){F('Pool '+SRPOOL,106,15,15.5);F(SRPOOL,106,39.5,25);F('Discoverable: '+S.disc,106,63,15);c.restore();return}
 const {title,rows,sel:n,root}=S.list,vis=root?4:3,y0=root?0:20,top=Math.max(0,Math.min(n-(root?2:1),rows.length-vis));
 if(!root){c.font='700 15px Roboto,Arial,Helvetica,sans-serif';const w=Math.min(170,c.measureText(title).width),a=106-w/2-4;F(title,106,10.5,15,'center',700,170);for(const y of [6.5,13]){R(0,y,a,1);R(212-a,y,a,1)}}
 rows.slice(top,top+vis).forEach((t,i)=>{const y=y0+i*19.2,on=top+i==n;if(on)R(0,y+.3,212,18.6,sel);F(t,10,y+10.2,15,'left',700,196,on?'#f1f3ef':fg)});c.restore()}
