const TX_VIEWS=()=>({dist:19,center:[0,0,0],floor:-2.6,extras:[{id:'lid',n:'Battery door closed',on:true},{id:'usbo',n:'USB cover open'},{id:'pouch',n:'Pouch with belt clip'}],
 views:{front:{n:'Front',az:24,el:16,d:15.5},face:{n:'Straight on',az:0,el:0,d:12.5},disp:{n:'Display and buttons',az:0,el:3,d:7.4,t:[1.4,0,1.6]},xlr:{n:'XLR connector',az:-50,el:14,d:9,t:[-3,0,0]},usb:{n:'USB-C end',az:62,el:14,d:9,t:[3.4,0,0]},back:{n:'Back',az:168,el:18,d:15.5}},
 groups:[{id:'main',n:'Front'},{id:'btn',n:'Buttons'},{id:'con',n:'Connectors'},{id:'bat',n:'Battery',off:['lid']},{id:'acc',n:'Pouch'}],
 unsure:['The model lies on its side, so that you can read the display.','The inside of the battery space is only partly visible in the photos and drawings.']});
const TP_CONTROLS=(sz,run)=>[
{id:'led',n:'Power light',g:'main',what:'Shows the state of the transmitter.',pos:[['Green','On'],['Red','Low battery or a battery fault']],p:pg(0,0,5,0,0,11),k:'LED'},
{id:'aled',n:'Audio light',g:'main',what:'Shows how loud the sound is.',pos:[['Green, yellow','Normal and peak level'],['Red','The limiter works: too loud']],p:pg(0,0,5,0,0,11),try:[['Too loud','ov']],k:'LED level meter clip'},
{id:'xlr',n:'XLR connector',g:'con',what:'Plug it into a wired microphone, a cable or a boom pole.',spec:[['Connector','3-pin female XLR, balanced'],['Phantom power','+12 V or +48 V, or off'],...(TM=='AD3'?[['Most it can take','21 dBV at -12 dB, 9 dBV at Off, -3 dBV at +12 dB']]:[])],p:pg(0,0,[5,20,21],0,0,[11,22,28]),go:'phan',k:'microphone 48V input'},
{id:'ring',n:'Locking ring',g:'con',what:'Locks the microphone to the transmitter.',use:'To release it, turn the ring counterclockwise and push it in.',p:pg(0,0,5,0,0,11),k:'lock vergrendelen'},
{id:'usb',n:'USB-C port',g:'con',what:'Powers the transmitter and charges a Shure battery. It sits under the cover.',use:'It also works with AA batteries or without any battery.',pos:[['Red light','Charging'],['Green light','Full'],['Yellow light','Not charging']],p:pg(0,0,[5,8],0,0,[11,16]),k:'opladen charge'},
{id:'slide',n:'Battery door latch',g:'bat',off:[],what:'Slide it to open the battery door.',p:pg(0,0,6,0,0,12)},
{id:'door',n:'Battery door',g:'bat',what:'Closes over the batteries.',p:pg(0,0,6,0,0,12)},
{id:'bay',n:'Battery compartment',g:'bat',what:'Holds two AA batteries or a Shure SB900-series battery.',p:pg(0,0,[5,6],0,0,[11,12])},
{id:'batt',n:'Battery',g:'bat',what:'Two AA batteries, or a Shure SB900C.',spec:[['Lasts',run[0]]],warn:'Charge only Shure rechargeable batteries in the transmitter.',p:pg(0,0,[6,7,20],0,0,[12,14,27]),go:'bat',k:'batterij accu'},
{id:'aa',n:'AA adapter',g:'bat',what:'Holds two AA batteries in place. Take it out for a Shure battery.',p:pg(0,0,[5,6],0,0,[11,12])},
{id:'pouch',n:'Pouch with belt clip',g:'acc',x:'pouch',what:'Protects the transmitter and gives more grip. The clip holds it on a belt.',spec:[['Size of the transmitter',sz[0]],['Weight',sz[1]]],p:pg(0,0,[5,6,20],0,0,[11,12,27]),k:'hoes riem'}];
