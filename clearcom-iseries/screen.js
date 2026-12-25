/* Labels as on Clear-Com's photos of the i-1430E and i-1110E */
const IS_LAB=[['','ALL','DIR','TD','','SAT','STA-1','AUDIO'],['A-DIR','APROD','WCH-1','WCH-2','TECH1','TECH2','PROD','ENG'],['PGM-1','TEL 1','CONCE','A-DIR','PGM-2','TEL 1','CONCE','A-DIR'],['WCH-3','WCH-4','CAM-1','CAM-2','WCH-3','WCH-4','CAM-1','CAM-2']];
/* paper labels as on the photos of the i-1110E, i-1200E and i-1400E */
const IS_PAP=[['CLEAR','ALL','DIR','AUDIO','ANSWER','SAT','STA-1','ENG'],['A-DIR','APROD','WCH-1','WCH-2','TECH1','TECH2','PROD','LIGHT'],['PGM-1','TEL 1','CONCE','A-DIR','PGM-2','TEL 1','CONCE','A-DIR'],['WCH-3','WCH-4','CAM-1','CAM-2','WCH-3','WCH-4','CAM-1','CAM-2']];
/* two lines of 24 characters, yellow on black */
function isLCD(c,W,H,d){c.fillStyle='#0d0f05';c.fillRect(0,0,W,H);if(!d)return;const g=c.createLinearGradient(0,0,W,0);g.addColorStop(0,'#232a03');g.addColorStop(.5,'#2c3503');g.addColorStop(1,'#232a03');c.fillStyle=g;c.fillRect(W*.018,H*.1,W*.964,H*.8);
 c.fillStyle='#d6ec2c';c.textBaseline='middle';c.textAlign='center';c.font='700 '+H*.37+'px "Liberation Mono","Courier New",monospace';const cw=W*.0398,x0=W*.028;
 const L=d.l||[0,1].map(r=>[0,1,2,3].map(i=>String(d.k[r*4+i]||'').slice(0,5).padEnd(6)).join(''));
 L.forEach((t,r)=>[...t].forEach((ch,i)=>ch!=' '&&c.fillText(ch,x0+(i+.5)*cw,H*(r?.67:.34),cw*1.02)))}
function isPaper(c,W,H,l){c.fillStyle='#f3f4f4';c.fillRect(0,0,W,H);c.strokeStyle='#5b6066';c.lineWidth=3;c.beginPath();for(let i=1;i<4;i++){c.moveTo(W*i/4,0);c.lineTo(W*i/4,H)}c.moveTo(0,H/2);c.lineTo(W,H/2);c.stroke();c.fillStyle='#33383e';c.textAlign='center';c.textBaseline='middle';c.font='700 '+H*.27+'px Verdana,Arial,sans-serif';l.forEach((t,i)=>c.fillText(t,W*(i%4+.5)/4,H*(i>3?.77:.27),W*.235))}
