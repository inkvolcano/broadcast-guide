/* Explanations of the touch screens (pages 24 to 31 of the installation guide and the datasheet of the 30 key panel) and of the key lights (pages 34 and 35) */
window.TPT={scr:{
keys:'Ten keys on each screen. A thick frame marks an active key. The small slider shows the level of that key. The colours tell the key types apart.',
dial:'Number keys for a telephone line, with a field for the number.',
level:'The level of each key. Active sources have yellow text.',
audio:'Meters for the microphone, the extra microphone, and the main and extra sound.',
misc5:'Choose how the panel is connected. For a network panel choose Gemini/Ethernet or Auto Detect. Auto Detect uses the connection that is there.',
setup1:'The network settings now. The page changes by itself, for example when the network hands out an address.',
setup3:'Fixed: you enter the address yourself. DHCP: the network hands it out.',
setup4:'Address of the network gateway, and the subnet mask. Not used with DHCP.',
conn1:'Who this panel is at the moment. Error shows why a connection fails, such as a wrong password.',
conn2:'Choose the matrix by name or by IP address. By name is the preferred way.',
conn3:'Set the matrix (host), the identity of this panel (subscriber) and its password.',
shost:'The Gemini matrices that were found. Touch a box to choose one. Scan searches again.',
ssub:'The free places on that matrix. A place with a password has a star. A place in use is grey.',
ipad:'Type the address of the IP panel board in the matrix.',
subn:'Type a number from 1 to 32. It must belong to the slot of the board: the third slot has 17 to 24.',
pass:'Type the password that was set in Gateway. The green arrow gives small letters and numbers.'},
say:{key:'On the real panel this key calls or listens to the person on the label. What it does is set in the matrix.',dig:'The number goes into the field.',dial:'Dials the number.',del:'Removes the last digit.',lvl:'Changes the level of that key. The guide has no picture of the next step.',ptype:'Chooses this type. The guide shows all three marks lit in one picture, so the marks do not move here.',auto:'With Auto Detect on, the panel finds its connection by itself.',fixed:'Fixed is on. Enter the address below.',dhcp:'With DHCP, the network hands out the address. The guide advises this over fixed addresses.',ipedit:'A number keypad opens. The guide shows that keypad for the host address on page 30.',nopic:'The guide has no picture of that page.',back:'Back to the menu before this. The guide has no picture of it, so the main screen is shown.',scan:'Searches again. The first search can take about 30 seconds.',shift:'Shows small letters and numbers. The guide has no picture of those.'},
/* speak light, listen light: 0 off, 1 on, 2 slow, 3 medium, 4 fast */
tal:[['Talking',1,0,'This panel speaks to someone. Either side can have started it.'],['Talk light flashes slowly',2,0,'Only when the logic for On-Air Busy is set up.'],['Talk light flashes fast',4,0,'Talking was asked for, but it is blocked or it failed. For example, the other matrix is offline. You also see this while you assign keys.'],['Listening',0,1,'This panel listens to someone. You started it, or the other person calls you.'],['Listen light flashes slowly',0,2,'Only when the logic for Tally Holdup is set up.'],['Listen light flashes at medium speed',0,3,'Only when the logic for Signal Presence is set up.'],['Listen light flashes fast',0,4,'Listening was asked for, but it is blocked, muted or it failed. You also see this while you assign keys.'],['Talking and listening',1,1,'Both at the same time.'],['Talking, listen light medium',1,3,'You talk, and the listen light shows Signal Presence.'],['Talking, listen light fast',1,4,'You talk, but listening is blocked or failed.'],['Talk light fast, listening',4,1,'You listen, but talking is blocked or failed.']]};
