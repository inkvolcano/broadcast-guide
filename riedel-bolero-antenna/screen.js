/* The e-ink display of the Bolero antenna, 300 x 200, after the pictures in manual 3.1: main view and unpowered view (p. 174), System page 1/2 (p. 14).
   State: v = main, off, sys or txt (a page without a picture: stays blank). net = aes, chain or ring. */
window.BLA={W:300,H:200,init:()=>({v:'main',net:'aes'}),
 draw(c,w,h,s){s={...BLA.init(),...s};c.save();c.scale(w/300,h/200);const F='"Liberation Sans",Arial,sans-serif',K='#0c0d0d',P='#eceeed';c.fillStyle=P;c.fillRect(0,0,300,200);c.fillStyle=c.strokeStyle=K;c.textBaseline='alphabetic';
  const t=(q,x,y,z,a='left',o='')=>{c.font=`${o} ${z}px ${F}`;c.textAlign=a;c.fillText(q,x,y)},ln=(y,b=1.4)=>c.fillRect(4,y,292,b);c.lineWidth=1.4;c.strokeRect(4,4,292,192);
  const low=()=>{ln(160);c.strokeRect(7,171,71,19);c.fillRect(7,171,8,19);c.save();c.translate(13.4,188);c.rotate(-Math.PI/2);c.fillStyle=P;t('LIC',0,0,7,'left','700');c.restore();t('SA',17,185.5,13,'left','700');c.fillRect(35.5,171,1.2,19);t('PL',39,185.5,13,'left','700');c.fillRect(57.5,171,1.2,19);t('M',61,185.5,13,'left','700');t('V3.1.0',292,176,13,'right');t('192.168.41.150',292,191,13,'right')};
  if(s.v=='main'){t('73',12,34,31);ln(41);t('OTA',174,21,13,'left','700');t('NFC',174,36,13,'left','700');
   const x=227,y=22;for(const d of [-1,1])for(const r of [5,8,11]){c.beginPath();c.lineWidth=1.5;c.arc(x,y,r,d>0?-.75:Math.PI-.75,d>0?.75:Math.PI+.75);c.stroke()}c.beginPath();c.arc(x,y,2.6,0,7);c.fill();c.lineWidth=1.8;c.beginPath();c.moveTo(x,y);c.lineTo(x-5,y+13);c.moveTo(x,y);c.lineTo(x+5,y+13);c.stroke();t('55',242,29,17,'left','700');
   if(s.net=='chain'){c.fillRect(212,37.6,52,1.6);for(const q of [212,237,262.5])c.fillRect(q,35.4,1.6,5)}if(s.net=='ring'){c.lineWidth=1.6;c.beginPath();c.moveTo(219,7.5);c.lineTo(257,7.5);c.arc(257,22.5,15,-Math.PI/2,Math.PI/2);c.lineTo(219,37.5);c.arc(219,22.5,15,Math.PI/2,Math.PI*1.5);c.stroke()}
   t('Bolero-ANT',150,92,30,'center');t('Bolero-Net',150,135,20,'center');low()}
  if(s.v=='off'){t('73',12,34,31);ln(41);t('Bolero-Net',292,20,13,'right');t('Bolero-Ant',292,35,13,'right');t('SN: 3301006170085',150,150,14,'center');low()}
  if(s.v=='sys'){c.beginPath();c.moveTo(8,25);c.lineTo(20,13);c.lineTo(20,37);c.fill();t('System',147,34,27,'center');ln(46,2);t('1/2',9,63,15);[['Type','BL-ANT-1010-19G'],['Serial','3301006170085'],['MAC','00:19:7C:02:00:54'],['Package','V3.1.0'],['Main PCBA','2.0.0']].forEach((r,i)=>{t(r[0],103,85+i*20.5,15.5,'right');t(r[1],288,85+i*20.5,15.5,'right')});c.beginPath();c.moveTo(124,179);c.lineTo(180,179);c.lineTo(152,189);c.fill()}
  c.restore()}};
