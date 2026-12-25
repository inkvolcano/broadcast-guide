/* JVC GY-HM100 menu tree. Used by device.js (reference list) and menu.html (working menu).
   Texts from JVC's instructions LYT2089-001D, pages 57 to 69 (PDF page = printed page).
   I(name, page, what it does, 'A|*B' options (* = factory setting), {w:note, s:sub-items, id:path name, m:modes, a:'action'})
   m: v video shooting, s still picture shooting, p video playback, q still picture playback; left out = all four (list on page 58) */
const I=(n,p,what,o='',x={})=>({n,p,what,o,...x});
const lvl=(n,k,a,z,mid='*NORMAL')=>[a,...Array.from({length:n},(_,i)=>''+(n-i)),mid,...Array.from({length:k},(_,i)=>'-'+(i+1)),z].join('|');
const S=(n,p,what,o,x={})=>I(n,p,what,o,{a:'slide',...x});
const JOBS='FOCUS ASSIST|COLOR BAR|TC SETTING|TELE MACRO|Lolux|DELETE|ZEBRA|CLIP CONTINUOUS OFF|NONE';
const USERB=(n,d)=>I(n,[21,65],`What the ${n} button does.`,JOBS.split('|').map(v=>(v==d?'*':'')+v).join('|'));
const GAINS=d=>['0dB','3dB','6dB','9dB','12dB','15dB','18dB','AGC'].map(v=>(v==d?'*':'')+v).join('|');
const PAINT='Only in the Manual shooting mode with the WHT.BAL. switch on A or B. Measuring white with AWB sets it back to 0.';
const WIND=(n,t)=>I(n,63,`Takes away wind noise on ${t}.`,'*OFF|ON',{m:'v'});
const MENU=[
I('CAMERA PROCESS',59,'How the camera makes the picture.','',{m:'vs',help:'CAMERA SETTINGS FOR REC',s:[
 I('FOCUS ASSIST',[31,59],'Makes the picture black and white and colours the outlines that are in focus.','*OFF|ON',{m:'vs',help:'FOR EASY FOCUSING'}),
 I('FOCUS ASSIST COLOR',59,'Colour of the outlines that are in focus.','*RED|GREEN|BLUE',{m:'vs'}),
 I('ZEBRA',[34,59],'Shows stripes on bright parts of the picture. THRESHOLD sets the brightness range, from the factory 70 to 80 %.','*OFF|ON|THRESHOLD',{m:'v'}),
 S('DETAIL LEVEL',[39,59],'Sharpness of the outlines. Higher is sharper, lower is softer. MAX is +10, MIN is -10.',lvl(9,9,'MAX','MIN')+'|OFF',{m:'v'}),
 S('DETAIL V/H BALANCE',[39,59],'Moves the sharpening to the horizontal direction (higher) or the vertical direction (lower). MAX is +5, MIN is -5.',lvl(4,4,'MAX','MIN'),{m:'v'}),
 I('KNEE',59,'Keeps detail in bright areas by compressing them. AUTO finds the starting point by itself. A percentage sets it by hand.','*AUTO|100%|95%|90%|85%',{m:'v'}),
 I('GAMMA',59,'Shape of the tone curve. CINEMA looks like film on a TV screen.','OFF|*STANDARD|CINEMA',{m:'v'}),
 S('GAMMA LEVEL',[39,59],'Higher shows more in dark areas and less in bright areas. Lower does the opposite. STANDARD and CINEMA each have their own value.',lvl(4,4,'MAX','MIN'),{m:'v'}),
 I('COLOR MATRIX',60,'Character of the colours.','OFF|*STANDARD|CINEMA VIVID COLOR|CINEMA SUBDUED COLOR',{m:'v'}),
 S('COLOR GAIN',[39,60],'Strength of the colours. OFF gives a black-and-white picture.',lvl(4,4,'MAX','MIN')+'|OFF',{m:'v'}),
 I('PRESET TEMP.',[35,60],'Colour temperature for the PRST position of the WHT.BAL. switch. 3200K suits halogen lamps, 5600K sunlight.','*3200K|5600K',{m:'vs',w:'Does nothing while FAW is set to PRESET.'}),
 S('WHITE PAINT<R>',[36,60],'Makes the picture more or less red after automatic white balance.',lvl(14,14,'MAX','MIN','*0'),{id:'WHITE PAINT R',m:'v',w:PAINT}),
 S('WHITE PAINT<B>',[36,60],'Makes the picture more or less blue after automatic white balance.',lvl(14,14,'MAX','MIN','*0'),{id:'WHITE PAINT B',m:'v',w:PAINT}),
 I('FAW',[36,60],'Puts full-time automatic white balance on one position of the WHT.BAL. switch.','*NONE|A|B|PRESET',{m:'vs',w:'In Full Auto the camera always uses it.'}),
 I('GAIN L',[37,61],'Gain with the GAIN switch at L. AGC is automatic gain.',GAINS('0dB'),{m:'v'}),
 I('GAIN M',[37,61],'Gain with the GAIN switch at M. AGC is automatic gain.',GAINS('9dB'),{m:'v'}),
 I('GAIN H',[37,61],'Gain with the GAIN switch at H. AGC is automatic gain.',GAINS('18dB'),{m:'v'}),
 I('PHOTOMETRY AREA',[38,61],'The part of the picture that sets the brightness: the whole screen, or one of three frames.','*WHOLE SCREEN|SPOT',{m:'vs',w:'Only in the Manual shooting mode.'}),
 I('COLOR BAR',[39,61],'Shows colour bars instead of the picture.','*OFF|ON',{m:'v',w:'Only in the Manual shooting mode.'}),
 I('TELE MACRO',[33,61],'Lets you film closer when zoomed all the way in: from about 80 cm instead of 1 m.','*OFF|ON',{m:'vs',w:'In Full Auto it works only through a USER button.'})]}),
I('IMAGE QUALITY',[29,67],'Quality of still pictures. FINE looks best, STANDARD fits more pictures on the card. It also counts for stills taken while filming.','*FINE|STANDARD',{m:'s'}),
I('IMAGE SIZE',[29,67],'Size of still pictures. Stills taken while filming are always 1920 x 1080.','*1920x1080|1440x1080|1024x768|640x480',{m:'s'}),
I('GAIN UP',[29,68],'Brightens still pictures of a dark scene by itself.','OFF|*AUTO',{m:'s'}),
I('FILE FORMAT',[26,61],'Type of video file: QuickTime (MOV) or MP4. The format marks on the screen are blue for QuickTime and orange for MP4.','*QuickTime file format|MP4 file format',{m:'v'}),
I('SYSTEM SELECT',[26,61],'Number of lines and frame rate of the camera.','*1080-60/30|720-60/30|1080-50/25|720-50/25|1080-24|720-24',{m:'v',w:'The camera restarts after a change.'}),
I('REC MODE',[26,62],'Line width, frame rate and quality. HQ is fine quality, SP standard quality.','*1920/60i(HQ)|1440/60i(HQ)|1440/60i(SP)|1920/30p(HQ)',{m:'v',w:'The choices follow SYSTEM SELECT. At 1080-24 it is fixed at 1920/24p(HQ). With MP4 the 1440 (HQ) choice is not there.'}),
I('CLIP CONTINUOUS REC',[28,62],'Puts several takes with pauses between them in one file.','*OFF|ON',{m:'v'}),
I('CONNECTION SETTINGS',63,'Outputs to a monitor.','',{s:[
 I('DISPLAY ON TV',63,'Shows the readings and menus on the external monitor too.','*OFF|ON'),
 I('VIDEO OUTPUT',63,'Shape of the monitor.','4:3|*16:9'),
 I('COMPONENT OUTPUT',63,'Resolution of COMPONENT OUT.','*480i|720p|1080i',{w:'Fixed at 576i with SYSTEM SELECT at 50/25.'}),
 I('HDMI OUTPUT',63,'Resolution of the HDMI terminal. AUTO follows the monitor.','*AUTO|480p|480i',{w:'576p and 576i take the place of 480 with SYSTEM SELECT at 50/25.'}),
 I('HDMI COLOR SETTING',63,'Colour format of the HDMI signal.','*AUTO|RGB'),
 I('HDMI ENHANCE SETTING',63,'Colour range of the HDMI signal. ON is for a computer monitor.','*OFF|ON')]}),
I('MEDIA SETTINGS',63,'Work on the SD cards.','',{s:[
 I('FORMAT',[24,63],'Erases a card and prepares it for this camera. You pick the slot, then [Files], or [Files + File Number] to start the numbers again too.','',{a:'text'}),
 I('VIDEO NO. RESET',[24,63],'Starts the numbers of the video files again.','',{a:'text'}),
 I('IMAGE NO. RESET',[24,63],'Starts the numbers of the still pictures again, in a new folder.','',{a:'text'})]}),
I('WIND CUT',[40,63],'Takes away wind noise.','',{m:'v',s:[WIND('INPUT1','the microphone at INPUT1'),WIND('INPUT2','the microphone at INPUT2'),WIND('MIC','the microphone at the MIC terminal and the built-in microphone')]}),
I('AUDIO REF. LEVEL',[40,64],'Reference level of the recorded sound.','*-20dB|-12dB',{m:'v'}),
I('MIC LEVEL SETTING',[40,64],'Input level of the microphone at the MIC terminal.','-2|-1|*0|+1|+2',{m:'v'}),
I('INTERNAL MIC LEVEL',[40,64],'Input level of the built-in microphone.','-2|-1|*0|+1|+2',{m:'v'}),
I('AUDIO MONITOR',[41,64],'Sound in the headphones: both channels mixed, or in stereo.','*MIX|STEREO',{m:'v'}),
I('TC/UB',[41,64],'Time code and user bits.','',{m:'v',s:[
 I('TC PRESET',[42,64],'Sets the time code: hours, minutes, seconds and frames.','',{m:'v',a:'tc'}),
 I('DROP FRAME',[42,64],'DROP keeps the time code equal to real time. NON DROP counts every frame.','*DROP|NON DROP',{m:'v',w:'Only with SYSTEM SELECT at 1080-60/30 or 720-60/30.'}),
 I('TC GENE.',[41,64],'FREE always counts. REC counts only while you record. REGEN carries on from the last time code on the card.','FREE|*REC|REGEN',{m:'v'}),
 I('UB PRESET',[42,64],'Sets the user bits. Each place takes 0 to 9 or A to F.','',{m:'v',a:'text'}),
 I('TC DISPLAY',[41,64],'Shows the time code, the user bits or nothing.','OFF|*TC|UB',{m:'v'})]}),
I('SELF-TIMER',[30,68],'Takes the still picture 2 or 10 seconds after you press SNAPSHOT.','*OFF|2SEC|10SEC',{m:'s'}),
I('SHUTTER MODE',[30,68],'One picture per press, about 2 pictures a second while you hold SNAPSHOT, or three pictures with different brightness.','*RECORD ONE SHOT|CONTINUOUS SHOOTING|BRACKETING',{m:'s'}),
I('DELETE',[51,69],'Deletes files from the card.','',{m:'pq',w:'Files with an OK mark cannot be deleted.',s:[
 I('CURRENT',[51,69],'Deletes the selected file.','',{m:'pq',a:'del'}),I('FILE SELECT',[51,69],'Lets you mark several files and deletes them in one go.','',{m:'pq',a:'pick'}),I('DELETE ALL',[52,69],'Deletes all files that have no OK mark.','',{m:'pq',a:'text'})]}),
I('OK MARK',[50,69],'Protects files so they cannot be deleted by accident.','',{m:'pq',s:[
 I('CURRENT',[50,69],'Adds the mark to the selected file, or takes it off.','',{m:'pq',a:'ok'}),I('FILE SELECT',[50,69],'Lets you add or take off the mark on several files.','',{m:'pq',a:'pick'}),I('MARK ALL',[51,69],'Adds the mark to all files.','',{m:'pq',a:'text'}),I('DELETE ALL',[51,69],'Takes the mark off all files.','',{m:'pq',a:'text'})]}),
I('COPY',[52,69],'Copies files to the other card, all of them or the ones you pick.','',{m:'pq',a:'copy'}),
I('MOVE',[52,53,69],'Moves still pictures to the other card.','',{m:'q',a:'copy'}),
I('DISPLAY SETTINGS',65,'Language, clock and screen.','',{s:[
 I('LANGUAGE',[21,65],'Language of the menus.','日本語|ENGLISH|FRANÇAIS|DEUTSCH|ESPAÑOL|ITALIANO|РУССКИЙ|汉语',{w:'This copy stays in English.'}),
 I('CLOCK ADJUST',[21,65],'Sets the date and time.','',{a:'clock'}),
 I('DATE DISPLAY STYLE',65,'Order of the date, and a 12 or 24 hour clock.','',{a:'text'}),
 I('MONITOR BRIGHT',[22,65],'Brightness of the viewfinder or the monitor, set with a slide bar.','',{a:'text'}),
 I('MONITOR BACKLIGHT',65,'Light behind the monitor. AUTO is bright outdoors and normal indoors.','BRIGHTER|*STANDARD|AUTO'),
 I('MIC LEVEL METER',65,'Shows the sound level.','OFF|*ON'),
 I('HOUR METER',[56,65],'Shows how long the camera has been switched on in total.','',{a:'text'})]}),
I('CAMERA SETTINGS',65,'How the camera works.','',{s:[
 I('LOAD FILE',[55,65],'Loads settings from a file on the card. The camera restarts after it.','',{a:'load'}),
 I('STORE FILE',[54,65],'Stores the settings in one of four files on the card, with a name of up to 10 characters.','',{a:'store',w:'FOCUS ASSIST is not stored.'}),
 USERB('USER1','FOCUS ASSIST'),USERB('USER2','COLOR BAR'),USERB('USER3','NONE'),
 I('SLOT AUTO SWITCHING',[23,65],'Goes on with the other card when one is full, or when playback of a card ends.','OFF|*ON'),
 I('RESET ALL MENU',[56,66],'Puts all settings back to the factory values. Time code, user bits, clock and hour meter stay.','',{a:'reset'}),
 I('AUTO POWER OFF',[20,66],'Switches the camera off when you do not use it for more than 5 minutes.','*OFF|ON'),
 I('OIS',66,'Image stabilizer. Switch it off on a tripod.','OFF|*ON'),
 I('TALLY',[56,66],'Lets the tally lamps light while you record.','OFF|*ON'),
 I('REMOTE',[18,66],'Lets the camera listen to the remote control.','OFF|*ON'),
 I('OPERATION SOUND',[56,66],'Gives a sound when you press a button.','*OFF|ON'),
 I('PRIORITY SETTING',[22,66],'Which screen works when the monitor is open and the viewfinder is pulled out.','*LCD MONITOR|VIEWFINDER|ALWAYS-ON VIEWFINDER')]}),
I('ON-SCREEN DISPLAY',[15,69],'What you see on the screen during playback.','OFF|*DISPLAY ALL|DISPLAY DATE ONLY|DISPLAY DATE 5 SEC',{m:'pq'})
];
const key=i=>i.id||i.n;
/* options as text: long runs of numbers are shortened */
const optText=o=>{const l=o.split('|'),out=[];for(let i=0;i<l.length;){let j=i;const num=v=>/^\*?-?\d+%?$/.test(v)?parseInt(v.replace('*','')):NaN,st=num(l[i+1])-num(l[i]);while(j+1<l.length&&num(l[j+1])-num(l[j])===st&&!l[j+1].startsWith('*')&&!l[j].startsWith('*'))j++;if(j-i>3){out.push(l[i]+' to '+l[j]);i=j+1}else out.push(l[i++])}return out.map(v=>v.startsWith('*')?v.slice(1)+' (factory)':v).join(', ')};
/* tabs for the list in the guide: the main menu has many single lines, so those are put together by mode */
function menuTabs(){const row=(i,path,at)=>({n:key(i),at,what:i.what,p:i.p,warn:i.w,opts:i.o?optText(i.o):'',go:[...path,key(i)].join('>')}),tabs=[],one=(n,what,p,f)=>tabs.push({n,what,p,items:MENU.filter(i=>!i.s&&f(i)).map(i=>row(i,[],''))});
 for(const t of MENU)if(t.s)tabs.push({n:t.n,what:t.what+({pq:' Only while you play recordings.'}[t.m]||''),p:t.p,items:t.s.map(i=>row(i,[key(t)],''))});
 one('Main menu, video','Lines without a second layer, while you film.',58,i=>i.m=='v');one('Main menu, stills','Lines without a second layer, while you take still pictures.',58,i=>i.m=='s');one('Main menu, playback','Lines without a second layer, while you play recordings.',69,i=>/[pq]/.test(i.m));return tabs}
