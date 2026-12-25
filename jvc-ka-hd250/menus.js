/* Settings around the JVC KA-HD250, from JVC's instructions LST0445-001B-H (PDF page = printed page, English is pages 1 to 16). The adapter has no menu. The camera menu items are the ones pages 7, 12 and 13 name. */
const URLM='https://manuals.jvckenwood.com/download/files/LST0445-001B-H.pdf',PG={what:5,use:6,front:7,rear:8,bottom:8,plan:9,mount:10,cables:11,vf:11,vfsig:12,rcu:12,menu:13,run:13,list:14,spec:15},pagesOf=t=>[...new Set([t].flat().map(x=>{if(!PG[x])throw Error('no page '+x);return PG[x]}))];
const SET=[
{n:'Switches on the adapter',what:'One switch, one knob and one button at the rear.',p:[8],s:[
 {n:'INTERCOM MIC',id:'mic',o:['ON','OFF'],what:'Switches the microphone of the headset on or off.',p:[8,13]},
 {n:'INTERCOM LEVEL',id:'level',o:['MIN to MAX'],what:'Sets how loud you hear the control room in the headset.',p:[8,13]},
 {n:'CALL',id:'call',what:'Calls the person at the control unit without the headset. The button also shows the power: green when the adapter is on, amber when the camera is off, red while you press it.',p:[8,13]}]},
{n:'In the camera menu',what:'Settings of the GY-HD250 that go with this adapter. They sit in the menu of the camera.',p:[7,12,13],s:[
 {n:'OUTPUT',id:'out',at:'SYSTEM',o:['RGB','Y/PB/PR','YC'],what:'Picks the signal that goes to the control unit next to the composite signal. Composite is always there. HD and SDI cannot go to the RM-P210.',p:[7,13]},
 {n:'VF SIGNAL: RGB',id:'v1',what:'VF OUTPUT gives RGB on its three connectors, for HDV and DV. This is the only setting that also shows zebra, skin detail range, safety zone and Focus Assist.',p:[12]},
 {n:'VF SIGNAL: Y',id:'v2',what:'Use this with the VF-P400 on the round 20-pin connector. On the BNC connectors, the signal comes out of Y only.',p:[12]},
 {n:'VF SIGNAL: COMPONENT',id:'v3',what:'VF OUTPUT gives Y/PB/PR. In HDV the text of the camera shows in it, so take a clean picture from the HD/SD-SDI connector of the camera. A viewfinder for HD only shows nothing in DV.',p:[12]},
 {n:'VF SIGNAL: COMPOSITE',id:'v4',what:'VF OUTPUT gives composite video, for HDV and DV.',p:[12]}]}];
const menuTabs=()=>SET.map(t=>({n:t.n,what:t.what,p:t.p,items:t.s.map(i=>({n:i.n,at:i.at||'',what:i.what,p:i.p,opts:i.o?i.o.join(', '):'',go:t.n+'>'+i.n}))}));
