/* Canon RC-IP100: screens and settings from the user manual, in our own words. go = place in the practice screen, fw = firmware that added it. */
window.RCIP100_MENUS=[
{id:'home',n:'Main screen',p:6,what:'The screen for daily use. The left side shows what the knobs and USER buttons do, the right side has cameras, presets and more.',items:[
 {n:'VIEW',p:[6,12],what:'Mode for choosing cameras, recalling presets and playing traces.'},
 {n:'STORE',p:[7,9,10,12],what:'Mode for storing presets and recording traces.'},
 {n:'DELETE',p:[7,9,13],what:'Mode for deleting presets and traces.'},
 {n:'PT ACTIVE',p:[7,23],what:'Switches the control lever on or off. Firmware 1.40 added PTZF ONLY, which limits the controller to a few functions such as pan, tilt, zoom, presets and traces.',opts:'on, off, PTZF ONLY'},
 {n:'CAMERA/PRESET',p:[6,8,9],what:'Choose a camera or a preset with the numbers. Tap Group first to choose one of the 10 groups, and tap Group again to go back to the numbers.'},
 {n:'CAMERA CONTROL',p:[7,10],what:'White balance, gain or ISO, shutter, iris, focus, ND and sharpness of the chosen camera.'},
 {n:'TRACE',p:[7,10],what:'Records a camera move and plays it again. Works with IP cameras only.'},
 {n:'FUNC',p:[7,10],what:'More functions of the chosen camera. They are listed under FUNC.'},
 {n:'CAM Group',p:6,what:'Goes to the previous or next camera group.',opts:'1 to 10'},
 {n:'CAM Number',p:6,what:'Goes to the previous or next camera in the group.',opts:'1 to 10'},
 {n:'ENTER',p:6,what:'Confirms storing or deleting.'},
 {n:'SETTINGS',p:[6,11],what:'Opens the settings of the controller.'}]},
{id:'grp',n:'Function groups',p:[6,10],what:'Five ready sets of functions for the knobs and USER buttons. Tap one to use it, tap it again to stop.',items:[
 {n:'White Balance',p:10,what:'For setting the white balance.',opts:'F1 WB R:Gain, F2 WB B:Gain, F3 None, F4 PT Speed/None, USER1 White Balance Mode, USER2 WB Calibration'},
 {n:'Black Balance',p:10,what:'For setting the black level.',opts:'F1 Master Pedestal, F2 Black Gamma Level, F3 None, F4 PT Speed/None, USER1 None, USER2 None'},
 {n:'Black R/B',p:10,what:'For the red and blue in black.',opts:'F1 Master Black R, F2 Master Black B, F3 None, F4 PT Speed/None, USER1 None, USER2 None'},
 {n:'Speed',p:10,what:'For the focus and zoom speed.',opts:'F1 Focus Speed, F2 Zoom Speed, F3 None, F4 PT Speed/None, USER1 None, USER2 None'},
 {n:'Exposure/Focus',p:10,what:'For iris and focus.',opts:'F1 Focus, F2 Iris, F3 None, F4 PT Speed/None, USER1 One Shot AF, USER2 Shooting Mode'}]},
{id:'cust',n:'Button customization',p:[9,20,21],what:'Choose what each knob or button does. Tap it on the main screen, tap OK, choose a function and tap ENTER. Not every camera supports every function.',items:[
 ...['F1','F2'].map((n,i)=>({n,p:[9,20,21],what:'Function of the '+n+' knob. Factory setting: '+['Time (sec.)/Speed','Zoom Speed'][i]+'.',fn:'knob',d:['Time (sec.)/Speed','Zoom Speed'][i]})),
 {n:'F3',p:9,what:'Function of the knob on the control lever. Factory setting: None.',fn:'f3',d:'None'},
 {n:'F4',p:[9,20],what:'Function of the F4 knob. Factory setting: PT Speed/None.',fn:'f4',d:'PT Speed/None'},
 {n:'USER1',p:[9,20,21,22,23],what:'Function of the USER1 button. Factory setting: Speed Mode.',fn:'user',d:'Speed Mode'},
 {n:'USER2',p:[9,20,21,22,23],what:'Function of the USER2 button. Factory setting: Stop.',fn:'user',d:'Stop'}]},
{id:'cc',n:'Camera control',p:10,what:'Direct settings of the chosen camera. What you can change depends on the camera.',items:[
 {n:'White Balance',p:10,what:'AUTO switches automatic white balance. The arrows change the value.'},
 {n:'ISO/Gain',p:[10,21],what:'AUTO switches automatic gain. The arrows change the ISO or gain. It was called Gain before firmware 1.20.'},
 {n:'Shutter',p:10,what:'AUTO switches the automatic shutter. The arrows change the value.'},
 {n:'Iris',p:10,what:'Switches the automatic iris on or off.',opts:'AUTO on, off'},
 {n:'Focus',p:10,what:'Switches autofocus on or off.',opts:'AUTO on, off'},
 {n:'ND',p:10,what:'The arrows change the ND filter.'},
 {n:'Sharpness',p:10,what:'The arrows change the sharpness.'}]},
{id:'func',n:'FUNC',p:[10,20,21,22,23],what:'More functions of the chosen camera. The manual names them, but gives no options. What they do is in the manual of the camera.',items:[
 ...['Digital Zoom','D.Tele-Converter','Soft Zoom Control','PT Acceleration','Image Stabilizer','Focus limit','AF Mode','Face Detection AF','AF Speed','AF Response','AWB Response','AE Response','ND Filter Mode','Auto Slow Shutter','Flicker Reduction'].map(n=>({n,p:10})),
 {n:'Infrared',p:[10,20],what:'Called IR Cut Filter before firmware 1.10.'},
 ...['Wiper','Washer','AUX1','AUX2','AUX3','AUX4'].map(n=>({n,p:10})),
 {n:'Enhanced ND Filter',p:20,fw:'1.10'},{n:'Color Bars',p:20,fw:'1.10'},
 ...['Gain Boost','Face Detection AE','Eye Detection','AWB Lock','Shockless WB'].map(n=>({n,p:[20,21],fw:'1.20'})),
 {n:'Save',p:22,fw:'1.30',what:'Saves the settings of the camera in the camera. Works only in STORE mode.'},
 {n:'Auto Tracking',p:[22,23],fw:'1.40',what:'Starts or stops automatic tracking of a subject. Beside it are Status, Tracking Sensitivity, Display Size, Auto Zoom and Auto Select.'},
 {n:'Auto Loop',p:[22,23],fw:'1.40',what:'Starts or stops an automatic loop. Beside it are Auto Loop No. and Operation/Direction.'}]},
{id:'vid',n:'Settings: Video',p:15,what:'Switches the picture output of cameras on or off. Some cameras go to standby instead. You cannot control a camera while its output is off.',items:[
 {n:'ALL CAMERAS',p:15,what:'All cameras at once. Works only for cameras in the same network.',opts:'ON, OFF'},
 {n:'CAMERA Group',p:15,what:'One or more camera groups.',opts:'groups 1 to 10, ON, OFF'},
 {n:'Single',p:15,what:'One or more cameras in the same group.',opts:'group 1 to 10, camera 1 to 10, ON, OFF'}]},
{id:'mc',n:'Settings: MENU Control',p:[15,21],what:'Works the on-screen menu of the chosen camera. Use the control lever and the buttons to change a setting. Some cameras do not allow it.',items:[
 {n:'Onscreen',p:21,what:'Shows or hides the on-screen display of the camera.'},
 {n:'MENU',p:21,what:'Shows or hides the menu of the camera.'},
 {n:'Custom Picture',p:21,what:'Shows or hides the custom picture menu.'},
 {n:'Direct Setting Mode',p:21,what:'Lets you choose a direct setting of the camera.'},
 {n:'Assign 1 to 4',p:21,what:'Runs the function that the camera has on that Assign button.'},
 {n:'ENTER',p:21,what:'Confirms.'},{n:'Cancel',p:21,what:'Cancels.'}]},
{id:'fn',n:'Settings: Function',p:[11,20],what:'Settings of the controller itself. The version number is at the top right.',items:[
 {n:'Touch Screen Volume',p:11,what:'Volume of the sound when you touch the screen. The manual shows only the value Standard.'},
 {n:'Brightness',p:11,what:'Brightness of the screen. The manual shows only the value Standard.'},
 {n:'Power Save',p:11,what:'Time before the controller goes to power save. Touch the screen to wake it. It does not go to sleep while a settings screen is open. The manual shows the values Off and 10min.'},
 {n:'Default Setting',p:11,what:'Puts all settings back to the factory values. Tap it, tap ENTER and turn the power off.'},
 {n:'Func Group Clear',p:[11,20],what:'Puts the functions of the knobs and buttons back. The first version of the manual calls it Default Setting User.'},
 {n:'Imports',p:11,what:'Loads the settings from a USB drive in the SERVICE terminal.'},
 {n:'Exports',p:11,what:'Saves the settings to a USB drive in the SERVICE terminal.'},
 {n:'Pan Direction',p:20,fw:'1.01',what:'With Normal, tilting the lever to the right turns the camera clockwise.',opts:'Normal, Reverse'},
 {n:'Tilt Direction',p:20,fw:'1.01',what:'With Normal, tilting the lever toward you tilts the camera forward.',opts:'Normal, Reverse'},
 {n:'Zoom Direction',p:23,fw:'1.40',what:'Normal follows the T and W on the zoom lever. Reverse swaps them.',opts:'Normal, Reverse'}]},
{id:'reg',n:'Settings: Camera registration',p:16,what:'Adds cameras to the controller.',items:[
 {n:'AUTO',p:16,what:'Finds and adds up to 10 cameras in the network that work without a user name.'},
 {n:'Manual',p:16,what:'Adds a camera by its IP address.'},
 {n:'Serial Activate 1',p:16,what:'Makes the serial camera number 1 of group 1.'},
 {n:'Serial Activate 100',p:16,what:'Makes the serial camera number 10 of group 10.'},
 {n:'Serial Deactivate',p:16,what:'Stops using a serial camera.'}]},
{id:'man',n:'Settings: Manual registration',p:[16,22],what:'The address and login of one camera. Fill in what is set in the camera, then tap ENTER. This does not change the camera itself.',items:[
 {n:'CAM Group and CAM No.',p:16,what:'The number that the camera gets on the controller.',opts:'group 1 to 10, camera 1 to 10'},
 {n:'IP Address',p:16,what:'The address of the camera. 0.0.0.0 removes the camera from the controller.'},
 {n:'Port No.',p:16,what:'The port that is set in the camera.'},
 {n:'User',p:16,what:'The user name that is set in the camera.'},{n:'Password',p:16,what:'The password that is set in the camera.'},
 {n:'PT mode',p:22,fw:'1.30',what:'With On, pan and tilt are slowest when zoomed out and fastest when zoomed in, as the manual puts it. With Off, the speed stays the same.',opts:'On, Off'}]},
{id:'ctl',n:'Settings: Controller network',p:[7,16],what:'The network settings of the controller itself.',items:[
 {n:'IP Address',p:[7,16],what:'The address of the controller. Factory setting: 192.168.100.0.'},
 {n:'Subnet Mask',p:16,what:'The subnet mask of your network.'},{n:'Default Gateway',p:16,what:'The gateway of your network.'},{n:'Mac Address',p:16,what:'Shows the hardware address. You cannot change it.'}]},
{id:'oth',n:'Settings: Other',p:[11,14,18],what:'The other buttons on the SETTINGS screen.',items:[
 {n:'Touch Screen',p:11,what:'Adjusts the touch position. Follow the steps on the screen. USER2 stops it.'},
 {n:'Open Source License',p:18,what:'Shows the licences of the software in the controller.'}]}
];
{const K=['Focus','Iris','ISO/Gain','WB R:Gain','WB B:Gain','PT Speed','Focus Speed','Zoom Speed','Shutter Speed','Clear Scan','Slow(Second)','AGC Limit','AE Shift','Color Temperature','R Gain','B Gain','Sharpness:Level','Sharpness:Limit','Noise Reduction','Knee:Slope','Knee:Point','Knee:Saturation','Master Pedestal','Master Black R','Master Black B','Black Gamma Level','Black Gamma Range','Black Gamma Point','Color Matrix:Gain','Color Matrix:Phase','Color Matrix:R-G','Color Matrix:G-R','Color Matrix:B-R','Color Matrix:R-B','Color Matrix:G-B','Color Matrix:B-G','Time (sec.)/Speed','WB CC','Custom Picture','Spatial Filter','Frame Correlation','Shutter'];
window.RCIP100_FN={knob:K,f3:['Zoom','Iris','Focus','None'],f4:['Focus/One Shot AF','PT Speed/None','Time (sec.)/Speed'],user:['Shooting Mode','Iris','Shutter Mode','ISO/Gain','ND Filter','Metering Mode','None','One Shot AF','Focus Mode','White Balance Mode','WB Calibration','Rec','Preset Color Settings','Gamma','Color Space','Color Matrix','HLG Color','Noise Reduction','Knee-Activate','Knee-Automatic','Speed Mode','Stop','MENU Control','Preset Save Item','View Option','Preset Freeze','Create Thumbnail']};
for(const t of window.RCIP100_MENUS)for(const x of t.items){x.go=t.id+'|'+x.n;if(x.fn)x.opts=window.RCIP100_FN[x.fn].join(', ');if(x.fw)x.what=[x.what,'Added in firmware '+x.fw+'.'].filter(Boolean).join(' ')}}
