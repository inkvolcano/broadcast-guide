// Parts that look the same on the web pages of the older AJA Ki Pro recorders and the CION. The words and values stand in the web.js of each guide.
const KI_COLS=['Name','Format','Starting TC','Duration','Date','Encode Type'];
const KI_NET=(p,mac,type,ip,gw,nm='255.255.255.0',ro='%',ex)=>({p,over:'Network Configuration',w:'The network address. Without DHCP you can type an address and press Apply.',r:`MAC Address = ${mac}
-
IP Address Type | ${type}
-
IP Address ${ro} ${ip}
Netmask ${ro} ${nm}
Default Gateway ${ro} ${gw}
! Apply`,...ex});
const KI_ST=(n,v)=>[{c:[[n+' Status',['I/O Status',v]]]}];
const KI_GANG=(a,b)=>({hd:['System','Input Format','Free Storage','Gang','Master','Settings'],m:'MASTER',av:'Available Ki Pros:',rows:a,set:b});
