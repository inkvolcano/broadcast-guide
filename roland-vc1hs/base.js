/* What the Roland VC-1-DL, VC-1-SH and VC-1-HS share: the mode switches and the settings of the computer program VC-1 RCS.
   Page numbers: 1 to 32 = the unit's own Owner's Manual, 101 to 105 = VC-1 RCS Owner's Manual (its page + 100). */
function VC1Base(o){
 const B='https://static.roland.com/assets/media/pdf/',OM=B+o.pdf,RM=B+'VC-1_RCS_e03_W.pdf',pages={},[pa,pb]=o.sw,D='OFF,ON',PR=['1+2','3+4','5+6','7+8'];
 const pg=(id,n,p,what,items)=>pages[id]={id,n,p:[].concat(p),what,items:items.flat(9)};
 /* one line. v: 'a,b' choice, [min,start,max,step,unit] number, 'INFO', 'EXEC'. def = factory value printed in the manual, pr = only the start of the practice copy */
 const L=(p,n,v,what,x={})=>{const q={n,what,p:[].concat(p),...x};if(Array.isArray(v)){const [min,def,max,step,u='']=v;Object.assign(q,{t:'range',min,max,step,u,def})}else if(v=='INFO')q.t='info';else if(v=='EXEC')q.t='exec';else{q.t='opt';q.o=v.split(',')}return q};
 const EM='Switches 3 and 4 together choose the two channels that the sound from AUDIO IN goes into. 3 and 4 OFF: 1 and 2. Only 3 ON: 3 and 4. Only 4 ON: 5 and 6. Both ON: 7 and 8.',
  DE='Switches 6 and 7 together choose the two channels that go to AUDIO OUT. 6 and 7 OFF: 1 and 2. Only 6 ON: 3 and 4. Only 7 ON: 5 and 6. Both ON: 7 and 8.';
 pg('sw','On the unit',[15,pa,pb],(o.dials?'The dials and switches':'The switches')+' on the side. Put switch 10 on OFF before you change the others.',[
  (o.dials||[]).map(([n,w])=>L([15,pb],n,'0,1,2,3,4,5,6,7,8,9',`Delay of the ${w}, from 0 to 9 steps. One step is half a frame, which the manual calls one field. 9 is 4.5 frames. Turn it with a flat screwdriver.`,{pr:'0'})),
  L(pa,'MODE SW 1',D,'Kind of sound on AUDIO IN and AUDIO OUT. OFF: analog. ON: digital, AES3. With ON only the R sockets work.',{def:'OFF'}),
  L(pa,'MODE SW 2',D,'OFF: the sound from AUDIO IN is not used. ON: it is embedded, so it goes into the SDI and HDMI signal.',{def:'OFF'}),
  [3,4].map(i=>L(pa,'MODE SW '+i,D,EM,{def:'OFF'})),
  L(pa,'MODE SW 5',D,'Which eight sound channels of the SDI signal are used, for embedding and for AUDIO OUT. OFF: groups 1 and 2. ON: groups 3 and 4.',{def:'OFF'}),
  [6,7].map(i=>L(pb,'MODE SW '+i,D,DE,{def:'OFF'})),
  L(pb,'MODE SW 8',D,o.s8,{def:'OFF'}),L(pb,'MODE SW 9',D,o.s9,{def:'OFF'}),
  L([13,pb],'MODE SW 10',D,`What sets the unit. OFF: ${o.dials?'the dials and ':''}switches 1 to 9. ON: the settings in its memory, made with the program VC-1 RCS. ON also lets the unit switch itself off when it is not used.`,{def:'ON'})]);
 const S=(no,n,v,what,p=pb)=>L([103,p],n,v,what,{no,pr:v.split(',')[0]});
 pg('sc','VC-1 RCS: Switch Controller',[103,pa,pb],'The same settings as '+(o.dials?'the dials and ':'')+'the switches on the unit. They work when switch 10 is ON, and then the position of the real switches does not matter. The names here are those on the bottom of the unit.',[
  o.sc(S),S('7 6','AUDIO OUT De-Embedded Ch Sel',PR.join(),'The two sound channels that go to AUDIO OUT.'),S('5','SDI Audio Group','G1/G2,G3/G4','Which eight sound channels of the SDI signal are used.',pa),
  S('4 3','AUDIO IN Embedded Ch Sel',PR.join(),'The two sound channels that the sound from AUDIO IN goes into.',pa),S('2','AUDIO IN Embedding',D,'Whether the sound from AUDIO IN goes into the SDI and HDMI signal.',pa),S('1','AUDIO IN/OUT Type','Analog,AES3','Kind of sound on AUDIO IN and AUDIO OUT.',pa)]);
 pg('par','VC-1 RCS: Parameter List',104,'Settings that the switches on the unit do not have. They work only with switch 10 on ON.',[
  L(104,'AUDIO IN Analog Level',[-13.5,0,33.75,.75,' dB'],'Level of the analog sound that comes in.'),L(104,'AUDIO OUT Analog Level',[-55,0,8,1,' dB'],'Level of the analog sound that goes out.'),
  L([16,104],'AUDIO Red LED Threshold',[-63,-6,0,1,' dBFS'],'From this level the sound lights are red.'),L([16,104],'AUDIO Green LED Threshold',[-63,-24,0,1,' dBFS'],'From this level the sound lights are green.'),
  L(104,'AUDIO SRC Bypass','OFF,BYPASS','BYPASS leaves out the sample rate converter. That is only possible when the digital sound runs in step with the output picture. It can cause noise, so the manual advises OFF.',{def:'OFF'}),
  L(104,'DC IN Warning Threshold',[5,5,15,.1,' V'],'The DC IN light blinks when the voltage drops below this value.'),
  L(104,'DC IN Shutdown Threshold',[5,5,15,.1,' V'],'The unit switches off when the voltage drops below this value. Keep it at 5.0 V: with a higher value the unit may not start any more.'),
  L([13,104],'Auto Power Off Enable',D,'ON: the unit switches itself off when nothing comes in for a long time. Choose OFF if it must stay on while switch 10 is ON.',{def:'ON'}),
  o.par?.(L)||[]]);
 pg('win','VC-1 RCS: buttons',103,'The program VC-1 RCS for Windows and macOS. You connect the computer to the USB port.',[
  L(103,'Selector','INFO','The units that are connected, up to eight, with their serial numbers. Click one to turn it green: that is the unit that you set.'),
  L(103,'Factory Reset','EXEC','Puts all settings back to the factory values.'),L(103,'Import','EXEC','Loads settings from a file on your computer.'),L(103,'Export','EXEC','Saves the settings as a file on your computer.'),
  L(103,'Update','EXEC','Updates the software in the unit. Follow the steps on Roland’s download page.')]);
 return {...o,pages,OM,RM,PR,url:p=>p>100?RM+'#page='+(p-100):OM+'#page='+p,label:p=>p>100?'RCS manual page '+(p-100):'page '+p,start:q=>q.def??q.pr??(q.o?q.o[0]:null),
  fmt:(q,v)=>v==null?'':q.t=='range'?(q.step<1?(+v).toFixed(q.u==' V'?1:v%1?2:0):v)+q.u:String(v),
  opts(q){if(q.t=='info'||q.t=='exec')return '';const f=v=>this.fmt(q,v);if(q.t=='range')return `${f(q.min)} to ${f(q.max)}. Factory: ${f(q.def)}.`+(q.u==' V'?' The manual does not print the size of one step.':'');
   return `${q.o.join(', ')}.`+(q.def?` Factory: ${q.def}.`:` The manual prints no factory value. ${q.pr} is only the start of this practice copy.`)}};
}
