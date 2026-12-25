/* Camera menu of the LDX 96/98 Series, from the menu reference tables of the user guide 13-00138-000 v1.0, pages 82 to 107 (Licenses: page 110).
   Line: dots = depth, name ; user level (0, 1, 2, 3 or S = Service) ; what it does ; values ; page.
   Values: "a, b" is a list, "=x" after a list is the default, "0..99 (50)" a range with its default, "?" is a reading that the camera shows.
   An item without a level takes the level of the item above it. */
const MA='Mom, Alt =Mom',MODE='Momentary: works while you hold it. Alternating: press once for on, again for off.';
const AREA=(L,p,d)=>['Peak','Average'].map((n,i)=>`${d}${n};${L};Area where the ${i?'average':'highest'} light level is measured, when Area is set to Custom.;;${p}\n`+[['Top',57,27],['Bottom',86,57],['Left',24,5],['Right',76,95]].map(r=>`${d}.${r[0]};${L};${r[0]} edge of the area.;0..99 (${r[1+i]});${p}`).join('\n')).join('\n');
const ADV=(p,cf,ld,nv)=>`...Advanced;3;Fine tuning of the detail.;;${p}
${nv?'':`....Vert Detail Lvl;3;Amount of vertical detail.;0..99 (25);${p}\n`}....Coarse/Fine;3;Balance between coarse and fine structures: 0 is coarse, 99 is fine.;0..99 (${cf});${p}
....Detail Level;3;The same as Detail Level one step up.;0..99 (50);${p}
....Level Dep;3;Less detail in the dark parts.;0..99 (${ld});${p}${nv?'':`\n....Noise Slicer;3;Keeps detail from sharpening noise.;0..99 (10);${p}`}`;
const EAR=(L,w,p)=>['Prod','Eng','Prog'].map(c=>`${L=='Cam'?'..':'...'}${L} ${c};1;Ear of the ${w} headset where the ${{Prod:'production',Eng:'engineering',Prog:'program'}[c]} channel sounds.;Off, Left, Right, Both =Both;${p}`).join('\n');
const LDXT=`
Installation menu;0;The main menu picture shows this line. The guide does not explain it.;>;33
Operator Toolbox;0;Things that help the operator while shooting: marks in the viewfinder, user buttons and files.;;81 82
.Indicators;0;Marks shown over the viewfinder picture.;;82
..Zoom Indicator;0;Shows the zoom position, from 0 (wide) to 99 (tele).;Off, On;82 39
..Iris Indicator;0;Shows the iris value. Turns the focus indicator off.;Off, On;82 39
..Focus Indicator;0;Shows the focus position. Turns the iris indicator off.;Off, On;82 39
..Filter Indicator;0;Shows the optical filter in use. Turns the depth of field indicator off.;Off, On;82 39
..DOF Indicator;0;Shows the depth of field, if the lens supports it. Turns the filter indicator off.;Off, On;82 39
..Center Cross;0;Shows a cross in the center of the picture.;Off, On;82 40
..Safe Area;0;Frame around the part that any TV shows.;;82 40
...Safe Area;0;Switches the safe area on or off.;Off, On;82
...Safe Area Type;0;Aspect ratio of the safe area. The table prints 5:9 as the second choice.;16:9, 5:9, 14:9, 4:3 =16:9;82
..Marker;0;Shows the limits of another aspect ratio.;;82 40
...Marker;0;Switches the marker on or off.;Off, On;82
...Marker Type;0;Aspect ratio of the marker.;15:9, 14:9, 4:3 =4:3;82
...Marker Style;0;Dotted lines, shaded areas or both.;Dot, Shad, Both =Dot;82
...Marker Shading;0;Shaded: you see through it. Black: you don't. Only with the Shad or Both style.;Shad, Black =Shad;82
..Zebra;0;Diagonal stripes over bright parts of the picture.;;82
...Zebra;0;Switches the stripes on or off.;Off, On;82
...Zebra Mode;3;Level marks everything brighter than the set level. Band marks 2.5% around it.;Level, Band =Level;82
...Zebra Level;3;Level where the stripes start, in percent. Above 100% they mark overexposed parts.;0..117 (90);82
...Zebra Contrast;3;Strength of the stripes.;0..99 (15);82
..Focus Assist;0;Adds a crawling effect to the parts that are in focus.;;82 43
...Focus Assist;0;Switches it on or off. The Foc+ lamp in the viewfinder lights while it is on.;Off, On;82 43
...Effect;0;Size of the effect.;Fine, Medium, Coarse =Medium;82
...Gain;0;Strength of the effect.;Low, Medium, High =High;82
...Zoom Follow;0;Makes the effect follow the zoom.;Off, On;82
..Ind White Lvl;2;Brightness of the marks. 0 is very dark, 99 very bright.;0..99 (70);82
..AutoIris Area;S;Shows the area that auto iris measures.;Off, On;82
.VF Monitoring;2;Signal shown in the viewfinder.;YCrCb, Y, R, G, B, -G, R-G, B-G =YCrCb;83
.VF Detail;0;Extra sharpness in the viewfinder picture only.;;83
..VF Detail;0;Switches it off, on, or to a stronger setting.;Off, On, Boost =On;83
..Super Coarse;0;Switches very coarse detail on or off.;Off, On;83
..Detail Level;0;Amount of detail.;0..99 (50);83
..Slicer;0;Keeps the detail away from noise.;0..99 (20);83
..Vert Detail Lvl;3;Amount of vertical detail.;0..99 (50);83
..Coarse/Fine;3;Balance between coarse and fine structures: 0 is coarse, 99 is fine.;0..99 (90);83
..Level Dep;3;Level where the detail starts to work.;0..99 (30);83
..Soft Detail;3;Adds less detail at large transitions.;Off, On =On;83
..Soft Detail Lvl;3;Upper limit for soft detail.;0..99 (50);83
.VF Mode;2;How the high-speed phases are combined for the viewfinder. Combined gives the best noise level but blurs when you pan. One phase is sharper, but darker. 2 and 3 phases only in 6X modes.;Combined, 1 Phase, 2 Phases, 3 Phases =Combined;83 44
.Menu Settings;2;How the menu itself behaves.;;83
..Rotary Speed;2;How quickly the menu reacts to the menu control.;1..10 (5);83
..Menu Display;2;Keeps the menu on screen, or clears it after a time.;On, Time =Time;83
..Menu Time;2;Seconds until the menu clears.;3..30 (10);83
..Menu White Lvl;2;Brightness of the menu text.;0..99 (70);83
.Intercom;3;Intercom volume and your own voice in the headset.;;83
..Prod Vol Ctrl;3;The upper volume control on the back changes only the production channel, or the whole intercom.;Prod, Master =Prod;83
..Cam Sidetone;3;Your own voice in the camera headset. Only the right ear changes.;0..99 (75);83 52
..Tracker Sidetone;3;The tracker's own voice in the tracker headset.;0..99 (75);83 52
.User Buttons;0;What the buttons do and how they switch.;;84 35
..Ret A/Ext1;0;The Ret A buttons always show external video 1.;Ext1;84
..Ret B/Ext2;0;External video that the Ret B buttons show.;Ext2, Ext3 =Ext2;84
..Front Panel;0;Buttons below the lens.;;84
...Eng Mode;0;Front Eng button. ${MODE};${MA};84
...Ret A Mode;0;Front RetA button. ${MODE};${MA};84
...Ret B Mode;0;Front RetB button. ${MODE};${MA};84
..Back Panel;0;Buttons on the back.;;84
...Eng Mode;0;Eng button on the back. ${MODE};${MA};84
...Ret A Mode;0;Ret A button on the back. ${MODE};${MA};84
...Ret B Mode;0;Ret B button on the back. ${MODE};${MA};84
...LED Brightness;0;Brightness of the lamps in the buttons.;High, Low =High;84
..Side Panel;0;Buttons on the left side.;;84
...SW1;0;Function of SW1.;Call, RetA, RetB, Prod, Eng, Select, ND+ =RetA;84 35
...SW1 Mode;0;${MODE};${MA};84
...SW2;0;Function of SW2.;EIris, Zoom, FocAst, RetA, RetB, Prod, Eng, ND- =RetB;84 35
...SW2 Mode;0;${MODE};${MA};84
...PickMe Mode;1;PickMe button on the side. ${MODE};${MA};84
..Handgrip;1;Buttons under the handle.;;84 36
...Handgrip Right;1;Function of the right button.;Ext, RetA, RetB =Ext;84
...Handgrip Left;1;Function of the left button.;Prod, Eng =Prod;84
..Lens;1;Buttons on the lens.;;84
...VTR Lens;1;Function of the VTR button on the lens.;Prod, Eng, Zoom, RetA, RetB =Prod;84
...VTR Lens Mode;1;${MODE};${MA};85
...RET Lens;1;Function of the RET button on the lens.;Ext, RetA, RetB, Zoom, FocAst =Ext;85
...RET Lens Mode;1;${MODE};${MA};85
...RET1;1;Function of the RET 1 button on the lens.;RetA, RetB =RetA;85
...RET2;1;Function of the RET 2 button on the lens.;Zoom, RetB =RetB;85
...RET2 Mode;1;${MODE};${MA};85
..SuperXpander;1;Buttons on the SuperXpander, if you use one.;;85
...SXP F1;1;Function of button F1.;None, ND, FX, Bars, Prog, Back, Info, PickMe =None;85
...SXP F2;1;Function of button F2.;None, ND, FX, Bars, Prog, Back, Info, PickMe =None;85
...SXP F3;1;Function of button F3.;None, ND, FX, Bars, Prog, Back, Info, PickMe =None;85
..PickMe Mode;1;PickMe buttons. ${MODE};${MA};85
.Zoom Settings;0;Zoom control on top of the handle, if there is one.;;85
..Handgrip Zoom;0;Switches the zoom control on or off.;Off, On =On;85
..Zoom Speed;3;Speed of the zoom.;1..10 (5);85
..Zoom Curve;3;How the zoom reacts: 0 linear, 1 low, 2 medium, 3 steep.;0, 1, 2, 3 =0;85
..Zoom/Focus;0;Local or remote control. Only with a SuperXpander.;Loc, Rem =Loc;85
.Files;1;Stores and recalls operator files: how the camera is set up for the operator.;;85 56
..Store Oper File;1;Saves the present operator settings.;;85
...File Select;1;File to save to. Files on a USB stick are in the list too.;Standard, OCam1, OCam2, OCam3, OCam4 =OCam1;85 56
...Store;1;Saves the settings in the chosen file.;Exec;85
..Recll Oper File;1;Loads operator settings.;;85
...File Select;1;File to load.;Standard, OCam1, OCam2, OCam3, OCam4 =OCam1;85 56
...Recall;1;Loads the chosen file. It replaces the present settings.;Exec;85
..USB;2;The USB stick.;;86
...Name;2;Name of the stick.;?;86
...Free Space;2;Space left, in MB.;?;86
...No of Files;2;Number of files on it.;?;86
..USB Files;2;Files on the USB stick.;;86
...File Select;2;Chooses a file.;?;86
...Delete;2;Deletes the chosen file.;Exec;86
...Filename;2;Changes the name of the file.;?;86
...Attribute;2;Read only, or read and write.;R/W, R =R;86
Production Setup;0;What you set for a production: gain, black, gamma, exposure, color and video mode.;;81 87
.Levels;2;Gain, black, HDR, gamma and the white limiter.;;87
..Gain;2;Makes the picture brighter or darker electronically.;;87 61
...Master Gain;2;Gain in dB, in steps of 0.1.;-3.0..18.0 (0);87
...HDR Gain;2;Gain of the HDR picture. Needs the XDR license.;-3.0..18.0 (0);87
...HDR Out Lvl;2;Output level of the HDR picture, in percent. Needs the XDR license.;50..87 (57);87
...Gain Presets;2;Values for the gain switch on the side.;;87 61
....Gain -;2;Always -3 dB.;-3 dB;87
....Gain +;2;First step up.;3 dB, 6 dB, 9 dB, 12 dB =3 dB;87
....Gain ++;2;Second step up.;6 dB, 9 dB, 12 dB, 15 dB =6 dB;87
....Gain +++;2;Third step up.;9 dB, 12 dB, 15 dB, 18 dB =12 dB;87
..Black;2;The dark parts of the picture.;;87 64
...Black Stretch;3;Changes the dark parts only. The [!] lamp in the viewfinder lights while it is on.;Off, On;87 64
...Black Str Level;3;Below 50 the dark parts get darker, above 50 lighter.;0..99 (50);87
...Black Str Type;3;Press darkens, Stretch shows more shades.;Press, Stretch =Stretch;87
...Master Black;2;Level that counts as pure black.;0..99 (50);87
...Full Black;3;Starts a quick black calibration of up to 15 seconds. It is lost when you turn the camera off.;Off, On;87 112
...Advanced;3;Black level per color.;;87
....Master Black;3;Level that counts as pure black.;0..99 (50);87
....Black R;3;Black level of red.;0..99 (50);87
....Black G;3;Black level of green.;0..99 (50);87
....Black B;3;Black level of blue.;0..99 (50);87
..HDR;3;Only with the XDR license.;;87
...HDR Standard;3;The HDR curve: PQ or HLG.;SMPTE2084, HLG =SMPTE2084;87
...HDR Range;3;Bit range of the PQ signal: Full 3 to 1021, Narrow 64 to 1021.;Narrow, Full =Full;87
...HDR Gamma Low;3;Lower gamma curve.;0.8..3.5 (1.2);87
...HDR Gamma BrkPnt;3;The guide gives no explanation. Values in percent.;5..500 (100);87 88
...HDR Cliplevel;3;The guide gives no explanation. Values are printed with an N.;500..10000 (10000);88
..Gamma;2;How the middle tones look.;;88 62
...Curve;3;Standard gamma curve.;BBC04, BBC05, BBC06, ARD, ITU709, Gamma-J, Gamma-S =ITU709;88
...Preset;2;Nominal (0.45), linear, or adjustable with Master Gamma.;Nom, Lin, Var =Nom;88 63
...Master Gamma;3;Gamma level: 0 is slope 1.00, 99 is slope 0.35.;0..99 (76);88 63
...Gamma R;3;Gamma of red.;0..99 (76);88
...Gamma G;3;Gamma of green.;0..99 (76);88
...Gamma B;3;Gamma of blue.;0..99 (76);88
..White Limiter;S;Limits the brightest parts.;;88
...White Limiter;S;Switches the limiter on or off.;Off, On =On;88
...Master;S;Level where the picture clips, in percent.;87.7..109.1 (105);88
.Exposure;0;Iris, lighting and exposure time.;;88
..Iris;0;Automatic iris.;;88 45
...Auto Iris;0;Keeps the exposure right when the light changes.;;88 45
....Auto Iris;0;Switches it on or off. If the lens has an auto iris switch, put that on too.;Off, On;88 45
....Area;3;Part of the picture that is measured.;Top, Spot S, Spot M, Spot L, Full, Bottom, Custom =Top;88 46
....Area Indicator;3;Shows that area in the viewfinder.;Off, On;88
....Custom Area;3;Your own measuring areas.;;88 46
${AREA(3,88,'.....')}
....Peak/Average;3;Balance of the measurement: low values follow the peaks, high values the average.;0..99 (64);88 47
....Auto Iris SP;3;Target exposure. Higher gives a brighter picture.;0..99 (35);88 47
....Mom Iris SP;3;Target for momentary iris.;0..99 (50);88 47
....Auto Iris Gain;3;Speed: 5 is slow, 10 is fast.;5..10 (5);88 47
..Extended Iris;0;Controls iris, gain and exposure time together.;;89 48
...Extended Iris;0;Switches it on or off. Gain and exposure controls are blocked while it is on.;Off, On;89 48
...Area;S;Part of the picture that is measured.;Top, Spot S, Spot M, Spot L, Full, Bottom, Custom =Top;89
...Custom Area;S;Your own measuring areas.;;89
${AREA('S',89,'....')}
...Gain Speed;S;How quickly the gain changes.;1..20 (5);89
...ExpTime Speed;S;How quickly the exposure time changes.;1..20 (4);89
...Min Iris;3;Smallest opening.;F5.6, F8.0, F11.0, F16.0 =F16.0;89
...Max Iris;3;Largest opening.;F1.4, F2.0, F2.8, F4.0, F5.6 =F2.0;89
...Min.ExpTime;3;Shortest exposure time.;1/100, 1/200, 1/500 =1/500;89
...Max Gain;3;Highest gain, in dB.;0..15 (15);89
..Lighting;1;Reduces flicker of lights with another frequency than the camera.;;89 67
...Lighting;1;Switches it on or off.;Off, On;89
...Correction;1;Fine adjustment when the exposure time is 50 Hz or 60 Hz.;-10..10 (0);89 67
..Acq Timing;1;Shifts the moment of recording.;;89 68
...V-Shift;1;Removes a black bar when you film a screen.;Off, On;89 68
...V-Shift Time;1;Size of the shift. Turn until the bar is gone.;0..99 (0);89 68
..Exp Time;1;Exposure time. Not in high-speed modes.;;89
...Exp Time Sel;1;Exposure time.;1/200, 1/500, 1/1000, 50%, 50Hz, 60Hz, Nom, Var =Nom;89
...Var Exp Time;1;Your own exposure time, when Exp Time Sel is Var. The table gives no values.;?;89
...Units;1;Unit of the exposure time. The table gives no values.;?;89
..LED Wall Filter;2;Reduces moiré patterns from LED walls.;Off, On;89 68
.Color;0;Color temperature, saturation and matrix.;;89
..Color Temp;2;Fits the camera to the color of the light.;;89 68
...Color Filter;2;Warmer (above 0) or cooler (below 0) picture.;-100..100 (0);90 69
...Color Temp;2;Color temperature in kelvin.;2000..20000 (3200);90
...Tint;2;Balance between green (above 0) and magenta (below 0).;-150..150 (0);90 68
...Advanced;2;Gain per color.;;90
....Gain R;2;Gain of red.;0..99 (50);90
....Gain G;2;Gain of green.;0..99 (50);90
....Gain B;2;Gain of blue.;0..99 (50);90
....Range;2;Range of these controls.;3dB, 6dB =3dB;90
....x;3;Chromaticity, about. The camera only shows it.;?;90
....y;3;Chromaticity, about. The camera only shows it.;?;90
..Saturation;0;Strength of the colors, in percent. 0 is black and white.;0..200 (100);90 72
..Color Gamut;2;Range of colors.;;90 72
...Color Gamut;2;REC709 is normal HD, REC2020 is wider. The table gives no user level.;REC709, REC2020 =REC709;90 72
...HDR ColorGamut;2;Range of colors for HDR. Needs the XDR license. The table gives no user level.;REC709, REC2020, LMS =REC2020;90
..Matrix;2;Color matrix.;;90
...Matrix;2;Preset. Skin is for skin tones, CoolFL for mixed fluorescent light, XGL for vivid colors. 1:1 is off.;EBU, Skin, B/W, RAI, BBC, 1:1, CoolFL, XGL, Var1, Var2 =XGL;90
...Mat/Gam Order;S;Matrix before gamma (M/G) or after it (G/M).;G/M, M/G =M/G;90
...Advanced;S;Own matrix, for Var1 and Var2.;;90
....G->R;S;Green into red.;0..99 (50);91
....B->R;S;Blue into red.;0..99 (50);91
....R->G;S;Red into green.;0..99 (50);91
....B->G;S;Blue into green.;0..99 (50);91
....R->B;S;Red into blue.;0..99 (50);91
....G->B;S;Green into blue.;0..99 (50);91
.Image Control;0;Freezes, flips or shifts the picture.;;91 79
..Freeze;2;Freezes the picture, so that you can set things up. Not in 3X and 6X modes.;Off, On;91 79
..Reverse Scan;0;Flips the picture when the camera is mounted rotated.;;91 80
...Reverse Scan;0;Switches it on or off.;Off, On;91
...Mode;0;Flips it sideways, upside down, or both.;Horiz, Vert, Both =Horiz;91
..Image Shift;0;Moves the picture a little.;;91
...Horizontal;0;Sideways, in pixels.;-20..20 (0);91
...Vertical;0;Up or down, in lines.;-4..4 (0);91
.Files;1;Stores and recalls scene files: the picture settings.;;91 56
..Store Scene File;2;Saves the present picture settings.;;91
...File Select;2;File to save to.;Standard, SCam1, SCam2, SCam3, SCam4 =SCam1;91
...Store;2;Saves the settings in the chosen file.;Exec;91
..Recll Scene File;1;Loads picture settings.;;91
...File Select;1;File to load.;Standard, SCam1, SCam2, SCam3, SCam4 =SCam1;91
...Recall;1;Loads the chosen file. While the camera is on air, the values wait until it goes off air.;Exec;91 56
..Attributes;2;Protects a file.;;91
...File Select;2;Chooses the file.;?;91
...Filename;2;Name of the file.;?;91
...Attribute;2;Read only, or read and write.;R/W, R =R/W;91
.Video Mode;3;Picture format and speed. Which modes you see depends on the camera model and its licenses. The table prints 1080i150 and 720p159 as examples and does not list them all.;1080i150;91 16
.Sensitivity;3;HiQ for good light, HiSens for poor light. Not in high-speed modes.;Nom, HiQ, HiSens =Nom;92 60
.XDR;3;Extended dynamic range. Needs the XDR license.;Off, On;92
Creative Control;2;The look of the picture: filters, contrast, knee, color correction and sharpness.;;81 93
.Levels;2;Filters, contrast, knee and flare.;;93
..Filters;2;The two optical filter wheels.;;93 67
...ND Filter;2;Takes away light: 1/4 is 2 stops, 1/16 is 4, 1/64 is 6.;Clear, ND 1/4, ND 1/16, ND 1/64 =Clear;93 67
...FX Filter;2;Four-point star, soft focus, or the lens closed (Cap).;Clear, Star 4P, Sft Fcs, Cap =Clear;93 67
..Contrast;3;Brightness of the dark, middle and bright parts.;;93 63
...Contrast;3;Switches the adjustment on or off.;Off, On;93
...Shadows;3;Dark parts. Below 50 is darker, above 50 brighter.;0..99 (50);93 63
...Midtones;3;Middle tones.;0..99 (50);93
...Highlights;3;Bright parts.;0..99 (50);93
..Knee;2;Keeps detail in very bright parts. The lines below belong to the PowerCurves mode.;;93 65
...Knee;2;Off, adjustable or automatic.;Off, Var, Auto =Off;93 65
...Knee Type;3;Signal that the knee works on: luminance or the strongest color.;Y, NAM =Y;93
...Point;3;Level where the knee starts, in percent.;0..90 (35);93 65
...Fade Level;3;Fades between the knee curve (0) and a straight line (99).;0..99 (0);93 65
...Limit Out;3;Highest output level, in percent. Page 65 gives 100 to 118%.;100..109 (100);93 65
...Max In;3;Highest input level, in percent.;100..800 (200);93 65
...Saturation;3;Color above the knee.;Off, On;93
...Saturation Lvl;3;Strength of that color.;0..99 (50);93
...Advanced;S;Knee mode and reference.;;93
....Knee Mode;S;PowerCurves, or compatible with cameras that don't have it.;Compat, PwrCurves =PwrCurves;93 66
....Auto Ref;S;Reference level for the automatic knee.;0..99 (30);93
..Knee (compatibility mode);2;These lines take the place of the others when Knee Mode is Compat.;;93 66
...Knee;2;Off, adjustable or automatic.;Off, Var, Auto =Off;93
...Knee Type;3;Signal that the knee works on: luminance or the strongest color.;Y, NAM =Y;93
...Slope M;3;How much it compresses.;0..99 (50);93 66
...Point M;3;Level where it starts.;0..99 (60);93 66
...Advanced;S;More settings of the knee.;;93
....Knee Mode;S;PowerCurves, or compatible with cameras that don't have it.;Compat, PwrCurves =PwrCurves;94
....Knee Limit;S;Level where the limiter starts.;0..99 (99);94
....Desat;3;Takes color away above the knee, against color casts.;Off, On;94
....Desat Level;3;How much color it takes away.;0..99 (50);94
....Auto Point;S;Level where the automatic knee starts.;0..99 (30);94
....Auto Ref;S;Reference level for the automatic knee.;0..99 (30);94
..Flare;3;Corrects stray light in the lens.;;94
...Flare;3;Switches the correction on or off.;Off, On =On;94
...Red;3;Correction for red.;0..99 (10);94
...Green;3;Correction for green.;0..99 (15);94
...Blue;3;Correction for blue.;0..99 (25);94
.Color;3;Color correction.;;94
..Color Adjustment;3;Changes one part of the colors.;;94 72
...Col Corr;3;Color corrector.;;94 72
....Col Corr;3;Switches the corrector on or off, with all active sets.;Off, On;94 74
....Col Corr View;3;Shows the chosen color area in the main signal. Turn it off before you go on air.;Off, On;94 74
....VF View;3;Shows the chosen color area in the viewfinder.;Off, On;94 74
....Set;3;Set to work on. Some models have 2 sets, others 6.;1, 2, 3, 4, 5, 6 =1;94 73
....Set On/Off;3;Switches this set on or off. While it is off, you can't change it.;Off, On;94
....Color;3;Color area, in steps of 22.5 degrees on the color wheel.;0..359.99 (0);94
....Width;3;Width of the area, in degrees.;22.5..360 (101);94
....Hue;3;Shifts the color, in degrees.;-180..180 (112);94
....Sat;3;Strength of the color.;0..99 (0);94
....Luminance;3;Brightness of the color.;0..99 (0);94
....Color Name;3;Name of the area on the color wheel. The camera shows it.;?;94
....Smoothing;3;How softly the correction blends in.;Sharp, Medium, Smooth =Medium;94 75
....Reset;3;Sets all sets back.;Exec;94 75
...Col Protect;3;Keeps detail in very strong colored light.;;94 72
....Col Protect;3;Switches it on or off.;Off, On;95 72
....Col Protect Lvl;3;Level of the protection, in percent.;0..150 (75);95
.Sharpness;2;Detail and skin detail.;;95 75
..Detail;2;Makes edges look sharper.;;95 75
...Detail;3;Switches detail on or off.;Off, On =On;95
...Detail Level;2;Amount of detail.;0..99 (50);95
...Detail Source;3;Color that the detail is made from.;R+G, R, G, Y =Y;95
...Texture;3;Sharpness of very fine structures, such as fabric and leaves.;0..99 (50);95 75
${ADV(95,90,30)}
....Texture;3;Allows texture or not. Soft Detail only works without it.;Enabled, Disabled =Enabled;95 75
....Dtl Flw Gain;3;Less detail at high gain, because of the noise.;Off, On;95 76
....Dtl Flw Zoom;3;Changes the detail with the zoom.;Off, On;95 76
..HDR Detail;2;Sharpness of the HDR picture. Needs the XDR license.;;95
...Detail;3;Switches detail on or off.;Off, On =On;95
...Detail Level;2;Amount of detail.;0..99 (50);95
...Detail Source;3;Color that the detail is made from.;R+G, R, G, Y =G;95
${ADV(95,50,15,1)}
..4K Detail;2;Sharpness of the 4K picture.;;95
...Detail;3;Switches detail on or off.;Off, On =On;95
...Detail Level;2;Amount of detail.;0..99 (50);96
...Soft Detail;3;Switches soft detail on or off.;Off, On =On;96
...Soft Detail Level;2;Amount of soft detail.;0..99 (50);96
${ADV(96,50,30)}
..HD Detail;2;Sharpness of the HD picture.;;96
...Detail;3;Switches detail on or off.;Off, On =On;96
...Detail Level;2;Amount of detail.;0..99 (50);96
${ADV(96,50,30)}
..Detail Equalizer;3;Detail for the dark, middle and bright parts.;;96 76
...Detail Equalizer;3;Switches it on or off.;Off, On;96
...Shadows;3;Detail in the dark parts. Below 50 is less, above 50 more.;0..99 (50);96 76
...Midtones;3;Detail in the middle tones.;0..99 (50);96
...Highlights;3;Detail in the bright parts.;0..99 (50);96
..Soft Detail;2;Adds less detail at large transitions. Only when Texture is disabled.;;96
...Soft Detail;2;Switches it on or off.;Off, On =On;96
...Soft Detail Lvl;2;Upper limit.;0..99 (50);97
..Knee Detail;3;Detail in the parts above the knee.;Off, 1, 2, 3, 4 =1;97
..Skin Detail;2;Own sharpness for one color area, mostly skin.;;97 76
...Skin Gate;2;Chooses one or more of the three color areas.;Off, 1, 2, 3, 1+2, 1+3, 2+3, 1+2+3 =Off;97 77
...Auto Skin Dtl;2;Measures the color for you. Try it here: choose Skin Gate 1, 2 or 3 first.;Off, On;97 77
...VF View;2;Shows the chosen area in the viewfinder.;Off, On;97
${[1,2,3].map(n=>`...Skin${n} Level;2;Detail in area ${n}. Below 0 is softer.;-100..100 (0);97 77`).join('\n')}
...Color Selection;3;The three color areas by hand.;;97
${[1,2,3].map(n=>`....Width${n} Red;3;Width of area ${n} in red.;0..99 (29);97\n....Width${n} Blue;3;Width of area ${n} in blue.;0..99 (40);97\n....Color${n} Red;3;Color of area ${n} in red.;0..99 (37);97\n....Color${n} Blue;3;Color of area ${n} in blue.;0..99 (6);97`).join('\n')}
Configuration;0;General setup: security, lens, intercom, audio, network and signals.;;81 98
.Security;S;User level, PIN code and standard files. Opens with the PIN code.;;98 58
..Installed Level;S;User level of the camera. Turn the camera off and on to use it.;No Oper, User 0, User 1, User 2, User 3, Service =User 0;98 58
..PIN Code;S;Needed for the Service level. The factory code is 0000.;0000;98 58
..Customer Files;S;Your own standard files.;;98 57
...Store Cust Scene;S;Saves the picture settings as your standard scene file.;Exec;98
...Cust Scene Attr;S;Read only, or read and write.;R/W, R =R;98
...Store Cust Oper;S;Saves the operator settings as your standard operator file.;Exec;98
..Green Button;S;What the green Standard button recalls.;;98
...Standard Scene File;S;Factory or your own scene file.;Fact, Cust =Fact;98
...Standard Oper File;S;Factory or your own operator file.;Fact, Cust =Fact;98
...Scene File;S;Whether the button recalls the scene file.;Yes, No =Yes;98
...Oper File;S;Whether the button recalls the operator file.;Yes, No =No;98
..DeviceID Reset;S;Sets the device ID back to the factory value.;Exec;98
..Factory Reset;S;Sets all camera settings back to the factory values.;Exec;98
..Clear NVRAM Boot;S;The guide only calls it an advanced setting.;Exec;98
.XCU Conn;S;Connection to the base station.;;98
..ConnectType;S;By cable, or over a network with the DirectIP license.;Cable, DirectIP =Cable;98
..XCU Name;S;Name of the XCU for a network connection.;?;98
.Disable camera;0;Locks all buttons of the camera.;Off, On;98 58
.Lens;0;Lens settings, corrections and files.;;98 45
..Lens Settings;0;How the camera talks to the lens.;;98
...Lens Connector;0;Connector in use, with a SuperXpander.;SXP, Camera =SXP;98
...Lens IF Type;0;Analog or digital lens.;Analog, Digital =Digital;98 45
...Lens IF Status;0;State of the connection with a digital lens.;?;99
...RE Iris Comp;0;Corrects the iris when you use a range extender.;Off, On;99
..Lens Corrections;0;Corrects faults of the lens.;;99
...CLASS;0;Corrects color fringes with data from the lens.;;99 45
....CLASS;0;Automatic or off.;Auto, Off =Auto;99
....Reset;0;Reads the lens data again.;Exec;99 45
....Status;0;Waiting means: turn the lens rings by hand.;?;99
....Progress;0;How far the camera is with reading the lens data.;?;99
...Shading;S;Evens out the brightness over the picture.;;99
....Shading;S;Switches the correction on or off.;Off, On =On;99
${['R','G','B'].map(c=>[['Saw H','sawtooth, horizontal'],['Par H','parabola, horizontal'],['Saw V','sawtooth, vertical'],['Par V','parabola, vertical']].map(a=>`....${c} ${a[0]};S;${{R:'Red',G:'Green',B:'Blue'}[c]}: ${a[1]}.;0..99 (50);99`).join('\n')).join('\n')}
...Apt Flw Iris;3;Corrects sharpness for the iris opening.;Off, On;99 76
..Files;1;Stores and recalls lens files.;;99 57
...Store Lens File;1;Saves the lens settings.;;99
....File Select;1;File to save to.;LCam1, LCam2, LCam3, LCam4 =LCam1;99
....Store;1;Saves the settings in the chosen file.;Exec;99
...Recall Lens File;1;Loads lens settings.;;99
....File Select;1;File to load.;LCam1, LCam2, LCam3, LCam4 =LCam1;100
....Recall;1;Loads the chosen file. It replaces the present settings.;Exec;100
.Intercom;1;Microphone and sound of the headsets.;;100 52
..Cam Mic;1;Where the camera microphone goes. Switch follows the buttons.;Off, Switch, Track, Prod =Switch;100
..Cam Mic Gain;1;Gain of the camera microphone.;0dB, 12dB, 24dB, 40dB =40dB;100
..Cam Mic Power;1;12 V power for the microphone.;Off, On;100
${EAR('Cam','camera',100)}
..Cam Tracker;1;Ear where the tracker sounds.;Off, Left, Right, Both =Both;100
..Cam Tracker lvl;1;Volume of the tracker in the camera headset.;0..99 (50);100 52
..Cam Boost;1;The guide gives no explanation.;Off, On;100
..Tracker;1;Second headset, on the Auxiliary connector.;;100 53
...Tracker Mic To;1;Where the tracker microphone goes.;Off, Cam, Eng, Prod, All =Off;100
...Tracker Mic Gain;1;Gain of the tracker microphone.;0dB, 12dB, 24dB, 40dB =40dB;100
...Tracker Mic Pwr;1;12 V power for the microphone.;Off, On;100
...Tracker Mic Src;1;Engineering channel or the tracker's own voice in the headphones.;Eng, Side =Side;100
${EAR('Tracker','tracker',100)}
...Tracker Cam;1;Ear where the camera microphone sounds.;Off, Left, Right, Both =Both;100
...Tracker Lvl;1;Volume of the tracker headset.;0..99 (50);100
...Tracker Boost;1;The guide gives no explanation.;Off, On;101
.Audio;1;The two analog sound inputs.;;101 50
..Audio Gain Mode;1;Level set on the camera (Loc) or by the XCU (Ext).;Loc, Ext =Ext;101
${[1,2].map(n=>`..Audio ${n} Level;1;Input level, when Audio Gain Mode is Loc. For a line signal the range is -10 to +4 dBu.;-22dB, -28dB, -34dB, -40dB, -46dB, -52dB, -58dB, -64dB =-64dB;101\n..Audio ${n} HPF;1;Filter against hum and low noise.;Off, On;101\n..Audio ${n} ALC;1;Automatic level.;Off, On =On;101`).join('\n')}
.Tally;0;The on-air lamps.;;101
..On Air Lamp;0;Lamp on the front of a large viewfinder.;Enable, Disable =Enable;101
..On Air Lamp Lvl;0;Brightness of that lamp.;0..99 (99);101
..On Air Lamp Handgrip;0;Lamp on the handle. The guide gives no explanation of the choices.;Switch, Input, Off =Switch;101
..Lock;0;Locks some controls while the camera is on air.;Off, On =On;101
..Source;0;Where the tally signal comes from.;GPIO, Ethernet, Serial =Ethernet;101
.Fan Profile;2;Normal or quiet fan.;Default, Silent =Default;101
.CAWB Settings;S;Automatic white balance.;;101
..CAWB Speed;S;Speed.;1..40 (4);101
..CAWB Gain;S;Gain.;1..40 (10);101
.IP Settings;0;Network address of the camera.;;101
..IP Mode;0;Automatic or by hand.;Auto, Manual =Auto;101
..IP Address;0;Address in four parts.;;101 102
${[['1..250',169],['0..255',254],['0..255',1],['1..254',220]].map((v,i)=>`...IP Address ${i+1};0;Part ${i+1} of the address.;${v[0]} (${v[1]});102`).join('\n')}
..IP Netmask;0;Subnet mask in four parts.;;102
${[255,255,0,0].map((v,i)=>`...Subnet Mask ${i+1};0;Part ${i+1} of the mask.;0..255 (${v});102`).join('\n')}
..Apply Settings;0;Uses the new address.;Exec;102
.PCI ID;0;Number for control from a PC.;0..8 (1);102
.Signals;0;What comes out of the video connectors.;;102
..HD-SDI(B) Video;3;Signal on the VF Out/Main Out connector.;Main, VF-HD, VF-SD, VF-Ext =VF-HD;102
..ExtOut Stream;3;EXT Out connector.;;102
...Extern Output;3;External video on the EXT Out connector. Page 119 says that Ext3 is the default.;Ext1, Ext2, Ext3 =Ext1;102 119
..TP Stream;3;TP Out connector on the side.;;102
...TP Output;3;Teleprompter or viewfinder signal.;TP, VF =TP;102 122
..Video Inrush Lim;3;The guide only calls it an advanced setting.;Off, On;102
..H-Phase;0;Horizontal phase of the main signals.;0..99 (50);102
Diagnostics;0;State of the camera. You can't change anything here.;;81 103
.Communication;0;Connections with other devices.;;103
..Connections;2;What is connected.;;103
...BS Connected;2;Whether an XCU or base station is connected.;?;103
...C2IP Panels;2;Number of control panels.;?;103
...LDK Connect GW;2;Whether there is a Connect Gateway.;?;103
...Ser Stats (DTCP);2;Advanced.;?;103
...Ser Stats (PCI);2;Advanced.;?;103
...SPI Stats;2;Advanced.;?;103
..Transmission;0;Cable to the base station.;;103
...Cable Length;0;Percent of the longest cable. Above 100 is out of specification.;?;103
...Cable Status;0;OK, critical, error or no signal.;?;103
...Signal Status;0;OK, critical, error or no signal.;?;103
...BS->CAM;S;From the base station to the camera.;;103
....Cable Status;S;OK, critical, error or no signal.;?;103
....Signal Status;S;OK, critical, error or no signal.;?;103
....RX Margin;S;Optical margin, in dB.;?;103
...CAM -> BS;0;From the camera to the base station.;;103
....Cable Status;0;OK, critical, error or no signal.;?;103
....Signal Status;0;OK, critical, error or no signal.;?;103
....RX Margin;0;Optical margin, in dB.;?;103
..Transm Details;0;Readings of the optical module.;;103
${[['Opt Module','Type of module'],['RX Power (uW)','Received power'],['RX Power (dBm)','Received power'],['TX Power (uW)','Sent power'],['TX Power (dBm)','Sent power'],['Module Temp (C)','Temperature in Celsius'],['Module Temp (F)','Temperature in Fahrenheit'],['Optical Signal','OK or loss'],['RX Locked','Yes or no'],['Frame Locked','Yes or no'],['System Locked','Yes or no'],['Profile','3G or HD, optimal or robot'],['BS->CAM','Advanced'],['Data Error Stats','Advanced']].map((r,i)=>`...${r[0]};${i==10?0:'S'};${r[1]}.;?;${i<4?103:104}`).join('\n')}
..Ethernet;2;Network connection.;;104
...MAC-Address;2;Network address of the hardware.;?;104
...Link state;2;Connected or not.;?;104
...Link type;2;Speed of the connection.;?;104
.Configuration;2;What the system consists of.;;104
..Camera;2;The camera head.;;104
${['Type','PID','Alias','Device ID','Number','Number (stand-alone)','Number Default'].map(n=>`...${n};2;${{PID:'Product number.',Alias:'Name that the info screen shows.','Number (stand-alone)':'Camera number when it works without a base station. The menu line itself is called Number.'}[n]||n+' of the camera.'};?;104`).join('\n')}
..Adapter;2;The adapter.;;104
...Type;2;Type of adapter.;?;104
...Type Number;2;LDX5419 or LDX5421.;?;104
..Viewfinder;2;The viewfinder.;;104
...Type;2;Type of the connected viewfinder.;?;104
..Lens;2;The lens. The table gives no more.;?;104
.Package Info;2;Software versions.;;104
..Camera Package;2;Software of the camera head.;;104
${['Package','Package 12NC','Package Version','Component','SW/FW Valid','SW/FW 12NC','SW/FW Version'].map((n,i)=>`...${n};2;Shows it.;?;${i?105:104}`).join('\n')}
..Adapter Package;2;Software of the adapter.;;105
${['Package','Package 12NC','SW/FW Name','SW/FW 12NC','SW/FW Version'].map(n=>`...${n};2;Shows it.;?;105`).join('\n')}
Service;3;Test signals, files for service and calibrations.;;81 106
.Pref Network;3;Network used for control.;Serial, Ethernet =Ethernet;106
.Test Signals;3;Signals to test the video path.;;106
..Test Signal;3;Switches the test signal on or off.;Off, On;106
..Test Select;3;Sawtooth or steps, normal or at 400%.;SawT, Step, SawT400, Step400 =SawT;106
.Info Files;S;Files for a service engineer.;;106
${['Write Config','Write Settings','Write Usage','Copy Latest','Copy All'].map(n=>`..${n};S;Advanced.;Exec;106`).join('\n')}
.Log Files;S;Log files for a service engineer.;;106
${['Write RP APP','Copy Latest'].map(n=>`..${n};S;Advanced.;Exec;106`).join('\n')}
.Calibrations;3;Calibrates the camera.;;106 111
..3200K Calibr;S;The guide does not recommend it.;;106
...3200K Calibr;S;Runs the calibration. Not recommended.;Off, On;106
...3200K Reset;S;Factory or measured value. Not recommended.;Fact, Cust =Fact;106
..ADC Calibr;S;The guide does not recommend it.;;106
...ADC Calibr;S;Runs the calibration. Not recommended.;Exec;106
...Status;S;State of the calibration.;?;106
...Progress;S;Progress in percent.;?;106
..Black Calibr;3;Evens out black over the whole picture.;;106 111
...Black Cal;3;Starts the calibration, up to 80 seconds. The lens is capped by itself.;Exec;106 111
...Status;3;State of the calibration.;?;106
...Progress;3;Progress in percent.;?;106
...Calibr Temp;3;Camera temperature for the calibration: 37 degrees Celsius or the present one.;37 C, Act =37 C;106 111
...Act Temp;3;Temperature of the camera now.;?;106
...Load at startup;S;Loads the calibration when the camera starts.;Off, On =On;106
.SD Card;S;The memory card inside the camera.;;106 112
..Format;S;Formats the card, about one minute.;Exec;107 112
..Status;S;State of the formatting.;?;107
Licenses;S;Adds functions with a license file. The guide explains this menu, but it is not in the tables and the guide gives no user level.;;110
.New Licenses;S;Installs a license from a USB stick or over FTP.;;110
..Time;S;Date, time and time zone. Set them right first.;;110
...Time&Date OK?;S;Confirm this after every start of the camera before you add a license.;Yes, No;110
...Change Time;S;Sets the time.;>;110
...Change Date;S;Sets the date.;>;110
..Find Licenses;S;Looks for license files.;;110
...Search Next;S;Starts the search.;Exec;110
...Add License;S;Installs the license that was found.;Exec;110
.Active Licenses;S;Licenses that work now.;>;110
.Planned Licenses;S;Licenses that start later.;>;110
.Trial Licenses;S;Tries a function for 3 minutes, without a license file.;>;110`;
/* tree: {n, lv, what, v, d (default), p, kids, up, id} */
const LDXR={n:'Main',kids:[]};
{const st=[LDXR];LDXT.trim().split('\n').forEach((l,id)=>{const d=l.match(/^\.*/)[0].length,[n,lv,what,v,p]=l.slice(d).split(';'),u=st[d];if(!u||p==null)throw Error('Menu line '+l);
 const [a,df]=v.split(' =');const o={n,lv,what,v:a,d:df,id,up:u,kids:null,p:p.split(' ').map(Number)};(u.kids=u.kids||[]).push(o);st.length=d+1;st.push(o)})}
const LDXL={0:'User 0',1:'User 1',2:'User 2',3:'User 3',S:'Service'};
const LDXV=o=>!o.v?'':o.v=='>'?'Not explained in the guide':o.v=='?'?'The camera shows this':o.v+(o.d?'. Default: '+o.d:'');
const LDXM=LDXR.kids.map(m=>{const items=[],w=(n,at)=>n.kids?.forEach(k=>{if(k.kids)w(k,at+' > '+k.n);else items.push({n:k.n,at,what:k.what+(k.lv=='0'?'':' From user level '+LDXL[k.lv]+'.'),opts:LDXV(k),p:k.p,go:k.id})});w(m,m.n);if(!items.length)items.push({n:m.n,at:'Main',what:m.what,opts:LDXV(m),p:m.p,go:m.id});return {n:m.n,p:m.p[0],what:m.what,items}});
const LDXF=path=>{let o=LDXR;for(const s of path.split(' > ')){o=(o.kids||[]).find(k=>k.n==s);if(!o)throw Error('No menu item '+path)}return o.id};
