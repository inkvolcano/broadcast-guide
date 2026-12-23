/* Menus of the JVC DT-R24L41D and DT-R17L4D, from JVC's instructions LCT2647-002C-H (PDF page = printed page + 2).
   t topic of the page, n name, what, w note, o values, d value in the figures of page 12. The manual pictures four pages, so a setting without d starts empty.
   m only these models, s submenu, a action, fix can't be changed. */
const NEW=['24','17'],OLD=[],BIG=['24'],SMALL=['17'];
const PG={stand:6,wall:7,front:10,rear:8,rear2:9,holder:9,aud:11,info:11,status:11,menu:12,pf:13,bl:13,mk:13,mk2:14,au:14,sy:15,fs:15,ps:15,sz:16,wb:16,rem:16,inf:17,lock:17,dvi:17,all:17,ext:18,extf:19,ser:20,cmd:21,trb:22,self:23,spec:24,dim:25,sig:26,sig2:27,pins:27,clean:5};
const pageOf=t=>{if(!PG[t])throw Error('no page for '+t);return PG[t]},pagesOf=(t,m)=>[...new Set([t].flat().map(pageOf))];
const urlOf=()=>'https://manuals.jvckenwood.com/download/files/LCT2647-002C-H.pdf',offOf=()=>2;
const NAMES={24:'DT-R24L41D',17:'DT-R17L4D'};
const rng=(a,b,s=1)=>{const l=[];for(let i=a;i<=b;i+=s)l.push(i);return l},sg=n=>(n<0?'-':n>0?'+':'')+String(Math.abs(n)).padStart(2,'0');
const STY=['OFF','LINE','HALF','HALF+L','BLK.','BLK.+L'],ASP=['4:3','14:9','13:9','2.35:1','1.85:1','1.66:1'],SAFE=rng(80,100).map(x=>x+'%'),OO=['OFF','ON'],LV=['OFF','NORMAL','HARD'],SG=['SDI-1','SDI-2','DVI','VIDEO-1','VIDEO-2'];
const PINF=m=>['- - -','TALLY SEL','SDI 1','SDI 2','DVI',...(m=='24'?['VIDEO 1','VIDEO 2']:['VIDEO']),'A.MARKER','S.MARKER','FRAME','C.MARKER','MARK.SEL','M.ASPECT','1:1','STATUS','L.METER','TIME CODE','SOURCE ID','COLOR OFF','SCR CHECK','I/P MODE','MUTING','DIMMER'];
const sub=(of,t)=>({n:'sub menu',t,a:'sub',what:`Shows the items of ${of} one by one in a small display, so you can adjust them while you see the whole picture.`}),reset=(of,t)=>({n:'reset',t,a:'reset',what:`Puts every item of ${of} back to its default. The monitor asks first.`});
const styT='OFF hides it. LINE draws the outline. HALF dims the part outside it, and HALF+L adds the outline. BLK. makes that part black, and BLK.+L adds the outline.';
const MENU=[
{n:'MAIN MENU',t:'menu',what:'Press MENU to open it.',s:[
 {n:'PICTURE FUNCTION',t:'pf',what:'Settings for the picture quality.',s:[
  {n:'APERTURE',t:'pf',m:NEW,o:OO,what:'Switches the sharpening on or off. APERTURE LEVEL sets how strong it is.',w:'Kept for each input.'},
  {n:'APERTURE LEVEL',t:'pf',o:rng(1,10).map(x=>String(x).padStart(2,'0')),f:'01',what:'Sets how strong the sharpening is.',w:'Kept for each input.'},
  {n:'CTI',t:'pf',o:LV,f:'OFF',what:'Makes the outlines of the colour signal clearer.'},
  {n:'LTI',t:'pf',o:LV,f:'OFF',what:'Makes the outlines of the brightness signal clearer.'},
  {n:'I/P MODE',t:'pf',o:['NORMAL','CINEMA','FIELD'],f:'NORMAL',what:'Picks the mode that suits the picture.'},
  sub('PICTURE FUNCTION','pf'),reset('PICTURE FUNCTION','pf')]},
 {n:'BACK LIGHT',t:'bl',o:rng(-20,20).map(sg),d:'00',what:'Sets the brightness of the display.'},
 {n:'AUTO ASPECT',t:'bl',o:['ON','OFF'],d:'ON',what:'Follows the 16:9 or 4:3 mark (WSS) in the signal on the VIDEO input.',w:'It does not work in 1:1.'},
 {n:'MANUAL ASPECT',t:'bl',o:['4:3','16:9'],d:'4:3',what:'The picture shape of an SD signal when AUTO ASPECT is OFF, or when the signal has no mark.',w:'It does not work in 1:1.'},
 {n:'SD4:3 SIZE',t:'bl',o:m=>m=='24'?['NORMAL','H FULL','V FULL']:['NORMAL','H FULL'],d:'NORMAL',what:m=>'The size of a 4:3 picture. NORMAL fits the height to the number of pixels. H FULL fills the width of the screen and cuts off the top and bottom.'+(m=='24'?' V FULL fills the height of the screen.':''),w:'It does not work in 1:1. With H FULL the MARKER menu does not show for a 4:3 signal.'},
 {n:'MARKER',nohf:1,t:['mk','mk2'],what:'Settings for the markers. The monitor keeps these for each input.',pages:7,s:[
  {n:'AREA MARKER',t:'mk',o:STY,d:'OFF',what:'Shows which part of the picture stays in another shape. '+styT,w:'The AREA MARKER button shows and hides it. Only for a 16:9 picture.'},
  {n:'MARKER ASPECT',t:'mk',o:ASP,d:'4:3',what:'The shape of the area marker.'},
  {n:'SAFETY MARKER',t:'mk',o:STY,d:'OFF',what:'Shows the safe area. '+styT,w:'The SAFETY MARKER button shows and hides it.'},
  {n:'SAFETY AREA',t:'mk',o:SAFE,d:'80%',what:'The size of the safe area.'},
  {n:'FRAME',t:'mk',o:OO,d:'OFF',what:'Shows a frame around the area of the chosen shape.'},
  {n:'CENTER MARKER',t:'mk',o:OO,d:'OFF',what:'Marks the centre of the picture.'},
  {n:'LINE BRIGHTNESS',t:'mk',o:['HIGH','LOW'],d:'HIGH',what:'The brightness of the marker lines.'},
  {n:'R-AREA MARKER',t:'mk2',o:STY,f:'OFF',what:'The area marker for external control. MARK.SEL on the MAKE/TRIGGER terminal picks this set.'},
  {n:'R-MARKER ASPECT',t:'mk2',o:ASP,f:'4:3',what:'The shape of the area marker for external control.'},
  {n:'R-SAFETY MARKER',t:'mk2',o:STY,f:'OFF',what:'The safety marker for external control.'},
  {n:'R-SAFETY AREA',t:'mk2',o:SAFE,f:'80%',what:'The size of the safe area for external control.'}]},
 {n:'AUDIO SETTING',t:'au',what:'Settings for the sound and the level meter.',s:[
  {n:'BALANCE',t:'au',o:['L5','L4','L3','L2','L1','0','R1','R2','R3','R4','R5'],f:'0',what:'Sets the balance between the left and right speaker.',w:'Changing it also ends muting.'},
  {n:'AUDIO1 ASSIGN.',t:'au',m:BIG,o:SG,f:'SDI-1',what:'Picks the input that plays the sound from AUDIO ASSIGN IN 1.'},
  {n:'AUDIO2 ASSIGN.',t:'au',m:BIG,o:SG,f:'DVI',what:'Picks the input that plays the sound from AUDIO ASSIGN IN 2.'},
  {n:'E.AUDIO GROUP',t:'au',o:['1G','2G','1-2G','3G','1-3G'],f:'1G',what:'Picks which embedded channels you can choose from. Each group (G) has four channels, so 1G is 1 to 4 and 1-3G is all 12.',w:'Kept for each input. Pick the channel itself with the left or right arrow while no menu shows.'},
  {n:'LEVEL METER SETTING',t:'au',what:'Sets how the level meter looks.',s:[
   {n:'LEVEL METER ch',t:'au',o:['OFF','LINE','DIVIDE'],f:'OFF',what:'Shows the level meter and places its channels. LINE puts 1 to 6 on the left and 7 to 12 on the right. DIVIDE puts the odd channels on the left and the even ones on the right.'},
   {n:'BAR TYPE',t:'au',o:['3COLORS','W.100'],f:'3COLORS',what:'3COLORS shows green, yellow and red by level. W.100 is white.',w:'With no sound the meter is white in 3COLORS and grey in W.100.'},
   {n:'REFERENCE LEVEL',t:'au',o:['-20dB','-18dB'],f:'-20dB',what:'The standard level that is marked on the meter.'},
   {n:'OVER LEVEL',t:'au',o:['-10dB','-8dB','-6dB','-4dB','-2dB'],f:'-10dB',what:'From this level up the meter is red.'},
   {n:'BAR BRIGHTNESS',t:'au',o:['LOW','HIGH'],f:'LOW',what:'The brightness of the meter.'},
   {n:'PEAK HOLD',t:'au',o:OO,f:'OFF',what:'Holds the highest level on the meter for a while.'}]}]},
 {n:'SYNC FUNCTION',t:'sy',what:'Settings for a missing signal and for the delay of the picture.',s:[
  {n:'NO SYNC ACTION',t:'sy',o:['OFF','P.SAVE','GRAY B.'],f:'OFF',what:'What the screen does when no signal comes in. P.SAVE switches the backlight off. GRAY B. shows grey and halves the power of the backlight.'},
  {n:'DELAY TIME',t:'sy',o:['30sec.','5min.','15min.'],f:'30sec.',what:'How long the monitor waits before NO SYNC ACTION starts.'},
  {n:'LOW LATENCY',t:'sy',o:OO,f:'ON',what:'Shows the picture with less delay.',w:'If the picture is not steady, set it to OFF.'}]}]},
{n:'SET-UP MENU',t:'menu',what:'Hold the down arrow and press the left arrow to open it.',s:[
 {n:'FUNCTION SETTING',t:'fs',what:'Settings for the small display, the colour system, the tally lamp and the button lamps.',s:[
  {n:'sub menu POSI.',t:'fs',o:['LOWER1','UPPER1','LOWER2','UPPER2'],f:'LOWER1',what:'Where a sub menu shows. LOWER1 and UPPER1 also show an adjustment bar.'},
  {n:'COLOR SYSTEM',t:'fs',o:['AUTO','NTSC','PAL'],f:'AUTO',what:'Picks the colour system of a composite signal. If the picture is unstable with AUTO, pick NTSC or PAL.'},
  {n:'TALLY SELECT',t:'fs',o:['GREEN','RED'],f:'GREEN',what:'Picks the colour of the tally lamp.'},
  {n:'DIMMER',t:'fs',o:['NORMAL','DARK'],f:'NORMAL',what:'The brightness of the button lamps.'},
  {n:'COMPONENT PHASE',t:'fs',o:['ENABLE','DISABLE'],f:'ENABLE',what:'At DISABLE the hue can only be changed for an NTSC signal.'}]},
 {n:'PICTURE SUB ADJ.',t:'ps',what:'Sets the middle position of the four picture knobs.',s:[
  ...[['CONTRAST','CONTRAST'],['BRIGHT','BRIGHT'],['CHROMA','CHROMA'],['PHASE','PHASE']].map(([n,k])=>({n,ic:n[0]+n[1],t:'ps',o:rng(-20,20).map(sg),f:'00',what:`The standard level that the ${k} knob starts from.`,w:n=='PHASE'?'With COMPONENT PHASE at DISABLE it works only for an NTSC signal.':'Kept for each input.'})),
  {n:'NTSC SETUP',t:'ps',o:['00','7.5'],f:'00',what:'The set-up level of the NTSC signal: 0% or 7.5%.'},sub('PICTURE SUB ADJ.','ps'),reset('PICTURE SUB ADJ.','ps')]},
 {n:'SIZE/POSI. ADJ.',t:'sz',what:'Sets the size and position of the picture. The monitor keeps these for each signal format.',s:[
  ...[['H SIZE','Sets the width of the picture.','HS'],['H POSITION','Moves the picture to the left or right.','HP'],['V SIZE','Sets the height of the picture.','VS'],['V POSITION','Moves the picture up or down.','VP']].map(([n,what,ic])=>({n,ic,t:'sz',what,free:50,w:'The range depends on the signal. The manual gives no numbers for it.'})),sub('SIZE/POSI. ADJ.','sz'),reset('SIZE/POSI. ADJ.','sz')]},
 {n:'WHITE BALANCE SET.',t:'wb',what:'Picks the colour temperature, and adjusts red, green and blue.',s:[
  {n:'COLOR TEMP.',t:'wb',o:['9300K','6500K','USER'],f:'9300K',what:'Picks the colour temperature of white.'},
  ...['DRIVE','CUT OFF'].flatMap((k,q)=>['R','G','B'].map((c,i)=>({n:c+' '+k,t:'wb',free:q?228:255,cut:q,what:(q?'Moves the cutoff point of ':'Sets the drive level of ')+['red','green','blue'][i]+'.',w:'From MIN through 000 to MAX in 256 steps. The manual does not give the numbers. Kept for each colour temperature.'}))),
  sub('WHITE BALANCE SET.','wb'),{...reset('WHITE BALANCE SET.','wb'),what:'Puts the drive levels and cutoff points of the chosen colour temperature back to their defaults. The monitor asks first.'}]},
 {n:'REMOTE SETTING',t:['rem','ext'],what:'Settings for external control.',s:[
  {n:'SERIAL TYPE',t:'rem',o:['RS232C','RS485'],f:'RS232C',what:'Picks the connector for serial control.'},{n:'PARALLEL TYPE',t:'rem',o:['MAKE','TRIGGER','SET'],f:'MAKE',what:'MAKE needs a contact that stays closed. TRIGGER needs a short pulse of about one second. SET lets you give the pins their jobs.'},
  ...[1,2,3,4,5].map(i=>({n:'PIN'+i,t:['rem','extf'],o:PINF,f:'- - -',pin:1,what:`The job of pin ${i} of the MAKE/TRIGGER terminal.`,w:'Set PARALLEL TYPE to SET first. Two pins can not have the same job.'})),
  ...[['PIN6','TALLY'],['PIN7','ENABLE'],['PIN8','GND']].map(([n,v])=>({n,t:['rem','ext'],o:[v],d:v,fix:1,what:{TALLY:'Switches the tally lamp. This pin has a fixed job.',ENABLE:'Connect it to pin 8 to make external control work. This pin has a fixed job.',GND:'The ground for the other pins.'}[v]}))]},
 {n:'INFORMATION',t:'inf',what:'Settings for the readings on the screen.',s:[
  {n:'POSITION',t:'inf',o:['UPPER','LOWER'],f:'UPPER',what:'Shows the readings and the level meter at the top or the bottom.'},
  {n:'SOURCE ID',t:'inf',o:['OFF','ON','AUTO'],f:'OFF',what:'Shows the name of the source. At AUTO the name takes the colour of the tally lamp while it is lit.'},
  {n:'CHARACTER SET.',t:'inf',a:'chars',what:'Gives each input a name of up to 10 characters.',w:'Up and down change the character. Right goes to the next one. MENU stores the name.'},
  {n:'STATUS DISPLAY',t:['inf','status'],o:['AUTO','OFF','ON'],f:'AUTO',what:'Shows the signal format and muting for about 3 seconds. At ON the signal format stays on the screen.'},
  {n:'TIME CODE',t:'inf',o:['VITC','LTC','D-VITC'],f:'LTC',what:'Picks the type of time code to show.'},
  {n:'CRC ERROR',t:['inf','info'],o:OO,f:'OFF',what:'Shows errors in the SDI signal. A red square means an error.'},
  {n:'SUB HOUR METER',t:'inf',a:'info',what:'Shows the hours of use. You can set it back to 0.'},{n:'MODEL',t:'inf',a:'model',what:'Shows the model name.'},{n:'VERSION',t:'inf',a:'info',what:'Shows the version of the monitor.'},{n:'HOUR METER',t:'inf',a:'info',what:'Shows the total hours of use. You can not reset it.'}]},
 {n:'CONTROL LOCK',t:'lock',o:['OFF','VOL.LOCK','ALL LOCK'],d:'OFF',what:'Locks the front panel. VOL.LOCK locks the knobs. ALL LOCK locks everything except the power button and the way to this setting.',w:'A locked button shows Control lock on! on the screen.'},
 {n:'DVI INPUT SEL.',t:'dvi',o:['AUTO','COMPO.','RGB','PC'],d:'AUTO',what:'Picks the type of signal on the DVI-D terminal. JVC advises AUTO. Pick another one if the picture is wrong.'},
 {n:'all reset',t:'all',a:'reset',what:'Puts every setting back to its default. The monitor asks first, and then goes off and on again.',w:'The hour meter and the picture knobs do not change.'}]}];
const key=i=>i.id||i.n,val1=(v,m)=>typeof v=='function'?v(m):v,vals=(i,m)=>val1(i.o,m),note=(i,m)=>val1(i.w,m)||undefined,start=(i,m)=>i.d??(OLD.includes(m)?i.f:undefined);
const optT=(i,m)=>{const o=vals(i,m);if(i.free||!o)return '';return o.length>12&&!i.pin?o[0]+' to '+o.at(-1):o.join(', ')};
const shown=(i,m)=>!i.m||i.m.includes(m);
function menuTabs(m){return MENU.map(t=>{const out=[],walk=(l,path)=>{for(const i of l){if(!shown(i,m))continue;out.push({n:i.n,at:path.length>1?path.slice(1).join(' > '):'',what:val1(i.what,m),p:pagesOf(i.t,m),warn:note(i,m),opts:optT(i,m),go:[...path,key(i)].join('>')});if(i.s)walk(i.s,[...path,key(i)])}};walk(t.s,[key(t)]);return {n:t.n,what:t.what,p:pagesOf(t.t,m),items:out}})}
