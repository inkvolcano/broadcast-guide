/* Menu of the RTS LCP-102, manual 9350-7623-000 Rev E, table 1. p = page in its table of contents; + 6 = page of the PDF. */
const LCPM=[
 {n:'PAGE SEL',p:11,w:'Shows another set of 16 places. Each mode has four pages, so 64 places in all.',k:[1,2,3,4].map(i=>({n:'PAGE '+i,p:11,a:'page',v:i,w:'Tap to show page '+i+'.'}))},
 {n:'SERVICE',p:8,w:'Brightness, address, mode and version.',k:[
  {n:'DIMMER',p:9,a:'dim',w:'Brightness of all displays. Turn the ADDRESS KEY knob while the arrows show, then tap to keep it.'},
  {n:'SET ADDR',p:8,w:'Number of this panel. Every LCP-102 in the system needs its own number.',k:Array.from({length:15},(_,i)=>({n:'ADDR '+(i+1),p:8,a:'addr',v:i+1,w:'Tap to give this panel number '+(i+1)+'. It stays when the power is off.'}))},
  {n:'SET MODE',p:11,w:'What the 16 places work on.',k:[['TRIMS','Input and output level of intercom ports, as the analog gains in AZedit.'],['PAP','Program sound: the source of each IFB and its level.'],['CDP','Ports on party lines, and how loud each port hears the line.']].map(([n,w],i)=>({n,p:11,a:'mode',v:i,w}))},
  {n:'VER',p:8,a:'ver',w:'In the menu table of the manual, without an explanation. The name points to the version.'}]}];
function LCPM_TABS(){return LCPM.map((m,i)=>({n:m.n,what:m.w,p:m.p,items:m.k.map(c=>({n:c.n,what:c.w,opts:c.k?c.k[0].n+(c.k.length>3?' to '+c.k[c.k.length-1].n:c.k.slice(1).map(x=>', '+x.n).join('')):'',at:m.n,p:c.p,go:m.n+'|'+c.n}))}))}
if(typeof module!='undefined')module.exports={LCPM,LCPM_TABS};
