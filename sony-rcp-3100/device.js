/* Sony RCP-3100. Source: Operating Instructions 5-001-747-11 (1), 2018. Printed page = PDF page. */
{
/* Small parts, in millimetres. Shared with the HDCU2000 guide. */
const RackParts=(k,q)=>{
 const T=k.T,NI=k.mat('#9a9e9c',{metalness:.75,roughness:.34}),GOLD=k.mat('#d9b45a',{metalness:.8,roughness:.3}),IV='#e8ecec',G=()=>new T.Group;
 const at=(f,o,x,y,z=0)=>k.put(f,o,x*q,y*q,z*q),bx=(w,h,d,m)=>k.box(w*q,h*q,d*q,m),rb=(w,h,d,r,m,b=.01)=>k.rbox(w*q,h*q,d*q,r*q,m,b),cy=(r,h,m,o={})=>k.cyl(r*q,h*q,m,{...o,...(o.top?{top:o.top*q}:{})}),ring=(a,b,h,m)=>k.ring(a*q,b*q,h*q,m),pl=(pts,d,m,b=.01)=>k.plate(pts.map(p=>[p[0]*q,p[1]*q]),d*q,m,b),tx=(s,h=2,o={})=>k.text(s,{h:h*q,...o});
 const screw=(r=3,m='#8d9496',h=1.2)=>{const g=G();g.add(cy(r,h,m,{top:r*.86}));at(g,bx(r*1.15,r*.3,.25,'#050607'),0,0,h);at(g,bx(r*.3,r*1.15,.25,'#050607'),0,0,h);return g};
 const bnc=()=>{const g=G();g.add(pl([[-5.6,0],[-4.6,-3.4],[-3.2,-4.8],[3.2,-4.8],[4.6,-3.4],[5.6,0],[4.6,3.4],[3.2,4.8],[-3.2,4.8],[-4.6,3.4]],2,NI));at(g,k.tube(4.8*q,4.8*q,3.55*q,10.4*q,NI),0,0,1.8);at(g,cy(3.55,.4,'#e6e2d6'),0,0,3);at(g,cy(1.1,6.5,GOLD),0,0,3);at(g,cy(.5,.1,'#0b0c0d'),0,0,9.5);for(const s of [-1,1]){const p=cy(.95,1.3,NI);p.rotation.y=s*Math.PI/2;at(g,p,s*4.6,0,9.8)}return g};
 const rj=(w,h)=>{const g=G();at(g,k.frame(w*q,h*q,4*q,1.4*q,.5*q,NI),0,0);at(g,bx(w-2.6,h-2.6,.4,'#050506'),0,0,.1);const u=Math.min(w,16);for(let i=0;i<8;i++)at(g,bx(.55,3,.5,GOLD),-3.6+i*1.03,h*.18,.4);at(g,bx(u*.42,h*.3,.5,'#171a1c'),0,-h*.24,.4);for(const x of [-1,1])at(g,bx(3.2,2,3.4,'#7d8a80'),x*(u*.35),-h*.32,.3);return g};
 /* female D-sub, long row of n contacts at the top; j = distance of the jack posts from the middle */
 const ds=(w,h,n,j)=>{const g=G(),rr=(p,r)=>{const sh=new T.Shape,N=p.length;p.forEach((c,i)=>{const a=p[(i+N-1)%N],b=p[(i+1)%N],L=(u,v)=>Math.hypot(u[0]-v[0],u[1]-v[1]),m=(u,t)=>[c[0]+(u[0]-c[0])*t,c[1]+(u[1]-c[1])*t],s0=m(a,r/L(a,c)),s1=m(b,r/L(b,c));i?sh.lineTo(s0[0]*q,s0[1]*q):sh.moveTo(s0[0]*q,s0[1]*q);sh.quadraticCurveTo(c[0]*q,c[1]*q,s1[0]*q,s1[1]*q)});sh.closePath();return sh};
  g.add(k.ext(rr([[-w/2,h/2],[w/2,h/2],[w/2-2.6,-h/2],[-w/2+2.6,-h/2]],2.8),1.2*q,NI,.01));const p2=[[-w/2+1.5,h/2-1.5],[w/2-1.5,h/2-1.5],[w/2-3.7,-h/2+1.8],[-w/2+3.7,-h/2+1.8]];at(g,k.ext(rr(p2,2),4.6*q,NI,.02),0,0);at(g,k.ext(rr(p2.map(([x,y])=>[x*.96,y*.88]),1.6),.3*q,'#0b0c0d',.002),0,0,4.6);
  const a=Math.ceil(n/2);for(let i=0;i<n;i++){const t=i<a,l=t?i:i-a,x=((t?a:n-a)-1)/2;const X=(l-x)*2.76;at(g,cy(.78,.12,GOLD),X,t?1.4:-1.45,4.85);at(g,cy(.45,.05,'#050506'),X,t?1.4:-1.45,4.98)}for(const x of [-1,1]){at(g,cy(2.7,4.6,NI,{seg:6}),x*j,0);at(g,cy(1.5,.1,'#0b0c0d'),x*j,0,4.6)}return g};
 const din=(r,pins,o={})=>{const g=G();g.add(cy(r,1.6,NI,{top:r*.94}));at(g,k.tube(r*.84*q,r*.84*q,r*.66*q,(o.h||4)*q,NI),0,0,1.4);at(g,cy(r*.67,.6,'#101214'),0,0,1.4);at(g,bx(r*.16,r*.16,2.6,NI),0,r*.6,1.6);for(const [x,y] of pins)at(g,cy(o.p||.62,1.2,GOLD),x*r*.62,y*r*.62,1.6);return g};
 return {G,NI,GOLD,IV,at,bx,rb,cy,ring,pl,tx,screw,bnc,rj,ds,din,
  PIN5:[[-0.454,0.532],[-0.730,-0.197],[0.000,-0.710],[0.730,-0.197],[0.454,0.532]],PIN8:[[-0.259,0.604],[-0.777,0.000],[-0.403,-0.374],[0.000,-0.720],[0.432,-0.374],[0.806,0.000],[0.288,0.604],[0.000,0.000]],
  /* camera connector barrel, 3K series type, contacts as the manual numbers them; r = outer radius, L = length */
  cam:(r,L)=>{const b=G(),m=k.mat('#8b9091',{metalness:.7,roughness:.3}),s=r/9;at(b,cy(r,L*.45,m),0,0);at(b,cy(r,L*.12,m,{top:r*.9}),0,0,L*.45);at(b,cy(r*.9,L*.12,m,{top:r}),0,0,L*.57);at(b,k.tube(r*q,r*q,r*.89*q,L*.31*q,m),0,0,L*.69);at(b,cy(r*.9,.4,'#0b0c0d'),0,0,L*.69);at(b,cy(r*.63,L*.14,'#1a1d1f'),0,0,L*.69);const z=L*.83;for(const [x,y] of [[0,27],[0,-26],[21,24],[-21,24],[-20,1],[21,1]]){at(b,cy(.62*s,1,GOLD),x/39*5.7*s,y/39*5.7*s,z);at(b,ring(.85*s,.62*s,.5,'#050506'),x/39*5.7*s,y/39*5.7*s,z)}return b},
  xlr3m:r=>{const g=G();g.add(ring(r*1.0,r*.84,1.4,NI));g.add(cy(r*.84,.5,'#101315'));at(g,k.tube(r*.86*q,r*.86*q,r*.78*q,3*q,'#1b1e20'),0,0);for(const [x,y] of [[-.44,0],[.44,0],[0,-.3]])at(g,cy(r*.12,3.4,NI),x*r,y*r,.4);return g}};
};

const PERM='The panel must have control: PANEL ACTIVE or PARA is lit.',HOLD='Hold the up or down button to go on without letting go.';
const controls=[
/* camera and panel */
{id:'para',n:'PARA button',label:'PARA',g:'cam',what:'Lets this panel control the camera together with the active panel.',use:'Turn it on from a panel that does not have PANEL ACTIVE. Iris and master black are not included.',p:[6],k:'parallel control share second panel',go:'act:para'},
{id:'campw',n:'CAM PW button',label:'CAM PW',g:'cam',what:'Gives the camera power from the CCU.',pos:[['Lit','The camera has power'],['Blinks slowly','No power. Press to turn the camera on'],['Blinks fast','The camera is starting up'],['Off','No power, and pressing does not help']],p:7,k:'camera power on off aan uit',go:'act:campwr'},
{id:'test',n:'TEST button',label:'TEST',g:'cam',what:'Makes the camera send its test signal.',use:'BARS comes first. Turn BARS off to use TEST.',p:7,k:'test signal generator',go:'act:test'},
{id:'bars',n:'BARS button',label:'BARS',g:'cam',what:'Makes the camera send colour bars.',use:'While BARS is on, you cannot choose CAM or BPU for the menu.',p:7,k:'color bars kleurenbalk',go:'act:bars'},
{id:'close',n:'CLOSE button',label:'CLOSE',g:'cam',what:'Closes the iris of the lens. Press it again to go back to where the iris was.',use:'With automatic iris on, the IRIS display shows CLS. With automatic iris off, the display does not change.',p:7,k:'iris close cap black diafragma dicht',go:'act:close'},
{id:'chr',n:'CHARACTER button',label:'CHARACTER',g:'cam',what:'Shows text from the CCU in the picture. Each press goes to the next page.',use:'Hold it to go to the last page. The manual of the CCU says on which outputs you see the text.',p:7,k:'text information overlay tekst',go:'act:chr'},
{id:'std',n:'STANDARD button',label:'STANDARD',g:'cam',what:'Puts the camera back in its standard state.',use:'Press it again while it is lit to undo this.',p:7,k:'reset reference default standaard',go:'act:std'},
{id:'k56',n:'5600K button',label:'5600K',g:'cam',what:'Turns on an electronic colour correction for daylight, 5600K.',p:7,k:'color temperature daylight kleurtemperatuur',go:'act:k56'},
{id:'f1',n:'F1, assignable button',label:'F1',g:'cam',what:'Does a job of your choice. It has no text on the panel.',use:'Choose the job in the web menu, Switch Assignment. The box has a label sheet for the buttons.',p:[7,21,23],k:'custom function user button f1 vrij toewijsbaar',go:'WEB|3'},
{id:'atw',n:'ATW button',label:'ATW',g:'cam',what:'Makes the camera follow the white balance all the time.',p:7,k:'auto tracing white balance automatic witbalans',go:'act:atw'},
{id:'awb',n:'AUTO SETUP WHITE button',label:'AUTO WHITE',g:'cam',what:'Starts the automatic white balance.',pos:[['Lit','The camera is adjusting'],['Off','Ready'],['Blinks','You stopped it with a second press. Press again to stop the blinking']],p:7,k:'awb white balance witbalans',go:'act:awb'},
{id:'abb',n:'AUTO SETUP BLACK button',label:'AUTO BLACK',g:'cam',what:'Starts the automatic black balance.',pos:[['Lit','The camera is adjusting'],['Off','Ready'],['Blinks','You stopped it with a second press. Press again to stop the blinking']],p:[7,8],k:'abb black balance zwartbalans',go:'act:abb'},
/* menu */
{id:'target',n:'CAM, BPU and CCU buttons',label:'CAM / BPU / CCU',g:'menu',what:'Choose which device the menu buttons work for.',use:'When none is lit, the menu buttons do nothing.',p:7,k:'select device menu target',go:'act:CAM'},
{id:'ov',n:'OVERLAY button',label:'OVERLAY',g:'menu',what:'Only shows the OVERLAY status of the camera or BPU. You cannot press it to change something.',p:7,go:'act:ov'},
{id:'dispb',n:'DISP button',label:'DISP',g:'menu',what:'Shows the operation status of the camera or BPU.',use:'It does not work when CCU is chosen.',p:7,k:'display status',go:'act:disp'},
{id:'menub',n:'MENU button',label:'MENU',g:'menu',what:'Shows the menu of the camera, BPU or CCU that you chose.',use:'The menu shows on the video output of that device. This panel has no menu screen.',p:7,k:'camera menu ccu menu',go:'act:menu'},
{id:'select',n:'SELECT knob',label:'SELECT',g:'menu',what:'Turn it to move the cursor in the menu. Press it to choose the item.',p:7,k:'cursor enter encoder',go:'act:menu'},
{id:'cancel',n:'CANCEL button',label:'CANCEL',g:'menu',what:'Cancels the item that you chose in the menu.',p:7,k:'back undo terug',go:'act:cancel'},
/* functions */
{id:'scene',n:'SCENE FILE buttons 1 to 5',label:'SCENE FILE 1 to 5',g:'func',what:'Read a scene file: a set of stored picture settings.',pos:[['Number lit','This scene file is in use'],['Only the SCENE FILE lamp lit','Scene file 6 or higher is in use']],use:'What a scene file holds depends on the camera.',p:8,k:'recall preset look opslaan oproepen',go:'act:s2'},
{id:'store',n:'STORE button',label:'STORE',g:'func',what:'Saves a scene file. Press STORE, it blinks, then press a number.',use:'Press STORE again to cancel.',p:8,k:'save scene file opslaan',go:'act:scsave'},
{id:'config',n:'CONFIG button',label:'CONFIG',g:'func',what:'Hold it to open or close the settings of the panel itself.',pos:[['Lit','Configuration mode is on. You cannot control the camera'],['Blinks','The web menu is changing settings. Hold CONFIG to take over']],use:'Closing it stores your changes.',p:[8,13,20],k:'setup settings configuration mode instellingen',go:'act:cfgon'},
{id:'save',n:'SAVE button',label:'SAVE',g:'func',what:'Applies the setting that you changed in configuration mode.',use:'The change is stored only when you leave configuration mode with CONFIG.',p:[8,13],k:'apply opslaan',go:'CFG|5'},
{id:'shutter',n:'SLS, SHUTTER and ECS buttons',label:'SLS / SHUTTER / ECS',g:'func',what:'Choose the mode of the electronic shutter.',use:'They stay off when the camera has no electronic shutter. The manual does not explain the letters SLS and ECS.',p:8,k:'shutter speed slow shutter clear scan sluitertijd',go:'act:SHUTTER'},
{id:'multi',n:'BLACK GAMMA, SATURATION and DETAIL buttons',label:'BLACK GAMMA / SATURATION / DETAIL',g:'func',what:'Choose what the adjustment knob, the display and the ON button work for.',use:'In the web menu you can give BLACK GAMMA and SATURATION another job.',p:[8,22],k:'multi function block paint sharpness colour verzadiging scherpte',go:'act:BG'},
{id:'adjw',n:'Adjustment display window',label:'Adjustment display',g:'func',what:'Shows the value of the function that you chose.',use:'In configuration mode it shows the value of the setting.',p:[8,13],k:'value display',go:'CFG|1'},
{id:'adjk',n:'Adjustment knob',g:'func',what:'Changes the value in the adjustment display.',p:[8,13],k:'value encoder change',go:'CFG|11.1'},
{id:'on',n:'ON button',label:'ON',g:'func',what:'Turns the chosen function on or off, and shows which it is.',use:'In item 11 of configuration mode, it plays the CALL sound.',p:[8,15],k:'enable switch',go:'act:on'},
/* filters and gain */
{id:'nd',n:'ND filter buttons',label:'ND ▲ ▼',g:'filt',what:'Change the ND filter, which lets less light in.',pos:[['Lit','The panel controls the filter'],['Off','The camera controls it. Press once to take control']],use:HOLD+' Without a motor filter in the camera, they stay off.',p:8,k:'neutral density grijsfilter light',go:'act:nu'},
{id:'ndw',n:'ND display window',g:'filt',what:'Shows which ND filter is in use.',p:8,go:'act:nu'},
{id:'cc',n:'CC filter buttons',label:'CC ▲ ▼',g:'filt',what:'Change the CC filter, which changes the colour temperature.',pos:[['Lit','The panel controls the filter'],['Off','The camera controls it. Press once to take control']],use:HOLD+' In configuration mode they choose the sub item.',p:[9,13],k:'color temperature conversion colour filter kleurfilter',go:'act:cu'},
{id:'ccw',n:'CC display window',g:'filt',what:'Shows which CC filter is in use.',use:'In configuration mode it shows the number of the sub item.',p:[9,13],go:'CFG|2.1'},
{id:'stdl',n:'Standard value indicators',g:'filt',what:'Small lamps above the ND, CC and MASTER GAIN displays. They show if the value is the one you call standard.',pos:[['Green','Standard value'],['Amber','Another value']],use:'Tick the standard values in the web menu, Switch Assignment.',p:[8,9,21],k:'reference lamp',go:'WEB|3'},
{id:'gain',n:'MASTER GAIN buttons',label:'MASTER GAIN ▲ ▼',g:'filt',what:'Change how sensitive the camera is. Up is brighter.',use:HOLD+' In configuration mode they choose the item.',p:[9,13],k:'gain iso sensitivity db noise ruis helderheid',go:'act:gu'},
{id:'gainw',n:'MASTER GAIN display window',g:'filt',what:'Shows the master gain in dB.',use:'In configuration mode it shows the number of the item.',p:[9,13],go:'act:gd'},
/* colour */
{id:'white',n:'WHITE knobs: red, green, blue',label:'WHITE R, G, B',g:'col',what:'Set the white balance by hand. From left to right: red, green and blue.',p:9,k:'manual white balance rgb gain witbalans',go:'act:wr'},
{id:'black',n:'BLACK/FLARE knobs: red, green, blue',label:'BLACK/FLARE R, G, B',g:'col',what:'Set the black balance by hand. From left to right: red, green and blue.',pos:[['FLARE off','Black balance'],['FLARE lit','Flare balance']],p:9,k:'manual black balance pedestal zwartbalans',go:'act:br'},
{id:'flare',n:'FLARE button',label:'FLARE',g:'col',what:'Changes what the BLACK/FLARE knobs do.',pos:[['Lit','Flare balance'],['Off','Black balance']],p:9,k:'flare correction',go:'act:flare'},
/* iris */
{id:'num',n:'Camera number and tally display',label:'Camera number / tally',g:'iris',what:'Shows the number of the camera that you control. The background shows the tally signal.',pos:[['Amber number','No tally'],['Black on red','Red tally'],['Black on green','Green tally'],['Black on orange','Third tally'],['Split background','More than one tally at once'],['Blinks','You are choosing another camera']],p:10,k:'on air red light tally lamp',go:'act:tally'},
{id:'asg',n:'RCP ASSIGN knob',label:'RCP ASSIGN',g:'iris',what:'Chooses which camera this panel controls. Hold it, turn it to the number, then hold it again.',use:'It works in MCS mode and in PC Control mode.',p:[3,10],k:'select camera switch camera kiezen',go:'act:assign'},
{id:'ext',n:'EXT, D EXT and F DROP indicators',label:'EXT / D EXT / F DROP',g:'iris',what:'Show what the lens and camera are doing.',pos:[['EXT','The lens extender is used'],['D EXT','The digital extender is on'],['F DROP','The F-drop function is active']],use:'The manual does not name the fourth, empty field.',p:10,k:'extender doubler lens',go:'act:exe'},
{id:'sens',n:'SENS knob',label:'SENS',g:'iris',what:'Sets how far open the iris goes at the top end of the lever, in absolute mode.',use:'First set the closed end with COARSE, then the open end with SENS. It does nothing in relative mode.',p:10,k:'iris range sensitivity limit',go:'act:sens'},
{id:'coarse',n:'COARSE knob',label:'COARSE',g:'iris',what:'Sets the closed end of the iris lever, in absolute mode.',use:'In relative mode it changes the iris over a wider range than the lever.',p:10,k:'iris coarse close open limit',go:'act:coarse'},
{id:'im',n:'IRIS/MB ACTIVE button',label:'IRIS/MB ACTIVE',g:'iris',what:'Gives this panel control of the iris and master black.',use:'Both can only be changed while it is lit. PANEL ACTIVE turns it on too.',p:[6,10],k:'iris master black permission lock',go:'act:im'},
{id:'ai',n:'AUTO IRIS button',label:'AUTO IRIS',g:'iris',what:'Switches between automatic and manual iris.',pos:[['Lit','Automatic. The lever fine-tunes it'],['Off','You set the iris with the lever']],p:10,k:'auto exposure brightness automatic diafragma belichting',go:'act:ai'},
{id:'f2',n:'F2, assignable button',label:'F2',g:'iris',what:'Does a job of your choice. It has no text on the panel.',use:'Choose the job in the web menu, Switch Assignment.',p:[10,21],k:'custom function user button f2',go:'WEB|3'},
{id:'irisw',n:'IRIS display window',g:'iris',what:'Shows the iris as an F-number.',use:'CLS means that the lens is closed.',p:[7,10],k:'f-number aperture diafragma',go:'act:cls'},
{id:'rel',n:'RELATIVE button',label:'RELATIVE',g:'iris',what:'Changes how the iris lever and the master black ring work.',pos:[['Lit','Relative: they change the values from where they are now'],['Off','Absolute: their place sets the value directly']],use:'The range in relative mode is 1/4 from the factory. Change it in item 13.',p:[10,15],k:'relative absolute mode iris range',go:'act:rel'},
{id:'mbw',n:'MASTER BLACK display window',g:'iris',what:'Shows the master black value.',p:10,k:'pedestal zwartniveau'},
{id:'lever',n:'IRIS control lever',label:'IRIS lever',g:'iris',what:'Changes the iris by hand.',pos:[['AUTO IRIS off','The lever sets the iris'],['AUTO IRIS lit','The lever fine-tunes the automatic iris'],['Press down','Gives a preview signal']],use:'IRIS/MB ACTIVE must be lit.',p:[10,15],k:'joystick aperture brightness exposure diafragma helderheid',go:'act:iris'},
{id:'ring',n:'Master black ring',label:'MASTER BLACK ring',g:'iris',what:'Turn it to change the master black level.',use:'IRIS/MB ACTIVE must be lit. The value shows in the MASTER BLACK display.',p:10,k:'pedestal black level zwartniveau',go:'act:mb'},
/* status */
{id:'call',n:'CALL button',label:'CALL',g:'stat',what:'Calls the camera operator. The tally lamp of the camera or CCU changes.',use:'It also lights and sounds when somebody calls you. Choose the sound in item 11.',p:[11,15],k:'call signal beep oproep',go:'act:call'},
{id:'panel',n:'PANEL ACTIVE button',label:'PANEL ACTIVE',g:'stat',what:'Gives this panel control of the camera.',pos:[['Lit','This panel controls the camera'],['Off','The panel only shows the state, unless PARA is lit']],use:'In MCS mode without contact with the master, hold the button to take control anyway.',p:[6,11],k:'permission lock control does not work bediening',go:'act:lock'},
{id:'f3',n:'F3, assignable button',label:'F3',g:'stat',what:'Does a job of your choice. It has no text on the panel.',use:'Choose the job in the web menu, Switch Assignment.',p:[11,21],k:'custom function user button f3',go:'WEB|3'},
{id:'prev',n:'PREVIEW button',label:'PREVIEW',g:'stat',what:'Gives a preview signal for as long as you hold it.',use:'Choose where the signal goes in item 15.',p:[11,15],k:'monitor switch preview',go:'act:prev'},
{id:'net',n:'NETWORK indicator',label:'NETWORK',g:'stat',what:'Shows the state of the network connection.',pos:[['On','Connected to a control device'],['Blinks','It cannot find a control device'],['Off','No camera network, or Legacy mode']],p:11,k:'lan connection lamp netwerk',go:'act:nef'},
{id:'alarm',n:'ALARM indicator',label:'ALARM',g:'stat',what:'Shows errors.',pos:[['Red','An error on the device that you control'],['Green','The panel is starting up'],['Blinks yellow','An error on the panel, a USB device it does not support, or a wrong time'],['Off','Everything is normal']],p:11,k:'error warning storing',go:'act:alr'},
{id:'cable',n:'CABLE indicator',label:'CABLE',g:'stat',what:'Shows how well the camera and the CCU receive each other.',pos:[['Green','Good'],['Yellow','Low level'],['Red','Extremely low level'],['Off','The camera is off, or the connection failed']],p:11,k:'fiber signal reception glasvezel kabel',go:'act:cby'},
/* connections */
{id:'ccu',n:'CCU/CNU REMOTE connector',label:'REMOTE, CCU/CNU',g:'conn',what:'Connects the panel to the RCP/CNU connector of a CCU, or to a CNU. The panel gets its power here too.',use:'Use a CCA-5 cable, with 8 pins. When you use this connector for power, turn PoE off on the network connector.',p:[3,11,23],k:'cca-5 cable 8-pin legacy power',go:'CFG|1'},
{id:'lan',n:'Network connector',label:'REMOTE, network',g:'conn',what:'Connects the panel to a network, for Bridge mode, MCS mode and the web menu. It can get its power from the network (PoE).',use:'RJ-45, shielded cable of category 5 or higher.',p:[3,11,23],k:'lan ethernet rj45 poe ip netwerk',go:'CFG|2.1'},
{id:'extio',n:'EXT I/O connector',label:'EXT I/O',g:'conn',what:'Contacts for preview, call and tally, and a power input. D-sub, 9 pins, female.',spec:[['Pin 1','PREVIEW S1, contact, 200 mA at most'],['Pin 2','PREVIEW S2, contact, 200 mA at most'],['Pin 3','PREVIEW IN, on when connected to GND'],['Pin 4','CALL OUT, open collector, 30 mA at most'],['Pin 5','TALLY ENABLE: GND is on, open is off'],['Pin 6','R TALLY IN, when pin 5 is on'],['Pin 7','G TALLY IN when pin 5 is on, PREVIEW IN when it is off'],['Pin 8','POWER IN, 10.5 to 30 V DC'],['Pin 9','GND']],use:'The tally inputs work in Legacy and Bridge mode, not in MCS mode.',p:[11,23],k:'gpi tally d-sub 9 pin contact power',go:'CFG|15.3'},
{id:'ground',n:'Ground screw hole',label:'Ground',g:'conn',what:'Connect a safety ground here when a LAN cable is the only cable.',use:'Use an M3 screw of 10 mm or shorter.',p:12,k:'earth aarde m3'},
/* unit */
{id:'ears',n:'Mounting brackets',g:'unit',what:'Hold the panel in a rack or desk. Each has one hole of 5 mm.',use:'The holes are 332.2 mm apart. Up to five panels fit next to each other in a 19-inch rack.',p:[3,23],k:'rack mount screw montage'},
{id:'usb',n:'USB connector, under the cover',label:'USB',g:'unit',what:'For service people only.',p:8,k:'usb service'},
{id:'case',n:'Case',g:'unit',what:'80 mm wide, 355 mm high with the brackets and 125 mm deep with the lever. It weighs 1.4 kg and uses 4 W.',use:'67 mm of the depth is behind the front. Use it from 5 to 40 °C.',p:23,k:'size weight dimensions afmetingen gewicht'},
];
/* ---------- reference ---------- */
const R=(n,what,p,go,x={})=>({n,what,p,go,...x});
const pd=n=>String(n).padStart(2,'0'),mn=v=>String(v).replace('-','−');
const cfgTab=(...ns)=>CFG.filter(c=>ns.includes(c[0])).flatMap(c=>{const ip=c[3].length==4&&c[3][0][1]=='Block 1';if(ip)return[{n:c[1],at:'Item '+pd(c[0])+', sub items 1 to 4',what:c[4],p:c[2],go:'CFG|'+c[0]+'.1',opts:'0 to 255 for each part. Factory setting: '+c[3].map(s=>s[5]).join('.')}];
 return c[3].map(s=>{const o=s[2]=='o'?s[3].map((v,i)=>i+' '+v).join(', '):s[2]=='n'?mn(s[3])+' to '+s[4]:'',f=s[2]=='o'?(s[5]===null?'':s[5]+' '+s[3][s[5]]):s[2]=='n'?String(s[5]):'';return{n:s[1]?c[1]+': '+s[1]:c[1],at:'Item '+pd(c[0])+(s[0]?', sub item '+s[0]:''),what:s[7]||c[4],p:c[2],go:'CFG|'+c[0]+(s[0]?'.'+s[0]:''),opts:(o?o+'. ':'')+(f?'Factory setting: '+f:'')}})});
const tabs=[
{n:'How to',items:[
 R('Change a setting on the panel','Hold CONFIG until it lights. Choose the item with the MASTER GAIN buttons and the sub item with the CC buttons. Turn the adjustment knob to the value and press SAVE. Hold CONFIG to store it and stop.',13,'CFG|1'),
 R('Open the web menu','Set item 99 to 1 and press SAVE, then hold CONFIG. Set the network address of the panel. On a Windows PC with Google Chrome, open the address of the panel, such as http://192.168.0.101/.',17,'act:webon',{k:'browser chrome access'}),
 R('Change a setting in the web menu','Click ON next to Configuration Mode. Choose a page, change the setting and click Apply. If you go to another page first, the changes are gone.',[18,20],'WEB|3'),
 R('Save a scene file','Press STORE. It blinks. Press the number of the scene file, 1 to 5.',8,'act:scsave'),
 R('Choose another camera','Hold RCP ASSIGN until the number blinks. Turn it to the number, then hold it again. This works in MCS mode and PC Control mode.',10,'act:assign',{k:'rcp assignment'}),
 R('Set the ends of the iris lever','In absolute mode, first set the closed end with COARSE, then the open end with SENS.',10,'act:coarse'),
 R('Take control of the camera','Press PANEL ACTIVE. Without it, and with PARA off, the panel only shows the state of the camera.',[6,11],'act:lock'),
 R('Go back to the factory settings','Choose item 50. Sub item 1 is all settings except network, 2 is network, 3 is everything. Turn the knob to 0050 and press SAVE. The display goes back to 0000.',16,'act:factory',{k:'reset default initialize'}),
 R('Ground the panel','Needed when a LAN cable is the only cable. Fix the ground wire on the back with an M3 screw of 10 mm or shorter.',12),
 R('Mount it in a rack','Up to five panels fit next to each other in a 19-inch rack.',3)]},
{n:'Connecting',what:'Four ways to connect. Item 01 (CNS) sets the mode. Restart all camera systems after you change it.',p:[3,4,5],items:[
 R('Legacy mode','One panel, one CCU, with a CCA-5 cable. CNS is Legacy on both.',3,'CFG|1',{at:'CCA-5 cable'}),
 R('Bridge mode','One panel, one CCU, over a network. CNS is Bridge on both. Set the address of the panel, and the address of the CCU as the target IP address.',3,'CFG|8.1',{at:'LAN'}),
 R('MCS mode','Many panels and CCUs over a network, with a master: an MSU or a CNA-1. CNS is MCS on every device. Set the address of the panel, the master IP address and the RCP number.',5,'CFG|7.1',{at:'LAN with a master',k:'multi camera system'}),
 R('PC Control mode','For CCUs that work with the HZC-RCP5 software on a PC. The CCU is on PC Control and the panel on MCS. The master IP address is the address of the PC. Up to six panels.',4,'CFG|7.1',{at:'LAN with a PC',k:'hzc-rcp5 software'}),
 R('Devices that work with this panel','HXC-FB75, FB80 and P70. HXCU-FB70, FB80 and TX70. HSC300RF, 300R, 100RF and 100R. HSCU300RF and 300R. HDC1700 and 2500 series. HDCU2000 and 2500 series. HDC4300, HDC-P43 and HDCU4300. HDCU3100 and 3170. HDC3100, 3170 and 3500. CA4000. BPU4000 and 4500A. BRC-H800 and X1000. HZC-RCP5. Use the latest firmware.',6,undefined,{k:'compatible cameras supported'}),
 R('Power','10.5 to 30 V DC over the CCU/CNU connector or EXT I/O, or PoE (IEEE802.3af, class 2) over the network. When you use one of the first two, turn PoE off.',[11,23],undefined,{k:'poe voltage'}),
 R('Cables you can buy','CCA-5-3 is 3 m, CCA-5-10 is 10 m, CCA-5-30 is 30 m. The plug for EXT I/O is JAE DE-9PF-N, part number 1-568-182-11.',23)]},
{n:'Settings: network',what:'Item numbers show in the MASTER GAIN display, sub items in the CC display.',p:14,items:cfgTab(1,2,3,4,5,7,8,99)},
{n:'Settings: sound and light',items:cfgTab(11,12)},
{n:'Settings: other',items:cfgTab(13,14,15,20,50,90)},
{n:'Web menu',what:'Settings that you change from a PC.',p:[18,21,22],items:[
 R('Configuration Mode','ON lets you change settings. The panel then does not control the camera, and its CONFIG button blinks.',[18,20],'WEB|3',{opts:'It is OFF each time you open the menu'}),
 R('Find Device','Makes the CALL button blink and the panel beep, so that you can find it. Click again to stop.',18,'WEB|3'),
 R('Information','Only shows information.',21,'WEB|0'),R('Network Setting','The same items as 01 to 08 on the panel.',21,'WEB|1'),R('Date/Time','Shows and sets the date and time.',21,'WEB|2'),
 R('Switch Assignment','The jobs of F1, F2, F3, BLACK GAMMA and SATURATION, and the standard values. You can set these only here.',[18,21],'WEB|3',{k:'assignable button'}),
 R('RCP Configuration 1','Sound and brightness.',21,'WEB|4'),R('RCP Configuration 2','Extend Call, knob range (VR Setting) and preview.',22,'WEB|5'),
 R('Backup and Restore','Factory settings, saving to a file on the PC and loading from it. If loading all settings changes the address, connect again.',[19,22],'WEB|6',{k:'copy settings file'})]},
{n:'Button jobs',items:[
 R('Jobs for F1, F2 and F3',FJ.join(', ')+'.',21,'WEB|3',{at:'Switch Assignment',k:'assignable'}),
 R('Standard values',"ND 1 to 5, CC A to E, master gain −3, 0, 3 and 6. The lamp above the display is green on a value that you tick, and amber on others.",[8,9,21],'WEB|3',{at:'Switch Assignment'}),
 ...MJ.slice(1).map(m=>R(m[0],'The knob changes '+m[1]+'. '+(m[2]?'ON switches '+m[2]+'.':'ON does nothing.')+(m[0]=='ZOOM/FOCUS CONTROL MODE'?' Values: 0 zoom and focus, 1 focus, 2 follow focus.':m[0]=='COLOR TEMPERATURE'?' From 10000K up, the display shows the first four digits, like 10.00.':''),22,'WEB|3',{at:'BLACK GAMMA or SATURATION button'}))]}];
/* ---------- model. 1 unit = 30 mm. The panel stands upright: x to the right, y up, z towards you.
   F is the middle of the front, at the plane of the mounting brackets. All places are in mm and come from the vector drawings on p. 6, 11, 12 and 23.
   Colours come from Sony's product pictures. ---------- */
function build(k){
 const T=k.T,q=1/30,RP=RackParts(k,q),{G,NI,GOLD,at,bx,rb,cy,ring,pl,screw,rj,ds}=RP,M=(c,r=.7,m=.05,o={})=>k.mat(c,{roughness:r,metalness:m,...o}),DK=(c,r=.9)=>k.mat(c,{roughness:r,metalness:.75});
 const BLK=DK('#17191a',.75),TOPM=DK('#212325'),SH=DK('#2b2d2f'),KN=DK('#121315',.7),EAR=DK('#2b2d31',.85),GREY=M('#6d7375',.55,.6),HO=M('#050607',.95,0),LINE='#e6e8e8',INK='#33383a';
 const F=k.group(null,0,177.5*q,0),Z=1;/* Z = height of the panel surface */
 const S=G();at(F,S,0,0,Z);
 const P=(id,o,x,y,opt={},f=S,z=0)=>{at(f,o,x,y,z);k.part(id,o,{zoom:5,...opt});return o};
 const WT=(m,c='#e4e6e6')=>{const t=m.material.map,i=t.image,g=i.getContext('2d');g.globalCompositeOperation='destination-over';g.fillStyle='#000';g.fillRect(0,0,i.width,i.height);t.needsUpdate=true;m.material.map=null;m.material.alphaMap=t;m.material.color.set(c);m.material.needsUpdate=true;return m};
 const tx=(s,x,y,h=2.8,f=S,z=.12,c)=>{const l=String(s).split('\n');l.forEach((t,i)=>{const m=WT(RP.tx(t,h*.74,{color:'#ffffff'}),c);m.scale.x=.93;at(f,m,x,y+((l.length-1)/2-i)*2.25,z)})},ln=(x0,y0,x1,y1,w=.35,f=S,z=.07,m=LINE)=>{const o=bx(Math.hypot(x1-x0,y1-y0)+w,w,.06,m);o.rotation.z=Math.atan2(y1-y0,x1-x0);at(f,o,(x0+x1)/2,(y0+y1)/2,z);return o};
 /* labels by their place in the two enlarged drawings of p. 6 */
 const A=(s,px,py,h)=>tx(s,(px-514)/12.3,155.2-(py-22)/12.3,h),D=(s,px,py,h)=>tx(s,(px-526)/12.6,-155.2+(1961-py)/12.6,h);
 const side=(f,X,Y,N,p)=>{const g=G();g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(...X),new T.Vector3(...Y),new T.Vector3(...N)));at(f,g,...p);return g};
 const poly=a=>{const s=new T.Shape;a.forEach((p,i)=>i?s.lineTo(p[0]*q,p[1]*q):s.moveTo(p[0]*q,p[1]*q));s.closePath();return s};
 const rect=(w,h,r,cx=0,cy0=0,Sh=T.Shape)=>{const s=new Sh,x=w/2,y=h/2,p=(a,b)=>[(cx+a)*q,(cy0+b)*q];s.moveTo(...p(-x+r,-y));s.lineTo(...p(x-r,-y));s.quadraticCurveTo(...p(x,-y),...p(x,-y+r));s.lineTo(...p(x,y-r));s.quadraticCurveTo(...p(x,y),...p(x-r,y));s.lineTo(...p(-x+r,y));s.quadraticCurveTo(...p(-x,y),...p(-x,y-r));s.lineTo(...p(-x,-y+r));s.quadraticCurveTo(...p(-x,-y),...p(-x+r,-y));s.closePath();return s};
 /* ===== case ===== */
 {const cs=[],add=(o,f=F,x=0,y=0,z=0)=>{at(f,o,x,y,z);cs.push(o)};
  const o=k.ext(poly([[154.4,-10],[154.4,-33.2],[98.7,-33.2],[92.3,-66.5],[-154.4,-66.5],[-154.4,-10]]),77.2*q,GREY,.012);o.rotation.set(Math.PI/2,Math.PI/2,0);const g=G();g.add(o);add(g,F,-38.6);
  add(rb(79.4,309.4,11,.8,BLK,.012),F,0,0,-10.4);add(rb(80,310,1.4,1.2,BLK,.012),F,0,0,-.5);add(rb(74.9,305.2,.12,1.4,TOPM,0),F,0,0,.9);
  cs.forEach((c,i)=>k.part('case',c,{zoom:14,at:i?undefined:[77.2*q,-60*q,-40*q],n:[.7,.1,.6]}))}
 /* brackets: an L of plate, fixed on the end with two screws */
 for(const e of[1,-1]){const g=G(),s=rect(80,22.5,1.6,0,0),h=new T.Path;h.absarc(0,-.15*q*e,2.5*q,0,Math.PI*2,true);s.holes.push(h);const p=k.ext(s,.8*q,EAR,.008);at(g,p,0,e*166.25,0);at(g,bx(80,1.1,11,EAR),0,e*155.6,-4.6);
  const f=side(F,[e>0?-1:1,0,0],[0,0,1],[0,e,0],[0,e*156.2,0]);for(const x of[-22.4,22.4]){const c=G();c.add(cy(2.9,.5,KN));at(c,cy(2.8,1.1,KN,{top:2}),0,0,.4);at(c,bx(2.6,.6,.12,HO),0,0,1.5);at(c,bx(.6,2.6,.12,HO),0,0,1.5);at(f,c,x,-5,0);k.part('ears',c,{zoom:8,n:[0,.6,1]})}
  at(F,g,0,0,.05);k.part('ears',g,{zoom:8,at:e>0?[0,166*q,0]:[0,-166*q,0]})}
 /* ===== fields on the panel ===== */
 const fld=(x,y,w,h,m=SH,z=.02)=>at(S,rb(w,h,.04,1,m,0),x,y,z);
 fld(7.4,100.4,58.5,30.1);fld(-30,47,13.3,38.4);fld(7.3,47,58.7,38.4);fld(-26.6,16.3,20,20.7);fld(-5.7,16.3,20,20.7);fld(20.9,16.3,31.5,20.7);fld(-19.5,-136.6,35,31.2);fld(17.8,-150.2,39,4);
 const frm=(x,y,w,h,r,t,m)=>{const s=rect(w,h,r);s.holes.push(rect(w-2*t,h-2*t,Math.max(.1,r-t),0,0,T.Path));at(S,k.ext(s,.06*q,k.mat(m,{roughness:.8}),0),x,y,.05)};
 frm(0,-19.8,73.3,42.1,1,.3,'#c9cccc');
 {const X=p=>(p-514)/12.3,Y=p=>155.2-(p-22)/12.3;ln(X(705),Y(325),X(654),Y(325));ln(X(913),Y(325),X(964),Y(325));ln(X(654),Y(325),X(654),Y(489));ln(X(964),Y(325),X(964),Y(489));ln(X(654),Y(489),X(964),Y(489))}
 /* ===== keys ===== */
 const lit=[],WH='#6f7271',TEAL='#0e4a43',RED='#4c130f',WK=M(WH,.6,0),L=(m,k0,b)=>lit.push([m,k0,b]);
 const key=(w,h,c)=>{const g=G();g.add(rb(w+.9,h+.9,.25,.8,HO,0));const b=rb(w,h,1.7,.5,M(c,.55,0),.018);at(g,b,0,0,.05);g.userData.b=b;return g};
 const K=(id,l,x,y,c=WH,opt={},w=8,h=4.4)=>{const g=key(w,h,c);P(id,g,x,y,{press:.03,...opt});if(l)L(g.userData.b,l,c)};
 /* raised guard: round corners at the top, open at the bottom */
 const guard=(x,y,w,h)=>{const s=new T.Shape,a=w/2,b=h/2,r=2.4,t=1.05,p=(u,v)=>[u*q,v*q];s.moveTo(...p(-a,-b));s.lineTo(...p(-a,b-r));s.quadraticCurveTo(...p(-a,b),...p(-a+r,b));s.lineTo(...p(a-r,b));s.quadraticCurveTo(...p(a,b),...p(a,b-r));s.lineTo(...p(a,-b));s.lineTo(...p(a-t,-b));s.lineTo(...p(a-t,b-r));s.quadraticCurveTo(...p(a-t,b-t),...p(a-r,b-t));s.lineTo(...p(-a+r,b-t));s.quadraticCurveTo(...p(-a+t,b-t),...p(-a+t,b-r));s.lineTo(...p(-a+t,-b));s.closePath();at(S,k.ext(s,1.9*q,KN,.012),x,y,0);at(S,bx(w-2,h-1.6,.05,HO),x,y-.4,.03)};
 for(const a of[[0,140.2,47.8,6.5],[-30,126.3,11.7,6.5],[24.1,126.3,23.8,6.5],[30.1,76.6,11.7,6.5],[-30,55.3,11.7,6.5],[-30,42.9,11.7,6.5],[13.5,-36.2,11.7,6.5],[-24.1,-79,23.8,6.5]])guard(...a);
 {const s=rect(12.3,12.3,2.4);s.holes.push(rect(10,10,1.3,0,0,T.Path));at(S,k.ext(s,1.9*q,KN,.012),-30.1,-137.7,0)}
 const CX=[-30,-18,-6,6.1,18.1,30.1];
 ['para','campw','test','bars','close','chr'].forEach((i,n)=>K(i,i,CX[n],139.1));[['std',TEAL],['k56'],['f1'],['atw'],['awb',RED],['abb',RED]].forEach(([i,c],n)=>K(i,i,CX[n],125.3,c));
 [['CAM',-11.9],['BPU',.2],['CCU',12.2]].forEach(([l,x])=>K('target',l,x,106.2));K('ov','ov',-11.9,92.5);K('dispb','disp',.2,92.5);K('menub','menu',12.2,92.5);K('cancel','',28.4,92.5);
 for(let i=0;i<5;i++)K('scene','s'+(i+1),CX[i],75.6);K('store','store',30.1,75.6,RED);
 K('config','config',-30,54.2);K('save','',-30,41.9,RED);K('on','on',-16.5,48.2);[['SLS',-7.1],['SHUTTER',4.9],['ECS',16.9]].forEach(([l,x])=>K('shutter',l,x,60.2));[['BG',-7.1],['SAT',4.9],['DETAIL',16.9]].forEach(([l,x])=>K('multi',l,x,36));
 K('flare','flare',13.5,-37.2);K('im','im',-30.1,-80);K('ai','ai',-18,-80);K('f2','f2',-6,-80);K('rel','rel',-6,-95.8);K('call','call',-30.1,-124.9,RED);K('f3','f3',-7.9,-124.9);K('panel','panel',-30.1,-137.7,WH,{},8,8);K('prev','prev',-7.9,-137.7,WH,{},8,8);
 /* coloured lines under some keys, in the colour of their light */
 for(const[x,y,c]of[[-30,135.3,'#d08a1c'],[-18,135.3,'#27a862'],[-30,121.3,'#2a9385'],[18.1,121.2,'#a8332b'],[30.1,121.3,'#a8332b'],[30.1,71.6,'#a8332b'],[-30.1,38.2,'#a8332b'],[-30.3,-84.1,'#27a862'],[-30.3,-128.4,'#a8332b'],[-30.3,-145.1,'#27a862']])at(S,bx(8,.9,.05,M(c,.8,0)),x,y,.06);
 /* up and down keys: narrow at the tip */
 const tri=(id,l,x,y,d)=>{const g=G(),sh=u=>{const s=new T.Shape,p=(a,b)=>[a*q,d*b*q],w=3.35-u,h=3.9-u,t=1.75-u*.6;s.moveTo(...p(-w+.9,-h));s.lineTo(...p(w-.9,-h));s.quadraticCurveTo(...p(w,-h),...p(w-.15,-h+.9));s.lineTo(...p(t,h-1.6));s.quadraticCurveTo(...p(t-.35,h),...p(0,h));s.quadraticCurveTo(...p(-t+.35,h),...p(-t,h-1.6));s.lineTo(...p(-w+.15,-h+.9));s.quadraticCurveTo(...p(-w,-h),...p(-w+.9,-h));s.closePath();return s};g.add(k.ext(sh(-.35),.2*q,HO,0));const b=k.ext(sh(.15),1.7*q,WK.clone(),.014);at(g,b,0,0,.05);P(id,g,x,y,{press:.03});L(b,l,WH)};
 for(const[id,a,b,x]of[['nd','nu','nd',-31],['cc','cu','cd',-1.3],['gain','gu','gd',31.1]]){tri(id,a,x,22.2,1);tri(id,b,x,11.7,-1)}
 /* ===== lamps ===== */
 const oval=(id,l,x,y,w,h,r,c='#4a4e50')=>{const o=rb(w,h,.45,r,M(c,.5,0),.006);P(id,o,x,y,{zoom:4},S,.02);L(o,l,c)};
 oval('scene','scl',-28.1,82.7,4.6,2,.95);oval('net','net',-19,-129.7,4.5,2.1,1);oval('alarm','alarm',-19,-135.8,4.5,2.1,1);oval('cable','cable',-19,-141.9,4.5,2.1,1);
 for(const[l,x]of[['ln',-21.6],['lc',-10.7],['lg',16.2]]){const o=cy(.95,.4,M('#4a4e50',.5,0));P('stdl',o,x,23.3,{zoom:4});L(o,l,'#4a4e50')}
 [['ee','EXT',-49.7],['ed','D EXT',-53.8],['ef','F DROP',-57.8],['','',-61.8]].forEach(([l,s,y])=>{const g=G(),o=rb(6.9,2.5,.2,.3,M('#5a5e60',.6,0),0);g.add(o);if(s){const m=RP.tx(s,1.95,{color:'#101314'});m.scale.x=.8;at(g,m,0,0,.3)};P('ext',g,10.2,y,{zoom:4});if(l)L(o,l,'#5a5e60')});
 /* ===== display windows ===== */
 const win=(id,key0,x,y,w,h)=>{const g=G();g.add(rb(w,h,.12,.5,HO,0));const s=k.screen((w-.9)*q,(h-.9)*q,Math.min(512,Math.round(w*17)),(c,W,H,st)=>{const u=st&&st.ui||S0();if(key0=='num')drawNum(c,W,H,u);else seg(c,W,H,disp(u)[key0],WIN[key0])});at(g,s,0,0,.2);P(id,g,x,y,{zoom:4.5})};
 win('adjw','adj',4.8,48.1,29.5,12);win('ndw','nd',-21.5,15,7.6,12);win('ccw','cc',-10.8,15,7.6,12);win('gainw','gain',16.2,15,15.1,12);win('num','num',-23.5,-58.1,21.9,21.1);win('irisw','iris',-23.7,-95.7,22.4,12.1);win('mbw','mb',-20,-110.9,29.8,12.1);
 /* ===== knobs: r at the foot, t at the top, h high ===== */
 const kn=(r,t,h,n=18,mark)=>{const g=G();at(g,cy(r+.25,.12,HO),0,0,0);const b=G();at(g,b,0,0,.3);b.add(cy(r-.3,h-.9,KN,{top:t-.12}));for(let i=0;i<n;i++){const a=i/n*2*Math.PI,o=bx(.6,.55,h-1,KN),m=(r+t)/2-.35;o.rotation.order='ZYX';o.rotation.z=a;o.rotation.y=-(r-t)/h;at(b,o,Math.cos(a)*m,Math.sin(a)*m,(h-1)/2)}at(b,cy(t-.12,.6,KN,{top:t-.6}),0,0,h-.9);at(b,ring(t-.85,t-1.05,.05,'#2a2d30'),0,0,h-.3);if(mark){const s=poly([[-.95,-1.6*mark],[.95,-1.6*mark],[0,1.9*mark]]);at(b,k.ext(s,.06*q,M('#eef0f0',.6,0),0),0,0,h-.3)}return g};
 P('select',kn(5,3.25,12.4),28.2,106,{turn:1});P('adjk',kn(5.6,4.05,12.2),27.7,48,{turn:1});P('asg',kn(5,3.25,12.4),-2.4,-58.3,{turn:1});
 [['#5e0f0b',-25],['#07452a',0],['#083f69',25.1]].forEach(([c,x])=>{for(const[id,y,r,t]of[['white',-6.5,5.55,4.15],['black',-29.5,4.65,3.45]]){const g=G();g.add(ring(6.35,r,.4,M(c,.55,0)));g.add(kn(r,t,9.3,16,t/3.6));P(id,g,x,y,{turn:1})}});
 for(const[id,y]of[['sens',-49.4],['coarse',-63.7]])P(id,(()=>{const g=G();g.add(ring(3.8,2.6,.3,HO));g.add(cy(2.5,4.9,KN,{top:2.4}));for(let i=0;i<14;i++){const a=i/14*2*Math.PI,o=bx(.3,.35,4.3,KN);o.rotation.z=a;at(g,o,Math.cos(a)*2.48,Math.sin(a)*2.48,2.3)}at(g,bx(.5,1,.08,LINE),0,1.75,4.9);return g})(),29,y,{turn:1,zoom:4});
 {const a0=-50*Math.PI/180,m=k.mesh(new T.RingGeometry(5.6*q,5.95*q,60,1,a0,280*Math.PI/180),k.mat(LINE,{roughness:.8}));at(S,m,29,-63.7,.08);for(const e of[-1,1]){const x=Math.cos(a0)*5.78*e,y=Math.sin(a0)*5.78,o=k.ext(poly([[-.75,1.1],[.75,1.1],[0,-1.3]]),.05*q,k.mat(LINE,{roughness:.8}),0);o.rotation.z=-e*.72;at(S,o,29+x,-63.7+y,.08)}}
 /* lines from the knobs to their names */
 {const X=p=>(p-526)/12.6,Y=p=>-155.2+(1961-p)/12.6;for(const[y,x1,x2]of[[200,280,444],[492,280,781]]){ln(X(211),Y(y-14),X(211),Y(y),.4);ln(X(211),Y(y),X(x1),Y(y),.4);ln(X(x2),Y(y),X(840),Y(y),.4);ln(X(840),Y(y),X(840),Y(y-14),.4)}}
 /* ===== USB cover ===== */
 {const g=G(),s=new T.Shape,p=(a,b)=>[a*q,b*q];s.moveTo(...p(-3.8,-10.6));s.quadraticCurveTo(...p(-3.8,-11.8),...p(-2.6,-11.8));s.lineTo(...p(2.6,-11.8));s.quadraticCurveTo(...p(3.8,-11.8),...p(3.8,-10.6));s.lineTo(...p(3.8,8));s.absarc(0,8*q,3.8*q,0,Math.PI,false);s.closePath();g.add(k.ext(s,.8*q,DK('#1b1d20',.8),.012));at(g,rb(3.6,5.4,1.1,.9,DK('#1b1d20',.8),.01),-3.6,-6.4,0);at(g,bx(.12,4.6,.1,HO),-1.75,-6.4,1.1);
  const u=(a,b,c,d)=>ln(a,b,c,d,.25,g,.86,'#6d7274');u(0,-2,0,5);u(0,-.6,-1.45,1.2);u(-1.45,1.2,-1.45,2.4);u(0,.6,1.5,2.4);u(1.5,2.4,1.5,3.6);at(g,cy(.8,.06,'#6d7274'),0,-2.6,.84);at(g,cy(.6,.06,'#6d7274'),-1.45,2.4,.84);at(g,bx(1,1,.06,'#6d7274'),1.5,3.8,.86);at(g,k.ext(poly([[-.65,4.9],[.65,4.9],[0,6.3]]),.05*q,k.mat('#6d7274'),0),0,0,.84);P('usb',g,-29.1,102.3,{zoom:5})}
 /* ===== printing ===== */
 tx('RCP-3100',28.4,148.3,3.1);
 for(const a of[['PARA',145,292],['CAM PW',293,292],['TEST',440,292],['BARS',587,292],['CLOSE',735,292],['CHARACTER',883,292],['AUTO  SETUP',809,324],['STANDARD',146,463],['5600K',293,463],['ATW',588,463],['WHITE',735,463],['BLACK',882,463],['MENU  CONTROL',599,541],['CAM',367,681],['BPU',515,681],['CCU',661,681],['SELECT',861,725],['OVERLAY',366,846],['DISP',513,846],['MENU',661,846],['CANCEL',861,846],['SCENE FILE',328,914],['1',144,1055],['2',292,1055],['3',440,1055],['4',587,1055],['5',735,1055],['STORE',882,1073],['CONFIG',145,1320],['SAVE',145,1484],['ON',311,1392],['SLS',426,1245],['SHUTTER',574,1245],['ECS',719,1245],['BLACK\nGAMMA',427,1556,5.4],['SATURA\nTION',574,1556,5.4],['DETAIL',720,1541],['ND',247,1837],['CC',380,1837],['MASTER  GAIN',714,1837]])A(a[0],a[1],a[2],a[3]?2.7:2.85);
 for(const[s,px]of[['MASTER',643],['SUB',790]]){A(s,px,1882,2.05);frm((px-514)/12.3,3.8,9.8,2.5,.3,.2,LINE)}
 for(const a of[['WHITE',364,200,4],['BLACK/FLARE',452,492,4],['RCP ASSIGN',496,846,3],['SENS',889,709,3],['CLOSE',845,886,2.3],['OPEN',935,886,2.3],['COARSE',889,917,3],['IRIS/MB\nACTIVE',148,1104,2.6],['AUTO\nIRIS',300,1104,2.6],['IRIS',228,1310,2.7],['RELATIVE',449,1272,2.7],['MASTER BLACK',272,1499,2.7],['CALL',150,1649,2.6],['PANEL\nACTIVE',147,1872,2.6],['NETWORK',298,1680,2.5],['ALARM',287,1756,2.5],['CABLE',287,1832,2.5],['PREVIEW',425,1832,2.6]])D(...a);
 at(S,cy(.85,.06,HO),18.5,-80.5,.03);
 /* ===== lever: a round-backed block with a slot, and a stick with a ring ===== */
 {const X0=5.95,X1=32.65,Y0=-139.7,Y1=-84.4,Rr=44.9,YC=(Y0+Y1)/2,nx=76,ny=158,v=[],ix=[],H=(x,y)=>{const a=Math.sqrt(Rr*Rr-(y-YC)*(y-YC))-Rr+10.4,yy=Math.max(0,Math.abs(y-YC)-17),u=Math.hypot(x-17.9,yy);return Math.max(.1,u<7.8?Math.max(Math.min(1,a),a-9.4*Math.sqrt(1-(u/7.8)**2)):a)};
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){const x=X0+(X1-X0)*i/nx,y=Y0+(Y1-Y0)*j/ny;v.push(x*q,y*q,H(x,y)*q)}
  for(let j=0;j<ny;j++)for(let i=0;i<nx;i++){const a=j*(nx+1)+i;ix.push(a,a+1,a+nx+2,a,a+nx+2,a+nx+1)}
  const ge=new T.BufferGeometry;ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.setIndex(ix);ge.computeVertexNormals();const g=G();g.add(k.mesh(ge,DK('#26282a',.6)));
  for(const x of[X0,X1]){const p=[[Y0,0]];for(let j=0;j<=40;j++){const y=Y0+(Y1-Y0)*j/40;p.push([y,Math.max(.05,Math.sqrt(Rr*Rr-(y-YC)*(y-YC))-Rr+10.4)])}p.push([Y1,0]);const o=k.ext(poly(p),.1*q,DK('#26282a',.6),0);o.rotation.set(Math.PI/2,Math.PI/2,0);const w=G();w.add(o);at(g,w,x-(x==X1?.1:0),0,0)}
  P('lever',g,0,0,{zoom:7,at:[17.8*q,-90*q,8*q]});
  const lat=(p,m,seg=72)=>{const e=new T.LatheGeometry(p.map(a=>new T.Vector2(a[0]*q,a[1]*q)),seg);e.rotateX(Math.PI/2);return k.mesh(e,m)},J=DK('#1b1d1f',.72),st=G();
  st.add(lat([[3.4,0],[3.4,11.6],[6.9,11.7],[6.9,12.4],[14.1,22.8],[14.3,23.4],[14.3,24],[17,24]],J));st.add(lat([[17.2,31.2],[17.55,31.8],[17.55,53.6],[17.2,55.6],[16.4,56.5],[14.5,56.8],[5.3,57]],J));at(st,cy(16.9,.8,HO),0,0,30.7);
  {const o=cy(1.1,.2,HO);o.rotation.y=.96;at(st,o,9.6,0,16.7)}
  at(st,cy(5.3,.05,HO),0,0,56.7);at(st,ring(5.25,4.1,.45,J),0,0,56.5);at(st,cy(4.05,.5,DK('#25282b',.6)),0,0,56.6);at(st,bx(.45,2.9,.06,LINE),0,2.3,57.15);
  for(const[x,y,r]of[[0,6.5,.62],[-4.5,4.75,.42],[4.5,4.75,.42],[-6.5,.45,.42],[6.5,.45,.42],[-5,-4.1,.62],[5,-4.1,.62]])at(st,cy(r,.06,LINE),x,y,57);
  at(st,cy(2.05,.06,DK('#0e0f10',.5)),0,-10.55,56.95);
  P('lever',st,17.8,-112.1,{zoom:7,at:[0,8*q,57*q]});
  const r=G();r.add(lat([[14,24],[17.1,24],[17.35,24.4],[17.35,30.7],[17.1,31.1],[14,31.1]],J));for(let i=0;i<80;i++){const a=i/80*2*Math.PI,o=bx(.5,.7,6.4,J);o.rotation.z=a;at(r,o,Math.cos(a)*17.3,Math.sin(a)*17.3,27.55)}at(st,r,0,0,0);k.part('ring',r,{turn:1,zoom:6,n:[-.6,0,.8],at:[-17*q,0,27.5*q]})}
 /* ===== connector face, slanted ===== */
 {const R=side(F,[-1,0,0],[0,.1888,.982],[0,.982,-.1888],[0,95.5,-49.85]),g0=[0,-.75,.8],B=(id,o,x,y,opt={})=>P(id,o,x,y,{n:g0,...opt},R,.1);
  at(R,rb(70.2,27.2,.1,.6,M('#7d8486',.5,.5),0),0,2.2,0);{const s=rect(73.6,30.4,.8,0,2);s.holes.push(rect(70.2,27.2,.6,0,2.2,T.Path));at(R,k.ext(s,1.1*q,GREY,.006),0,0,0)}
  const t=(s,x,y,h)=>{const m=RP.tx(s,h,{color:'#1c2022'});m.scale.x=.84;at(R,m,x,y,.3)},l=(a,b,c,d,w=.3)=>ln(a,b,c,d,w,R,.2,'#1c2022');t('REMOTE',-17.3,13.2,2.7);l(-33,13,-25.7,13,.45);l(-8.3,13,-1,13,.45);t('CCU/CNU',-28.6,-8.4,2.7);t('EXT I/O',17.5,-8.4,2.8);
  {const g=(x,y)=>{l(x-.9,y-.75,x+.9,y-.75);l(x-.9,y+.75,x+.9,y+.75);l(x-.9,y-.75,x-.9,y+.75);l(x+.9,y-.75,x+.9,y+.75)};g(-9,-5.9);g(-11.7,-9.4);g(-6.3,-9.4);l(-12,-7.6,-6,-7.6);l(-9,-6.6,-9,-7.6);l(-11.7,-7.6,-11.7,-8.6);l(-6.3,-7.6,-6.3,-8.6)}
  {const g=G();g.add(k.tube(6.1*q,6.1*q,4.75*q,5*q,NI));at(g,ring(6.6,5.2,.9,NI),0,0,0);at(g,cy(4.8,3.6,M('#101214',.7)),0,0,0);at(g,bx(1.4,1.3,1.4,M('#101214',.7)),0,5,3.4);for(const[x,y]of RP.PIN8){const X=x*3.7,Y=y*3.7;at(g,ring(.72,.45,.1,GOLD),X,Y,3.6);at(g,cy(.45,.05,HO),X,Y,3.6)}B('ccu',g,-27.6,1.5,{zoom:5});for(const[x,y]of[[-32.4,8.1],[-22,-5.2]]){const c=G();c.add(cy(1.9,.7,NI,{top:1.5}));at(c,bx(1.9,.45,.1,HO),0,0,.7);at(c,bx(.45,1.9,.1,HO),0,0,.7);at(R,c,x,y,.1)}}
  B('lan',rj(16,13.8),-9,3.6,{zoom:5});B('extio',ds(18.6,10.6,9,12.4),17.5,4,{zoom:5});
  /* step in front of it: ground hole */
  const g=G(),gb=side(F,[-1,0,0],[0,1,0],[0,0,-1],[0,0,-33.4]);g.add(ring(2.6,1.5,.15,NI));g.add(cy(1.5,.12,HO));P('ground',g,23.4,147,{zoom:5,n:[0,.35,1]},gb,.15)}
 /* ===== end with the arrows, other end, back ===== */
 {const E=side(F,[-1,0,0],[0,0,1],[0,1,0],[0,154.85,0]),B=side(F,[1,0,0],[0,0,1],[0,-1,0],[0,-154.85,0]),N=side(F,[-1,0,0],[0,1,0],[0,0,-1],[0,0,-66.95]);
  for(const e of[-1,1]){at(E,cy(1.6,.1,M('#4d5456',.7)),e*33,-14.3,.05);at(E,cy(1.75,.55,NI,{top:1.2}),e*33,-19.2,0);at(E,bx(11.9,1.6,.3,HO),e*22,-11.4,.05);const l=(a,b,c,d)=>ln(e*22+a,b,e*22+c,d,.3,E,.15,'#33393b');l(-.5,-21.3,-.5,-18.6);l(.5,-21.3,.5,-18.6);l(-1.2,-19.2,0,-17.9);l(1.2,-19.2,0,-17.9);at(B,cy(1,.1,HO),e*22.4,-14.3,.05);
   const s=G();s.add(cy(3,.5,NI));at(s,bx(2.6,.6,.12,HO),0,0,.5);at(s,bx(.6,2.6,.12,HO),0,0,.5);at(N,s,e*23,76,0)}
  const s=G();s.add(cy(3.4,.4,NI));at(s,cy(2.6,.8,NI,{top:2}),0,0,.3);at(s,bx(2.8,.6,.12,HO),0,0,1.1);at(s,bx(.6,2.8,.12,HO),0,0,1.1);at(B,s,0,-53.6,0);
  const nd=RP.tx('NO DETAILS IN THE MANUAL',4.6,{color:'#3a4143'});at(N,nd,0,-20,.12)}
 /* ===== lamps follow the working copy ===== */
 const COL={y:'#ffb224',b:'#8ea6ff',g:'#35e07c',r:'#ff4532',t:'#2fd8c2',w:'#ffd59a'};
 k.screens.push(s=>{const u=s&&s.ui||S0(),Lp=lamps(u);for(const[m,key,base]of lit){const f=Lp[key],c=f?COL[f[0]]:base;m.traverse(o=>{if(!o.isMesh||!o.material.emissive)return;o.material.color.set(c).convertSRGBToLinear();if(f)o.material.color.multiplyScalar(.12);o.material.emissive.set(f?c:'#000000').convertSRGBToLinear();o.material.emissiveIntensity=f?.62:0})}});
}

const url='https://www.avbroadcast.fr/media/productfile/s/o/sony-rcp-3100-manual.pdf';
Guide({title:'Sony RCP-3100',maker:'Sony',intro:'Remote control panel for Sony studio cameras. The person at this panel sets the iris, colours and gain of a camera from the control room. Click any part to see what it does.',example:'lever',
 manual:{name:'RCP-3100 operating instructions (PDF)',url,date:'Sony, 2018, 5-001-747-11 (1). This copy is hosted by AV Broadcast, a dealer',note:'The product pictures were used only to check the shape and colours of the 3D model.'},
 groups:[{id:'cam',n:'Camera and panel',zoom:7},{id:'menu',n:'Menu control',zoom:6},{id:'func',n:'Scene files and functions',zoom:7},{id:'filt',n:'Filters and gain',zoom:5},{id:'col',n:'White and black balance',zoom:6},{id:'iris',n:'Iris, master black and camera number',zoom:7},{id:'stat',n:'Control and status',zoom:5},{id:'conn',n:'Connections on the back',zoom:6},{id:'unit',n:'Case and mounting',zoom:13}],
 views:{three:{n:'Overview',az:-26,el:10,d:24,t:[0,5.9,0]},front:{n:'Front',az:0,el:0,d:23,t:[0,5.9,0]},up:{n:'Upper half',az:0,el:0,d:12,t:[0,8.6,0]},low:{n:'Lower half',az:0,el:0,d:12.5,t:[0,3.3,0]},side:{n:'Side',az:90,el:0,d:23.5,t:[0,5.9,0]},rear:{n:'Back',az:180,el:0,d:23.5,t:[0,5.9,0]},con:{n:'Connectors',az:180,el:62,d:7,t:[0,9.1,-1.4]}},
 center:[0,5.9,0],floor:-.07,dist:24,controls,build,start:{n:'Pick a part',what:'Drag to turn the panel. Click a button, knob or connector to read what it does. The buttons below the panel show each half, the back and the connectors.'},
 tasks:[
 {n:'Make the picture brighter or darker',say:'exposure, too dark, too bright, iris, open iris, helderheid, te donker, te licht, belichting',steps:['Check that IRIS/MB ACTIVE is lit.','Turn AUTO IRIS off.','Move the IRIS lever.'],c:['lever','im','ai'],go:'act:iris',p:10},
 {n:'Change the gain',say:'lower gain, raise gain, noise, iso, sensitivity, gain verlagen, ruis',steps:['Check that PANEL ACTIVE is lit.','Press the MASTER GAIN up or down button. The display shows dB.'],c:['gain','gainw'],go:'act:dark',p:9},
 {n:'Let the camera set the iris',say:'auto iris, automatic exposure, automatisch diafragma',steps:['Press AUTO IRIS so that it lights.','Use the lever to fine-tune it.'],c:['ai','lever'],go:'act:ai',p:10},
 {n:'Close the iris',say:'black picture, cap, fade to black, diafragma dicht, zwart beeld',steps:['Press CLOSE. Press it again to go back.'],c:['close'],go:'act:cls',p:7},
 {n:'Make the black level higher or lower',say:'master black, pedestal, black level, zwartniveau, contrast',steps:['Check that IRIS/MB ACTIVE is lit.','Turn the ring on the lever.'],c:['ring','mbw','im'],go:'act:mb',p:10},
 {n:'Set the white balance',say:'colours wrong, too blue, too yellow, awb, atw, witbalans, kleur klopt niet',steps:['Point the camera at something white.','Press AUTO SETUP WHITE and wait until the light goes out.','To do it by hand, turn the WHITE knobs. For a balance that follows the light, press ATW.'],c:['awb','white','atw'],go:'act:awb',p:[7,9]},
 {n:'Set the black balance',say:'abb, black balance, dark parts coloured, zwartbalans',steps:['Press AUTO SETUP BLACK and wait until the light goes out.','To do it by hand, turn FLARE off and turn the BLACK/FLARE knobs.'],c:['abb','black','flare'],go:'act:abb',p:[7,8,9]},
 {n:'Correct flare',say:'milky blacks, flare balance, light in lens, strooilicht',steps:['Press FLARE so that it lights.','Turn the BLACK/FLARE knobs.'],c:['flare','black'],go:'act:flare',p:9},
 {n:'Change the shutter',say:'shutter speed, flicker, motion blur, sluitertijd, flikkeren',steps:['Press SHUTTER, SLS or ECS.','Turn the adjustment knob to the value.','Press ON to turn it on or off.'],c:['shutter','adjk','on'],go:'act:SHUTTER',p:8},
 {n:'Change sharpness, colour strength or black gamma',say:'detail, saturation, sharper, softer, scherpte, verzadiging, kleur sterker',steps:['Press DETAIL, SATURATION or BLACK GAMMA.','Turn the adjustment knob. ON turns the function on or off.'],c:['multi','adjk','on'],go:'act:DETAIL',p:8},
 {n:'Change the ND or colour filter',say:'neutral density, filter wheel, cc filter, grijsfilter, filterwiel',steps:['If the ND and CC buttons are not lit, press one once to take control.','Press up or down.'],c:['nd','cc'],go:'act:filters',p:[8,9]},
 {n:'Save the picture settings',say:'store scene file, save look, preset, scene opslaan, instellingen bewaren',steps:['Press STORE. It blinks.','Press 1 to 5.'],c:['store','scene'],go:'act:scsave',p:8},
 {n:'Use saved picture settings',say:'recall scene file, load look, scene oproepen',steps:['Check that STORE does not blink.','Press the number of the scene file.'],c:['scene'],go:'act:s2',p:8},
 {n:'Control another camera',say:'switch camera, select camera 2, rcp assign, andere camera kiezen',steps:['The panel must be in MCS mode or PC Control mode.','Hold RCP ASSIGN until the number blinks.','Turn it to the number and hold it again.'],c:['asg','num'],go:'act:assign',p:10},
 {n:'Find out why the panel does not react',say:'does not work, no control, buttons dead, werkt niet, reageert niet, storing',steps:['Check that PANEL ACTIVE is lit. Press it to take control.','If CONFIG is lit, hold it to leave the settings. If it blinks, the web menu has control. Hold it to take over.','For the iris and master black, IRIS/MB ACTIVE must be lit.','Look at NETWORK, ALARM and CABLE.'],c:['panel','config','im','alarm'],go:'act:lock',p:[6,11,13,20]},
 {n:'Turn a camera on',say:'camera power, start camera, camera aanzetten',steps:['When CAM PW blinks slowly, press it.','It blinks fast while the camera starts, and stays lit when it is ready.'],c:['campw'],go:'act:campwr',p:7},
 {n:'Show colour bars',say:'bars, test signal, kleurenbalk',steps:['Press BARS. Press it again to stop.'],c:['bars','test'],go:'act:bars',p:7},
 {n:'Open the menu of the camera or CCU',say:'camera menu, ccu menu, cameramenu',steps:['Press CAM, BPU or CCU.','Press MENU. The menu shows on the video output of that device.','Turn SELECT to move and press it to choose. CANCEL goes back.'],c:['target','menub','select','cancel'],go:'act:CAM',p:7},
 {n:'Call the camera operator',say:'call button, talk, attention, cameraman roepen, oproep',steps:['Press CALL. The tally lamp of the camera changes.'],c:['call'],go:'act:call',p:11},
 {n:'See which camera is on air',say:'tally, red light, on air, rood licht',steps:['Look at the camera number. A red background is a red tally signal.'],c:['num'],go:'act:tally',p:10},
 {n:'Connect the panel to one CCU with a cable',say:'legacy, cca-5, ccu aansluiten, kabel',steps:['Connect CCU/CNU REMOTE to the CCU with a CCA-5 cable.','Set item 01 to 0, Legacy. The CCU must be in Legacy mode too.'],c:['ccu'],go:'CFG|1',p:[3,14]},
 {n:'Connect the panel over a network',say:'ip address, lan, bridge, mcs, poe, netwerk, ip adres instellen',steps:['Set item 01 to 1, Bridge, for one CCU, or to 2, MCS, for a system with a master.','Set items 02, 03 and 04: address, subnet mask and gateway.','For Bridge, set the address of the CCU in item 08. For MCS, set the master in item 07 and the RCP number in item 05.','Restart all camera systems.'],c:['lan'],go:'CFG|2.1',p:[3,5,14]},
 {n:'Open the settings in a browser',say:'web menu, chrome, web access, browser, webmenu',steps:['Set item 99 to 1 and press SAVE. Hold CONFIG to store it.','On a PC in the same network, open the address of the panel in Google Chrome.'],c:['config','lan'],go:'act:webon',p:17},
 {n:'Give a button another job',say:'assign, custom button, f1, f2, f3, shortcut, knop instellen',steps:['Open the web menu, Switch Assignment. Set Configuration Mode to ON.','Choose the job for F1, F2, F3, BLACK GAMMA or SATURATION and click Apply.'],c:['f1','f2','f3','multi'],go:'WEB|3',p:[18,21]},
 {n:'Make the lights brighter or dimmer',say:'led brightness, dimmer, backlight, button light, helderheid lampjes, dimmen',steps:['Hold CONFIG and choose item 12.','Choose the sub item with the CC buttons: 1 all, 2 backlight, 3 buttons, 4 tally, 5 other.','Turn the knob, press SAVE and hold CONFIG.'],c:['config'],go:'CFG|12.1',p:15},
 {n:'Change or turn down the sounds',say:'volume, beep, call sound, button sound, geluid zachter, piep uit',steps:['Hold CONFIG and choose item 11.','Choose the sound or volume with the CC buttons.','Turn the knob, press SAVE and hold CONFIG.'],c:['config','call'],go:'CFG|11.1',p:15},
 {n:'Make the iris lever less or more sensitive',say:'iris range, lever sensitivity, too sensitive, gevoeligheid hendel',steps:['For relative mode, choose item 13, sub item 1: 1/4, 1/2 or 1/1.','For absolute mode, set the ends with COARSE and SENS.'],c:['rel','sens','coarse'],go:'CFG|13.1',p:[10,15]},
 {n:'Save the settings on a PC',say:'backup, restore, copy to other panel, instellingen opslaan, kopie',steps:['Open the web menu, Backup and Restore. Set Configuration Mode to ON.','Click Save To PC. Use Load To RCP to put them back.'],go:'WEB|6',p:19},
 {n:'Go back to the factory settings',say:'reset, default, fabrieksinstellingen',steps:['Hold CONFIG and choose item 50. Choose sub item 1, 2 or 3.','Turn the knob to 0050 and press SAVE.'],c:['config','save'],go:'act:factory',p:16}],
 menus:{frame:'menu.html',title:'Buttons, displays and settings',intro:'Practise here before you change a real panel. The buttons, lamps and settings work as the manual describes.',tabs},
 modelNote:'The 3D model is built to Sony\'s drawings on pages 6, 11 and 23: 80 mm wide, 355 mm high with the brackets and 125 mm deep with the lever.',
 unsure:['The plain back and sides. The manual draws them without details, and we found no photo. A label or extra holes may be missing.','The colour of buttons when they are lit, except PARA, CAM PW, STANDARD, CCU, MENU, scene file 1, SHUTTER, the ND and CC buttons, IRIS/MB ACTIVE and PANEL ACTIVE. Those come from Sony\'s product picture. The others are cream or red in the model.','The bottom of the slot under the lever. Sony\'s drawings show its outline, not its depth.','The contacts inside the connectors.'],
 gaps:['The manual does not explain the words MASTER and SUB under the MASTER GAIN display, the small hole above the lever, or the marks and round spot on top of the lever.',
 'The displays for the iris, master black and most functions are blank in the practice copy. Their values come from the camera, and the manual does not give them.',
 'The manual gives no range or start value for the date and time, and no factory jobs for F1, F2 and F3.',
 'The factory backlight is 1 in the list for the panel (page 15) and 50 in the list for the web menu (page 21). The lowest LED brightness is 1 on the panel and 0 in the web menu.',
 'The web menu has seven pages. The manual draws two: Switch Assignment, and Backup and Restore. The practice copy shows the others as a plain list.',
 'The manual does not say what the other displays and lamps do during configuration mode. The practice copy leaves the other displays blank.',
 'Page 11 gives 10BASE-T and 100BASE-TX for the network. Page 23 adds 1000BASE-T.'],
 sources:[{n:'Dealer photos of the RCP-3100, front and connectors (AV Broadcast)',url:'https://www.avbroadcast.fr/sony-rcp-3100-panneau-controle.html'}]});
}
