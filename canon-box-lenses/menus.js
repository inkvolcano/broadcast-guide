/* Settings of the information display, after the manual BT1-D005-C. p = page, def = start value, m = lenses that have it. */
{const AF=['uj122af'],IS=['uj122af','uj122','uj111','uj90','uj86','uj66','xj95t','xj95','xj80'],LK=['uj122','uj111'];
window.CBOX_MENUS=[
{n:'Top and Status',p:[8,9],what:'DISPLAY switches the screen on with the cursor on Status. The three Status pages only show things. Left and right change the page.',items:[
{n:'Status',p:[8,9],what:'Opens the three status pages. Nothing can be set there.',go:'top|1',k:'info'},
{n:'Setting',p:[8,10],what:'Opens the list with all settings.',go:'top|2',k:'menu'},
{n:'Support',p:[8,26],what:'Opens information about the lens and what is connected.',go:'top|3',k:'service'},
{n:'AF',p:[9],what:'Shows whether autofocus is on.',opts:'ON, OFF',go:'s1|AF:',m:AF},
{n:'Cafs',p:[9],what:'Shows whether CAFS is on. It keeps the size of the picture the same while you focus.',opts:'ON, OFF',go:'s1|Cafs:',k:'breathing'},
{n:'IS',p:[9],what:'Shows whether the image stabilizer is on.',opts:'ON, OFF',go:'s1|IS:',m:IS},
{n:'CamIf',p:[9],what:'Shows how the lens talks to the camera. Serial means that data goes both ways over the camera connection.',opts:'Parallel, Serial',go:'s1|CamIf:'},
{n:'IrisMode',p:[9],what:'Shows whether the iris is automatic or set by hand from the control unit.',opts:'Auto, Remote',go:'s1|IrisMode:'},
{n:'I-Ctl',p:[9],what:'Shows what controls the iris.',opts:'Camera, SwBox, PC, ---',go:'s2|I-Ctl:'},
{n:'Z-Ctl',p:[9],what:'Shows what controls the zoom. The picture in the manual shows D-dem, the table lists Demand.',opts:'Camera, Demand, PushPull, ---',go:'s2|Z-Ctl:'},
{n:'F-Ctl',p:[9],what:'Shows what controls the focus. The picture in the manual shows A-dem, the table lists Demand.',opts:'Camera, Demand, PushPull, ---',go:'s2|F-Ctl:'},
{n:'Indicator, Tally and VR-Out',p:[9],what:'Show whether the lamps on the indicator panel, the tally lights and the virtual output are on.',opts:'ON, OFF',go:'s3|Indicator:'},
{n:'F-Hold',p:[9],what:'Shows whether F-Hold is on. It keeps the zoom from going so far in that the picture gets darker than the f-number set at the control unit. It is switched with a demand.',opts:'ON, OFF',go:'s3|F-Hold:',k:'dark tele ramping'},
{n:'Mech.Lock',p:[9],what:'Shows whether the stabilizer is held still by its mechanical lock.',opts:'ON, OFF',go:'s3|Mech.Lock:',m:IS}]},
{n:'Setting',p:[10,25],what:'The first list under Setting. The cursor starts on the title. Set there goes back.',items:[
{n:'I-Gain',p:[10],what:'How strongly the automatic iris reacts.',opts:'01 (least) to 99 (most)',def:'50',warn:'Set it as high as it goes without the iris hunting. A reset does not change it.',go:'setting|I-Gain:',k:'auto iris gain hunting'},
{n:'RBF',p:[11],what:'Remote back focus: sets the back focus from the display.',opts:'000 (+ end of the F.B. knob) to 999 (− end)',warn:'Only on lenses with remote back focus. The manual does not say which lenses have it, and the start value is set at the factory. A reset does not change it.',go:'setting|RBF:',k:'back focus flange'},
{n:'Reset All',p:[25],what:'Puts the settings back to their start values. A few are kept, such as I-Gain, RBF, VR-Out and CamSeri.',opts:'y, n',go:'rall',k:'factory default'}]},
{n:'System',p:[11,14],what:'Lamps, tally, connections and the lens code.',items:[
{n:'Indicator',p:[11],what:'Switches the lamps on the indicator panel on or off.',opts:'ON, OFF',def:'ON',go:'system|Indicator:',k:'led panel dark'},
{n:'Tally',p:[12],what:'Switches the tally lights of the lens on or off.',opts:'ON, OFF',def:'ON',go:'system|Tally:',k:'on air red'},
{n:'Cafs',p:[12],what:'Keeps the angle of view the same while you focus.',opts:'ON, OFF',def:'ON',go:'system|Cafs:',k:'focus breathing'},
{n:'VR-Out',p:[12],what:'Switches the output for a virtual studio on. A reset does not change it.',opts:'ON, OFF',def:'OFF',go:'system|VR-Out:',k:'virtual tracking'},
{n:'CamSeri',p:[13],what:'Lets the lens recognise the serial connection of the camera by itself. OFF means analog control. A reset does not change it.',opts:'ON, OFF',def:'ON',go:'system|CamSeri:',k:'serial analog camera'},
{n:'TalBrtness',p:[13],what:'Brightness of the tally lights. The start value is set at the factory and not given.',opts:'01 (dimmest) to 99 (brightest)',go:'system|TalBrtness:',k:'tally brightness'},
{n:'LensCode',p:[13],what:'A number that the lens sends to the camera, so that some cameras can tell lenses apart. Set it only when the camera maker asks for it.',opts:'0000 to 1111, 16 codes',def:'0000',go:'system|LensCode:',k:'id binary'},
{n:'DemISLED',p:[14],what:'Chooses what the IS lamp on the zoom demand shows: the image stabilizer or Novel Look. Only lenses that have both offer the choice.',opts:'IS, Look, ---',def:'IS',go:'system|DemISLED:',k:'demand lamp'},
{n:'AUX.Conn',p:[14],what:'Chooses what the IS operation unit on the AUX. connector switches and shows.',opts:'IS, Look, ---',def:'IS',go:'system|AUX.Conn:',k:'sbj-is2 switch',warn:'The unit is an option.'}]},
{n:'AF',p:[15,16],m:AF,what:'The frame in which the autofocus looks for sharpness.',items:[
{n:'Steps',p:[15],what:'How far the frame moves at one time.',opts:'1 (least) to 9 (most)',def:'3',go:'af|Steps:',m:AF},
{n:'MoveSpeed',p:[15],what:'How fast the frame moves.',opts:'1 (slowest) to 9 (fastest)',def:'5',go:'af|MoveSpeed:',m:AF},
{n:'Size: Horz',p:[16],what:'Width of the frame.',opts:'-018 (smallest) to +015 (largest)',def:'000',go:'size|Horz:',m:AF},
{n:'Size: Vert',p:[16],what:'Height of the frame.',opts:'-020 (smallest) to +014 (largest)',def:'000',go:'size|Vert:',m:AF},
{n:'Size: ResetSize',p:[16],what:'Puts the size of the frame back.',opts:'y, n',go:'rsize',m:AF}]},
{n:'Zoom and Focus',p:[17,19],what:'How the servo zoom starts and stops, and how the demands feel.',items:[
{n:'Movement: Start',p:[17],what:'How the servo zoom starts.',opts:'00 (slow) to 99 (quick)',def:'50',go:'move|Start:',k:'soft start zoom'},
{n:'Movement: Stop',p:[17],what:'How the servo zoom stops when you let go.',opts:'00 (slow) to 99 (quick)',def:'50',go:'move|Stop:',k:'soft stop zoom'},
{n:'Movement: End',p:[17],what:'How the zoom stops at the end of its range.',opts:'00 to 99',def:'99',warn:'The picture in the manual shows 50 here, the list of start values says 99.',go:'move|End:'},
{n:'PreMovement: Start',p:[17],what:'How the zoom starts when it runs to a preset.',opts:'00 (slow) to 99 (quick)',def:'99',go:'pre|Start:',k:'preset frame'},
{n:'PreMovement: Stop',p:[17],what:'How the zoom stops at a preset.',opts:'00 (slow) to 99 (quick)',def:'91',go:'pre|Stop:',k:'preset frame'},
{n:'CurveMode: Demand',p:[18],what:'How the zoom speed grows while you turn an analog zoom demand further. At 1 it stays slow for longer in the first part, at 9 it speeds up sooner.',opts:'1 to 9',def:'5',go:'curve|Demand:',k:'zoom demand feel'},
{n:'CamMode',p:[18],what:'Evens out how the angle of view changes while you zoom.',opts:'0 (none) to 5 (most)',def:'0',go:'cam|CamMode'},
{n:'Control',p:[19],what:'What the zoom demand sets: the speed of the zoom or its position.',opts:'Sped, Posi',def:'Sped',go:'zoom|Control :',k:'speed position servo'},
{n:'Focus: Curve',p:[19],what:'How the focus follows the knob when it is controlled through the camera. STD is almost even. FAR gives finer control far away, NEAR close by. It does not work with serial data control.',opts:'STD, FAR, NEAR',def:'STD',go:'focus|Curve:',k:'focus demand sports studio'}]},
{n:'Iris',p:[20,21],what:'Iris gain and what the iris does with the 2x extender.',items:[
{n:'I-Gain: Auto',p:[20],what:'How strongly the automatic iris reacts. The same value as I-Gain in the Setting list.',opts:'01 to 99',def:'50',go:'igain|Auto:',k:'hunting'},
{n:'I-Gain: Remote',p:[20],what:'How strongly the iris reacts when it is set from the control unit.',opts:'01 to 99',def:'90',go:'igain|Remote:'},
{n:'Comp',p:[20],what:'Opens the iris when the 2x extender goes in, so that the picture stays as bright.',opts:'ON, OFF',def:'ON',warn:'The iris may not close completely then. If that happens, use Close.',go:'iris|Comp:',k:'extender compensation dark'},
{n:'Close',p:[21],what:'Lets the iris close completely with the 2x extender in. Only shown while Comp is ON.',opts:'ON, OFF',warn:'Set at the factory to suit the camera. Switch it off if the iris does not behave with your camera.',go:'iris|Close:',k:'black iris closed'}]},
{n:'IS',p:[21,23],m:IS,what:'The image stabilizer. DemISLED and AUX.Conn are the same settings as in System.',items:[
{n:'Mech.Lock',p:[21],what:'Holds the stabilizer still by force. A reset does not change it.',opts:'ON, OFF',def:'OFF',go:'is|Mech.Lock :',m:IS,k:'lock stabilizer'},
{n:'SwSetting',p:[22],what:'How the IS switch works. Alt: each press switches on or off. Mom: on as long as you hold it. A reset does not change it.',opts:'Alt, Mom',def:'Alt',go:'is|SwSetting:',m:IS,k:'toggle momentary'},
{n:'OffState',p:[22],what:'What the stabilizer does when the switch is off. OFF stops it, Std keeps it working in the standard way. A reset does not change it.',opts:'OFF, Std',def:'OFF',go:'is|OffState:',m:IS}]},
{n:'Look (NESD)',p:[23,24],m:LK,what:'Only on lenses with the NESD system. DemISLED and AUX.Conn are the same settings as in System.',items:[
{n:'OpeMode',p:[24],what:'Chooses what the two positions of the extender switch do. Std: 1x and 2x. L1-2x: Novel Look and 2x. 1x-L1: 1x and Novel Look.',opts:'Std, L1-2×, 1×-L1',def:'Std',go:'look|OpeMode',m:LK,k:'novel look extender switch'},
{n:'QuickClick',p:[24],what:'Switches Novel Look when you move the extender switch over and back quickly.',opts:'OFF, ON, ---',def:'OFF',warn:'Only while OpeMode is Std. It does not work with the extender switch of a camera (lens manual p. 25).',go:'look|QuickClick',m:LK,k:'novel look double click'}]},
{n:'Support',p:[26,29],what:'Information only.',items:[
{n:'Interface',p:[26],what:'Shows the kind of camera connection.',opts:'-S*, -B*',go:'support|Interface:'},
{n:'SerialNo.',p:[26],what:'Shows the serial number. The page is empty when none was stored.',go:'serial'},
{n:'LensModelNo.',p:[27],what:'Shows the name of the lens in two lines of 15 characters.',go:'lname'},
{n:'Firmware',p:[27],what:'Shows the firmware versions. How many lines there are depends on the lens.',go:'firm',k:'version'},
{n:'SMJ-Z and SMJ-F',p:[27,28],what:'Show which servo module drives the zoom and the focus.',opts:'F01, E01, EH1, D**, ---',go:'support|SMJ-Z:',k:'servo module'},
{n:'Demand',p:[28],what:'Shows the switches and knobs of a connected demand. Right and Left are as seen from the lens mount.',go:'demand|Right',k:'af demand response frame size'},
{n:'Func',p:[29],what:'Shows whether the lens can send the camera data against colour fringes (Chr-Abb) and dark corners (Lumi-Comp).',opts:'Available, None',go:'func',k:'chromatic aberration shading'},
{n:'Adjust',p:[26],what:'For service technicians only. The manual does not show what is in it.',go:'support|Adjust'}]}]}
/* XJ100x9.3B and XJ76x9B: settings from the display part of their shared manual, pages 109 to 120 at manualowl.com (300 + page). Read as text, so no pictures of the screens. */
window.CBOX_OLD=id=>({frame:'menu.html?m='+id,title:'Settings on the display',intro:'These are the settings of the information display of the '+(id=='xj76'?'XJ76x9B':'XJ100x9.3B')+', from its own manual. We could read the text, not the pictures, so there is no copy of the screen. The lamps and switches of the model do work.',tabs:[
{n:'Top',what:'DISPLAY switches the display on. The cursor buttons move, pressing the button confirms.',p:[409,410,411],items:[
{n:'IG',p:[411,351],what:'How strongly the automatic iris reacts.',opts:'01 to 99',def:'50',warn:'Set it as high as it goes without the iris hunting.',k:'iris gain hunting'},
{n:'CODE',p:[410,411],what:'Lens code, a number that the lens can send to the camera.',opts:'0000 to 1111',k:'lens code id'},
{n:'TAL',p:[414],what:'Lets the tally lights light or not.',opts:'ON, OFF',def:'ON',k:'tally on air red'},
{n:'IND',p:[416],what:'Switches the lamps on the indicator panel on or off.',opts:'ON, OFF',k:'indicator led panel'}]},
{n:'Iris',p:[413,414],items:[
{n:'I-Gain: Auto',p:[413],what:'Gain of the iris when it works automatically.',opts:'01 to 99',def:'50',warn:'A reset does not change it.',k:'auto iris hunting'},
{n:'I-Gain: Remote',p:[413],what:'Gain of the iris when it is set by hand from the control unit.',opts:'01 to 99',def:'90',k:'remote iris'},
{n:'Comp',p:[413],what:'Opens the iris by two stops when the 2x extender goes in, so that the picture does not get darker.',opts:'ON, OFF',k:'extender dark compensation'},
{n:'Close',p:[414],what:'Lets the iris close completely while the 2x extender is in. It only works with Comp ON.',opts:'ON, OFF',warn:'The start value is set at the factory and depends on the camera connection. Choose OFF when the iris does not work properly with your camera.',k:'iris close'}]},
{n:'Zoom',p:[414,415,416],items:[
{n:'Movement: Start',p:[414],what:'How the servo zoom starts.',opts:'00 (slow) to 99 (quick)',def:'50',k:'soft start zoom'},
{n:'Movement: Stop',p:[414],what:'How the servo zoom stops.',opts:'00 to 99',def:'50',k:'soft stop zoom'},
{n:'Movement: End',p:[414],what:'How the zoom stops at the end of its range.',opts:'00 to 99',def:'99',k:'end stop'},
{n:'PreMovement: Start and Stop',p:[415],what:'How the zoom starts and stops when it goes to a preset.',opts:'00 to 99',def:'99 and 91',k:'preset shot'},
{n:'CurveMode',p:[415],what:'How the zoom speed grows as you tilt the control of the demand further.',opts:'1 to 9',def:'4',k:'demand curve'},
{n:'CamMode',p:[416],what:'Corrects how the angle of view changes with the zoom control.',opts:'0 (none) to 5 (most)',k:'cam correction'},
{n:'Control',p:[416],what:'Speed servo or position servo for the zoom demand. Some lenses only show it.',opts:'Sped, Posi',k:'position servo speed'}]},
{n:'Focus and CAFS',p:[417],items:[
{n:'Curve',p:[417],what:'How the focus follows the knob of the demand. STD is even, FAR is finer for distant subjects, NEAR for close ones.',opts:'STD, FAR, NEAR',def:'STD',k:'focus demand curve'},
{n:'CAFS',p:[417],what:'Keeps the angle of view the same while you focus.',opts:'ON, OFF',def:'ON',k:'breathing'}]},
{n:'IS (stabilizer)',p:[418],items:[
{n:'MechaLock',p:[418],what:'Holds the stabilizer still with a mechanical lock.',opts:'ON, OFF',def:'OFF',k:'image stabilizer lock'},
{n:'SwSetting',p:[418,358],what:'The kind of IS switch. Alternate: one press on, one press off. Momentary: on as long as you hold it.',opts:'alternate, momentary',def:'alternate',k:'is switch button'},
{n:'OffState',p:[418],what:'What the stabilizer does while the IS switch is off: nothing, or work with the STD. characteristics.',opts:'OFF, Std',def:'OFF',k:'stabilizer off'}]},
{n:'Info',p:[419,420],items:[
{n:'Tally',p:[419],what:'Brightness of the tally lights. The start value is set at the factory and not given.',opts:'01 (dimmest) to 99 (brightest)',k:'tally brightness'},
{n:'Encoder',p:[419],what:'Sends the signals of zoom and focus out of the VIRTUAL connector.',opts:'ON, OFF',k:'virtual studio tracking vr'},
{n:'Initialize',p:[410,349],what:'Lets the lens find the position of zoom and focus by itself after power-up. OFF: the position is corrected when the lens passes a fixed point.',opts:'Zoom ON, OFF. Focus ON, OFF',def:'OFF',warn:'“Initialize Error!” means that a servo module is not fitted well or that something holds the lens. Solve it and switch the power off and on.',k:'initialise error e7'},
{n:'CamSeri',p:[419],what:'Lets the lens recognise the serial connection of the camera by itself. OFF means analog control.',opts:'ON, OFF',k:'serial analog camera'},
{n:'Adjust: Camera Fol',p:[420],what:'Adjusts the voltages for iris, zoom and focus that the lens sends to the camera.',opts:'-32760 to 32760',warn:'It asks for a password from the dealer or Canon. Write the old values down first: a reset does not bring them back.',k:'follow voltage service password'}]}
].filter(t=>id!='xj76'||!/^IS/.test(t.n))});
