/* Menu lines that the HelixNet remote station and speaker station share, from the user guide. The same file is in both folders: change it in both.
   n name, p pages, s next level, o choices, d standard value, i lines that are only shown, a line that does something, edit text to type, t explanation, w warning, x the guide contradicts itself */
const HXM=(()=>{const ED=['Enabled','Disabled'],ONE=(n,f)=>Array.from({length:n},(_,i)=>f(i+1));
 const hs=(p,gain)=>({n:'Headset',p:[77,p],s:[
  {n:'Sidetone Gain',p:[77,p],o:['0dB','-3dB','-6dB','-9dB','-12dB','-15dB','-18dB','-21dB','-24dB','-27dB','-30dB','OFF'],d:4,t:'How loudly you hear your own voice in the headset.'},
  {n:'Headphone Limit',p:[78,p],o:['Off','+6dB','0dB','-6dB'],d:2,t:'Limits how loud the headphones can get. LIM on the first display shows that it is on.'},
  ...(gain?[{n:'Headphone Gain',p:[78,p],o:['0dB','+3dB','+6dB','+9dB','+12dB'],d:0,t:'Makes the headphones louder.'}]:[]),
  {n:'Sidetone Control',p:[78,p],o:['Tracking','Non-Tracking','Disabled'],d:0,t:'Tracking: your own voice follows the main volume. Non-Tracking: it keeps the level you chose.'},
  {n:'HS Mic Type',p:[79,p],o:['Electret (-15dB)','Electret (-18dB)','Electret (-21dB)','Dynamic (0dB)','Dynamic (-3dB)','Dynamic (-6dB)','Dynamic (-9dB)','Dynamic (-12dB)','Dynamic (-15dB)'],d:3,t:'The microphone type of your headset, with its level.'}]});
 const cf=p=>({n:'Contour Filter',p:[80,p],o:ED,d:1,t:'Makes speech easier to understand, above all when you whisper or talk softly.'}),hr=p=>({n:'Headroom',p:[79,p],o:['Normal','High'],d:0,t:'High helps where it is very loud. It prevents distortion but gives more noise.'});
 const talk=(p,w)=>ONE(4,i=>({n:'Talk '+i,p:[84,p],o:['Latching','Non-Latching','Permanent','Disabled'],d:0,t:'How the Talk key works: stay on, on while you hold it, always on, or not at all.'}));
 const assign=p=>({n:'Keyset Assign',p:[84,p],s:ONE(4,i=>({n:'Keyset '+i,p:[84,p],o:['None',...ONE(12,i=>'Channel '+i)],d:null,t:`Puts a channel on keyset ${i}. With the 24-channel licence of the host there are 24.`}))});
 const disp=(p,sv,who)=>({n:'Display',p:[86,87,p],s:[{n:'OLED Brightness',p:[86,p],o:['High','Medium','Low'],d:1,t:'Brightness of the displays.'},{n:'Key Brightness',p:[86,p],o:['High / Low','High / Off','Low / Off','Off / Off'],d:0,t:'First word: a key that is on. Second word: a key that is off.'},{n:'Screensaver',p:[87,p],o:ED,d:0,t:`The displays switch to a screensaver after 10 minutes without use. A role can also choose what it shows (page ${who}).`}]});
 const st='If you set a fixed address once, the station goes back to it each time DHCP is switched off, until a reset to default.';
 const pref=(P,p)=>[{n:'DHCP',p:[P,p],o:ED,d:0,t:'Enabled: the network gives the address. Disabled: you enter it yourself.',w:st},{n:'IP Address',p:[P,p],edit:1,t:'The address of the station.',w:'After a change, restart the station or switch DHCP off and on.'},{n:'Subnet Mask',p:[P,p],edit:1,t:'The subnet mask of your network.'},{n:'Gateway',p:[P,p],edit:1,t:'The address of the router.'}];
 const ks=(P,p)=>({n:'Keysets',p:[P,p],s:ONE(4,i=>({n:'Keyset '+i,p:[P,p],i:['Name','Talkers','Main Stations','Devices','2-Wire','4-Wire'],t:'The channel name, how many people talk on it, and how many devices listen.'}))});
 return {ED,ONE,hs,cf,hr,talk,assign,disp,pref,ks}})();
