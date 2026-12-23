/* Roland VR-400UHD settings, from the Reference Manual, version 1.20 and later (parameter list, pages 33 to 47).
   Used by the guide and by the practice panel.
   #x y|Heading|what        a heading (no numbers: the manual does not picture that part of the page)
   %x y|text                a fixed word on the page
   @label-x y box-x box-width|Name|values|what|page|only when Item=a,b     no @ = listed but not pictured
   values: a,b*,c (* = default)   T:D / T:E a switch, Disabled or Enabled from the factory   r:min:default:max:step:unit (default empty = not printed)
           EXEC   GO:window/tab   INFO:text   TXT:text */
{
const J=(a,b,f)=>Array.from({length:b-a+1},(_,i)=>f(a+i)).join(','),d=(s,v)=>s.split(',').map(x=>x==v?x+'*':x).join(',');
const IN7=['HDMI 1','HDMI 2','HDMI 3','HDMI 4-1','HDMI 4-2','HDMI 4-3','HDMI 4-4'],CH=['Mic 1','Mic 2','Mic 3','Mic 4','Mic 5','Mic 6','Line 1','Line 2','HDMI','USB'];
const RAT='1.00:1,2.50:1*,INF:1',HUE='r:0:0:359:1:',P50='r:0:50:100:1:';
/* ---------- pieces that come back ---------- */
const gate=(p,x)=>`#${x?'155 255':''}|Noise Gate|Takes away sound that is softer than the threshold, such as hiss in the pauses.
${x?'@395 299 605 155':''}|Switch|T:D|Turns the noise gate on.|${p}
${x?'@266 340 405 105':''}|Threshold (dB)|r:-80:-48:0:1:|Sound below this level is taken away.|${p}|Switch=Enabled
${x?'@535 340 655 105':''}|Release (ms)|r:30:30:5000:10:|How long it takes until the sound is fully gone after it drops below the threshold.|${p}|Switch=Enabled`;
const comp=(p,x,w='Switch=Enabled',sw=1)=>`#${x?'155 375':''}|Compressor|Makes loud parts softer, so loud and soft lie closer together.
${sw?`${x?'@395 419 605 155':''}|Switch|T:D|Turns the compressor on.|${p}\n`:''}${x?'@266 460 405 105':''}|Threshold (dB)|r:-50:-8:0:1:|The compressor works on sound above this level.|${p}|${w}
${x?'@555 460 655 105':''}|Ratio|${RAT}|How strongly it works above the threshold. 1.00:1 does nothing. The manual gives the range and the factory value, not the steps in between.|${p}|${w}
|Attack (ms)|r:0:30:100:1:|How quickly it starts.|${p}|${w}
|Release (ms)|r:30:250:5000:10:|How long it goes on after the sound drops below the threshold.|${p}|${w}
|Makeup (dB)|r:-40:0:40:1:+|Volume after the compressor.|${p}|${w}`;
const input=p=>`#|De-esser|Softens sharp “s” sounds.
|Switch|T:D|Turns the de-esser on.|${p}
|Sens|r:0:80:100:1:|How easily an “s” is noticed.|${p}|Switch=Enabled
|Depth|r:0:64:100:1:|How strong the effect is.|${p}|Switch=Enabled
#|Delay|Holds the sound back, to match the picture.
|Switch|T:D|Turns the delay on.|${p}
|Time (ms)|r:0:0:500:.1:|How long the sound is held back.|${p}|Switch=Enabled
#|Parametric Equalizer|Four bands to make the tone clearer.
|Switch|T:D|Turns the equalizer on.|${p}
|FLAT|EXEC|Sets all bands back to zero.|${p}
|LOW GAIN|r:-15:0:15:.1:dB|Low band: louder or softer. On the unit, touch SETUP for these lines.|${p}
|LOW FREQ|r:20:100:250:1:Hz|Low band: which tones.|${p}
|MID LOW GAIN|r:-15:0:15:.1:dB|Low-mid band: louder or softer.|${p}
|MID LOW FREQ|r:20:500:500:5:Hz|Low-mid band: which tones. The manual prints the range as 20 to 500, with 500 as the factory value.|${p}
|MID LOW Q|r:0.3:1:16.5:.1:|Low-mid band: how wide.|${p}
|MID HIGH GAIN|r:-15:0:15:.1:dB|High-mid band: louder or softer.|${p}
|MID HIGH FREQ|r:20:2000:2000:20:Hz|High-mid band: which tones. The manual prints the range as 20 to 2K, with 2K as the factory value.|${p}
|MID HIGH Q|r:0.3:1:16.5:.1:|High-mid band: how wide.|${p}
|HIGH GAIN|r:-15:0:15:.1:dB|High band: louder or softer.|${p}
|HIGH FREQ|r:20:10000:20000:100:Hz|High band: which tones.|${p}`;
const mic=n=>`${n<5?`@395 58 605 155|+48V|T:D|Phantom power for a condenser microphone, on the XLR part of MIC ${n}. Keep it off for other microphones; it can damage them.|42\n`:''}@395 98 605 155|Gain (dB)|r:0:0:68:1:|How sensitive the input is. Raise it as far as you can without the meter turning red at the loudest moment.|42
@395 138 605 155|Auto Gain|T:D|Sets the gain by itself, from the level that comes in.|42
@395 178 605 155|HPF (80Hz)|T:D|High-pass filter: takes away low sounds you do not need, below 80 Hz.|42
@395 218 605 155|Anti-feedback|T:D|Holds back howling when a microphone is near a speaker.|42
${gate(42,1)}
${comp(42,1)}
${input(42)}`;
const stereo=n=>`|Source|${d('Line 1,Line 2,'+J(1,4,i=>'HDMI '+i)+',USB',n=='HDMI'?'HDMI 1':n)}|Which sound comes in on this channel.|43
|Gain (dB)|r:-42:0:42:.1:|Digital gain of the channel.|43
|HPF (80Hz)|T:D|High-pass filter: takes away low sounds you do not need, below 80 Hz.|43
${gate(43)}
${comp(43)}
${input(43)}`;
const out=(b,x,t)=>`${x?'@543 58 605 155':''}|Bus|${d('Main,AUX,USB,SOLO',b)}|Which sound mix goes to ${t}.|44
${x?'@0 116 605 155':''}|SETUP|GO:aout/${b} Bus|Opens the settings of the chosen bus.|44
#${x?'155 214':''}|Delay|Holds the sound back, to match the picture.
${x?'@445 258 605 155':''}|Switch|T:D|Turns the delay on.|44
${x?'@543 298 655 105':''}|Time (ms)|r:0:0:500:.1:|How long the sound is held back.|44|Switch=Enabled`;
const bus=(n,p)=>`|Dynamics Type|Through*,Compressor,Limiter|Which level control works on this bus. Through is none.|${p}
${comp(p,0,'Dynamics Type=Compressor',0)}
#|Limiter|Keeps the sound from getting louder than a ceiling.
|Threshold (dB)|r:-50:-6:0:1:|The output stays below this level.|${p}|Dynamics Type=Limiter
|Output (dB)|r:-40:0:40:1:+|Volume after the limiter.|${p}|Dynamics Type=Limiter
|Attack (ms)|r:0:0:100:1:|How quickly it starts.|${p}|Dynamics Type=Limiter
|Release (ms)|r:30:500:5000:10:|How long it goes on after the sound drops below the threshold.|${p}|Dynamics Type=Limiter
|Soft|T:D|Makes distortion less noticeable when the limiter works hard.|${p}|Dynamics Type=Limiter${n=='Main'?`
#|Loudness Auto Gain Control|Measures how loud the sound seems to a listener, and keeps it at a target.
|Target LKFS (dB)|r:-34:-24:-10:1:|The average loudness to aim for.|44
|Integrated Control Switch|T:D|Measures over a long time and corrects slowly.|44
|Integrated Control Sens|r:0:100:127:1:|How quickly it moves to the target.|44|Integrated Control Switch=Enabled
|Momentary Control Switch|T:D|Measures a few seconds at a time and corrects at once.|44
|Momentary Control Sens|r:0:80:127:1:|How quickly it moves to the target.|44|Momentary Control Switch=Enabled`:''}
#|Graphic Equalizer|Fifteen bands to shape the tone.
|Switch|T:D|Turns the equalizer on.|${p}
|FLAT|EXEC|Sets all bands back to 0.0 dB.|${p}
|SETUP|INFO:-15 to +15 dB|Opens the GEQ ${n} Bus screen with 15 bands, each from -15 to +15 dB. The manual does not say which tones the bands work on.|${n=='Main'?45:p}`;
/* ---------- scene and title layers ---------- */
const chroma=(p,s,v,r)=>`#|User Chroma|Your own key colour. Works when Type is User Chroma.
|Center Hue (deg.)|${HUE}|The colour that disappears: hue.|${p}|Key: Type=User Chroma
|Center Saturation|r:0:${s}:100:1:|The colour that disappears: how strong.|${p}|Key: Type=User Chroma
|Center Value|r:0:${v}:100:1:|The colour that disappears: how bright.|${p}|Key: Type=User Chroma
|Range Hue (deg.)|r:0:${r[0]}:359:1:|How far around that hue still disappears.|${p}|Key: Type=User Chroma
|Range Saturation|r:0:${r[1]}:100:1:|How far around that strength still disappears.|${p}|Key: Type=User Chroma
|Range Value|r:0:${r[1]}:100:1:|How far around that brightness still disappears.|${p}|Key: Type=User Chroma
|Chroma Picking|EXEC|Touch the colour in the picture on the left screen. Its hue, saturation and value are filled in.|${p}|Key: Type=User Chroma`;
const KT='Luminance Black*,Luminance White,'+J(1,3,i=>'Chroma Blue '+i)+','+J(1,3,i=>'Chroma Green '+i)+',User Chroma',KW='What becomes see-through: black, white, blue, green or a colour you choose. Try 1 to 3 of blue or green to see which works best.';
const layer=n=>`#155 51|Window|The box in which this layer shows.
%195 97|Position
@305 97 395 105|Position Horizontal|r:-3840:${n*50}:3840:1:+|Moves the box to the left or right.|39
@555 97 655 105|Position Vertical|r:-2160:${n*50}:2160:1:+|Moves the box up or down.|39
%195 137|Size
@305 137 395 105|Size Horizontal|r:0:1920:3840:1:|Width of the box.|39
@555 137 655 105|Size Vertical|r:0:1080:2160:1:|Height of the box.|39
@443 175 506 254|Aspect|A:1:1,3:2,4:3,16:9|Gives the box this ratio of width to height.|39
#155 212|View|The picture inside the box.
%195 257|Position
@305 257 395 105|Position Horizontal|r:-3840:0:3840:1:+|Moves the picture inside the box to the left or right.|39
@555 257 655 105|Position Vertical|r:-2160:0:2160:1:+|Moves the picture inside the box up or down.|39
%195 297|Size
@305 297 555 205|Size Reference|Dot by Dot,Output,Window Letterbox,Window Crop*|How the picture follows the size of the box. Letterbox shows all of it, with black bars if needed. Crop fills the box and cuts off the rest.|39
@305 337 655 105|Size Zoom (%)|r:1:100:1000:.1:|Enlarges or shrinks the picture inside the box.|39
#155 372|Border|A line around the box.
@305 417 605 155|Switch|T:D|Shows the line.|39
@305 457 655 105|Width|r:0:50:3840:1:|How thick the line is.|39
|Picker|EXEC|Opens a window where you choose the colour of the line by eye. Hue, saturation and value are filled in.|39
|Hue (deg.)|${HUE}|Colour of the line: hue.|39
|Saturation|${P50}|Colour of the line: how strong.|39
|Value|${P50}|Colour of the line: how bright.|39`;
const lkey=`#|Key|Makes part of the picture see-through.
|Switch|T:D|Turns keying on for this layer.|39
|Type|${KT}|${KW}|39
|Level|r:0:32:255:1:|How much becomes see-through.|39
|Gain|r:0:32:255:1:|How soft the edge is.|39
${chroma(39,50,50,[0,50])}`;
const guide=(p,w)=>`|Cropping Guide|T:D|Shows two frames on the ${w}, to see what an LED wall or projector will show. A box you move snaps to them. Set them in Video Output, Cropping Guide.|${p}`;
const dsk=n=>{const D=n=='DSK';return `#155 54|Window|The box in which this layer shows.
%195 98|Position
@305 98 395 105|Position Horizontal|r:-3840:0:3840:1:+|Moves the box to the left or right.|40
@555 98 655 105|Position Vertical|r:-2160:0:2160:1:+|Moves the box up or down.|40
%195 138|Size
@305 138 395 105|Size Horizontal|r:0:${D?3840:1920}:${D?3840:1920}:1:|Width of the box.|40
@555 138 655 105|Size Vertical|r:0:${D?2160:1080}:${D?2160:1080}:1:|Height of the box.|40
#155 174|View|The picture inside the box.
%195 218|Position
@305 218 395 105|Position Horizontal|r:-3840:0:3840:1:+|Moves the picture inside the box to the left or right.|40
@555 218 655 105|Position Vertical|r:-2160:0:2160:1:+|Moves the picture inside the box up or down.|40
#155 254|Key|Makes part of the picture see-through.
@195 299 605 155|Switch|T:E|Turns keying on for this layer.|40
@195 339 555 205|Type|${KT},Still Image Alpha|${KW} Still Image Alpha uses the see-through part of the image file itself; an image that has one can only use this.|40
@195 379 655 105|Level|r:0:32:255:1:|How much becomes see-through.|40
@195 419 655 105|Gain|r:0:32:255:1:|How soft the edge is.|40
${chroma(40,0,0,[10,10]).replace('#|','#195 454|')}`};
const pos=(n,x)=>`#|${n}|A frame that shows which part an LED wall or projector will use.
|Position Horizontal|r:0:${x}:3840:1:|Place from the left.${x?' The manual prints 1920 as the factory value of guide 2.':''}|36
|Position Vertical|r:0:0:2160:1:|Place from the top.|36
|Size Horizontal|r:0:1920:3840:1:|Width of the frame.|36
|Size Vertical|r:0:1080:2160:1:|Height of the frame.|36`;
const hout=n=>`|Bus|${n==1?'PGM*,PST':'PGM,PST*'},AUX / DSK Source|Which picture this output gives. In dual mode the first two are called PGM 1 and PGM 2.|35
|UHD-FHD Down Convert|T:D|Turns a 4K picture into full HD for this output.|35
|Color Space|Auto*,YUV420/8,YUV420/10,YUV420/12,YUV422/12,YUV444/8,YUV444/10,YUV444/12,RGB FULL/8,RGB FULL/10,RGB FULL/12,RGB LIMIT/8,RGB LIMIT/10,RGB LIMIT/12|How the colours are sent. Auto follows the output format. If the format cannot use your choice, the unit takes the best one that works.|35`;
const DR='SDR*,HDR PQ,HDR HLG',wipe=(n,v)=>`|Pattern|${d('Horizontal,Vertical,Horizontal Open,Vertical Open,Upper Left,Upper Right,Lower Left,Lower Right,Box,FAM,NAM',v)}|Shape of the wipe.|41
|Direction|Normal*,Reverse,N/R|Which way it moves.|41
|Curve|Linear*,Slow,Fast,S Curve|How the speed changes on the way.|41
#|Position|Where the wipe starts.
|Horizontal (%)|r:-100:0:100:.1:+|Start point, left or right.|41
|Vertical (%)|r:-100:0:100:.1:+|Start point, up or down.|41
#|Aspect Ratio|Width against height of the shape.
|Aspect Ratio|1:1,3:2*,4:3,5:4,16:9|Ratio of the shape. In the manual 3:2 is the factory value.|41
|Correction Horizontal (%)|r:-100:0:100:.1:+|Fine adjustment of the width.|41
|Correction Vertical (%)|r:-100:0:100:.1:+|Fine adjustment of the height.|41
#|Border|A line along the edge of the wipe.
|Switch|T:D|Shows the line.|41
|Width|r:0:0:40:1:|How thick the line is.|41
|Hue (deg.)|${HUE}|Colour of the line: hue.|41
|Saturation|${P50}|Colour of the line: how strong.|41
|Value|${P50}|Colour of the line: how bright.|41
|Picker|EXEC|Opens a window where you choose the colour by eye.|41`;
const rows=(f,y0)=>CH.map((c,i)=>f(c,y0+30*i)).join('\n');
/* ---------- the windows ---------- */
const W=[
['setup','Setup','the SETUP button',[
['Video',`#155 54|Input|The pictures that come in.
@0 88 405 155|HDMI|GO:hin|Opens the HDMI Input screen: all inputs with their format, and the settings of each.|33
@0 88 605 155|Still Image|GO:still|Opens the Still Image screen, to load images from USB, make them, capture them or delete them.|33,37
@195 148 605 155|HDMI4 Fast Switching|Normal*,Fast|How HDMI 4-1 to 4-4 change over. Normal shows black for a moment. Fast changes without a gap, but not when HDCP is on.|33
@195 189 605 155|HDMI No Signal Image|Black,Color Matte,Sample Image*|What the small pictures on the screen show when nothing is connected. This image never goes to an output.|33
#155 215|Output|The pictures that go out.
@0 248 605 155|Format|GO:vout/Format|Opens the output format.|33,35
@0 288 205 156|HDMI 1|GO:vout/HDMI 1|Opens the settings of HDMI 4K OUT 1.|33,35
@0 288 405 156|HDMI 2|GO:vout/HDMI 2|Opens the settings of HDMI 4K OUT 2.|33,35
@0 288 605 155|USB|GO:vout/USB|Opens the settings of the 4K STREAMING port.|33,36
@195 350 605 155|Output Fade (PGM/PST Mode)|Fade*,Freeze|What the OUTPUT FADE button does: fade picture and sound, or hold the picture still. In dual mode it always fades.|33
@195 390 605 155|HDMI HD Output Bus|LCD Left,LCD Right*|Which of the two screens HDMI HD OUT shows. Its sound is the sound of MAIN.|33
@195 428 605 155|Cropping Guide|GO:vout/Cropping Guide|Opens the place and size of the two cropping guides.|33,36`],
['Audio',`#|Knob Assign|What the two input knobs work on.
|Input 5|Mic 5*,Line 1,HDMI|Which sound the INPUT 5 knob controls. The light above the knob shows it.|33
|Input 6|Mic 6*,Line 2,USB|Which sound the INPUT 6 knob controls. The light above the knob shows it.|33
#|Others|Sounds of the unit itself.
|Touch Beep|r:0:0:127:1:|Volume of the click when you touch a screen. It comes from the built-in speaker, so turn that up too.|33
|Internal Speaker|r:0:0:127:1:|Volume of the built-in speaker. It gives the same sound as PHONES.|33`],
['System',`@155 57 605 155|System Mode|PGM/PST*,Dual|PGM/PST prepares the next scene and then takes it on air. Dual gives two separate programs, one on each screen.|33,10
@155 97 605 155|HDCP|T:D|Accepts copy-protected pictures, for example from a Blu-ray player. The outputs are then protected too, and 4K STREAMING gives nothing.|34,9
@155 137 605 155|Parameter Automatic Store|T:E|Keeps your changes by itself, 4 seconds after the last one or when you press HOME. Turned off, all changes are lost at power off.|34
@155 177 605 155|Panel Lock|Disabled*,All Lock,LCD Lock,Edit Lock|Locks everything, only the touch screens, or only scene editing. To get in while locked, hold EXIT/ALT and press SETUP.|34,27
@155 217 605 155|RS232 Baudrate|9600*,38400|Speed of the RS-232 connector.|34
@155 257 605 155|Automatic Fan Control|T:E|Runs the fans slowly until the unit gets warm. Turned off, they always run fast.|34
@155 295 605 155|Network|GO:sys/Network|Opens the network settings.|34,38
@155 335 605 155|Password|GO:sys/Password|Opens the password for remote control.|34,38
@155 375 605 155|LCD / LED|GO:sys/LCD LED|Opens the brightness of screens and lights.|34,38
#155 412|State|
@0 455 405 155|Version|GO:sys/Version|Shows the software version.|34,38
@0 455 605 155|Temp. / Fan|GO:sys/Temp. Fan|Shows temperature and fan speed.|34,38
#155 492|Load / Save Settings to USB Memory|
@0 535 405 155|Save|GO:save|Saves all settings as one file on a USB flash drive in USB HOST 2.|34,26
@0 535 605 155|Load|GO:load|Reads settings back from a USB flash drive.|34,26
#155 572|Others|
@0 615 405 155|Factory Reset|EXEC!|Puts everything back as it left the factory. Your settings and still images are lost. It can take about three minutes.|34,28
@0 615 605 155|Format USB Memory|EXEC!|Prepares a USB flash drive for this unit (FAT32). Everything on the drive is erased.|34,27
@0 655 405 155|License Information|INFO:|Shows the licence texts of open-source software.|34
@0 655 605 155|Test Pattern|GO:sys/Test Pattern|Opens the test picture and test tone.|34,38`],
['Remote URL',`#155 54|Full|
@0 0 0 0|Full|INFO:|Web address of the full remote control page. You can work all functions, but do not see the incoming pictures.|34,32
#155 254|Simple|
@0 0 0 0|Simple|INFO:|Web address of the simple page. You see the pictures, renewed every five seconds, and can change scenes but not settings.|34,32`,412],
['Language',`|Language|English*,Japanese|Language of the setup screens.|34`,452]]],
['hin','HDMI Input','SETUP, Video, HDMI',[['',J(1,1,()=>'')+IN7.map((n,i)=>`@0 0 0 0|${n}|GO:vin/${n}|Opens the settings of this input. Below the picture the unit shows the format that comes in.|33,35`).join('\n')]]],
['vin','Video Input Setup','SETUP, Video, HDMI',IN7.map(n=>[n,`@155 58 605 155|EDID|Default*,1080p 23/24Hz,1080p 25Hz,1080p 29/30Hz,1080i 50Hz,1080p 50Hz,1080i 59/60Hz,1080p 59/60Hz,2160p 23/24Hz,2160p 25Hz,2160p 29/30Hz,2160p 50Hz,2160p 59/60Hz,1080p 120Hz,1440p 120Hz|Tells the source which format you want. Default offers all formats the unit accepts.|35,9
@155 98 605 155|Dynamic Range|Auto*,SDR,HDR PQ,HDR HLG|How bright and dark parts are stored in this picture. Auto follows the source.|35
@155 138 605 155|Dynamic Range Correction|r:-64:0:63:1:+|Corrects the colours after a change from SDR to HDR, or back.|35
@155 178 605 155|Gamma Correction|r:.3:1:3.3:.01:|Makes the colours look more natural.|35`])],
['vout','Video Output Setup','SETUP, Video',[
['Format',`@155 58 605 155|Format|GO:fmt|Size and frame rate of the outputs. Choose one and touch Execute. It can take about three minutes. HDMI HD OUT always stays 720p, 60 Hz.|35,8
@155 138 605 155|Color Gamut|Auto*,REC.709,REC.2020|Range of colours. Auto follows the output format.|35
@155 178 605 155|Dynamic Range|${DR}|Standard or high dynamic range on the outputs.|35`],
['HDMI 1',hout(1)],['HDMI 2',hout(2)],
['USB',`@155 57 315 185|Connection|INFO:None|Shows how the computer is connected: None, USB3.2 GEN1, USB3.2 GEN2, or No image (HDCP).|36,18
@585 57 705 55|Dropped Frames|INFO:0|Should stay 0. If it climbs, the connection is too slow: lower Resolution or Frame Rate.|36,18
@0 95 605 155|Connection Reset|EXEC|Connects the computer again. Use it when the picture is garbled.|36,18
@155 137 605 155|Bus|PGM*,PST,AUX / DSK Source|Which picture goes to the computer. In dual mode the first two are called PGM 1 and PGM 2.|36
@155 177 605 155|Resolution|960x540 (GEN1),1280x720 (GEN1),1920x1080 (GEN1),1920x1080 (GEN2)*,2560x1440 (GEN2),3840x2160 (GEN2)|Size of the picture for the computer. The port of the computer must be GEN1 (5 Gbps) or GEN2 (10 Gbps), as named in the line.|36,18
@155 217 605 155|Frame Rate|25.00,29.97,30.00,50.00,59.94*,60.00|Pictures per second. With 3840x2160 the choice is 25.00, 29.97 or 30.00.|36
@155 257 605 155|Dynamic Range Correction|r:-64:0:63:1:+|Corrects the colours after a change from HDR to SDR. This port always sends SDR.|36
@155 297 605 155|Gamma Correction|r:.3:1:3.3:.01:|Makes the colours look more natural.|36
#155 333|Color Correction|Changes the colours for the computer only.
@195 377 275 85|Brightness|r:-128:0:127:1:+|Lighter or darker.|36
@395 377 475 85|Contrast|r:-128:0:127:1:+|More or less difference between light and dark.|36
@595 377 675 85|Saturation|r:-128:0:127:1:+|Stronger or weaker colours.|36
@195 417 275 85|Red|r:-128:0:127:1:+|More or less red.|36
@395 417 475 85|Green|r:-128:0:127:1:+|More or less green.|36
@595 417 675 85|Blue|r:-128:0:127:1:+|More or less blue.|36`],
['Cropping Guide',pos('Cropping Guide 1',0)+'\n'+pos('Cropping Guide 2',1920)]]],
['fmt','Format Select','SETUP, Video, Format, Format',[['',`@0 0 0 0|Output format|1920x1080/29.97p,1920x1080/30p,1920x1080/50p,1920x1080/59.94p,1920x1080/60p,3840x2160/23.98p,3840x2160/24p,3840x2160/25p,3840x2160/29.97p,3840x2160/30p,3840x2160/50p,3840x2160/59.94p*,3840x2160/60p|Touch a format, then Execute.|35,8`]]],
['still','Still Image','SETUP, Video, Still Image',[['',`#0 0|Import from|Where a new image comes from. First touch the place for it, Still Image 1 to 8.
@0 0 0 0|USB Memory|GO:files|Reads an image from a USB flash drive in USB HOST 2: bmp, jpg or png, at most 3840 x 2160, name of at most 12 characters with the ending.|37,15
@0 0 0 0|Preset|GO:preset|Makes a background from 16 patterns and four colours.|37,16
@0 0 0 0|Capture|EXEC!|Takes a still of the program picture. In dual mode, of program 1.|37,16
@0 0 0 0|Internal|GO:intern|Loads the images that are kept in the unit, if you stopped that at power on.|37,17
#0 0|Memory|
@0 0 0 0|Information|INFO:None, Blank|Shows size, protection, colours and whether the image has a see-through part.|37
@0 0 0 0|Delete|EXEC!|Deletes the image in the chosen place.|37,17
@0 0 0 0|Memory Select|${d(J(1,8,i=>'Still Image '+i),'Still Image 1')}|The place that you load to or delete. It has a red border.|37`]]],
['preset','Preset Still Image Select','Still Image, Preset',[['',`@0 0 0 0|Pattern|${d(J(1,16,i=>'Pattern '+i),'Pattern 1')}|Shape of the background. The manual pictures only Pattern 1.|37,16
@0 0 0 0|Color Theme|Gray*,Red,Green,Blue|Colour of the background.|37,16
@0 0 0 0|Generate|EXEC|Makes the image and puts it in the chosen place.|37,16`]]],
['intern','Load from Internal Memory','Still Image, Internal',[['',`@0 0 0 0|All memories|EXEC|Loads all images that are kept in the unit.|37,17
@0 0 0 0|One memory|EXEC|Loads only the image of the place you chose.|37,17`]]],
['files','File Load','Still Image, USB Memory',[['',`@0 0 0 0|File name|INFO:|A list of up to 64 images in the main folder of the USB flash drive. Touch one to load it.|37,15
@0 0 0 0|<< / >>|INFO:|Goes to the page before or after.|37`]]],
['save','File Save','SETUP, System, Save',[['',`@0 0 0 0|Overwrite save|INFO:|Touch a file in the list to replace it with the present settings.|34,26
@0 0 0 0|Save as: file name|INFO:NEWFILE|Touch it to type a name: at most 8 letters, digits or underscores.|34,26
@0 0 0 0|Save as: Execute|EXEC|Saves the settings as a new file. The test picture, protected stills and the state of OUTPUT FADE are not saved.|34,26`]]],
['load','File Load (settings)','SETUP, System, Load',[['',`|File name|INFO:|A list of the settings files (.dat) on the USB flash drive. Touch one to read it. It replaces the present settings.|34,26`]]],
['sys','System Setup','SETUP, System',[
['Network',`@155 59 605 155|DHCP|Client*,Server,Static|Who gives out the network address: the network, this unit, or you by hand. Use Server when a computer is connected straight to the unit.|38,29,31
#205 95|Static Address|Your own address, when DHCP is Static.
@205 139 495 265|IP Address|TXT:192 168 10 10|Address of the unit. The numbers shown are the manual’s example.|38|DHCP=Static
@205 179 495 265|Subnet Mask|TXT:255 255 255 0|Which addresses belong to the same network. The numbers shown are the manual’s example.|38|DHCP=Static
@205 219 495 265|Default Gateway|TXT:192 168 10 1|Address of the router. The numbers shown are the manual’s example.|38|DHCP=Static
#155 255|State|The address that the unit uses now.
@205 299 495 265|IP Address|INFO:. . . .|Shows the address. Not connected here.|38
@205 339 495 265|Subnet Mask|INFO:. . . .|Shows the subnet mask.|38
@205 379 495 265|Default Gateway|INFO:. . . .|Shows the router address.|38
@205 420 525 235|MAC Address|INFO:. . . . . .|Shows the hardware address of the unit.|38`],
['Password',`@155 59 595 155|Password State|INFO:Not set|Not set or Enabled.|38,29
@155 139 595 155|Current Password|TXT:|Type the present password before you change it. Not needed the first time.|38,29
@155 180 595 155|New Password|TXT:|Type a new password of eight characters.|38,29
@0 217 595 155|Set Password|EXEC|Stores the new password. You need it for the WebRCS page and for Telnet.|38,29`],
['LCD LED',`|LCD Brightness Left|r:1:16:16:1:|Brightness of the left screen.|38
|LCD Brightness Right|r:1:16:16:1:|Brightness of the right screen.|38
|LED Dimmer|r:1:16:16:1:|Brightness of lit buttons and lights.|38`,0,'LCD / LED'],
['Version',`|System|INFO:|Shows the version of the software.|38
|Details|INFO:|Shows the version of each processor.|38`],
['Temp. Fan',`#|Temperature (Celsius)|Around 70 °C is right. Above 90 °C a warning appears; hotter still, the unit turns itself off.
|Main FPGA|INFO:|Temperature of the main processor.|38
|Sub FPGA|INFO:|Temperature of the second processor.|38
#|Fan (RPM)|Low is shown at low speed. At high speed you see the number of turns per minute.
|Left|INFO:|Fan on the left side, seen from the front.|38
|Right|INFO:|Fan on the right side, seen from the front.|38`,0,'Temp. / Fan'],
['Test Pattern',`|Pattern|Disabled*,Color Bars,Hatch,Ramp|Shows a test picture. It is off again after each start.|38,34
|Scroll|T:D|Makes the test picture move.|38
|Test Tone|Disabled*,-18dB,-20dB|Plays a test tone at this level. It is off again after each start.|38,34`]]],
['scene','Scene Setup','SCENE EDIT, SETUP',[
['Background',layer(0)],['Layer 1',layer(1)],['Layer 1 Key',lkey],['Layer 2',layer(2)],['Layer 2 Key',lkey],
['-Others',`${guide(40,'Scene Edit screen')}
|Swap Layer 1-2|EXEC|Exchanges the settings of layers 1 and 2.|40
|Scene Undo|EXEC|Puts the scene back as it was when you opened Scene Edit.|40
|Scene Initialize|EXEC|Gives this scene its standard settings.|40`]]],
['dsk','DSK/LOGO Setup','DSK / LOGO EDIT, SETUP',[['DSK',dsk('DSK')],['LOGO',dsk('LOGO')],['-Others',guide(40,'DSK/LOGO Edit screen')]]],
['trans','Transition Setup','a touch on the time and MIX on the multi-view',[['',`@0 0 0 0|Transition|MIX*,WIPE|Mix blends the two pictures. Wipe moves the next one in over the old one. The same as the MIX and WIPE buttons.|41,11
@0 0 0 0|Wipe Preset|Wipe 1*,Wipe 2,Wipe 3,Wipe 4|Which of four wipes is used.|41
@0 0 0 0|SETUP|GO:wipe/Wipe 1|Opens the settings of the four wipes.|41
@0 0 0 0|Time (sec)|r:0:0:2:.1:|How long the change takes. The same as the TIME knob.|41,11
@0 0 0 0|Auto Transition|ON*,OFF|Takes a scene on air by itself, as soon as you choose it as the next one.|41,11`]]],
['wipe','Video Wipe Setup','Transition Setup, SETUP',['Horizontal','Vertical','Horizontal Open','Vertical Open'].map((v,i)=>['Wipe '+(i+1),wipe(i,v)])],
['ain','Audio Input Setup','SETUP above a microphone on the mixer',CH.slice(0,6).map((n,i)=>[n,mic(i+1)])],
['ain2','Audio Input Setup (not mic)','SETUP above LINE, HDMI or USB on the mixer',CH.slice(6).map(n=>[n,stereo(n)])],
['aout','Audio Output Setup','SETUP above an output on the mixer',[['Main Output',out('Main',1,'the MAIN connectors')],['AUX Output',out('AUX',0,'the AUX connectors')],['USB Output',out('USB',1,'the 4K STREAMING port')],['HDMI Output',out('Main',0,'HDMI 4K OUT 1 and 2')],['-Main Bus',bus('Main',44)],['AUX Bus',bus('AUX',45)],['USB Bus',bus('USB',45)]]],
['aoth','Audio Others Setup','SETUP of REVERB or AUTO MIXING on the mixer',[['Reverb',`@155 57 605 155|Switch|T:D|Turns the echo of a room on.|46,22
@155 97 605 155|Type|Room*,Studio 1,Studio 2,Hall 1,Hall 2,Hall 3,Plate|Kind of room.|46
@155 137 655 105|Time (sec)|r:0:1:5:.1:|How long the echo lasts.|46`],
['-Auto Mixing',CH.slice(0,6).map((n,i)=>`#155 ${53+60*i}|${n}|
@285 ${87+60*i} 405 105|Switch|T:D|Lets auto mixing control this microphone.|46,23
@585 ${87+60*i} 655 105|Weight|r:0:50:100:1:|How important this microphone is. A higher number stands out more, 0 gives no sound.|46,23|Switch=Enabled`).join('\n')]]],
['afv','Audio follows video','AFV SETUP on the mixer',Array.from({length:8},(_,i)=>[`Scene 1-${i+1}`,`@155 59 655 105|Switch|T:D|When this scene comes on air, the volumes below are used.|46,25
#155 83|Recall Audio Level|Volumes for this scene.
${rows((c,y)=>`@205 ${y} 585 55|${c} level|r:0:0:127:1:|Volume of ${c} in this scene.|46,25
@0 ${y} 655 105|${c} recall|Disabled*,Enabled|Uses the volume in the left box, or leaves ${c} as it is.|46,25`,119)}
@0 428 604 156|Snapshot|EXEC|Copies the volumes of this moment into the list.|46,25`])],
['vfa','Video follows audio','VFA SETUP on the mixer',[['Common',`@155 58 655 105|Destination|PGM/PGM1*,PST/PGM2,Both|Where the scene changes.|47,24
@155 88 655 105|Duration (sec)|r:1:3:30:1:|How long the unit waits before it listens again, after a change of scene.|47,24
#155 113|Sense (dB)|How loud a sound must be to count.
${rows((c,y)=>`@205 ${y} 655 105|${c}|r:-50:-20:0:1:|A sound on ${c} above this level counts as present. The light beside it then comes on.|47,24`,148)}`],
...Array.from({length:8},(_,i)=>[(i?'':'-')+`Slot ${i+1}`,`@155 59 655 105|Switch|T:D|Uses this rule. With more rules on, the lowest number goes first.|47,24
@155 89 655 105|Recall Scene|${d(J(1,8,b=>J(1,8,s=>b+'-'+s)),'1-1')}|The scene that comes when all conditions below are met.|47,24
#155 114|Condition|What must be heard, and what must not.
${rows((c,y)=>`@205 ${y} 655 105|${c}|Presence*,Absence,Ignore|Presence: louder than its level. Absence: softer than its level. Ignore: does not matter.|47,24`,150)}`]),
['-Priority',`#|Slot Swap|Lower numbers go first. Exchange two rules to change the order.
|Source|${d(J(1,8,i=>'Slot '+i),'Slot 1')}|First rule.|47,24
|Destination|${d(J(1,8,i=>'Slot '+i),'Slot 1')}|Second rule.|47,24
|Execute|EXEC|Exchanges the two rules.|47,24`]]]];
/* ---------- read the text above ---------- */
const val=(s,o)=>{if(s=='T:D'||s=='T:E')return {t:'opt',o:['Disabled','Enabled'],d:s=='T:E'?'Enabled':'Disabled',sw:1};if(/^(EXEC!?)$/.test(s))return {t:'exec',ask:+(s=='EXEC!')};if(s.startsWith('GO:'))return {t:'go',to:s.slice(3)};if(s.startsWith('INFO:'))return {t:'info',v:s.slice(5)};if(s.startsWith('TXT:'))return {t:'txt',v:s.slice(4)};if(s.startsWith('A:'))return {t:'asp',o:s.slice(2).split(',')};
 if(s.startsWith('r:')){const [,a,b,c,e,u]=s.split(':');return {t:'range',min:+a,d:b===''?null:+b,max:+c,step:+e,u:u||''}}const l=s.split(',');return {t:'opt',o:l.map(x=>x.replace('*','')),d:(l.find(x=>x.endsWith('*'))||'').replace('*','')||null}};
const wins=W.map(([id,n,how,tabs])=>({id,n,how,tabs:tabs.map(([t,txt,y,lab])=>{const tab={n:t.replace(/^-/,''),gap:+t.startsWith('-'),y:y||0,lab:lab||t.replace(/^-/,'')||n,items:[],heads:[],words:[]};let sec='';
 for(const l of txt.split('\n')){if(!l.trim())continue;const f=l.split('|'),q=f[0].slice(1).split(' ').map(Number);
  if(f[0][0]=='#'){sec=f[1];tab.heads.push({n:f[1],what:f[2],x:q[0],y:q[1],pic:+(f[0].length>1),at:tab.items.length});continue}if(f[0][0]=='%'){tab.words.push({x:q[0],y:q[1],t:f[1]});continue}
  const pic=f[0][0]=='@';tab.items.push({n:f[1],sec,full:(sec&&!['Input','Output','Others','State','Load / Save Settings to USB Memory','Knob Assign','Memory','Import from','Full','Simple'].includes(sec)?sec+': ':'')+f[1],...val(f[2]),what:f[3],p:String(f[4]).split(',').map(Number),when:f[5]?f[5].split('=').map((x,i)=>i?x.split(','):x):null,at:pic?q:null})}
 return tab})}));
const fmt=(o,v)=>{if(v==null)return '';if(o.t!='range')return String(v);const dp=(String(o.step).split('.')[1]||'').length;if(o.u=='Hz')return v>=1000?(v/1000)+'K':String(v);return v.toFixed(dp)};
/* 'ain/Mic 1/Compressor: Ratio' -> the item */
const find=q=>{const [w,t,...r]=q.split('/'),n=r.join('/'),W=wins.findIndex(x=>x.id==w);if(W<0)throw Error('menu '+q);const T=wins[W].tabs.findIndex(x=>x.n==t||!t&&!x.n);if(T<0)throw Error('menu '+q);const i=n?wins[W].tabs[T].items.findIndex(x=>x.full==n||x.n==n):0;if(i<0)throw Error('menu '+q);return [W,T,i]};
window.VR400MENU={wins,find,fmt,IN7,CH};
}
