/* Settings around the JVC KA-AS790G, from JVC's instructions LST1195-001A (PDF page = printed + 4). The adapter has no menu or switches. These are the settings of the camera that pages 3 and 7 name. */
const URLM='https://manuals.jvckenwood.com/download/files/LST1195-001A.pdf',OFF=4,PG={what:3,formats:3,use:4,parts:5,remove:6,camera:6,battery:7,output:7,trouble:7,spec:8},pagesOf=t=>[...new Set([t].flat().map(x=>{if(!PG[x])throw Error('no page '+x);return PG[x]}))];
/* page 3, CAM MODE: rate in Mbps */
const FMT={720:{n:'1280 x 720',r:'60p, 30p, 24p, 50p, 25p',SP:[18.3,'CBR'],HQ:[35,'VBR']},1440:{n:'1440 x 1080',r:'60i, 50i',SP:[25,'CBR'],HQ:[35,'VBR']},1080:{n:'1920 x 1080',r:'60i, 50i, 30p, 25p, 24p',HQ:[35,'VBR']},480:{n:'720 x 480',r:'60i, 50i'}};
const SET=[
{n:'On the camera',what:'The adapter has no switches. It follows these settings of the camera.',p:[7],s:[
 {n:'INT/EXT switch',id:'int',o:['INT','EXT'],what:'Set it to INT. On EXT there is no link with the adapter, and LINK and ASI OUT stay dark.',p:[7]},
 {n:'Mode',id:'mode',o:['CAM','MEDIA'],what:'The adapter gives a signal in CAM mode only. In MEDIA mode, when you play clips, nothing comes out.',p:[3,7]}]},
{n:'Formats with ASI output',what:'The signal has the same MPEG format as the IEEE 1394 output of the camera. The sound is MPEG1 Layer 2 at 384 kbps.',p:[3],s:[
 {n:'1280 x 720',id:'fmt',f:720,o:['SP: 18.3 Mbps CBR','HQ: 35 Mbps VBR'],what:'60p, 30p, 24p, 50p and 25p. Works in SP and HQ.',p:[3]},
 {n:'1440 x 1080',id:'fmt',f:1440,o:['SP: 25 Mbps CBR','HQ: 35 Mbps VBR'],what:'60i and 50i. Works in SP and HQ.',p:[3]},
 {n:'1920 x 1080',id:'fmt',f:1080,o:['HQ: 35 Mbps VBR'],what:'60i, 50i, 30p, 25p and 24p. This format has HQ only.',p:[3]},
 {n:'720 x 480',id:'fmt',f:480,o:['No output'],what:'The table names 60i and 50i in SP. The adapter gives no signal in this format.',p:[3]}]}];
const menuTabs=()=>SET.map(t=>({n:t.n,what:t.what,p:t.p,items:t.s.map(i=>({n:i.n,at:'',what:i.what,p:i.p,opts:i.o.join(', '),go:t.n+'>'+i.n}))}));
