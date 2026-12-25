/* Settings around the JVC KA-M790G, from JVC's instructions LST1109-001A (PDF page = printed + 6). The adapter has no menu. The camera menu items are the ones pages 12 and 13 name. */
const URLM='https://manuals.jvckenwood.com/download/files/LST1109-001A.pdf',OFF=6,PG={what:3,use:4,genlock:12,phase:5,front:6,back:7,plan:8,remove:9,camera:9,battery:10,cable:11,power:12,ret:12,tally:13,call:13,intercom:13,list:14,list2:15,spec:16},pagesOf=t=>[...new Set([t].flat().map(x=>{if(!PG[x])throw Error('no page '+x);return PG[x]}))];
const SET=[
{n:'Switches on the adapter',what:'Two switches, one knob and one button on the slanted side.',p:[7],s:[
 {n:'INCOM MIC',id:'mic',o:['ON','OFF'],what:'Switches the microphone of the headset on or off.',p:[7,13]},
 {n:'INCOM LEVEL',id:'level',what:'Sets how loud you hear the control room in the headset.',p:[7,13]},
 {n:'CALL',id:'call',what:'Calls the person at the control unit without the headset. The signal lasts as long as you press the button.',p:[7,13]},
 {n:'POWER SELECT',id:'psel',o:['BATT.','RM'],what:'Picks where the camera and the adapter get their power. BATT. is the DC INPUT of the camera or its battery. RM is the control unit, through the camera cable.',p:[7,12]}]},
{n:'In the camera menu',what:'Settings of the GY-HM790 that go with this adapter. They sit in the menu of the camera, not in the adapter.',p:[12,13],s:[
 {n:'Tally System',id:'ts',at:'Others',o:['Studio'],what:'Set it to Studio to use the tally and call signals of the control unit.',p:[13]},
 {n:'Genlock Input',id:'gi',at:'Others',o:['Adapter','BNC'],what:'Picks where the sync signal comes in. Adapter takes it from the control unit through the camera cable. BNC takes it from the genlock terminal of the camera.',p:[5,12]},
 {n:'Return Input',id:'ri',at:'Others',o:['Adapter'],what:'Set it to Adapter to see the return video that comes through the camera cable.',p:[12]},
 {n:'Return Aspect',id:'ra',at:'Others',o:['16:9','4:3'],what:'Set it to the shape of the return video.',p:[12]},
 {n:'LENS RET',id:'lr',at:'Camera Function > Switch Set',o:['Return'],what:'Set it to Return. The RET button on the lens then shows the return video while you press it.',p:[12]}]}];
const menuTabs=()=>SET.map(t=>({n:t.n,what:t.what,p:t.p,items:t.s.map(i=>({n:i.n,at:i.at||'',what:i.what,p:i.p,opts:i.o?i.o.join(', '):'',go:i.id?t.n+'>'+i.n:undefined}))}));
