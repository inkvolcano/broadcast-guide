/* Evertz EQT-1616-3G-C and EQT-1616-3G-F. Page numbers of the PDF: EQT-1616-3G-C manual as they are, + 1000 EQT-1616-3G-F manual, + 2000 Control Panel Series manual (CP-2402E). */
const EQT={
 U:p=>`https://evertz.com/resources/manuals/?id=${[753,754,118][Math.floor(p/1000)]}#page=${p%1000}`,L:p=>(p>2000?'Panels p. ':p>1000?'3G-F p. ':'p. ')+p%1000,
 /* keys of the front panel as the manual sets them up in its example (p. 68), in the order of the 3D model */
 K:[...Array(12).fill(0).map((_,i)=>['s'+i,'SRC '+(i+1)]),...Array(12).fill(0).map((_,i)=>['d'+i,'DST '+(i+1)]),['take','Take'],['pd','Prev Dest'],['nd','Next Dest'],['ps','Prev SrcP'],['ns','Next SrcP']],
 start:{d1:'DST-1',d2:'SRC-1',lit:['d0','s0'],psu:[1,1]}};
