/* Menu of the IKB-12P, from chapter 5 (pages 17 to 25) and the menu map (pages 36 to 39) of the user guide.
   n name, p pages, s next level, o choices, d standard value, i lines that are only shown, a line that does something, m what it does, e something you enter, t explanation, w warning, x the guide contradicts itself */
const IKM=(()=>{const ED=['Enabled','Disabled'],AD='While DHCP is enabled you cannot change this line.';return [
 {n:'Audio Settings',p:[18,36],t:'Sound of the handset, its microphone and the buzzer.',s:[
  {n:'Headset',p:[18,36],t:'Sound of the handset.',s:[
   {n:'Sidetone Gain',p:[18,36],o:['0dB','-6dB','-12dB','-18dB'],d:2,t:'How loudly you hear your own voice in the handset.'},
   {n:'Headphone Limit',p:[18,19,36],o:['Off','+6dB','0dB','-6dB'],d:2,t:'Limits how loud the earpiece can get.',w:'The guide says that LIM then shows on "the leftmost display", but this station has only one display.'},
   {n:'Headphone Gain',p:[19,36],o:['+12dB','+9dB','+6dB','+3dB','0dB','-6dB'],d:4,t:'Makes the earpiece louder or quieter.',x:'The steps on page 19 also list -6 dB. The menu map on page 36 gives a range of 0 to +12 dB.'},
   {n:'Sidetone Control',p:[19,36],o:['Tracking','Non-Tracking','Disabled'],d:0,t:'Tracking: your own voice follows the volume. Non-Tracking: it is at its loudest. Disabled: you do not hear yourself.'},
   {n:'HS Mic Type',p:[19,20,36],o:['Electret (-15dB)','Dynamic (0dB)','Dynamic (-10dB)'],d:1,t:'The type of microphone in the handset, with its level.'}]},
  {n:'Microphone',p:[20,36,37],t:'Sound of the microphone.',s:[
   {n:'Headroom',p:[20,36],o:['Normal','High'],d:0,t:'High is for very loud places. It prevents distortion but gives more noise.'},
   {n:'Contour Filter',p:[20,37],o:ED,d:0,t:'Makes speech easier to understand, above all when you whisper or talk softly.'}]},
  {n:'Buzzer',p:[20,21,37],o:ED,d:0,t:'Sounds the buzzer when a call comes in.'}]},
 {n:'Station Settings',p:[21,22,37],t:'Name, display and screensaver of the station.',s:[
  {n:'Station ID',p:[21,37],e:'the name, up to 10 letters or numbers',t:'The name of the station.'},
  {n:'OLED Brightness',p:[21,37],o:['High','Medium','Low'],d:1,t:'Brightness of the display.'},
  {n:'Display Call',p:[21,37],o:ED,d:0,t:'Shows who is calling when a call comes in.'},
  {n:'Screensaver',p:[22,37],o:['Station ID','Black Screen','Disabled'],d:0,t:'What the display shows when nobody uses the station. Press any key on the front to leave it.'}]},
 {n:'Profiles',p:[22,37,38],o:['Profile_1','Profile_2'],d:null,t:'Gives the station a profile. The profile decides what the 12 keys do. You make and change profiles in the Configuration Editor.'},
 {n:'Networking',p:[22,23,38],t:'Connection with the main station and the network.',x:'The menu map on page 38 calls this line Network.',s:[
  {n:'Pair to Station',p:[22,23,38],t:'Chooses the main station.',s:[
   {n:'By Name',p:[22,38],i:['[Main stations on the network]'],t:'Choose a main station from the list that the station found by itself.'},
   {n:'By Address',p:[23,38],e:'the IP address of the main station',t:'Use this when you know the address of the main station.'}]},
  {n:'Preferences',p:[23,24,38],t:'Network settings of the station.',s:[
   {n:'DHCP',p:[23,38],o:ED,d:0,t:'Enabled: the network gives the address. Disabled: you enter it yourself.'},
   {n:'IP Address',p:[23,38],e:'the address of the station',lock:1,t:'The address of the station.',w:AD},
   {n:'Gateway',p:[23,24,38],e:'the address of the gateway',lock:1,t:'The address of the router.',w:AD},
   {n:'Subnet Mask',p:[24,38],e:'the subnet mask',lock:1,t:'The subnet mask of your network.',w:AD}]}]},
 {n:'Administration',p:[24,38],t:'Software version, reset and restart.',s:[
  {n:'Software',p:[24,38],i:['Software system version'],t:'The version of the software in the station.'},
  {n:'Reset To Default',p:[24,38],a:'Reset Now',m:'On the station this puts all settings back to the factory values. Here the settings of this copy are back.',t:'Puts the station back to its factory settings.'},
  {n:'Reboot',p:[24,38],a:'Reboot Now',m:'On the station this restarts it.',t:'Restarts the station. Do this after you set a fixed address.'}]},
 {n:'Diagnostics',p:[25,38,39],t:'Information to find a fault.',s:[
  {n:'Ethernet',p:[25,38],i:['Status','IP Addr','IP Mask','MAC'],t:'State and addresses of the network connection.'},
  {n:'Keyset',p:[25,39],i:['Name','Talkers','Devices','Main Stations','2-Wire','4-Wire'],t:'Name of the station, how many people talk, and how many stations and ports listen.'},
  {n:'Main PCB',p:25,i:['Part','Revision','Serial'],t:'Numbers of the main circuit board.',w:'This line is in the text on page 25, but not in the menu map.'}]}]})();
const IKAT=id=>{let l=IKM,x=null;for(const i of String(id).split('.')){x=l?.[+i];l=x?.s}return x};
