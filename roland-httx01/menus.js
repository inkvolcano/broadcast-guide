window.HTN='TX';
/* Roland HT-TX01 / HT-RX01: what the manual says about lights, signals and the RS-232 socket (all on page 1). Both guides use the same files; only the line above differs. */
{
const U='https://static.roland.com/assets/media/pdf/HT-TX01_RX01_eng04_W.pdf';
const FM=[['480/59.94i','576/50i'],['480/59.94p','576/50p'],['720/59.94p','720/50p'],['1080/59.94i','1080/50i'],['1080/59.94p','1080/50p'],['640 x 480','800 x 600'],['1024 x 768','1280 x 768'],['1280 x 1024','1366 x 768'],['1400 x 1050','1600 x 1200'],['1920 x 1200']].flat();
const items=[
{id:'pw',n:'Power light',what:'Lit when the unit gets power from its AC adaptor.',o:['On','Off'],p:[1]},
{id:'link',n:'LINK light',what:'Lit when the transmitter and the receiver are connected correctly.',o:['On','Off'],p:[1]},
{id:'fmt',n:'Signals it takes',what:'HDMI formats that go through. The other equipment has to support the same one.',o:FM,p:[1]}];
window.HT={U,FM,items,TX:HTN=='TX',me:'HT-'+HTN+'01',ot:'HT-'+(HTN=='TX'?'RX':'TX')+'01',by:i=>{const o=items.find(x=>x.id==i);if(!o)throw Error('item '+i);return o},url:p=>U+'#page='+p,label:p=>'Manual p. '+p};
}
