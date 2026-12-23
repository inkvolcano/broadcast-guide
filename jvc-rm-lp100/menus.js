/* What is on the touch screen of the JVC RM-LP100, from the instructions B5A-1936-00. go = screen or button in the working copy.
   src 'fw' = firmware notes B5A-4361-00 (V0310) and B5A-4601-00 (V0323). */
const I=(n,p,what,go,x={})=>({n,p,what,...(go?{go}:{}),...x});
const menuTabs=()=>[
{n:'Home screen',p:9,items:[
 I('VIEW',[9,12],'Normal use. Tap a position number and the camera moves there.','mode:VIEW'),
 I('STORE',[9,12],'Stores the current state of the camera under a position number.','mode:STORE'),
 I('DELETE',[9,12],'Erases a stored position.','mode:DELETE'),
 I('PT ACTIVE',9,'Turns pan and tilt with the control lever on or off.','pt',{opts:'On, Off'}),
 I('Position tab',[9,12],'The ten positions of the chosen group. A yellow number has a stored position.','tab:Position'),
 I('Position Group tab',[9,12],'Ten groups of ten positions. A yellow number has at least one stored position. The chosen group shows at the top right.','tab:Position Group'),
 I('CAM Group tab',[9,11],'Ten groups of up to ten cameras each, so up to 100 cameras.','tab:CAM Group'),
 I('CAMERA 1 to 10',[9,11,21],'Picks the camera to control. The chosen number changes colour. A camera that gets a tally signal looks different too.','home'),
 I('LIVE',9,'Sets all five controls at once: F1 AE LEVEL, F2 SPEED, F3 NONE, USER1 FOCUS, USER2 REC.','set:LIVE'),
 I('EXPOSURE',9,'Sets all five controls at once: F1 GAIN, F2 SHUTTER, F3 IRIS, USER1 EXPOSURE, USER2 STREAMING.','set:EXPOSURE'),
 I('WHITE BALANCE',9,'Sets all five controls at once: F1 WB R, F2 WB B, F3 NONE, USER1 WB, USER2 AWB TRIGGER.','set:WHITE BALANCE')]},
{n:'Knobs and buttons',p:12,items:[
 I('F1',[9,12],'What the F1 knob does.','assign:0',{opts:'WB R/B, AE LEVEL (factory), SPEED, SHUTTER, GAIN, IRIS, FOCUS, DETAIL'}),
 I('F2',[9,12],'What the F2 knob does.','assign:1',{opts:'WB R/B, AE LEVEL, SPEED (factory), SHUTTER, GAIN, IRIS, FOCUS, DETAIL'}),
 I('F3',[9,12],'What turning the control lever does.','assign:2',{opts:'NONE (factory), ZOOM, IRIS, FOCUS'}),
 I('USER1',[9,12],'What the USER1 button does.','assign:3',{opts:'EXPOSURE (factory), WHITE BALANCE, AWB TRIGGER, FOCUS (AUTO/MANU), STREAMING, REC'}),
 I('USER2',[9,12],'What the USER2 button does.','assign:4',{opts:'EXPOSURE, WHITE BALANCE, AWB TRIGGER, FOCUS (AUTO/MANU) (factory), STREAMING, REC'})]},
{n:'Functions',p:13,items:[
 I('EXPOSURE',13,'How the brightness is controlled. AUTO: all automatic. SHUTTER: you set the shutter. IRIS: you set the iris. MANUAL: you set iris, gain and shutter.','assign:3',{opts:'AUTO, SHUTTER, IRIS, MANUAL'}),
 I('AE LEVEL',14,'The brightness that automatic exposure aims for.','assign:0'),
 I('SHUTTER',13,'Shutter speed. Works when EXPOSURE is SHUTTER or MANUAL.','assign:1'),
 I('GAIN',14,'Electronic boost of the picture. Works when EXPOSURE is MANUAL.','assign:0'),
 I('IRIS',13,'Lens opening. Works when EXPOSURE is IRIS or MANUAL.','assign:0'),
 I('WHITE BALANCE',13,'FAW: always automatic. AWB: measured when you use AWB TRIGGER. 3200K and 5600K: fixed. MANUAL: you set red and blue.','assign:3',{opts:'FAW, AWB, 3200K, 5600K, MANUAL'}),
 I('WB R/B',13,'Red and blue gain. The range is -32 to +32 with AWB, and 0 to 255 with MANUAL.','assign:0'),
 I('AWB TRIGGER',13,'Measures the white balance once.','assign:3',{warn:'Only when the white balance mode is AWB.'}),
 I('SPEED',[11,12],'How fast the camera pans and tilts.','assign:1'),
 I('FOCUS',[11,12],'On F1, F2 or F3: focuses by hand. On USER1 or USER2: switches between AUTO and MANUAL.','assign:4'),
 I('ZOOM',11,'Zoom by turning the control lever. The more you turn, the faster it zooms.','assign:2'),
 I('DETAIL',14,'How strong the outlines in the picture are.','assign:0'),
 I('STREAMING',14,'Starts and stops streaming on the camera. A mark shows while it streams.','assign:4',{warn:'If it does not start, check the settings of the camera.'}),
 I('REC',11,'Starts and stops recording on the camera. RECORDING shows while it records.','assign:4',{warn:'If it does not start, check the settings of the camera.'})]},
{n:'SETTINGS',p:15,items:[
 I('Video > ALL CAMERAS',19,'Turns the picture of all cameras on or off.','all',{opts:'ON, OFF',warn:'Reaches only cameras in the same network. You cannot control a camera while its picture is off.'}),
 I('Video > CAMERA Group',19,'Turns the picture of one or more camera groups on or off.','group',{opts:'ON, OFF'}),
 I('Video > Single',19,'Turns the picture of one camera on or off.','single',{opts:'ON, OFF'}),
 I('MENU Control',[15,21],'Opens the menu of the chosen camera on its picture. Move with the control lever and confirm with ENTER.','menu'),
 I('Touch Screen Volume',15,'How loud the touch screen sounds.','function',{opts:'Standard is shown; the other choices are not in the manual'}),
 I('Brightness',15,'How bright the touch screen is.','function',{opts:'Standard is shown; the other choices are not in the manual'}),
 I('Power Save',15,'How long before the controller saves power. It does not do this while the settings are open.','function',{opts:'10min is shown; the other choices are not in the manual'}),
 I('Default Setting',15,'Restores the factory settings. Tap it so it turns yellow, tap ENTER, then switch the power off.','function'),
 I('Setting Data to or from USB',15,'Saves the settings on a USB stick in the SERVICE terminal, or reads them back.','function',{opts:'Import, Export',warn:'Format the stick as FAT32 or FAT16 first. The controller cannot do that.'}),
 I('Touch Screen',15,'Adjusts the touch panel. Follow the text on the screen.','touch'),
 I('Open Source License',22,'Shows the licence texts.','settings')]},
{n:'Network',p:20,items:[
 I('CAMERA REGISTRATION > AUTO',20,'Finds the cameras and gives them addresses that end in 100 and up. JVC recommends it. Tap CLOSE when it shows Completed.','camreg',{warn:'With more controllers in one network, only up to five can do this.'}),
 I('CAMERA REGISTRATION > MANUAL',20,'You type the address of each camera.','manual',{warn:'This does not change the address in the camera itself.'}),
 I('CAM Group and CAM No.',20,'The number that the camera gets on this controller.','manual'),
 I('IP Address (camera)',20,'The address of the camera. 0.0.0.0 removes the camera from the controller.','field:m0'),
 I('Port No. and Password',20,'Must be the same as in the camera. The factory values fit a KY-PZ100 with factory settings.','field:port'),
 I('CONTROLLER > IP Address',20,'The address of this controller.','controller',{opts:'192.168.0.2 (factory)'}),
 I('CONTROLLER > Subnet Mask, Default Gateway',20,'The other network values of this controller.','controller')]},
{n:'Newer firmware',note:'From JVC\'s firmware notes. These functions are not in the working copy.',items:[
 I('BRIGHT',[], 'For F1 and F2. It works with the KY-PZ400N, PZ200N, PZ200, PZ510N and PZ510. AE LEVEL and DETAIL do not work with those cameras.'),
 I('MASTER BLACK',[], 'For F1, F2 and F3. It works with the GY-HM200, HM250, HM660, HM850 and HM890 camcorders.'),
 I('TRACKING',[], 'For USER1 and USER2, with the KY-PZ510N and PZ510. Turns auto tracking on or off. A green TRACKING mark shows when it is on.',null,{opts:'ON, OFF'}),
 I('TRACKING MODE',[], 'For USER1 and USER2, with the KY-PZ510N and PZ510. You can change it only while TRACKING is off.',null,{opts:'STANDARD, AREA, STAGE, WIDE AREA, FINE ADJ.'}),
 I('LIVE with a camcorder',[], 'With a GY-HM camcorder, LIVE sets F2 to IRIS and F3 to MASTER BLACK. The rest is the same.')]}
];
