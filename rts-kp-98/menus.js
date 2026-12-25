/* Keypad codes of the RTS KP-98-7 and KP-96/KP-97, for the page and for menu.html.
   p = [page in the KP98-7 Operating Instructions, page in the KP96/KP97 Operating Instructions], printed pages. */
const DL='https://products.telex.com/download/',NP=p=>{const m=/^(\d)-(\d+)$/.exec(p);return m?+m[2]+(m[1]=='1'?2:5):+p};   /* 1-1 is page 3 of the PDF, 2-1 is page 6 */
const K98_M={p:DL+'98180',l:DL+'98176'};
const KC=[
 {n:'Look something up',w:'Display requests show how the panel is set. They change nothing. CLR ends them.',p:['2-2',9],k:[
  {id:'id',n:'Panel number',c:'FUNC DISPLAY 1',w:'Shows the number of this panel for about two seconds. It follows from the address switches on the back, so a wrong switch gives a wrong number.',p:['2-2',10],o:'ID'},
  {id:'lev2',n:'Second talk assignments',c:'FUNC DISPLAY 2',w:'Shows for about ten seconds what else a key switches on, such as a relay.',p:['2-2',10],o:'LEV2'},
  {id:'lstn',n:'Listen assignments',c:'FUNC DISPLAY 3',w:'Shows for about ten seconds what is on the listen keys.',p:['2-2',10],o:'LSTN'},
  {id:'epnl',n:'Setup page numbers',c:'FUNC DISPLAY E-PNL',w:'Shows which of the four setup pages is on this panel and on each expansion panel.',p:['2-3',10],o:'EPNL'},
  {id:'test',n:'Test mode',c:'FUNC DISPLAY 0',w:'All names show a percent sign. Press a talk key: OK means that it works. CLR ends the test.',p:['2-3',11],o:'TEST'},
  {id:'dl',n:'Display requests in a list',c:'FUNC DISPLAY 6 or 9',w:'Go through all requests in the window and press PGM. This list also has NAME, TYPE, MTX and GAIN.',p:['2-4',11]}]},
 {n:'Put something on a key',w:'Each step must follow within four to five seconds, otherwise the code stops. The administrator can block keys and names.',p:['2-6',14],k:[
  {id:'type',n:'Choose a name from a list',c:'FUNC TYPE, PGM, COPY CW, key',w:'Choose the kind, go through the names with 6 and 9, press COPY CW and then the key. The easiest way.',p:['2-17',27],o:'P-P, PL, IFB, SPCL, RLY, ISO'},
  {id:'prefix',n:'Go through long lists faster',c:'PREFIX',w:'Shows only the first name of each pair of first letters. PGM goes back to one by one.',p:['2-18',28]},
  {id:'copycw',n:'Put a caller on a key',c:'COPY CW, key',w:'Copies the name in the window to the key that you press next.',p:['2-16',25]},
  {id:'excopy',n:'Copy one key to another',c:'FUNC EX COPY, key, key',w:'First press the key to copy, then the key that must get the same.',p:['2-16',26]},
  {id:'clear',n:'Clear a key',c:'COPY CW, key',w:'With an empty window COPY CW copies nothing, which clears the key.',p:['2-19',29]},
  {id:'num',n:'Port by its number',c:'NUM, number, PGM, key',w:'For another panel or a beltpack. For a linked system type its number first and always three digits for the port.',p:['2-6',14]},
  {id:'pl',n:'Party line by its number',c:'PL, number, PGM, key',w:'Party lines are made by the administrator.',p:['2-8',16]},
  {id:'auto',n:'Automatic function',c:'AUTO, 1 to 5, PGM, key',w:'1 auto listen, 2 auto follow, 3 auto mute, 4 auto reciprocal go on a listen key. 5 all call goes on a talk key.',p:['2-9',17],o:'AL, AF, AM, AR, AC'},
  {id:'slist',n:'Special list by its number',c:'FUNC SLIST, number, PGM, key',w:'A list of ports and lines, for calling or hearing a group.',p:['2-11',19]},
  {id:'ifb',n:'IFB by its number',c:'FUNC IFB, number, PGM, key',w:'Interrupts the program sound of a presenter or reporter while you talk.',p:['2-12',20]},
  {id:'iso',n:'ISO by its number',c:'FUNC ISO, number, PGM, key',w:'A private line to one camera. Its normal sound comes back when you release the key.',p:['2-13',22]},
  {id:'relay',n:'Relay by its number',c:'FUNC RELAY, number, PGM, key',w:'The key switches a relay of the intercom system.',p:['2-14',23]},
  {id:'stack',n:'Second assignment on a key',c:'0 0, then a code',w:'One key then does two things, for example talk to a transmitter and switch it on with a relay.',p:['2-15',24]}]},
 {n:'More',w:'Setup pages, level of one key and the test tone.',p:['2-5',12],k:[
  {id:'page',n:'Choose a setup page',c:'E-PNL, 1 to 4, PGM, key',w:'Puts another set of names on the panel, or on an expansion panel if you press a key there. A page can be on one panel only. E-PNL 0 PGM clears an expansion panel.',p:['2-5',12],o:'1 to 4'},
  {id:'gain',n:'Level of one key',c:'FUNC DISPLAY 6 or 9 to GAIN, PGM, listen key',w:'Changes how loud you hear one port or party line. Press the listen key, wait for the level and change it with 6 and 9.',p:['2-4',12]},
  {id:'tone',n:'Test tone',c:'FUNC DISPLAY 7',w:'Sends a tone to everyone you talk to. Put this panel on one of its own talk keys to check the line both ways. CLR stops it.',p:['2-19',31]},
  {id:'temp',n:'Talk to someone who has no key',c:'name in the window, call key',w:'Bring the name into the window with the lists and hold the call key.',p:['2-19',31]}]}];
function K98_TABS(id){const i=id=='l'?1:0;return KC.map(t=>({n:t.n,what:t.w,p:t.p[i],items:t.k.map(c=>({n:c.n,what:c.w,opts:c.o||'',at:c.c,p:c.p[i],go:c.id}))}))}
if(typeof module!='undefined')module.exports={KC,K98_TABS,NP};
