/* Setup menu of the RTS PAM-100 series, user instructions 9350-7614, table 1. Page = page of the PDF. */
const P01M=[{n:'DIM ADJ',p:3,w:'Brightness of the displays, 1 to 7.',l:['1','2','3','4','5','6','7'],v:6},
{n:'DISP VER',p:3,w:'Shows the version of the firmware. Click again to return to the list.',l:null},
{n:'SET ADDR',p:[3,5],w:'Address of this half of the panel, 1 to 8. Table 2 of the manual gives the address for each port number.',l:['1','2','3','4','5','6','7','8'],v:0},
{n:'SET MODE',p:[3,4],w:'How the listen keys work. ONE: a new key switches the last one off. MANY: keys stay on together.',l:['ONE','MANY'],v:0},
{n:'SET OPER',p:[3,4],w:'What the Scroll/Gain knobs do first. SCRL: choose a port. GAIN: change the level.',l:['SCRL','GAIN'],v:0}];
const P01_TABS=()=>[{n:'Setup menu',what:'Press ADDRESS ASSIGN on the back to open it. MASTER goes through it.',p:2,items:P01M.map(m=>({n:m.n,what:m.w,opts:m.l?m.l.length>2?'1 to '+m.l.length:m.l.join(', '):'',at:'ADDRESS ASSIGN',p:[].concat(m.p)[0],go:m.n}))}];
