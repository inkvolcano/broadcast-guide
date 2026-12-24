/* Sony MSU-1500 and MSU-1000. Source: Operation Manual, 1st Edition (Revised 7), Sony. Printed page = PDF page. */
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

const A=['msu1500'],B=['msu1000'],F=n=>'paint:'+PN.indexOf(n);
const RUN=[['Lit','It is working'],['Off','Ready'],['Flashes','You stopped it. Press again to end the flashing']],FN='You can give this button another job in SW Customize.',HOLD='Hold a button to keep going.',OFFB=[['Lit','The function is off'],['Off','The function is on']],SERVO=[['Lit','The panel controls the filter'],['Off','The camera controls it. Press once to take control']];
const fn=(id,n,what,x={})=>({id,n:n+' button',label:n,g:'func',what,use:FN,p:11,...x});
const controls=[
/* whole system */
{id:'all',n:'ALL button',label:'ALL',g:'cam',what:'Makes a button work for all cameras at once. Press ALL, it flashes, then press a button in the same grey area.',use:'Press ALL again to cancel. You cannot save a scene file in this way.',p:10,k:'all cameras together every camera alle cameras tegelijk'},
{id:'std',n:'STANDARD button',label:'STANDARD',g:'cam',what:'Puts the camera in its standard state.',use:'Press it again while it is lit to undo this.',p:10,k:'reset reference default standaard'},
{id:'campw',n:'CAM PW button',label:'CAM PW',g:'cam',what:'Gives the camera head power from the CCU.',pos:[['Lit','The camera has power'],['Flashes slowly','No power. Press to turn the camera on'],['Flashes fast','The camera is starting up'],['Off','No power, and pressing does not help']],p:10,k:'camera power on off aan uit'},
{id:'vfpw',n:'VF PW button',label:'VF PW',g:'cam',what:'Turns the power of the viewfinder of the camera on and off.',p:10,k:'viewfinder power zoeker'},
{id:'test',n:'TEST1, TEST2 and BARS buttons',label:'TEST1 / TEST2 / BARS',g:'cam',what:'Make the camera send a test signal or colour bars.',use:'BARS comes first. Turn BARS off to use TEST1 or TEST2.',p:10,k:'color bars test signal kleurenbalk'},
{id:'close',n:'CLOSE button',label:'CLOSE',g:'cam',what:'Closes the iris of the lens. Press it again to go back.',use:'With automatic iris on, the IRIS window shows CLS. With automatic iris off, it shows the iris value.',p:10,k:'iris close cap black diafragma dicht'},
{id:'asb',n:'Button without text in AUTO SETUP',g:'cam',what:'The drawings show this button. The manual does not say what it does.',p:[9,10]},
{id:'ashue',n:'SKIN DTL AUTO HUE button',label:'SKIN DTL AUTO HUE',g:'cam',what:'Chooses the automatic setting of the skin colour for skin detail. Then press START/BREAK.',p:11,k:'auto setup skin hue'},
{id:'aslev',n:'LEVEL button',label:'LEVEL',g:'cam',what:'Chooses the automatic level setup. Then press START/BREAK.',p:11,k:'auto setup level'},
{id:'asgo',n:'START/BREAK button',label:'START/BREAK',g:'cam',what:'Starts or stops the automatic setup that you chose with SKIN DTL AUTO HUE or LEVEL.',use:'It also stops the automatic white and black balance. A flashing button means that it was stopped. Press again to end the flashing.',p:11,k:'auto setup start stop'},
{id:'awb',n:'AUTO SETUP WHITE button',label:'WHITE',g:'cam',what:'Starts the automatic white balance.',pos:RUN,p:11,k:'awb white balance witbalans'},
{id:'abb',n:'AUTO SETUP BLACK button',label:'BLACK',g:'cam',what:'Starts the automatic black balance.',pos:RUN,p:11,k:'abb black balance zwartbalans'},
/* functions */
fn('f_knee','KNEE OFF','Turns the knee off. The knee keeps detail in very bright parts.',{pos:OFFB,go:F('Knee'),k:'highlights bright parts knee'}),
fn('f_dtl','DETAIL OFF','Turns detail off. Detail makes edges sharper.',{pos:OFFB,go:F('Detail'),k:'sharpness edges scherpte'}),
fn('f_wc','WHITE CLIP OFF','Turns the white clip off.',{m:B,pos:OFFB,go:F('White Clip'),k:'clip limit highlights'}),
fn('f_gam','GAMMA OFF','Turns the gamma off.',{m:B,pos:OFFB,go:F('Gamma'),k:'gamma curve'}),
fn('f_chr','CHROMA OFF','Turns the chroma off.',{m:B,pos:OFFB,k:'colour chroma black and white kleur uit'}),
fn('f_mtx','MATRIX OFF','Turns the linear matrix off.',{m:B,pos:OFFB,go:F('Matrix'),k:'linear matrix colour'}),
fn('f_sdm','SD MATRIX OFF','Turns the matrix of the SD output off.',{m:B,pos:OFFB,k:'sd matrix'}),
fn('f_sdd','SD DETAIL OFF','Turns the detail of the SD output off.',{m:B,pos:OFFB,k:'sd detail'}),
fn('f_kap','KNEE APT','Turns the knee aperture on.',{m:B,k:'knee aperture'}),
fn('f_ksat','KNEE SAT','Turns the knee saturation on.',{m:B,go:F('Knee Saturation'),k:'knee saturation colour highlights'}),
fn('f_ak','AUTO KNEE','Turns the automatic knee on.',{m:B,go:F('Knee'),k:'automatic knee highlights'}),
fn('f_lks','LOW KEY SAT','Turns the low key saturation on.',{m:B,go:F('Low Key Saturation'),k:'low key saturation dark colours'}),
fn('f_mono','MONO COLOR','Turns the mono colour function on.',{m:B,go:F('Mono Color'),k:'sepia single colour'}),
fn('k56','5600K','Turns on an electronic colour correction. The manual only calls it colour temperature correction.',{p:[11,12],k:'color temperature daylight kleurtemperatuur'}),
fn('skin','SKIN DETAIL','Turns skin detail on: sharpness for one colour range, such as faces.',{p:[11,12],k:'skin softer face huid',go:F('Skin DTL')}),
fn('gate','GATE','Shows in the picture where skin detail or the multi matrix works.',{p:[11,12],k:'gate marker area'}),
fn('sat','SATURATION','Turns the saturation function on.',{p:[11,12],k:'colour strength verzadiging kleur',go:F('Saturation')}),
fn('bg','BLACK GAMMA','Turns the black gamma on. It changes the dark parts of the picture.',{p:[11,12],k:'shadows gamma dark parts',go:F('Black Gamma')}),
fn('chr','CHARACTER','Shows text in the picture. From the factory this is text from the CNU.',{use:'You can change it to text from the CCU. Then each press goes to the next page, and holding it goes to the last page and turns the text off. '+FN,p:[11,12],k:'text information overlay tekst'}),
{id:'spare',n:'Spare buttons',label:'Spare buttons',g:'func',m:A,what:'Three buttons without text. They do a job of your choice.',use:'Choose the job in SW Customize.',p:[11,31],k:'assignable custom function vrij toewijsbaar',go:'swcust'},
{id:'spare',n:'Spare buttons',label:'Spare buttons',g:'func',m:B,what:'Buttons without text. They do a job of your choice. The manual counts nine.',use:'Choose the job in SW Customize.',p:[11,31],k:'assignable custom function vrij toewijsbaar',go:'swcust'},
/* menu */
{id:'lcd',n:'LCD with touch panel',label:'Touch screen',g:'menu',what:'Shows the menus. Touch the buttons and tabs to use them.',p:12,k:'screen display menu scherm',go:'custompaint'},
{id:'knobs',n:'Adjustment knobs',label:'Four knobs',g:'menu',what:'Change the four values at the bottom of the screen, or choose from a list.',p:12,k:'encoder value change',go:F('White')},
{id:'m_scene',n:'SCENE button',label:'SCENE',g:'menu',what:'Opens the screen with all 32 scene files. Press it again to close it.',p:[12,67],k:'preset look scene file menu',go:'scene'},
{id:'m_func',n:'FUNCTION button',label:'FUNCTION',g:'menu',what:'Opens the Function menu. It shows how well the optical signal arrives.',use:'On the MSU-1500 it also has the choice of the monitor signals.',p:[12,66],k:'optical level pix wf menu',go:'func'},
{id:'m_blank',n:'MODE button without text',g:'menu',what:'The drawings show this button. The manual does not say what it does.',p:12},
{id:'m_multi',n:'MULTI button',label:'MULTI',g:'menu',what:'Opens the Multi menu, to link the white balance of cameras and to show text from the CNU.',p:[12,65],k:'master subordinate link white balance',go:'multi'},
{id:'m_config',n:'CONFIG button',label:'CONFIG',g:'menu',what:'Opens the Configuration menu, for the settings of the cameras, the CCUs and this panel.',p:[12,56],k:'settings setup engineer mode instellingen',go:'config'},
{id:'m_maint',n:'MAINTENANCE button',label:'MAINTENANCE',g:'menu',what:'Opens the Maintenance menu, for the technical adjustment of the camera, lens and CCU.',p:[12,49],k:'shading phase service onderhoud',go:'maint'},
{id:'m_file',n:'FILE button',label:'FILE',g:'menu',what:'Opens the File menu, to save, load and copy files with settings.',p:[12,47],k:'reference lens scene file memory stick bestand',go:'file'},
{id:'m_paint',n:'PAINT button',label:'PAINT',g:'menu',what:'Opens the Paint menu, with all picture settings.',p:[12,39],k:'paint picture settings colour beeldinstellingen',go:'paint'},
{id:'m_cp',n:'CUSTOM PAINT button',label:'CUSTOM PAINT',g:'menu',what:'Opens your own Paint menu, with the picture settings that you use most.',use:'Choose what is in it with Menu Customize.',p:[12,32],k:'custom paint shortcut favourites',go:'custompaint'},
/* scene files, card */
{id:'scene',n:'SCENE FILES buttons 1 to 5',label:'SCENE FILES 1 to 5',g:'look',what:'Read a scene file: a set of stored picture settings.',use:'What a scene file holds depends on the camera. For files 6 to 32, use the SCENE button.',p:13,k:'recall preset look oproepen',go:'act:s1'},
{id:'scenew',n:'Scene file number window',g:'look',what:'Shows the number of the scene file that you chose.',p:13,k:'scene number display'},
{id:'store',n:'STORE button',label:'STORE',g:'look',what:'Saves a scene file. Press STORE, it flashes, then press a number.',use:'Press STORE again to cancel.',p:13,k:'save scene file opslaan',go:'act:store'},
{id:'slot',n:'Memory Stick Duo slot, under the cover',label:'Memory Stick Duo',g:'look',what:'Holds a card to save and load files. Open the cover and push the card in until it clicks.',use:'Sony tested cards up to 8 GB. To take it out, check that the lamp is not red and push the card lightly.',p:[13,68],k:'card backup save geheugenkaart',go:'backup'},
{id:'msl',n:'Memory Stick Duo access lamp',g:'look',what:'Shows what the card is doing.',pos:[['Off','No card'],['Green','A card is in the slot'],['Red','It is reading or writing. Do not take the card out']],p:[13,68],k:'card busy light'},
/* shutter, gamma, gain, filters, monitors */
{id:'shutm',n:'DEG, SLS, SHT and ECS indicators',label:'DEG / SLS / SHT / ECS',g:'exp',m:B,what:'Show how the electronic shutter works now. Choose this in the Paint menu.',pos:[['DEG','The window shows an angle'],['SLS','Slow shutter'],['SHT','Shutter'],['ECS','Extended Clear Scan']],p:14,k:'shutter mode angle flicker',go:F('Shutter')},
{id:'shutm',n:'DEG indicator',label:'DEG',g:'exp',m:A,what:'Lights when the SHUTTER window shows an angle.',use:'Choose this in the Paint menu, Shutter.',p:15,k:'shutter angle degrees',go:F('Shutter')},
{id:'shuton',n:'Shutter ON button',label:'ON',g:'exp',m:B,what:'Turns the slow shutter, shutter or ECS on and off.',p:14,k:'enable shutter'},
{id:'shutw',n:'SHUTTER window',label:'SHUTTER',g:'exp',what:'Shows the shutter speed that is set now.',p:14,m:B,k:'shutter speed display sluitertijd'},
{id:'shutw',n:'SHUTTER window',label:'SHUTTER',g:'exp',what:'Shows the ECS frequency, the shutter speed or the slow shutter frames.',use:'It shows OFF when the shutter is off. This panel has no shutter buttons: change it in the Paint menu, Shutter.',p:15,m:A,k:'shutter speed display sluitertijd',go:F('Shutter')},
{id:'shut',n:'SHUTTER buttons',label:'SHUTTER ▲ ▼',g:'exp',m:B,what:'Change the shutter speed. Up is faster.',p:14,k:'shutter speed motion blur sluitertijd',go:F('Shutter')},
{id:'gamma',n:'GAMMA buttons',label:'GAMMA ▲ ▼',g:'exp',m:B,what:'Choose the gamma in steps.',use:'The manual says that up makes the value lower and down makes it higher. '+HOLD,p:14,k:'step gamma contrast curve',go:F('Gamma')},
{id:'gamw',n:'GAMMA window',label:'GAMMA',g:'exp',m:B,what:'Shows the value of the step gamma.',p:14,k:'gamma value'},
{id:'gamw',n:'GAMMA window',label:'GAMMA',g:'exp',m:A,what:'Shows the value of the step gamma. A smaller number has a stronger effect.',use:'This panel has no gamma buttons. Change it on the touch screen.',p:15,k:'gamma value',go:F('Gamma')},
{id:'gain',n:'MASTER GAIN buttons',label:'MASTER GAIN ▲ ▼',g:'exp',what:'Change the master gain, so how sensitive the camera is.',use:'The manual says that up makes the value lower and down makes it higher. Look at the window while you press. '+HOLD,p:15,k:'gain iso sensitivity db noise ruis helderheid',go:F('Gain')},
{id:'gainw',n:'MASTER GAIN window',label:'MASTER GAIN',g:'exp',what:'Shows the master gain.',p:15,k:'gain value db'},
{id:'stdl',n:'Standard value indicators',g:'exp',m:B,what:'Small lamps at GAMMA, MASTER GAIN, ND and CC. They show if the value is the one you call standard.',pos:[['Green','Standard value'],['Amber','Another value'],['Off','You chose no standard value']],use:'Choose the standard values in Standard Indication.',p:[14,15,58],k:'reference lamp',go:'stdind'},
{id:'fc',n:'FILTER CONTROL button',label:'FILTER CONTROL',g:'exp',m:B,what:'Lets this panel control the filters of the camera.',pos:[['Lit','This panel controls the filters'],['Off','Press to take control']],p:14,k:'filter servo permission'},
{id:'nd',n:'ND filter buttons 1 to 5',label:'ND 1 to 5',g:'exp',m:B,what:'Choose the ND filter, which lets less light in. The lit button is the one in use.',p:14,k:'neutral density grijsfilter light'},
{id:'cc',n:'CC filter buttons A to E',label:'CC A to E',g:'exp',m:B,what:'Choose the CC filter, which changes the colour temperature. The lit button is the one in use.',p:14,k:'color temperature conversion colour filter kleurfilter'},
{id:'nd',n:'ND filter buttons',label:'ND ▲ ▼',g:'exp',m:A,what:'Change the ND filter, which lets less light in.',pos:SERVO,use:HOLD+' They stay off when the camera has no motor for the filters.',p:15,k:'neutral density grijsfilter light'},
{id:'ndw',n:'ND window',label:'ND',g:'exp',m:A,what:'Shows which ND filter is in use.',p:15},
{id:'cc',n:'CC filter buttons',label:'CC ▲ ▼',g:'exp',m:A,what:'Change the CC filter, which changes the colour temperature.',pos:SERVO,use:HOLD+' They stay off when the camera has no motor for the filters.',p:15,k:'color temperature conversion colour filter kleurfilter'},
{id:'ccw',n:'CC window',label:'CC',g:'exp',m:A,what:'Shows which CC filter is in use.',p:15},
{id:'pix',n:'PICTURE MONITOR buttons',label:'PICTURE MONITOR R G B ENC',g:'exp',m:B,what:'Choose the signal at the PIX2 output of the CCU.',use:'Press R, G and B at the same time to put them on top of each other.',p:[14,30],k:'picture monitor output encoded',go:'pixwf'},
{id:'wf',n:'WAVEFORM MONITOR buttons',label:'WAVEFORM MONITOR R G B SEQ ENC',g:'exp',m:B,what:'Choose the signal at the WF2 output of the CCU.',use:'Press R, G and B at the same time to put them on top of each other. SEQ shows them in turn. For SEQ, the CCU and the waveform monitor must be connected and set up.',p:[14,30],k:'waveform oscilloscope',go:'pixwf'},
/* cameras */
{id:'sel',n:'Camera selection buttons',label:'Camera buttons',g:'sel',what:'Choose the camera that this panel controls. The lit button is your camera.',use:'You need a CNU, such as the CNU-700, to control several cameras in this way.',p:17,k:'switch camera choose select camera kiezen'},
{id:'camw',n:'Camera number windows',g:'sel',what:'Show the number of the camera on each button.',p:17,k:'camera number'},
{id:'expand',n:'EXPAND buttons',label:'EXPAND ◀ ▶',g:'sel',what:'Put other camera numbers on the camera buttons.',use:'Set the highest camera number in Camera Select. With a CNU it is set by itself.',p:[17,60],k:'more cameras 24 96 next bank',go:'csel'},
{id:'cable',n:'CABLE indicators',label:'CABLE',g:'sel',what:'Show how well the signal of the camera arrives.',pos:[['Green','Good'],['Yellow','Weak'],['Red','Very weak'],['Off','The camera or CCU is off, or not recognised']],p:16,k:'cable fibre optical signal bad kabel'},
{id:'multi',n:'MULTI indicators',label:'MULTI',g:'sel',what:'Show if the camera is linked for white balance.',pos:[['Green','Master'],['Amber','Subordinate, so it follows the master'],['Red','Automatic setup is working'],['Flashes red','The automatic setup stopped with an error']],p:17,k:'master subordinate',go:'mast'},
{id:'tally',n:'TALLY indicators',label:'TALLY',g:'sel',what:'Show the tally of each camera.',pos:[['Red','Red tally'],['Green','Green tally'],['Red and green','Both at once'],['Flashes fast in red','Someone is calling']],p:17,k:'on air live tally call'},
{id:'act',n:'ACTIVE indicators',label:'ACTIVE',g:'sel',what:'Show who controls each camera.',pos:[['Green','This panel'],['Amber','Another panel'],['Red','The camera or CCU found a fault in itself'],['Off','The camera or CCU is not connected']],p:17,k:'control permission error'},
{id:'panel',n:'PANEL ACTIVE button',label:'PANEL ACTIVE',g:'sel',what:'Takes control of the camera.',use:'You cannot control the camera while this button and PARA are both off. In MCS mode, if the connection to the master is lost, hold the button to force control.',p:[8,16],k:'control permission take over bediening overnemen'},
{id:'para',n:'PARA button',label:'PARA',g:'sel',what:'Lets this panel control the camera together with the panel that is active.',use:'It does not work for the iris and master black. Only a panel with IRIS/MB ACTIVE lit controls those.',p:[8,16],k:'parallel control shared second panel'},
{id:'net',n:'NETWORK indicator',label:'NETWORK',g:'sel',what:'Shows the state of the network. What it means depends on the role of this panel.',spec:[['Client: off','Not connected to the camera network'],['Client: flashes','Connecting to the master, or connected without any camera or CCU'],['Client: on','Connected to the master and to a camera or CCU'],['Master: off','No camera or CCU is connected'],['Master: on','A camera or CCU is connected'],['Bridge: off','Not connected to the camera network'],['Bridge: on','Connected to a camera or CCU']],p:17,k:'lan network connected netwerk',go:'netinfo'},
/* iris */
{id:'im',n:'IRIS/MB ACTIVE button',label:'IRIS/MB ACTIVE',g:'iris',what:'Gives this panel control of the iris, the CLOSE button and master black.',use:'PANEL ACTIVE turns it on too.',p:[8,18],k:'iris master black permission lock'},
{id:'mbk',n:'MASTER BLACK knob',label:'MASTER BLACK',g:'iris',what:'Changes the black level of the picture.',p:18,k:'pedestal black level zwartniveau'},
{id:'mbw',n:'Master black window',g:'iris',what:'Shows the value of the master black.',p:18,k:'pedestal value'},
{id:'irisk',n:'IRIS knob',label:'IRIS',g:'iris',what:'Opens and closes the iris of the lens, so the picture gets brighter or darker.',use:'With AUTO IRIS lit, it fine-tunes the automatic iris.',p:18,k:'exposure brightness diafragma belichting helderheid'},
{id:'irisw',n:'IRIS window',g:'iris',what:'Shows the iris as an F-number. CLS means that the lens is closed.',p:18,k:'f-stop f number'},
{id:'ai',n:'AUTO IRIS button',label:'AUTO IRIS',g:'iris',what:'Switches between automatic and manual iris.',pos:[['Lit','Automatic. The IRIS knob fine-tunes it'],['Off','You set the iris by hand']],p:18,k:'auto exposure brightness automatic diafragma belichting',go:F('Auto Iris')},
{id:'num',n:'Camera number and tally window',label:'Camera number / tally',g:'iris',what:'Shows the number of the camera that you control. The background shows the tally signal.',pos:[['Amber number','No tally'],['Black on red','Red tally'],['Black on green','Green tally'],['Left half red, right half green','Both at once']],p:18,k:'on air red light tally lamp'},
{id:'smallw',n:'Small window near the camera number',g:'iris',what:'The drawings show this window. The manual does not say what it shows, and it is dark in Sony\'s pictures.',p:17},
{id:'ext',n:'D.EXT and EXT indicators',label:'D.EXT / EXT',g:'iris',what:'Show if an extender is used.',pos:[['EXT','The lens extender is used'],['D.EXT','The digital extender is on']],use:'The manual does not name the third, empty field.',p:18,k:'extender doubler lens'},
{id:'call',n:'CALL button',label:'CALL',g:'iris',what:'Calls the camera operator. The tally of the camera or CCU changes, and a call signal goes out.',use:'It lights and a sound plays when you call, or when someone calls you.',p:18,k:'call operator signal oproep',go:'sound'},
/* connectors */
{id:'acin',n:'AC IN connector',label:'AC IN',g:'conn',what:'Power from the mains. The power cord is sold separately.',spec:[['Voltage','100 to 240 V, 50/60 Hz'],['Current','0.35 A at most']],p:[18,69],k:'mains power supply stroom'},
{id:'power',n:'POWER switch',label:'POWER',g:'conn',what:'Turns the panel on and off.',pos:[['I','On'],['Circle with a line','Off']],use:'Do not turn off the master MSU of a network while you work.',p:[7,18],k:'power on off aan uit',go:'act:boot'},
{id:'ccu',n:'CCU/CNU REMOTE connector',label:'REMOTE CCU/CNU',g:'conn',what:'Goes to the RCP/CNU connector of a CCU, or to the MSU connector of a CNU.',spec:[['Type','8-pin multi-connector'],['Cable','CCA-5: 3, 10 or 30 m']],use:'A cable between a CCU and an RCP can be 200 m at most.',p:[6,18,69],k:'cca-5 remote cable legacy',go:'cns'},
{id:'aux',n:'AUX REMOTE connector',label:'REMOTE AUX',g:'conn',what:'A spare connector.',spec:[['Type','8-pin multi-connector, female']],p:18},
{id:'lan',n:'Network connector',label:'Network (LAN)',g:'conn',what:'Connects the panel to the network with the cameras.',spec:[['Type','RJ-45, 8 pins'],['Speed','10BASE-T / 100BASE-TX'],['Cable','Shielded, category 5 or better']],p:[7,18],k:'ethernet ip lan netwerk',go:'lanif'},
{id:'dcin',n:'DC IN connector',label:'DC IN 10.5-17V',g:'conn',what:'Power from a battery.',spec:[['Type','XLR, 4 pins, male'],['Voltage','10.5 to 17 V DC'],['Current','1.2 A at most']],p:[18,69],k:'battery xlr accu',go:'batt'},
{id:'extio',n:'I/O PORT connector',label:'EXT I/0',g:'conn',what:'For connections with other equipment. The manual does not list the pins.',spec:[['Type','50 pins'],['Plug','JAE DE-50PF-N or the same type']],p:[18,69],k:'gpi external interface d-sub'},
/* case */
{id:'case',n:'Case',g:'unit',m:A,what:'The panel weighs about 3.6 kg.',spec:[['Width','204 mm'],['Height','310 mm, or 354 mm with the brackets'],['Depth','67 mm, or 84 mm with the knobs'],['Temperature','5 to 40 °C']],p:69,k:'size weight dimensions afmetingen gewicht'},
{id:'case',n:'Case',g:'unit',m:B,what:'The panel weighs about 4.6 kg.',spec:[['Width','400.6 mm, or 482 mm with the ears'],['Height','222 mm'],['Depth','67 mm, or 84 mm with the knobs'],['Temperature','5 to 40 °C']],p:69,k:'size weight dimensions afmetingen gewicht'},
{id:'ears',n:'Mounting brackets',g:'unit',m:A,what:'Hold the panel in a desk. Each bracket has two holes.',spec:[['Holes','5 mm'],['Between the holes','102 mm across, 332 mm from top to bottom']],p:69,k:'mount desk inbouw'},
{id:'ears',n:'Rack ears',g:'unit',m:B,what:'Hold the panel in a 19-inch rack.',spec:[['Holes','7 x 10 mm'],['Between the holes','465.2 mm across, 146.1 mm from top to bottom']],p:69,k:'mount rack 19 inch inbouw'}];
/* ---------- reference ---------- */
const how=(n,what,p,x={})=>({n,what,p,...x}),
pages=(L,k,at,sub)=>L.map(([n,p,w,it],i)=>({n:sub?n.replace(/^[^:]*: /,''):n,at,what:w,p,k:KW[n]||'',go:k=='maint'&&!i?'bshade':n=='RPN'?'rpn':k+':'+i,opts:it.map(q=>[(q[0]&&q[0]!=q[1]?q[0]+': ':'')+q[1],q[3]])})),
it=(n,what,p,go,x={})=>({n,what,p,go,at:x.at||'MSU Config',...x});
const tabs=[
{n:'How to',items:[
 how('Open the settings of the panel','Press CONFIG and then MSU.',35,{go:'msu'}),
 how('Get the hidden settings','Press CONFIG, MSU, Security and then Engineer Mode. More buttons appear on many screens. Press Engineer Mode again to hide them.',[35,36],{go:'act:eng',k:'engineer mode locked missing'}),
 how('Close a menu','Press the lit MODE button. To change to another menu, press its MODE button.',35,{go:'act:off',k:'exit back'}),
 how('Set a value back','In a Paint page, press Clear. It turns red, and so do the frames of the values that you can clear. Press one of them, or press the name of the page to clear them all.',39,{go:'act:clr',k:'reset value default clear'}),
 how('Set the clock','Open MSU Config > Date/Time. Do Time Zone first, then Date, then Time. Turn the knobs and press Set. The panel writes this date in the files on a card.',19,{go:'act:tz',k:'date time zone'}),
 how('Connect without a LAN cable','In engineer mode, open MSU Config > Network > CNS, press Legacy and then Set. You need no address and no MSU number.',20,{go:'cns',k:'legacy cable cnu'}),
 how('Set speed and duplex of the network','In engineer mode, open MSU Config > Network > LAN I/F. Use Negotiation Auto only when the other device has it too.',[19,20],{go:'lanif',k:'lan speed 100m full half'}),
 how('Connect to one camera over the network','Choose Bridge in CNS and press Set. Press Edit, choose Active, Passive or Semi-auto, enter the address of the camera device and press Set. Then set the address of the panel in TCP/IP. The camera device needs the address of the panel too.',[21,22],{go:'bridge',k:'lan ip bridge'}),
 how('Connect several cameras over the network','Choose MCS in CNS and press Set. Press Edit and choose Master or Client. A client needs the address of the master. Give each MSU its own number, not 0. Then set TCP/IP.',[7,22,23],{go:'mcs',k:'multi camera system master client'}),
 how('Give an RCP another camera','Open Configuration > RCP Assignment. Choose the panel with one knob and the camera with the other, and press Set. This works in MCS mode only.',63,{go:'assignrcp',k:'rcp assign camera'}),
 how('Save who controls which camera','In RCP Assignment, press Store and then a number from 1 to 5. Press the number later to read it back, and then Set.',63,{go:'assignrcp',k:'rcp assignment file'}),
 how('Lock the panel','In engineer mode, open Security > Page Permission. Full Lock blocks all operation. View Mode still lets you look at the values.',27,{go:'pageperm',k:'block lock'}),
 how('Allow only the Custom Paint menu','Turn on Security > Page Permission > Custom Paint Only. It blocks most other menus.',27,{go:'pageperm',k:'limit operator'}),
 how('Ask for a code before engineer mode','Turn the panel on while you hold PARA, PANEL ACTIVE and camera button 1. Enter 0359, press OK and press Code Enable. Then set a code of 1 to 8 digits with Security > Code Change.',[28,29],{go:'act:boot',k:'password security'}),
 how('I forgot the security code','Start the panel in the same way, enter 0359 and press OK. Press Code Delete to erase the code, or turn Code Enable off.',[28,29],{go:'act:boot',k:'password lost reset'}),
 how('Give a button another job','In engineer mode, open MSU Config > Customize > SW Customize. All buttons that you can change light up. Press one, choose a job with the left knob, press Enter and then Save twice.',[31,32],{go:'swcust',k:'assign spare custom'}),
 how('Choose what the CUSTOM PAINT button shows','In engineer mode, open Customize > Menu Customize. Press a place at the top, choose an item in the list with the left knob and press Enter. Press Save twice.',[32,33],{go:'menucust',k:'custom paint menu'}),
 how('Control more than 12 cameras','Set the highest camera number in MSU Config > Mode > Camera Select. Then use EXPAND. With a CNU the number is set by itself.',[17,60],{go:'csel',k:'expand max cam no'}),
 how('Set the screen saver','Open MSU Config > Mode > Screen Saver. Turn it on and choose the wait time in minutes and the type.',[25,26],{go:'ssave'}),
 how('Save the settings of the panel on a card','In engineer mode, open MSU Config > Backup. Choose what you want to save, press Store, choose a number and press Enter.',[33,34],{go:'files',k:'backup copy memory stick'}),
 how('Put all settings back','In engineer mode, open Security, press MSU ALL Preset and then OK. This resets the settings of the panel.',34,{go:'security',k:'factory reset default'}),
 how('Copy a scene file to a card','Open File > Scene > Scene Transfer. Press CAM → MS, choose a file and press Enter.',47,{go:'transfer',k:'backup export scene memory stick'}),
 how('Remove a white dot from the picture','First run the auto black balance, which may fix it. If not, go to engineer mode and open Maintenance > RPN. Choose the colour, put the cross on the dot with the knobs, press Enter, turn the right knob until the dot is gone, and press Save.',[26,27],{go:'rpn',k:'dead pixel hot pixel stuck'}),
 how('Take the card out safely','Check that the lamp is not red. Push the card in lightly to release it.',68,{k:'memory stick eject'})]},
{n:'Connecting',what:'Three ways to connect. Set the mode in MSU Config > Network > CNS, in engineer mode.',p:[6,7,20,21,22],items:[
 it('Legacy','A CCA-5 cable to a CNU or a CCU, and no LAN cable on the panel. One CNU-700 works with 6 systems, with a BKP-7930 with 12. Two CNU-700 work with 24.',[6,20],'cns',{at:'CCA-5 cable'}),
 it('Bridge','One panel and one camera device on a network. Working with several cameras is not possible.',21,'bridge',{at:'LAN'}),
 it('MCS','Several panels and cameras on a network. One MSU is the master. Do not turn off the master or take out its cable while you work. At most 96 devices besides the master. A CNU and a VCS cannot be in this system.',[7,22],'mcs',{at:'LAN with a master'}),
 it('Devices that work with these panels','BVP-E30. CCU-590, CCU-790. HDC1000, 1500, 3300, 2000 and 2500. HDCU1000, 1500, 3300, 2000 and 2500. HSC-300, HSC300RF, 300R, 100RF and 100R. HSCU-300, 300RF and 300R. HXC-100, HXC-D70, HXCU-100, HXCU-D70. HDC-P1. HDFA-200. F23, F35. SRW-9000, SRW-9000PL. CA4000. BPU4000, BPU8000. The functions depend on the camera.',8,undefined,{at:'Supported devices',k:'compatible cameras supported'}),
 it('Power','100 to 240 V AC, or 10.5 to 17 V DC from a battery.',[18,69],undefined,{at:'Power',k:'voltage'}),
 it('Items you can buy','CCA-5-3 is 3 m, CCA-5-10 is 10 m, CCA-5-30 is 30 m. There is also a power cord and a plug holder that keeps it in place.',69,undefined,{at:'Accessories'})]},
{n:'Scene',what:'Saved looks for the camera. The number of files depends on the camera.',p:67,items:[it('1 to 32','Reads that scene file. Press the same number again to go back.',67,'scene',{at:'Scene'}),it('Prev Scene, Next Scene','Go to the file before or after this one.',67,'scene',{at:'Scene'}),it('Store','Press it and then a number to save.',67,'act:store',{at:'Scene',k:'save'}),it('All','Press it and then a number to read that file on all cameras.',67,'act:all',{at:'Scene',k:'all cameras'}),it('Dissolve','Changes the picture slowly instead of at once. A larger number is slower.',67,'scene',{at:'Scene',k:'fade'})]},
{n:'Function',p:66,items:[it('Optical Level','Shows how well the optical signal arrives, for the camera and the CCU.',66,'func',{at:'Function',k:'fibre signal'}),it('Optical Level with a BPU','With a BPU between camera and CCU, it shows four values.',66,'act:sep',{at:'Function',k:'fibre signal separate'}),it('PIX R, G, B, ENC','Picks the signal for the PIX2 output of the CCU.',66,'act:pix',{at:'Function',k:'picture monitor',m:A}),it('WF R, G, B, SEQ, ENC','Picks the signal for the WF2 output of the CCU.',66,'act:pix',{at:'Function',k:'waveform',m:A})]},
{n:'Multi',p:65,items:[it('Master','Makes this camera the master for the white balance.',65,'mast',{at:'Multi > Master/Subordinate'}),it('Subordinate','Makes this camera follow the master.',65,'mast',{at:'Multi > Master/Subordinate',k:'slave'}),it('All Subordinate','Makes all cameras follow.',65,'mast',{at:'Multi > Master/Subordinate'}),it('All Off','No camera follows any more.',65,'mast',{at:'Multi > Master/Subordinate'}),it('Character','Shows text from the CNU: the state of the system, the automatic setup, faults or the values of the cameras.',65,'char',{at:'Multi',k:'diag diagnosis text cnu'})]},
{n:'Paint',what:'Picture settings. What is in it depends on the camera.',p:[39,40],items:pages(PAINT,'paint','Paint')},
{n:'File',what:'Files with settings, in the camera and on a Memory Stick Duo.',p:47,items:pages(FILES,'file','File')},
...['Camera','Lens','CCU','SD Adjusting'].map(g=>{const L=MAINT.map((m,i)=>[m,i]).filter(q=>q[0][0].startsWith(g+':')),Q=pages(MAINT,'maint','Maintenance > '+g,1);return{n:'Maintenance: '+g,p:L[0][0][1],items:L.map(q=>Q[q[1]])}}),
{n:'Maintenance: other',p:55,items:['VCS: Monitor Level','RPN','Auto Setup'].map(n=>pages(MAINT,'maint','Maintenance')[MAINT.findIndex(m=>m[0]==n)])},
{n:'Config',what:'Settings of the camera system.',p:56,items:[
 it('Camera: Mode','White setup, fan, crop, vertical detail, test signal and chroma filter.',[56,57],'cammode',{at:'Config',k:'fan crop 4:3 720p'}),it('Camera: CAM Menu Control','Works the menu of the camera or the BPU from this panel.',62,'cammenu',{at:'Config',k:'camera menu remote bpu'}),it('CCU: Mode','Genlock, text in the bars, and chroma.',57,'ccu',{at:'Config',k:'genlock sync'}),it('CCU: Return Settings','The format of the return signals that go to the camera.',62,'ret',{at:'Config',k:'return video'}),it('CCU: Channel ID','Shows the channel ID on the direct output.',57,'chid',{at:'Config'}),it('CCU: CCU Menu Control','Works the menu of the CCU from this panel.',62,'ccumenu',{at:'Config',k:'ccu menu remote'}),it('CCU: HDFX','Chooses the triax or fibre interface of the HDFX200.',57,'hdfx',{at:'Config'}),it('CNU','Settings of the CNU. For details the manual refers to Sony.',57,'cnu',{at:'Config'}),it('Multi Format','Video format of the CCU output.',57,'mfmt',{at:'Config',k:'resolution frame rate'}),it('BPU Multi Format','Video format of the BPU output.',57,'bfmt',{at:'Config',k:'resolution frame rate'}),it('3D System','For a 3D system with the HDFA-200.',58,'td',{at:'Config'}),it('RCP Assignment','Picks which camera each panel controls. Only in MCS mode.',[58,63],'assignrcp',{at:'Config',k:'choose other camera number'}),it('MSU','Opens MSU Config, the settings of this panel.',[35,58],'msu',{at:'Config'})]},
{n:'MSU Config',what:'Settings of the panel itself. Without engineer mode you see only a part.',p:[35,58],items:[
 it('Customize > Menu Customize','What the CUSTOM PAINT button shows.',[32,33,58],'menucust'),it('Customize > SW Customize','What the buttons without text do.',[31,32,58],'swcust'),it('Customize > Standard Indication','What counts as standard for the lamps at GAMMA, MASTER GAIN, ND and CC.',58,'stdind',{m:B}),
 it('Display/Sound > Sound','Volume and kind of the sounds.',[23,24,58],'sound',{k:'volume click beep'}),it('Display/Sound > LED','Brightness of the buttons, the tally window and the lamps.',[24,59],'led',{k:'dim lights'}),it('Display/Sound > LCD','Brightness of the touch screen.',[25,59],'lcd'),it('Display/Sound > EL','Light behind the texts on the panel.',[25,59],'el',{k:'backlight'}),it('Display/Sound > Touch Panel','Tests the touch screen and sets how sensitive it is.',59,'touch'),
 it('Mode > Screen Saver','Protects the screen when nobody uses the panel.',[25,26,60],'ssave'),it('Mode > PIX/WF','How the picture and waveform monitor buttons work, and if the outputs follow your R, G, B choice.',[30,60],'pixwf'),it('Mode > Matrix Gate','Lets this panel decide which Multi Matrix gate shows.',60,'mgate'),it('Mode > Extend Call','Keeps the tally lamp flashing for a while after a call.',60,'xcall'),it('Mode > Camera Select','The highest camera number that you can choose.',60,'csel',{k:'max cam no expand'}),it('Mode > Battery Alarm','The voltages at which the screen warns you. Before End is 11.5 V and End is 11.0 V from the factory.',[30,31,60],'batt',{k:'battery voltage warning'}),
 it('Date/Time','The clock of the panel.',[19,60],'date'),
 it('Network > Network Info','Shows the network settings.',60,'netinfo'),it('Network > CNS','How the panel is connected: Legacy, Bridge or MCS.',[20,21,22,60],'cns'),it('Network > LAN I/F','Speed and duplex of the network.',[20,60],'lanif'),it('Network > TCP/IP','The address of this panel.',[21,23,60],'tcp',{k:'ip address subnet gateway'}),
 it('Information','Software version and network settings.',60,'info',{k:'firmware version'}),it('Security > Page Permission','Locks the panel, or most of its menus.',[27,61],'pageperm',{k:'lock'}),it('Security > Item Permission','Which file, lens and other functions can be used.',[27,28,61],'itemperm'),it('Security > Code Change','Sets the code for engineer mode.',[28,29,61],'code',{k:'password'}),it('Security > MSU ALL Preset','Resets the settings of the panel.',[34,61],'security',{k:'factory reset default'}),it('Security > Engineer Mode','Shows the hidden settings.',[36,61],'act:eng'),
 it('Backup','Saves the settings of the panel on a Memory Stick Duo, and loads them.',[33,34,61],'backup')]}];
/* ---------- models. 1 unit = 30 mm. The panel stands upright: x to the right, y up, z towards you.
   F is the middle of the front, at the plane of the mounting plates. All places are in mm and come from the vector drawings on p. 69 (sizes) and p. 18 (connectors).
   Colours come from Sony's product pictures. ---------- */
/* text in seven segments and in dots */
const SEG={0:'abcdef',1:'bc',2:'abged',3:'abgcd',4:'fgbc',5:'afgcd',6:'afgedc',7:'abc',8:'abcdefg',9:'abcfgd','-':'g',A:'abcefg',B:'cdefg',C:'adef',D:'bcdeg',E:'adefg',L:'def',S:'afgcd'};
function seg(c,W,H,s,n){c.fillStyle='#07100a';c.fillRect(0,0,W,H);if(s===''||s==null)return;const h=H*.66,w=h*.5,t=h*.11,st=Math.min(w*1.55,W/n);s=String(s);const dp=s.indexOf(".");s=s.replace(".","");let x=W-Math.max(W*.04,(W-st*n)/2)-st*s.length+(st-w)/2,y=(H-h)/2;c.save();c.transform(1,0,-.1,1,H*.05,0);
 for(const ch of s){const o=SEG[ch.toUpperCase()]||'';c.fillStyle='#b4f53c';const H_=(yy)=>{c.beginPath();c.moveTo(x+t*.6,yy);c.lineTo(x+t,yy-t/2);c.lineTo(x+w-t,yy-t/2);c.lineTo(x+w-t*.6,yy);c.lineTo(x+w-t,yy+t/2);c.lineTo(x+t,yy+t/2);c.fill()},V_=(xx,y0)=>{const l=h/2;c.beginPath();c.moveTo(xx,y0+t*.6);c.lineTo(xx+t/2,y0+t);c.lineTo(xx+t/2,y0+l-t);c.lineTo(xx,y0+l-t*.6);c.lineTo(xx-t/2,y0+l-t);c.lineTo(xx-t/2,y0+t);c.fill()};
  for(const q of o)q=='a'?H_(y):q=='g'?H_(y+h/2):q=='d'?H_(y+h):q=='b'?V_(x+w,y):q=='c'?V_(x+w,y+h/2):q=='f'?V_(x,y):V_(x,y+h/2);x+=st}if(dp>0){c.beginPath();c.arc(x-st*(s.length-dp)-(st-w)/2,y+h,t*.6,0,7);c.fill()}c.restore()}
/* camera number: dots, 5 x 7 per figure */
const DOT={0:'01110100011001110101110011000101110',1:'00100011000010000100001000010001110',2:'01110100010000100010001000100011111',3:'11111000100010000010000011000101110',4:'00010001100101010010111110001000010',5:'11111100001111000001000011000101110',6:'00110010001000011110100011000101110',7:'11111000010001000100010000100001000',8:'01110100011000101110100011000101110',9:'01110100011000101111000010001001100'};
function drawDots(c,W,H,t){c.fillStyle='#0a0605';c.fillRect(0,0,W,H);const n=8,p=W/(n+.4),g=DOT[t];for(let y=0;y<8;y++)for(let x=0;x<8;x++){const on=x>1&&x<7&&y<7&&g[y*5+x-2]=='1';c.beginPath();c.arc((x+.7)*p,(y+.7)*p,p*.36,0,7);c.fillStyle=on?'#ff7a2c':'#24100a';c.fill()}}
function build(k,model){
 const V=model.slice(3),BIG=V=='1000',W=BIG?400.6:204,HH=BIG?222:310,MID=BIG?111:177;
 const T=k.T,q=1/30,RP=RackParts(k,q),{G,NI,GOLD,at,bx,rb,cy,ring,pl,screw,rj,ds}=RP,M=(c,r=.7,m=.05,o={})=>k.mat(c,{roughness:r,metalness:m,...o}),DK=(c,r=.9)=>k.mat(c,{roughness:r,metalness:.75});
 const BLK=DK('#17191a',.75),TOPM=DK('#212325'),SH=DK('#292b2a'),KN=DK('#121315',.7),EAR=DK('#2b2d31',.85),GREY=M('#6d7375',.55,.6),HO=M('#050607',.95,0),LINE='#e6e8e8',INK='#33383a';
 const F=k.group(null,0,MID*q,0),Z=1;/* Z = height of the panel surface */
 const S=G();at(F,S,0,0,Z);
 const P=(id,o,x,y,opt={},f=S,z=0)=>{at(f,o,x,y,z);k.part(id,o,{zoom:5,...opt});return o};
 const WT=(m,c='#e4e6e6')=>{const t=m.material.map,i=t.image,g=i.getContext('2d');g.globalCompositeOperation='destination-over';g.fillStyle='#000';g.fillRect(0,0,i.width,i.height);t.needsUpdate=true;m.material.map=null;m.material.alphaMap=t;m.material.color.set(c);m.material.needsUpdate=true;return m};
 const tx=(s,x,y,h=2.8,f=S,z=.12,c)=>{const l=String(s).split('\n');l.forEach((t,i)=>{const m=WT(RP.tx(t,h*.74,{color:'#ffffff'}),c);m.scale.x=.93;at(f,m,x,y+((l.length-1)/2-i)*2.25,z)})},ln=(x0,y0,x1,y1,w=.35,f=S,z=.07,m=LINE)=>{const o=bx(Math.hypot(x1-x0,y1-y0)+w,w,.06,m);o.rotation.z=Math.atan2(y1-y0,x1-x0);at(f,o,(x0+x1)/2,(y0+y1)/2,z);return o};
 /* t: a printed text by its middle and the height of its capitals, as measured in the drawings */
 const t=(s,x,y,c=2.1,f=S)=>tx(s,x,y,c*1.36,f);
 const side=(f,X,Y,N,p)=>{const g=G();g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(new T.Vector3(...X),new T.Vector3(...Y),new T.Vector3(...N)));at(f,g,...p);return g};
 const poly=a=>{const s=new T.Shape;a.forEach((p,i)=>i?s.lineTo(p[0]*q,p[1]*q):s.moveTo(p[0]*q,p[1]*q));s.closePath();return s};
 const rect=(w,h,r,cx=0,cy0=0,Sh=T.Shape)=>{const s=new Sh,x=w/2,y=h/2,p=(a,b)=>[(cx+a)*q,(cy0+b)*q];s.moveTo(...p(-x+r,-y));s.lineTo(...p(x-r,-y));s.quadraticCurveTo(...p(x,-y),...p(x,-y+r));s.lineTo(...p(x,y-r));s.quadraticCurveTo(...p(x,y),...p(x-r,y));s.lineTo(...p(-x+r,y));s.quadraticCurveTo(...p(-x,y),...p(-x,y-r));s.lineTo(...p(-x,-y+r));s.quadraticCurveTo(...p(-x,-y),...p(-x+r,-y));s.closePath();return s};
 /* ===== case: a front with a skirt, and behind it a box that is slanted at the bottom ===== */
 {const h=HH/2,cs=[],add=(o,x=0,y=0,z=0)=>{at(F,o,x,y,z);cs.push(o)},bk=BIG?28.3:24.9,up=BIG?7.3:7;
  const o=k.ext(poly([[h-.8,-11],[h-.8,-66.5],[-h+up,-66.5],[-h+.8,-bk],[-h+.8,-11]]),(W-2)*q,DK('#26282b',.85),.012);o.rotation.set(Math.PI/2,Math.PI/2,0);const g=G();g.add(o);add(g,-(W-2)/2);
  add(rb(W-.4,HH-.4,11.6,.8,BLK,.012),0,0,-11.8);add(rb(W,HH,1.4,1,BLK,.012),0,0,-.5);add(rb(W-3,HH-3,.12,1.2,TOPM,0),0,0,.9);
  cs.forEach((c,i)=>k.part('case',c,{zoom:BIG?18:14,at:i?undefined:[(W-2)*q,-60*q,-42*q],n:[.7,.1,BIG?-.7:.6]}))}
 const cross=(r,h=1.2)=>{const c=G();c.add(cy(r,h,KN,{top:r*.94}));at(c,bx(r*.95,r*.2,.12,HO),0,0,h);at(c,bx(r*.2,r*.95,.12,HO),0,0,h);return c};
 const arrow=(f,x,y,r)=>{const g=G();g.add(k.ext(poly([[-1.6,0],[-.2,1.3],[-.2,.5],[1.6,.5],[1.6,-.5],[-.2,-.5],[-.2,-1.3]]),.06*q,M('#c9cccc',.8,0),0));g.rotation.z=r;at(f,g,x,y,.05)};
 if(BIG){for(const e of[-1,1]){
   /* rack ears, with a side plate that has V-shaped cuts */
   const g=G(),s=rect(40.6,222,1.4),p=new T.Path,X=e*12.1;for(const y of[73.1,-73.1]){const p=new T.Path;p.absarc((X+1.5)*q,y*q,3.5*q,-Math.PI/2,Math.PI/2);p.absarc((X-1.5)*q,y*q,3.5*q,Math.PI/2,Math.PI*1.5);p.closePath();s.holes.push(p)}
   at(g,k.ext(s,1.2*q,EAR,.008),e*220.7,0,-.6);
   const f=side(g,[0,0,-e],[0,1,0],[e,0,0],[e*200.4,0,0]),D=x=>e*x,pl0=[[2,111],[15.5,97.9],[15.5,86.1],[10,80.6],[15.5,75.1],[15.5,-74.5],[10,-80],[15.5,-85.5],[15.5,-97.5],[2,-111]].map(([a,b])=>[a,b]);
   const sd=side(g,[0,0,-1],[0,1,0],[1,0,0],[e>0?200.5:-201.8,0,0]),sh=poly(pl0);for(const y of[111-50.9,111-171]){const p=new T.Path;p.absarc(9.1*q,y*q,4.4*q,0,Math.PI*2,true);sh.holes.push(p)}at(sd,k.ext(sh,1.2*q,EAR,.006),0,0,0);
   for(const y of[90.2,0,-90]){const c=cross(3.1);at(f,c,D(9.2),y,1.3)}
   for(const y of[80.2,-80]){at(f,cross(3.1),D(19.9),y,0);arrow(f,D(25.8),y,e>0?0:Math.PI)}
   F.add(g);k.part('ears',g,{zoom:8,n:[e*.35,0,1],at:[e*221*q,0,0]})}}
 else{for(const e of[1,-1]){const g=G(),s=rect(204,22,1.6);for(const x of[-51,51]){const p=new T.Path;p.absarc(x*q,(e>0?-.3:-.1)*q,2.5*q,0,Math.PI*2,true);s.holes.push(p)}at(g,k.ext(s,1.2*q,EAR,.008),0,e*166.1,-.7);at(g,bx(204,1.1,11.8,EAR),0,e*155.7,-6);
   const f=side(g,[e,0,0],[0,0,-1],[0,e,0],[0,e*156.3,0]);for(const x of[-51,51])at(f,cross(3),x,6.7,0);for(const x of[-70,70])at(f,cy(1.6,.06,HO),x,8.3,.02);
   if(e<0)for(const x of[-85,85]){at(f,cross(3),x,18.6,-1.1);arrow(f,x-6*Math.sign(x),18.6,x>0?0:Math.PI)}
   F.add(g);k.part('ears',g,{zoom:8,at:[0,e*166*q,0]})}
  /* right side: two round recesses with a screw. Left side: a thin plate */
  const r=side(F,[0,0,-1],[0,1,0],[1,0,0],[101.1,0,0]);for(const y of[104.5,-136.6]){at(r,ring(8.5,7.6,.12,BLK),56.3,y,0);at(r,cy(7.6,.06,HO),56.3,y,0);at(r,cross(4.7,.5),56.3,y,.05);arrow(r,56.3,y+11.4,Math.PI/2)}
  at(F,rb(1.1,55,34.7,.4,DK('#1d1f21'),0),-101.5,115.9,-57.2)}
 /* ===== fields and lines on the panel ===== */
 const fld=(x,y,w,h,m=SH,z=.02)=>at(S,rb(w,h,.04,1,m,0),x,y,z);
 const frm=(x,y,w,h,r=1,th=.3,m='#c9cccc')=>{const s=rect(w,h,r);s.holes.push(rect(w-2*th,h-2*th,Math.max(.1,r-th),0,0,T.Path));at(S,k.ext(s,.06*q,k.mat(m,{roughness:.8}),0),x,y,.05)},hl=(y,w=SM?75.3:96.9)=>ln(-w/2,y,w/2,y,.2,S,.05,'#0d0e0f'),DOT0='#4a4e50';
  /* ===== keys ===== */
 const lit=[],WH='#6f7271',TEAL='#0e4a43',RED='#4c130f',AMB='#6b4a0c',WK=M(WH,.6,0),L=(m,k0,b)=>lit.push([m,k0,b]);
 const key=(w,h,c)=>{const g=G();g.add(rb(w+.9,h+.9,.25,.8,HO,0));const b=rb(w,h,1.7,.5,M(c,.55,0),.018);at(g,b,0,0,.05);g.userData.b=b;return g};
 const K=(id,l,x,y,c=WH,opt={},w=8,h=4.4)=>{const g=key(w,h,c);P(id,g,x,y,{press:.03,...opt});if(l)L(g.userData.b,l,c)};
 /* raised guard: round corners at the top, open at the bottom */
 const guard=(x,y,w,h)=>{const s=new T.Shape,a=w/2,b=h/2,r=2.4,t=1.05,p=(u,v)=>[u*q,v*q];s.moveTo(...p(-a,-b));s.lineTo(...p(-a,b-r));s.quadraticCurveTo(...p(-a,b),...p(-a+r,b));s.lineTo(...p(a-r,b));s.quadraticCurveTo(...p(a,b),...p(a,b-r));s.lineTo(...p(a,-b));s.lineTo(...p(a-t,-b));s.lineTo(...p(a-t,b-r));s.quadraticCurveTo(...p(a-t,b-t),...p(a-r,b-t));s.lineTo(...p(-a+r,b-t));s.quadraticCurveTo(...p(-a+t,b-t),...p(-a+t,b-r));s.lineTo(...p(-a+t,-b));s.closePath();at(S,k.ext(s,1.9*q,KN,.012),x,y,0);at(S,bx(w-2,h-1.6,.05,HO),x,y-.4,.03)};
 /* up and down keys: narrow at the tip */
 const tri=(id,l,x,y,d)=>{const g=G(),sh=u=>{const s=new T.Shape,p=(a,b)=>[a*q,d*b*q],w=3.35-u,h=3.9-u,t=1.75-u*.6;s.moveTo(...p(-w+.9,-h));s.lineTo(...p(w-.9,-h));s.quadraticCurveTo(...p(w,-h),...p(w-.15,-h+.9));s.lineTo(...p(t,h-1.6));s.quadraticCurveTo(...p(t-.35,h),...p(0,h));s.quadraticCurveTo(...p(-t+.35,h),...p(-t,h-1.6));s.lineTo(...p(-w+.15,-h+.9));s.quadraticCurveTo(...p(-w,-h),...p(-w+.9,-h));s.closePath();return s};g.add(k.ext(sh(-.35),.2*q,HO,0));const b=k.ext(sh(.15),1.7*q,WK.clone(),.014);at(g,b,0,0,.05);P(id,g,x,y,{press:.03});L(b,l,WH)};
 /* ===== small lamps ===== */
 const oval=(id,l,x,y,w=4.7,h=1.9,r=.9)=>{const o=rb(w,h,.45,r,M(DOT0,.5,0),.006);P(id,o,x,y,{zoom:4},S,.02);L(o,l,DOT0)};
 const dot=(id,l,x,y)=>{const o=cy(.95,.4,M(DOT0,.5,0));P(id,o,x,y,{zoom:4});L(o,l,DOT0)};
 /* a small window with dark text that lights up */
 const plate=(id,l,s,x,y,w,h,c=1.3)=>{const g=G(),o=rb(w,h,.3,.5,M('#5a5e60',.6,0),0);g.add(o);if(s){const m=RP.tx(s,c*1.02,{color:'#101314'});m.scale.x=.8;at(g,m,0,0,.3)}P(id,g,x,y,{zoom:4});if(l)L(o,l,'#5a5e60')};

 const win=(id,n,x,y,w,h,d,led=1)=>{const g=G();g.add(rb(w,h,.12,.4,HO,0));const s=k.screen((w-.8)*q,(h-.8)*q,Math.min(512,Math.round(w*17)),(c,W1,H1)=>n?seg(c,W1,H1,d,n):drawDots(c,W1,H1,d));at(g,s,0,0,.2);P(id,g,x,y,{zoom:4.5})};
 const kn=(r,t,h,n=18,mark)=>{const g=G();at(g,cy(r+.25,.12,HO),0,0,0);const b=G();at(g,b,0,0,.3);b.add(cy(r-.3,h-.9,KN,{top:t-.12}));for(let i=0;i<n;i++){const a=i/n*2*Math.PI,o=bx(.6,.55,h-1,KN),m=(r+t)/2-.35;o.rotation.order='ZYX';o.rotation.z=a;o.rotation.y=-(r-t)/h;at(b,o,Math.cos(a)*m,Math.sin(a)*m,(h-1)/2)}at(b,cy(t-.12,.6,KN,{top:t-.6}),0,0,h-.9);at(b,ring(t-.85,t-1.05,.05,'#2a2d30'),0,0,h-.3);if(mark){const s=poly([[-.95,-1.6*mark],[.95,-1.6*mark],[0,1.9*mark]]);at(b,k.ext(s,.06*q,M('#eef0f0',.6,0),0),0,0,h-.3)}return g};

 const bar=(x,y,c)=>at(S,bx(7.9,.8,.05,M(c,.8,0)),x,y,.06),YB='#d08a1c',GB='#27a862',TB='#2a9385',RB='#a8332b';

 /* sideways keys for EXPAND */
 const tris=(id,x,y,d)=>{const g=G(),sh=u=>{const s=new T.Shape,p=(b,a)=>[d*a*q,b*q],w=3.35-u,h=3.9-u,t=1.75-u*.6;s.moveTo(...p(-w+.9,-h));s.lineTo(...p(w-.9,-h));s.quadraticCurveTo(...p(w,-h),...p(w-.15,-h+.9));s.lineTo(...p(t,h-1.6));s.quadraticCurveTo(...p(t-.35,h),...p(0,h));s.quadraticCurveTo(...p(-t+.35,h),...p(-t,h-1.6));s.lineTo(...p(-w+.15,-h+.9));s.quadraticCurveTo(...p(-w,-h),...p(-w+.9,-h));s.closePath();return s};g.add(k.ext(sh(-.35),.2*q,HO,0));at(g,k.ext(sh(.15),1.7*q,WK.clone(),.014),0,0,.05);P(id,g,x,y,{press:.03})};
 const guardB=(x,y)=>guard(x,y,12.2,10.4);
 const kw=(i,l,x,y,c,o)=>K(i,l,x,y,c||WH,o||{},8,8);
 /* round knob with a chamfer and a ring in its top; the fixing screw is at the lower side */
 const big=(id,x,y,r,mark)=>{const g=G(),J=DK('#141517',.62),e=new T.LatheGeometry([[0,0],[r,0],[r,13.7],[r-.35,14.6],[r-1,15.4],[r-1.7,15.6],[r-2.6,15.6],[r-2.85,15.3],[0,15.3]].map(a=>new T.Vector2(a[0]*q,a[1]*q)),96);e.rotateX(Math.PI/2);at(g,cy(r+.3,.12,HO),0,0,0);at(g,k.mesh(e,J),0,0,.05);
  const f=side(g,[1,0,0],[0,0,1],[0,-1,0],[0,-r,6]);at(f,ring(1.5,1,.12,NI),0,0,0);at(f,cy(1,.08,HO),0,0,0);
  if(mark){const o=bx(.5,2.1,.08,LINE);o.rotation.z=mark=='l'?Math.PI/2:0;at(g,o,mark=='l'?-r+1.75:0,mark=='l'?0:r-1.75,15.62)}P(id,g,x,y,{turn:1,zoom:6,at:[0,0,15*q]})};
 /* Memory Stick Duo cover */
 const slotB=(x,y,lx,ly,cx)=>{const g=G(),m=DK('#17191b',.7),pr=[[-17.8,0],[-14,3.7],[-11.8,3.7]];for(let i=0;i<=16;i++){const u=-11.5+23*i/16;pr.push([u,1.5+2*(u/11.5)**2])}pr.push([11.8,3.7],[14,3.7],[17.8,0]);const a=k.ext(poly(pr),9.2*q,m,.006);a.rotation.x=Math.PI/2;const h=G();h.add(a);at(g,h,0,4.6,0);
  for(const e of[-1,1])at(g,bx(23,1.4,3.5,m),0,e*3.85,1.75);const m2=k.mesh(new T.RingGeometry(.9*q,1.15*q,24),k.mat('#dfe2e2',{side:2}));m2.scale.set(1.7,1,1);at(g,m2,0,0,1.75);at(S,rb(36.2,9.8,.06,1,HO,0),x,y,.02);P('slot',g,x,y,{zoom:5});t('PRO Duo',x,y-6.8,1.5);
  dot('msl','msl',lx,ly);at(S,k.ext(poly([[-2,1.75],[2,1.75],[2,-1.75],[-.7,-1.75],[-2,-.5]]),.05*q,k.mat(LINE,{roughness:.8}),0),cx,y,.06);at(S,bx(2.6,1.6,.03,'#33383a'),cx+.4,y-.6,.14)};
 /* touch screen: a raised frame that slopes down to the glass */
 const lcd=(cx,cy0,ix,iy,ox,oy)=>{const g=G(),B2=DK('#101113',.7),s=rect(177.1,139.7,1.5),R=(w,h,x,y,z)=>[[x-w/2,y-h/2,z],[x+w/2,y-h/2,z],[x+w/2,y+h/2,z],[x-w/2,y+h/2,z]];s.holes.push(rect(166.3,118.4,.3,ix-cx,iy-cy0,T.Path));g.add(k.ext(s,2.1*q,B2,.014));at(g,bx(166.4,118.6,.1,HO),ix-cx,iy-cy0,.05);
  const a=R(166.3,118.4,ix-cx,iy-cy0,2.1),b=R(134,100.3,ox-cx,oy-cy0,.3),v=[],ge=new T.BufferGeometry;for(let i=0;i<4;i++){const j=(i+1)%4;for(const p of[a[i],a[j],b[j],a[i],b[j],b[i]])v.push(p[0]*q,p[1]*q,p[2]*q)}ge.setAttribute('position',new T.Float32BufferAttribute(v,3));ge.computeVertexNormals();g.add(k.mesh(ge,DK('#0c0d0e',.75)));
  const sc=k.screen(133.6*q,99.9*q,1280,(c,w1,h1,st)=>{const u=ST(st);c.save();c.scale(w1/640,h1/480);LCD(c,u);c.restore()});at(g,sc,ox-cx,oy-cy0,.4);P('lcd',g,cx,cy0,{zoom:9,at:[(ox-cx)*q,(oy-cy0)*q,.5*q]})};
 /* the state of the panel: from the copy of the touch screen, or else as in Sony's picture */
 function ST(s){return s&&s.ui?{...s.ui,m:V}:{...S0(V),scr:'custompaint',mode:'custompaint',scene:1,cc:6}}
 const knobs=(xs,y)=>xs.forEach(x=>P('knobs',kn(6.8,5.4,14.1,12),x,y,{turn:1},S,2.1));
 /* one camera: lamps, window and key */
 const strip='#7fbe2c';
 const cam=(n,x,y0,w)=>{const v=BIG?{f:[16,58.5,-75.8],l:[-51.1,-55.1,-59.1],a:-63.1,s:[-63.1,4.1],d:[-73.9,12],k:[-90.4,10.5]}:{f:[15.4,39.3,y0+12.9],a:y0+24,s:[y0+24.1,3.5],d:[y0+14.8,11.9],k:[y0,8]};
  frm(x,v.f[2],v.f[0]+.4,v.f[1],.8,.25,'#0d0e0f');const ln1=n==1?1:0;
  if(BIG){oval('cable',ln1?'cab':'',x,v.l[0],12,3,.5);oval('multi','',x,v.l[1],12,3,.5);oval('tally','',x,v.l[2],12,3,.5);at(S,bx(16.3,4.1,.05,M(strip,.7,0)),x,v.s[0],.05);oval('act','act',x,v.a,12,3,.5)}
  else{oval('multi','',x-2.65,y0+31,4.7,2,.4);oval('cable',ln1?'cab':'',x+2.65,y0+31,4.7,2,.4);oval('tally','',x,y0+27.5,10,2,.4);at(S,bx(16,3.4,.05,M(strip,.7,0)),x,v.s[0],.05);oval('act','act',x,v.a,10,2,.4)}
  win('camw',2,x,v.d[0],v.f[0],v.d[1],String(n));K('sel',ln1?'cam':'',x,v.k[0],WH,{},v.k[1],v.k[1])};
 const auto=(x0,x1,y,a,b)=>{ln(x0,y-2.2,x0,y,.3);ln(x0,y,a,y,.3);ln(b,y,x1,y,.3);ln(x1,y,x1,y-2.2,.3)};
 const hole=(x,y,r=.7)=>at(S,cy(r,.06,HO),x,y,.03),GR=GB;
 const fns=(xs,y,L)=>xs.forEach((x,i)=>{const n=L[i];K(n?n[0]:'spare','',x,y);if(n)n[1].split('\n').forEach((s,j)=>t(s,x+(n[2]||0),y-5-2.3*j,1.45))});
 const top=(D,y1,y2,yb,yt)=>{/* the row of keys at the top, in a black trough */
  const x0=D[0],x1=D[13];guard((x0+x1)/2,y2+.9,x1-x0+12.8,11.2);
  [['all','',AMB,1,YB],['campw','campw',WH,0,GR],['vfpw','campw',WH,0,GR],['test'],['test'],['test'],['close'],['std','',TEAL,1,TB],['asb'],['ashue'],['aslev'],['asgo','',RED,0,RB],['awb','',RED,1,RB],['abb','',RED,1,RB]].forEach(([i,l,c,b,h],n)=>{const x=D[n];b?kw(i,l,x,y2,c):K(i,l||'',x,y1,c||WH);if(h)bar(x,yb,h)});
  [['ALL'],['CAM PW'],['VF PW'],['TEST1'],['TEST2'],['BARS'],['CLOSE'],['STANDARD'],[''],['SKIN DTL'],['LEVEL'],['START/'],['WHITE'],['BLACK']].forEach(([s],n)=>s&&t(s,D[n],yt,1.5));t('AUTO HUE',D[9],yt-2.4,1.5);t('BREAK',D[11],yt-2.4,1.5);
  at(S,bx(.8,7.2,.06,LINE),x0+7.5,y2+.9,.12);for(const n of[8,9,10])ln(D[n]+4.8,y1+.4,D[n+1]-4.8,y1+.4,.6,S,.1);
  auto(D[8]-4.4,D[13]+4.4,y2+9.3,D[8]+20,D[13]-20.3);t('AUTO SETUP',(D[8]+D[13])/2,y2+9.3,1.9)};
 const EXT=(x,ys)=>['D.EXT','EXT',''].forEach((s,i)=>plate('ext','',s,x,ys[i],8,3,1.7));
 if(BIG){
  fld(-105.3,85.7,183.6,12.8);fld(-116.2,30.6,161.3,20.6);fld(-19.6,30.6,29,20.6);fld(4.4,28,18.6,139.8);fld(-155.1,4.8,83.6,26.8);fld(-86.2,4.8,50.1,26.8);fld(-34.2,4.8,50.1,26.8);fld(-82.4,-75.8,229,63.5);fld(123.8,-75.8,145.8,63.5);frm(42.7,-55.9,16.3,22.8,1,.3,'#0d0e0f');
  t('MSU-1000',185,106.6,1.9);hole(-135.3,104.4,1.3);hole(57.5,-100.8);
  top([-187.9,-172.9,-160.9,-148.9,-136.8,-124.8,-112.8,-97.8,-82.7,-70.7,-58.7,-46.7,-34.7,-22.6],90.4,92.2,85.9,83.6);
  const X=[-106.8,-94.8,-82.7,-70.7,-58.7,-46.7,-34.7,-22.6];
  fns([-187.9,-175.9,-163.9,-151.9,-139.8,-127.8],75,[['f_knee','KNEE\nOFF'],['f_dtl','DETAIL\nOFF'],['f_wc','WHITE CLIP\nOFF']]);
  fns(X.slice(0,7),75,[['f_gam','GAMMA\nOFF'],['f_chr','CHROMA\nOFF'],['f_mtx','MATRIX\nOFF'],['f_sdm','SD MATRIX\nOFF',-.6],['f_sdd','SD DETAIL\nOFF',.6]]);
  fns(X.slice(0,7),63,[['f_kap','KNEE\nAPT'],['f_ksat','KNEE\nSAT'],['f_ak','AUTO\nKNEE'],['f_lks','LOW KEY\nSAT'],['f_mono','MONO\nCOLOR']]);
  fns(X,50.9,[['k56','5600K'],['skin','SKIN\nDETAIL'],['gate','GATE'],['sat','SATURA\nTION'],['bg','BLACK\nGAMMA'],0,0,['chr','CHARACTER']]);
  slotB(-170.4,54.6,-143.8,54.6,-149);
  win('scenew',2,-159.9,31.5,15,12,'1');[-130.8,-118.8,-106.8,-94.8,-82.7].forEach((x,i)=>{kw('scene','s'+(i+1),x,34);t(String(i+1),x,27,2.2)});ln(-135,24.8,-135,22.3,.4);ln(-135,22.3,-116.5,22.3,.4);ln(-97.3,22.3,-78.7,22.3,.4);ln(-78.7,22.3,-78.7,24.8,.4);t('SCENE FILE',-107,22.3,2);
  kw('store','store',-58.7,34,RED);guardB(-58.7,34.9);bar(-58.7,27.6,RB);t('STORE',-58.7,25.5,1.5);
  t('MODE',4.4,100.1,1.9);[['scene',-22.6,34,'SCENE',25.5],['func',4.4,92.2,'FUNCTION',83.6],['blank',4.4,72,''],['multi',4.4,55.9,'MULTI',49.4],['config',4.4,39.9,'CONFIG',33.3],['maint',4.4,23.9,'MAINTENANCE',17.3],['file',4.4,7.9,'FILE',1.4],['paint',4.4,-8.2,'PAINT',-14.7]].forEach(([i,x,y,s,yt])=>{const a=/scene|func/.test(i);kw('m_'+i,'m_'+i,x,y,a?AMB:WH);if(s)t(s,x,yt,1.5);if(a)bar(x,yt+2.1,YB)});K('m_cp','m_custompaint',4.4,-29.3,WH,{},10.5,10.5);t('CUSTOM',4.4,-37.2,1.5);t('PAINT',4.4,-39.5,1.5);
  [['DEG',-187.9],['SLS',-170.9],['SHT',-158.9],['ECS',-146.8]].forEach(([s,x])=>plate('shutm',s=='SHT'?'sht':'',s,x,13.9,8,3,1.7));kw('shuton','',-187.9,2.9);t('ON',-187.9,-3.8,1.6);win('shutw',4,-158.9,2.9,30.1,12,'125');t('SHUTTER',-158.9,-5.8,2);
  for(const[id,x]of[['shut',-126.8],['gamma',-74.7],['gain',-22.6]]){tri(id,'',x,10.1,1);tri(id,'',x,-1.4,-1)}
  dot('stdl','',-98.8,13.9);win('gamw',2,-98.8,2.9,15,12,'45');t('GAMMA',-98.8,-5.8,2);dot('stdl','',-46.7,13.9);win('gainw',2,-46.7,2.9,15,12,'0');t('MASTER GAIN',-46.7,-5.8,2);
  const PX=[-172.9,-160.9,-148.9,-136.8,-124.8];[['pix',-16.7,['R','G','B',0,'ENC'],'PICTURE'],['wf',-31.7,['R','G','B','SEQ','ENC'],'WAVEFORM']].forEach(([id,y,a,s])=>{a.forEach((n,i)=>{if(!n)return;kw(id,n=='ENC'?'w':'',PX[i],y);t(n,PX[i],y-7,2.2);if(i<4&&a[i+1])ln(PX[i]+4.6,y,PX[i+1]-4.6,y,.35);else if(i<4)ln(PX[i]+4.6,y,PX[i+2]-4.6,y,.35)});t(s,-187,y+1.2,1.5);t('MONITOR',-187,y-1.2,1.5)});
  kw('fc','fc',-97.8,-16.7);bar(-97.8,-23,GB);t('FILTER',-97.8,-25.1,1.5);t('CONTROL',-97.8,-27.4,1.5);
  ln(-93,-16.7,-86,-16.7);ln(-89.5,-16.7,-89.5,-31.7);ln(-89.5,-31.7,-86,-31.7);[['nd',-16.7,'12345','ND',0],['cc',-31.7,'ABCDE','CC',1]].forEach(([id,y,a,s,on])=>{dot('stdl','',-84.2,y);ln(-82.5,y,-75.4,y);t(s,-84.2,y-7,2.2);[...a].forEach((n,i)=>{const x=X[3+i];kw(id,i==on?'w':'',x,y);t(n,x,y-7,2.2);if(i<4)ln(x+4.6,y,X[4+i]-4.6,y,.35)})});
  lcd(103.7,28.1,103.7,35.9,103.4,35.8);knobs([51.1,86.1,121.2,156.3],-33);
  kw('para','',-187.9,-52.2,AMB);bar(-187.9,-58.7,YB);t('PARA',-187.9,-60.9,1.5);kw('panel','im',-187.9,-69.3);guardB(-187.9,-68.4);bar(-187.9,-75.7,GB);t('PANEL',-187.9,-77.8,1.5);t('ACTIVE',-187.9,-80.3,1.7);
  tris('expand',-190.1,-87.8,-1);tris('expand',-178.7,-87.8,1);frm(-184.4,-87.7,22.6,9.2,1.2);t('EXPAND',-184.4,-94.4,1.8);[['CABLE',-51.1],['MULTI',-55.1],['TALLY',-59.1],['ACTIVE',-63.1]].forEach(([s,y])=>t(s,-174.6-(s=='ACTIVE'?.6:0),y,1.6));
  for(let i=0;i<12;i++)cam(i+1,-160.9+16.53*i,0);
  kw('im','im',42.5,-52.2);guardB(42.5,-51.3);bar(42.5,-58.7,GB);t('IRIS/MB',42.5,-60.9,1.5);t('ACTIVE',42.5,-63.2,1.5);oval('net','',42.5,-89.4,5,2);t('NETWORK',42.5,-95.3,1.6);
  win('mbw',3,75.5,-52.2,22.5,12,'0');win('smallw',2,115.6,-52.2,15,12,'');win('irisw',3,163.2,-52.2,22.5,12,'4.0');win('num',0,115.6,-76.3,21,21,'1');for(const x of[97.6,141.1])at(S,bx(.6,60.8,.06,LINE),x,-76.1,.06);
  big('mbk',75.5,-82.5,13,'l');big('irisk',163.2,-82.5,18,'u');t('MASTER BLACK',75.5,-105,2);t('IRIS',163.2,-105,2);EXT(132.6,[-68.8,-76.3,-83.8]);kw('call','',113.1,-96.5,RED);bar(113.1,-103,RB);t('CALL',113.1,-105.2,1.8);
  kw('ai','',186.4,-52.2);guardB(186.4,-51.3);t('AUTO',186.4,-59,1.7);t('IRIS',186.4,-61.6,1.7);
 }else{
  fld(-.2,132.5,197.4,12.2);fld(-20.8,104.8,123.2,17.8);fld(-91.5,34.2,14.6,159.2);fld(-71.7,-58,54,22);fld(-43.3,-109.9,111,84.4);fld(-14,-57.5,61,20.8);fld(32.9,-58.2,31.2,21.6);fld(61.5,-58.2,23.7,21.6);fld(86.7,-58.2,24.3,21.6);fld(56.5,-111.6,84.6,81.1);frm(22.3,-83.2,15.2,23.4,.6,.3,'#0d0e0f');
  t('MSU-1500',88.8,150.5,2.3);hole(-59,148.1,1.3);hole(53,-142.8);
  top([-82.5,-67.5,-55.5,-43.5,-31.5,-19.5,-7.5,7.5,22.5,34.5,46.5,58.5,70.5,82.5],136.9,138.7,132.4,130.2);
  fns([-67.5,-55.5,-43.5,-31.5,-19.5,-7.5,4.5,16.5,28.5,40.5,52.5],122.9,[['f_knee','KNEE\nOFF'],['f_dtl','DETAIL\nOFF'],0,['k56','5600K'],['skin','SKIN\nDETAIL'],['gate','GATE'],['sat','SATURA\nTION'],['bg','BLACK\nGAMMA'],0,0,['chr','CHARACTER']]);
  win('scenew',2,-66.5,104.9,15,12,'1');[-43.5,-31.5,-19.5,-7.5,4.5].forEach((x,i)=>{K('scene','s'+(i+1),x,108.4);t(String(i+1),x,103.2,2.2)});ln(-47.8,100.6,-47.8,98.3,.4);ln(-47.8,98.3,-29.2,98.3,.4);ln(-9.8,98.3,8.8,98.3,.4);ln(8.8,98.3,8.8,100.6,.4);t('SCENE FILE',-19.5,98.3,2);
  kw('store','store',28.5,106.6,RED);guardB(28.5,107.5);bar(28.5,100.2,RB);t('STORE',28.5,98.1,1.5);slotB(73.6,106.6,47,106.6,52.2);
  t('MODE',-91.5,115.8,1.9);[['scene',106.6,'SCENE'],['func',87.6,'FUNCTION'],['blank',66.6,''],['multi',50.6,'MULTI'],['config',34.6,'CONFIG'],['maint',18.6,'MAINTE\nNANCE'],['file',2.6,'FILE'],['paint',-13.4,'PAINT'],['custompaint',-31.4,'CUSTOM\nPAINT']].forEach(([i,y,s])=>{const a=/scene|func/.test(i);kw(i=='custompaint'?'m_cp':'m_'+i,'m_'+i,-91.5,y,a?AMB:WH);if(s)s.split('\n').forEach((z,j)=>t(z,-91.5,y-(a?8.5:6.6)-2.4*j,1.5));if(a)bar(-91.5,y-6.4,YB)});
  lcd(5.5,24.4,5.5,32.1,5.5,32.5);knobs([-47,-12,23,58],-36.7);
  kw('panel','im',-91.5,-55.7);guardB(-91.5,-54.8);bar(-91.5,-62.1,GB);t('PANEL',-91.8,-64.2,1.5);t('ACTIVE',-91.5,-66.7,1.7);kw('para','',-77,-55.7,AMB);bar(-77,-62.1,YB);t('PARA',-77,-64.3,1.6);tris('expand',-63.7,-55.7,-1);tris('expand',-52.3,-55.7,1);frm(-58,-55.7,23.4,11.4,1.2);t('EXPAND',-58,-64.3,1.8);
  plate('shutm','','DEG',-38.4,-53.2,8,3,1.7);win('shutw',4,-17.2,-55.7,30,12,'125');t('SHUTTER',-17.2,-64.2,2);win('gamw',2,7.3,-55.7,15,12,'45');t('GAMMA',7.3,-64.2,2);win('gainw',2,26.8,-55.7,15,12,'0');t('MASTER GAIN',26.8,-64.2,2);
  for(const[id,l,x]of[['gain','',41.8],['nd','w',56.3],['cc','w',91.5]]){tri(id,l,x,-52.5,1);tri(id,l,x,-63.9,-1)}win('ndw',1,67.6,-55.7,7.5,12,'1');t('ND',67.6,-64.2,2);win('ccw',1,80.3,-55.7,7.5,12,'B');t('CC',80.3,-64.2,2);
  [[-101.7,7],[-144.3,1]].forEach(([y,n0])=>{for(let i=0;i<6;i++)cam(n0+i,-77+16*i,y);t('MULTI/CABLE',-92,y+31,1.45);t('TALLY',-89.2,y+27.5,1.45);t('ACTIVE',-89.8,y+24,1.45)});oval('net','',-91.5,-143.5,5,2);t('NETWORK',-91.5,-149.3,1.6);
  kw('im','im',21.9,-79.7);guardB(21.9,-78.8);bar(21.9,-86.2,GB);t('IRIS/MB',21.9,-88.3,1.5);t('ACTIVE',21.9,-90.7,1.5);win('smallw',2,39.8,-79.7,15,12,'');win('num',0,61,-83.7,21,21,'1');EXT(78,[-76.2,-83.7,-91.2]);kw('call','',91.5,-79.7,RED);bar(91.5,-86.2,RB);t('CALL',91.5,-88.4,1.6);kw('ai','',91.5,-96.7);guardB(91.5,-95.8);t('AUTO',91.5,-103.4,1.7);t('IRIS',91.5,-106,1.7);
  win('mbw',3,29,-103.7,22.5,12,'0');win('irisw',3,61.8,-103.7,22.5,12,'4.0');at(S,bx(.6,54,.06,LINE),47.7,-124.2,.06);big('mbk',31,-131.8,13);big('irisk',78,-131.8,18);t('MASTER BLACK',31,-148.6,2.2);t('IRIS',60,-148.6,2.2);
 }
 /* ===== connector face at the top: x runs from right to left as seen from the front, y is the depth ===== */
 {const R=side(F,[-1,0,0],[0,0,1],[0,1,0],[0,HH/2-.8,0]),B=(id,o,u,d,opt={})=>P(id,o,u,-d,{n:[0,-.55,1],...opt},R,.05),IK='#d5d8d8',c=(s,u,d,h)=>{const m=WT(RP.tx(s,h,{color:'#ffffff'}),IK);m.scale.x=.86;at(R,m,u,-d,.2)},l=(a,b,c1,d,w=.3)=>ln(a,-b,c1,-d,w,R,.15,IK);
  const X=BIG?{ccu:90.6,aux:110.9,lan:131.2,ext:110.9,dc:170.3,sw:-125.2,ac:-161.6,d1:28.3,d2:47.4,dd:42.2,ds:43.7,da:43.4,rem:[103.2,13.9],cc:[96.9,18.4],ax:[119.2,18.4],net:[133.4,16.6],et:[114.7,57.6],dt:[171,28],on:[-109.3,36.8],by:[-109.3,52.8]}:{ccu:-74.1,aux:-53.8,lan:-33.5,ext:-54.2,dc:5.4,sw:28.8,ac:72.8,d1:27.8,d2:46.5,dd:41.7,ds:42.8,da:43,rem:[-64.3,13.8],cc:[-69.7,17.8],ax:[-50,17.8],net:[-33.5,16.4],et:[-53.7,56.3],dt:[5.4,27],on:[42.1,36.5],by:[42.1,51.9]};
  c('REMOTE',...X.rem,2.3);c('CCU/CNU',...X.cc,2);c('AUX',...X.ax,2);c('EXT I/0',...X.et,2);c('DC IN 10.5-17V',...X.dt,2);
  {const[x,d]=X.net,g=(u,v)=>{l(u-.7,v-.6,u+.7,v-.6);l(u-.7,v+.6,u+.7,v+.6);l(u-.7,v-.6,u-.7,v+.6);l(u+.7,v-.6,u+.7,v+.6)};g(x,d-1.7);g(x-1.8,d+1.7);g(x+1.8,d+1.7);l(x-2.8,d,x+2.8,d);l(x,d-1.1,x,d);l(x-1.8,d,x-1.8,d+1.1);l(x+1.8,d,x+1.8,d+1.1)}
  l(X.on[0],X.on[1]-2,X.on[0],X.on[1]+2,.45);{const a=k.mesh(new T.RingGeometry(1.9*q,2.3*q,40,1,Math.PI*.68,Math.PI*1.64),k.mat(IK,{roughness:.8}));at(R,a,X.by[0],-X.by[1],.15);l(X.by[0],X.by[1]-2.8,X.by[0],X.by[1],.4)}
  /* eight-contact socket on a plate with two screws */
  const mini=()=>{const g=G(),p=G();p.add(cy(7.9,1.2,NI));for(const e of[-1,1]){at(p,cy(2.9,1.2,NI),e*5.2,-e*6.9,0);at(p,cross(1.7,.7),e*5.2,-e*6.9,1.2)}g.add(p);at(g,k.tube(5.1*q,5.1*q,4.2*q,3.6*q,NI),0,0,1.2);at(g,cy(4.2,2.2,M('#101214',.7)),0,0,1.2);for(const[x,y]of RP.PIN8){at(g,ring(.62,.38,.1,GOLD),x*3.1,y*3.1,3.4);at(g,cy(.38,.05,HO),x*3.1,y*3.1,3.4)}return g};
  B('ccu',mini(),X.ccu,X.d1,{zoom:5});B('aux',mini(),X.aux,X.d1,{zoom:5});B('lan',rj(16.4,15.4),X.lan,X.d1-.5,{zoom:5});
  /* fifty contacts in three rows: 17, 16, 17 */
  {const g=G(),sh=(a,b,c1,d)=>poly([[-a,b],[a,b],[c1,-d],[-c1,-d]]);g.add(k.ext(sh(27,5.2,25.4,5.2),1*q,NI,.02));at(g,k.ext(sh(25.4,4.1,24,4.1),5*q,NI,.02),0,0,0);at(g,k.ext(sh(24.7,3.5,23.4,3.5),.3*q,'#0b0c0d',.002),0,0,5);[[17,2.7],[16,0],[17,-2.8]].forEach(([n,y])=>{for(let i=0;i<n;i++){const x=(i-(n-1)/2)*2.76;at(g,cy(.72,.12,GOLD),x,y,5.3);at(g,cy(.42,.05,HO),x,y,5.42)}});for(const e of[-1,1]){at(g,cy(2.9,5,NI,{seg:6}),e*31.3,0);at(g,cy(1.6,.1,HO),e*31.3,0,5)}B('extio',g,X.ext,X.d2,{zoom:6})}
  /* four-pin socket for DC */
  {const g=G();g.add(cy(10.4,1.4,BLK));for(const e of[-1,1]){at(g,cy(3,1.4,BLK),e*8.5,e*9.6,0);at(g,cross(1.7,.7),e*8.5,e*9.6,1.4)}at(g,k.tube(7.6*q,7.6*q,5.9*q,3*q,NI),0,0,1.4);at(g,cy(5.9,.4,'#101315'),0,0,1.4);for(const[x,y]of[[3.3,1.3],[2.5,-2.3],[-1.1,-3.4],[-3.5,-.6]])at(g,cy(.75,2.6,NI),x,y,1.7);at(g,bx(1.3,1,2.4,'#101315'),-4,3.8,2.6);B('dcin',g,X.dc,X.dd,{zoom:5})}
  /* power switch */
  {const g=G();g.add(rb(19.6,26.8,2,1,BLK));at(g,rb(14.4,19.8,1.2,.8,HO,0),0,0,2);const r=rb(9.6,15.6,2.4,.5,DK('#1c1e20',.6));r.rotation.x=.12;at(g,r,0,0,2.4);at(g,bx(6.8,.4,.06,LINE),0,3.6,5.3);B('power',g,X.sw,X.ds,{press:.02,zoom:5})}
  /* mains inlet with its holder */
  {const g=G(),s=new T.Shape;s.absarc(-10.9*q,0,13.4*q,Math.PI/2,Math.PI*1.5);s.absarc(10.9*q,0,13.4*q,-Math.PI/2,Math.PI/2);s.closePath();g.add(k.ext(s,1.6*q,BLK,.01));for(const e of[-1,1]){at(g,ring(2.7,2.2,.3,NI),e*20.6,0,1.6);at(g,cross(2.2,1),e*20.6,0,1.6)}
   const f=rect(33.4,26.6,3);f.holes.push(k.T&&(()=>{const p=new T.Path;[[-12.3,-8.2],[12.3,-8.2],[12.3,2.9],[7,8.2],[-7,8.2],[-12.3,2.9]].forEach((a,i)=>i?p.lineTo(a[0]*q,a[1]*q):p.moveTo(a[0]*q,a[1]*q));p.closePath();return p})());at(g,k.ext(f,18.2*q,DK('#141617',.6),.02),0,0,0);at(g,bx(24.6,16.4,.3,HO),0,0,1.6);for(const[x,y]of[[-5.7,-2.6],[5.7,-2.6],[0,3]])at(g,bx(1.6,4,12,NI),x,y,7.6);B('acin',g,X.ac,X.da,{zoom:6})}
 }
 {const N=side(F,[-1,0,0],[0,1,0],[0,0,-1],[0,0,-66.9]);at(N,RP.tx('NO DETAILS IN THE MANUAL',BIG?7:5.5,{color:'#3f4648'}),0,0,.12)}
 /* ===== lamps. MODE, scene file and STORE follow the copy of the screen; the others are as in Sony's picture ===== */
 const COL={y:'#ffb224',g:'#35e07c',w:'#ffd2a6',r:'#ff4532',v:'#c8f03c',a:'#ffa21a'};
 k.screens.push(s=>{const u=ST(s),Lp={campw:'g',im:'g',fc:'g',w:'w',sht:'y',cab:'v',act:'v',cam:'w',store:u.on&&u.on.store?'r':0};if(u.mode)Lp['m_'+u.mode]=/scene|func/.test(u.mode)?'a':'w';if(u.scene)Lp['s'+u.scene]='w';
  for(const[m,key,base]of lit){const f=Lp[key],c=f?COL[f]:base;m.traverse(o=>{if(!o.isMesh||!o.material.emissive)return;o.material.color.set(c).convertSRGBToLinear();if(f)o.material.color.multiplyScalar(.12);o.material.emissive.set(f?c:'#000000').convertSRGBToLinear();o.material.emissiveIntensity=f?.62:0})}});
}

const url='https://www.adorama.com/col/productManuals/SOMSU1500.pdf',V1={three:{n:'Overview',az:-26,el:10,d:27,t:[0,5.9,0]},front:{n:'Front',az:0,el:0,d:25,t:[0,5.9,0]},up:{n:'Upper half',az:0,el:0,d:14,t:[0,8.6,0]},low:{n:'Lower half',az:0,el:0,d:12.5,t:[0,2.6,0]},side:{n:'Side',az:90,el:0,d:28,t:[0,5.9,0]},rear:{n:'Back',az:180,el:0,d:25,t:[0,5.9,0]},con:{n:'Connectors',az:180,el:62,d:12.5,t:[0,11,-1.2]}},
V2={three:{n:'Overview',az:-26,el:12,d:29,t:[0,3.7,0]},front:{n:'Front',az:0,el:0,d:26,t:[0,3.7,0]},left:{n:'Left half',az:0,el:0,d:15.5,t:[-3.1,3.7,0]},right:{n:'Right half',az:0,el:0,d:15.5,t:[3.6,3.7,0]},side:{n:'Side',az:90,el:0,d:19,t:[0,3.7,0]},rear:{n:'Back',az:180,el:0,d:26,t:[0,3.7,0]},con:{n:'Connectors',az:180,el:62,d:23,t:[0,7,-1.2]}};
Guide({title:'Sony MSU-1500',maker:'Sony',intro:'A control panel for up to 12 studio cameras at once, or more with the EXPAND buttons. An engineer uses it to set up the cameras and to help with iris and colours. Click any part to see what it does.',example:'gain',
 models:[{id:'msu1500',n:'MSU-1500',over:{title:'Sony MSU-1500'}},{id:'msu1000',n:'MSU-1000',over:{title:'Sony MSU-1000',intro:'The wide panel of this series, for a 19-inch rack. It has its own buttons for the shutter, gamma, filters and monitor outputs. Click any part to see what it does.',views:V2,center:[0,3.7,0],dist:26}}],
 manual:{name:'MSU-1000/1500 operation manual (PDF)',url,date:'Sony, 1st Edition (Revised 7). This copy is hosted by Adorama, a dealer',note:'The product pictures were used only to check the colours of the 3D models, and for the Custom Paint page of the touch screen.'},
 groups:[{id:'cam',n:'All cameras, power and automatic setup',zoom:8},{id:'func',n:'Function buttons',zoom:6},{id:'menu',n:'Touch screen and MODE buttons',zoom:9},{id:'look',n:'Scene files and memory card',zoom:6},{id:'exp',n:'Shutter, gamma, gain, filters',zoom:6},{id:'sel',n:'Choosing the camera',zoom:7},{id:'iris',n:'Iris and master black',zoom:7},{id:'conn',n:'Connections at the top',zoom:6},{id:'unit',n:'Case and mounting',zoom:15}],
 views:V1,center:[0,5.9,0],floor:-.07,dist:25,controls,build,start:{n:'Pick a part',what:'Drag to turn the panel. Click a button, knob or connector to read what it does. The buttons below the panel show each half, the back and the connectors. Further down is a copy of the touch screen that works.'},
 tasks:[
 {n:'Choose the camera to control',say:'switch camera, select camera 2, other camera, andere camera kiezen',steps:['Press the button under the number of the camera.','Check that its ACTIVE lamp is green. If not, press PANEL ACTIVE.','For a higher number, press EXPAND first.'],c:['sel','act','panel','expand'],p:[16,17]},
 {n:'Do something on all cameras at once',say:'all cameras, every camera, alle cameras tegelijk',steps:['Press ALL. It flashes.','Press the button that you want, in the same grey area.','Press ALL again to stop.'],c:['all'],p:10},
 {n:'Make the picture brighter or darker with the iris',say:'exposure, too dark, too bright, iris, open iris, helderheid, te donker, te licht, belichting, diafragma',steps:['Check that IRIS/MB ACTIVE is lit.','Turn AUTO IRIS off.','Turn the IRIS knob.'],c:['irisk','im','ai'],p:18},
 {n:'Let the camera set the iris',say:'auto iris, automatic exposure, automatisch diafragma',steps:['Press AUTO IRIS so that it lights.','Use the IRIS knob to fine-tune it.'],c:['ai'],go:F('Auto Iris'),p:[18,45]},
 {n:'Close the iris',say:'black picture, cap, fade to black, diafragma dicht, zwart beeld',steps:['Press CLOSE. Press it again to go back.'],c:['close'],p:10},
 {n:'Change the gain',say:'lower gain, raise gain, noise, iso, sensitivity, gain verlagen, ruis',steps:['Check that PANEL ACTIVE or PARA is lit.','Press the MASTER GAIN buttons and look at the window.'],c:['gain','gainw','panel'],go:F('Gain'),p:[15,43]},
 {n:'Make the black level higher or lower',say:'master black, pedestal, black level, zwartniveau, contrast',steps:['Check that IRIS/MB ACTIVE is lit.','Turn the MASTER BLACK knob.'],c:['mbk','mbw','im'],p:18},
 {n:'Set the white balance',say:'colours wrong, too blue, too yellow, awb, witbalans, kleur klopt niet',steps:['Point the camera at something white.','Press AUTO SETUP WHITE and wait until the light goes out.','To do it by hand, open Paint, White and turn the knobs.'],c:['awb','m_paint','knobs'],go:F('White'),p:[11,40]},
 {n:'Set the black balance',say:'abb, black balance, dark parts coloured, zwartbalans',steps:['Press AUTO SETUP BLACK and wait until the light goes out.','To do it by hand, open Paint, Black and turn the knobs.'],c:['abb','m_paint'],go:F('Black'),p:[11,40]},
 {n:'Correct flare',say:'milky blacks, flare balance, light in lens, strooilicht',steps:['Press PAINT and then Flare.','Turn the knobs.'],c:['m_paint','knobs'],go:F('Flare'),p:40},
 {n:'Match the white balance of several cameras',say:'master, subordinate, slave, link cameras, clouds, camera koppelen',steps:['Choose the camera that you will adjust. Press MULTI, Master/Subordinate and then Master.','Choose each camera that must follow and press Subordinate, or press All Subordinate.','This needs a CNU, in Legacy mode.'],c:['m_multi','sel','multi'],go:'mast',p:[8,65]},
 {n:'Change the shutter',say:'shutter speed, flicker, motion blur, sluitertijd, flikkeren',steps:['Press ON next to the SHUTTER window.','Press the up button for a faster shutter and the down button for a slower one.','Choose shutter, slow shutter or ECS in the Paint menu, Shutter.'],c:['shuton','shut','shutm'],go:F('Shutter'),m:B,p:[14,45]},
 {n:'Change the shutter',say:'shutter speed, flicker, motion blur, sluitertijd, flikkeren',steps:['Press PAINT and then Shutter.','Choose the mode and the speed. The SHUTTER window shows the result.'],c:['m_paint','shutw'],go:F('Shutter'),m:A,p:[15,45]},
 {n:'Make the picture sharper or softer',say:'detail, sharpness, scherpte, scherper, zachter',steps:['Check that DETAIL OFF is not lit.','Press PAINT and open the Detail page. Turn the knob under Level.'],c:['f_dtl','m_paint','knobs'],go:F('Detail'),p:[11,40]},
 {n:'Make faces softer',say:'skin detail, wrinkles, huid, rimpels',steps:['Press SKIN DETAIL so that it lights.','Press SKIN DTL AUTO HUE and then START/BREAK, to choose the skin colour.','Open Paint, Skin Detail and lower Level.'],c:['skin','ashue','asgo'],go:F('Skin DTL'),p:[11,41]},
 {n:'Keep detail in very bright parts',say:'highlights blown out, knee, overbelicht, lucht te wit',steps:['Check that KNEE OFF is not lit.','Open Paint, Knee, or turn on the automatic knee there.'],c:['f_knee','m_paint'],go:F('Knee'),p:[11,44]},
 {n:'Change the ND or colour filter',say:'neutral density, filter wheel, cc filter, grijsfilter, filterwiel',steps:['Check that FILTER CONTROL is lit. If not, press it.','Press ND 1 to 5 or CC A to E.'],c:['fc','nd','cc'],m:B,p:14},
 {n:'Change the ND or colour filter',say:'neutral density, filter wheel, cc filter, grijsfilter, filterwiel',steps:['If the ND and CC buttons are not lit, press one once to take control.','Press up or down.'],c:['nd','cc'],m:A,p:15},
 {n:'Save the picture settings',say:'store scene file, save look, preset, scene opslaan, instellingen bewaren',steps:['Press STORE. It flashes.','Press 1 to 5. For a higher number, press SCENE and use the screen.'],c:['store','scene','m_scene'],go:'act:store',p:[13,67]},
 {n:'Use saved picture settings',say:'recall scene file, load look, scene oproepen',steps:['Press the number of the scene file.','For all cameras at once, press SCENE, then All on the screen, and then the number.'],c:['scene','m_scene'],go:'act:s1',p:[13,67]},
 {n:'Choose what the monitors show',say:'picture monitor, waveform, red green blue, pix wf, monitor signaal kiezen',steps:['Press a PICTURE MONITOR or WAVEFORM MONITOR button.','For two colours together, press them at the same time.'],c:['pix','wf'],go:'pixwf',m:B,p:[14,30]},
 {n:'Choose what the monitors show',say:'picture monitor, waveform, red green blue, pix wf, monitor signaal kiezen',steps:['Press FUNCTION and then the PIX/WF tab.','Choose the signals.'],c:['m_func'],go:'act:pix',m:A,p:66},
 {n:'Turn a camera on',say:'camera power, start camera, camera aanzetten',steps:['When CAM PW flashes slowly, press it.','It flashes fast while the camera starts, and stays lit when it is ready.'],c:['campw'],p:10},
 {n:'Show colour bars',say:'bars, test signal, kleurenbalk',steps:['Press BARS. Press it again to stop.'],c:['test'],p:10},
 {n:'Call the camera operator',say:'call, intercom signal, cameraman oproepen',steps:['Press CALL. The tally of the camera changes and a sound plays.'],c:['call'],p:18},
 {n:'Find out why the panel does not react',say:'does not work, no control, buttons dead, werkt niet, reageert niet, storing',steps:['Look at the ACTIVE lamp of the camera. Amber means that another panel has control. Press PANEL ACTIVE.','For the iris and master black, IRIS/MB ACTIVE must be lit.','Look at CABLE and NETWORK.','Look in Security, Page Permission, if Full Lock or View Mode is on.'],c:['act','panel','im','cable','net'],go:'pageperm',p:[8,16,17,27]},
 {n:'Get the hidden settings',say:'engineer mode, hidden menu, missing button, verborgen menu',steps:['Press CONFIG, MSU and Security.','Press Engineer Mode so that it lights.'],c:['m_config','lcd'],go:'act:eng',p:[35,36]},
 {n:'Connect the panel to a CNU or CCU with a cable',say:'legacy, cca-5, ccu aansluiten, kabel',steps:['Connect CCU/CNU to the CNU or CCU with a CCA-5 cable.','In engineer mode, open MSU Config, Network, CNS. Press Legacy and then Set.'],c:['ccu'],go:'cns',p:[6,18,20]},
 {n:'Connect the panel over a network',say:'ip address, lan, bridge, mcs, netwerk, ip adres instellen',steps:['In engineer mode, open MSU Config, Network, CNS.','For one camera, press Bridge. For several cameras, press MCS. Then press Set.','Press Edit to enter the address of the camera, or to make this panel master or client.','For MCS, give each MSU its own number.','Set the address of the panel in TCP/IP.'],c:['lan'],go:'cns',p:[20,21,22,23]},
 {n:'Give a button another job',say:'assign, custom button, spare button, shortcut, knop instellen',steps:['In engineer mode, open MSU Config, Customize, SW Customize. The buttons that you can change light up.','Press one of them. Choose the job with the left knob and press Enter.','Press Save, and Save again.'],c:['spare'],go:'swcust',p:[31,32]},
 {n:'Make the lights brighter or dimmer',say:'led brightness, dimmer, backlight, button light, helderheid lampjes, dimmen',steps:['Press CONFIG, MSU and Display/Sound.','Press LED, LCD or EL. EL is the light behind the texts.','Turn the knobs.'],c:['m_config','knobs'],go:'led',p:[24,25]},
 {n:'Change or turn off the sounds',say:'volume, beep, call sound, click, geluid zachter, piep uit',steps:['Press CONFIG, MSU, Display/Sound and Sound.','Choose the tab: Call, Touch, SW or RE. Turn the knobs.','Press OFF for no sounds at all.'],c:['m_config'],go:'sound',p:[23,24]},
 {n:'Save the settings on a card',say:'backup, memory stick, copy to other panel, instellingen opslaan, kopie',steps:['Put a Memory Stick Duo in the slot and wait for the green lamp.','In engineer mode, open MSU Config, Backup, and choose what to save.','Press Store, choose a number and press Enter.'],c:['slot','msl'],go:'backup',p:[33,34,68]}],
 menus:{frame:'menu.html',title:'Touch screen',intro:'This is a working copy of the touch screen, with the MODE buttons and the four knobs. Choose your panel under the screen. The lists below hold every item of the menus.',tabs},
 modelNote:'The 3D models are built to Sony\'s drawings on pages 18 and 69. The colours follow Sony\'s product pictures. No maker logos are shown.',
 unsure:['How deep the glass of the touch screen lies in its frame. The drawings show the frame from the front only.','The back and the left side of the case. The manual does not show them, except for a thin plate on the left side of the MSU-1500.','How buttons and lamps look in another state than in the product pictures.','The colours of the connector panel, and the contacts inside the connectors.','The exact curve of the Memory Stick Duo cover.'],
 gaps:['The numbers in the windows of the model, such as 125 and 4.0, are the ones in Sony\'s product pictures. They do not change here.',
 'The manual does not explain four things in the drawings: the small window near the camera number, the third field under EXT, one MODE button without text, and one button without text in AUTO SETUP.',
 'The manual does not list the pins of the I/O PORT connector. The panel itself says EXT I/0.',
 'The manual prints the screens in black and white. The colours follow the product picture, which shows the Custom Paint page. In that picture the page number is 1/2. The manual does not show page 2, so the copy has one page.',
 'The manual draws only a part of the screens. The other pages, such as most of Paint, File and Maintenance, are in the copy as plain lists on a green page.',
 'Message screens, such as the one after Save, are not drawn in the manual. The copy shows a simple one of our own.',
 'The manual gives no range for most values, so those stay as they are drawn.',
 'Page 35 says that the Scene and Function menus do not open while another menu is open, and also that closing them brings back the menu before it. The copy does the second.',
 'Page 8 lists the cameras that work with these panels. For other cameras, look in the manual of the camera.'],
 sources:['1500','1000'].map(m=>({n:'Sony product picture of the MSU-'+m+' (hosted by Adorama)',url:`https://www.adorama.com/images/Large/somsu${m}.jpg`}))});
}
