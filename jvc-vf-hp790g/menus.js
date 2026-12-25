/* Menus of the JVC VF-HP790G and VF-HP840U, from JVC's instructions LST1110-001C (PDF page = printed + 4) and LST0662-001B (PDF page = printed).
   n name, what, w note, o choices, p pages, d factory setting, m only this model. {790:…,840:…} where the two differ. */
const IDS=['790','840'],NAMES={790:'VF-HP790G',840:'VF-HP840U'},FILE={790:'LST1110-001C',840:'LST0662-001B'},urlOf=m=>`https://manuals.jvckenwood.com/download/files/${FILE[m]}.pdf`,offOf=m=>m=='790'?4:0;
const PG={use:[2,6],front:[3,7],rear:[4,8],mount:[5,9],hood:[6,10],quality:[6,10],setm:[7,11],screens:[8,12],marker:[9,13],shoot:[10,14],peak:[11,14],video:[11,15],others:[12,15],camera:[12,16],pins:[13,16],dip:[4,17],trouble:[14,17],spec:[14,18],dim:[15,19]};
const pagesOf=(t,m)=>[...new Set([t].flat().map(x=>{if(!PG[x])throw Error('no page '+x);return PG[x][m=='790'?0:1]}))];
const ON=['OFF','ON'],P5=(a)=>Array.from({length:(100-a)/5+1},(_,i)=>a+i*5+'%'),SDI={790:'Only for the picture of SDI INPUT. For the picture of the camera, use the menu of the camera.'},Z='Only while ZEBRA is on.',Z2='Only while ZEBRA is 2PATTERNS.';
const MENU=[
{n:'MARKER SETTING',t:'marker',what:'Lines on the picture that help you frame.',w:{790:'Only for the picture of SDI INPUT. With INPUT SOURCE on VF, all items show ---- and you set the markers in the menu of the camera.'},s:[
 {n:'ASPECT TYPE',t:'marker',o:['VIDEO','CINEMA'],d:'VIDEO',what:'Picks shapes for television or for cinema.',w:'With a 4:3 signal, CINEMA is not available.'},
 {n:'RATIO',sub:1,t:'marker',o:['16:9','4:3','14:9','16:9+4:3','2.35:1','1.66:1','1.75:1','1.85:1'],d:'16:9',what:'The shape of the marker. The first four go with VIDEO, the last four with CINEMA. CINEMA starts at 2.35:1.',w:'16:9+4:3 needs an HD picture from the camera.'},
 {n:'POSITION',sub:1,t:'marker',o:['CENTER','C.HEADRM'],d:'CENTER',what:'Puts the marker in the middle or at the top of the picture.',w:'C.HEADRM only works with 2.35:1 and 1.85:1.'},
 {n:'ASPECT MARKER',t:'marker',o:ON,d:'ON',what:'Shows the area outside the shape of RATIO.'},
 {n:'TYPE',sub:1,t:'marker',o:['LINE','HALFTONE','LINE+HALF'],d:'LINE',what:'How the area shows: with lines, at half brightness, or both.'},
 {n:'SAFETY ZONE',t:'marker',o:ON,d:'ON',what:'Shows the safe area inside the shape.'},
 {n:'SIZE',sub:1,t:'marker',o:['95%','93%','90%','88%','80%'],d:'95%',what:'The size of the safe area.'},
 {n:'CENTER MARK',t:'marker',o:ON,d:'ON',what:'Shows a mark in the middle of the picture.',w:{840:'The manual does not mark the factory setting of this item. ON comes from its picture of the menu.'}}]},
{n:'SHOOTING ASSIST',t:'shoot',what:'Help with focus and exposure.',s:[
 {n:'FOCUS ASSIST',t:['shoot','front'],o:['RED','GREEN','BLUE'],d:'BLUE',what:'The colour that marks the sharp parts of the picture when you press FOCUS ASSIST.',w:SDI},
 {n:'LEVEL',sub:1,t:'shoot',o:['LOW','MIDDLE','HIGH'],d:'MIDDLE',what:'How strongly the sharp parts are marked.'},
 {n:'ZEBRA',t:'shoot',o:['OFF','1PATTERN','2PATTERNS'],d:'OFF',what:'Shows a zebra pattern on the brightness between TOP and BOTTOM.',w:{790:SDI[790],840:'The list in the manual says OVER where its text explains OFF. This guide follows the text.'}},
 {n:'TOP1',sub:1,t:'shoot',o:[...P5(5),'OVER'],d:'80%',what:'The highest brightness of zebra 1. OVER means no upper limit.',w:Z},
 {n:'BOTTOM1',sub:1,t:'shoot',o:P5(0),d:'70%',what:'The lowest brightness of zebra 1.',w:Z},
 {n:'TOP2',sub:1,t:'shoot',o:[...P5(5),'OVER'],d:'OVER',what:'The highest brightness of zebra 2. OVER means no upper limit.',w:Z2},
 {n:'BOTTOM2',sub:1,t:'shoot',o:P5(0),d:'80%',what:'The lowest brightness of zebra 2.',w:Z2},
 {n:'PEAKING FREQ.',t:['peak','quality'],o:['LOW','MIDDLE','HIGH'],d:'MIDDLE',what:'The range of detail that the PEAKING dial makes stronger.',w:{790:'Not while focus assist is on.'}}]},
{n:'VIDEO FORMAT',t:'video',what:{790:'The input and the format of its signal.',840:'The format of the signals on VF CABLE and RETURN.'},s:[
 {n:'INPUT SOURCE',m:'790',t:['video','rear'],o:['VF','SDI'],d:'VF',what:'Shows the camera (VF) or SDI INPUT (SDI).'},
 {n:'SDI RETURN',m:'790',t:['video','rear'],o:ON,d:'OFF',what:'ON uses the signal of SDI INPUT as the return picture. OFF uses the return picture from the camera.',w:'Only while INPUT SOURCE is VF.'},
 {n:'INPUT SIGNAL',t:'video',o:{790:['AUTO','MANUAL'],840:['COMPONENT','RGB','AUTO']},d:'AUTO',what:{790:'AUTO finds the video format by itself. With MANUAL you set FRAME RATE and FORMAT.',840:'The kind of signal on VF CABLE. AUTO finds it by itself. Pick another setting if the picture is not right.'},w:{790:'Use AUTO when a return picture comes in.',840:'With RGB, FORMAT stays on 480I or 576I.'}},
 {n:'FRAME RATE',sub:{790:1},t:'video',o:['60','50'],d:'60',what:'60 or 50 Hz.',w:{790:'Only while INPUT SIGNAL is MANUAL.'}},
 {n:'FORMAT',sub:{790:1},t:'video',o:['1080I','720P','480I','576I'],d:{790:'1080I',840:'720P'},what:'The format of the signal. 480I goes with 60 Hz and 576I with 50 Hz.',w:{790:'Only while INPUT SIGNAL is MANUAL. 480I and 576I only work with SDI. With the camera on SD (DV), pick 1080I. With 720P, the return picture from the camera does not show.'}},
 {n:'ASPECT[SD]',t:'video',o:['4:3','16:9'],d:'4:3',what:'The shape of an SD picture. 16:9 is for a squeezed picture.',w:{790:'Only for an SD signal on SDI INPUT.'}},
 {n:'RET VIDEO',m:'840',t:['video','rear'],o:['SD','720P','1080I'],d:'SD',what:'The signal on RETURN. SD is for composite video, and shows in black and white. 720P and 1080I are for the Y signal of HD component video.'}]},
{n:'OTHERS',t:'others',what:'The camera name, black and white, and the reset.',s:[
 {n:'CAMERA NAME',t:'others',o:ON,d:'ON',what:'Shows the camera name on the screen.',w:'The name does not show while a menu is open.'},
 {n:'NAME EDIT',sub:1,name:1,t:['others','setm'],d:{790:'HP790G',840:'HP840U'},what:'The camera name, with up to 6 characters: A to Z, 0 to 9 and - . / [ ]. Turn the dial to pick a character and press it for the next one.'},
 {n:'BLACK&WHITE',t:'others',o:['COLOR','B&W'],d:'COLOR',what:'Shows the picture in colour or in black and white.',w:SDI},
 {n:'BACK LIGHT',m:'790',t:['others','quality'],o:['MIN','1','2','3','4','5','6','7','8','9','MAX'],d:'MAX',what:'The brightness of the light behind the panel.'},
 {n:'MENU RESET',t:['others','setm'],o:['CANCEL','EXECUTE'],d:'CANCEL',what:'EXECUTE and a press on the dial put all menu settings back to the factory settings.'}]}];
const F1=(v,m)=>v&&typeof v=='object'&&!Array.isArray(v)?v[m]:v;
const optT=i=>i.name?'A to Z, 0 to 9, - . / [ ]':i.o?(i.o.length>12?i.o[0]+' to 100% in steps of 5%'+(i.o.includes('OVER')?', OVER':''):i.o.join(', ')):'';
const menuOf=m=>MENU.map(t=>({...t,what:F1(t.what,m),w:F1(t.w,m),p:pagesOf(t.t,m),s:t.s.filter(i=>!i.m||i.m==m).map(i=>{const c={...i};for(const k of ['o','d','what','w','sub'])c[k]=F1(i[k],m);c.p=pagesOf(i.t,m);return c})}));
const menuTabs=m=>menuOf(m).map(t=>({n:t.n,what:t.what+(t.w?' '+t.w:''),p:t.p,items:t.s.map(i=>({n:i.n,what:i.what,p:i.p,warn:i.w,opts:optT(i),def:m=='840'&&i.n=='CENTER MARK'?undefined:i.d,go:t.n+'>'+i.n}))}));
