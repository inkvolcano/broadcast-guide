/* The display of the BSH-300, from the operation manual (2nd edition, May 2014). p = PDF page. t = type: a, b or c. */
window.BSH_MANUAL='https://www.ikegami.com/dl/_en/f7c37321a0f736d4d96298c7680f6dee';
/* two lines of 16 places; longer texts are squeezed. st = {l:[line 1,line 2], c:[line, place, 1 = inverted]} */
window.BSH_LCD=(c,w,h,st)=>{c.fillStyle='#d9ddd8';c.fillRect(0,0,w,h);const L=st&&st.l;if(!L){c.fillStyle='#2a2f31';c.fillRect(0,0,w,h);return}
 c.textAlign='center';c.textBaseline='middle';L.forEach((s,r)=>{const n=Math.max(16,s.length),cw=w*.96/n,y=h*(.28+.46*r);c.font=`600 ${h*.4}px ui-monospace,Menlo,Consolas,monospace`;const k=Math.min(1,cw*.95/c.measureText('M').width);
  for(let i=0;i<s.length;i++){const x=w*.02+cw*(i+.5),u=st.c&&st.c[0]==r&&st.c[1]==i;if(u&&st.c[2]){c.fillStyle='#16191a';c.fillRect(x-cw/2,y-h*.21,cw,h*.42)}c.fillStyle=u&&st.c[2]?'#d9ddd8':'#16191a';c.save();c.translate(x,y);c.scale(k,1);c.fillText(s[i],0,0);c.restore();if(u&&!st.c[2])c.fillRect(x-cw*.45,y+h*.17,cw*.9,h*.035)}})};
/* what the manual gives per type: name of the channels, first address of the unit (menu picture), pages */
window.BSH_T={a:{ch:[1,2,3,4,5,6].map(n=>'OCP CH'+n),ip:210,pg:28},b:{ch:[1,2,3,4,5,6].map(n=>'BS CH'+n),ip:100,pg:33},c:{ch:['MCP CAM','OCP CH1','OCP CH2'],ip:200,pg:35}};
/* connection information, addresses as pictured on pages 23, 26 and 27 */
{const A='192.168.001.';window.BSH_NET={a:[1,2,3,4,5,6].map(n=>[['OCP'+n+' **',A+(199+n)],[['OCP'+n+' ** CONNECT',A+(n<3?209+n:219+n)]]]),
 b:[[['BS1 11',A+210],[['BS1 11 CONNECT 1/2',A+110],['BS1 11 CONNECT 2/2',A+111]]],...[2,3,4,5].map(n=>[['BS'+n+' 1'+n,A+(209+n)],[['BS'+n+' 1'+n+' CONNECT 1/1',A+(100+n*10)]]]),[['BS6 **',A+215],[['BS6','NOT CONNECT']]]],
 c:[[['MCP 11',A+223],[['MCP 11 CONNECT',A+100]]],[['OCP1 12',A+221],[['OCP1 12 CONNECT',A+210]]],[['OCP2 13',A+222],[['OCP2 13 CONNECT',A+211]]]]}}
window.BSH_TABS=t=>{const P=BSH_T[t].pg,a=t=='a',c=t=='c',pan=t!='b',I=(n,at,what,p,go,opts)=>({n,at,what,p:[].concat(p),go,opts:opts||''}),dt=c?3:a?2:1,ot=dt+1;
 const seq=c?'SEQUENCE: the addresses follow each other, starting from MCP. This also goes for the two ASSIGN lists. RANDOM: you set every channel by itself.':'SEQUENCE: the addresses follow each other from CH1, and you cannot change CH2 to CH6. RANDOM: you set every channel by itself.';
 return [
 {n:'Information',p:[23,24,a?25:c?27:26],what:'Turn MENU to choose a subject, press it to open it, and turn it to see more pages. CANCEL goes back one step.',items:[
  I('Initial screen','First screen','Shows the name, the type and the IP address of the unit.',[23,24],'i'),
  I('Temperature and power','ALARM INFO','OK, or NG when the temperature is abnormal or a power failure is found.',[23,24],'i.0.0','OK, NG'),
  I('Battery','ALARM INFO','OK, or NG when the battery voltage is low.',[23,24],'i.0.1','OK, NG'),
  I(pan?'Connected panels':'Connected base stations','NETWORK INFO.','One page for each rear connector, with the camera number and the address. ** means that nothing is connected. Press MENU to see '+(pan?'the base station or CCU':'the control panels')+' at the other end.',a?[23,25]:c?27:26,'i.1.0'),
  I('Software numbers','SYSTEM INFO.','Three pages: STR, CHECK-SUM and CPLD VERSION.',24,'i.2.0'),
  I('Working time','SYSTEM INFO.','How many hours the unit has run in total.',24,'i.2.3'),
  I('Date and time','SYSTEM INFO.','Shows the date and the time of the clock.',24,'i.2.5')]},
 {n:'Setup menu',p:[P,29,30,31],what:'Hold MENU for about 3 seconds. Turn it to choose, press it to open. In a setting, turn to move the underline, press to change the part, turn to the value and press again.',items:[
  I('IP address','NETWORK','The address of the unit itself. The first channel'+(c?', MCP CAM,':'')+' is the address on the initial screen. Choose another channel at the top right.',c?[35,36]:a?[28,29]:[33,34],'m.0.0','0 to 255 for each part'),
  I('Subnet mask','NETWORK','Sets the subnet mask of the unit.',c?[35,36]:a?[28,29]:[33,34],'m.0.1','0 to 255 for each part'),
  ...(c?[I('Camera addresses for the MCP','ASSIGN(BS/CCU)','The address for each camera, CAM01 to CAM50, that you select on the MCP.',[35,36],'m.1','0 to 255 for each part'),I('Base station for each OCP','ASSIGN(OCP)','The address of the base station or CCU for the panels on connectors 1 and 2.',[35,37],'m.2','0 to 255 for each part')]:a?[I('Base station for each panel','ASSIGN(BS/CCU)','The address of the base station or CCU for the panels on connectors 1 to 6.',[28,30],'m.1','0 to 255 for each part')]:[]),
  I('Date and time','DATE/TIME','Sets the clock. Move to SET and press to keep the change. CANCEL drops it.',[P,30,31],'m.'+dt),
  I('How addresses are set','OTHERS, IP ADDR. SETTING',seq,c?[35,37]:a?[28,31]:[33,34],'m.'+ot+'.0','SEQUENCE, RANDOM'),
  ...(c?[I('Last camera of the MCP','OTHERS, MCP CAMSEL END','The last channel that you can select on the MCP.',[35,37],'m.'+ot+'.1'),I('MCP serial control','OTHERS, MCP SERIAL CONT.','Must match CSU Serial Control in the panel configuration of the MCP-200.',[35,37],'m.'+ot+'.2')]:[]),
  I('Program update','PROGRAM UPDATE','Puts new firmware in the unit from a USB memory.',[P,31,32],'m.'+(ot+1),'CANCEL, START')]}]};
