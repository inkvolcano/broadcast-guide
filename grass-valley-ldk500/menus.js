/* Viewfinder display and system menu of the LDK 500. p = PDF page: 43 = display, 56 and 57 = auto white, 48 and 49 = main and Lens menu, 60 and 61 = skin contour, 72 to 75 = menu tables. */
const LDK500L=(n,p,what,s)=>({n,p,what,items:s.trim().split('\n').map(l=>{const [n,w,p,o]=l.split(';');return {n,what:w,p:+p,...(o?{opts:o}:{})}})});
const LDK500M=[
{n:'Viewfinder display',p:43,what:'The lamps around the picture and the marks inside it.',items:[
{n:'Gain lamps',at:'-, +, ++',go:'gain',p:54,what:'-, + or ++ lights for that gain. + and ++ together mean +++.'},
{n:'REC',at:'REC',go:'rec',p:51,what:'Lights when the camera is on air.'},
{n:'TAPE',at:'TAPE',go:'tape',p:51,what:'Lights when the studio ISO signal is received.'},
{n:'BATT',at:'BATT',go:'batt',p:45,what:'Lights if the supply voltage is less than 11 V.'},
{n:'ND/RE',at:'ND/RE',go:'nd',p:55,what:'Lights with an ND filter or with the range extender of the lens. It also shows a call.'},
{n:'Filter message',go:'fx',p:55,what:'The viewfinder shows the position of both filter wheels for a few seconds. The guide has no picture of this message.'},
{n:'White balance lamps',at:'3.2 to AW2',go:'wb',p:56,what:'Show the chosen color temperature or memory. None lights with AWC.'},
{n:'Non-standard lamp',at:'!',go:'non',p:53,what:'Lights when the exposure time is not nominal, when black stretch, extended iris or clean scan is on, or with AWC or FL.'},
{n:'Zoom indication',go:'zoom',p:52,what:'Shows how far the lens is zoomed in or out. It shows 50 if the lens does not support this.'},
{n:'Iris indication',go:'iris',p:52,what:'Shows the iris opening, when you turn this on in the VF menu.'},
{n:'Zebra pattern',go:'zebra',p:51,what:'Diagonal lines over parts of the picture that are above a set level. You set the level in the VF menu.'},
{n:'Safe area marker',go:'safe',p:51,what:'Marks 80% of the whole viewfinder picture, the least that a TV set shows.'},
{n:'Center marker',go:'cross',p:51,what:'A cross at the center of the picture.'},
{n:'Cadre marker',go:'cadre',p:51,what:'A dotted white line or a shaded area for the limits of a 16:9 area in a 4:3 picture, or the other way around.'},
{n:'Message box',go:'msg',p:51,what:'Shows messages for a short time. You set how long with Info time in the VF menu.'}]},
{n:'Auto white',p:56,what:'Three messages follow each other while the camera measures.',items:[
{n:'AWHITE: window',go:'aw1',p:56,what:'Appears after the first press of the White Balance switch. Aim so that the white surface is between the two small boxes.'},
{n:'AWHITE: running',go:'aw2',p:57,what:'Appears after the second press, while the camera measures.'},
{n:'AWHITE: OK 3700K',go:'aw3',p:57,what:'The measurement is done. The guide shows 3700K as an example; the camera shows the measured temperature.'}]},
{n:'Main menu',p:48,what:'Which items you see depends on the user level. At level 3 you see all of them.',items:[
{n:'Menu off',go:'m-Menu off',opts:'exec',p:48,what:'Leaves the menu.'},
{n:'VF',go:'m-VF',p:71,what:'How items in the viewfinder are displayed.'},
{n:'Lens',go:'m-Lens',p:71,what:'Settings of the lens. The guide has a picture of this menu.'},
{n:'Video',go:'m-Video',p:71,what:'Functions for the picture quality.'},
{n:'Install',go:'m-Install',p:71,what:'The general set-up of the camera, and the jobs of the buttons.'},
{n:'Files',go:'m-Files',p:71,what:'Stores and recalls scene files and operator files.'},
{n:'Security',go:'m-Security',p:71,what:'For the owner: user levels, access and the customer files.'},
{n:'Diagnostics',go:'m-Diagnostics',p:71,what:'Information on the status of the camera. You can\'t change anything here.'},
{n:'Service',go:'m-Service',p:48,what:'It is in the picture of the main menu, but the guide does not explain it.'}]},
{n:'Lens menu',p:49,what:'The first six have the values from the picture on page 4-10. The rest only stands in the table on page 5-3.',items:[
{n:'Lens type',go:'l-Lens type',opts:'Std in the picture',p:52,what:'Standard or wide angle lens. It sets the best shading for that lens.'},
{n:'Auto Iris',go:'l-Auto Iris',opts:'On in the picture',p:72,what:'Turns the automatic iris on or off.'},
{n:'Peak/Average',go:'l-Peak/Average',opts:'65 in the picture',p:72,what:'A value for the automatic iris.'},
{n:'Auto iris setp.',go:'l-Auto iris setp.',opts:'35 in the picture',p:72,what:'The setpoint of the automatic iris.'},
{n:'Mom. iris setp.',go:'l-Mom. iris setp.',opts:'50 in the picture',p:72,what:'The setpoint of the momentary iris.'},
{n:'Extended Iris',go:'l-Extended Iris',p:72,what:'Opens another menu with gain, exposure and iris values. The guide does not show it.'},
{n:'Manufacturer',opts:'Angenieux, Canon, Fuji, other',p:72,what:'The maker of the lens.'},
{n:'RE iris comp.',opts:'On, off',p:72,what:'Iris compensation for the range extender.'},
{n:'VTR Switch',opts:'Toggle, momentary',p:72,what:'How the VTR switch works.'},
{n:'Handgrip zoom',p:72,what:'The speed and curve of the zoom control on the handle.'}]},
{n:'Skin contour',p:60,what:'Part of the Video menu. The values are those in the picture on page 4-21.',items:[
{n:'Skin',go:'s-Skin',opts:'1, 2, 1+2',p:60,what:'The memory for a skin color. For the automatic measurement you need 1 or 2, not 1+2.'},
{n:'Auto',go:'s-Auto',p:60,what:'Measures the skin color. Press Select, point the two small boxes at the skin, and press Select again.'},
{n:'View',go:'s-View',opts:'On, off',p:61,what:'Shows which area is affected.'},
{n:'Skin Level',go:'s-Skin Level',opts:'15 in the picture',p:61,what:'Below 50 softens the selected area. Above 50 adds extra contour.'},
{n:'MORE',go:'s-MORE',p:60,what:'Opens more settings, which the guide does not show.'}]},
LDK500L('VF menu (list)',72,'The items from the table. The guide gives no start values.',`
VF mon;The video signal in the viewfinder.;72
VF Contour;Contours in the viewfinder picture.;72
Zebra;Marks areas that are too bright. The index lists a switch, contrast, level and mode.;72
Centre Cross;Shows the center cross.;72;On, off
Safe Area;Shows the safe area.;72;On, off
Audio Bar;Shows the audio bar.;72;On, off
Iris Indicator;Shows the iris opening.;72;On, off
Focus Indicator;Shows the focus.;72;On, off
Zoom Indicator;Shows the zoom position.;72;On, off
Box downright;An information box.;72
4:3 Area;Guides for another aspect ratio.;72
Indicator White;How bright the text on the display is.;72
Indicator Black;The contrast of the text on the display.;72
Display;How long the viewfinder display stays.;72
Menu Time;How long the menu stays on the screen.;72
Info Time;How long messages stay on the screen.;72
Rotary Speed;How sensitive the Rotary control is.;72
Box downleft;An information box for the SuperXpander.;72
Overscan;Shows the whole sensor picture when the output is 16:11, 16:10 or 16:9. The bars are see-through gray or black.;52;On, off`),
LDK500L('Video menu (list)',73,'The items from the table. The guide gives no start values.',`
Colour filter;Makes the colors warmer or colder in the auto white positions.;55
Detail level;Sets the detail level. The index calls this Contour.;73
Skin;Sets the skin contour. See Skin contour.;60
Flare;Sets the flare values.;73
Black;Sets the black functions: black level, black stretch and dynamic black.;73
Gain;Gain of red, green and blue.;73
Knee;Sets the knee, for bright parts of the picture.;73
Gamma;Sets the gamma.;73
Matrix;Chooses the type and values of the matrix.;73
White Limit;Sets the white limiter.;73
Shading;Sets the white shading.;73
Skin invert;Uses the skin settings outside the chosen area instead of inside it.;61
Gradient filter;Darkens or colors part of the picture. You also set position, size and color.;62;ND 0.3, ND 0.6, ND 0.9, Sunset, Blue sky
Colour corrector;Changes the saturation, hue and Y gain of selected colors.;62
Freeze;Freezes the picture, which helps when you set up.;61;On, off
Sepia filter;Turns the sepia filter on or off.;73;On, off
Soft focus;Five presets, each with its own center, shape, size and transparency.;62`),
LDK500L('Install menu (list)',74,'The items from the table for the triax camera. The guide gives no start values.',`
Disable Camera;Locks the settings of the camera, like user level 0.;64;On, off
IR receiver;Receiver of the infrared remote control.;74;On, off
OnAir Lamp;The on-air lamp.;74;On, off
Intercom;Levels, sides of the headset, side tone and power of the intercom.;68
Audio;Gain and high-pass filter of the two audio channels. The gain goes from -22 to -64 dB.;67
Timing;Subcarrier and H-phase.;74
Notch;Turns notch on or off.;74;On, off
Chroma;Turns chroma on or off.;74;On, off
Aspect ratio;Chooses the aspect ratio.;74
Exposure;Lighting control and clean scan.;74
Gain preset;Sets the dB value of the gain steps.;54;-: -6 or -3. +: 6, 9, 12 or 18. ++: 9, 12, 18 or 24. +++: 30 or 36 (42 with IT and ITW)
Autowhite;Speed and gain of the auto white.;74
Quick Smart Touch;Turns Quick Smart Touch on or off.;74;On, off
Private Data;Chooses an intercom channel to carry private data.;69
Heater;The heater of the SuperXpander.;74;On, off
Classic Mode;On for classic control.;74;On, off
Text insert;Turns text insert on or off.;74;On, off
Buttons;Gives a job to SW1, SW2, VTR Start and the Option switch, and sets how they work.;44`),
LDK500L('Files menu (list)',74,'Stores and recalls settings.',`
Store scenefile;Stores the picture settings.;63;SCAM1 to SCAM4, SCARD1 to SCARD4
Recall scenefile;Brings picture settings back. If the camera is on air, they wait until it goes off air.;63
Store oper. file;Stores the set-up of viewfinder, lens and installation.;63;OCAM1, OCARD1, OCARD2
Recall oper. file;Brings a set-up back.;63
Attributes;The name of a file, and whether it can be overwritten.;74
Standard files;Recalls the standard files. With Smart-Touch also the 14 ready files.;74`),
LDK500L('Security menu (list)',74,'You need the owner\'s card or the PIN code to open it.',`
Installed Level;The user level. 0 locks most controls, 1 is the lowest for normal use, 3 gives full control.;64;user0, user1, user2, user3
Run Hours;Time and date.;74
PIN code;The code that opens this menu without the owner's card. Change it when you get the camera.;47;0000 from the factory
Customer files;Stores your own standard files.;75
Green Button;Chooses what the green Std. button does.;75`),
LDK500L('Diagnostics menu (list)',75,'Shows the state of the camera. These items come from the index on pages 5-6 to 5-10.',`
Adapter;Type number, type, version and software status of the adapter.;75
Camera;Type number, versions and software status of the camera.;76
Communication;The link with the base station, MCP and OCP.;75
Front Power;Not explained in the guide.;77
Sensor Type;The type of sensor.;79
Sensor Voltage;The voltage of the sensor.;79
Shutter Run;Not explained in the guide.;79`),
LDK500L('Smart-Touch (list)',65,'An optional software module with 14 ready files. Hold the green Std. button for two seconds to see the list.',`
Lighting;Files for difficult light: more detail in very dark scenes, less green under fluorescent light, and more detail in highlights and shadows.;65;Night, Fluorescent, Extreme contrast
Creative;Files for a look, such as warm team colors, film-like contrast or a sepia tone.;65;Sports warm colour, Sports interview, HI film, HI film + skin, LO film, LO film + skin, Sepia
Matching;Files to match the camera to older Philips cameras, Sony cameras or Ikegami cameras.;65;LDK 9x + LDK 10, DVW xxx, HL xxx`)];
