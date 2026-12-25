/* Display of the Green-GO rack interfaces, drawn after the pictures in the section The user interface. 440 x 330 units = 44 x 33 mm. */
const IF0=(dev,x={})=>({dev,scr:'main',vals:{},...x});
function ifDraw(c,W,H,S){c.save();c.scale(W/440,H/330);
 if(S.scr=='menu'&&S.list){GGList(c,S.list.title,S.list.rows,S.list.sel);c.restore();return}
 const F=(t,x,y,col='#fff',s=33,max=210)=>{c.fillStyle=col;c.font=`400 ${s}px Arial,Helvetica,sans-serif`;c.textAlign='left';c.textBaseline='alphabetic';c.fillText(t,x,y,max)},R=(x,y,w,h,f)=>{c.fillStyle=f;c.fillRect(x,y,w,h)};
 R(0,0,440,330,'#010101');F(IFN[S.dev],14,39,'#fff',34,380);F('X',404,39,'#f20618',34);
 const P=IFP[S.dev],Y=[45,183];P.forEach(([n,i,o],k)=>{const x=k%2?224:6,y=Y[k>1?1:0],u=S.vals[`Port ${k+1}/Select User`]||n,m=S.vals[`Port ${k+1}/Mode`],w=k==2&&P.length==3?420:206;
  F(k+1,x+3,y+31,'#fce91f');F(m?m.replace(/ (active|passive)/,''):u,x+30,y+31,'#fff',33,w-32);
  [[i,64],[o,113]].forEach(([[ch,nm,l],yy],j)=>{F(ch,x+3,y+yy);F(nm,x+62,y+yy,'#fff',33,w==206?142:200);const by=y+yy+8,q=1.33,g=Math.min(l,69)*q;R(x+3,by,g,13,'#0c7d12');if(l>69)R(x+3+g,by,Math.min(l-69,28)*q+(j?0:0),13,'#ff9a0a');if(l>97)R(x+3+97*q+4,by,6,13,'#f20618');R(x+123,by-1,3.5,15,'#fff')})});
 R(6,43,428,4,'#1f3fff');R(6,181,428,4,'#1f3fff');R(216,45,4,P.length==3?138:279,'#1f3fff');c.restore()}
