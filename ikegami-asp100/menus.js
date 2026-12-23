/* Menu screens of the monitor for the ASP-100, from its operation manual. p = PDF page. */
window.ASP_MANUAL='https://www.ikegami.com/dl/_en/4b9a5b74ae49da7ac999615f6af83bb2';
window.ASP_PRE=['SELECT FILE','CHANGE DATA','DISPLAY STATUS','COPY FILE','CHANGE FILE','LOCK FILE/DATA','AUTO WHITE BALANCE'];
window.ASP_AWB=['CALIBRATION','AWB (6500K)','AWB (9300K)','AWB (USER1)','AWB (USER2)','USER DATA EDIT','MEASUREMENT'];
{const I=(n,what,p,go,opts)=>({n,what,p:[].concat(p),go,opts:opts||''}),L='The manual of the ASP-100 only shows the name.';
window.ASP_TABS=[
{n:'Preset menu',p:[2],what:'Press PRESET on the monitor. ▲ and ▼ choose a line, ENT opens it, ESC leaves.',items:[
 I('1. SELECT FILE','The memory that you adjust. Choose it before you start.',2,'p.0','D65, D93, FILE1 to FILE8'),...[['2. CHANGE DATA',1],['3. DISPLAY STATUS',2],['4. COPY FILE',3],['5. CHANGE FILE',4],['6. LOCK FILE/DATA',5]].map(([n,i])=>I(n,L+(i==4?' It stands on AUTO in the picture.':''),2,'p.'+i)),
 I('7. AUTO WHITE BALANCE','Opens the menu for the probe.',2,'p.6')]},
{n:'Auto white balance',p:[5,6,7,4,3],what:'Menu 7 of the preset menu.',items:[
 I('1. CALIBRATION','Do this first, each time after you connect the probe. It takes about 30 seconds in the dark.',5,'a.0'),
 I('2. AWB (6500K)','Sets the white of the monitor to 6500 K. It takes 2 to 3 minutes. Target: x 0.313, y 0.329.',6,'a.1'),
 I('3. AWB (9300K)','The same for 9300 K. The manual gives no x and y for it.',6,'a.2'),
 I('4. AWB (USER1)','Sets the white to your own values of USER1.',7,'a.3'),
 I('5. AWB (USER2)','Sets the white to your own values of USER2.',7,'a.4'),
 I('6. USER DATA EDIT','Change the x and y of USER1 and USER2.',4,'a.5'),
 I('7. MEASUREMENT','Measures colour (x, y) and brightness (L).',3,'a.6')]}]}
