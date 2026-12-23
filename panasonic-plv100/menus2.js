/* Panasonic AK-PLV100 camera menu, part 2 (manual p. 60-76), and the parser. See menus1.js for the notation. */
(()=>{
const {lp,cn,cols}=window.PLV_H;
const nr=(a,b)=>`DNR SW(dB)|Noise reduction while gain is set in dB.|oo|ON
DNR LEVEL(dB)|Strength of that noise reduction.|1…5|3
DNR SW(ISO 800)|Noise reduction while the camera works from ISO 800.|oo|ON
${a}DNR SW(ISO 2500)|Noise reduction while the camera works from ISO 2500.|oo|ON
${b}DNR LEVEL(ISO 800)|Strength at ISO 800.|1…5|3
${b=='@61\n'||!a&&!b?'':''}@@DNR LEVEL(ISO 2500)|Strength at ISO 2500.|1…5|3`;
const DN='## DNR|Digital noise reduction.\n',N1=DN+nr('','').replace('@@','@60\n'),N2=DN+nr('@61\n','').replace('@@','');
const file=(n,no,d,x='')=>`MODE|Load a file or store one.|LOAD, STORE|LOAD
FILE NO.|The file number.|${no}|${d}${x}
FILE NAME|Name of the file, up to 15 characters.||${n}
EXECUTE|Does what you have chosen above.|no|`;
/* 24 colours of the HD SDR adjustment: the twelve main ones and the steps between them */
const c24=cn.flatMap((c,i)=>{const nx=cn[(i+1)%12],a=c.split('_'),b=nx.split('_');return i%2?[[c,`the colour between ${cols[i]}`],[`${c}_${b[0]}`,`the step from there towards ${cols[(i+1)%12]}`]]:[[c,cols[i]],[`${c}_${nx}`,`the step from ${cols[i]} towards the next colour`]]});
const sd=(k,w)=>([n,t])=>`${n} ${k}|${w} of ${t}.|−127…+127|0`;
const rx=(n,w,ip,port,src)=>`- ${n}
MCAST ADDR|Address on which the camera receives ${w}.||${ip}
SOURCE ADDR|Address of the sender, if you want to fix it.||0.0.0.0
PORT|Port for ${w}.|1024…65535|${port}|10670 cannot be used.`;
const tx=(n,w,ip,port,free=1)=>`- ${n}
IP ADDRESS|Address to which the camera sends ${w}.||${ip}
PORT|Port for ${w}.|${free?'1024…65535':''}|${port}${free?'|10670 cannot be used.':'|The manual gives no range here.'}`;
const BOOT='You cannot open it straight after switching on, because the camera is still starting.',FIX='Fixed when a CCU is connected.';
const ch='−100…+100|0',W=lp(['H SAW','H PARA','V SAW'].flatMap(w=>['R','G','B'].map(c=>[w,c])),([w,c])=>`W ${w} ${c}|White shading for ${({R:'red',G:'green',B:'blue'})[c]}, ${w[0]=='H'?'from left to right':'from top to bottom'}, with a ${w.endsWith('SAW')?'sawtooth':'parabola'} shape.|${ch}`);
window.PLV_TXT[0]=window.PLV_TXT[0].replace('=dnr59',N1).replace('=scene60',file('SCENE1','OFF, 1…8','1','|OFF is there only for LOAD.'));
window.PLV_TXT.push(`
@60
# PAINT(V-LOG)|Picture settings while COLOR SETTING is V-LOG.
## COLOR TEMP SETTING|Colour temperature for each white balance position.
- COLOR TEMP PRESET
COLOR TEMP PRE SWITCH|Switches the adjustment on or off.|oo|OFF
COLOR TEMP|The colour temperature while that switch is on.|2000K…15000K|3200K
G AXIS|Green correction.|−400…+400|0
- COLOR TEMP ACH/BCH
COLOR TEMP ACH|Colour temperature for WHITE BAL at A.|2000K…15000K|3200K
G AXIS ACH|Green correction for A.|−400…+400|0
COLOR TEMP BCH|Colour temperature for WHITE BAL at B.|2000K…15000K|3200K|Cannot be set while the camera is connected to the system.
G AXIS BCH|Green correction for B.|−400…+400|0|Cannot be set while the camera is connected to the system.
${N2}
# HDR-PAINT|Picture settings for HDR.
HLG MODE|FIX keeps the HLG curve fixed. VAR lets you change it.|FIX, VAR|FIX
SDR CONVERT MODE|FIX keeps the conversion to SDR fixed. VAR lets you change it.|FIX, VAR|FIX
## GAMMA/BLACK GAMMA|Dark areas in HDR. Only while HLG MODE is VAR.
BLACK GAMMA SW|Switches black gamma on or off.|oo|OFF
MASTER BLACK GAMMA|Shape of the curve near black.|−32…+32|0
## KNEE|Bright areas in HDR. Only while HLG MODE is VAR.
KNEE SW|Switches the knee on or off.|oo|ON
> KNEE POINT|The level where the knee starts.|60.00…100.00(0.25 step)|80.00
> KNEE SLOPE|How strongly bright areas are compressed.|00…199|130
## SDR CONVERT|How the SDR picture is made. Only while SDR CONVERT MODE is VAR.
GAIN|Gain of the SDR picture.|−12dB, −11dB, −10dB, −9dB, −8dB, −7dB, −6dB, −5dB, 0dB|−6dB
POINT|The level where compression starts.|000…100|100
SLOPE|How strongly the picture is compressed.|000…127|000
BLACK OFFSET|Black level of the SDR picture.|−100…+100|0
@62
# HD SDR PAINT(CCU)|Colour of the HD SDR output of the CCU while GAMUT is WIDE_G2. Only with an AK-UCU600, and not with V-LOG.
## COLOR ADJUSTMENT|Changes 24 colours one by one.
COLOR ADJUSTMENT SW|Switches this function on or off.|oo|OFF
${lp(c24.slice(0,21),sd('SAT','Colour strength'))}
@63
${lp(c24.slice(21),sd('SAT','Colour strength'))}
${lp(c24.slice(0,21),sd('PHASE','Hue'))}
@64
${lp(c24.slice(21),sd('PHASE','Hue'))}
## NON-LINEAR MATRIX|Mixes the red, green and blue channels.
NON-LINEAR MATRIX SW|Switches this function on or off.|oo|OFF
${lp(['R-G','R-B','G-R','G-B','B-R','B-G'].flatMap(k=>['N','P'].map(s=>[k,s])),([k,s])=>`(${k})_${s}|The matrix between ${k.split('-').map(c=>({R:'red',G:'green',B:'blue'})[c]).join(' and ')}.|−31…+31|0`)}
# SYSTEM MODE|Format, HDR and what the fibre connection is used for.
FORMAT|Picture size and frame rate of the system.|2160/59.94p, 2160/29.97p, 2160/23.98p, 1080/59.94p, 1080/29.97p, 1080/23.98p, 2160/50p, 2160/25p, 1080/50p, 1080/25p|1080/59.94p|${BOOT} With a CCU, the CCU decides. The 2160 formats are not available with ST2110 UNCOMP.
FPS SW|Lets the sensor run at its own frame rate, set with FPS.|oo|OFF
@65
FPS|Frame rate of the sensor.|60, 30, 24|60|Only with FORMAT at 2160/59.94p or 1080/59.94p.
COLOR SETTING|NORMAL is the usual studio picture. V-LOG is a flat picture with a wide range of tones, to be graded afterwards.|NORMAL, V-LOG|NORMAL|V-LOG is not available while HDR SW is on, or while GAMUT is WIDE_G2 with an AK-UCU600 or AK-HCU250.
V-LOG PAINT SW|Lets you use the PAINT menu while COLOR SETTING is V-LOG.|oo|OFF|Some settings stay locked, such as gamma and knee. The full list is on page 77.
COLORIMETRY|The colour standard of the output.|BT.709, BT.2020|BT.709|Can be set while HDR SW is on, not with V-LOG.
GAMUT|The range of colours.|NORMAL, WIDE_G|NORMAL|Fixed to NORMAL while HDR SW is off. The manual writes WIDE_G here and WIDE_G2 elsewhere.
HDR SW|High dynamic range on or off.|oo|OFF
> HD-SDI2 OUT(HDR)|Sends HDR from SDI OUT2.|oo|OFF|Only while HD-SDI2 OUT is CAM.
> HD-SDI2 OUT(GAMUT)|The range of colours of SDI OUT2.|NORMAL, WIDE_G2|NORMAL|Only while GAMUT is WIDE_G2, HD-SDI2 OUT(HDR) is on and HD-SDI2 OUT is CAM.
SHOOTING MODE|Normal shooting, or a mode for low light.|NORMAL, LOW LIGHT|LOW LIGHT|Works while MODE in GAIN SETTING is dB.
CABLE CONNECTION|The cable between camera and CCU: hybrid, or fibre only.|HYBRID, FIBER|HYBRID
OPT MODE|What the fibre connection is used for: a CCU, or SMPTE ST2110 over IP.|CCU CONNECT, ST2110 UNCOMP|CCU CONNECT|The camera restarts after a change. Keep CCU CONNECT when you use the camera by itself. Fixed to CCU CONNECT in the 2160 formats.
@66
# GENLOCK|Locks the camera to a reference signal. Has no effect while a CCU is connected.
GENLOCK|INT uses the camera’s own clock. EXT follows the SDI reference on the AUX connector.|INT, EXT||The manual prints the factory setting as “1”, which is not one of the choices. With ST2110 UNCOMP it shows PTP and cannot be changed.
H PHASE COARSE|Rough horizontal timing.|${ch}
H PHASE FINE|Fine horizontal timing.|${ch}
# IN/OUT SELECT|What each connector sends or receives.
CALL TALLY|Which tally lamps light when someone calls you.|OFF, R, T, R&T|OFF
TALLY GUARD|Allows or blocks automatic white and black balance while the tally is lit. The manual only says that it switches this on or off.|oo|OFF
SDI1 OUT|The picture on SDI OUT1(12G): camera or prompter.|CAM, HD PROMPT|CAM|Fixed to CAM without a CCU, unless OPT MODE is ST2110 UNCOMP.
SDI1 3GSDI|The 3G format of SDI OUT1(12G).|LEVEL-A, LEVEL-B|LEVEL-B|Fixed to LEVEL-A while SDI1 OUT is HD PROMPT.
HD-SDI2 OUT|The picture on SDI OUT2: camera, viewfinder or a return.|CAM, VF, RET, RET1, RET2, RET3, RET4|VF|RET1 to RET4 are not available when the camera is used by itself with ST2110 UNCOMP. RET3 and RET4 are not available with an AK-HCU250.
HD-SDI2 OUTPUT FORMAT|The format of SDI OUT2.|1080i, 1080P, 720P|1080i
HD-SDI2 OUTPUT ITEM|Which text goes over SDI OUT2: only the menu, or everything the viewfinder shows.|MENU ONLY, STATUS|MENU ONLY
HD-SDI2 CHAR|Puts text over the picture on SDI OUT2.|oo|OFF|Cannot be set with 720P.
HD-SDI2 CHAR SIZE|Size of that text.|LARGE, SMALL|SMALL
@67
HD-SDI2 3G-SDI|The 3G format of SDI OUT2.|LEVEL-A, LEVEL-B|LEVEL-B|Fixed to LEVEL-A unless HD-SDI2 OUT is CAM.
AUX I/O|What the AUX connector does: genlock and return in, HD trunk in, or prompter out.|GL/RET IN, HD TRUNK, PMT1 OUT|GL/RET IN|Fixed to GL/RET IN when the camera is used by itself. With a CCU you choose between HD TRUNK and PMT1 OUT.
T-BAR CONNECT|Set this to ON when a T-bar unit is connected.|oo|OFF
LENS I/F|The connection to the lens.|ANALOG, SERIAL|SERIAL
LENS CONNECT TYPE|The kind of lens: LDS, a lens with a 12-pin plug (B4), Cooke/i, or none of these.|LDS, B4, Cooke-i, OFF|B4
- DISPLAY STATUS/BAR OSD
CAM ID CHARACTER|The name of the camera.
# NETWORK SETUP|Network settings. ${BOOT}
## NETWORK SETUP(1/2)|Address of the LAN connector.
IP ADDRESS|The IP address.||192.168.0.30
SUBNET MASK|The subnet mask.||255.255.255.0
DEFAULT GATEWAY|The default gateway.||192.168.0.1
ROP PORT|Port for the remote operation panel.|49152, 49200…49299|49152
HTTP PORT|Port for HTTP.|1…65535|80
HTTPS PORT|Port for HTTPS.|1…65535|443
WEB CONNECTION|How a browser connects to the camera.|HTTP, HTTPS|HTTP
save
MAC ADDRESS|Shows the MAC address.
## NETWORK SETUP(2/2)|Tally over the network.
- IP TALLY
INDEX NO|The index number that the tally sender uses.|1…65534|1
PORT|Port on which the camera receives the tally.|60000…65535|60000
@68
save
## NETWORK(SFP) SETUP|Address of the fibre connection.
DHCP|Gets the address automatically.|oo|OFF
IP ADDRESS|The IP address without DHCP.||192.168.1.30
SUBNET MASK|The subnet mask.||255.255.255.0
DEFAULT GATEWAY|The default gateway.||192.168.1.1
PORT ST2110|Port for ST2110.|1024…65535|49300|10670 cannot be used.
PORT ROP|Port for the remote operation panel.|49152, 49200…49299|49152
save
MAC ADDRESS|Shows the MAC address of the fibre connection.
## NETWORK(SFP TX) SETUP(1/4)|Sends the main picture over ST2110.
${tx('MAIN VIDEO TX','the main picture','239.1.1.1',49311,0)}
save
## NETWORK(SFP TX) SETUP(2/4)|Sends the HD trunk over ST2110.
${tx('HD TRUNK VIDEO TX','the trunk picture','239.1.1.2',49312)}
${tx('HD TRUNK AUDIO TX','the trunk sound','239.4.1.1',49341)}
save
@69
## NETWORK(SFP TX) SETUP(3/4)|Sends the microphones over ST2110.
${tx('MIC1 TX','microphone 1','239.2.1.1',49321)}
${tx('MIC2 TX','microphone 2','239.2.1.2',49322)}
save
## NETWORK(SFP TX) SETUP(4/4)|Sends the intercom over ST2110.
${tx('INCOM1 TX','intercom 1','239.3.1.1',49331)}
${tx('INCOM2 TX','intercom 2','239.3.1.2',49332)}
save
## NETWORK(SFP RX) SETUP(1/5)|Receives return pictures 1 and 2 over ST2110.
${rx('RETURN1 VIDEO','return picture 1','239.10.0.1',49361)}
${rx('RETURN2 VIDEO','return picture 2','239.10.0.2',49362)}
save
@70
## NETWORK(SFP RX) SETUP(2/5)|Receives return pictures 3 and 4 over ST2110.
${rx('RETURN3 VIDEO','return picture 3','239.10.0.3',49363)}
${rx('RETURN4 VIDEO','return picture 4','239.10.0.4',49364)}
save
## NETWORK(SFP RX) SETUP(3/5)|Receives the prompter over ST2110.
${rx('HD PROMPTER VIDEO','the prompter picture','239.20.0.1',49371)}
${rx('HD PROMPTER AUDIO','the prompter sound','239.50.0.1',49381)}
save
## NETWORK(SFP RX) SETUP(4/5)|Receives programme sound over ST2110.
${rx('PGM1 RX','programme sound 1','239.40.0.1',49391)}
${rx('PGM2 RX','programme sound 2','239.40.0.2',49392)}
save
@71
## NETWORK(SFP RX) SETUP(5/5)|Receives the intercom over ST2110.
${rx('INCOM1 RX','intercom 1','239.30.0.1',49337)}
${rx('INCOM2 RX','intercom 2','239.30.0.2',49338)}
save
## NETWORK(NMOS) SETUP|Lets an NMOS system find and connect the camera.
CONTROL|Switches NMOS on or off.|oo|OFF
CTRL TRMNL|The connector that NMOS uses.|LAN, SFP|LAN
STATUS|Shows the NMOS status: not connected, searching for a server, registered, or connected directly to a controller.||UNREGISTERED|Display only.
PORT(IS-04)|Port of the camera for the IS-04 Node API.|1024…65535|50040
PORT(IS-05)|Port of the camera for the IS-05 Connection API.|1024…65535|50050
RDS IP ADDRESS|Shows the address of the registration server that was found.
RDS PORT|Shows the port of that server.
LABEL SETTING|Makes the start of the NMOS names automatically or lets you type it.|AUTO, MANUAL|AUTO
LABEL PREFIX|The start of the NMOS names, up to 16 characters.||PLV100_****|The four asterisks stand for the last four digits of the MAC address. You can only change it with MANUAL.
DISCOVERY|How the camera looks for the server: unicast DNS or multicast DNS.|uniDNS, mDNS|uniDNS
save
@72
## NETWORK(PTP) SETUP|Time reference over the network.
CLOCK TYPE|The PTP clock type: boundary clock, end-to-end or peer-to-peer transparent clock.|BC, E2E TC, P2P TC|BC
DOMAIN|The PTP domain number.|0…127|127
IP ADDRESS|Shows the address that was found.
GRAND MASTER ID|Shows the ID of the grandmaster clock.
save
## NTP SETTING|Sets the clock from a time server.
NTP SERVER ADDRESS|Address of the time server.
NTP PORT|Port of the time server.|1…65535|123|Do not use a port that another function already uses.
TIME ADJUSTMENT INTERVAL|How often the camera asks for the time.|1h…24h|1h
save
# FILE|Stores and loads settings.
## SD CARD|Copies settings to and from the SD card. ${BOOT}
MODE|Format the card, load from it or store on it.|FORMAT, LOAD, STORE|LOAD
FILE SEL|What you want to load or store.|ALL, ALL SCENE, ALL USER, ALL LENS, SCENE, USER, LENS, OPERATION|SCENE
FILE NO.|The file number in the camera.|CURRENT, 1…8|1|Scene files: CURRENT and 1 to 8. User files: 1 to 3. Lens files: 1 to 32. Operation file: CURRENT.
FILE NAME|Name of the file, up to 15 characters.||SCENE1
SD FILE NO.|The file number on the card.|1…100|1
SD FILE LIST|Appears in the manual’s picture of this screen, but is not explained.
EXECUTE|Does what you have chosen above.|no|
@73
## SCENE FILE|Stores and recalls a complete look.
${file('SCENE1','OFF, 1…8','OFF','|OFF is there only for LOAD. For STORE the factory setting is 1.')}
## USER FILE|Stores and recalls your camera settings.
${file('USER1','1, 2, 3','1')}
## REFERENCE FILE|Stores and recalls settings without the operating data.
${file('REFERENCE1','1, 2, 3','1')}
## ACCOUNT SETTING|User accounts for the web page.
- LOAD
EXECUTE|Loads the accounts from the SD card.|YES, NO|
${lp([1,2,3],i=>`NO.${i}|Shows account ${i} on the SD card.`)}
- DELETE
EXECUTE|Deletes the accounts that you choose below.|YES, NO|
${lp([1,2,3],i=>`DELETE NO.${i}|Number in the list of an account to delete.|NONE, 1…12|NONE`)}
.
LIST|Shows the accounts in the camera.
@74
## OTHERS|Licence texts.
OSS LISENCE|Writes the open source licence texts to the SD card as LICENSE.TXT.|YES, NO|NO|The manual spells the name of this line this way.
# MAINTENANCE|Lens files, fan, clock, reset and update.
## LENS FILE ADJUST|Stores corrections for each lens.
LENS FILE SW|Switches the lens file on or off.|oo|OFF
LENS FILE MODE|Load a lens file, store one, or cancel.|LOAD, STORE, CANCEL|LOAD
FILE NO.|The lens file number.|1…32|1
FILE NAME|Name of the file, up to 15 characters.||LENS FILE 1
EXECUTE|Does what you have chosen above.|no|
${lp(['red','green','blue'],c=>`FLARE ${c[0].toUpperCase()}|Flare correction for ${c}.|${ch}`)}
GAIN R|Red gain for this lens.|${ch}
GAIN B|Blue gain for this lens.|${ch}
${W}
@75
${lp(['red','green','blue'],c=>`W V PARA ${c[0].toUpperCase()}|White shading for ${c}, from top to bottom, with a parabola shape.|${ch}`)}
${lp([1,2,3,4],i=>`EXTENDER${i}|Magnification of lens extender ${i}.|NONE, 0.1…9.9|${i==1?'2.0':'NONE'}`)}
## FAN SETTING|The cooling fan.
FAN MODE|Normal or stronger cooling.|NORMAL, POWERFUL|NORMAL|Page 113 also names OFF as a fan setting, but it is not in this list.
## DATE/TIME|The clock.
PRESENT|Shows the date and time.
DATE YY|The year.|18…99|18
DATE MM|The month.|01…12|01
DATE DD|The day.|01…31|01
TIME HH|The hour.|00…23|00
TIME MM|The minute.|00…59|00
SET EXECUTE|Saves the date and time.|no|
RESET|Resets these settings.|no|
## INITIALIZE|Back to the factory settings. ${BOOT}
MENU INITIALIZE|Resets the whole menu.|YES, NO|
READ USER ALL DATA|Resets the menu, scene files and user files.|YES, NO|
READ FACTORY ALL DATA|Resets the menu, scene files, user files and the factory adjustments.|YES, NO|
## UPDATE|New camera software. ${BOOT}
@76
UPDATE|Installs new software from an SD card. The busy lamp and the back tally flash while it runs.|YES, NO|NO|Use an SDHC card of Class 4 or better, or an SDXC card. The manual gives this line no name of its own.
# DIAGNOSTIC|Versions and running hours.
## VERSION|Software versions.
VERSION|Shows the system version of the camera.
${lp(['AVIF FPGA','AVIO FPGA','CPU FPGA','CAM MAIN','ACT µCOM'],n=>`${n}|Shows the version of this internal part.`)}
## HOUR METER|Running hours.
HEAD|Shows how long the camera head has run.
FAN|Shows how long the fan has run.
`);
/* ---- turn the text into menus: [{n,what,p,scr:[{n,what,p,items:[{n,what,opts,def,warn,p,sub}|{h}]}]}] ---- */
const M=[];let p=38,m,s;
for(const raw of window.PLV_TXT.join('\n').split('\n')){const l=raw.trim();if(!l)continue;
 if(l[0]=='@'){p=+l.slice(1);continue}
 if(l.startsWith('# ')){const [n,w]=l.slice(2).split('|');M.push(m={n,what:w,p,scr:[]});s=null;continue}
 if(l.startsWith('## ')){const [n,w]=l.slice(3).split('|');m.scr.push(s={n:n=='.'?'':n,what:w||'',p,items:[]});continue}
 if(!s)m.scr.push(s={n:'',what:'',p,items:[]});
 if(l=='.'||l.startsWith('- ')){s.items.push({h:l.slice(2)});continue}
 if(l=='save'){s.items.push({n:'SET EXECUTE',what:'Makes the camera use the settings of this screen.',opts:'NO, YES',def:'',warn:p==68&&s.n.includes('2/2')?'If you leave the menu without choosing YES, your changes are lost.':'',p});continue}
 let [n,what,o='',d,warn]=l.replace(/^> /,'').split('|');o=o=='oo'?'OFF, ON':o=='no'?'NO, YES':o;
 s.items.push({n,what,opts:o,def:d||'',warn:warn||'',p,sub:l[0]=='>'})}
window.PLV_MENUS=M;
})();
