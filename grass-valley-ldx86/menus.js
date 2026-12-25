/* Camera menu of the LDX 86 Series, from the menu reference tables of the user guide 3922 496 32221 v2.0, pages 80 to 101.
   Line: dots = depth, name ; user level (0, 1, 2, 3 or S = Service) ; what it does ; values ; pages.
   Values: "a, b" is a list, "=x" after a list is the default, "0..99 (50)" a range with its default, "?" is a reading that the camera shows. */
const LDXT=`
Operator Toolbox;0;Things that help the operator while shooting: marks in the viewfinder, user buttons and files.;;79 80
.Indicators;0;Marks shown over the viewfinder picture.;;80
..Zoom Indicator;0;Shows the zoom position, from 0 (wide) to 99 (tele).;Off, On;80 43
..Iris Indicator;0;Shows the iris value. Turns the focus indicator off.;Off, On;80 43
..Focus Indicator;0;Shows the focus position. Turns the iris indicator off.;Off, On;80 43
..Filter Indicator;0;Shows the optical filter in use. Turns the depth of field indicator off.;Off, On;80 43
..DOF Indicator;0;Shows the depth of field, if the lens supports it. Turns the filter indicator off.;Off, On;80 43
..Center Cross;0;Shows a cross in the center of the picture.;Off, On;80 44
..Safe Area;0;Frame around the part that any TV shows.;;80 44
...Safe Area;0;Switches the safe area on or off.;Off, On;80
...Safe Area Type;0;Aspect ratio of the safe area. The table prints 5:9 as the second choice.;16:9, 5:9, 14:9, 4:3 =16:9;80
..Marker;0;Shows the limits of another aspect ratio.;;80 44
...Marker;0;Switches the marker on or off.;Off, On;80
...Marker Type;0;Aspect ratio of the marker.;15:9, 14:9, 4:3 =4:3;80
...Marker Style;0;Dotted lines, shaded areas or both.;Dot, Shad, Both =Dot;80
...Marker Shading;0;Shaded: you see through it. Black: you don't. Only with the Shad or Both style.;Shad, Black =Shad;80
..Zebra;0;Diagonal stripes over bright parts of the picture.;;80
...Zebra;0;Switches the stripes on or off.;Off, On;80
...Zebra Mode;3;Level marks everything brighter than the set level. Band marks 2.5% around it.;Level, Band =Level;80
...Zebra Level;3;Level where the stripes start, in percent. Above 100% they mark overexposed parts.;0..117 (90);80
...Zebra Contrast;3;Strength of the stripes.;0..99 (15);80
..Focus Assist;0;Adds a crawling effect to the parts that are in focus. The Foc+ lamp in the viewfinder lights while it is on.;Off, On;80 47
..Ind White Lvl;2;Brightness of the marks. 0 is very dark, 99 very bright.;0..99 (70);80
..AutoIris Area;S;Shows the area that auto iris measures.;Off, On;80
.VF Monitoring;2;Signal shown in the viewfinder.;YCrCb, Y, R, G, B, -G, R-G, B-G =YCrCb;80
.VF Detail;0;Extra sharpness in the viewfinder picture only.;;80
..VF Detail;0;Switches it off, on, or to a stronger setting.;Off, On, Boost =On;80
..Super Coarse;0;Switches very coarse detail on or off.;Off, On;81
..Detail Level;0;Amount of detail.;0..99 (50);81
..Slicer;0;Keeps the detail away from noise.;0..99 (20);81
..Vert Detail Lvl;3;Amount of vertical detail.;0..99 (50);81
..Coarse/Fine;3;Balance between coarse and fine structures: 0 is coarse, 99 is fine.;0..99 (90);81
..Level Dep;3;Level where the detail starts to work.;0..99 (30);81
..Soft Detail;3;Adds less detail at large transitions.;Off, On =On;81
..Soft Detail Lvl;3;Upper limit for soft detail.;0..99 (50);81
.VF Mode;2;How the high-speed phases are combined for the viewfinder, on high-speed cameras.;Combined, 1 Phase, 2 Phases, 3 Phases =Combined;81
.Menu Settings;2;How the menu itself behaves.;;81
..Rotary Speed;2;How quickly the menu reacts to the menu control.;1..10 (5);81
..Menu Display;2;Keeps the menu on screen, or clears it after a time.;On, Time =Time;81
..Menu Time;2;Seconds until the menu clears.;3..30 (10);81
..Menu White Lvl;2;Brightness of the menu text.;0..99 (70);81
.Intercom;3;Intercom volume and your own voice in the headset.;;81
..Prod Vol Ctrl;3;The upper volume control on the back changes only the production channel, or the whole intercom.;Prod, Master =Prod;81
..Cam Sidetone;3;Your own voice in the camera headset. Only the right ear changes.;0..99 (75);81 52
..Tracker Sidetone;3;The tracker's own voice in the tracker headset.;0..99 (75);81 52
.Buttons;0;What the buttons do and how they switch. Page 39 calls this menu User Buttons.;;81 39
..SW1;0;Function of SW1 on the left side.;Call, EXT1, EXT2, PROD, ENG, Select =EXT1;81
..SW1 Mode;0;Momentary: works while you hold it. Alternating: press once for on, again for off.;Mom, Alt =Mom;81
..SW2;0;Function of SW2 on the left side.;EIris, Zoom, FocAst, EXT1, EXT2, PROD, ENG =EXT2;81
..SW2 Mode;0;Momentary: works while you hold it. Alternating: press once for on, again for off.;Mom, Alt =Mom;81
..PickMe Mode;1;PickMe buttons. Momentary: works while you hold it. Alternating: press once for on, again for off.;Mom, Alt =Mom;81
..Handgrip Left;1;Function of the left button under the handle.;Prod, Eng =Prod;82
..Eng Mode;1;Eng button on the back. Momentary: works while you hold it. Alternating: press once for on, again for off.;Mom, Alt =Mom;82
..LED Brightness;0;Brightness of the lamps in the buttons on the back.;High, Low =High;82
..Ret A/Ext1;0;External video that the Ret A and Ext1 buttons show.;EXT1, EXT2 =EXT1;82
..Ret A Mode;0;Momentary: works while you hold it. Alternating: press once for on, again for off.;Mom, Alt =Mom;82
..Ret B/Ext2;0;External video that the Ret B and Ext2 buttons show.;EXT2, EXT3 =EXT2;82
..Ret B Mode;0;Momentary: works while you hold it. Alternating: press once for on, again for off.;Mom, Alt =Mom;82
..VTR Lens;1;Function of the VTR button on the lens.;PROD, ENG, Zoom, EXT1, EXT2 =PROD;82
..VTR Lens Mode;1;Momentary: works while you hold it. Alternating: press once for on, again for off.;Mom, Alt =Mom;82
..RET Lens;1;Function of the RET button on the lens.;EXT, Zoom, FocAst =EXT;82
..RET Lens Mode;1;Momentary: works while you hold it. Alternating: press once for on, again for off.;Mom, Alt =Mom;82
..RET2;1;Function of the RET 2 button on the lens.;Zoom, EXT2 =EXT2;82
..RET2 Mode;1;Momentary: works while you hold it. Alternating: press once for on, again for off.;Mom, Alt =Mom;82
..SXP F1;1;Function of button F1 on the SuperXpander.;None, ND, FX, Bars, Prog, Back, Info, PickMe =None;82
..SXP F2;1;Function of button F2 on the SuperXpander.;None, ND, FX, Bars, Prog, Back, Info, PickMe =None;82
..SXP F3;1;Function of button F3 on the SuperXpander.;None, ND, FX, Bars, Prog, Back, Info, PickMe =None;82
.Zoom Settings;0;Zoom control on top of the handle, if there is one.;;82
..Handgrip Zoom;0;Switches the zoom control on or off.;Off, On =On;82
..Zoom Speed;3;Speed of the zoom.;1..10 (5);82
..Zoom Curve;3;How the zoom reacts: 0 linear, 1 low, 2 medium, 3 steep.;0, 1, 2, 3 =0;82
..Zoom/Focus;0;Local or remote control. Only with a SuperXpander.;Loc, Rem =Loc;82
.Files;1;Stores and recalls operator files: how the camera is set up for the operator.;;82 56
..Store Oper File;1;Saves the present operator settings.;;83
...File Select;1;File to save to. Files on a USB stick are in the list too.;Standard, OCam1, OCam2, OCam3, OCam4 =OCam1;83 56
...Store;1;Saves the settings in the chosen file.;Exec;83
..Recll Oper File;1;Loads operator settings.;;83
...File Select;1;File to load.;Standard, OCam1, OCam2, OCam3, OCam4 =OCam1;83 56
...Recall;1;Loads the chosen file. It replaces the present settings.;Exec;83
..USB;2;The USB stick.;;83
...Name;2;Name of the stick.;?;83
...Free Space;2;Space left, in MB.;?;83
...No of Files;2;Number of files on it.;?;83
..USB Files;2;Files on the USB stick.;;83
...File Select;2;Chooses a file.;?;83
...Delete;2;Deletes the chosen file.;Exec;83
...Filename;2;Changes the name of the file.;?;83
...Attribute;2;Read only, or read and write.;R/W, R =R;83
..Notch EXT;0;Switches the external notch filter on or off.;Off, On;83
..EXT AspectRatio;0;Shape of the external video in the viewfinder.;16:9, 4:3 =4:3;83
Production Setup;0;What you set for a production: gain, black, gamma, exposure, color and video mode.;;79 84
.Levels;2;Gain, black, gamma and the white limiter.;;84
..Gain;2;Makes the picture brighter or darker electronically.;;84 60
...Master Gain;2;Gain in dB, in steps of 0.1.;-3.0..18.0 (0);84
...Gain Presets;2;Values for the gain switch on the side.;;84 60
....Gain -;2;Always -3 dB.;-3 dB;84
....Gain +;2;First step up.;3 dB, 6 dB, 9 dB, 12 dB =3 dB;84
....Gain ++;2;Second step up.;6 dB, 9 dB, 12 dB, 15 dB =6 dB;84
....Gain +++;2;Third step up.;9 dB, 12 dB, 15 dB, 18 dB =12 dB;84
..Black;2;The dark parts of the picture.;;84 63
...Black Stretch;3;Changes the dark parts only. The [!] lamp in the viewfinder lights while it is on.;Off, On;84 63
...Black Str Level;3;Below 50 the dark parts get darker, above 50 lighter.;0..99 (50);84
...Black Str Type;3;Press darkens, Stretch shows more shades.;Press, Stretch =Stretch;84
...Master Black;2;Level that counts as pure black.;0..99 (50);84
...Advanced;3;Black level per color.;;84
....Master Black;3;Level that counts as pure black.;0..99 (50);84
....Black R;3;Black level of red.;0..99 (50);84
....Black G;3;Black level of green.;0..99 (50);84
....Black B;3;Black level of blue.;0..99 (50);84
..Gamma;2;How the middle tones look.;;84 61
...Curve;3;Standard gamma curve.;BBC04, BBC05, BBC06, ARD, ITU709, Gamma-J, Gamma-S =ITU709;84
...Preset;2;Nominal (0.45), linear, or adjustable with Master Gamma.;Nom, Lin, Var =Nom;84 62
...Master Gamma;3;Gamma level: 0 is slope 1.00, 99 is slope 0.35.;0..99 (76);84 62
...Gamma R;3;Gamma of red.;0..99 (76);84
...Gamma G;3;Gamma of green.;0..99 (76);84
...Gamma B;3;Gamma of blue.;0..99 (76);84
..White Limiter;S;Limits the brightest parts.;;84
...White Limiter;S;Switches the limiter on or off.;Off, On =On;84
...Master;S;Level where the picture clips, in percent.;87.7..109.1 (105);85
.Exposure;0;Iris, lighting and exposure time.;;85
..Iris;0;Automatic iris.;;85 48
...Auto Iris;0;Keeps the exposure right when the light changes.;;85 48
....Auto Iris;0;Switches it on or off. If the lens has an auto iris switch, put that on too.;Off, On;85 48
....Area;S;Part of the picture that is measured.;Top, Spot S, Spot M, Spot L, Full, Bottom, Custom =Top;85 48
....Custom Area;S;Your own measuring areas.;;85 48
.....Area 1;S;Area where the highest light level is measured, when Area is set to Custom.;;85
......Top;S;Top edge of the area.;0..99 (57);85
......Bottom;S;Bottom edge of the area.;0..99 (86);85
......Left;S;Left edge of the area.;0..99 (24);85
......Right;S;Right edge of the area.;0..99 (76);85
.....Area 2;S;Area where the average light level is measured, when Area is set to Custom.;;85
......Top;S;Top edge of the area.;0..99 (27);85
......Bottom;S;Bottom edge of the area.;0..99 (57);85
......Left;S;Left edge of the area.;0..99 (5);85
......Right;S;Right edge of the area.;0..99 (95);85
....Peak/Average;3;Balance of the measurement: low values follow the peaks, high values the average.;0..99 (64);85 48
....Auto Iris SP;3;Target exposure. Higher gives a brighter picture.;0..99 (35);85 48
....Mom Iris SP;3;Target for momentary iris.;0..99 (50);85 48
....Auto Iris Gain;3;Speed: 5 is slow, 10 is fast.;5..10 (5);85 48
..Extended Iris;0;Controls iris, gain and exposure time together.;;85 48
...Extended Iris;0;Switches it on or off. Gain and exposure controls are blocked while it is on.;Off, On;85 48
...Gain Speed;S;How quickly the gain changes.;1..20 (5);85
...ExpTime Speed;S;How quickly the exposure time changes.;1..20 (4);85
...Min Iris;3;Smallest opening.;F5.6, F8.0, F11.0, F16.0 =F16.0;85
...Max Iris;3;Largest opening.;F1.4, F2.0, F2.8, F4.0, F5.6 =F2.0;85
...Min.ExpTime;3;Shortest exposure time.;1/100, 1/200, 1/500 =1/500;85
...Max Gain;3;Highest gain, in dB.;0..15 (15);85
..Lighting;1;Reduces flicker of lights with another frequency than the camera.;;85 66
...Lighting;1;Switches it on or off.;Off, On;85
...Correction;1;Fine adjustment when the exposure time is 50 Hz or 60 Hz.;-10..10 (0);85 66
..Acq Timing;1;Shifts the moment of recording.;;85 66
...V-Shift;1;Removes a black bar when you film a screen.;Off, On;85 66
...V-Shift Time;1;Size of the shift. Turn until the bar is gone.;0..99 (0);86 66
..Exp Time;1;Exposure time. Not for the HiSpeed and XtremeSpeed cameras. The table lists no values.;>;86
..LED Wall Filter;2;Reduces moiré patterns from LED walls.;Off, On;86 67
.Color;0;Color temperature, saturation and matrix.;;86
..Color Temp;2;Fits the camera to the color of the light.;;86 67
...Color Filter;2;Warmer (above 0) or cooler (below 0) picture.;-100..100 (0);86 67
...Color Temp;2;Color temperature in kelvin.;2000..20000 (3200);86
...Tint;2;Balance between green (above 0) and magenta (below 0).;-150..150 (0);86 67
...Advanced;2;Gain per color.;;86
....Gain R;2;Gain of red.;0..99 (50);86
....Gain G;2;Gain of green.;0..99 (50);86
....Gain B;2;Gain of blue.;0..99 (50);86
....Range;2;Range of these controls.;3dB, 6dB =3dB;86
....x;3;Chromaticity, about. The camera only shows it.;?;86
....y;3;Chromaticity, about. The camera only shows it.;?;86
..Saturation;0;Strength of the colors, in percent. 0 is black and white.;0..200 (100);86 70
..Matrix;2;Color matrix.;;86
...Matrix;2;Preset. Skin is for skin tones, CoolFL for mixed fluorescent light, XGL for vivid colors. 1:1 is off.;EBU, Skin, B/W, RAI, BBC, 1:1, CoolFL, XGL, Var1, Var2 =XGL;86
...Mat/Gam Order;S;Matrix before gamma (M/G) or after it (G/M).;G/M, M/G =M/G;86
...Advanced;S;Own matrix, for Var1 and Var2.;;86
....G->R;S;Green into red.;0..99 (50);86
....B->R;S;Blue into red.;0..99 (50);86
....R->G;S;Red into green.;0..99 (50);87
....B->G;S;Blue into green.;0..99 (50);87
....R->B;S;Red into blue.;0..99 (50);87
....G->B;S;Green into blue.;0..99 (50);87
.Image Control;0;Freezes, flips or shifts the picture.;;87 77
..Freeze;2;Freezes the picture, so that you can set things up. Not in 3X and 6X modes.;Off, On;87 77
..Reverse Scan;0;Flips the picture when the camera is mounted rotated.;;87 78
...Reverse Scan;0;Switches it on or off.;Off, On;87
...Mode;0;Flips it sideways, upside down, or both.;Horiz, Vert, Both =Horiz;87
..Image Shift;0;Moves the picture a little.;;87
...Horizontal;0;Sideways, in pixels.;-20..20 (0);87
...Vertical;0;Up or down, in lines.;-4..4 (0);87
.Files;1;Stores and recalls scene files: the picture settings.;;87 56
..Store Scene File;2;Saves the present picture settings.;;87
...File Select;2;File to save to.;Standard, SCam1, SCam2, SCam3, SCam4 =SCam1;87
...Store;2;Saves the settings in the chosen file.;Exec;87
..Recll Scene File;1;Loads picture settings.;;87
...File Select;1;File to load.;Standard, SCam1, SCam2, SCam3, SCam4 =SCam1;87
...Recall;1;Loads the chosen file. While the camera is on air, the values wait until it goes off air.;Exec;87 56
..Attributes;2;Protects a file.;;87
...File Select;2;Chooses the file.;?;87
...Filename;2;Name of the file.;?;87
...Attribute;2;Read only, or read and write.;R/W, R =R/W;87
.Video Mode;3;Picture format and speed. Which modes you see depends on the camera model and its licenses. The table prints 1080i150 and 720p159 as examples and does not list them all.;1080i150;87 19
.Sensitivity;3;The picture of this menu shows the line, but the tables do not have it. The gain table names these three modes.;Nom, HiQ, HiSens =Nom;37 61
Creative Control;2;The look of the picture: filters, contrast, knee, color correction and sharpness.;;79 88
.Levels;2;Filters, contrast, knee and flare.;;88
..Filters;2;The two optical filter wheels.;;88 65
...ND Filter;2;Takes away light: 1/4 is 2 stops, 1/16 is 4, 1/64 is 6.;Clear, ND 1/4, ND 1/16, ND 1/64 =Clear;88 65
...FX Filter;2;Four-point star, soft focus, or the lens closed (Cap).;Clear, Star 4P, Sft Fcs, Cap =Clear;88 65
..Contrast;3;Brightness of the dark, middle and bright parts.;;88 62
...Contrast;3;Switches the adjustment on or off.;Off, On;88
...Shadows;3;Dark parts. Below 50 is darker, above 50 brighter.;0..99 (50);88
...Midtones;3;Middle tones.;0..99 (50);88
...Highlights;3;Bright parts.;0..99 (50);88
..Knee;2;Keeps detail in very bright parts. The lines below belong to the PowerCurves mode.;;88 63
...Knee;2;Off, adjustable or automatic.;Off, Var, Auto =Off;88 63
...Knee Type;3;Signal that the knee works on: luminance or the strongest color.;Y, NAM =Y;88
...Point;3;Level where the knee starts, in percent.;0..90 (35);88 64
...Fade Level;3;Fades between the knee curve (0) and a straight line (99).;0..99 (0);88 64
...Limit Out;3;Highest output level, in percent. Page 64 gives 100 to 118%.;100..109 (100);88 64
...Max In;3;Highest input level, in percent.;100..800 (200);88 64
...Saturation;3;Color above the knee.;Off, On;88
...Saturation Lvl;3;Strength of that color.;0..99 (50);88
...Advanced;S;Knee mode and reference.;;88
....Knee Mode;S;PowerCurves, or compatible with cameras that don't have it.;Compat, PwrCurves =PwrCurves;88 65
....Auto Ref;S;Reference level for the automatic knee.;0..99 (30);88
..Knee (compatibility mode);2;These lines take the place of the others when Knee Mode is Compat.;;88 65
...Knee;2;Off, adjustable or automatic.;Off, Var, Auto =Off;88
...Knee Type;3;Signal that the knee works on: luminance or the strongest color.;Y, NAM =Y;88
...Slope M;3;How much it compresses.;0..99 (50);88 65
...Point M;3;Level where it starts.;0..99 (60);88 65
...Advanced;S;More settings of the knee.;;88
....Knee Mode;S;PowerCurves, or compatible with cameras that don't have it.;Compat, PwrCurves =PwrCurves;89
....Knee Limit;S;Level where the limiter starts.;0..99 (99);89
....Desat;3;Takes color away above the knee, against color casts.;Off, On;89
....Desat Level;3;How much color it takes away.;0..99 (50);89
....Auto Point;S;Level where the automatic knee starts.;0..99 (30);89
....Auto Ref;S;Reference level for the automatic knee.;0..99 (30);89
..Flare;3;Corrects stray light in the lens.;;89
...Flare;3;Switches the correction on or off.;Off, On =On;89
...Red;3;Correction for red.;0..99 (10);89
...Green;3;Correction for green.;0..99 (15);89
...Blue;3;Correction for blue.;0..99 (25);89
.Color;3;Color correction.;;89
..Color Adjustment;3;Changes one part of the colors.;;89 71
...Col Corr;3;Color corrector.;;89 72
....Col Corr;3;Switches the corrector on or off, with all active sets.;Off, On;89 72
....Col Corr View;3;Shows the chosen color area in the main signal. Turn it off before you go on air.;Off, On;89 72
....VF View;3;Shows the chosen color area in the viewfinder.;Off, On;89 72
....Set;3;Set to work on. Some models have 2 sets, others 6.;1, 2, 3, 4, 5, 6 =1;89 71
....Set On/Off;3;Switches this set on or off. While it is off, you can't change it.;Off, On;89
....Color;3;Color area, in steps of 22.5 degrees on the color wheel.;0..359.99 (0);89
....Width;3;Width of the area, in degrees.;22.5..360 (101);89
....Hue;3;Shifts the color, in degrees.;-180..180 (112);89
....Sat;3;Strength of the color.;0..99 (0);89
....Luminance;3;Brightness of the color.;0..99 (0);89
....Color Name;3;Name of the area on the color wheel. The camera shows it.;?;89
....Smoothing;3;How softly the correction blends in.;Sharp, Medium, Smooth =Medium;89 73
....Reset;3;Sets all sets back.;Exec;89
...Col Protect;3;Keeps detail in very strong colored light.;;89 71
....Col Protect;3;Switches it on or off.;Off, On;90 71
....Col Protect Lvl;3;Level of the protection, in percent.;0..150 (75);90
.Sharpness;2;Detail and skin detail.;;90 73
..Detail;2;Makes edges look sharper.;;90 73
...Detail;3;Switches detail on or off.;Off, On =On;90
...Detail Level;2;Amount of detail.;0..99 (50);90
...Detail Source;3;Color that the detail is made from.;R+G, R, G, Y =Y;90
...Texture;3;Sharpness of very fine structures, such as fabric and leaves.;0..99 (50);90 73
...Advanced;3;Fine tuning of the detail.;;90
....Vert Detail Lvl;3;Amount of vertical detail.;0..99 (25);90
....Coarse/Fine;3;Balance between coarse and fine structures: 0 is coarse, 99 is fine.;0..99 (90);90
....Detail Level;3;The same as Detail Level one step up.;0..99 (50);90
....Level Dep;3;Less detail in the dark parts.;0..99 (30);90
....Noise Slicer;3;Keeps detail from sharpening noise.;0..99 (10);90
....Texture;3;Allows texture or not. Soft Detail only works without it.;Enabled, Disabled =Enabled;90 73
....Dtl Flw Gain;3;Less detail at high gain, because of the noise.;Off, On;90 74
....Dtl Flw Zoom;3;Changes the detail with the zoom.;Off, On;90 74
....Apt Flw Iris;3;Corrects sharpness for the iris opening.;Off, On;90
..Detail Equalizer;3;Detail for the dark, middle and bright parts.;;90 74
...Detail Equalizer;3;Switches it on or off.;Off, On;90
...Shadows;3;Detail in the dark parts. Below 50 is less, above 50 more.;0..99 (50);90
...Midtones;3;Detail in the middle tones.;0..99 (50);90
...Highlights;3;Detail in the bright parts.;0..99 (50);90
..Soft Detail;2;Adds less detail at large transitions. Only when Texture is disabled.;;90
...Soft Detail;2;Switches it on or off.;Off, On =On;90
...Soft Detail Lvl;2;Upper limit.;0..99 (50);90
..Knee Detail;3;Detail in the parts above the knee.;Off, 1, 2, 3, 4 =1;91
..Skin Detail;2;Own sharpness for one color area, mostly skin.;;91 75
...Skin Gate;2;Chooses one or more of the three color areas.;Off, 1, 2, 3, 1+2, 1+3, 2+3, 1+2+3 =Off;91 75
...Auto Skin Dtl;2;Measures the color for you. Try it here: choose Skin Gate 1, 2 or 3 first.;Off, On;91 75
...VF View;2;Shows the chosen area in the viewfinder.;Off, On;91
...Skin1 Level;2;Detail in area 1. Below 50 is softer.;0..99 (50);91 75
...Skin2 Level;2;Detail in area 2. Below 50 is softer.;0..99 (50);91 75
...Skin3 Level;2;Detail in area 3. Below 50 is softer.;0..99 (50);91 75
...Color Selection;3;The three color areas by hand.;;91
....Width1 Red;3;Width of area 1 in red.;0..99 (29);91
....Width1 Blue;3;Width of area 1 in blue.;0..99 (40);91
....Color1 Red;3;Color of area 1 in red.;0..99 (37);91
....Color1 Blue;3;Color of area 1 in blue.;0..99 (6);91
....Width2 Red;3;Width of area 2 in red.;0..99 (29);91
....Width2 Blue;3;Width of area 2 in blue.;0..99 (40);91
....Color2 Red;3;Color of area 2 in red.;0..99 (37);91
....Color2 Blue;3;Color of area 2 in blue.;0..99 (6);91
....Width3 Red;3;Width of area 3 in red.;0..99 (29);91
....Width3 Blue;3;Width of area 3 in blue.;0..99 (40);91
....Color3 Red;3;Color of area 3 in red.;0..99 (37);91
....Color3 Blue;3;Color of area 3 in blue.;0..99 (6);91
Configuration;0;General setup: security, lens, intercom, audio, network and signals.;;79 92
.Security;S;User level, PIN code and standard files. Opens with the PIN code.;;92 58
..Installed Level;S;User level of the camera. Turn the camera off and on to use it.;No Oper, User 0, User 1, User 2, User 3, Service =User 0;92 58
..PIN Code;S;Needed for the Service level. The factory code is 0000.;0000;92 58
..Customer Files;S;Your own standard files.;;92 57
...Store Cust Scene;S;Saves the picture settings as your standard scene file.;Exec;92
...Cust Scene Attr;S;Read only, or read and write.;R/W, R =R;92
...Store Cust Oper;S;Saves the operator settings as your standard operator file.;Exec;92
..Green Button;S;What the green Standard button recalls.;;92
...Standard Scene File;S;Factory or your own scene file.;Fact, Cust =Fact;92
...Standard Oper File;S;Factory or your own operator file.;Fact, Cust =Fact;92
...Scene File;S;Whether the button recalls the scene file.;Yes, No =Yes;92
...Oper File;S;Whether the button recalls the operator file.;Yes, No =No;92
..Factory Reset;S;Sets all camera settings back to the factory values.;Exec;92
.Disable camera;0;Locks all buttons of the camera.;Off, On;92 58
.Lens;0;Lens settings, corrections and files.;;92 47
..Lens Settings;0;How the camera talks to the lens.;;92
...Lens Connector;0;Connector in use, with a SuperXpander.;SXP, Camera =SXP;92
...Lens IF Type;0;Analog or digital lens.;Analog, Digital =Digital;92 47
...Lens IF Status;0;State of the connection with a digital lens.;?;92
...RE Iris Comp;0;Corrects the iris when you use a range extender.;Off, On;92
..Lens Corrections;0;Corrects faults of the lens.;;92
...CLASS;0;Corrects color fringes with data from the lens.;;92 47
....CLASS;0;Automatic or off.;Auto, Off =Auto;92
....Reset;0;Reads the lens data again.;Exec;93
....Status;0;Waiting means: turn the lens rings by hand.;?;93
....Progress;0;How far the camera is with reading the lens data.;?;93
...Shading;S;Evens out the brightness over the picture.;;93
....Shading;S;Switches the correction on or off.;Off, On =On;93
....R Saw H;S;Red: sawtooth, horizontal.;0..99 (50);93
....R Par H;S;Red: parabola, horizontal.;0..99 (50);93
....R Saw V;S;Red: sawtooth, vertical.;0..99 (50);93
....R Par V;S;Red: parabola, vertical.;0..99 (50);93
....G Saw H;S;Green: sawtooth, horizontal.;0..99 (50);93
....G Par H;S;Green: parabola, horizontal.;0..99 (50);93
....G Saw V;S;Green: sawtooth, vertical.;0..99 (50);93
....G Par V;S;Green: parabola, vertical.;0..99 (50);93
....B Saw H;S;Blue: sawtooth, horizontal.;0..99 (50);93
....B Par H;S;Blue: parabola, horizontal.;0..99 (50);93
....B Saw V;S;Blue: sawtooth, vertical.;0..99 (50);93
....B Par V;S;Blue: parabola, vertical.;0..99 (50);93
..Files;1;Stores and recalls lens files.;;93 57
...Store Lens File;1;Saves the lens settings.;;93
....File Select;1;File to save to.;LCam1, LCam2, LCam3, LCam4 =LCam1;93
....Store;1;Saves the settings in the chosen file.;Exec;93
...Recall Lens File;1;Loads lens settings.;;93
....File Select;1;File to load.;LCam1, LCam2, LCam3, LCam4 =LCam1;93
....Recall;1;Loads the chosen file. It replaces the present settings.;Exec;93
.Intercom;1;Microphone and sound of the headsets.;;93 52
..Cam Mic;1;Where the camera microphone goes. Switch follows the buttons.;Off, Switch, Track, Prod =Switch;93
..Cam Mic Gain;1;Gain of the camera microphone.;0dB, 40dB =40dB;94
..Cam Mic Power;1;12 V power for the microphone.;Off, On;94
..Cam Prod;1;Ear of the camera headset where the production channel sounds.;Off, Left, Right, Both =Both;94
..Cam Eng;1;Ear of the camera headset where the engineering channel sounds.;Off, Left, Right, Both =Both;94
..Cam Prog;1;Ear of the camera headset where the program channel sounds.;Off, Left, Right, Both =Both;94
..Cam Tracker;1;Ear where the tracker sounds.;Off, Left, Right, Both =Both;94
..Cam Tracker lvl;1;Volume of the tracker in the camera headset.;0..99 (50);94 52
..Tracker;1;Second headset, on the Auxiliary connector.;;94 53
...Tracker Mic To;1;Where the tracker microphone goes.;Off, Cam, Eng, Prod, All =Off;94
...Tracker Mic Gain;1;Gain of the tracker microphone.;0dB, 40dB =40dB;94
...Tracker Mic Pwr;1;12 V power for the microphone.;Off, On;94
...Tracker Mic Src;1;Engineering channel or the tracker's own voice in the headphones.;Eng, Side =Side;94
...Tracker Prod;1;Ear of the tracker headset where the production channel sounds.;Off, Left, Right, Both =Both;94
...Tracker Eng;1;Ear of the tracker headset where the engineering channel sounds.;Off, Left, Right, Both =Both;94
...Tracker Prog;1;Ear of the tracker headset where the program channel sounds.;Off, Left, Right, Both =Both;94
...Tracker Cam;1;Ear where the camera microphone sounds.;Off, Left, Right, Both =Both;94
...Tracker Lvl;1;Volume of the tracker headset.;0..99 (50);94
.Audio;1;The two analog sound inputs.;;94 50
..Audio Gain Mode;1;Level set on the camera (Loc) or by the XCU (Ext).;Loc, Ext =Ext;94
..Audio 1 Level;1;Input level, when Audio Gain Mode is Loc. For a line signal the range is -10 to +4 dBu.;-22dB, -28dB, -34dB, -40dB, -46dB, -52dB, -58dB, -64dB =-64dB;94
..Audio 1 HPF;1;Filter against hum and low noise.;Off, On;94
..Audio 2 Level;1;Input level, when Audio Gain Mode is Loc. For a line signal the range is -10 to +4 dBu.;-22dB, -28dB, -34dB, -40dB, -46dB, -52dB, -58dB, -64dB =-64dB;95
..Audio 2 HPF;1;Filter against hum and low noise.;Off, On;95
.Tally;0;The on-air lamps.;;95
..On Air Lamp;0;Lamp on the front of a large viewfinder.;Enable, Disable =Enable;95
..On Air Lamp Lvl;0;Brightness of that lamp.;0..99 (99);95
..On Air Lamp Handgrip;0;Lamp on the handle. The guide gives no explanation of the choices.;Switch, Input, Off =Switch;95
..Tally Lock;0;Locks some controls while the camera is on air.;Off, On =On;95
.AWB Settings;S;Automatic white balance.;;95
..AWB Speed;S;Speed.;1..40 (4);95
..AWB Gain;S;Gain.;1..40 (10);95
.IP Settings;0;Network address of the camera.;;95
..IP Mode;0;Automatic or by hand.;Auto, Manual =Auto;95
..IP Address;0;Address in four parts.;;95
...IP Address 1;0;Part 1 of the address.;1..250 (169);95
...IP Address 2;0;Part 2 of the address.;0..255 (254);95
...IP Address 3;0;Part 3 of the address.;0..255 (1);95
...IP Address 4;0;Part 4 of the address.;1..254 (220);95
..IP Netmask;0;Subnet mask in four parts.;;95
...Subnet Mask 1;0;Part 1 of the mask.;0..255 (255);95
...Subnet Mask 2;0;Part 2 of the mask.;0..255 (255);95
...Subnet Mask 3;0;Part 3 of the mask.;0..255 (0);95
...Subnet Mask 4;0;Part 4 of the mask.;0..255 (0);95
..Apply Settings;0;Uses the new address.;Exec;95
.PCI ID;0;Number for control from a PC.;0..8 (1);95
.Signals;0;What comes out of the video connectors.;;95
..VF/Main Output;3;Signal on the VF Out/Main Out connector.;Main, VF-HD, VF-SD, VF-Ext =VF-HD;95
..Extern Output;3;External video on the EXT Out connector. Page 111 says that Ext3 is the default.;Ext1, Ext2, Ext3 =Ext1;95 111
..TP Output;3;Teleprompter or viewfinder signal.;TP, VF =TP;95 114
..H-Phase;0;Horizontal phase of the main signals.;0..99 (50);95
Licenses;2;Adds functions with a license file.;;96
.Active Licenses;2;Licenses that work now.;;96
..WorldCam;2;State of this license, such as temporary, perpetual or trial.;?;96
..Time Left;2;Seconds left for the WorldCam license.;?;96
..Elite;2;State of this license, such as temporary, perpetual or trial.;?;96
..Time Left;2;Seconds left for the Elite license.;?;96
..Premiere;2;State of this license, such as temporary, perpetual or trial.;?;96
..Time Left;2;Seconds left for the Premiere license.;?;96
.Planned Licenses;2;Licenses that start later.;;96
..License Count;2;Number of licenses in the camera.;?;96
..Start Date;2;Start date of each license.;?;96
..Start Time;2;Start time of each license.;?;96
..Type;2;Type of the license.;?;96
..Duration;2;Duration in days.;?;96
.New Licenses;2;Installs a license from a USB stick or over FTP.;;96
..Time;2;The time now.;?;96
..Date;2;The date now.;?;96
..Change Time;2;Sets the time.;;96
...Hours (24h);2;Hours.;0..23 (0);96
...Minutes;2;Minutes.;0..59 (0);96
...Time Zone;2;Time zone, from UTC-12:00 to UTC+14:00. The default is UTC+1:00.;?;96
...Apply Time;2;Uses the new time.;Exec;96
..Change Date;2;Sets the date.;;96
...Days;2;Day.;1..31 (1);96
...Months;2;Month.;1..12 (1);96
...Year;2;Year.;2000..2199 (2012);96
...Apply Date;2;Uses the new date.;Exec;96
..Time&Date OK?;2;Confirm this after every start of the camera before you add a license.;..., No, Yes =...;97 104
..Find Licenses;2;Looks for license files.;;97
...Search Next;2;Looks for the next license on the USB stick or in the camera.;Exec;97
...Add License;2;Installs the license that was found.;Exec;97
...Type;2;Type of the license that was found.;?;97
...Start;2;Start time of that license.;?;97
...Time Zone;2;Time zone of that license.;?;97
...Status;2;State of that license.;?;97
...Duration;2;Duration in seconds.;?;97
.Trial License;2;Tries a function for 3 minutes, without a license file.;;97
..Select Type;2;License to try.;None, Premiere, Elite, WorldCam =None;97
..Activate;2;Starts the trial.;Exec;97
..Time Left;2;Seconds left.;?;97
Diagnostics;0;State of the camera. You can't change anything here.;;79 98
.Communication;0;Connections with other devices.;;98
..Connections;2;What is connected.;;98
...BS Connected;2;Whether an XCU or base station is connected.;?;98
...C2IP Panels;2;Number of control panels.;?;98
...LDK Connect GW;2;Whether there is a Connect Gateway.;?;98
...Ser Stats (DTCP);2;Advanced.;?;98
...Ser Stats (PCI);2;Advanced.;?;98
...SPI Stats;2;Advanced.;?;98
..Transmission;0;Cable to the base station.;;98
...Cable Length;0;Percent of the longest cable. Above 100 is out of specification.;?;98
...Cable Status;0;OK, critical, error or no signal.;?;98
...Signal Status;0;OK, critical, error or no signal.;?;98
...BS->CAM;S;From the base station to the camera.;;98
....Cable Status;S;OK, critical, error or no signal.;?;98
....Signal Status;S;OK, critical, error or no signal.;?;98
....RX Margin;S;Optical margin, in dB.;?;98
...CAM -> BS;0;From the camera to the base station.;;98
....Cable Status;0;OK, critical, error or no signal.;?;98
....Signal Status;0;OK, critical, error or no signal.;?;98
....RX Margin;0;Optical margin, in dB.;?;98
..Transm Details;0;Readings of the optical module.;;98
...Opt Module;S;Type of module.;?;98
...RX Power (uW);S;Received power.;?;98
...RX Power (dBm);S;Received power.;?;98
...TX Power (uW);S;Sent power.;?;98
...TX Power (dBm);S;Sent power.;?;99
...Module Temp (C);S;Temperature in Celsius.;?;99
...Module Temp (F);S;Temperature in Fahrenheit.;?;99
...Optical Signal;S;OK or loss.;?;99
...RX Locked;S;Yes or no.;?;99
...Frame Locked;S;Yes or no.;?;99
...System Locked;0;Yes or no.;?;99
...Profile;S;3G or HD, optimal or robot.;?;99
...BS->CAM;S;Advanced.;?;99
...Data Error Stats;S;Advanced.;?;99
..Ethernet;2;Network connection.;;99
...MAC-Address;2;Network address of the hardware.;?;99
...Link state;2;Connected or not.;?;99
...Link type;2;Speed of the connection.;?;99
.Configuration;2;What the system consists of.;;99
..Camera;2;The camera head.;;99
...Type;2;Type of the camera.;?;99
...PID;2;Product number.;?;99
...Alias;2;Name that the info screen shows.;?;99
...Device ID;2;Device ID of the camera.;?;99
...Number;2;Number of the camera.;?;99
...Number (stand-alone);2;Camera number when it works without a base station. The menu line itself is called Number.;?;99
...Number Default;2;Number Default of the camera.;?;99
..Adapter;2;The adapter.;;99
...Type;2;Type of adapter.;?;99
...Type Number;2;LDX5419 or LDX5421.;?;99
..Viewfinder;2;The viewfinder.;;99
...Type;2;Type of the connected viewfinder.;?;99
..Lens;2;The lens. The table gives no more.;?;99
.Package Info;2;Software versions.;;99
..Camera Package;2;Software of the camera head.;;99
...Package;2;Shows it.;?;99
...Package 12NC;2;Shows it.;?;100
...Package Version;2;Shows it.;?;100
...Component;2;Shows it.;?;100
...SW/FW Valid;2;Shows it.;?;100
...SW/FW 12NC;2;Shows it.;?;100
...SW/FW Version;2;Shows it.;?;100
..Adapter Package;2;Software of the adapter.;;100
...Package;2;Shows it.;?;100
...Package 12NC;2;Shows it.;?;100
...SW/FW Name;2;Shows it.;?;100
...SW/FW 12NC;2;Shows it.;?;100
...SW/FW Version;2;Shows it.;?;100
Service;0;Test signals, files for service and calibrations.;;79 101
.Pref Network;3;Network used for control.;Serial, Ethernet =Ethernet;101
.Test Signals;3;Signals to test the video path.;;101
..Test Signal;3;Switches the test signal on or off.;Off, On;101
..Test Select;3;Sawtooth or steps, normal or at 400%.;SawT, Step, SawT400, Step400 =SawT;101
.Info Files;S;Files for a service engineer.;;101
..Write Config;S;Advanced.;Exec;101
..Write Settings;S;Advanced.;Exec;101
..Write Usage;S;Advanced.;Exec;101
..Copy Latest;S;Advanced.;Exec;101
..Copy All;S;Advanced.;Exec;101
.Log Files;S;Log files for a service engineer.;;101
..Write RP APP;S;Advanced.;Exec;101
..Copy Latest;S;Advanced.;Exec;101
.Calibrations;0;Calibrates the camera.;;101 105
..3200K Calibr;S;Calibrates the camera at 3200 K.;;101
...3200K Calibr;S;Runs the calibration.;Off, On;101
...3200K Reset;S;Uses the factory value or the measured value.;Fact, Cust =Fact;101
..Black Calibr;0;Evens out black over the whole picture.;;101 105
...Black Cal;0;Starts the calibration. The table says about a minute, page 105 says 10 to 15 seconds.;Exec;101 105
...Status;0;State of the calibration.;?;101
...Calibr Temp;0;Camera temperature for the calibration: 37 degrees Celsius or the present one.;37 C, Act =37 C;101 105
...Act Temp;0;Temperature of the camera now.;?;101
.SD Card;S;The memory card inside the camera.;;101 106
..Format (1');S;Formats the card, about one minute.;Exec;101 106
..Status;S;State of the formatting.;?;101`;
/* tree: {n, lv, what, v, d (default), p, kids, up, id} */
const LDXR={n:'Main',kids:[]};
{const st=[LDXR];LDXT.trim().split('\n').forEach((l,id)=>{const d=l.match(/^\.*/)[0].length,[n,lv,what,v,p]=l.slice(d).split(';'),u=st[d];if(!u||p==null)throw Error('Menu line '+l);
 const [a,df]=v.split(' =');const o={n,lv,what,v:a,d:df,id,up:u,kids:null,p:p.split(' ').map(Number)};(u.kids=u.kids||[]).push(o);st.length=d+1;st.push(o)})}
const LDXL={0:'User 0',1:'User 1',2:'User 2',3:'User 3',S:'Service'};
const LDXV=o=>!o.v?'':o.v=='>'?'Not explained in the guide':o.v=='?'?'The camera shows this':o.v+(o.d?'. Default: '+o.d:'');
const LDXM=LDXR.kids.map(m=>{const items=[],w=(n,at)=>n.kids?.forEach(k=>{if(k.kids)w(k,at+' > '+k.n);else items.push({n:k.n,at,what:k.what+(k.lv=='0'?'':' From user level '+LDXL[k.lv]+'.'),opts:LDXV(k),p:k.p,go:k.id})});w(m,m.n);if(!items.length)items.push({n:m.n,at:'Main',what:m.what,opts:LDXV(m),p:m.p,go:m.id});return {n:m.n,p:m.p[0],what:m.what,items}});
const LDXF=path=>{let o=LDXR;for(const s of path.split(' > ')){o=(o.kids||[]).find(k=>k.n==s);if(!o)throw Error('No menu item '+path)}return o.id};
