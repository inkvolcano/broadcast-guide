/* The menu lines that the quick start guide names (page 2), and what the Arcadia guide says about the display (page 140). Used by the page and by menu.html. */
const FCMENU=[
 {n:'Menu',p:2,items:[
  {n:'Open and use the menu',at:'Keys',what:'Press and hold + and - together to open the menu. The side wheels go through the lines. D selects, C cancels or leaves.',p:2,go:'open'},
  {n:'Connect',at:'System > Connect',what:'Connects the beltpack to a system. During this it asks you for a role, unless it has a fixed one.',p:2,go:'connect'},
  {n:'Role',at:'Asked while connecting',what:'A role is a ready-made profile. It sets, for example, what the keys do and which audio the beltpack can reach.',p:2,go:'role'},
  {n:'Volume and display settings',at:'Menu (exact place not documented)',what:'The menu has settings for the volume and the display. The guide does not name them one by one.',p:2,go:'settings'},
  {n:'Information',at:'Menu (exact place not documented)',what:'Shows information, such as the software version.',p:2,go:'info'}]},
 {n:'Audio Routing',p:2,items:[
  {n:'Wired Headset',at:'Audio Routing',what:'You talk and listen with the headset on the cable.',p:2,go:'wh'},
  {n:'BT Headset',at:'Audio Routing',what:'You talk and listen with a wireless (Bluetooth) headset.',p:2,go:'bt'},
  {n:'BT Listen',at:'Audio Routing',what:'You talk and listen with the wired headset, and you also hear the sound on a wireless one.',p:2,go:'btl'},
  {n:'Mic/Speaker',at:'Audio Routing',what:'Switches the built-in speaker on, for use without a headset.',warn:'The guide says "built-in speaker input and output". It does not name the built-in microphone here.',p:2,go:'ms'}]},
 {n:'Messages',p:'140 (Arcadia guide)',items:[
  {n:'Registration Successful',at:'Display, after registering with USB',what:'The beltpack is registered on the Arcadia station. Press D (OK) to let it connect. After that, the display shows messages about the connection.',p:'140 (Arcadia guide)',go:'reg'}]}];
