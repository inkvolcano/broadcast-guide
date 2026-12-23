/* Settings of the lens display, after the manual BT1-D046-C. p = page. def = marked start value. */
window.CJ4K_MENUS=[
{
"n": "Top and Sub",
"p": [
12,
13
],
"what": "DISPLAY switches the screen on at the Top screen. Press the key to the right for the Sub screen, a quick list of 12 settings in two columns. On Sub, press the key in, choose with left and right, and press in again to confirm. A setting that you changed is underlined there.",
"items": [
{
"n": "Status",
"p": [
12,
20
],
"what": "Opens three pages that show what the lens is doing. Nothing can be set there.",
"go": "top|1",
"k": "info"
},
{
"n": "Setting",
"p": [
12,
22
],
"what": "Opens the seven pages with all settings: User, Switch, Preset, Iris, Zoom, Focus and System. Left and right change the page while the cursor is on the title.",
"go": "top|2",
"k": "menu"
},
{
"n": "Support",
"p": [
12,
45
],
"what": "Opens the pages with the serial number, lens name, firmware and logs.",
"go": "top|3",
"k": "firmware service"
},
{
"n": "[IG] Auto iris gain",
"p": [
13,
14
],
"what": "How strongly the automatic iris reacts. The same value holds for all users.",
"opts": "01 (least) to 99 (most)",
"def": "50",
"go": "sub|1",
"warn": "Too high a value can make the iris ring hunt back and forth. Watch the ring while you set it.",
"k": "gain auto iris hunting"
},
{
"n": "[person] User",
"p": [
13,
14
],
"what": "Chooses whose settings are in use. Changes made as TEMP are lost when you change user or switch the lens off. Users 1, 2 and 3 keep theirs.",
"opts": "TEMP, 1, 2, 3",
"def": "1",
"go": "sub|2",
"warn": "Shows Lock when the settings are locked.",
"k": "user preset profile"
},
{
"n": "(A) AUX switch",
"p": [
13,
15
],
"what": "Gives the AUX switch its job. VTR and RET do what their names say. Fr1P and Fr2P go to framing preset 1 or 2 at the preset speed, Fr1F and Fr2F at the highest speed. Sped is the speed preset, Shtl the shuttle shot.",
"opts": "VTR, RET, RET2 to RET8 (only when RET2-8 is ON), Fr1P, Fr1F, Fr2P, Fr2F, Sped, Shtl, NON",
"def": "Fr1P",
"go": "sub|3",
"k": "assign button"
},
{
"n": "(V) VTR switch",
"p": [
13,
15
],
"what": "Gives the VTR switch its job.",
"opts": "VTR, RET, RET2 to RET8 (only when RET2-8 is ON), Fr1P, Fr1F, Fr2P, Fr2F, Sped, Shtl",
"def": "VTR",
"go": "sub|4",
"k": "assign button record"
},
{
"n": "(AM) Iris A/M switch",
"p": [
13,
16
],
"what": "Decides what the A and M positions of the iris switch do.",
"opts": "Norm (A auto, M by hand), Reve (the other way round), Auto (always auto), Manu (always by hand)",
"def": "Norm",
"go": "sub|5",
"k": "iris manual auto"
},
{
"n": "(R) RET switch",
"p": [
13,
16
],
"what": "Gives the RET switch its job.",
"opts": "VTR, RET, RET2 to RET8 (only when RET2-8 is ON), Fr1P, Fr1F, Fr2P, Fr2F, Sped, Shtl",
"def": "RET",
"go": "sub|6",
"k": "assign button return video"
},
{
"n": "(A1) AUX1 switch",
"p": [
13,
17
],
"what": "Gives switch AUX1 on a connected zoom demand its job.",
"opts": "VTR, RET, RET2 to RET8 (only when RET2-8 is ON), Fr1P, Fr1F, Fr2P, Fr2F, Sped, Shtl, NON",
"def": "Shtl",
"go": "sub|7",
"k": "assign zoom demand"
},
{
"n": "(A2) AUX2 switch",
"p": [
13,
17
],
"what": "Gives switch AUX2 on a connected zoom demand its job.",
"opts": "VTR, RET, RET2 to RET8 (only when RET2-8 is ON), Fr1P, Fr1F, Fr2P, Fr2F, Sped, Shtl, NON",
"def": "Fr1P",
"go": "sub|8",
"k": "assign zoom demand"
},
{
"n": "[I-Tq] Iris torque",
"p": [
13,
18
],
"what": "How heavy the iris ring feels when you turn it by hand.",
"opts": "H (heavy), L (light)",
"def": "H",
"go": "sub|9",
"k": "iris ring stiff"
},
{
"n": "[Trk] Zoom track",
"p": [
13,
18
],
"what": "Switches the zoom track function on or off.",
"opts": "ON, OFF",
"def": "OFF",
"go": "sub|10",
"k": "zoom limit range"
},
{
"n": "[Copy] Copy settings",
"p": [
13,
19
],
"what": "Shortcut to the Copy page of the User settings.",
"go": "sub|11",
"k": "copy user"
},
{
"n": "[Z.M.] Zoom curve",
"p": [
13,
19
],
"what": "Shortcut to the CurveMode page of the Zoom settings.",
"go": "sub|12",
"k": "zoom response"
}
]
},
{
"n": "Status",
"p": [
20,
21
],
"what": "Three pages that only show things: Status, Control and Position. Left and right change the page from any line. The values in the practice screen are the ones in the manual pictures.",
"items": [
{
"n": "CamIf",
"p": [
20
],
"what": "Shows how the lens and camera talk to each other.",
"opts": "Serial (digital), Parallel (analog control)",
"go": "status|1",
"k": "camera connection serial"
},
{
"n": "IrisMode",
"p": [
20
],
"what": "Shows how the iris is controlled now.",
"opts": "Auto, Remote, Manual",
"go": "status|2",
"k": "iris"
},
{
"n": "F-Hold",
"p": [
20
],
"what": "Shows whether the zoom range is limited to keep the picture from getting darker than the F-number set at the camera control unit.",
"opts": "ON, OFF",
"go": "status|3",
"warn": "It can only be switched with a zoom demand.",
"k": "f-drop ramping"
},
{
"n": "Control: Iris",
"p": [
20
],
"what": "Shows what controls the iris.",
"opts": "Camera, Manual, PC, --- (nothing, or no servo)",
"go": "control|1"
},
{
"n": "Control: Zoom",
"p": [
20
],
"what": "Shows what controls the zoom. Ssaw/Dem also appears without a demand, as long as electric control is possible.",
"opts": "Camera, Manual, Ssaw/Dem, PC, Demand, ---",
"go": "control|2"
},
{
"n": "Control: Focus",
"p": [
20
],
"what": "Shows what controls the focus.",
"opts": "Camera, Manual, PC, Demand, ---",
"go": "control|3"
},
{
"n": "Position: Iris",
"p": [
21
],
"what": "Shows the F-number of the iris.",
"opts": "F and two digits, three at the largest aperture",
"go": "position|1"
},
{
"n": "Position: Zoom",
"p": [
21
],
"what": "Shows where the zoom ring stands, as a number.",
"opts": "0000 to 9999",
"go": "position|2"
},
{
"n": "Position: Focus",
"p": [
21
],
"what": "Shows where the focus ring stands, as a number.",
"opts": "0000 to 9999",
"go": "position|3"
}
]
},
{
"n": "User",
"p": [
22,
28
],
"what": "Choose, copy, reset or lock the stored settings.",
"items": [
{
"n": "User No.",
"p": [
22
],
"what": "Chooses whose settings are in use. TEMP is for trying things out: it goes back to the start values when you change user or switch the lens off.",
"opts": "TEMP, 1, 2, 3",
"def": "1",
"go": "user|1",
"k": "profile operator"
},
{
"n": "Copy: UserCopy",
"p": [
22
],
"what": "Copies the settings of the user in use to another user.",
"opts": "Copy to 1, 2 or 3, then y or n",
"go": "copy|1",
"warn": "Nothing is copied until you choose y and press the key in. Copying is not possible while the settings are locked.",
"k": "copy settings"
},
{
"n": "Copy: USB Device, Export",
"p": [
23,
25
],
"what": "Writes the settings of a user to a USB flash drive, in one of six files. The files are called DUdataA.bin to DUdataF.bin and stand in the root of the drive.",
"opts": "User1, User2, User3 (or TEMP), file A to F",
"go": "usb|1",
"warn": "Do not take the drive out or switch the lens off while it copies.",
"k": "save backup usb stick"
},
{
"n": "Copy: USB Device, Import",
"p": [
24,
25
],
"what": "Reads settings from a USB flash drive into a user. Only files in the root of the drive with a name such as DUdataA.bin are found. --- means that there are none.",
"opts": "User1, User2, User3 (or TEMP), file A to F",
"go": "usb|2",
"warn": "Not possible while the settings are locked. If a file gives a switch the job RET2 to RET8 while RET2-8 is OFF, that setting goes back to its start value.",
"k": "load restore usb stick"
},
{
"n": "ResetData: User",
"p": [
26
],
"what": "Puts the settings of the user in use back to the start values. Iris gain, virtual output and camera serial communication keep their values.",
"opts": "y, n",
"go": "resetd|1",
"k": "factory default reset"
},
{
"n": "ResetData: AllUsers",
"p": [
26
],
"what": "Puts the settings of all users back to the start values, with the same exceptions.",
"opts": "y, n",
"go": "resetd|2",
"k": "factory default reset"
},
{
"n": "Access",
"p": [
27,
28
],
"what": "Locks or unlocks all settings with a password of up to 8 characters. While locked, you can still change the stored presets, the zoom track and the auto iris gain.",
"opts": "Unlock, Lock",
"def": "Unlock",
"go": "user|4",
"warn": "Write the password down. If you forget it, only a Canon dealer or sales representative can help.",
"k": "lock password protect"
}
]
},
{
"n": "Switch",
"p": [
29,
32
],
"what": "What the switches on the lens and on a zoom demand do. Kept for each user.",
"items": [
{
"n": "AUX",
"p": [
29
],
"what": "Gives the AUX switch its job. VTR and RET do what their names say. Fr1P and Fr2P go to framing preset 1 or 2 at the preset speed, Fr1F and Fr2F at the highest speed. Sped is the speed preset, Shtl the shuttle shot.",
"opts": "VTR, RET, RET2 to RET8 (only when RET2-8 is ON), Fr1P, Fr1F, Fr2P, Fr2F, Sped, Shtl, NON",
"def": "Fr1P",
"go": "switch|1",
"k": "assign button"
},
{
"n": "AUX1",
"p": [
29
],
"what": "Gives switch AUX1 on a zoom demand its job.",
"opts": "VTR, RET, RET2 to RET8 (only when RET2-8 is ON), Fr1P, Fr1F, Fr2P, Fr2F, Sped, Shtl, NON",
"def": "Shtl",
"go": "switch|2"
},
{
"n": "AUX2",
"p": [
30
],
"what": "Gives switch AUX2 on a zoom demand its job.",
"opts": "VTR, RET, RET2 to RET8 (only when RET2-8 is ON), Fr1P, Fr1F, Fr2P, Fr2F, Sped, Shtl, NON",
"def": "Fr1P",
"go": "switch|3"
},
{
"n": "VTR",
"p": [
30
],
"what": "Gives the VTR switch its job.",
"opts": "VTR, RET, RET2 to RET8 (only when RET2-8 is ON), Fr1P, Fr1F, Fr2P, Fr2F, Sped, Shtl",
"def": "VTR",
"go": "switch|4",
"k": "record start stop"
},
{
"n": "RET",
"p": [
31
],
"what": "Gives the RET switch its job.",
"opts": "VTR, RET, RET2 to RET8 (only when RET2-8 is ON), Fr1P, Fr1F, Fr2P, Fr2F, Sped, Shtl",
"def": "RET",
"go": "switch|5",
"k": "return video"
},
{
"n": "A/M",
"p": [
31
],
"what": "Decides what the A and M positions of the iris switch do.",
"opts": "Norm (A auto, M by hand), Reve (the other way round), Auto (always auto), Manu (always by hand)",
"def": "Norm",
"go": "switch|6",
"k": "iris"
},
{
"n": "Option: RET2-8",
"p": [
32
],
"what": "Adds RET2 to RET8 to the list of jobs that a switch can get.",
"opts": "ON, OFF",
"def": "OFF",
"go": "option|1"
}
]
},
{
"n": "Preset",
"p": [
32,
34
],
"what": "How the framing presets move.",
"items": [
{
"n": "Frame1",
"p": [
32
],
"what": "Decides what framing preset 1 brings back.",
"opts": "Zoom, Focus, Z+F (both)",
"def": "Zoom",
"go": "preset|1",
"k": "framing preset recall"
},
{
"n": "Frame2",
"p": [
33
],
"what": "Decides what framing preset 2 brings back.",
"opts": "Zoom, Focus, Z+F (both)",
"def": "Zoom",
"go": "preset|2",
"k": "framing preset recall"
},
{
"n": "Z-speed",
"p": [
33
],
"what": "The zoom speed to a stored position. It holds for Fr1P and Fr2P. You can also set it with the MEMO switch. The last change counts.",
"opts": "1 (slowest) to 800 (fastest)",
"def": "800",
"go": "preset|3",
"k": "zoom speed preset"
},
{
"n": "Z-movement: Start",
"p": [
34
],
"what": "How quickly a preset zoom gets going.",
"opts": "00 (gently) to 99 (at once)",
"def": "99",
"go": "zmove|1",
"k": "ease in"
},
{
"n": "Z-movement: Stop",
"p": [
34
],
"what": "How quickly a preset zoom comes to rest.",
"opts": "00 (gently) to 99 (at once)",
"def": "91",
"go": "zmove|2",
"k": "ease out"
}
]
},
{
"n": "Iris",
"p": [
35,
37
],
"what": "How the iris motor and ring behave.",
"items": [
{
"n": "Iris-Gain: Auto",
"p": [
35
],
"what": "How strongly the iris reacts in auto. The value holds for all users and is kept after a reset.",
"opts": "01 (least) to 99 (most)",
"def": "50",
"go": "igain|1",
"warn": "Too high a value can make the iris ring hunt back and forth. Watch the ring while you set it.",
"k": "gain hunting"
},
{
"n": "Iris-Gain: Remote",
"p": [
35
],
"what": "How strongly the iris reacts to remote control from the camera side. The value holds for all users and is kept after a reset.",
"opts": "01 (least) to 99 (most)",
"def": "90",
"go": "igain|2",
"k": "gain remote ccu"
},
{
"n": "Torque",
"p": [
36
],
"what": "How heavy the iris ring feels when you turn it by hand.",
"opts": "High, Low",
"def": "High",
"go": "iris|2"
},
{
"n": "Ext-Comp",
"p": [
36
],
"what": "Opens the iris when the 2x extender is in, so that the picture keeps its brightness.",
"opts": "ON, OFF",
"def": "ON",
"go": "iris|Ext-Comp:",
"warn": "The iris may then not close fully. Close solves that.",
"k": "extender darker compensation"
},
{
"n": "Close",
"p": [
37
],
"what": "Lets the iris close fully when a close signal comes in while the extender compensation works. Only shown when Ext-Comp is ON.",
"opts": "ON, OFF",
"def": "OFF",
"go": "iris|Close:",
"warn": "With some cameras this disturbs the iris control. Switch it off then.",
"k": "iris closed black"
}
]
},
{
"n": "Zoom",
"p": [
37,
42
],
"what": "How the zoom motor reacts to the rocker and to a zoom demand.",
"items": [
{
"n": "Tracking",
"p": [
37
],
"what": "Switches the zoom track function on or off.",
"opts": "ON, OFF",
"def": "OFF",
"go": "zoom|1",
"k": "limit zoom range"
},
{
"n": "Movement: Start",
"p": [
38
],
"what": "How quickly the zoom gets going.",
"opts": "00 (gently) to 99 (at once)",
"def": "99",
"go": "move|1",
"k": "ease in soft start"
},
{
"n": "Movement: Stop",
"p": [
38
],
"what": "How quickly the zoom comes to rest when you let go of the rocker.",
"opts": "00 (gently) to 99 (at once)",
"def": "91",
"go": "move|2",
"k": "ease out soft stop"
},
{
"n": "Movement: End",
"p": [
39
],
"what": "How quickly the zoom comes to rest at the end of its range.",
"opts": "00 (gently) to 99 (at once)",
"def": "99",
"go": "move|3",
"k": "end stop"
},
{
"n": "CurveMode: Seesaw",
"p": [
39
],
"what": "The relation between how far you press the rocker and how fast it zooms.",
"opts": "1 to 9",
"def": "5",
"go": "curve|1",
"k": "rocker sensitivity response"
},
{
"n": "CurveMode: Demand",
"p": [
40
],
"what": "The same relation for an analog zoom demand.",
"opts": "1 to 9",
"def": "5",
"go": "curve|2",
"k": "zoom demand sensitivity"
},
{
"n": "SpeedAdj: Max",
"p": [
40
],
"what": "The highest speed that the zoom speed volume on the lens can give.",
"opts": "One above Min, up to 99",
"def": "99",
"go": "sadj|1",
"k": "zoom faster"
},
{
"n": "SpeedAdj: Min",
"p": [
41
],
"what": "The lowest speed that the zoom speed volume on the lens can give.",
"opts": "01, up to one below Max",
"def": "01",
"go": "sadj|2",
"k": "zoom slower creep"
},
{
"n": "Ctrl",
"p": [
41
],
"what": "The kind of control from a zoom demand: by speed or by position.",
"opts": "Speed, Position",
"def": "Speed",
"go": "zoom|5",
"warn": "With Position the zoom rocker on the lens does nothing, and only one demand can be connected."
},
{
"n": "Z.S.",
"p": [
42
],
"what": "Decides whether the zoom speed volume on the lens also limits a zoom demand.",
"opts": "Ssaw+Dem (rocker and demand), Ssaw (rocker only)",
"def": "Ssaw+Dem",
"go": "zoom|6"
}
]
},
{
"n": "Focus and System",
"p": [
42,
44
],
"what": "One focus setting and the settings for the connection to other equipment.",
"items": [
{
"n": "Focus, CurveMode: ADemand",
"p": [
42
],
"what": "How the focus follows a focus demand.",
"opts": "1 to 9",
"def": "5",
"go": "fcurve|1",
"warn": "Only works with a focus demand that has a focus curve switch, set to Far.",
"k": "focus demand response"
},
{
"n": "FocusBC",
"p": [
43
],
"what": "Focus breathing compensation: the lens corrects the change in framing that focusing causes.",
"opts": "ON, OFF",
"def": "OFF",
"go": "system|FocusBC:",
"warn": "Only on the UHDxs lenses.",
"k": "breathing",
"m": [
"cj15",
"cj20",
"cj25",
"cj27"
]
},
{
"n": "VR-Out",
"p": [
43
],
"what": "Switches the output of position signals for virtual studios on or off. It is kept after a reset.",
"opts": "ON, OFF",
"def": "OFF",
"go": "system|VR-Out:",
"k": "virtual studio tracking encoder"
},
{
"n": "CamSeri",
"p": [
44
],
"what": "Allows or blocks serial communication between lens and camera. It is kept after a reset.",
"opts": "Allow, -----",
"def": "Allow",
"go": "system|CamSeri:",
"k": "serial analog camera"
}
]
},
{
"n": "Support",
"p": [
45,
53
],
"what": "Information about the lens, firmware and logs.",
"items": [
{
"n": "SerialNo.",
"p": [
45
],
"what": "Shows the serial number of the lens.",
"go": "serial|0"
},
{
"n": "ModelName",
"p": [
46
],
"what": "Shows the name of the lens, in two lines of 15 characters.",
"go": "mname|0"
},
{
"n": "Firmware",
"p": [
46,
47
],
"what": "Shows the firmware version. With a USB flash drive that holds an update file, you can start the update here.",
"opts": "y, n",
"go": "firm|1",
"warn": "Do not take the drive out or switch the lens off during an update.",
"k": "update version"
},
{
"n": "Log: Export",
"p": [
48
],
"what": "Writes the log of the lens to a USB flash drive. The date that you enter becomes part of the file name.",
"opts": "Year 2024 to 2100, month, day",
"go": "log|1",
"k": "service usb"
},
{
"n": "Log: RecordDate",
"p": [
49
],
"what": "Stores a date of your choice in the log.",
"opts": "Year 2024 to 2100, month, day",
"go": "log|2"
},
{
"n": "Log: TextReset",
"p": [
49
],
"what": "Empties the log.",
"opts": "y, n",
"go": "log|3",
"k": "clear delete"
},
{
"n": "ServiceLog: Setting",
"p": [
50
],
"what": "Sets what the service log keeps: how often, how exact, whether it notes the switches, and which connection. The page is hidden: hold the key to the left for 10 seconds at TextReset.",
"opts": "Cycle: Short, Long. Accuracy: Low, High. Switch: Enable, ------. Target: All, Pin1, Pin2, Pin3, USB, Camera",
"go": "slset|1",
"warn": "Meant for service. Contact a Canon dealer first."
},
{
"n": "ServiceLog: Start Logging",
"p": [
51
],
"what": "Records what the lens does, for a service request. Press the key in to stop earlier.",
"go": "slog|2"
},
{
"n": "ServiceLog: Export",
"p": [
52
],
"what": "Writes the service log to a USB flash drive.",
"opts": "Year, month, day",
"go": "slog|3"
},
{
"n": "Func",
"p": [
53
],
"what": "Shows whether the lens can send data to the camera for correcting colour fringes (Chr-Abb) and dark corners (Lumi-Comp).",
"opts": "Available, None",
"go": "func|0",
"k": "chromatic aberration shading"
},
{
"n": "Adjust",
"p": [
45
],
"what": "For maintenance only. The manual does not show what is in it.",
"go": "support|6"
}
]
}
];
