/* Panasonic AK-HVF70: every menu and setting, from pages 10 to 12 of the operating instructions (VQT4S56-1).
   Field: n name on the screen, o choices or r [lowest, highest], d factory value, w what it does (own words), s indented, show only shown, c text of the choices, k search words, p page, gap empty line above. */
(()=>{
const o=(n,l,d,w,x)=>({n,o:l.split('|'),d,w,...x}),r=(n,a,b,d,w,x)=>({n,r:[a,b],d,w,...x}),OO='OFF|ON',S={s:1},AREA='95%|93%|90%|88%|80%|USER',FN='SCAN|WFM|MARKER|PIXEL TO PIXEL|FOCUS-IN-RED|CROSS HATCH|MONO|UNDEF';
window.HVF70_FN=FN.split('|');
window.HVF70_MENUS=[
{id:'MARKER',p:11,w:'Frame lines, safe areas, the centre mark and the grid over the picture.',f:[
 o('MARKER',OO,'OFF','Shows or hides the markers in the viewfinder.',{k:'frame lines guides'}),
 o('ZONE','OFF|4:3|13:9|14:9|CNSCO2.39|CNSCO2.35|2:1|VISTA|'+AREA,'4:3','Which marker you see: the shape of another picture format, or a safe area as a part of the picture. VISTA is 1.85:1. USER is an area from 80 to 100 %; its factory value is 85 %.',{...S,k:'aspect ratio safe area title safe action safe letterbox cinemascope'}),
 o('4:3','OFF|'+AREA,'OFF','Marker for a 4:3 picture: an area as a part of it. USER is from 80 to 100 %; its factory value is 85 %.',{...S,k:'safe area'}),
 o('BACK','NORMAL|HALF|BLACK','NORMAL','Brightness of the picture outside the marker of ZONE: unchanged, half, or black.',{...S,k:'shade mask dim outside'}),
 o('CENTER',OO,'OFF','Mark in the centre of the picture.',{...S,k:'centre cross middle'}),
 o('CROSS HATCH','HIGH|LOW|OFF','OFF','A grid over the picture, bright (HIGH) or dim (LOW).',{k:'grid lines level horizon'}),
 o('SIZE','60|30','60','Size of the grid: 60 dots and 60 lines, or 30 dots and 30 lines.',{...S,k:'grid size'})]},
{id:'FUNCTION',p:11,w:'The jobs of the buttons F1, F2 and F3.',f:[
 o('FUNCTION1',FN,'MONO','The job of button F1.',{k:'assign user button'}),o('FUNCTION2',FN,'PIXEL TO PIXEL','The job of button F2.',{k:'assign user button'}),o('FUNCTION3',FN,'FOCUS-IN-RED','The job of button F3.',{k:'assign user button'}),
 o('FUNCTION DISPLAY','OFF|ON1|ON2','ON1','What the screen shows when you press F1, F2 or F3. OFF: nothing. ON1: the first press does the job and shows it. ON2: the job is done and shown at the second press.',{gap:1})]},
{id:'VIDEO CONFIG',p:12,w:'Gamma, colour temperature, sharpness, black and white, and underscan.',f:[
 o('GAMMA SELECT','STANDARD|FILM','STANDARD','The brightness curve. With FILM the mark FILM is at the top left of the screen.',{k:'cine gamma log curve'}),
 o('FILM GAMMA','VARICAM|OTHER','VARICAM','Which film curve to use. VARICAM is for a camera with the FILM_REC gamma, OTHER for a camera with another gamma.',{...S,k:'film rec'}),
 o('COLOR TEMP.','USER|D93|D65|D56','D65','Colour of white: D93 is like 9,300 K, D65 like 6,500 K and D56 like 5,600 K. USER has the steps 0 to 63, from about 3,000 K to 9,300 K.',{k:'white balance kelvin warm cool'}),
 o('SHARPNESS MODE','HIGH|LOW','HIGH','Width of the sharpened edges: HIGH is narrow, LOW is wide.',{k:'peaking detail'}),
 r('SHARPNESS H',0,30,0,'Sharpness from left to right. It is added to the PEAKING knob.',{k:'peaking detail horizontal'}),
 r('SHARPNESS V',0,30,0,'Sharpness from top to bottom. It is added to the PEAKING knob.',{k:'peaking detail vertical'}),
 o('MONO',OO,'OFF','Black and white picture.',{k:'monochrome black and white grey'}),
 o('SCAN','NORMAL|UNDER','NORMAL','UNDER switches the picture to underscan.',{k:'underscan overscan edges'})]},
{id:'SYSTEM CONFIG',p:12,w:'The tally lamp on the rear and the waveform.',f:[
 o('UP TALLY LAMP','HIGH|LOW|OFF','LOW','Brightness of the large tally lamp on the rear: bright, dim or off.',{k:'tally brightness on air light number'}),
 o('WFM',OO,'OFF','Shows the waveform of the brightness (luminance) signal that comes into the viewfinder.',{k:'waveform scope exposure luma'}),
 o('WFM POSITION','LB|RB|RT|LT','RB','Corner for the waveform: left bottom, right bottom, right top or left top.',{k:'waveform place corner'})]},
{id:'HOURS METER',p:12,w:'How long the viewfinder and its backlight have been on.',f:[
 {n:'OPERATION',show:1,d:'□□□□□□h',w:'Hours that the viewfinder has been on. It counts to 262,800 hours, about 30 years, and then shows OVER.',k:'operating time'},
 {n:'LCD',show:1,d:'□□□□□□h',w:'Hours that the backlight has been on. It counts to 262,800 hours and then shows OVER.',k:'backlight life time'}]}];
window.HVF70_PATH=(m,n)=>{const i=HVF70_MENUS.findIndex(x=>x.id==m);return `m|${i}|${Math.max(0,HVF70_MENUS[i].f.findIndex(x=>x.n==n))}`};
})();
