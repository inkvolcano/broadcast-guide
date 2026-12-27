/* Canon DP-V2411: every menu item of the instruction manual (MIE-0015, p. 42 to 105), in our own words. Used by the setting list, the practice screen and the 3D screen.
   One line per item: depth marks (>) name | options | explanation | page. Options: a;b;*c (star = factory setting), 0..100/1=30 (range / step = factory setting), !message (runs something), ~text (text field), blank with deeper lines = submenu. */
window.DPV=(()=>{
const PMS='SMPTE-C;EBU;*ITU-R BT.709;ITU-R BT.2020;Adobe RGB;DCI-P3;User 1 (2020 PQ);User 2 (2020 HLG);User 3 (DCI PQ);User 4 (DCI PQ D65);User 5;User 6;User 7;CINEMA EOS SYSTEM;ACESproxy (ver. 1.0.1)',PMN=PMS.replace('*','')+';—';
const COL='*White;Red;Green;Blue;Yellow;Cyan;Magenta;Gray',LUTS='User LUT 1;User LUT 2;User LUT 3;User LUT 4;User LUT 5;User LUT 6;User LUT 7;User LUT 8',AR='*16:9;15:9;14:9;13:9;4:3;2.39:1;2.35:1;1.896:1;1.85:1;1.66:1;Variable',OO='On;*Off',ON='*On;Off';
const n8=(a,b=8)=>Array.from({length:b},(_,i)=>a+' '+(i+1)).join(';'),CDL=n8('CDL'),CH=(d)=>Array.from({length:20},(_,i)=>(i+1==d?'*':'')+'CH'+(i+1)).join(';');
const line=(p,w,b='Low')=>`>Line Width|Thick;*Normal;Thin|Sets how thick the line is.|${p}
>Line Color|${COL}|Sets the colour of the line.|${p}
>Line Brightness|High;*Low;Half|Sets how bright the line is.|${p}`;
const safe=n=>`Safety Zone Marker ${n}||Draws a frame for the safe zone of the picture. There are two of these markers with the same settings.|75
>Enable|${OO}|Switches the safety zone marker on or off.|75
>Aspect Ratio|${AR}|Sets the shape of the safe zone. Variable opens the slider below. It cannot be chosen while Area Size is Variable (dot).|75,78
>Aspect Ratio (Variable)|1.00..3.00/.01=1.78|The shape as a number to 1. Works only when Aspect Ratio is Variable.|75
>Area Size|*80%;88%;90%;93%;Variable (%);Variable (dot)|Sets the size of the safe zone.|75
>Rate (%)|50..100/1=80|The size in percent. Works only when Area Size is Variable (%).|75
>Width (dot)|360..4096/2=3276|The width in dots. Works only when Area Size is Variable (dot).|75
>Height (dot)|240..2160/2=1728|The height in dots. Works only when Area Size is Variable (dot).|75
>Shape|*Box;Brackets;Enclosure|A full frame, only the four corners, or lines that run to the edge of the picture.|76
${line(76)}
>H Position|-65..65/1=0|Moves the marker sideways.|76
>V Position|-35..35/1=0|Moves the marker up or down.|76`;
const FN='Picture Mode;Contrast;Brightness;Chroma;Chroma Up;Sharpness;Backlight Control;Gamma/EOTF;HDR;HDR Range;Boost Contrast;HDR/SDR View;Gain;Bias;xy;SMPTE-C;EBU;ITU-R BT.709;ITU-R BT.2020;Adobe RGB;DCI-P3;User 1 (2020 PQ);User 2 (2020 HLG);User 3 (DCI PQ);User 4 (DCI PQ D65);User 5;User 6;User 7;CINEMA EOS SYSTEM;ACESproxy (ver. 1.0.1);CDL/User LUT;CDL RGB;CDL R;CDL G;CDL B;CDL SOP/SAT;CDL Slope;CDL Offset;CDL Power;CDL Saturation;CDL/User LUT Bypass;CDL Export/Import;Channel UP;Channel DOWN;Select Input Signal;Audio Input;Single Input Dual View;'+CH(0)+';Screen Scaling;Anamorphic;Scaling Method;Zoom Preset;Zoom 1;Zoom 2;Zoom 3;Frame Hold;Background Color;SDI Group;CH L;CH R;Volume;Audio Switch;Marker Preset;Marker 1;Marker 2;Marker 3;Marker 4;Marker 5;Aspect Marker;Safety Zone Marker 1;Safety Zone Marker 2;Area Marker;Center Marker;Grid Marker;TC/ALM;Time Code;Audio Level Meter;WFM/VEC;Wave Form Monitor;WFM Select Signal;Vector Scope;Histogram/Frame Luminance;Histogram;Frame Luminance Monitor;Pixel Value Check;Signal Monitoring Log;Capture;Camera Information;Peaking;Peaking 1;Peaking 2;False Color;False Color 1;False Color 2;Over Range;2020 Outside of Gamut View;Monochrome;Blue Only;Red Off;Green Off;Blue Off;Compare View;Signal Information;Hide OSD;Fan Stop';
const F1=['Picture Mode','Brightness','TC/ALM','WFM/VEC','Histogram/Frame Luminance','Pixel Value Check','Zoom Preset','Boost Contrast'],F2=['CDL/User LUT','CDL SOP/SAT','CDL/User LUT Bypass','Single Input Dual View','False Color','Over Range','2020 Outside of Gamut View','Compare View'];
const st=(l,d)=>l.split(';').map(x=>x==d?'*'+x:x).join(';'),fk=a=>a.map((d,i)=>`>>F${i+1}|${st(FN,d)}|Chooses what button F${i+1} does.|31,98,103`).join('\n');
const GPI='SMPTE-C;EBU;ITU-R BT.709;ITU-R BT.2020;Adobe RGB;DCI-P3;User 1 (2020 PQ);User 2 (2020 HLG);User 3 (DCI PQ);User 4 (DCI PQ D65);User 5;User 6;User 7;CINEMA EOS SYSTEM;ACESproxy (ver. 1.0.1);CH1;CH2;CH3;CH4;CH5;Aspect Marker;Safety Zone Marker 1;Safety Zone Marker 2;Area Marker;Center Marker;Grid Marker;Time Code;Audio Level Meter;Wave Form Monitor;Vector Scope;Histogram;Frame Luminance Monitor;False Color 1;False Color 2;Compare View;MENU;Tally Green;Tally Red;Power On;— (Not set)';
const pins=['CH1','CH2','CH3','Time Code','Tally Green','Tally Red','Power On'].map((d,i)=>`>Pin${i+1}|${st(i==6?GPI:GPI.replace('Power On;',''),d)}|Chooses what contact ${i+1} of the REMOTE connector does.${i==6?' Power On works on this contact only.':''}|35,98,102`).join('\n');
const src=`# Adjustment|47|Sets the picture quality and starts the calibration. The factory settings depend on the picture mode.
Picture Mode|${PMS}|Chooses a ready-made set of picture settings. User 1 to User 7 can be changed item by item and renamed. CINEMA EOS SYSTEM is meant for Canon cinema cameras, ACESproxy for ACESproxy video.|47,61
Contrast|0..6000/1|Sets how bright white is. With Boost Contrast on, it goes up to 10000.|47,61
Brightness|-500..500/1=0|Sets the level of black.|47
Chroma|0..2000/1=1000|Sets how strong the colours are. It works only when CDL/User LUT is off or on a CDL.|47,57
Sharpness|0..100/1=0|Sets how sharp the edges look.|47
Backlight Control|Local Dimming High;Local Dimming Low;Off|Lets the backlight follow the picture per area. With Boost Contrast on, the choice is Global Dimming or Off, and the whole backlight follows the picture.|47,57,61
Color Temperature|D93;D65;D65 Custom;D61;D60;D56;D50;DCI-P3;Custom (xy);Off|Sets the colour of white. Gain and bias trim a preset. Custom (xy) sets the white point by numbers.|22,48,61
Color Temperature: Gain R/G/B|0..1023/1=1023|Trims the bright parts of red, green and blue, together or one by one. With D65 Custom, red starts at 1000.|22,48,61
Color Temperature: Bias R/G/B|-500..500/1=0|Trims the dark parts of red, green and blue, together or one by one.|22,48
Color Temperature: x|.260...360/.001|The x value of white. For Custom (xy).|22,48,61
Color Temperature: y|.260...360/.001|The y value of white. For Custom (xy).|22,48,61
Color Gamut|SMPTE-C;EBU;ITU-R BT.709;ITU-R BT.2020;Adobe RGB;DCI-P3;Native;Cinema Gamut to 709;Cinema Gamut to 2020;Cinema Gamut to DCI;DCI-P3+ to 709;DCI-P3+ to DCI;S-Gamut3 to 709;S-Gamut3 to 2020;S-Gamut3 to DCI;S-Gamut3.Cine to 709;S-Gamut3.Cine to 2020;S-Gamut3.Cine to DCI;${n8('Gamut LUT')}|Sets the range of colours. Only User 1 to 7 and CINEMA EOS SYSTEM let you change it.|48,57
Gamma/EOTF|1.0;2.2;2.35;2.4;2.6;ITU-R BT.1886;SMPTE ST 2084 (PQ);Hybrid Log-Gamma;Hybrid Log-Gamma RGB;Canon Log;Canon Log (HDR);Canon Log 2;Canon Log 2 (HDR);Canon Log 3;Canon Log 3 (HDR);S-Log2 (HDR);S-Log3 (HDR);${n8('Gamma LUT')};Off|Sets the brightness curve. Which curves you can choose depends on the colour gamut, see the table on page 58.|49,58,61
HDR Range|100..10000/100=1000|Sets how much of an HDR signal is shown before it clips. The limits depend on the curve chosen under Gamma/EOTF. The range here is that of SMPTE ST 2084 (PQ).|50
Color Range|*Automatic;Full;SDI Full (4-1019);Limited|Sets which signal values are black and white. Automatic follows the signal.|51,59
Input Transform|Automatic;Off|Only with ACESproxy: applies the ACES Input Transform to a 3G-SDI RAW signal.|51,63
Output Transform|ITU-R BT.709;ITU-R BT.2020;DCI-P3|Only with ACESproxy: the mode the picture is converted to. It replaces Gamma/EOTF and Color Gamut.|51,63
Output Transform Surround|Dim Surround;Dark Surround|Only with ACESproxy: the surround process that ACESproxy describes.|51,63
CDL/User LUT||Colour corrections: a CDL or a look-up table that you loaded.|52
>CDL/User LUT|${CDL};${LUTS};*Off;ARRI (Rec2100-PQ-1K-100);ARRI (Rec2100-HLG-1K-200);VARICAM (V-Log to V-709);2020 PQ to 2020 SDR;2020 PQ to 709 SDR;2020 HLG to 709 HLG;2020 HLG to 709 SDR|Chooses a CDL or a look-up table. The last seven are there only in User 1 to 7.|52
>Power|.50..4.00/.01=1|Sets the gamma of the CDL.|52,59
>Saturation|.000..2.000/.001=1|Sets the colour strength of the CDL.|52,59
>Offset|-1.000..1.000/.001=0|Sets the black level of the CDL.|52,59
>Slope|.000..2.000/.001=1|Sets the white level of the CDL.|52,59
>CDL/User LUT Bypass|${OO}|Takes the CDL or look-up table away for a moment, to compare.|52,59
>Detail Settings||Export, import and names of CDLs.|52
>>CDL Export||Saves CDL values on a USB stick.|29,52
>>>CDL Preset|${n8('CDL',15)};All|Chooses which CDL to save.|52
>>>File Type|CCC;CDL|Chooses the kind of file.|52
>>>Execute|!Export starts after you choose [OK] on the confirmation screen.|Starts the export. The file name is the date, the time and the preset name.|29,52
>>CDL Import||Loads CDL values from a USB stick.|29,52
>>>Filename|~|Chooses the file.|52
>>>CDL Preset|${CDL}|Chooses where to store it.|52
>>>Execute|!Import starts after you choose [OK] on the confirmation screen.|Starts the import.|29,52
>>CDL Preset Name|~|A name of up to 16 characters.|52
>Anchor CDL|!The values of Power, Saturation, Offset and Slope are kept as anchor point.|Keeps the present CDL values, so that you can return to them.|52
>Reset CDL|!CDL values are reset.|Sets the CDL values back.|52
Detail Settings (Boost,LUT Import,...)||More picture settings, look-up tables and calibration.|20,53
>Boost Contrast|${OO}|Makes the picture brighter. Contrast then goes up to 10000, and local dimming becomes global dimming.|53,59,61
>LUT Import||Loads a look-up table from a USB stick. The file must be in the root folder and end in .clut.|27,53
>>Filename|~|Chooses the file, up to 48 characters long.|53
>>LUT Type|*User LUT;Gamma LUT;Gamut LUT|Chooses the kind of table.|53
>>Select LUT|${LUTS}|Chooses the place for the table. The names follow the LUT Type, 1 to 8 for each type.|53
>>Base Color Gamut|SMPTE-C;EBU;*ITU-R BT.709;Adobe RGB;DCI-P3;Native|The colour gamut that was used to make a Gamut LUT.|53
>>Execute|!Import starts after you choose [OK] on the confirmation screen.|Starts the import.|27,53
>LUT Name||Names a look-up table, up to 24 characters.|54
>>LUT Type|*User LUT;Gamma LUT;Gamut LUT|Chooses the kind of table.|54
>>Select LUT|${LUTS}|Chooses the table. The names follow the LUT Type.|54
>>Input Name|~|Enter the name.|54
>LUT Delete||Removes a look-up table that you loaded.|54
>>LUT Type|*User LUT;Gamma LUT;Gamut LUT|Chooses the kind of table.|54
>>Select LUT|${LUTS}|Chooses the table. The names follow the LUT Type.|54
>>Delete|!The table is removed.|Deletes the table.|54
>YCbCr Color Matrix|*Automatic;ITU-R BT.709;ITU-R BT.2020|How YCbCr signals are converted. Automatic uses BT.2020 when the picture mode or colour gamut is BT.2020, and BT.709 otherwise.|54
>2020 Constant Luminance|Constant Luminance;*Non-constant Luminance|The way BT.2020 signals are converted. Only with BT.2020 as picture mode or colour gamut.|54,59
>2020 Gamut Mapping|Gamut Mapping;*Clipping|What happens to colours that the panel cannot show. Only with BT.2020 as picture mode or colour gamut.|54
>Hybrid Log-Gamma System|Automatic;*Manual|Sets the system gamma for Hybrid Log-Gamma. Automatic follows the contrast.|55
>Hybrid Log-Gamma System: Manual value|1.000..1.500/.005=1.2|The system gamma for Hybrid Log-Gamma. For Hybrid Log-Gamma RGB you choose γ1.2 at 1000 or 2000 cd/m² instead.|55
>HDR/SDR View|${OO}|Shows the right half at SDR brightness, to compare with HDR on the left. It is on in User 1, 2 and 3 when the display leaves the factory.|55,62
>Calibration||Calibrates User 1 to User 7 with a Konica Minolta CA-310 or CA-210 on the USB port. It does not work on DC power.|26,55,60
>>Luminance|48..600/1=100|The brightness to aim for, in cd/m².|55
>>Color Temperature|D93;*D65;D61;D60;D56;D50;DCI-P3;Custom (xy)|The white to aim for. The x and y of Custom start at 0.313 and 0.329.|55
>>Color Gamut|SMPTE-C;EBU;*ITU-R BT.709;ITU-R BT.2020;Adobe RGB;DCI-P3|The colour gamut to aim for.|55
>>Gamma|*2.2;2.35;2.4;2.6;ITU-R BT.1886|The curve to aim for.|55
>>Start|!The display asks you to initialise the sensor and then to place the probe.|Starts the calibration.|26,55
>HDMI Link||Follows the data that comes with an HDMI signal. For User 1 to User 7.|24,56,60
>>Automatic Adjustment|${OO}|Switches the link on or off.|56
>>Color Gamut/Gamma/EOTF|${ON}|Follows the colour gamut and the curve.|56
>>Contrast/HDR Range|${ON}|Follows the contrast, the HDR range and the boost.|56
>Copy Picture Mode||Copies the settings of another picture mode into the present user mode.|56
>>Picture Mode (Copy from)|SMPTE-C;EBU;*ITU-R BT.709;ITU-R BT.2020;Adobe RGB;DCI-P3;User 1 (2020 PQ);User 2 (2020 HLG);User 3 (DCI PQ);User 4 (DCI PQ D65);User 5;User 6;User 7|The picture mode to copy.|56
>>Execute|!The settings are copied.|Starts the copy.|56
>Picture Mode Name|~|Renames User 1 to User 7, up to 24 characters.|56
Anchor Adjustment|OK;*Cancel|Keeps the present values of Contrast, Brightness, Chroma, Sharpness and HDR Range. After that, RESET returns to them.|23,56
Reset|OK;*Cancel|Sets the present picture mode back. After a calibration, a user mode goes back to the calibrated values.|23,56
# Channel Settings|64|Sets up the 20 channels: which input they use and how the signal is shown. Choose the channel first. The factory settings differ per channel, pages 33 and 34.
Select Channel|${CH(1)}|Chooses the channel to watch and to set up. Switching can take 5 seconds.|64,67
Input Configuration|12-3G/HD-SDI;3G-SDI RAW;SD-SDI;HDMI;— (Not set)|Chooses the kind of input.|33,64
Select Input Signal|Automatic;Quad Input;Dual Input A,B;Dual Input C,D;Single Input A;Single Input B;Single Input C;Single Input D|Chooses which SDI connectors make up the picture. HDMI is always Automatic, SD-SDI is always a single input.|33,64,67
Image Division|Automatic;Square Division;2 Sample Interleave;Multi View (Quad);Dual Link 3G-SDI;Multi View (Dual)|How a picture is spread over two or four cables, or two or four pictures at once. Which choices you get depends on Select Input Signal.|33,64
Link Order|Automatic;Off|Puts the cables in the right order by itself, with 2 Sample Interleave or Dual Link 3G-SDI.|33,65
Format|Automatic;4:2:2 YCbCr 10-bit;4:2:2 YCbCr 12-bit;4:4:4 YCbCr 10-bit;4:4:4 YCbCr 12-bit;4:2:2 ICtCp 10-bit;4:2:2 ICtCp 12-bit;4:4:4 ICtCp 10-bit;4:4:4 ICtCp 12-bit;4:4:4 RGB 10-bit;4:4:4 RGB 12-bit;4:4:4 XYZ 10-bit;4:4:4 XYZ 12-bit|The colour format of the signal. For HDMI the choice is Automatic or 4:4:4 XYZ 12/10-bit.|33,65,67
Audio Input|Automatic;Input A;Input B;Input C;Input D|Chooses which SDI connector gives the sound.|33,65,67
Marker/TC/CameraInfo Input|Input A;Input B;Input C;Input D|Chooses which picture shows the markers, the time code and the camera information. For Multi View.|33,65,67
Internal Sync|On;Off|Forces four inputs to run in step. For Square Division.|33,66
Channel Name|~|A name of up to 16 characters.|33,66
Picture Mode||Gives every channel its own picture mode.|24,66
>Type|Normal;L/R;4K/2K;Automatic|One mode, a mode for each half of the screen, a mode for 4K and one for 2K, or a mode chosen from the data in the SDI signal.|24,25,66,68
>Picture Mode, L, or Resolution 4K|${PMN}|The picture mode. With L/R it is for the left half, with 4K/2K it is for 4K signals.|33,66
>Picture Mode R or Resolution 2K|${PMN}|The picture mode for the right half or for 2K signals.|33,66
>Payload UHD/PQ|${PMN}|For Type Automatic: the mode for this kind of signal. The other kinds, UHD/HLG, UHD, 709/PQ, 709/HLG, 709, VANC and Unknown, have the same choices.|33,66
>Camera CINEMA EOS SYSTEM|${PMN}|For Type Automatic: the mode for this camera. ARRI starts at User 6 and VARICAM at User 7.|33,66
Single Input Dual View|Automatic;Off|Shows the same picture twice, made smaller, to compare two settings.|33,67,68
Separator|White;Half;Black;Off|Draws a border between two or four pictures.|33,67
# Display Settings|69|Sets how the picture fills the screen.
Screen Scaling|Native Input Resolution;200%;*Automatic|Shows the signal dot by dot, doubled, or enlarged to the full screen.|69,71
Anamorphic|x2.0;x1.8;x1.5;x1.33;*Off|Stretches pictures that were shot with an anamorphic lens.|69,71
Scaling Method|*Shape Trace;Bicubic;Nearest Neighbor|How enlarged pictures are filled in: with smooth slopes, in the usual way, or by copying dots so that jagged lines stay visible.|70
Video Position (Multi View)|Top;*Middle;Center|The height of the pictures in Multi View or Single Input Dual View.|70
Zoom||Enlarges a part of the picture.|23,70,71
>Zoom Preset|Zoom 1;Zoom 2;Zoom 3;*Off|Three zooms that you set up yourself.|70
>Magnification|x2;x4;x8|How much the picture is enlarged.|70
>Position|!The zoom screen opens. Move the frame with the jog dial. RESET puts it in the centre.|Moves the part that is enlarged.|23,70
>Type|*Normal;Single Input Dual View|Only the enlarged part, or the whole picture on the left and the enlarged part on the right.|70
Frame Hold|${OO}|Freezes the picture.|71,72
Background Color|White;Gray;*Off|Colours the band around the picture, so that you see where the picture ends.|71,72
I/PsF|*Automatic;Interlace;PsF|How an interlaced or PsF signal is read.|71
PsF|*Progressive;Interlace|How a PsF signal is shown: best quality, or fastest.|71
I/P Conversion|*Image Priority;Speed Priority|How interlaced video is converted: best quality, or fastest.|71
Film Cadence|2-2;2-3;2-3-3-2;*Off|Restores film that was converted to interlaced video. It needs Image Priority.|71,72
# Audio Settings|73|Sets the sound of the headphone socket.
SDI Group|*CH1-CH8;CH9-CH16|Chooses the group of sound channels in the SDI signal.|73
CH L (SDI)|*CH1;CH2;CH3;CH4;CH5;CH6;CH7;CH8|The SDI channel for the left ear. With the second group it is CH9 to CH16 and starts at CH9.|73
CH R (SDI)|CH1;*CH2;CH3;CH4;CH5;CH6;CH7;CH8|The SDI channel for the right ear. With the second group it is CH9 to CH16 and starts at CH10.|73
CH L (HDMI)|*CH1;CH2;CH3;CH4;CH5;CH6;CH7;CH8|The HDMI channel for the left ear.|73
CH R (HDMI)|CH1;*CH2;CH3;CH4;CH5;CH6;CH7;CH8|The HDMI channel for the right ear.|73
Volume|0..100/1=30|Sets how loud the headphones are.|73
Audio Switch|*L R;L;R;MIX (L+R)|Stereo, one side, or both sides mixed.|73
# Marker Settings|74|Sets the lines that help you frame a picture.
Marker Preset|*Marker 1;Marker 2;Marker 3;Marker 4;Marker 5;Off|Five sets of markers. With Off, no marker is shown.|74
Aspect Marker||Shows the area of another picture shape.|74
>Enable|${OO}|Switches the aspect marker on or off.|74
>Mask|Black;Half;*Off|Darkens the picture outside the marker, fully or half.|74
>Aspect Ratio|${AR}|Sets the picture shape. Variable opens the slider below.|74
>Aspect Ratio (Variable)|1.00..3.00/.01=1.78|The shape as a number to 1. Works only when Aspect Ratio is Variable.|74
>Line|${ON}|Shows the lines while the mask is on.|74
${line('74,75')}
>H Position|-65..65/1=0|Moves the marker sideways.|75
>V Position|-35..35/1=0|Moves the marker up or down.|75
${safe(1)}
${safe(2)}
Area Marker||Draws a box anywhere in the picture.|77
>Enable|${OO}|Switches the area marker on or off.|77
>H Position|0..4086/2=240|Where the box starts, from the left.|77
>V Position|0..2150/2=120|Where the box starts, from the top.|77
>Width (dot)|10..4096/2=240|The width of the box.|77
>Height (dot)|10..2160/2=120|The height of the box.|77
>Mask|Black;Half;*Off|Fills the box.|77
>Line|${ON}|Shows the outline while the mask is on.|77
${line(77)}
Center Marker||Marks the middle of the picture.|77
>Enable|${OO}|Switches the centre marker on or off.|77
>Size|Large;*Middle;Small|Sets how big the cross is.|77
${line(77)}
Grid Marker||Draws a grid, to check whether things are level.|78
>Enable|${OO}|Switches the grid on or off.|78
>Distance|*160 dots;240 dots;320 dots|Sets the distance between the lines.|78
${line(78)}
# Function Settings|79|Measuring tools, test pictures, screen capture and the link with cinema cameras.
Time Code||Shows the time code of the signal in the picture.|79
>Enable|${OO}|Switches the time code on or off.|79
>Type|*VITC;LTC|Chooses the kind of time code.|79
>Size|Large;*Small|Sets the size of the figures.|79
>Position|Top Left;Top Right;*Bottom Left;Bottom Right|Sets the corner.|79
>H Offset|0..1460/1=0|Moves the time code sideways.|79
>Type String Display|${ON}|Shows the word VITC or LTC with it.|79
>Brightness|*Normal;Half|Sets how bright the figures are.|79
Audio Level Meter||Shows the level of the sound channels in the picture.|79
>Enable|${OO}|Switches the meter on or off.|79
>Channel Number (SDI)|2CH;4CH;6CH;*8CH;8CH (1-4, 5-8)|How many SDI channels are shown.|79
>Channel Number (HDMI)|*2CH;4CH;6CH;8CH|How many HDMI channels are shown.|79
>Size|Large;*Middle;Small|Sets the size of the meter.|79
>Peak Hold|${ON}|Keeps the highest level for one second.|80
>Reference Level|-40..0/1=-20|Sets the reference level.|80
>Brightness|*Normal;Low;Half|Sets how bright the meter is.|80
Wave Form Monitor||Shows the signal level across the picture.|80
>Enable|${OO}|Switches the waveform on or off.|80
>Select Signal|*Y;Cb;Cr;R;G;B|Chooses the part of the signal.|80
>Display Type|*All;Line|The whole picture or one line.|80
>Select Line|1..2160/1=1|The line to show. For Display Type Line.|80
>Scale|*Automatic;IRE;ST 2084 (PQ) Full;ST 2084 (PQ) Limited;Hybrid Log-Gamma;Canon Log;Canon Log 2;Canon Log 3;S-Log2;S-Log3;ARRI (Rec2100-PQ-1K-100);ARRI (Rec2100-HLG-1K-200)|The scale beside the waveform.|80
>Reference Line|4..1023/1=1023|Draws a line at this level. At 1023 there is no line.|80
>Reference Level|*Automatic;Manual|Tints what lies outside the reference range.|81
>Reference Level High|468..1023/1|The upper limit. At 1023 it is not shown.|81
>Reference Level Low|0..468/1|The lower limit. At 0 it is not shown.|81
>Color: Y|*White;Red;Green;Blue;Yellow;Cyan;Magenta|Colour of the Y signal. Cb and Cr also start at White, R at Red, G at Green and B at Blue.|81
>Color: Reference Level High|White;Red;Green;Blue;Yellow;Cyan;*Magenta|Colour of what lies above the range.|81
>Color: Reference Level Low|White;Red;Green;Blue;Yellow;*Cyan;Magenta|Colour of what lies below the range.|81
>Brightness|*Automatic;Normal;Low|Sets how bright the waveform is.|81
>Position|*Bottom Left;Bottom Right|Sets the corner.|81
>Size|Large;*Middle;Small|Sets the size.|81
Vector Scope||Shows the strength and hue of the colours.|81
>Enable|${OO}|Switches the vectorscope on or off.|81
>Target|75%;*100%;75%+100%|Sets the target boxes for colour bars.|82
>Position|Bottom Left;*Bottom Right|Sets the corner.|82
>Size|Large;*Middle;Small|Sets the size.|82
Histogram||Shows how dark and bright parts are spread.|82
>Enable|${OO}|Switches the histogram on or off.|82
>Color|*Automatic;Normal;False Color|Sets the colours of the graph.|82
>Gain|*x1;x2;x3|Makes the graph higher.|82
>HDR Range|*On;On (Clip);Off|Tints what lies outside the HDR range.|82
>HDR/SDR Ratio|${ON}|Shows how much of the picture is HDR. With PQ or Hybrid Log-Gamma.|82
>Peak/Ave. Luminance|${ON}|Shows the highest and the average brightness. With PQ or Hybrid Log-Gamma.|82
>Size|*Large;Small|Sets the size.|82
Frame Luminance Monitor||Follows the highest and average brightness over time.|83
>Enable|${OO}|Switches the graph on or off.|83
>Display|*All;Luminance Graph;HDR/SDR Ratio Graph;Luminance Value;Off|Chooses which graphs you see.|83
>Luminance Graph Settings||Sets up the brightness graph.|84
>>Luminance Distribution|${ON}|Shows how the brightness is spread.|84
>>Color|*Automatic;Normal;False Color|Sets the colours of the graph.|84
>>Reference Luminance Level - Peak|*Automatic;Manual|Tints what is brighter than the limit.|84
>>Reference Luminance Level - Peak (Manual)|400..10000/100=1000|The limit for the highest brightness.|84
>>Reference Luminance Level - Ave.|100..1000/100=400|The limit for the average brightness.|84
>>Reference Lum. Rise Level - Peak|0..1000/10=400|How fast the highest brightness may rise.|84
>>Reference Lum. Rise Level - Ave.|0..1000/10=200|How fast the average brightness may rise.|84
>HDR/SDR Ratio Graph Settings||Sets up the graph with the share of HDR and SDR.|84
>>Type|*HDR/SDR;HDR|Shows both shares or only HDR.|84
>>Scale|*Automatic;100%;75%;50%;25%|Sets the scale. For Type HDR.|84
>Size|*Large;Small|Sets the size.|84
>Reset|!The graphs start again.|Clears the graphs.|84
>Export|!The values are saved on the USB stick.|Saves the measured values on a USB stick.|84
Pixel Value Check||Measures the brightness and the RGB values of one dot. With PQ or Hybrid Log-Gamma.|84
>Enable|${OO}|Switches the measurement on or off.|84
>H Position|1..4096/1=960|The dot, from the left.|84
>V Position|1..2160/1=540|The dot, from the top.|84
>Reset Position|Normal;*Around Peak Luminance|What RESET does: back to the start, or to the brightest part of the picture.|84
Test Pattern|White (1023);White (940);Gray;Black (64);Black (0);Ramp;Color Bars;Color Bars (PQ Full);Color Bars (PQ Limited);Color Bars (HLG);PLUGE;PLUGE (PQ/HLG);*Off|Shows a test picture from the display itself. It goes off when you switch the power off or change channels.|85,89
Signal Monitoring||Warns when something is wrong with the signal.|85,89
>Control|${OO}|Switches the monitoring on or off.|85
>Error Hold|On (No time out);On (5 sec.);*Off|How long a warning stays. RESET hides a warning that stays.|85
>No Signal/Unsupported Signal|${ON}|Warns when there is no signal or an unsupported one.|85
>2SI Link Order|${ON}|Warns when the cables are in the wrong order.|85
>SDI CRC Error|${OO}|Warns when the SDI signal has errors.|85
>8K 2SI Format|${OO}|Checks the four signals of an 8K source.|85
>8K 2SI Switching|${OO}|Shows the four parts of an 8K source in turn. For 12G-SDI.|85
>Error Log|!The list with earlier errors opens.|Shows earlier errors.|85
Screen Capture||Saves the screen on a USB stick.|86
>Capture|!The picture is saved in the root folder of the USB stick. The name is the date and the time.|Saves a picture of the screen.|86
>Frame Hold|${OO}|Freezes the picture.|86
>Capture Source|*All;Video|Saves the picture with menus and markers, or only the video.|86
>File Type|Bitmap;*JPEG|Sets the kind of file.|86
>Create HDR/SDR Compare File|${OO}|Makes an extra file to compare HDR and SDR on a computer.|86
>Playback File|Select File;Execute|Shows a picture that you saved.|86,89
>Finish Playback File|!The playback stops.|Stops showing the saved picture.|86
Camera Link||Follows the settings of Canon, ARRI and Panasonic cinema cameras.|86
>Automatic Adjustment (CINEMA EOS)|${ON}|Follows a Canon cinema camera. In picture mode CINEMA EOS SYSTEM.|86,90
>CINEMA EOS: Color Gamut/Gamma/EOTF|${ON}|Follows the colour gamut and the curve of the camera.|86,90
>CINEMA EOS: Color Temperature|${ON}|Follows the colour temperature of the camera.|86,90
>CINEMA EOS: Display Color Gamut|ITU-R BT.709;*ITU-R BT.2020;DCI-P3|What the display shows when the camera uses Cinema Gamut or DCI-P3+.|86
>Automatic Adjustment (ARRI)|${ON}|Follows an ARRI camera. In picture mode User 6 or User 7.|86,91
>ARRI: User LUT|*Rec2100-PQ-1K-100;Rec2100-HLG-1K-200;${LUTS}|The table that is used with it.|86,91
>Automatic Adjustment (VARICAM)|${ON}|Follows a Panasonic VariCam. In picture mode User 6 or User 7.|87,91
>VARICAM: User LUT|*V-Log to V-709;${LUTS}|The table that is used with it.|87,91
>Anamorphic|${ON}|Follows the anamorphic setting of a Canon camera.|87
>Area Marker|ARRI Frame line 1A;ARRI Frame line 1B;*Off|Takes over the frame lines of an ARRI camera.|87
>Fan|${ON}|Stops the fan while the camera records. Fan Control in the System Settings must be on too.|87,89
>Camera Information|*Automatic;On;Off|Shows camera information for 4 seconds after a change, always, or never.|87
# Picture Function Settings|92|Tools that change the picture, to check focus, exposure and colour. Most of them are off again when you switch the display on.
Peaking||Colours the sharp edges, to check the focus.|92,95
>Enable|Peaking 1;Peaking 2;*Off|Chooses one of two sets, or off.|92
>Monochrome|${ON}|Shows the rest of the picture without colour. This is the start of Peaking 1. Peaking 2 starts at Off.|92
>Frequency|Low;*Middle;High|Sets which detail counts as sharp. This is the start of Peaking 1. Peaking 2 starts at High.|92
>Range|-3..3/1=0|Sets how wide the coloured edge is.|92
>Color|White;*Red;Green;Blue;Yellow;Cyan;Magenta|Sets the colour of the edges.|92
False Color||Gives every brightness its own colour, to check the exposure.|92,95
>Enable|False Color 1;False Color 2;*Off|Chooses one of two sets, or off.|92
>Type|*Automatic;IRE;SMPTE ST 2084 (PQ);Hybrid Log-Gamma|Sets the scale of the colours.|92
>HDR/SDR Border|100;*200|Where SDR ends and HDR starts.|92
>Range - SDR|${OO}|Tints the SDR part too. This is the start of False Color 1. False Color 2 starts at On.|92
>Range - HDR|Automatic;Automatic (Over Range);*Manual|Sets the limits of the colours. This is the start of False Color 1. False Color 2 starts at Automatic. Page 93 has the limits per colour.|93
Over Range||Shows the picture without colour and tints what is too bright.|93,95
>Enable|${OO}|Switches it on or off.|93
>Range (HDR)|*Automatic;Manual|Follows the HDR Range setting, or uses the limits below.|93
>SMPTE ST 2084 (PQ)|100..10000/10=1000|The limit for PQ. The steps are 10 up to 1000, 100 up to 4000 and 1000 above that.|93
>Hybrid Log-Gamma|100..1000/10=1000|The limit for Hybrid Log-Gamma.|93
>Range (SDR)|512..1023/1=940|The limit for SDR.|93
2020 Outside of Gamut View||Shows in red which colours lie outside a smaller gamut. With BT.2020 as picture mode or colour gamut.|93,95
>Enable|${OO}|Switches it on or off.|93
>Color Gamut|*ITU-R BT.709;Native|The smaller gamut to compare with.|93
>Range|0..512/1=0|Leaves dark parts out. At 0 all dark parts are tinted.|93
Monochrome|${OO}|Shows the picture without colour.|94,95
Blue Only|${OO}|Shows only the blue signal, without colour.|94,95
Red Off|${OO}|Takes the red signal away.|94,95
Green Off|${OO}|Takes the green signal away.|94,95
Blue Off|${OO}|Takes the blue signal away.|94,95
Compare View||Shows two picture settings side by side.|94,95
>Enable|${OO}|Switches it on or off.|94
>Type|*Automatic;HDR/SDR;CDL/User LUT|What is compared.|94
>HDR/SDR Convert Method|*2020 HDR to 709 SDR;2020 HDR to 2020 SDR;${LUTS};Off|How the SDR half is made.|94
>Contrast (SDR)|500..2000/1=1000|The contrast of the SDR half.|94
>Color Temperature (SDR)|*Normal;D93;D65;D65 Custom;DCI-P3|The colour temperature of the SDR half.|94
>Gain (SDR)|-15..15/1=0|The gain of the SDR half.|94
>User LUT Target 1|${LUTS};*Off|The table for the comparison.|95
>User LUT Target 2 (Quad)|${LUTS};*Off|The table for the next quarter in Multi View (Quad).|95
>User LUT Target 3 (Quad)|${LUTS};*Off|The table for the last quarter in Multi View (Quad).|95
# Network/IMD Settings|96|Sets up the network, Wi-Fi, the web page and the name under the picture.
LAN||Sets up the cable network.|96
>Configure an IP Address|*Automatic;Manual|Gets an address by itself, or uses the one you enter.|96
>Display|~192.168.0.1|The address of the display. This is the example in the manual.|96
>Subnet Mask|~255.255.255.0|The mask of the network. This is the example in the manual.|96
Wi-Fi||Connects the display to a wireless network. It needs a Wi-Fi adapter in the USB port.|37,96
>Control|Infrastructure;Access Point;*Off|Joins a network, lets devices connect straight to the display, or off.|37,96
>Infrastructure|~|The network to join.|37,96
>Infrastructure: Password|~|The password of that network, up to 24 characters.|37,96
>Access Point: SSID|~|The name of the display's own network, up to 24 characters.|38,96
>Access Point: Frequency|2.4 GHz;*5.0 GHz|Sets the radio band.|96
>Access Point: Channel|36;40;*44;48|Sets the radio channel. At 2.4 GHz it is 1 to 13 and starts at 1.|96
>Access Point: Password|~|8 to 24 characters. At first it is the 12-figure serial number, so change it.|38,96
Web||Lets you operate the display from a web browser.|39,96
>Control|${OO}|Switches the web page on or off.|39,96
>User ID|~user|The name to log in with, up to 16 characters.|39,96
>Password|~|8 to 16 characters. At first it is the serial number, so change it.|39,96
Display Setting Link|Adjustment;Channel;Adjustment/Channel;*Off|Copies changes to other Canon displays on the network, up to 32.|97
In Monitor Display||Shows a name and tally lights in the picture.|36,97
>Control|*TSL Ver. 5.00;Manual;Off|Takes the name from a TSL device, or uses the one you enter.|36,97
>Position|Top;*Bottom|Sets where the name and the tally lights appear.|36,97
>Manual Display Type|*Automatic;Single;Dual A,B;Dual C,D;Quad A,B,C,D|How many names are shown.|97
>Manual String|~|The names, up to 16 characters each. There are seven: Single, Dual/Quad A to D, Single Dual L and Single Dual R.|97
# System Settings|98|Sets the buttons, the remote connector, the language, protection, the fan and more.
Function/Channel Button||Chooses what the F and CH buttons do.|31,32,98
>Display Function||The F buttons in normal use.|31,98
${fk(F1)}
>Display Function (CDL)||The F buttons while the CDL button is on.|31,98
${fk(F2)}
>Display Channel||The channels under the CH buttons.|32,98
>>CH1|${CH(1)}|The channel for button CH1.|98
>>CH2|${CH(2)}|The channel for button CH2.|98
>>CH3|${CH(3)}|The channel for button CH3.|98
Remote(GPI)||Sets the contacts of the REMOTE connector. Each works when you connect it to contact 8.|35,98,102
>Type|*Level;Short Edge|Works while the contact is closed, or switches at every press.|98
${pins}
Language|*English;日本語;简体中文|Sets the language of the menu and the messages.|98
Date/Time|!A screen opens to set the year, month, day, hour and minute.|Sets the clock. It is lost after about 20 days without power.|30,98
Display Name|~|Names the display, up to 16 characters.|30,99
OSD Settings||Sets how menus and messages look.|99
>Banner: Automatic Display|${ON}|Shows the banner by itself when the signal or picture mode changes.|99
>Banner: Picture Mode|${ON}|Shows the picture mode in the banner.|99
>Banner: Time Out|${ON}|Makes the banner go away by itself.|99
>Function Button Guide|${ON}|Lets the jog dial open the list of F buttons while no menu is open.|31,99
>OSD Position|*Mode 1 (4096x2160);Mode 2 (3840x2160)|The area that menus use.|99
>OSD Size|*Large;Small|Sets the size of the menu.|99
>OSD Brightness|*Automatic (High - Middle);Automatic (High - Low);High;Middle;Low|Sets how bright the menu is.|99
Protect Settings||Locks the settings.|99
>Password|~|Four figures. At first there is none. If you forgot it: with the display in standby, press the jog dial and the power button.|99,131
>Protect Target: Picture Mode|${ON}|Locks the picture mode too.|99
>Protect Target: Select Channel|${ON}|Locks the channel too.|99
>Protect Target: Function Settings|${ON}|Locks the function settings too.|99
>Protect|!Choose [OK] to lock. To unlock, go to Protect and hold the jog dial for about 3 seconds.|Locks or unlocks the settings.|99
Power Indicator/Button LED Settings||Sets the lamps on the front.|100
>Power Indicator Brightness|Off;1;2;*3;4;5|Sets how bright the power lamp is.|100
>Display Button LED|${ON}|Switches the lamps of the F buttons on or off.|100
>Button Name Lighting Time (sec.)|*60;30;10;5|How long the button names stay lit after the last press.|100
Fan Settings||Lets you stop the fan for quiet work.|100,102
>Fan Control|${OO}|Allows the fan to stop.|100
>Fan Stop|${OO}|Stops the fan for about a minute, or up to about 6 minutes on DC power, at 25 °C.|100,102
Compatible Settings||For HDMI devices that do not work well, and to work as with older firmware.|100
>HDMI|*Normal;Compatible 1;Compatible 2|Try the others when an HDMI picture is not right. They do not support every format.|100
>Backlight Control|*Normal;Compatible|Compatible looks the same as firmware 1.0.|100
>Reduce Backlight Flash|${ON}|Reduces a flash of the backlight between dark and bright scenes. The picture can come a little later.|100,130
>User LUT|*Normal;Compatible|Whether the waveform and other tools measure after or before the User LUT.|100,102
Firmware/License Update|!The display looks for an update file on the USB stick.|Updates the firmware. Canon's site has the steps.|100
Export/Import||Saves or loads the settings.|28,101,102
>Export: Target|*USB;User 1;User 2;User 3;LAN|Saves to a USB stick, to one of three memories in the display, or to another display.|28,101
>Export: Filename|~dinfo_dpv2411.dat|The file name, up to 16 characters.|28,101
>Export: Display|~|The display on the network. For LAN.|28,101
>Export: Execute|!Export starts after you choose [OK] on the confirmation screen.|Starts the export.|28,101
>Import: Target|*USB;User 1;User 2;User 3|Where the settings come from.|28,101
>Import: Filename|~|Chooses a file that ends in .dat.|28,101
>Import: Settings|All;Adjustment;Channel Settings;Display Settings;Audio Settings;Marker Settings;Function/Network/System Settings|Chooses what to load.|101
>Import: Execute|!Import starts after you choose [OK] on the confirmation screen.|Starts the import.|28,101
Power on Setting|*Last memory;User 1;User 2;User 3|What the display starts with: as you left it, or a set that you saved with Export.|101
Reset All Settings|OK;*Cancel|Sets everything back to the factory settings.|101
# Signal Information|105|Shows what comes in. The values here are the examples printed in the manual, for an SDI signal.
Channel|=CH1|The channel.|105
Input Configuration|=12-3G/HD-SDI (3G-A)|The kind of input.|105
Select Input Signal|=Quad Input|The connectors in use.|105
Image Division|=Automatic|How the picture is split.|105
Format|=Automatic|The chosen format.|105
Resolution|=4096x2160|The size of the picture.|105
Picture Rate, I/P/PsF|=24.00P|Pictures per second. A star means that the value is less exact.|105
SDI Payload ID|=89 C3 46 01|The code in the signal that describes it.|105
Video Standard|=3G-SDI|The kind of SDI.|105
Sampling Structure, Bit Depth|=4:4:4:4 GBRA 10-bit|The colour format.|105
Picture Rate|=24.00|Pictures per second, from the code.|105
Scanning Method|=Progressive/Progressive|How it is sent and how it was shot.|105
Link Number|=Single/Link_1|Which cable of how many.|105
Colorimetry|=UHD|The colours.|105
Transfer Characteristics|=SDR-TV|The brightness curve.|105
# System Information|105|Shows the state of the display. The values here are the examples printed in the manual.
Display|=DP-V2411|The name of the display.|105
Serial No.|=000000000000|The serial number. It is also the first password of the web page and the access point.|96,105
Firmware/License Ver.|=1.2|The version of the software.|105
Usage Time|=5 h|How long the display has been on. A new display can already have some hours.|105
IP Address|=192.168.0.1|The address on the cable network.|105
Subnet Mask|=255.255.255.0|The mask of the cable network.|105
MAC Address|=FF:FF:FF:FF:FF:FF|The hardware address.|105
Wi-Fi IP Address|=192.168.0.1|The address on the wireless network.|105
Wi-Fi Subnet Mask|=255.255.255.0|The mask of the wireless network.|105`;
const T=[];let stack;
for(const l of src.split('\n')){if(l[0]=='#'){const [n,p,w]=l.slice(2).split('|');T.push({n,p:p.split(',').map(Number),w,c:[],path:n});stack=[T[T.length-1]];continue}
 const d=/^>*/.exec(l)[0].length,[n,o,w,p]=l.slice(d).split('|'),up=stack[d],q={n,w,p:p.split(',').map(Number),c:[],path:up.path+'>'+n,tab:T.length-1};
 let m;if(!o)q.k='sub';else if(o[0]=='!'){q.k='act';q.msg=o.slice(1)}else if(o[0]=='~'){q.k='text';q.d=o.slice(1)}else if(o[0]=='='){q.k='info';q.d=o.slice(1)}
 else if(m=/^(-?[\d.]+?)\.\.(-?\.?\d[\d.]*)\/([\d.]+)(?:=(.+))?$/.exec(o)){q.k='num';q.min=+m[1];q.max=+m[2];q.st=+m[3];if(m[4]!=null)q.d=+m[4];q.dec=(m[3].split('.')[1]||'').length}
 else{q.k='list';q.o=o.split(';').map(x=>{if(x[0]=='*'){x=x.slice(1);q.d=x}return x})}
 up.c.push(q);stack.length=d+1;stack[d+1]=q}
const by={};(function f(l){for(const q of l){by[q.path]=q;f(q.c)}})(T);
/* p. 61 to 63: factory settings of every picture mode */
const row=(c,b,t,x,y,g,e,h='Off')=>({Contrast:c,'Backlight Control':'Local Dimming '+b,'Color Temperature':t,'Color Temperature: x':x,'Color Temperature: y':y,'Color Gamut':g,'Gamma/EOTF':e,'Detail Settings (Boost,LUT Import,...)>HDR/SDR View':h});
const s=(g,e)=>row(1000,'Low','D65',.313,.329,g,e),PQ='SMPTE ST 2084 (PQ)';
const PM={'SMPTE-C':s('SMPTE-C','2.2'),EBU:s('EBU','2.35'),'ITU-R BT.709':s('ITU-R BT.709','2.2'),'ITU-R BT.2020':s('ITU-R BT.2020','2.2'),'Adobe RGB':s('Adobe RGB','2.2'),'DCI-P3':row(480,'Low','DCI-P3',.314,.351,'DCI-P3','2.6'),
'User 1 (2020 PQ)':row(6000,'High','D65',.313,.329,'ITU-R BT.2020',PQ,'On'),'User 2 (2020 HLG)':row(6000,'High','D65',.313,.329,'ITU-R BT.2020','Hybrid Log-Gamma','On'),'User 3 (DCI PQ)':row(6000,'High','DCI-P3',.314,.351,'DCI-P3',PQ,'On'),'User 4 (DCI PQ D65)':row(6000,'Low','D65',.313,.329,'DCI-P3',PQ),
'User 5':s('ITU-R BT.709','2.2'),'User 6':s('ITU-R BT.709','2.2'),'User 7':s('ITU-R BT.709','2.2'),'CINEMA EOS SYSTEM':row(6000,'High','D65',.313,.329,'ITU-R BT.2020','Canon Log 2 (HDR)'),'ACESproxy (ver. 1.0.1)':{...row(480,'Low','D60',.322,.338,'–','–'),'Input Transform':'Automatic','Output Transform':'DCI-P3','Output Transform Surround':'Dark Surround'}};
/* p. 33 and 34: factory settings of every channel */
const c=(i,t,m,d,sp,mk='ITU-R BT.709')=>({'Input Configuration':i,'Select Input Signal':'Automatic','Image Division':'Automatic','Link Order':'Automatic',Format:'Automatic','Audio Input':'Automatic','Marker/TC/CameraInfo Input':'Input A','Internal Sync':'Off','Picture Mode>Type':t,'Picture Mode>Picture Mode, L, or Resolution 4K':m,'Picture Mode>Picture Mode R or Resolution 2K':'ITU-R BT.709','Picture Mode>Payload UHD/PQ':'User 1 (2020 PQ)','Picture Mode>Camera CINEMA EOS SYSTEM':'CINEMA EOS SYSTEM','Single Input Dual View':d,Separator:sp});
const S12='12-3G/HD-SDI',U1='User 1 (2020 PQ)',U2='User 2 (2020 HLG)',b7='ITU-R BT.709';
const CHD=[c(S12,'Normal',b7,'Off','Off'),c('HDMI','Normal',b7,'Off','Off'),c('3G-SDI RAW','Normal','CINEMA EOS SYSTEM','Off','Off'),c(S12,'4K/2K',U1,'Automatic','Off'),c(S12,'L/R',U1,'Off','White'),c(S12,'L/R',U1,'Automatic','Off'),c(S12,'4K/2K',U2,'Automatic','Off'),c(S12,'L/R',U2,'Off','White'),c(S12,'L/R',U2,'Automatic','Off')];
while(CHD.length<20)CHD.push(c('— (Not set)','Normal',b7,'Off','Off'));
const HR={[PQ]:[100,10000,1000],'Hybrid Log-Gamma':[100,1000,1000],'Hybrid Log-Gamma RGB':[100,1000,1000],'Canon Log (HDR)':[100,800,800],'Canon Log 2 (HDR)':[100,1600,1600],'Canon Log 3 (HDR)':[100,1600,1600],'S-Log2 (HDR)':[100,1400,1000],'S-Log3 (HDR)':[100,3900,1000]};
return {T,by,PM,CHD,HR,F1,F2}})();
