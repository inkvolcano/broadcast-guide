/* Web screen of the AW-360B10: every item with its explanation, manual page (DVQP1395YA) and factory setting. Used by the list of the guide (WEB360_TABS) and by the practice copy (web.js). Own words. */
window.WEB360=(()=>{
const CAMS='CAM1, CAM2, CAM3, CAM4',SAVE='Save it with Save image quality setup, or it is lost when Parallax Correction goes back to Auto.';
const T=[
{id:'main',n:'Main screen',p:27,what:'What you see after you log in.',i:[
 ['Settings button','Opens the settings window, for everything except picture quality.',39],
 ['Camera name','The name you gave the unit in Settings, General.',[27,40]],
 ['LIVE','Shows that the picture is live.',27],
 ['Main area','The four pictures joined into one 360-degree picture.',[27,59],{w:'The picture appears only when a device is connected to VIDEO OUT, and only in the active window.'}],
 ['Stitching adjustment button','Shows the controls for the seams between the four pictures.',28],
 ['Exposure adjustment button','Shows the controls for gain and shutter speed.',31],
 ['White balance adjustment button','Shows the controls for the white balance.',34],
 ['Picture Display','Shows or hides the live picture. The live picture can make movement on the video output less smooth, so switch it off then.',[27,57],{o:'On, Off',f:'On, each time the unit starts'}],
 ['Load image quality setup','Opens the list with saved picture settings, to use one again.',38],
 ['Save image quality setup','Opens the list to save the picture settings.',37],
 ['Advanced adjustment tab','Opens or closes the table under the picture, with all values.',[27,30]]]},
{id:'stitch',n:'Stitching adjustment',p:28,what:'The seams between the four pictures. Leave it on automatic, unless a seam stays visible.',i:[
 ['Parallax Correction','Auto moves the seams by itself when people or things move. Off lets you set the area of each camera by hand.',[28,50,57],{o:'Auto, Off',f:'Auto',w:'Auto throws away your own values. A dark scene or one with little contrast can make Auto unsteady.'}],
 ['PAN','Moves the picture of the chosen camera left or right.',[29,30,49],{o:'CAM1 −145.0 to −125.0, CAM2 −55.0 to −35.0, CAM3 35.0 to 55.0, CAM4 125.0 to 145.0',w:SAVE}],
 ['TILT','Moves the picture of the chosen camera up or down.',[29,30,49],{o:'−20 to 20'}],
 ['ROLL','Turns the picture of the chosen camera.',[29,30,49],{o:'80 to 100'}],
 ['ZOOM','Makes the picture of the chosen camera larger or smaller.',[29,30,49],{o:'0.9 to 1.1'}],
 ['Offset X','Shifts the optical centre of the picture. Only in the table under the picture and in Settings, Camera.',[30,49],{o:'−100 to 100',w:'Page 30 calls X horizontal, page 49 calls it vertical.'}],
 ['Offset Y','Shifts the optical centre of the picture the other way.',[30,49],{o:'−100 to 100',w:'Page 30 calls Y vertical, page 49 calls it horizontal.'}]]},
{id:'exp',n:'Exposure adjustment',p:31,what:'How bright the picture is. From the factory one camera, the master, sets the level for all four.',i:[
 ['Master','The camera that sets the exposure for the whole picture. Only in Master Camera Mode, in the table under the picture.',32,{o:CAMS,f:'CAM2'}],
 ['Mode','Auto sets the level by itself. Manual lets you set shutter and gain.',[31,32,33],{o:'Auto, Manual',f:'Auto'}],
 ['Shutter','The shutter speed. Works only in Manual.',[31,32,33],{o:'1/30 to 1/12000 with NTSC, 1/25 to 1/12000 with PAL',w:'When lamps flicker or cause bands, choose 1/50, 1/60 or 1/100.'}],
 ['Gain','Makes the picture brighter electronically. Works only in Manual.',[31,32,33],{o:'0 dB to 30 dB',w:'More gain gives more noise.'}],
 ['Detail and Master buttons','Detail lets you set every camera on its own. Master goes back to one camera for all.',[32,33],{f:'Master Camera Mode',w:'Different settings per camera can make the seams visible.'}]]},
{id:'wb',n:'White balance adjustment',p:34,what:'The colour of the light. From the factory one camera, the master, sets it for all four.',i:[
 ['Master','The camera that sets the white balance for the whole picture. Only in Master Camera Mode, in the table under the picture.',35,{o:CAMS,f:'CAM2'}],
 ['Mode','Auto follows the light by itself. Manual lets you set it.',[34,35,36],{o:'Auto, Manual',f:'Auto'}],
 ['WB Set','Measures the white balance. Put something white in the middle of the red frame, then click Set.',[34,35,36],{w:'Works only in Manual.'}],
 ['B Gain','More or less blue. WB Set fills this in.',[35,36],{o:'The manual gives no range.'}],
 ['R Gain','More or less red. WB Set fills this in.',[35,36],{o:'The manual gives no range.'}],
 ['Detail and Master buttons','Detail lets you set every camera on its own. Master goes back to one camera for all.',[35,36],{f:'Master Camera Mode'}]]},
{id:'save',n:'Save and load picture settings',p:37,what:'Ten places for picture settings: exposure, white balance, Upside-down and all stitching values.',i:[
 ['Save','Choose a line, click Save, type a name of up to 64 characters and click OK.',37,{w:'Set the clock first, or the wrong time is saved with it.'}],
 ['Delete','Removes the chosen line.',37],
 ['Load','Choose a line in the load window and click Load to use it again.',38],
 ['Default','The first line. Load it to go back to the factory picture settings.',38]]},
{id:'general',n:'Settings: General',p:40,what:'Name, clock, reset and password.',i:[
 ['Camera Name','The name shown at the top of the web screen, up to 32 characters.',40,{f:'Panasonic360'}],
 ['Clock','Date and time of the unit, saved with your picture settings.',40,{o:'JAN/1/2000 00:00 to DEC/31/2037 23:59',f:'JAN/1/2017 00:00'}],
 ['Settings Reset','Puts the settings back to the factory settings.',40,{w:'Clock, user and password, Networks, Camera and the hour meter stay as they are. Switch the unit off and on afterwards.'}],
 ['Protect','The user name and password for the web screen. Log in again after you change them.',[26,41],{o:'User ID 1 to 32 characters, password 4 to 32 characters',f:'admin, 12345'}]]},
{id:'video',n:'Settings: Video Output',p:42,what:'The picture and sound on VIDEO OUT, and the frame rate of the web picture.',i:[
 ['Output Mode','The format on VIDEO OUT. Auto takes what the connected device can show.',42,{o:'Auto; with NTSC 3840×2160/29.97p, 1920×1080/59.94p, 1920×1080/29.97p; with PAL 3840×2160/25p, 1920×1080/50p, 1920×1080/25p',f:'Auto',w:'Switch the unit off and on after a change.'}],
 ['FPS','Frame rate of the picture in the web screen, which is 1240 × 620.',42,{o:'5p; 15p with NTSC, 12.5p with PAL',f:'5p'}],
 ['L CH','The microphone of the camera head that goes to the left channel.',[42,43],{o:'OFF, MC1, MC2, MC3, MC4',f:'MC2'}],
 ['R CH','The microphone of the camera head that goes to the right channel.',[42,43],{o:'OFF, MC1, MC2, MC3, MC4',f:'MC3',w:'The web picture has no sound.'}]]},
{id:'system',n:'Settings: System Mode',p:43,what:'50 or 60 Hz, and hanging the camera head upside down.',i:[
 ['Capture Mode','The system frequency. NTSC is 59.94 Hz, PAL is 50 Hz.',43,{o:'NTSC, PAL',f:'NTSC',w:'Switch the unit off and on after a change.'}],
 ['Upside-down','Turns the 360-degree picture over, for a camera head that hangs.',43,{o:'ON, OFF',f:'OFF',w:'The order of the cameras turns around. Left and right sound change places too, so check L CH and R CH.'}]]},
{id:'net',n:'Settings: Networks',p:44,what:'The network address. Connect again after a change. Hold FUNC on the unit for 10 seconds to get the factory address back.',i:[
 ['DHCP','ON lets the network give out the address.',44,{o:'ON, OFF',f:'OFF'}],
 ['IP Address(IPv4)','The address of the unit, when DHCP is off.',44,{f:'192.168.0.10'}],
 ['Subnet Mask','The size of the network, when DHCP is off.',44,{f:'255.255.255.0'}],
 ['Default Gateway','The address of the router. Use 0.0.0.0 when there is none.',45,{f:'192.168.0.1'}],
 ['DNS','Auto takes the DNS address from DHCP. With Manual you fill it in below.',45,{o:'Auto, Manual',f:'Manual'}],
 ['Primary Server Address','The first DNS server.',45,{f:'192.168.0.1'}],
 ['Secondary Server Address','The second DNS server.',45,{f:'Empty'}],
 ['Port','The port of the web screen. With another port than 80 you type it after the address, as in http://192.168.0.10:8000.',[25,45],{o:'1 to 65535, except 20, 21, 23, 25, 42, 53, 67, 68, 69, 110, 123, 161, 162, 554, 995, 10669, 10670 and 59000 to 61000',f:'80'}],
 ['Proxy','The address of a proxy server, if your network has one.',45,{f:'Empty'}],
 ['Protocol','http or the encrypted https. The port changes with it, to 80 or 443.',[46,47],{o:'http, https',f:'http',w:'An iPad cannot connect with https. The browser warns about the certificate, and the picture can be slower.'}]]},
{id:'camera',n:'Settings: Camera',p:49,what:'The same values as Stitching adjustment, per camera. Every change here sets Parallax Correction to Off.',i:[
 ['Camera Configuration','The camera you want to adjust.',49,{o:'1, 2, 3, 4'}],
 ['Offset','Shifts the optical centre of the picture.',49,{o:'X and Y −100 to 100',f:'Set per unit in the factory'}],
 ['ZOOM','Makes the picture larger or smaller.',49,{o:'0.9 to 1.1',f:'Set per unit in the factory'}],
 ['Posture On The Camera','PAN, TILT and ROLL of the camera.',49,{o:'PAN 20 degrees per camera, TILT −20 to 20, ROLL 80 to 100',f:'Set per unit in the factory'}],
 ['Default Data Set','Puts the values of all four cameras back to the factory values.',49]]},
{id:'stit',n:'Settings: Stitching',p:50,what:'How the four pictures are joined.',i:[
 ['Picture Shift','Moves the cameras along, so that another camera comes first at the left.',50,{o:'0 (1-2-3-4), 1 (2-3-4-1), 2 (3-4-1-2), 3 (4-1-2-3)',f:'0'}],
 ['Parallax Correction','The same choice as in Stitching adjustment.',50,{o:'Auto, Off',f:'Auto',w:'Auto resets the values on the Camera page.'}],
 ['Flare Mitigation','Reduces stray light from bright lamps or the sun.',50,{o:'0 (off) to 7 (strongest)',f:'4'}]]},
{id:'sd',n:'Settings: SD Card Format',p:51,what:'Formats the microSD cards in the camera head. You need them only for a firmware update.',i:[
 ['Format','Formats the card of that camera.',51,{w:'Everything on the card is erased. Do not switch off or take out the card meanwhile.'}]]},
{id:'info',n:'Settings: Product Info.',p:52,what:'Versions, and the place to update the firmware.',i:[
 ['Firmware Version, camera head','The version of each of the four cameras. Put the update on a microSD card in the slot of that camera, then click Update.',[52,53],{w:'All four cameras must get the same version. Format the card in the unit first.'}],
 ['Firmware Version, base unit','The version of the base unit. Click Update and choose the file on your computer.',[52,53],{w:'It takes about 40 minutes. Do not use or switch off the unit meanwhile. The lamp flashes green when it is ready.'}],
 ['MAC Address','The fixed network number of the unit.',52],
 ['OSS License Display','Shows the licences of the open source software.',52]]},
{id:'hour',n:'Settings: Hour Meter',p:53,what:'How long the devices have been on, up to 999999 hours.',i:[
 ['Camera Head','Hours of the camera head.',53],
 ['Base Unit','Hours of the base unit.',53]]}];
return T.map(t=>({...t,i:t.i.map(([n,what,p,o={}])=>({n,what,p,...o}))}));
})();
window.WEB360_TABS=()=>WEB360.map(t=>({n:t.n,p:t.p,what:t.what,items:t.i.map(x=>({n:x.n,what:x.what,p:x.p,warn:x.w,opts:[x.o,x.f&&'Factory setting: '+x.f].filter(Boolean).join('. '),go:t.id+'|'+x.n}))}));
