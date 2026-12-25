/* The display of the ICS-2002 and ICS-1802, copied from figures S1-1 to S1-3 on pages 34 and 35 of the operation manual.
   Sizes are in mm from the middle of the front panel, so the model and the practice page share one drawing. */
window.MPS=(()=>{
 const X0=-153.8,X1=69.8,Y0=27.2,Y1=-2.4,K=i=>-130.9+16.927*i,
 L=['DIR','','. NBC','. ABC','. CNN','','-PAR','-LON','-NYC','','RF-3',''],
 T=[['DIR'],['PRDCR'],['AUDIO'],['ANNCR'],['NEWS'],['VTR-3','VTR-2','VTR-1'],['-PAR'],['-LON'],['-NYC'],[],['RF-3'],['CAFE','GRNRM','RECPT','DOCK']];
 function draw(c,W,H,s={}){
  const q=W/(X1-X0),x=v=>(v-X0)*q,y=v=>(Y0-v)*q,INK='#f3f5ff',BG='#2a1fd6';
  c.fillStyle=BG;c.fillRect(0,0,W,H);c.fillStyle=c.strokeStyle=INK;c.lineWidth=Math.max(1,q*.28);
  const ln=(a,b,d,e)=>{c.beginPath();c.moveTo(x(a),y(b));c.lineTo(x(d),y(e));c.stroke()};
  ln(-139.3,Y0,-139.3,Y1);ln(63.7,Y0,63.7,Y1);ln(-139.3,21.6,63.7,21.6);ln(-139.3,15.9,63.7,15.9);
  c.textBaseline='middle';c.textAlign='left';const f=h=>c.font=`600 ${h*q}px "Barlow Semi Condensed",Barlow,Arial,sans-serif`,t=(v,a,b)=>c.fillText(v,x(a),y(b));
  f(3.9);
  if(s.win!=2)for(let i=0;i<12;i++){const a=i?K(i)-7.3:-135.6;if(L[i])t(L[i],a,18.8);T[i].forEach((v,j)=>{const b=-.5+j*4.4;if(s.asg&&!i&&!j){c.fillRect(x(a-.8),y(b+2.1),9.2*q,4.2*q);c.fillStyle=BG;t(v,a,b);c.fillStyle=INK}else t(v,a,b)})}
  if(s.msg){f(4.1);t(s.msg,-137.5,24.4)}
  /* symbols: loudspeaker, microphone, window */
  c.lineWidth=Math.max(1,q*.35);
  if(s.spk!==0){c.beginPath();[[65.1,17.6],[67,16.2],[68.3,16.2],[68.3,13],[67,13],[65.1,11.6]].forEach((p,i)=>i?c.lineTo(x(p[0]),y(p[1])):c.moveTo(x(p[0]),y(p[1])));c.closePath();c.moveTo(x(67),y(16.2));c.lineTo(x(67),y(13));c.stroke()}
  c.beginPath();c.arc(x(65.6),y(9.4),.6*q,0,7);c.moveTo(x(66),y(9));c.quadraticCurveTo(x(67.6),y(7.6),x(67.6),y(5));c.moveTo(x(66.4),y(5));c.lineTo(x(68.8),y(5));c.stroke();
  f(3.4);t('W',64.4,.6);f(2.6);t(s.win==2?'II':'I',67.7,1.9)}
 return{draw,K,L,T,w:X1-X0,h:Y0-Y1}})();
