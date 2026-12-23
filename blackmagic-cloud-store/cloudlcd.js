/* Adds the home screen of Cloud Store Max and Ultra (manual pp. 9 and 25) to the display drawing of blackmagic-100g/lcd.js, which already draws the menus. st = {cloud:{n, used, of, ro}} */
{
const F='Lato,"Barlow",system-ui,sans-serif',old=window.IPC_LCD;
window.IPC_LCD=(c,W,H,st)=>{const q=st.cloud;if(!q)return old(c,W,H,st);const u=W/134;c.clearRect(0,0,W,H);c.fillStyle='#0a0f18';c.fillRect(0,0,W,H);c.fillStyle='#1d2735';c.fillRect(0,22*u,W,.7*u);
 c.textBaseline='middle';c.textAlign='center';c.fillStyle='#fff';c.font=`700 ${8.6*u}px ${F}`;c.fillText(q.n,W/2,13*u);
 c.font=`800 ${30*u}px ${F}`;c.fillStyle='#a04db5';c.textAlign='right';c.fillText(q.used||'2.82',W*.73,H*.62);c.textAlign='left';c.fillStyle='#fff';c.font=`700 ${8.4*u}px ${F}`;c.fillText('/ '+(q.of||'24TB'),W*.745,H*.52)};
}
