/* Menus of the JVC DT-V17L3D, from JVC's instructions LCT2457-001A (24 pages, PDF page = printed page).
   n name, p page, what, w note, o values, d value in the manual's own figures (pages 10 to 15), s submenu, a action, fix can't be changed. */
const URL0='https://manuals.jvckenwood.com/download/files/LCT2457-001A-EN.pdf',OFF=0;
const rng=(a,b,s=1)=>{const l=[];for(let i=a;i<=b;i+=s)l.push(i);return l},sg=n=>(n<0?'-':n>0?'+':'')+String(Math.abs(n)).padStart(2,'0'),n3=v=>(v<0?'-':v>0?'+':'')+String(Math.abs(v)).padStart(3,'0');
const STY=['OFF','LINE','HALF','HALF+L','BLK.','BLK.+L'],ASP=['4:3','14:9','13:9','2.35:1','1.85:1','1.66:1'],SAFE=rng(80,100).map(x=>x+'%'),OO=['OFF','ON'],LV=['OFF','NORMAL','HARD'];
const PINF=['- - -','TALLY SEL','SDI 1','SDI 2','DVI','COMPONENT','VIDEO','A.MARKER','S.MARKER','FRAME','C.MARKER','MARK.SEL','ASPECT','1:1','STATUS','L.METER','TIME CODE','SOURCE ID','WAVE FORM','COLOR OFF','SCR CHECK','I/P MODE','MUTING'];
const sub=(of,p)=>({n:'sub menu',p,a:'sub',what:`Shows the items of ${of} one by one in a small display, so you can adjust them while you see the whole picture.`}),reset=(of,p)=>({n:'reset',p,a:'reset',what:`Puts every item of ${of} back to its default. The monitor asks first.`});
const styT='OFF hides it. LINE draws the outline. HALF dims the part outside it, and HALF+L adds the outline. BLK. makes that part black, and BLK.+L adds the outline.';
const MENU=[
{n:'MAIN MENU',p:[7,10],what:'Press MENU to open it.',s:[
 {n:'PICTURE FUNCTION',p:10,what:'Settings for the picture quality.',s:[
  {n:'APERTURE FREQ.',p:10,o:['OFF','LOW','HIGH'],d:'OFF',what:'Picks the frequency of the brightness signal that APERTURE LEVEL corrects.',w:'Kept for each input.'},
  {n:'APERTURE LEVEL',p:10,o:rng(1,10).map(x=>String(x).padStart(2,'0')),d:'01',what:'Sets how strong the correction is.',w:'Kept for each input.'},
  {n:'CTI',p:10,o:LV,d:'OFF',what:'Makes the outlines of the colour signal clearer.'},
  {n:'LTI',p:10,o:LV,d:'OFF',what:'Makes the outlines of the brightness signal clearer.'},
  {n:'I/P MODE',p:10,o:['NORMAL','CINEMA','FIELD'],d:'NORMAL',what:'Picks the mode that suits the picture.'},
  sub('PICTURE FUNCTION',10),reset('PICTURE FUNCTION',10)]},
 {n:'BACK LIGHT',p:10,o:rng(-20,20).map(sg),d:'00',what:'Sets the brightness of the display.'},
 {n:'DVI INPUT SEL.',p:10,o:['AUTO','MODE1','MODE2','MODE3'],d:'AUTO',what:'AUTO recognises the signal on the DVI-D terminal by itself. JVC advises AUTO. Pick another mode if the picture is wrong.'},
 {n:'MARKER',hide:'ONE',p:11,pages:7,what:'Settings for the markers. The monitor keeps these for each input.',w:'Does not show in 1:1.',s:[
  {n:'AREA MARKER',p:11,o:STY,d:'OFF',what:'Shows which part of the picture stays in another shape. '+styT,w:'The AREA MARKER button shows and hides it. Only for a 16:9 picture.'},
  {n:'MARKER ASPECT',p:11,o:ASP,d:'4:3',what:'The shape of the area marker.'},
  {n:'SAFETY MARKER',p:11,o:STY,d:'OFF',what:'Shows the safe area. '+styT,w:'The SAFETY MARKER button shows and hides it. To see the safe area of the whole 16:9 picture, hide the area marker.'},
  {n:'SAFETY AREA',p:11,o:SAFE,d:'80%',what:'The size of the safe area.'},
  {n:'FRAME',p:11,o:OO,d:'OFF',what:'Shows a frame around the area of the chosen shape.'},
  {n:'CENTER MARKER',p:11,o:OO,d:'OFF',what:'Marks the centre of the picture.'},
  {n:'LINE BRIGHTNESS',p:11,o:['HIGH','LOW'],d:'HIGH',what:'The brightness of the marker lines.'},
  {n:'R-AREA MARKER',p:[11,17],o:STY,d:'OFF',what:'The area marker for external control. MARK.SEL on the MAKE/TRIGGER terminal picks this set.'},
  {n:'R-MARKER ASPECT',p:[11,17],o:ASP,d:'4:3',what:'The shape of the area marker for external control.'},
  {n:'R-SAFETY MARKER',p:[11,17],o:STY,d:'OFF',what:'The safety marker for external control.'},
  {n:'R-SAFETY AREA',p:[11,17],o:SAFE,d:'80%',what:'The size of the safe area for external control.'}]},
 {n:'AUDIO SETTING',p:12,what:'Settings for the sound and the level meter.',s:[
  {n:'BALANCE',p:12,o:['L5','L4','L3','L2','L1','0','R1','R2','R3','R4','R5'],d:'0',what:'Sets the balance between the left and right speaker.',w:'Changing it also ends muting.'},
  {n:'E.AUDIO GROUP',p:12,o:['1G','2G','1-2G','3G','1-3G'],d:'1G',what:'Picks which embedded channels you can choose from. Each group (G) has four channels, so 1G is 1 to 4 and 1-3G is all 12.',w:'Kept for each input. Pick the channel itself with the left or right arrow while no menu shows.'},
  {n:'LEVEL METER SETTING',p:12,what:'Sets how the level meter looks. The monitor keeps these for each input.',s:[
   {n:'LEVEL METER ch',p:12,o:['OFF','LINE','DIVIDE'],d:'OFF',what:'Shows the level meter and places its channels. LINE puts 1 to 6 on the left and 7 to 12 on the right. DIVIDE puts the odd channels on the left and the even ones on the right.'},
   {n:'BAR TYPE',p:12,o:['3COLORS','W.100'],d:'3COLORS',what:'3COLORS shows green, yellow and red by level. W.100 is white.',w:'With no sound the meter is white in 3COLORS and grey in W.100.'},
   {n:'REFERENCE LEVEL',p:12,o:['-20dB','-18dB'],d:'-20dB',what:'The standard level that is marked on the meter.'},
   {n:'OVER LEVEL',p:12,o:['-10dB','-8dB','-6dB','-4dB','-2dB'],d:'-10dB',what:'From this level up the bar is red in 3COLORS.'},
   {n:'BAR BRIGHTNESS',p:12,o:['LOW','HIGH'],d:'LOW',what:'The brightness of the meter.'}]}]},
 {n:'WAVE FORM SETTING',p:13,what:'Settings for the waveform monitor. The WAVE FORM button shows and hides it.',s:[
  {n:'POSITION',p:13,o:['1','2','3','4'],d:'1',what:'The corner for the waveform: 1 lower right, 2 lower left, 3 upper left, 4 upper right.'},
  {n:'FILTER',p:13,o:['FLAT','LOWPASS'],d:'FLAT',what:'LOWPASS puts a low-pass filter on the waveform. FLAT uses no filter.'},
  {n:'GAIN',p:13,o:rng(-10,10).map(sg),d:'-10',what:'Sets the gain of the waveform.'},
  {n:'OVER LEVEL',id:'WAVE OVER LEVEL',p:13,what:'Settings for the parts that are too bright.',s:[{n:'MARKING',p:13,o:OO,d:'OFF',what:'Makes the waveform red above LEVEL.'},{n:'LEVEL',p:13,o:rng(70,109).map(x=>String(x).padStart(3,'0')),d:'070',what:'The level from which the waveform is red.'}]},
  {n:'AUTO OFF',p:13,o:['ON','OFF'],d:'ON',what:'Closes the waveform by itself after 15 minutes.'}]},
 {n:'SYNC FUNCTION',p:13,what:'Settings for a missing signal and for the delay of the picture.',s:[
  {n:'NO SYNC ACTION',p:13,o:['OFF','P.SAVE','GRAY B.'],d:'OFF',what:'What the screen does when no signal comes in. P.SAVE switches the backlight off. GRAY B. shows grey and halves the power of the backlight.'},
  {n:'DELAY TIME',p:13,o:['30sec.','5min.','15min.'],d:'30sec.',what:'How long the monitor waits before NO SYNC ACTION starts.'},
  {n:'LOW LATENCY',p:13,o:['ON','OFF'],d:'ON',what:'Shows the picture with less delay.',w:'If the picture is not steady, set it to OFF.'}]}]},
{n:'SET-UP MENU',p:[7,14],what:'Hold the down arrow and press the left arrow to open it.',s:[
 {n:'FUNCTION SETTING',p:14,what:'Settings for the small display, the colour system, the tally lamp and the picture size.',s:[
  {n:'sub menu POSI.',p:14,o:['LOWER1','UPPER1','LOWER2','UPPER2'],d:'LOWER1',what:'Where a sub menu shows. LOWER1 and UPPER1 also show an adjustment bar.'},
  {n:'COLOR SYSTEM',p:14,o:['AUTO','NTSC','PAL'],d:'AUTO',what:'Picks the colour system of a composite signal. If the picture is unstable with AUTO, pick NTSC or PAL.'},
  {n:'TALLY SELECT',p:14,o:['GREEN','RED'],d:'GREEN',what:'Picks the colour of the tally lamp.'},
  {n:'SD4:3 LARGE',p:14,o:OO,d:'OFF',what:'The size of a 4:3 picture. ON fills the height of the screen. OFF fits the height to the number of pixels.'}]},
 {n:'PICTURE SUB ADJ.',p:14,what:'Sets the middle position of the four picture knobs, and the level of the analogue signals.',s:[
  ...['CONTRAST','BRIGHT','CHROMA','PHASE'].map(n=>({n,ic:n.slice(0,2),p:14,o:rng(-20,20).map(sg),d:'00',what:`The standard level that the ${n} knob starts from.`,w:'Kept for each input.'})),
  {n:'NTSC SETUP',p:14,o:['00','7.5'],d:'00',what:'The set-up level of the NTSC signal: 0% or 7.5%.'},{n:'COMPO.LEVEL',p:14,o:['SMPTE','B75','B00'],d:'SMPTE',what:'The level of a 480i or 576i component signal. B75 and B00 suit Betacam with 7.5% and 0% set-up, and SMPTE suits M2.'},
  sub('PICTURE SUB ADJ.',14),reset('PICTURE SUB ADJ.',14)]},
 {n:'SIZE/POSI. ADJ.',p:14,what:'Sets the size and position of the picture. The monitor keeps these for each signal format.',s:[
  ...[['H SIZE','Sets the width of the picture.','HS'],['H POSITION','Moves the picture to the left or right.','HP'],['V SIZE','Sets the height of the picture.','VS'],['V POSITION','Moves the picture up or down.','VP']].map(([n,what,ic])=>({n,ic,p:14,what,free:1,w:'The range depends on the signal. The manual gives no numbers for it.'})),sub('SIZE/POSI. ADJ.',14),reset('SIZE/POSI. ADJ.',14)]},
 {n:'WHITE BALANCE SET.',p:14,what:'Picks the colour temperature, and adjusts red, green and blue.',s:[
  {n:'COLOR TEMP.',p:14,o:['9300K','6500K','USER'],d:'6500K',what:'Picks the colour temperature of white.'},
  ...['DRIVE','CUT OFF'].flatMap((k,q)=>['R','G','B'].map((c,i)=>({n:c+' '+k,p:14,free:1,what:(q?'Moves the cutoff point of ':'Sets the drive level of ')+['red','green','blue'][i]+'.',w:'From MIN through 000 to MAX in 256 steps. Kept for each colour temperature.'}))),
  sub('WHITE BALANCE SET.',14),{...reset('WHITE BALANCE SET.',14),what:'Puts the drive levels and cutoff points of the chosen colour temperature back to their defaults. The monitor asks first.'}]},
 {n:'REMOTE SETTING',p:[15,16],what:'Settings for external control.',s:[
  {n:'SERIAL TYPE',p:[15,16],o:['RS232C','RS485'],d:'RS232C',what:'Picks the connector for serial control.',w:'In a chain, the monitor with the computer uses the connector the computer is on. The other monitors use RS485.'},
  {n:'PARALLEL TYPE',p:[15,16],o:['MAKE','TRIGGER','SET'],d:'MAKE',what:'MAKE needs a contact that stays closed. TRIGGER needs a short pulse of about one second. SET lets you give the pins their jobs.'},
  ...[1,2,3,4,5].map(i=>({n:'PIN'+i,p:[15,17],o:PINF,d:'- - -',pin:1,what:`The job of pin ${i} of the MAKE/TRIGGER terminal.`,w:'Set PARALLEL TYPE to SET first. Two pins can not have the same job.'})),
  ...[['PIN6','TALLY'],['PIN7','ENABLE'],['PIN8','GND']].map(([n,v])=>({n,p:[15,17],o:[v],d:v,fix:1,what:{TALLY:'Switches the tally lamp. This pin has a fixed job.',ENABLE:'Connect it to pin 8 to make external control work. This pin has a fixed job.',GND:'The ground for the other pins.'}[v]}))]},
 {n:'INFORMATION',p:15,what:'Settings for the readings on the screen.',s:[
  {n:'POSITION',p:[7,15],o:['UPPER','LOWER'],d:'UPPER',what:'Shows the readings and the level meter at the top or the bottom.'},
  {n:'SOURCE ID',p:[7,15],o:OO,d:'OFF',what:'Shows the name of the source.'},{n:'CHARACTER SET.',p:15,a:'chars',what:'Gives each input a name of up to 10 characters.',w:'Up and down change the character. Right goes to the next one. MENU stores the name.'},
  {n:'STATUS DISPLAY',p:[7,15],o:['AUTO','OFF','ON'],d:'AUTO',what:'Shows the signal format and muting for about 3 seconds. At ON the signal format stays on the screen.'},
  {n:'CRC ERROR',p:[7,15],o:['ON','OFF'],d:'ON',what:'Shows errors in an HD SDI signal. A red square means an error.'},
  {n:'SUB HOUR METER',p:15,a:'reset',one:1,fig:'00001H',what:'Shows the hours of use. The right arrow sets it back to 0, after a question.'},{n:'MODEL',p:15,a:'info',fig:'DT-V17L3D',what:'Shows the model name.'},{n:'VERSION',p:15,a:'info',fig:'A',what:'Shows the version of the monitor.'},{n:'HOUR METER',p:15,a:'info',fig:'00001H',what:'Shows the total hours of use. You can not reset it.'}]},
 {n:'CONTROL LOCK',p:15,o:OO,d:'OFF',what:'Locks the buttons on the front. The power button and the way to this setting still work, and so does external control.',w:'A locked button shows Control lock on! on the screen.'},
 {n:'all reset',p:15,a:'reset',what:'Puts every setting back to its default. The monitor asks first, and then goes to standby. On mains power it comes back on by itself, on DC power it does not.',w:'The hour meter and the picture knobs do not change.'}]}];
const key=i=>i.id||i.n,optT=i=>{if(i.free||!i.o)return '';return i.o.length>12&&!i.pin?i.o[0]+' to '+i.o.at(-1):i.o.join(', ')};
function menuTabs(){return MENU.map(t=>{const out=[],walk=(l,path)=>{for(const i of l){out.push({n:i.n,at:path.length>1?path.slice(1).join(' > ').replace('WAVE OVER','OVER'):'',what:i.what,p:[i.p].flat(),warn:i.w,opts:optT(i),go:[...path,key(i)].join('>')});if(i.s)walk(i.s,[...path,key(i)])}};walk(t.s,[key(t)]);return {n:t.n,what:t.what,p:[t.p].flat(),items:out}})}
