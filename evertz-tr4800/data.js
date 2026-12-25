/* Evertz TR-4800E. Page numbers are pages of the PDF (printed number + 12). Pins of the 37 pin connectors after the tables on p. 21, 23 and 24. */
const TR={
 U:p=>`https://evertz.com/resources/manuals/?id=129#page=${p}`,L:p=>'p. '+p,
 C:{g:'#3df04f',r:'#ff3322',_:'#3b4240'},
 /* front contacts 1 to 16: three lights ON, OUT, WET as 1 or 0; w: lights ON, +5V, EXT, +12V */
 start:{f:Array(16).fill('000'),w:'0000'},
 /* connector and pins of input or output n */
 pin(k,n){const b=k=='i'?(n<17?['INPUTS 1 (1-16)','in1']:['INPUTS 2 (17-32)','in2']):n<17?['OUTPUTS 1 (1-16)','out1']:n<33?['OUTPUTS 2 (17-32)','out2']:['OUTPUTS 3 (33-48)','out3'],i=(n-1)%16,up=k=='i'||n<17,a=up?4+i:16-i;return{c:b[0],id:b[1],a,b:a+18+(up?0:1),wp:up?[20,21]:[36,37],wm:up?[1,2,3]:[17,18,19],p:k=='i'?21:n<33?23:24}}};
