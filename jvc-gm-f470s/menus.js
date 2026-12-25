/* Menus of the JVC GM-F520S, GM-F470S and GM-F420S, from JVC's instructions LCT2505-002A-H (PDF page = printed page).
   n name, what, w note, o values, num [lowest, highest], p pages, d value in the manual's own picture or a value the manual names. The manual has no list of factory settings, so the rest starts empty. */
const IDS=['470','520','420'],NAMES={470:'GM-F470S',520:'GM-F520S',420:'GM-F420S'};
const PG={safety:2,care:3,install:4,parts:5,conn:6,terms:7,signals:8,signals2:9,daily:10,status:11,menu:12,main:13,main2:14,setup:15,setup2:16,lock:17,motion:18,motionset:19,ext:20,serial:21,make:22,lan:23,lan2:24,lan3:25,trouble:26,diag:27,spec:28,dim:29,dim2:30};
const pagesOf=t=>[...new Set([t].flat().map(x=>{if(!PG[x])throw Error('no page '+x);return PG[x]}))],URLM='https://manuals.jvckenwood.com/download/files/LCT2505-002A-H.pdf';
const V20=[-20,20],R=(t,what,all)=>({n:'reset',t,ask:all||1,what});
const DAYS=['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'];
const MENU=[
{n:'MAIN MENU',t:['menu','main'],what:'Press MENU to open it. It closes by itself about 30 seconds after the last press.',s:[
 {n:'PICTURE SETTING',t:'main',what:'How the picture looks.',s:[
  {n:'PICTURE MODE',t:['main','status'],o:['DYNAMIC','NORMAL','USER'],d:'NORMAL',what:'A ready-made look. DYNAMIC suits documents in a presentation, NORMAL shows the original picture and USER is for your own settings.',w:'Kept for each input. It cannot change while the Multi Display or the Dual Display is on.'},
  {n:'CONTRAST',t:'main',num:V20,d:1,what:'The contrast of the picture.',w:'Kept for each picture mode.'},
  {n:'BRIGHT',t:'main',num:V20,d:15,what:'The brightness of the picture.',w:'Kept for each picture mode.'},
  {n:'CHROMA',t:'main',num:V20,d:2,what:'The strength of the colours.',w:'Not available for RGB and black and white signals.'},
  {n:'PHASE',t:'main',num:V20,d:1,what:'The hue of the colours.',w:'Not available for RGB, PAL, SECAM and black and white signals.'},
  {n:'SHARPNESS',t:'main',num:V20,d:2,what:'The outlines in the picture.',w:'Kept for each picture mode.'},
  {n:'BACK LIGHT',t:'main',num:V20,d:4,what:'The brightness of the light behind the panel.',w:'Kept for each picture mode.'},
  {n:'COLOR TEMP.',t:'main',o:['HIGH','MID','LOW','USER'],d:'HIGH',what:'The colour temperature of white. Set the details in COLOR TEMP. of the set-up menu.'},
  {n:'CTI/LTI',t:'main',o:['OFF','1','2'],d:'1',what:'Makes the picture of the VIDEO input clearer. 1 is clear and 2 is clearer.'},
  R('main','Puts PICTURE SETTING back, but not the picture mode.')]},
 {n:'SIZE SETTING',t:'main',what:'The size, place and shape of the picture.',s:[
  {n:'AUTO ADJUST',t:'main',run:'The monitor adjusts the analogue RGB picture by itself',what:'Adjusts the picture of an analogue RGB signal by itself. Use it when the picture is not in the right place.',w:'It may not work well with a picture that has a dark area around it.'},
  {n:'H SIZE',t:'main',num:0,what:'The width of the picture.',w:'The range changes by itself. A high size can limit the position.'},
  {n:'H POSITION',t:'main',num:0,what:'Moves the picture sideways.',w:'The range changes by itself.'},
  {n:'V SIZE',t:'main',num:0,what:'The height of the picture.',w:'The range changes by itself.'},
  {n:'V POSITION',t:'main',num:0,what:'Moves the picture up or down.',w:'The range changes by itself.'},
  {n:'DOT CLOCK',t:'main',num:0,what:'Takes away stripes or flicker with an analogue RGB signal from a computer. Use it with CLOCK PHASE.',w:'The range changes by itself. With DVI the monitor sets it by itself.'},
  {n:'CLOCK PHASE',t:'main',num:[-40,40],what:'Takes away stripes or flicker with an analogue RGB signal from a computer. Use it with DOT CLOCK.',w:'With DVI the monitor sets it by itself.'},
  {n:'ASPECT',t:['main','daily'],o:['REGULAR','FULL','ZOOM','PANORAMIC','REAL DOT'],d:'REGULAR',what:'The shape of the picture. REGULAR is 4:3. FULL makes a 4:3 picture wider. ZOOM makes it wider and higher by the same amount. PANORAMIC makes it wider so that it still looks natural. REAL DOT shows it in the middle without zoom.',w:'Fixed to FULL with the Multi Display. REAL DOT is not available for UXGA.'},
  R('main','Puts all items in SIZE SETTING back.')]},
 {n:'SIGNAL SETTING',t:'main',what:'Tells the monitor what kind of signal comes in.',s:[
  {n:'DVI MODE',t:'main',o:['AUTO','VIDEO','PC'],d:'AUTO',what:'The kind of signal on DVI-D. AUTO finds it by itself.',w:'Normally AUTO. Pick VIDEO or PC when the picture is not right.'},
  {n:'STD/WIDE',t:'main',o:['STD','WIDE'],what:'Pick STD for a VGA60 or XGA60 signal on RGB IN, and WIDE for a WVGA60 or WXGA60 signal.',w:'It does nothing for other signals.'},
  {n:'WIDE XGA',t:'main',o:['1366','1280'],what:'The format of an analogue Wide XGA signal. Pick 1366 for 1366 x 768 or 1360 x 768.'},
  {n:'SXGA/SXGA+',t:'main',o:['SXGA','SXGA+'],what:'Pick SXGA for an SXGA60 signal on RGB IN, and SXGA+ for an SXGA+60 signal.',w:'It does nothing for other signals.'},
  {n:'I/P MODE',t:'main',o:['MODE1','MODE2','MODE3'],what:'Pick the mode that suits the picture.'},
  R('main','Puts all items in SIGNAL SETTING back.')]},
 {n:'AUDIO SETTING',t:'main',what:'Which sound goes to which speakers.',s:[
  {n:'SPEAKER SELECT',t:['main','terms'],o:['INT.','EXT.'],what:'INT. uses the speakers in the monitor. EXT. uses speakers on EXT. SPEAKER OUT.'},
  {n:'AUDIO ASSIGN',t:'main',what:'Which sound input goes with each picture input.',s:['VIDEO','RGB','DVI'].map(n=>({n,t:'main',o:['AUDIO1','AUDIO2','OFF'],what:`The sound that goes with the ${n} input. OFF gives no sound.`}))},
  {n:'MUTING',t:['main','daily'],o:['ON','OFF'],what:'Switches the sound off and on. The muting button on the remote control does the same.'},
  R('main','Puts all items in AUDIO SETTING back.')]},
 {n:'FUNCTION SETTING',t:'main2',what:'Colour system, a wall of monitors, two inputs at once and the light sensor.',s:[
  {n:'COLOR SYSTEM',t:'main2',o:['AUTO','NTSC','PAL','SECAM','PAL M','PAL N'],what:'The colour system of the signal.',w:'Pick one yourself when the colours are wrong with AUTO.'},
  {n:'MULTI DISPLAY',t:'main2',what:'One picture on several monitors.',w:'Not together with the Dual Display.',s:[
   {n:'MULTI SIZE',t:'main2',o:['OFF','2*2','3*3','4*4','5*5','1*2','1*3','1*4','1*5','2*1','3*1','4*1','5*1'],what:'The number of monitors, across and then down.'},
   {n:'MULTI POSI.',t:'main2',num:[1,25],plain:1,what:'The place of this monitor in the wall. Count from the top left, row by row.'},
   {n:'SEAMLESS',t:'main2',o:['ON','OFF'],what:'Hides the edges of the picture, so that the whole picture runs on behind the frames.'},
   R('main2','Puts MULTI DISPLAY back.')]},
  {n:'DUAL DISPLAY',t:['main2','status'],what:'Two inputs at the same time.',w:'The sound comes from the main window. Signals in 480/60i or 576/50i cannot go in the sub window.',s:[
   {n:'MODE',t:'main2',o:['OFF','PIP','PBP'],what:'PIP puts a small picture in the large one. PBP puts them side by side.'},
   {n:'MAIN WINDOW',t:'main2',o:['VIDEO','RGB','DVI'],what:'The input for the main window.'},
   {n:'SUB. WINDOW',t:'main2',o:['VIDEO','RGB'],what:'The input for the small window.',w:'It must differ from the main window.'},
   {n:'SIZE',t:'main2',o:['SMALL-2','SMALL-1','LARGE-1','LARGE-2'],what:'The size of the small window, with PIP only.'},
   {n:'H POSITION',t:'main2',num:V20,what:'Moves the small window sideways, with PIP only.'},
   {n:'V POSITION',t:'main2',num:V20,what:'Moves the small window up or down, with PIP only.'},
   {n:'SPLIT LINE',t:'main2',num:[1,5],plain:1,what:'The place of the border between the two windows, with PBP only.'},
   R('main2','Puts DUAL DISPLAY back.')]},
  {n:'ECO SENSOR',t:'main2',o:['ON','OFF'],what:'Adjusts the brightness of the screen to the light in the room.'},
  R('main2','Puts the items in FUNCTION SETTING back.')]},
 {n:'MOTION SENSOR',t:['motion','motionset'],what:'What the monitor does when the supplied motion sensor sees someone move.',w:'While the sensor controls a function, the buttons and the remote control cannot change it.',s:[
  {n:'AUTO POWER',t:'motionset',o:['ON','OFF'],d:'OFF',what:'Switches the monitor on when someone moves, and off again when nobody does for a while.'},
  {n:'VOLUME',t:'motionset',o:['ON','OFF'],d:'ON',what:'Changes the volume when someone moves.'},
  {n:'VALUE',id:'VALUE (VOLUME)',t:'motionset',num:[0,30],d:20,what:'The volume for VOLUME above.'},
  {n:'INPUT SELECT',t:'motionset',o:['ON','OFF'],d:'OFF',what:'Changes the input when someone moves.'},
  {n:'INPUT',t:'motionset',o:['VIDEO','RGB','DVI'],d:'DVI',what:'The input for INPUT SELECT above.'},
  {n:'SWAP DISPLAY',t:'motionset',o:['ON','OFF'],d:'OFF',what:'Swaps the main and the sub window of the Dual Display when someone moves.'},
  {n:'BACK LIGHT',t:'motionset',o:['ON','OFF'],d:'ON',what:'Changes the brightness of the back light when someone moves.'},
  {n:'VALUE',id:'VALUE (BACK LIGHT)',t:'motionset',num:V20,d:10,what:'The brightness for BACK LIGHT above.'},
  {n:'SUSTAIN TIME',t:'motionset',num:[0,60],unit:'min.',plain:1,d:40,what:'How long the change stays after the last movement.',w:'With 0 min. and AUTO POWER at ON the monitor switches on and off all the time. Unplug the sensor and set AUTO POWER to OFF.'},
  R('motionset','Puts the items in MOTION SENSOR back.')]},
 {n:'LANGUAGE',t:'main2',o:['ENGLISH','DEUTSCH','FRANÇAIS','ESPAÑOL','ITALIANO','РУССКИЙ'],d:'ENGLISH',what:'The language of the menus and the messages.'}]},
{n:'SET-UP MENU',t:['menu','setup'],what:'Press SET-UP MENU on the monitor or SET-UP on the remote control. It closes by itself about 30 seconds after the last press.',s:[
 {n:'COLOR TEMP.',t:'setup',what:'Adjusts white for the colour temperature that is picked in PICTURE SETTING.',s:[
  {n:'COLOR TEMP.',t:'setup',info:1,what:'Shows the colour temperature that you adjust. Pick it in PICTURE SETTING of the main menu first.'},
  ...[['R','red'],['G','green'],['B','blue']].map(([c,k])=>({n:c+' DRIVE',t:'setup',num:0,mm:1,what:`The drive level of ${k}, in 256 steps.`})),
  ...[['R','red'],['G','green'],['B','blue']].map(([c,k])=>({n:c+' CUT OFF',t:'setup',num:0,mm:1,what:`The cut-off point of ${k}, in 256 steps.`})),
  R('setup','Puts all items in COLOR TEMP. back.')]},
 {n:'SYNC FUNCTION',t:'setup',what:'What the screen does without a signal.',w:'With the Dual Display it looks at the main window only.',s:[
  {n:'NO SYNC ACTION',t:'setup',o:['OFF','GRAY BACK','POWER SAVE','RED','GREEN','BLUE'],what:'What the screen shows without a signal: nothing special, a grey, red, green or blue screen, or power save.'},
  {n:'DELAY TIME',t:'setup',o:['30sec.','5min.','15min.'],what:'How long the monitor waits after the signal stops.'},
  R('setup','Puts all items in SYNC FUNCTION back.')]},
 {n:'REMOTE SYSTEM',t:['setup','ext'],what:'Control from other equipment.',s:[
  {n:'ID',t:['setup','status'],num:[1,25],plain:1,d:1,what:'The number of this monitor, so that you can control one of several monitors.'},
  {n:'REMOTE IN SEL.',t:['setup','ext'],o:['D-sub9','RJ-45','LAN'],what:'The connector for control: D-sub9 is RS-232C, RJ-45 is RS-485 and LAN is the network.'},
  {n:'CNT. RJ45 OUT',t:['setup','ext'],o:['RS485','IR OUT'],what:'What RS-485 OUT sends: control data, or the signals of a remote control for another device.'},
  {n:'CNT. RJ45 IN',t:['setup','ext','make'],o:['RS485','MAKE','TRIG.','SET'],what:'How RS-485 IN works: control data, contacts that stay closed (MAKE) or contacts that close for about 1 second (TRIG.). SET lets you pick the functions of the pins.'},
  ...[1,2,3,4,5].map(i=>({n:'PORT F'+i,t:['setup','make'],o:['---','VIDEO','RGB','DVI','POWER','ASPECT','MUTING','PIP','PBP'],what:`What pin ${i} of RS-485 IN does with MAKE or TRIG.`,w:'Set CNT. RJ45 IN to SET first. Two pins cannot have the same function.'})),
  R('setup','Puts all items in REMOTE SYSTEM back.')]},
 {n:'INFORMATION',t:'setup',what:'The status display and the hours of use.',s:[
  {n:'STATUS DISPLAY',t:['setup','status'],o:['AUTO','OFF'],what:'AUTO shows the input and the signal when you switch the monitor on, change the input or change the signal.'},
  {n:'SUB HOUR METER',t:'setup',ask:1,what:'The hours of use. Press ▶ to set this one back to zero.'},
  {n:'reset',t:'setup',ask:1,what:'Puts STATUS DISPLAY and SUB HOUR METER back.'},
  {n:'MODEL',t:'setup',info:1,what:'The name of the monitor, for service.'},{n:'VERSION',t:'setup',info:1,what:'The version of the monitor, for service.'},
  {n:'HOUR METER',t:'setup',info:1,what:'The total hours of use, for service. It cannot go back to zero.'}]},
 {n:'SECURITY LOCK',t:['setup','lock'],what:'Asks for a password when the monitor is switched on.',s:[
  {n:'SECURITY LOCK',t:['setup','lock'],o:['ON','OFF'],d:'OFF',pass:'lock',what:'Switches the lock on or off. Press ▶ and enter the password. It is 0000 from the factory.',w:'Do not forget the password. Only a dealer can help then.'},
  {n:'PASS ID SETTING',t:['setup','lock'],pass:'new',what:'Changes the password of four numbers. Enter the current one, then the new one twice.',w:'PASS ID NG! shows when the two new ones differ.'}]},
 {n:'SCHEDULER',t:['setup2','lock'],what:'The clock and the timer.',s:[
  {n:'PRESENT TIME',t:['setup2','lock'],scr:'time',what:'The day and the time. Press ▶ to open it.',w:'Set the clock before you use the timer.'},
  {n:'PROGRAM SET',t:['setup2','lock'],scr:'prog',what:'Switches the monitor on and off at a set time, for each day of the week. Press ▶ to open it.'},
  R('setup2','Puts SCHEDULER back.')]},
 {n:'NETWORK SETTING',t:['setup2','lan'],what:'The address of the monitor in your network. Ask the person who runs the network for the numbers.',s:[
  {n:'MAC ADDRESS',t:'setup2',info:1,what:'Shows the fixed hardware address of the network connector.'},
  ...['IP ADDRESS','SUBNET MASK','DEFAULT GATEWAY','DNS SERVER'].map(n=>({n,t:['setup2','lan'],info:1,what:'A network number. Press ▶, enter it with ▲▼ or the number buttons and press ▶ for the next field.'})),
  R('setup2','Puts all items in NETWORK SETTING back.')]},
 {n:'CONTROL LOCK',t:'setup2',o:['OFF','ON'],what:'Locks the buttons on the monitor.',w:'The remote control, outside control and the SET-UP MENU button still work.'},
 {n:'REFRESH',t:'setup2',what:'Against a still picture that stays in the panel.',s:[
  {n:'PIXEL SHIFT',t:'setup2',o:['OFF','ON'],what:'Moves the picture from time to time.'},{n:'COLOR REVERSE',t:'setup2',o:['OFF','ON'],what:'Reverses the colours of the picture.'},R('setup2','Puts all items in REFRESH back.')]},
 {n:'POWER ON DELAY',t:'setup2',num:[0,25],plain:1,what:'How long the monitor waits before it switches on. 25 is about 5 seconds.',w:'Give several monitors different values, so that they do not all draw power at once.'},
 {n:'SYNC TERM.',t:'setup2',o:['HIGH','LOW'],d:'HIGH',what:'The resistance for the sync signal on RGB IN. Normally HIGH.',w:'Pick LOW when a long cable makes the picture flicker or blur.'},
 {n:'COOLING MODE',t:['setup2','install'],o:['LOW','HIGH'],what:'The speed of the fans in the monitor. Pick HIGH when the monitor stands upright.',w:'Fan A stops with LOW. Fan B always runs while the power is on.'},
 {n:'reset',t:'setup2',ask:2,what:'Puts everything in the set-up menu back.'},
 {n:'all reset',t:'setup2',ask:3,what:'Puts the main menu and the set-up menu back, except LANGUAGE, HOUR METER, SECURITY LOCK and PASS ID SETTING.'}]}];
const sg=(n,i)=>i&&i.plain?String(n).padStart(i.n=='SUSTAIN TIME'?1:2,'0')+(i.unit||''):(n<0?'-':n>0?'+':'')+String(Math.abs(n)).padStart(2,'0');
const optT=i=>i.num?`${i.n=='VALUE'&&!i.num[0]?'00':sg(i.num[0],i)} to ${sg(i.num[1],i)}`:i.mm?'MIN, 000, MAX':i.o?i.o.join(', '):'';
const menuOf=()=>{const f=l=>l.map(i=>({...i,id:i.id||i.n,p:pagesOf(i.t),s:i.s&&f(i.s)}));return f(MENU)};
function menuTabs(){return menuOf().map(t=>{const out=[],walk=(l,path)=>{for(const i of l){out.push({n:i.id,at:path.length>1?path.slice(1).join(' > '):'',what:i.what,p:i.p,warn:i.w,opts:optT(i),go:[...path,i.id].join('>')});if(i.s)walk(i.s,[...path,i.id])}};walk(t.s,[t.id]);return {n:t.n,what:t.what,p:t.p,items:out}})}
