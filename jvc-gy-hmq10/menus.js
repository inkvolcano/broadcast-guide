/* JVC GY-HMQ10 menu tree. Used by device.js (reference list) and menu.html (working menu).
   Texts from JVC's instructions LYT2468-001A-M, pages 59 to 64 (PDF page = printed page).
   I(name, page, what it does, 'A|*B' options (* = factory setting, only where the manual names one), {w:note, m:modes, a:'action', id:path name})
   m: v recording, p playback; left out = both. man: not in the menu in Full Auto. t4 and hd: only in the 4K2K or 1920 mode */
const I=(n,p,what,o='',x={})=>({n,p,what,o,...x});
const GN='0dB|3dB|6dB|9dB|12dB|15dB|18dB|AGC|AUTO SLOW-SHUTTER',gn=d=>GN.replace(d,'*'+d),UF='FOCUS ASSIST|TELE MACRO|ZEBRA|NONE';
const GW='Used in the Manual shooting mode. In Full Auto the gain is always AGC or AUTO SLOW-SHUTTER.';
const MENU=[
I('RECORDING MENU',[59,60],'How the camera records. The title on the screen is VIDEO.','',{m:'v',s:[
 I('FOCUS ASSIST',[36,60],'Makes the picture black and white and colours the outlines that are in focus.','OFF|ON'),
 I('FOCUS ASSIST COLOR',[36,60],'Colour of the outlines. MULTICOLOR goes from red to green to blue as the focus gets sharper.','MULTICOLOR|RED|GREEN|BLUE'),
 I('ZEBRA',[37,60],'Shows stripes on bright parts of the picture. 70-80% marks parts that are close to overexposed, OVER100% marks parts that are overexposed.','OFF|70-80%|OVER100%'),
 I('GAMMA',60,'The curve that decides how dark and bright steps are shown. CINEMA gives a gradation like that of a film.','OFF|STANDARD|CINEMA'),
 I('GAMMA LEVEL',60,'From MIN (-5) to MAX (+5), with NORMAL (0) in the middle. Higher gives more steps in black and fewer in bright parts, lower does the opposite.','-5|-4|-3|-2|-1|0|+1|+2|+3|+4|+5',{a:'level',w:'Has its own value for GAMMA at STANDARD and at CINEMA.'}),
 I('COLOR MATRIX',60,'How colours are made. CINEMA VIVID COLOR and CINEMA SUBDUED COLOR look like films with strong or quiet colours.','OFF|STANDARD|CINEMA VIVID COLOR|CINEMA SUBDUED COLOR'),
 I('BACKLIGHT COMP.',[43,60],'Makes a subject brighter that is dark because of light behind it.','OFF|ON'),
 I('PRESET TEMP.',[41,60],'Colour temperature with the WHT.BAL switch at PRST. 3200K suits halogen lamps, 5200K suits sunlight.','3200K|5200K',{man:1,w:'Not in Full Auto, and not with FAW at PRESET.'}),
 I('FAW',[42,61],'Gives one position of the WHT.BAL switch the full auto white balance, which keeps following the light.','NOT SET|A|B|PRESET',{w:'Full Auto always uses FAW. It is less exact than the AWB button.'}),
 I('GAIN L',[38,61],'Gain with the GAIN switch at L.',gn('0dB'),{w:GW}),
 I('GAIN M',[38,61],'Gain with the GAIN switch at M.',gn('9dB'),{w:GW}),
 I('GAIN H',[38,61],'Gain with the GAIN switch at H.',gn('18dB'),{w:GW}),
 I('TOUCH PRIORITY AE/AF',[43,61],'Sets focus and brightness on the place that you tap. A white frame shows that place; tap the frame to cancel it.','OFF|ON',{w:'Zooming cancels the place.'}),
 I('TELE MACRO',[37,61],'Lets you focus from about 60 cm instead of 1 m at full zoom.','OFF|ON',{man:1,w:'In the menu only in the Manual shooting mode. Switch it off when you do not shoot close-ups, or the picture can blur.'}),
 I('OIS',[43,61],'Image stabilizer. Reduces shake of the camera.','OFF|ON'),
 I('SYSTEM SELECT',[33,61],'Size of the picture and pictures per second. 3840X2160 is the 4K2K mode, 1920X1080 the HD mode.','3840X2160/60p|3840X2160/24p|3840X2160/50p|1920X1080/60i|1920X1080/60p|1920X1080/50i|1920X1080/50p',{w:'The camera starts again after each change. 60i/p and 50i/p cannot go on the same card.'}),
 I('REC MODE',[33,62],'Quality in HD. UXP is the best, then XP and SP. EP fits the longest time on a card.','UXP|XP|SP|EP',{w:'Only with SYSTEM SELECT at 1920X1080/60i or 1920X1080/50i.'}),
 I('EDGE BLENDING',[34,62],'The 4K picture is recorded as four pictures. 16 PIXEL lets them overlap, so no seam shows. 0 PIXEL does not.','0 PIXEL|*16 PIXEL',{w:'Works in the 4K2K mode. 16 PIXEL gives a black band around the picture.'}),
 I('ZOOM',[35,62],'10x/OPTICAL keeps the full quality. 20x/DYNAMIC adds digital zoom from 11x to 20x.','10x/OPTICAL|20x/DYNAMIC',{w:'Not in the 4K2K mode.'}),
 I('WIND CUT',[46,62],'Reduces the noise of wind, for each microphone on its own.','',{s:[
  I('INPUT1',62,'Wind cut for the microphone on INPUT1.','OFF|ON'),
  I('INPUT2',62,'Wind cut for the microphone on INPUT2.','OFF|ON'),
  I('MIC',62,'Wind cut for the built-in microphone.','OFF|ON')]}),
 I('GRID',[43,62],'Shows lines that help you keep the camera level.','OFF|ON'),
 I('TIME-LAPSE RECORDING',[44,62],'Takes one picture every 1, 5 or 40 seconds. When recorded at 60i, playback runs 30, 150 or 1200 times as fast.','OFF|1SEC INTERVAL|5SEC INTERVAL|40SEC INTERVAL',{w:'No sound, no zoom and no stabilizer. Goes off when you switch off the camera.'}),
 I('AUDIO REF. LEVEL',[45,62],'Reading of the meter that counts as the reference level.','-20dB|-12dB'),
 I('INTERNAL MIC LEVEL',[45,62],'Level of the built-in microphone. 0 is the standard, +2 the most sensitive.','-2|-1|0|+1|+2'),
 I('AUDIO MONITOR',[46,63],'Sound on the headphones: both channels mixed, or stereo.','MIX|STEREO'),
 I('MIC LEVEL METER',63,'Shows the level of the microphone on the screen.','OFF|ON'),
 I('USER1',[27,63],'Function of the USER1 button.',UF.replace('FOC','*FOC')),
 I('USER2',[27,63],'Function of the USER2 button.',UF.replace('TELE','*TELE')),
 I('USER3',[27,63],'Function of the USER3 button.',UF.replace('ZEB','*ZEB'))]}),
I('PLAYBACK MENU',[59,63],'What you do with recordings. The title on the screen is VIDEO.','',{m:'p',s:[
 I('PROTECT/CANCEL',[55,63],'Keeps files from being deleted, or takes that protection away.','',{a:'protect',w:'Formatting the card also deletes protected files.'}),
 I('PLAYBACK OTHER FILE',[51,63],'Plays HD clips with damaged management information, for example after the power went off during recording.','',{a:'other',w:'Files of the 4K2K mode are not shown.'}),
 I('K2 TECHNOLOGY',63,'Plays small and high sounds that were lost in the recording, so that it sounds closer to the original.','OFF|ON')]}),
I('COMMON',[59,63],'Settings that are the same for recording and playback. Tap the gear in the menu to open it.','',{s:[
 I('CLOCK ADJUST',[26,63],'Sets the date and time, or the local time when you travel.','',{a:'clock'}),
 I('DATE DISPLAY STYLE',63,'Order of year, month and day: year.month.day, month.day.year or day.month.year. The time can be 12h or 24h.','',{a:'style'}),
 I('LANGUAGE',[28,63],'Language of the texts on the screen.','',{a:'lang'}),
 I('MONITOR BRIGHTNESS',64,'Brightness of the LCD monitor. AUTO uses 4 outdoors and 3 indoors. 3 is the standard, 1 saves battery.','AUTO|4|3|2|1'),
 I('OPERATION SOUND',64,'Gives a sound when you operate the camera.','OFF|ON'),
 I('AUTO POWER OFF',[25,64],'Switches the camera off after five minutes without use. On the AC adapter it goes to standby.','OFF|ON'),
 I('TALLY',[27,64],'Lets the tally lamps light while you record.','OFF|ON'),
 I('PRIORITY SETTING',[31,64],'Which one shows the picture when the monitor is open and the viewfinder is pulled out.','LCD MONITOR|VIEWFINDER'),
 I('TOUCH SCREEN ADJUST',[27,64],'Corrects the place where the screen feels your finger.','',{a:'touch'}),
 I('DISPLAY ON TV',64,'Shows the icons and the date and time on the TV too.','OFF|ON',{w:'With HDMI OUTPUT at 480p/576p, or a monitor that takes only that, the monitor always shows the same as the LCD monitor.'}),
 I('HDMI OUTPUT',64,'Signal on the HDMI terminal. Use 480p/576p when AUTO does not give a good picture.','AUTO|480p/576p'),
 I('HDMI ENHANCE SETTING',64,'For a monitor on DVI. OFF is for a normal TV, with colour values from 16 to 235. ON is for a computer monitor, from 0 to 255.','OFF|ON'),
 I('RESET ALL MENU',64,'Puts all settings back to the factory values. The camera starts again after it.','',{a:'reset'}),
 I('UPDATE',64,'Brings the camera to the latest version of its software.','',{a:'info'}),
 I('FORMAT SD CARD',[30,64],'Deletes everything on the card. FILE + MANAGEMENT NO also starts the folder and file numbers at 1 again.','',{a:'format',w:'The files cannot be brought back, also not the protected ones. For 4K, remember which card goes in which slot.'})]})
];
const key=i=>i.id||i.n;
const optText=o=>o.split('|').map(v=>v.startsWith('*')?v.slice(1)+' (factory)':v).join(', ');
function menuTabs(){const row=(i,path)=>({n:path.length>1?path[1]+' '+key(i):key(i),what:i.what,p:i.p,warn:i.w,opts:i.o?optText(i.o):'',go:[...path,key(i)].join('>')});
 return MENU.map(i=>({n:i.n,what:i.what,p:i.p,items:i.s.flatMap(j=>[row(j,[key(i)]),...(j.s||[]).map(k=>row(k,[key(i),key(j)]))])}))}
