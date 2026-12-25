/* BTR-24 (manual 97079, printed page such as 4-1) and TR-24 (user instructions 97080, page 1 or 2). */
const MB='https://products.rtsintercoms.com/download/97079',MT='https://products.telex.com/download/97080';
const NP=p=>{const [a,b]=String(p).split('-').map(Number);return ({1:6,2:8,3:10,4:14,5:16,6:22,7:28,8:30,9:34,10:36,11:40,12:44,13:46})[a]+b};
const LB=n=>MB+'#page='+NP(n),LT=n=>MT+'#page='+n;
const NB={
 ch:{n:'RF channel',p:['4-1','8-1'],what:'Chooses the radio channel by hand. The base station remembers it.',how:'While the AP ACTIVE light blinks, press SELECT briefly. Each press goes one channel up. After the last one it starts at 1 again.',o:[['North America','Channels 1 to 11'],['Europe and China','Channels 1 to 13']]},
 scan:{n:'ClearScan',p:['4-1','5-1'],what:'Looks for the radio channel with the least activity and goes there.',how:'Hold SELECT until the decimal point starts to blink, about 3 seconds, then let go. The display blinks C while it looks.'},
 lock:{n:'Lock',p:'4-1',what:'Stops others from changing the channel, running ClearScan or doing a factory reset. The base station remembers it.',how:'Hold SELECT until the decimal point stays on, about 10 seconds. Do the same to unlock: the point goes out.'},
 fact:{n:'Factory reset',p:'4-2',what:'Puts back the channel and everything you set with a computer: password, IP address, SSID, encryption key, MAC filter and Auto-ClearScan.',how:'Keep SELECT down while it starts, until the display blinks F. Then let go.',w:'Leave the power on until it is done. Connect the power supply first.'},
 bat:{n:'Power light',p:'2-1',what:'Shows whether the base station has power, from the battery or from the power supply.',how:'',o:[['Green','Battery OK'],['Red','About 30 minutes left'],['Off','Battery empty']]},
 err:{n:'E on the display',p:'10-1',what:'The display blinks E when setting the radio went wrong. The beltpacks cannot reach each other then.',how:'Switch off, wait three seconds and switch on again.'}};
/* the options of the settings screen, in the order of figure 6-8 */
const N6=[['Enter new login password','6-4','Changes the password. It can have 8 characters at most. From the factory it is legacy. The login name rts240 cannot be changed.'],
 ['Display/Edit IP Address','6-4','The number of this device on the network: 192.168.1.X, with X from 1 to 254. Every base station and beltpack needs a different one. Write the new one under the old one on the label.'],
 ['Display/Edit SSID','6-4','The name of the wireless network, 32 characters at most. All devices need the same one, with the same capitals. From the factory it is RTS240.'],
 ['Enable/Disable 802.11 WEP encryption','6-4','Encrypts the radio traffic, on top of the encryption of the sound. It is on from the factory.'],
 ['Display/Edit WEP encryption key','6-4','The key for the radio traffic, 13 characters at most. All devices need the same one. From the factory it is bosch. Write it down when you change it.'],
 ['Display Device MAC addresses','6-4','Shows the fixed addresses of the wired and the wireless network connection.'],
 ['Enable/Disable MAC filtering','6-4','Lets in only the devices on a list. It is off from the factory. Set wrongly, devices can no longer reach each other.'],
 ['Display/Edit MAC filter list','6-5','The list for the filter, 50 devices at most. Log in to each beltpack first and note its wireless MAC address with option 6.'],
 ['Enable/Disable Auto-ClearScan','6-5','On: it runs ClearScan each time it starts. Off: it goes to the last channel you chose. It is off from the factory.'],
 ['Load BTR-24 Configuration','6-5','Loads the radio settings for TR-240 or for TR-24 beltpacks. From the factory it is set for the TR-240. It removes earlier radio settings, and a factory reset keeps this choice.'],
 ['Exit','6-5','Logs out. Switch the base station off and on to use what you changed.']];
N6.forEach(([n,p,what],i)=>NB['o'+(i+1)]={n:(i+1)+'. '+n,p,what,how:''});
NB.login={n:'Log in with a computer',p:['6-1','6-2','6-3'],what:'More settings are on a text screen that you open with Telnet. Give the computer the address 192.168.1.40 and the mask 255.255.255.0.',how:'Type telnet and the address on the label. After about 20 seconds log in as rts240, password legacy. Nothing appears while you type the password.',w:'Connect only this device to the computer.'};
const NT={
 vol:{n:'On, off and volume',p:2,what:'The knob switches the beltpack on and off and sets how loud the headset is. After about 20 seconds you hear how it works, for example wireless, and the channel light comes on.',how:'Turn it away from OFF.'},
 chan:{n:'Channel 1 or 2',p:2,what:'Chooses the channel you hear and talk on. The data sheet speaks of three audio channels you can choose. These instructions explain only the two buttons.',how:'Press 1 or 2.',o:[['Light stays on','You talk and listen'],['Light blinks','You only listen']]},
 talk:{n:'Talk',p:2,what:'Opens and closes the microphone.',how:'Tap to switch it on, tap again to switch it off. Or press and hold it for more than half a second to talk only while you hold.'},
 mode:{n:'Momentary mode',p:2,what:'TALK then works only while you hold it. The other way, Push-to-Latch, is the factory setting.',how:'Hold 1, TALK and 2 for 3 seconds. Do the same to go back.'},
 mic:{n:'Microphone gain',p:2,what:'Sets how loud your voice goes to the others.',how:'Hold 1 and TALK for 3 seconds. Keep TALK down. 1 lowers the gain, 2 raises it. Let go of all buttons for at least 1 second to save it.'},
 st:{n:'Sidetone',p:2,what:'Sets how much of your own voice you hear.',how:'Hold TALK and 2 for 3 seconds. Keep TALK down. 1 lowers the level, 2 raises it. Let go of all buttons for at least 1 second to save it.'},
 wl:{n:'Wireless mode',p:[1,2],what:'The beltpack works by radio with a base station, or with a beltpack that is the master. It remembers the mode.',how:'Hold TALK while it starts, until you hear wireless.'},
 wd:{n:'Wired mode',p:[1,2],what:'Beltpacks work over a network cable, straight to each other or over the network of a building.',how:'Hold 2 while it starts. Let go when it has started.'},
 ms:{n:'Master wireless mode',p:[1,2],what:'This beltpack takes the place of the base station. You can go on talking with it.',how:'Hold 1 while it starts, until you hear master wireless.'},
 bat:{n:'Battery light',p:2,what:'Shows the state of the battery. It lights on the charger too.',how:'',o:[['Green','OK'],['Red','About 15 minutes left'],['Off','Empty']]}};
const mkt=(N,L)=>L.map(([n,what,p,l])=>({n,what,p,items:l.map(i=>({n:N[i].n,what:N[i].what+(N[i].how?' '+N[i].how:''),opts:N[i].o&&N[i].o.map(o=>o.join(' = ')).join('; '),warn:N[i].w,p:N[i].p,go:i}))}));
const BTABS=()=>mkt(NB,[['Button and display','Everything SELECT does. How long you hold it makes the difference.','4-1',['ch','scan','lock','fact','bat','err']],['Settings on a computer','The text screen that you open with Telnet.',['6-1','6-3'],['login',...N6.map((_,i)=>'o'+(i+1))]]]),
 TTABS=()=>mkt(NT,[['Every day','Knob, channels and talk.',2,['vol','chan','talk','bat']],['Adjust','Hold two or three buttons to change these.',2,['mode','mic','st']],['How it connects','Chosen with a button that you hold while it starts.',1,['wl','wd','ms']]]);
