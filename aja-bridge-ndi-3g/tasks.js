/* Practice tasks. Each step: [text, check(sim, memory)]. */
const BN_TASKS=[
{n:'Send banks 3 and 4 from NDI to SDI',go:'vs/dir',pre:s=>s.fresh(),s:[['Open the Video Setup tab and click the round button between Bank 3 and Bank 4. The banks turn orange.',s=>s.eng[1]=='d'],['On the I/O screen, click the tile of HD CH 09 and choose a source in the list below the picture.',s=>s.ch[8].src>=0]]},
{n:'Choose another NDI source for channel 11',go:'io/src',s:[['Click the tile of HD CH 11 and choose BRIDGE-NDI-3G (HD CH 07).',s=>s.ch[10].src==6]]},
{n:'Send one 4K picture with four cables',go:'io/mode',s:[['With the Video Setup tab open, click 4K at Bank 1. Four tiles become one.',s=>s.mode[0]=='4K'],['Open the Cabling tab and click the 4K tile. The four connectors light up.',(s,m,U)=>s.mode[0]=='4K'&&U.tab=='ca'&&U.sel==0]]},
{n:'Send video and key together',go:'vs/mode',s:[['Set Bank 2 to V+K. It now has two pairs.',s=>s.mode[1]=='V+K']]},
{n:'Give a channel a clear name',go:'sd/custom',s:[['On Source/Destination, type Camera 1 as the Custom Name of channel 01.',s=>s.ch[0].name=='Camera 1']]},
{n:'Find out why there is no SDI output',go:'vs/rate',pre:s=>{s.io.ndi='1080p25'},s:[['The NDI sources are now 1080p25, but the SDI output is NTSC. Set the SDI Output of banks 3 and 4 to PAL.',s=>s.rate[1]=='PAL'&&s.out(s.at(8))=='1080p25']]},
{n:'Make a quiet SDI signal louder for NDI',go:'as/lvl',s:[['Open the Audio Setup tab and set the level of CH 01 to +20.',s=>s.ch[0].lvl==20]]},
{n:'Send colour bars',go:'ce/tp',s:[['Double-click the tile of HD CH 01, or click its name on the left.',(s,m,U)=>U.pg=='ch'&&U.sel==0],['Switch Test Pattern on.',s=>s.ch[0].tp],['Choose the pattern Bars 75%.',s=>s.ch[0].pat=='Bars 75%'],['Switch Test Pattern off again.',s=>!s.ch[0].tp]]},
{n:'Turn all banks to SDI output at once',go:'pr/1',s:[['Open the Presets tab and click HD x16 NDI>SDI.',s=>s.eng.join()=='d,d'&&s.mode.every(m=>m=='HD')]]},
{n:'Make the delay as short as possible',go:'io/buf',s:[['With the Video Setup tab open, choose Minimum Buffer at Bank 3.',s=>s.buf[2]=='Minimum'],['Open HD CH 09 and switch NDIFrameSync on.',s=>s.ch[8].fs]]},
{n:'Give the control network a fixed address',go:'sy/net2',s:[['Click Edit below Network 2 and choose Static.',(s,m,U)=>U.dlg?.k=='net1'&&U.dlg.type=='Static'||s.net[1].type=='Static'],['Type the IP address 10.6.125.1 and the subnet mask 255.255.0.0, then click Apply.',s=>s.net[1].type=='Static'&&s.net[1].ip=='10.6.125.1'&&s.net[1].mask=='255.255.0.0']]},
{n:'Use a discovery server',go:'sd/disc',s:[['Click Advanced NDI Config, switch Use Discovery Server on, type 192.168.1.100 and click Accept.',s=>s.disc&&s.dip=='192.168.1.100']]},
{n:'Change the password',go:'um/pw',s:[['Type anything as the current password, a new password twice, and click Change.',(s,m,U)=>U.sign||U.pwok],['Sign in with the new password.',(s,m,U)=>U.pwok]]}
];
