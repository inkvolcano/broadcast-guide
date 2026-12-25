/* Settings of the JVC VF-E900G, from JVC's instructions B5A-3181-00 (PDF page = printed page). The viewfinder has no menu of its own. The two camera menu items are the ones that page 9 names. */
const URLM='https://manuals.jvckenwood.com/download/files/B5A-3181-00.pdf',PG={use:6,parts:7,attach:8,adjust:8,knobs:9,flip:9,trouble:10,spec:10,dim:10},pagesOf=t=>[...new Set([t].flat().map(x=>{if(!PG[x])throw Error('no page '+x);return PG[x]}))];
const SET=[
{n:'Knobs',what:'Four knobs on the front. Turn them to change the picture in the viewfinder. The recording does not change.',p:[7,8,9],s:[
 {n:'PEAKING',id:'p',what:'Changes how strong the outlines are.'},{n:'CHROMA',id:'c',what:'Changes the colour.'},{n:'CONTRAST',id:'t',what:'Changes the contrast. At the lowest position no picture shows.',p:[7,9,10]},{n:'BRIGHT',id:'b',what:'Changes the brightness.'}]},
{n:'Switches',what:'Four switches on the front.',p:[7],s:[
 {n:'MIRROR',id:'mirror',o:['L/R','OFF','B/T'],what:'Flips the picture. L/R flips it from left to right, B/T from top to bottom. Use it when you look straight at the display with the barrel up.',p:[7,9]},
 {n:'B.LIGHT',id:'blight',o:['H','N','L'],what:'Sets how bright the display is: H is bright, N is normal, L is dark.',p:[7,9]},
 {n:'ZEBRA',id:'zebra',o:['ON','OFF','MOMENT'],what:'Shows the zebra pattern. MOMENT shows it for a set time while you press the switch.',p:[7]},
 {n:'TALLY',id:'tally',o:['HIGH','OFF','LOW'],what:'Sets the front tally lamp: HIGH is bright, LOW is dark, OFF keeps it off.',p:[7]}]},
{n:'In the camera menu',what:'Two settings of the viewfinder sit in the menu of the camera. The names are those of the GY-HC900.',p:[9],s:[
 {n:'VF RGB Gain',cam:1,what:'Changes the gain of red, green and blue in the viewfinder. You find it under LCD/VF.'},
 {n:'VF Color',cam:1,id:'color',o:['On','Off'],what:'Off shows the viewfinder in black and white. You find it under LCD/VF.'}]}];
const menuTabs=()=>SET.map(t=>({n:t.n,what:t.what,p:t.p,items:t.s.map(i=>({n:i.n,at:i.cam?'LCD/VF':'',what:i.what,p:i.p||t.p,opts:i.o?i.o.join(', '):'',go:i.id?t.n+'>'+i.n:undefined}))}));
