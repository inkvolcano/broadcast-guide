/* What the status lights mean. t: [LED 1, LED 2]; b: blink speed; u: second colour of a two-colour flash. Source: FreeSpeak Edge for Eclipse user guide PUB-00281B, p. 81 to 83, 87, 17 and 22. */
const YEL='#ffd21a',PUR='#a94dff',BLU='#2f6bff',WHT='#ffffff',RED='#ff3a2c',LBL='#7fd0ff',GRN='#35d95a';
const TS=[
 {id:'boot',n:'Starting up',t:[BLU,BLU],d:'Both lights are steady blue. The transceiver starts up, which can take 3 minutes.',p:81},
 {id:'noconn',n:'No connection to the matrix',t:[WHT,0],b:1,d:'LED 1 flashes white. There is no connection to the Eclipse matrix. During the start this can take 2 minutes.',p:81},
 {id:'ptp',n:'Waiting for the network clock',t:[PUR,0],b:1,d:'LED 1 flashes purple. The transceiver looks for the network clock (PTP), up to 2 minutes.',p:81},
 {id:'ptpok',n:'Network clock found',t:[PUR,PUR],d:'Both lights are steady purple. The transceiver follows the network clock (PTP).',p:81},
 {id:'dfs',n:'Checking a channel for radar',t:[BLU,BLU],u:[PUR,PUR],b:1,d:'Both lights flash blue and purple, or blue and yellow. The transceiver checks a DFS channel for radar, 1 minute for each channel. You only see this if DFS channels are chosen.',p:81},
 {id:'sync',n:'Waiting for radio sync',t:[YEL,YEL],b:1,d:'Both lights flash yellow. The transceiver waits for radio sync, up to 2 minutes.',p:81},
 {id:'ready',n:'Ready',t:[YEL,YEL],d:'Both lights are steady yellow. Beltpacks can connect.',p:81},
 {id:'entered',n:'Standalone mode started',t:[YEL,YEL],d:'Both lights are steady yellow. Standalone mode is on: let go of the Mode button. The start can take 5 minutes.',p:82},
 {id:'alone',n:'Standalone mode, ready',t:[YEL,YEL],b2:1,d:'LED 1 is steady yellow and LED 2 gives a double flash. Two beltpacks can connect and talk to each other.',p:[22,82]},
 {id:'radar',n:'Radar found in a channel',t:[YEL,RED],b2:1,d:'LED 2 gives a double red flash. The transceiver has moved to its backup channel. Without a backup channel it stops working. The table does not say what LED 1 does; here it stays yellow.',p:[17,82]},
 {id:'hot',n:'Too hot',t:[RED,0],b:2,d:'LED 1 flashes red fast. The transceiver is too hot.',p:82},
 {id:'cold',n:'Too cold',t:[LBL,0],b:2,d:'LED 1 flashes light blue fast. The transceiver is too cold.',p:82},
 {id:'hw',n:'Hardware fault',t:[0,RED],b:2,d:'LED 2 flashes red fast. Something in the transceiver has failed.',p:82},
 {id:'file',n:'Update file found',t:[LBL,LBL],b:3,d:'Both lights flash light blue once a second, for 5 seconds. The USB stick with the update is accepted.',p:87},
 {id:'upd',n:'Update is running',t:[BLU,BLU],b:1,d:'Both lights flash blue. The new software is being installed.',p:82},
 {id:'updok',n:'Update finished',t:[GRN,GRN],b:1,d:'Both lights flash green. The update has worked.',p:[82,87]},
 {id:'upderr',n:'Update failed',t:[RED,RED],b:1,d:'Both lights flash red. The update has failed. Page 87 says steady red for an error during a USB update.',p:[82,87]}];
/* Mode button: how long you hold it, and the colour of LED 2 */
const HOLD=[[3,WHT,'white','Let go now and the transceiver shows itself: LED 2 flashes in changing colours.'],[6,GRN,'green','No function belongs to this step.'],[9,YEL,'yellow','No function belongs to this step.'],[12,RED,'red','Let go now to reset the transceiver.']];
