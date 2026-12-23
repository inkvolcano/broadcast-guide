/* Menus of the JVC DT-V9L3D, from JVC's instructions LCT2529-001A-H (24 pages, PDF page = printed page + 1).
   n name, p printed page, what, w note, o values, d value in the manual's own figures (pages 10 to 15), s submenu, a action, fix can't be changed. */
const URL0='https://manuals.jvckenwood.com/download/files/LCT2529-001A-H_EN.pdf',OFF=1;
const rng=(a,b,s=1)=>{const l=[];for(let i=a;i<=b;i+=s)l.push(i);return l},sg=n=>(n<0?'-':n>0?'+':'')+String(Math.abs(n)).padStart(2,'0'),n3=v=>(v<0?'-':v>0?'+':'')+String(Math.abs(v)).padStart(3,'0');
const STY=['OFF','LINE','HALF','HALF+L','BLK.','BLK.+L'],ASP=['4:3','14:9','13:9','2.35:1','1.85:1','1.66:1'],SAFE=rng(80,100).map(x=>x+'%'),OO=['OFF','ON'];
const PINF=['- - -','TALLY SEL','SDI 1','SDI 2','VIDEO/COMPO.','MARKER','FRAME','C.MARKER','MARK.SEL','ASPECT','STATUS','L.METER','TIME CODE','SOURCE ID','WAVE FORM','COLOR OFF','SCR CHECK','DYNAMIC','FOCUS ASSIST','COLOR RANGE','MUTING'];
const sub=(of,p)=>({n:'sub menu',p,a:'sub',what:`Shows the items of ${of} one by one in a small display, so you can adjust them while you see the whole picture.`}),reset=(of,p)=>({n:'reset',p,a:'reset',what:`Puts every item of ${of} back to its default. The monitor asks first.`});
const styT='OFF hides it. LINE draws the outline. HALF dims the part outside it, and HALF+L adds the outline. BLK. makes that part black, and BLK.+L adds the outline.';
const MENU=[
{n:'MAIN MENU',p:[7,10],pages:10,what:'Press MENU to open it.',s:[
 {n:'PICTURE IMPROVEMENT',p:10,hide:'FA',what:'Settings for the sharpness.',w:'Does not show while FOCUS ASSIST is ON.',s:[
  {n:'APERTURE',p:10,o:['OFF','LOW','HIGH'],d:'OFF',what:'Picks the frequency of the brightness signal that APERTURE LEVEL corrects.',w:'Kept for each input.'},
  {n:'APERTURE LEVEL',p:10,o:rng(1,10).map(x=>String(x).padStart(2,'0')),d:'01',what:'Sets how strong the correction is.',w:'Kept for each input.'},sub('PICTURE IMPROVEMENT',10),reset('PICTURE IMPROVEMENT',10)]},
 {n:'BACK LIGHT',p:10,hide:'DY',o:rng(-20,20).map(sg),d:'00',what:'Sets the brightness of the display.',w:'Does not show and has no effect while the DYNAMIC lamp is on.'},
 {n:'FOCUS ASSIST',p:10,o:OO,d:'OFF',what:'Helps you to focus the picture.',w:'At ON the PICTURE IMPROVEMENT menu does not show and has no effect.'},
 {n:'COLOR RANGE MODE',p:10,o:OO,d:'OFF',what:'Lowers the difference in brightness level that is typical of the LCD panel.',w:'At ON the panel uses its own colour temperature, and WHITE BALANCE SET. has no effect.'},
 {n:'VIDEO/COMPO. SEL.',p:10,o:['VIDEO','COMPO.'],d:'VIDEO',what:'Picks the type of signal on the VIDEO/COMPONENT terminals.',w:'For a component signal, also check COMPO. LEVEL under PICTURE SUB ADJ.'},
 {n:'ASPECT',p:10,o:['4:3','16:9'],d:'4:3',what:'Changes the shape of the picture.',w:'Kept for each input.'},
 {n:'MARKER',p:11,pages:7,what:'Settings for the markers. The MARKER button shows and hides them. The monitor keeps these for each input.',s:[
  {n:'AREA MARKER',p:11,o:STY,d:'OFF',what:'Shows which part of the picture stays in another shape. '+styT,w:'Only for a 16:9 picture.'},
  {n:'MARKER ASPECT',p:11,o:ASP,d:'4:3',what:'The shape of the area marker.'},
  {n:'SAFETY MARKER',p:11,o:STY,d:'OFF',what:'Shows the safe area. '+styT,w:'To see the safe area of the whole 16:9 picture, hide the area marker.'},
  {n:'SAFETY AREA',p:11,o:SAFE,d:'80%',what:'The size of the safe area.'},
  {n:'FRAME',p:11,o:OO,d:'OFF',what:'Shows a frame around the area of the chosen shape.',w:'For NTSC and 480i signals only the upright lines show.'},
  {n:'CENTER MARKER',p:11,o:OO,d:'OFF',what:'Marks the centre of the picture.'},
  {n:'LINE BRIGHTNESS',p:11,o:['HIGH','LOW'],d:'HIGH',what:'The brightness of the marker lines.'},
  {n:'R-AREA MARKER',p:11,o:STY,d:'OFF',what:'The area marker for external control. MARK.SEL on the MAKE/TRIGGER terminal picks this set.'},
  {n:'R-MARKER ASPECT',p:11,o:ASP,d:'4:3',what:'The shape of the area marker for external control.'},
  {n:'R-SAFETY MARKER',p:11,o:STY,d:'OFF',what:'The safety marker for external control.'},
  {n:'R-SAFETY AREA',p:11,o:SAFE,d:'80%',what:'The size of the safe area for external control.'}]},
 {n:'TIME CODE',p:[7,11],o:OO,d:'OFF',what:'Shows the time code of the SDI signal.',w:'Dashes mean that the signal has no time code.'},
 {n:'AUDIO SETTING',p:12,what:'Settings for the level meter of an SDI signal.',s:[
  {n:'BAR POSITION',p:12,o:['VERT.','HORZ.'],d:'VERT.',what:'Shows the bars upright (VERT.) or lying down (HORZ.).'},
  {n:'LEVEL METER ch',p:12,o:['OFF','12CH','8CH'],d:'OFF',what:'Shows the level meter with 12 or 8 channels.'},
  {n:'CH ARRANGE',p:12,o:['LINE','DIVIDE'],d:'LINE',what:'The order of the channels. DIVIDE puts the odd channels on the left and the even ones on the right.'},
  {n:'BAR TYPE',p:12,o:['3COLORS','W.100','W.50'],d:'3COLORS',what:'3COLORS shows green, yellow and red by level. W.100 is white and W.50 a half tone.',w:'With no sound the meter is white in 3COLORS and grey in the other two.'},
  {n:'REFERENCE LEVEL',p:12,o:['-20dB','-18dB'],d:'-20dB',what:'The standard level that is marked on the meter.'},
  {n:'OVER LEVEL',p:12,o:['-10dB','-8dB','-6dB','-4dB','-2dB'],d:'-10dB',what:'From this level up the bar is red in 3COLORS.'},
  {n:'BAR BRIGHTNESS',p:12,o:['LOW','HIGH'],d:'LOW',what:'The brightness of the meter.'}]},
 {n:'WAVE FORM SETTING',p:13,what:'Settings for the waveform monitor. The W.F.M. button shows and hides it.',s:[
  {n:'POSITION',p:13,o:['1','2','3','4'],d:'1',what:'The corner for the waveform: 1 lower right, 2 lower left, 3 upper left, 4 upper right.'},
  {n:'GAIN',p:13,o:rng(-10,10).map(sg),d:'-10',what:'Sets the gain of the waveform.'},
  {n:'OVER LEVEL',id:'WAVE OVER LEVEL',p:13,what:'Settings for the parts that are too bright.',s:[{n:'MARKING',p:13,o:OO,d:'OFF',what:'Makes the waveform red above LEVEL.'},{n:'LEVEL',p:13,o:rng(70,109).map(x=>String(x).padStart(3,'0')),d:'070',what:'The level from which the waveform is red.'}]},
  {n:'AUTO OFF',p:13,o:['ON','OFF'],d:'ON',what:'Closes the waveform by itself after 15 minutes.'}]},
 {n:'SYNC FUNCTION',p:13,what:'Settings for a missing signal.',s:[
  {n:'NO SYNC ACTION',p:13,o:['OFF','P.SAVE','GRAY B.'],d:'OFF',what:'What the screen does when no signal comes in. P.SAVE switches the backlight off. GRAY B. shows grey and halves the power of the backlight.'},
  {n:'DELAY TIME',p:13,o:['30sec.','5min.','15min.'],d:'30sec.',what:'How long the monitor waits before NO SYNC ACTION starts.'}]}]},
{n:'SET-UP MENU',p:[7,14],what:'Hold the down arrow and press the left arrow to open it.',s:[
 {n:'FUNCTION SETTING',p:14,what:'Settings for the small display, the colour system and the tally lamp.',s:[
  {n:'sub menu POSI.',p:14,o:['LOWER1','UPPER1','LOWER2','UPPER2'],d:'LOWER1',what:'Where a sub menu shows. LOWER1 and UPPER1 also show an adjustment bar.'},
  {n:'COLOR SYSTEM',p:14,o:['AUTO','NTSC','PAL'],d:'AUTO',what:'Picks the colour system of a composite signal. If the picture is unstable with AUTO, pick NTSC or PAL.'},
  {n:'TALLY SELECT',p:14,o:['GREEN','RED'],d:'GREEN',what:'Picks the colour of the tally lamp.'},
  {n:'FORMAT INDICATOR',p:14,o:OO,d:'OFF',what:'At ON the tally lamp shows the type of signal: green for HD, red for 480 and 576 lines, orange for composite.',w:'At ON the tally function of the MAKE/TRIGGER terminal does not work.'}]},
 {n:'PICTURE SUB ADJ.',p:14,hide:'DY',what:'Sets the middle position of the four picture knobs, and the level of the analogue signals.',w:'Does not show while the DYNAMIC lamp is on.',s:[
  ...['CONTRAST','BRIGHT','CHROMA','PHASE'].map(n=>({n,ic:n.slice(0,2),p:14,o:rng(-20,20).map(sg),d:'00',what:`The standard level that the ${n} knob starts from.`,w:'Kept for each input.'})),
  {n:'NTSC SETUP',p:14,o:['00','7.5'],d:'00',what:'The set-up level of the NTSC signal: 0% or 7.5%.'},{n:'COMPO. LEVEL',p:14,o:['SMPTE','B75','B00'],d:'SMPTE',what:'The level of a 480i or 576i component signal. B75 and B00 suit Betacam with 7.5% and 0% set-up, and SMPTE suits M2.'},
  sub('PICTURE SUB ADJ.',14),reset('PICTURE SUB ADJ.',14)]},
 {n:'H. POSITION',p:14,o:rng(-3,3).map(n3),d:'000',what:'Moves the picture to the left or right.',w:'Kept for each input.'},
 {n:'WHITE BALANCE SET.',p:14,hide:'CR',what:'Picks the colour temperature, and adjusts red, green and blue.',w:'Does not show while COLOR RANGE MODE is ON.',s:[
  {n:'COLOR TEMP.',p:14,o:['9300K','6500K','USER'],d:'6500K',what:'Picks the colour temperature of white.'},
  ...['R','G','B'].map((c,i)=>({n:c+' DRIVE',p:14,free:1,what:`Sets the drive level of ${['red','green','blue'][i]}.`,w:'From MIN through 000 to MAX in 256 steps. Kept for each colour temperature.'})),
  sub('WHITE BALANCE SET.',14),{...reset('WHITE BALANCE SET.',14),what:'Puts the drive levels of the chosen colour temperature back to their defaults. The monitor asks first.'}]},
 {n:'REMOTE SETTING',p:[15,16],what:'Settings for external control.',s:[
  {n:'TYPE SEL.',p:15,o:['MAKE','TRIGGER','SET'],d:'MAKE',what:'MAKE needs a contact that stays closed. TRIGGER needs a short pulse of about one second. SET lets you give the pins their jobs.'},
  ...[1,2,3,4,5].map(i=>({n:'PIN'+i,p:[15,16],o:PINF,d:'- - -',pin:1,what:`The job of pin ${i} of the MAKE/TRIGGER terminal.`,w:'Set TYPE SEL. to SET first. Two pins can not have the same job.'})),
  ...[['PIN6','TALLY'],['PIN7','ENABLE'],['PIN8','GND']].map(([n,v])=>({n,p:[15,16],o:[v],d:v,fix:1,what:{TALLY:'Switches the tally lamp. This pin has a fixed job.',ENABLE:'Connect it to pin 8 to make external control work. This pin has a fixed job.',GND:'The ground for the other pins.'}[v]}))]},
 {n:'INFORMATION',p:15,what:'Settings for the readings on the screen.',s:[
  {n:'SOURCE ID',p:[7,15],o:OO,d:'OFF',what:'Shows the name of the source.'},{n:'CHARACTER SET.',p:15,a:'chars',what:'Gives each input a name of up to 10 characters.',w:'Up and down change the character. Right goes to the next one. MENU stores the name.'},
  {n:'STATUS DISPLAY',p:[7,15],o:['AUTO','OFF','ON'],d:'AUTO',what:'Shows the signal format and muting for about 3 seconds. At ON the signal format stays on the screen.'},
  {n:'CRC ERROR',p:[7,15],o:['ON','OFF'],d:'ON',what:'Shows errors in an HD SDI signal. A red square means an error.'},
  {n:'SUB HOUR METER',p:15,a:'reset',one:1,fig:'00001H',what:'Shows the hours of use. The right arrow sets it back to 0, after a question.'},{n:'MODEL',p:15,a:'info',fig:'DT-V9L3D',what:'Shows the model name.'},{n:'VERSION',p:15,a:'info',fig:'A',what:'Shows the version of the monitor.'},{n:'HOUR METER',p:15,a:'info',fig:'00001H',what:'Shows the total hours of use. You can not reset it.'}]},
 {n:'CONTROL LOCK',p:15,o:OO,d:'OFF',what:'Locks the buttons on the front. The power button and the way to this setting still work, and so does external control.',w:'A locked button shows Control lock on! on the screen.'},
 {n:'all reset',p:15,a:'reset',what:'Puts every setting back to its default. The monitor asks first, and then goes to standby. On mains power it comes back on by itself, on DC power it does not.',w:'The hour meter and the picture knobs do not change.'}]},
{n:'Without a menu',p:7,what:'The page that opens with the left or right arrow while no menu shows and an SDI input is chosen.',s:[
 {n:'E.AUDIO OUT1/SP',p:7,a:'aud0',o:null,what:'The embedded channel that you hear from the speaker, the earphone jack and MONITOR OUT 1. Left and right change it.',w:'From one channel to pairs and groups, up to all 12. Kept for SDI 1 and SDI 2.'},
 {n:'E.AUDIO OUT2',p:7,a:'aud1',o:null,what:'The embedded channel on MONITOR OUT 2. Left and right change it.',w:'From one channel to pairs and groups, up to all 12. Kept for SDI 1 and SDI 2.'}]}];
const key=i=>i.id||i.n,optT=i=>{if(i.free||!i.o)return '';return i.o.length>12&&!i.pin?i.o[0]+' to '+i.o.at(-1):i.o.join(', ')};
function menuTabs(){return MENU.map(t=>{const out=[],walk=(l,path)=>{for(const i of l){out.push({n:i.n,at:path.length>1?path.slice(1).join(' > ').replace('WAVE OVER','OVER'):'',what:i.what,p:[i.p].flat(),warn:i.w,opts:optT(i),go:[...path,key(i)].join('>')});if(i.s)walk(i.s,[...path,key(i)])}};walk(t.s,[key(t)]);return {n:t.n,what:t.what,p:[t.p].flat(),items:out}})}
